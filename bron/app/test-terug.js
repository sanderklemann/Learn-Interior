// Klikproef van de terugtoets (Android). Gebruik: node bron/app/test-terug.js [map met de app, standaard docs/]
const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const docs=path.resolve(process.argv[2]||path.join(__dirname,'../../docs'));
const typ={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const f=path.join(docs,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
  fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':typ[path.extname(f)]||'application/octet-stream'});r.end(b)})});
let mis=0,vrij=4;const rij=[],lopend=[]; /* vier proeven tegelijk */
(async()=>{
  await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/`;
  const b=await chromium.launch();
  const proef=(naam,f,stand)=>lopend.push((async()=>{if(vrij)vrij--;else await new Promise(r=>rij.push(r));await draai(naam,f,stand);rij.length?rij.shift()():vrij++})());
  async function draai(naam,f,stand){
    const c=await b.newContext({...devices['Pixel 7'],serviceWorkers:'block'}),p=await c.newPage(),fout=[];
    await c.route(u=>!u.href.startsWith(url),r=>r.abort());
    p.on('pageerror',e=>fout.push(e.message));
    await p.goto('about:blank');          // stelt "app gesloten" voor
    if(stand)await c.addInitScript(s=>{if(location.protocol==='http:'&&!localStorage.getItem('leerapp-v1'))localStorage.setItem('leerapp-v1',s)},JSON.stringify(stand));
    await p.goto(url);
    const h={p,
      /* wat staat er in beeld: dicht, vHome, vDom:<naam>, vLes:<bestand> of vRev */
      waar:async()=>{await p.waitForTimeout(250);if(!p.url().startsWith(url))return 'dicht';
        return p.evaluate(()=>{const v=document.querySelector('.view.show').id,fr=document.getElementById('frame');
          return v==='vDom'?v+':'+document.getElementById('domName').textContent:v==='vLes'?v+':'+(fr?fr.contentWindow.location.href.split('/').pop():'geen'):v})},
      terug:async()=>{await p.evaluate(()=>{history.back()}).catch(()=>{});return h.waar()},
      dom:id=>p.locator(`.dom[data-d="${id}"]`).tap(),
      les:k=>p.locator(`.les[data-k="${k}"]`).tap(),
      les_:p.frameLocator('#frame')};
    try{await f(h);assert.deepEqual(fout,[]);console.log('ok   ',naam)}catch(e){mis++;console.log('FOUT ',naam,'\n      ',e.message.split('\n').filter(Boolean).slice(0,5).join(' | '))}
    await c.close();
  }
  const is=assert.equal,codes=fs.readdirSync(docs).map(f=>/^([a-z]+\d+)\.html$/.exec(f)).filter(Boolean).map(m=>m[1].toUpperCase());
  const klaar=(ks,items={})=>({off:0,les:Object.fromEntries(ks.map(k=>[k,{seen:true,learned:1}])),items,rec:null,active:[],miles:[],domB:{}});
  const alles=klaar(codes),K='vDom:Kleur';

  proef('les > domein > kaart > dicht',async h=>{
    await h.dom('K');is(await h.waar(),K);await h.les('K1');is(await h.waar(),'vLes:k1.html');
    is(await h.terug(),K);is(await h.terug(),'vHome');is(await h.terug(),'dicht')});
  proef('vanaf "Verder leren" ook eerst naar het domein',async h=>{
    await h.p.locator('#nxtB').tap();assert.match(await h.waar(),/^vLes/);
    assert.match(await h.terug(),/^vDom/);is(await h.terug(),'vHome');is(await h.terug(),'dicht')});
  proef('tweede les gaat niet terug naar de eerste',async h=>{
    await h.dom('K');await h.les('K1');await h.les_.locator('.terug').tap();is(await h.waar(),K);
    await h.les('K2');is(await h.waar(),'vLes:k2.html');is(await h.terug(),K);
    await h.les('K3');is(await h.terug(),K);is(await h.terug(),'vHome');is(await h.terug(),'dicht')},alles);
  proef('vanuit de toets naar het domein',async h=>{
    await h.dom('K');await h.les('K1');await h.les_.locator('#t2').tap();is(await h.terug(),K)});
  proef('na voltooien: terug naar de kaart',async h=>{
    await h.dom('K');await h.les('K1');await h.les_.locator('#skip').tap();await h.p.locator('.vier').tap();
    is(await h.waar(),K);assert(!await h.p.locator('.les[data-k="K2"]').isDisabled());is(await h.terug(),'vHome');is(await h.terug(),'dicht')});
  proef('terug tijdens de vink-animatie',async h=>{
    await h.dom('K');await h.les('K1');await h.les_.locator('#skip').tap();await h.p.locator('.vier').waitFor();
    is(await h.terug(),K);await h.p.waitForTimeout(2300);is(await h.waar(),K);is(await h.p.locator('.vier').count(),0);is(await h.terug(),'vHome')});
  proef('terug bij "Domein voltooid"',async h=>{
    await h.dom('K');await h.les('K11');await h.les_.locator('#skip').tap();await h.p.locator('.vier').tap();
    await h.p.locator('.vier button').first().waitFor();is(await h.terug(),'vHome');await h.p.waitForTimeout(500);is(await h.p.locator('.vier').count(),0);is(await h.terug(),'dicht')},
    klaar(codes.filter(k=>k!=='K11')));
  proef('kamer en naslag',async h=>{
    await h.dom('RP');await h.p.locator('#kamerB').tap();assert.match(await h.waar(),/^vLes:kamer/);assert.match(await h.terug(),/^vDom:Ruim/);
    await h.p.locator('.les[data-f]').tap();is(await h.waar(),'vLes:naslag.html');assert.match(await h.terug(),/^vDom:Ruim/);is(await h.terug(),'vHome')},alles);
  proef('herhaalronde > kaart > dicht',async h=>{
    await h.p.locator('#startRev').tap();is(await h.waar(),'vRev');is(await h.terug(),'vHome');is(await h.terug(),'dicht')},
    klaar(['K1'],{'K1-1':{les:'K1',due:1,ok:[],learned:1}}));
  proef('terugknoppen in de app laten geen stappen achter',async h=>{
    for(const d of ['K','EP','K']){await h.dom(d);await h.p.locator('#vDom [data-home]').tap()}
    is(await h.waar(),'vHome');is(await h.terug(),'dicht')});
  proef('na herladen in een les blijft terug kloppen',async h=>{
    await h.dom('K');await h.les('K1');await h.waar();await h.p.reload();is(await h.waar(),'vLes:k1.html');
    is(await h.terug(),K);is(await h.terug(),'vHome');is(await h.terug(),'dicht')});
  proef('vooruit opent de les weer',async h=>{
    await h.dom('K');await h.les('K1');is(await h.terug(),K);await h.p.evaluate(()=>{history.forward()});is(await h.waar(),'vLes:k1.html');is(await h.terug(),K)});
  proef('adres met #K',async h=>{
    await h.p.goto('about:blank');await h.p.goto(url+'#K');is(await h.waar(),K);is(await h.terug(),'vHome')});
  await Promise.all(lopend);
  await b.close();srv.close();
  if(mis){console.log(mis+' mislukt');process.exit(1)}
  console.log('terugtoets: alles goed');
})();
