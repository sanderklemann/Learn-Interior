const {chromium}=require('/opt/node-tools/node_modules/playwright');
// gebruik: node shot.js file.html out.png [aantal tikken in toets] [scrollY]
(async()=>{const [f,o,n,sy]=process.argv.slice(2);const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const p=await b.newPage({viewport:{width:820,height:1180}});await p.goto('file://'+f);
if(n!==undefined&&n!=='-'){await p.click('#toToets');for(let i=0;i<+n;i++){const x=(await p.$$('#p2 #ga [data-a]:not([disabled]), #p2 #nx, #p2 #sld:not([hidden])')).filter(Boolean);for(const e of x){if(await e.isVisible()){await e.click();break}}}}
if(sy)await p.evaluate(y=>scrollTo(0,+y),sy);await p.waitForTimeout(300);
await p.screenshot({path:o});await b.close()})();
