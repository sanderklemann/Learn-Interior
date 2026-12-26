// Klikproef van de kamers, via de startpagina. Gebruik: node bron/kamers/test.js [map voor schermafdrukken]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const docs=path.join(__dirname,'../../docs'),uit=process.argv[2];
const typ={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const f=path.join(docs,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
  fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':typ[path.extname(f)]||'application/octet-stream'});r.end(b)})});
(async()=>{
  await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/`;
  const b=await chromium.launch();
  await Promise.all(Object.entries({telefoon:{viewport:{width:390,height:844},hasTouch:true,isMobile:true},tablet:{viewport:{width:1180,height:820},hasTouch:true},donker:{viewport:{width:820,height:1180},hasTouch:true,colorScheme:'dark'}}).map(async([naam,o])=>{
    const c=await b.newContext({...o,serviceWorkers:'block'}),p=await c.newPage(),fout=[];
    await c.route(u=>!u.href.startsWith(url),r=>r.abort());
    p.on('pageerror',e=>fout.push(e.message));
    await p.goto(url+'#EP');assert(await p.locator('#kamerB').isDisabled(),'kamer moet dicht zijn zonder voltooide lessen');
    const doms=await p.evaluate(()=>{const les={};for(const l of document.querySelectorAll('.dom'))les[l.dataset.d]=1;return Object.keys(les)});
    assert.equal(doms.length,10);
    // alle lessen op voltooid
    const codes=fs.readdirSync(docs).map(f=>/^([a-z]+\d+)\.html$/.exec(f)).filter(Boolean).map(m=>m[1].toUpperCase());
    await p.evaluate(k=>localStorage.setItem('leerapp-v1',JSON.stringify({off:0,les:Object.fromEntries(k.map(x=>[x,{seen:true,learned:1}])),items:{},rec:null,active:[],miles:[],domB:{}})),codes);
    for(const d of doms){
      await p.goto('about:blank');await p.goto(url+'#'+d);await p.locator('#kamerB').tap();
      const f=p.frameLocator('#frame');await f.locator('.stip').first().waitFor();
      assert.equal(await f.locator('#terug').getAttribute('href'),'index.html#'+d);
      const K=await p.frames()[1].evaluate(()=>[...document.querySelectorAll('.stip')].map(e=>{const r=e.querySelector('circle').getBoundingClientRect();return {id:e.dataset.s,x:r.x+r.width/2,y:r.y+r.height/2,w:r.width}}));
      for(const a of K)for(const q of K)if(a!==q)assert(Math.hypot(a.x-q.x,a.y-q.y)>34,`${naam} ${d}: ${a.id} en ${q.id} te dicht bij elkaar`);
      assert(await p.frames()[1].evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${naam} ${d}: te breed`);
      if(uit&&['EP','RP'].includes(d))await p.screenshot({path:`${uit}/${naam}-${d}-1.png`});
      for(let i=0;i<K.length;i++){
        const s=f.locator(`[data-s="${K[i].id}"]`);
        await s.scrollIntoViewIfNeeded();const r=await s.locator('.r').boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);
        const keus=f.locator('[data-o="0"]');await keus.waitFor();
        if(uit&&i===0&&d==='RP')await p.screenshot({path:`${uit}/${naam}-${d}-2.png`});
        await keus.tap();
        if(uit&&i===0&&d==='RP')await p.waitForTimeout(700),await p.screenshot({path:`${uit}/${naam}-${d}-3.png`});
        if(await f.locator('#af').count())break;
      }
      await f.locator('#af').tap();
      if(uit&&d==='EP')await p.screenshot({path:`${uit}/${naam}-${d}-4.png`});
      await f.locator('#klaar').tap();await p.locator('.vier').waitFor();await p.locator('.vier').tap();
      await p.locator('#vDom.show').waitFor();
      assert.match(await p.locator('#path').innerText(),/Laatste keer: \d van \d/);
      if(uit&&d==='EP')await p.locator('#kamerB').scrollIntoViewIfNeeded(),await p.waitForTimeout(600),await p.screenshot({path:`${uit}/${naam}-${d}-5.png`});
    }
    await p.locator('#vDom [data-home]').tap();
    assert.match(await p.locator('#mile').innerText(),/✓ Alle 10 kamers beoordeeld/);
    assert.deepEqual(fout,[]);console.log(naam,'goed');await c.close();
  }));
  await b.close();srv.close();
})().catch(e=>{console.error(e);process.exit(1)});
