const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{
  const files=process.argv.slice(2);
  const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
  for(const f of files){
    const p=await b.newPage({viewport:{width:820,height:1180}});
    const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
    await p.addInitScript(()=>{window.__msgs=[];addEventListener('message',e=>window.__msgs.push(e.data))});
    await p.goto('file://'+f);
    await p.screenshot({path:f.replace('.html','-1.png'),fullPage:false});
    // click all mini quiz first options
    for(const id of ['mq1','mq2','mq3']){const el=await p.$(`#${id} .opts button`);if(el)await el.click()}
    await p.click('#toToets');
    let clicks=0,ended=false;
    while(clicks<400){
      const t=await p.evaluate(()=>document.getElementById('s2')&&document.getElementById('s2').textContent);
      if(t=='Klaar'){ended=true;break}
      const bs=[...await p.$$('#p2 button.go:not([disabled])'),...await p.$$('#p2 [id^=next]:not([disabled])'),...await p.$$('#p2 button:not([disabled]):not([hidden])')];
      let done=false;
      const qo=await p.$$('#qa .opts button:not([disabled])');if(qo.length){await qo[Math.floor(Math.random()*qo.length)].click();clicks++;continue}
      const pri=[...await p.$$('#p2 button.go:not([disabled])'),...await p.$$('#p2 [id^=next]:not([disabled])')];
      for(const x of pri){ if(await x.isVisible()){ await x.click({timeout:2000}).catch(()=>{}); done=true; break } }
      if(!done){const a=await p.$$('#p2 [data-a]:not([disabled])');for(const x of a){if(await x.isVisible()){await x.click();done=true;break}}}
      if(!done){const g=await p.$('#p2 g[data-o]');if(g&&await g.isVisible()){await g.click({force:true}).catch(()=>{});const still=await p.$('#p2 g[data-o]');done=true}}
      if(!done)for(const x of bs){ if(await x.isVisible()){ await x.click({timeout:2000}).catch(()=>{}); done=true; break } }
      //tap a hit target in svg if any
      if(!done){const g=await p.$('#p2 [data-o]');if(g){await g.click().catch(()=>{});done=true}}
      if(!done)break;
      clicks++;
    }
    await p.screenshot({path:f.replace('.html','-2.png'),fullPage:false});
    const msgs=await p.evaluate(()=>window.__msgs.map(m=>JSON.stringify(m)));
    console.log(f.split('/').pop(),'msgs:',msgs.join(' '),'ended:',ended,'clicks:',clicks,'errors:',errs.slice(0,5));
    await p.close();
  }
  await b.close();
})();
