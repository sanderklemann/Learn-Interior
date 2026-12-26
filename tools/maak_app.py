#!/usr/bin/env python3
"""Stelt de app samen in docs/ uit de gebouwde lessen (out/-mappen).

Gebruik: python3 tools/maak_app.py [bronmap]
bronmap bevat kleurlessen/, lessen-basis/, lessen-lms/, lessen-rbb/ en
prototypes/structuur/k6.html (standaard /mnt/project-files).
De startpagina komt uit bron/app/index.src.html; lessen en herhaalvragen
worden uit de lespagina's zelf gehaald.
"""
import json, pathlib, re, shutil, sys

repo = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files')
out = repo / 'docs'

SETS = {
    'kleurlessen': ['K'],
    'lessen-basis': ['EP', 'OT', 'MR'],
    'lessen-lms': ['LI', 'MA', 'ST'],
    'lessen-rbb': ['RP', 'BW', 'BK'],
}
TERUG_CSS = ('.terug{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 16px;'
             'margin:0 0 10px;border:2px solid var(--line);border-radius:999px;color:var(--ink);'
             'text-decoration:none;font-weight:600;font-size:16px;background:var(--card)}'
             '.terug:active{transform:scale(.97)}\n')

if out.exists():
    shutil.rmtree(out)
(out / 'img').mkdir(parents=True)

files = {}  # code -> (pad, tekst)
for d, prefixes in SETS.items():
    o = src / d / 'out'
    for f in o.glob('*.html'):
        m = re.fullmatch(r'([a-z]+)(\d+)', f.stem)
        if m and m.group(1).upper() in prefixes:
            files[f.stem.upper()] = f.read_text()
    for img in (o / 'img').glob('*'):
        if (out / 'img' / img.name).exists():
            sys.exit(f'dubbele afbeelding: {img.name}')
        shutil.copy2(img, out / 'img' / img.name)

# K6 staat alleen in het structuurprototype; geef hem dezelfde terugknop als de andere lessen
k6 = (src / 'prototypes/structuur/k6.html').read_text()
if 'class="terug"' not in k6:
    k6 = k6.replace('</style>', '/* terugknop */\n' + TERUG_CSS + '</style>', 1)
    k6 = k6.replace('<header class="band"><div class="wrap">\n',
                    '<header class="band"><div class="wrap">\n<a class="terug" href="index.html#K">&larr; Overzicht Kleur</a>\n', 1)
    assert 'class="terug"' in k6
files['K6'] = k6

# naslagkaart standaardmaten (RP)
shutil.copy2(src / 'lessen-rbb/out/naslag.html', out / 'naslag.html')

key = lambda c: (re.match(r'[A-Z]+', c).group(), int(re.search(r'\d+', c).group()))
LL, Q = {}, []
for code in sorted(files, key=key):
    s = files[code]
    s = s.replace('href="index.html">&larr; Overzicht kleur', 'href="index.html#K">&larr; Overzicht Kleur')
    title = re.search(r'<title>Les [A-Z]+\d+: ([^<]+)</title>', s).group(1).strip()
    i = s.index('const Q=[')
    j = s.index('\n];', i)
    Q.append(f'{json.dumps(code)}:{s[i + 8:j + 2]}')
    dom = re.match(r'[A-Z]+', code).group()
    LL.setdefault(dom, []).append([code, title])
    (out / f'{code.lower()}.html').write_text(s)

extra = {'RP': [['naslag.html', 'Naslag: standaardmaten', 'Alle maten uit RP4 tot RP7 op één kaart']]}
data = (f'const LL={json.dumps(LL, ensure_ascii=False)};\n'
        f'const EXTRA={json.dumps(extra, ensure_ascii=False)};\n'
        'const Q={' + ',\n'.join(Q) + '};\n')
