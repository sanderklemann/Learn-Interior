#!/usr/bin/env python3
"""Maakt de app in docs/ installeerbaar (PWA): manifest, iconen, service worker.

Gebruik: python3 tools/pwa.py   (maak_app.py roept dit zelf aan)
- kopieert bron/app/pwa/* naar docs/
- schrijft docs/manifest.webmanifest en docs/sw.js
- zet in elke HTML-pagina de manifest-, icoon- en registratieregels
De cacheversie is een hash van alle bestanden, zodat een nieuwe versie
op de tablet vanzelf de oude vervangt.
"""
import hashlib, json, pathlib, shutil

repo = pathlib.Path(__file__).resolve().parent.parent
out = repo / 'docs'
pwa = repo / 'bron/app/pwa'

for f in pwa.iterdir():
    shutil.copy2(f, out / f.name)

manifest = {
    'name': 'Learn Interior',
    'short_name': 'Learn Interior',
    'description': 'Leer de vakkennis van interieurontwerp: kleur, licht, materialen, stijl en meer.',
    'lang': 'nl',
    'id': './',
    'start_url': './',
    'scope': './',
    'display': 'standalone',
    'orientation': 'any',
    'background_color': '#EEEAE3',
    'theme_color': '#5C6F62',
    'icons': [
        {'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'},
        {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
        {'src': 'icon-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'},
        {'src': 'icon.svg', 'sizes': 'any', 'type': 'image/svg+xml', 'purpose': 'any'},
    ],
}
(out / 'manifest.webmanifest').write_text(json.dumps(manifest, ensure_ascii=False, indent=1))

HEAD = ('<link rel="manifest" href="manifest.webmanifest">\n'
        '<meta name="theme-color" content="#5C6F62">\n'
        '<link rel="icon" href="icon.svg" type="image/svg+xml">\n'
        '<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">\n'
        '<link rel="apple-touch-icon" href="apple-touch-icon.png">\n'
        '<meta name="mobile-web-app-capable" content="yes">\n'
        '<meta name="apple-mobile-web-app-capable" content="yes">\n'
        '<meta name="apple-mobile-web-app-status-bar-style" content="default">\n')
REG = ("<script>if('serviceWorker' in navigator)addEventListener('load',()=>"
       "navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>\n")

pages = sorted(out.glob('*.html'))
for p in pages:
    s = p.read_text()
    if 'rel="manifest"' not in s:
        s = s.replace('</title>\n', '</title>\n' + HEAD, 1)
        s = s.replace('</body>', REG + '</body>', 1)
        assert 'rel="manifest"' in s and "register('sw.js')" in s, p.name
        p.write_text(s)

# alle lespagina's en app-bestanden vooraf in de cache, zodat de app ook zonder internet werkt;
# foto's en lettertypes komen in de cache zodra ze een keer getoond zijn
pre = ['./'] + [p.name for p in pages] + ['manifest.webmanifest'] + sorted(f.name for f in pwa.iterdir())
h = hashlib.sha256()
for f in sorted(out.rglob('*')):
    if f.is_file() and f.name != 'sw.js':
        h.update(f.name.encode()); h.update(f.read_bytes())
ver = h.hexdigest()[:10]

sw = f"""// Gemaakt door tools/pwa.py, niet met de hand aanpassen
const V='li-{ver}';
const PRE={json.dumps(pre)};
self.addEventListener('install',e=>{{
  e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()));
}});
self.addEventListener('activate',e=>{{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='li-runtime').map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
}});
self.addEventListener('fetch',e=>{{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  // pagina's: eerst netwerk (nieuwste versie), anders uit de cache
  if(r.mode==='navigate'||(u.origin===location.origin&&u.pathname.endsWith('.html'))){{
    e.respondWith(fetch(r).then(res=>{{
      if(res.ok){{const c=res.clone();caches.open(V).then(x=>x.put(r,c));}}
      return res;
    }}).catch(()=>caches.match(r,{{ignoreSearch:true}}).then(m=>m||caches.match('./'))));
    return;
  }}
  // foto's, iconen, lettertypes: eerst cache
  if(u.origin===location.origin||/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname)){{
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{{
      if(res.ok||res.type==='opaque'){{const c=res.clone();caches.open('li-runtime').then(x=>x.put(r,c));}}
      return res;
    }})));
  }}
}});
"""
(out / 'sw.js').write_text(sw)
print(f'PWA: {len(pages)} pagina\'s, cacheversie {ver}')
