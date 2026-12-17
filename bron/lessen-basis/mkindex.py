import re, pathlib, html
root = pathlib.Path(__file__).parent
css = (root/'common.css').read_text()
css += """.les{display:grid;grid-template-columns:64px minmax(0,1fr);gap:14px;align-items:center;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:16px 18px;margin-top:12px;text-decoration:none;color:var(--ink)}
.les .nr{font:500 30px/1 'Cormorant Garamond',Georgia,serif;color:var(--acc)}
.les small{color:var(--mute)}
.dom{margin-top:34px}
.foot{color:var(--mute);font-size:14px;margin-top:28px}
"""
DOM = [('EP','Ontwerpelementen en -principes','Lijn, vorm, textuur, schaal, balans, ritme, nadruk en eenheid: de bouwstenen waarmee je naar een interieur kijkt.'),
       ('OT','Ontwerpproces en tekeningen lezen','Hoe een ontwerp tot stand komt, en hoe je plattegronden, doorsneden, schalen en symbolen leest.'),
       ('MR','Mens en ruimte','Lichaamsmaten, afstanden, ontwerpen voor iedereen, en wat onderzoek zegt over hoe ruimtes op ons werken.')]
def meta(p):
    s = p.read_text(); m = re.search(r'<!--meta\n(.*?)-->', s, re.S).group(1)
    d = {}
    for line in m.strip().split('\n'):
        k, v = line.split(':', 1); d[k.strip()] = v.strip()
    return d
out = []
for code, name, intro in DOM:
    files = sorted(root.glob(f'src/{code.lower()}*.html'), key=lambda p: int(re.search(r'\d+', p.stem).group()))
    out.append(f'<section class="dom" id="{code}"><h2>{name}</h2><p class="sub">{intro}</p>')
    for f in files:
        d = meta(f)
        out.append(f'<a class="les" href="{f.stem}.html"><b class="nr">{d["num"]}</b><span><b>{html.escape(d["title"])}</b><br><span class="sub">{html.escape(d["sub"])}</span><br><small>ongeveer {d["duur"]} minuten</small></span></a>')
    out.append('</section>')
page = f'''<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lessen EP, OT en MR</title>
<meta name="claude:search" content="Overzicht van twintig lessen uit een leerapp voor interieurontwerp in drie domeinen: ontwerpelementen en -principes (EP1-EP8), ontwerpproces en tekeningen lezen (OT1-OT6) en mens en ruimte (MR1-MR6). Elke les heeft een theoriedeel met bronnen en labels en een speelse toets voor de tablet.">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<header class="band"><div class="wrap"><p class="sub">Leerapp interieurontwerp · drie basisdomeinen</p><h1>Elementen, tekeningen, mens en ruimte</h1>
<p class="sub">Twintig lessen. Elke les: eerst theorie in blokken met bronnen, dan een speelse toets. Gemaakt voor de tablet.</p></div></header>
<main class="band" style="padding-top:0"><div class="wrap">{''.join(out)}
<p class="foot">Labels bij de blokken: Onderbouwd, Beperkt onderzoek, Zwak onderbouwd, Niet beslecht, Omstreden, Weerlegd, Ontwerpregel/Vuistregel. Geen video's: de uitleg draagt op eigen schetsen.</p></div></main></body></html>'''
(root/'out'/'index.html').write_text(page)
print('index', len(page))
