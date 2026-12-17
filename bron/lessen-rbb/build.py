import re, pathlib, html, base64
root = pathlib.Path(__file__).parent
css = (root/'common.css').read_text() + (root/'extra.css').read_text()
cjs = (root/'common.js').read_text() + '\n' + (root/'games.js').read_text()
snd = (root/'sound.js').read_text()
stem = base64.b64encode((root/'assets'/'stem.mp3').read_bytes()).decode()

DOM = {'RP': 'Ruimtelijke planning', 'BW': 'Bouwkunde', 'BK': 'Binnenklimaat'}
FOOT = {'RP': 'Maten zijn vuistregels en richtlijnen uit de vakpraktijk, geen wettelijke eisen. Plattegronden zijn schematisch.',
        'BW': 'Deze les leert herkennen en begrijpen. Of een wand dragend is en wat eraan mag veranderen, beoordeelt altijd een constructeur.',
        'BK': 'De stem is een computerstem (eSpeak NG); de galm wordt in je browser nagemaakt met een rekenmodel en is een benadering. Gebruik een koptelefoon of goede speaker.'}

TPL = '''<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Les {num}: {title}</title>
<meta name="claude:search" content="{search}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
{css}</style>
</head>
<body>
<header class="band"><div class="wrap">
<a class="terug" href="index.html#{pre}">&larr; Overzicht {dom}</a>
<p class="sub">{dom} · les {num} · ongeveer {duur} minuten</p>
<h1>{title}</h1>
<p class="sub">{sub}</p>
<div class="tabs" role="tablist">
<button id="t1" class="on" role="tab" aria-selected="true">1 · Theorie</button>
<button id="t2" role="tab" aria-selected="false">2 · Toets</button>
</div>
</div></header>

<main class="band" style="padding-top:0"><div class="wrap">
{body}
<p class="foot">{foot}</p>
</div></main>

<script>
{{
const LES='{num}';
{cjs}
{snd}
/* ================= les {num} ================= */
{ljs}
}}
</script>
</body>
</html>
'''

lessons = []
key = lambda f: (f.stem[:2], int(re.sub(r'\D', '', f.stem) or 0))
for f in sorted((root/'src').glob('*.html'), key=key):
    s = f.read_text()
    m = re.match(r'<!--meta\n(.*?)\n-->\n', s, re.S)
    meta = dict(l.split(': ', 1) for l in m.group(1).splitlines())
    rest = s[m.end():]
    body, ljs = rest.split('<script>', 1)
    ljs = ljs.rsplit('</script>', 1)[0]
    pre = meta['num'][:2]
    sound = pre == 'BK'
    out = TPL.format(pre=pre, css=css, cjs=cjs, snd=(f"const STEM='{stem}';\n" + snd) if sound else '',
                     body=body.strip(), ljs=ljs.strip(), dom=DOM[pre],
                     search=html.escape(meta['search']), num=meta['num'], title=meta['title'],
                     sub=meta['sub'], duur=meta['duur'], foot=meta.get('foot', FOOT[pre]))
    (root/'out'/(f.stem+'.html')).write_text(out)
    lessons.append((pre, meta['num'], meta['title'], meta['sub'], f.stem))
    print(f.stem, len(out))

# naslagpagina
nb = (root/'naslag.html').read_text()
(root/'out'/'naslag.html').write_text(f'''<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Standaardmaten in huis</title>
<meta name="claude:search" content="Naslagkaart met standaardmaten voor het inrichten van een woning: looproutes, woonkamer, eetplek, keuken, slaapkamer en badkamer, met bronnen (NKBA, Homes and Gardens, Hall).">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>{nb}</body></html>''')

# overzichtspagina
cards = ''
for pre, name in DOM.items():
    items = [l for l in lessons if l[0] == pre]
    if not items: continue
    extra = '<a class="lc" href="naslag.html"><b>Naslag</b><span>Standaardmaten</span><small>Alle maten uit RP4 tot RP7 op één kaart</small></a>' if pre == 'RP' and (root/'out'/'naslag.html').exists() else ''
    cards += f'<h2 id="{pre}" style="margin-top:28px">{name}</h2><div class="lgrid">' + ''.join(
        f'<a class="lc" href="{st}.html"><b>{num}</b><span>{t}</span><small>{sb}</small></a>' for _, num, t, sb, st in items) + extra + '</div>'
idx = f'''<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lessen planning, bouwkunde en binnenklimaat</title>
<meta name="claude:search" content="Overzicht van 17 lessen uit een leerapp voor interieurontwerp: ruimtelijke planning en meubilair (zonering, looproutes, woonkamer, eetplek, keuken, slaapkamer en badkamer, met naslagkaart standaardmaten), bouwkunde (dragende wanden, bouwmethoden, wanden, vloeren) en binnenklimaat (nagalm met geluidsdemo, absorptie, geluidsisolatie, thermisch comfort, luchtkwaliteit). Elke les heeft theorie met bronnen en een speelse toets voor de tablet.">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<header class="band"><div class="wrap"><p class="sub">Leerapp interieurontwerp</p><h1>Planning, bouwkunde en binnenklimaat</h1>
<p class="sub">Drie domeinen, {len(lessons)} lessen. Elke les: theorie met bronnen, daarna een toets om te tikken, te vegen of te schuiven.</p></div></header>
<main class="band" style="padding-top:0"><div class="wrap">{cards}
<p class="foot">Lessen ruimtelijke planning beginnen met een casus: eerst zelf proberen, dan de uitleg. De lessen BK1 tot BK3 laten geluid horen; zet het geluid aan.</p></div></main></body></html>'''
(root/'out'/'index.html').write_text(idx)
print('index', len(idx))
