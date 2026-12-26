// Gemaakt door tools/pwa.py, niet met de hand aanpassen
const V='li-a1352df6d2';
const PRE=["./", "bk1.html", "bk2.html", "bk3.html", "bk4.html", "bk5.html", "bw1.html", "bw2.html", "bw3.html", "bw4.html", "bw5.html", "ep1.html", "ep2.html", "ep3.html", "ep4.html", "ep5.html", "ep6.html", "ep7.html", "ep8.html", "index.html", "k1.html", "k10.html", "k11.html", "k2.html", "k3.html", "k4.html", "k5.html", "k6.html", "k7.html", "k8.html", "k9.html", "kamer.html", "li1.html", "li2.html", "li3.html", "li4.html", "li5.html", "li6.html", "li7.html", "li8.html", "ma1.html", "ma2.html", "ma3.html", "ma4.html", "ma5.html", "ma6.html", "ma7.html", "ma8.html", "mr1.html", "mr2.html", "mr3.html", "mr4.html", "mr5.html", "mr6.html", "naslag.html", "ot1.html", "ot2.html", "ot3.html", "ot4.html", "ot5.html", "ot6.html", "rp1.html", "rp2.html", "rp3.html", "rp4.html", "rp5.html", "rp6.html", "rp7.html", "st1.html", "st2.html", "st3.html", "st4.html", "st5.html", "st6.html", "st7.html", "st8.html", "st9.html", "manifest.webmanifest", "apple-touch-icon.png", "favicon-32.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon-maskable.svg", "icon.svg"];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='li-runtime').map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  // pagina's: eerst netwerk (nieuwste versie), anders uit de cache
  if(r.mode==='navigate'||(u.origin===location.origin&&u.pathname.endsWith('.html'))){
    e.respondWith(fetch(r).then(res=>{
      if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c));}
      return res;
    }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
    return;
  }
  // foto's, iconen, lettertypes: eerst cache
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{
      if(res.ok||res.type==='opaque'){const c=res.clone();caches.open('li-runtime').then(x=>x.put(r,c));}
      return res;
    })));
  }
});
