import re, pathlib, html, sys
root = pathlib.Path(__file__).parent
css = (root/'common.css').read_text() + (root/'extra.css').read_text()
cjs = (root/'common.js').read_text() + '\n' + (root/'game.js').read_text()
DOM = {'EP':'Ontwerpelementen en -principes','OT':'Ontwerpproces en tekeningen','MR':'Mens en ruimte'}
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
<!-- ================= DEEL 2 TOETS ================= -->
<section class="part" id="p2">
<section id="g1">
<div class="head"><h2>{gname}</h2><span class="step" id="s1"></span></div>
<p id="q1" style="font-size:19px;margin:0 0 10px"></p>
<div id="gb"></div>
<div class="res" id="r1" hidden></div>
</section>
<section id="g2" hidden>
<div class="head"><h2>Begripsvragen</h2><span class="step" id="s2"></span></div>
<div id="qa"></div>
</section>
</section>
<p class="foot">{foot}</p>
</div></main>

<script>
{{
const LES='{num}';
{cjs}
/* ================= les {num} ================= */
{ljs}
const SUMMARY=()=>`In het spel had je <b>${{ggood}} van ${{GR.length}}</b> goed.`;
const RESET=()=>game(ROUNDS);
game(ROUNDS);
}}
</script>
</body>
</html>
'''
only = set(sys.argv[1:])
for f in sorted((root/'src').glob('*.html')):
    if only and f.stem not in only: continue
    s = f.read_text()
    m = re.match(r'<!--meta\n(.*?)\n-->\n', s, re.S)
    meta = dict(l.split(': ', 1) for l in m.group(1).splitlines())
    rest = s[m.end():]
    body, ljs = rest.split('<script>', 1)
    ljs = ljs.rsplit('</script>', 1)[0]
    num = meta['num']
    out = TPL.format(pre=num[:2], css=css, cjs=cjs, body=body.strip(), ljs=ljs.strip(), dom=DOM[num[:2]],
                     search=html.escape(meta['search']), num=num, title=meta['title'],
                     sub=meta['sub'], duur=meta['duur'], gname=meta['game'],
                     foot=meta.get('foot', 'Tekeningen in deze les zijn schematisch. Links openen de bron in een nieuw venster.'))
    (root/'out'/(f.stem+'.html')).write_text(out)
    print(f.stem, len(out))
