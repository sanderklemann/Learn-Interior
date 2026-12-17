import json, html, re, pathlib
root = pathlib.Path(__file__).parent
idx = json.loads((root/'out'/'lessen.json').read_text())
k = (root.parent/'kleurlessen'/'out'/'index.html').read_text()
style = re.search(r'<style>.*?</style>', k, re.S).group(0)
style = style.replace('</style>', '.dom{margin-top:34px}.dom:first-child{margin-top:0}\n</style>')
names = {'LI': ('Licht', 'Hoeveel licht, waar het vandaan komt en wat het met een kamer doet. Met simulaties.'),
         'MA': ('Materialen en afwerkingen', 'Hout, plaat, vloeren, steen, keramiek, textiel en verf: eigenschappen en keuzes.'),
         'ST': ('Stijl- en designgeschiedenis', 'Van renaissance tot Memphis, met beelden uit open museumcollecties.')}
out = []
for d in ['LI', 'MA', 'ST']:
    t, s = names[d]
    out.append(f'<section class="dom" id="{d}"><h2>{t}</h2><p class="sub">{s}</p>')
    for code, title, sub, mins, f in idx[d]:
        out.append(f'<a class="les" href="{f}"><b class="nr">{code}</b><span><b>{html.escape(title)}</b><br><span class="sub">{html.escape(sub)}</span><br><small>ongeveer {mins} minuten</small></span></a>')
    out.append('</section>')
n = sum(len(v) for v in idx.values())
page = f'''<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lessen Licht, Materialen en Stijl</title>
<meta name="claude:search" content="Overzicht van {n} lessen uit een leerapp voor interieurontwerp over licht, materialen en afwerkingen, en stijl- en designgeschiedenis. Elke les heeft een theoriedeel met bronnen en een speelse toets voor de tablet.">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
{style}</head><body>
<header class="band"><div class="wrap"><p class="sub">Leerapp interieurontwerp · drie domeinen</p><h1>Licht, materialen en stijl</h1>
<p class="sub">{n} lessen. Elke les: eerst theorie in blokken met bronnen, dan een speelse toets. Gemaakt voor de tablet.</p></div></header>
<main class="band" style="padding-top:0"><div class="wrap">{''.join(out)}
<p class="foot">Beelden komen uit open collecties (Metropolitan Museum, Cleveland Museum of Art, Art Institute of Chicago, Wikimedia Commons); licentie en maker staan bij elk beeld. Ontwerpen van na 1900 die nog auteursrechtelijk beschermd zijn, staan als eigen schets.</p></div></main></body></html>'''
(root/'out'/'index.html').write_text(page)
print(n)
