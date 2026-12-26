#!/usr/bin/env python3
"""Compactere kop en navigatie in de lespagina's, vooral voor telefoons.

Gebruik: python3 tools/mobiel.py   (maak_app.py roept dit zelf aan)
- naslag.html krijgt dezelfde terugknop als de lessen
- elke lespagina krijgt <style id="mobiel">:
  * in de toets verdwijnen de ondertitels en wordt de titel kleiner,
    zodat de vraag meteen in beeld staat
  * op smalle of lage schermen (telefoon, ook liggend) zijn terugknop,
    titel en tabbladen kleiner
"""
import pathlib, re

repo = pathlib.Path(__file__).resolve().parent.parent
out = repo / 'docs'

CSS = """<style id="mobiel">
body:has(#p2.show) header .wrap>p.sub{display:none}
body:has(#p2.show) header h1{font-size:clamp(24px,3.4vw,34px);line-height:1.1;margin:2px 0 0}
body:has(#p2.show) .tabs{margin-top:10px}
@media (max-width:700px),(max-height:520px){
 header.band{padding-top:10px;padding-bottom:10px}
 .terug{min-height:40px;padding:4px 14px;font-size:15px;margin:0 0 8px}
 header .wrap>p.sub:first-of-type{font-size:12px;margin:0}
 header h1{font-size:30px;line-height:1.08}
 header .wrap>p.sub{font-size:15px;line-height:1.45}
 .tabs{margin-top:12px;gap:8px}
 .tabs button{min-height:44px;padding:0 16px;font-size:16px}
 body:has(#p2.show) header .wrap{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
 body:has(#p2.show) header h1{display:none}
 body:has(#p2.show) .terug{margin:0;padding:4px 12px}
 body:has(#p2.show) .tabs{margin:0}
 body:has(#p2.show) .tabs button{padding:0 12px}
 main.band h2{margin-bottom:6px}
}
@media (max-width:440px){.terug .dn{display:none}}
</style>
"""

TERUG_CSS = ('<style>.terug{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 16px;'
             'margin:0 0 10px;border:2px solid var(--line);border-radius:999px;color:var(--ink);'
             'text-decoration:none;font-weight:600;font-size:16px;background:var(--card)}'
             '.terug:active{transform:scale(.97)}</style>\n')

n = 0
for p in sorted(out.glob('*.html')):
    if p.name == 'index.html':
        continue
    s = p.read_text()
    if p.name == 'naslag.html' and 'class="terug"' not in s:
        s = s.replace('</head>', TERUG_CSS + '</head>', 1)
        s = s.replace('<header class="band"><div class="wrap">',
                      '<header class="band"><div class="wrap">\n<a class="terug" href="index.html#RP">&larr; Overzicht Ruimtelijke planning</a>', 1)
        assert 'class="terug"' in s
    # domeinnaam in de terugknop apart, zodat hij op een smal scherm weg kan
    s = re.sub(r'(<a class="terug"[^>]*>&larr; Overzicht) ([^<]+)</a>', r'\1<span class="dn"> \2</span></a>', s, count=1)
    if 'id="mobiel"' not in s:
        s = s.replace('</head>', CSS + '</head>', 1)
        assert 'id="mobiel"' in s, p.name
        n += 1
    p.write_text(s)
print(f'mobiel: {n} pagina\'s')