# twee extra beeldvragen voor K6 uit het prototype
data += ("Q.K6.unshift(...[\n"
         "  {q:'Het vlakje is neutraal grijs op een groot geel vlak. Welke zweem krijgt het grijs?',vis:'<div class=\"demo\"><div style=\"background:#f2cf1d\"><i style=\"background:#9b9b9b\"></i></div></div>',o:['Een gelige zweem','Een blauwviolette zweem','Geen zweem, grijs blijft grijs'],a:1,e:'De omgeving duwt het grijs naar de tegenkleur van geel: blauwviolet.'},\n"
         "  {q:'Je houdt een staal lichtgrijs tegen je donkergroene wand. Hoe oogt het staal waarschijnlijk?',o:['Lichter en iets rozig','Donkerder en iets groenig','Precies zoals het op de wand zal worden'],a:0,e:'Donker eromheen maakt het staal lichter, groen eromheen geeft een zweem van de tegenkleur: rozig.'}]);\n")

# de drie belangrijkste vragen per les (volgnummers vanaf 1), die in de herhaling terugkomen
kies = json.loads((repo / 'bron/app/herhaling.json').read_text())
codes = {l[0] for v in LL.values() for l in v}
if set(kies) != codes or any(len(set(v)) != 3 for v in kies.values()):
    sys.exit(f'herhaling.json: elke les precies 3 vragen; verschil: {set(kies) ^ codes}')
data += f'const KIES={json.dumps(kies)};\n'

# uitgelichte begrippen op de startpagina: [les, titel, uitleg, label], elk domein doet mee
begrippen = json.loads((repo / 'bron/app/begrippen.json').read_text())
fout = [b[0] for b in begrippen if len(b) != 4 or b[0] not in codes]
zonder = set(LL) - {re.match(r'[A-Z]+', b[0]).group() for b in begrippen}
if fout or zonder:
    sys.exit(f'begrippen.json: onjuiste regels {fout}, domeinen zonder begrip {zonder}')
data += f'const BEGRIPPEN={json.dumps(begrippen, ensure_ascii=False)};\n'

# een icoon per domein, ook gebruikt in de kamers en in de terugknop van de lessen (mobiel.py)
iconen = {d: (repo / f'bron/app/domeinen/{d.lower()}.svg').read_text().strip() for d in LL}
icoon_js = f'const ICOON={json.dumps(iconen).replace("</", "<" + chr(92) + "/")};\n'
data += icoon_js

hub = (repo / 'bron/app/index.src.html').read_text().replace('/*DATA*/', data)
(out / 'index.html').write_text(hub)
(out / '.nojekyll').write_text('')

# kamers beoordelen: per domein een getekende kamer met fouten (bron/kamers)
kam = repo / 'bron/kamers'
delen = [(kam / 'teken.js').read_text(), icoon_js]
for dom, lessen in LL.items():
    js = (kam / f'{dom.lower()}.js').read_text()
    if fout := set(re.findall(r"les:'(\w+)'", js)) - {l[0] for l in lessen}:
        sys.exit(f'kamers/{dom.lower()}.js verwijst naar lessen buiten het domein: {fout}')
    delen.append(js)
delen.append(f'const LES={json.dumps(dict(l for v in LL.values() for l in v), ensure_ascii=False)};\n')
(out / 'kamer.html').write_text((kam / 'kamer.html').read_text().replace('/*KAMERS*/', '\n'.join(delen)))

n = sum(len(v) for v in LL.values())
print(f'{n} lessen in {len(LL)} domeinen:', {k: len(v) for k, v in LL.items()})
print('afbeeldingen:', len(list((out / 'img').iterdir())))

# installeerbaar maken (manifest, iconen, service worker)
import subprocess
subprocess.run([sys.executable, str(repo / 'tools/kaarten.py')], check=True)
subprocess.run([sys.executable, str(repo / 'tools/mobiel.py')], check=True)
subprocess.run([sys.executable, str(repo / 'tools/pwa.py')], check=True)
