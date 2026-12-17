// klikproef: node test.js out/ep1.html ...  (playwright + google-chrome)
const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{
  const files=process.argv.slice(2);
  const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
  for(const f of files){
    for(const vw of [[820,1180],[390,844]]){
    const p=await b.newPage({viewport:{width:vw[0],height:vw[1]}});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error'&&!/fonts|net::/.test(m.text()))errs.push(m.text())});
    await p.addInitScript(()=>{window.__msgs=[];addEventListener('message',e=>window.__msgs.push(e.data))});
    await p.goto('file://'+require('path').resolve(f));
    const shot=f.replace('.html',`-${vw[0]}`);
    await p.screenshot({path:shot+'-1.png'});
    const ov1=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    for(const el of await p.$$('.mq .opts button:first-child'))await el.click();
    await p.click('#toToets');
    let n=0,ended=false,rounds=0,shot2=false;
    while(n<300){n++;
      if(await p.evaluate(()=>document.getElementById('s2').textContent)=='Klaar'){ended=true;break}
      const nq=await p.$('#nq');if(nq&&await nq.isVisible()){await nq.click();continue}
      const qo=await p.$$('#qa .opts button:not([disabled])');if(qo.length&&await qo[0].isVisible()){await qo[Math.floor(Math.random()*qo.length)].click();continue}
      const n1=await p.$('#r1:not([hidden]) #n1');if(n1){if(!shot2){await p.screenshot({path:shot+'-2.png'});shot2=true}await n1.click();rounds++;continue}
      const ol=await p.$$('#ol button:not([disabled])');
      if(ol.length){for(const x of ol)await x.click();await p.click('#ook');continue}
      const sr=await p.$('#sr:not([disabled])');
      if(sr){await p.evaluate(()=>{const s=document.getElementById('sr');s.value=s.max;s.dispatchEvent(new Event('input'))});await p.click('#sok');continue}
      const t=await p.$$('#gb [data-o]');if(t.length){await t[Math.floor(Math.random()*t.length)].click({force:true});continue}
      const ob=await p.$$('#gb .opts button:not([disabled])');if(ob.length){await ob[Math.floor(Math.random()*ob.length)].click();continue}
      break;
    }
    const ov2=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    await p.screenshot({path:shot+'-3.png'});
    const msgs=await p.evaluate(()=>window.__msgs.map(m=>m.type).join(','));
    console.log(f.split('/').pop(),vw[0],'rounds:',rounds,'ended:',ended,'msgs:',msgs,'overflow:',ov1||ov2,'errors:',errs.slice(0,3));
    await p.close();
    }
  }
  await b.close();
})();
