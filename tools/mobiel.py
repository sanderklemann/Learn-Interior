#!/usr/bin/env python3
"""Compactere kop en navigatie in de lespagina's, vooral voor telefoons.

Gebruik: python3 tools/mobiel.py   (maak_app.py roept dit zelf aan)
- naslag.html krijgt dezelfde terugknop als de lessen
- de terugknop krijgt het icoon van het domein (bron/app/domeinen)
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
.terug svg{width:26px;height:26px;flex:none;color:var(--acc)}
body:has(#p2.show) .terug svg{display:none}
@media (max-width:440px){.terug .dn{display:none}}
/* toets overslaan: rustige knop naast de tabbladen; weg zodra "Voltooi les" in beeld is */
.tabs #skip{background:transparent;border-style:dashed;color:var(--mute);white-space:nowrap}
#skip[hidden],body:has(#klaar) #skip{display:none}
@media (max-width:440px){
 .tabs .tn,body:has(#p2.show) #skip .sl{display:none}
 .tabs #skip{padding:0 11px}
 body:has(#p2.show) #skip{text-transform:capitalize}
 body:has(#p2.show) .terug{font-size:0;padding:0 14px}
 body:has(#p2.show) .terug::before{content:"\\2190";font-size:20px}
 body:has(#p2.show) header .wrap{flex-wrap:nowrap;gap:6px}
 body:has(#p2.show) .tabs{flex-wrap:nowrap;gap:6px}
}
</style>
"""

# zelfde bericht als de knop "Voltooi les"; de startpagina doet de rest
SKIP = '<button id="skip" type="button" aria-label="Toets overslaan en les voltooien"><span class="sl">Toets </span>overslaan</button>\n'
SKIP_JS = ("<script>document.getElementById('skip').onclick=e=>{const les='%s';e.currentTarget.disabled=true;"
           "if(parent===window)location.href='index.html#klaar-'+les;"
           "else parent.postMessage({app:'leerapp',les,type:'voltooi'},'*')}</script>\n")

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
    # domeinicoon in de terugknop
    if m := re.search(r'<a class="terug" href="index\.html#([A-Z]+)">(?!<svg)', s):
        ic = (repo / f'bron/app/domeinen/{m[1].lower()}.svg').read_text().strip().replace('<svg ', '<svg aria-hidden="true" ', 1)
        s = s.replace('&larr; Overzicht<span class="dn">', '&larr; ' + ic + ' <span>Overzicht<span class="dn">', 1).replace('</span></a>', '</span></span></a>', 1)
        assert ic in s, p.name
    if 'id="t2"' in s and 'id="skip"' not in s:
        s, a = re.subn(r'(<button id="t2"[^>]*>)2 · Toets</button>\n', lambda m: m[1] + '<span class="tn">2 · </span>Toets</button>\n' + SKIP, s, count=1)
        s, b = re.subn(r'(<button id="t1"[^>]*>)1 · Theorie</button>', r'\1<span class="tn">1 · </span>Theorie</button>', s, count=1)
        assert a == b == 1, p.name
        s = s.replace('</body>', SKIP_JS % p.stem.upper() + '</body>', 1)
    if 'id="mobiel"' not in s:
        s = s.replace('</head>', CSS + '</head>', 1)
        assert 'id="mobiel"' in s, p.name
        n += 1
    p.write_text(s)
print(f'mobiel: {n} pagina\'s')
