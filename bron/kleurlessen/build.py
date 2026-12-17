import re, pathlib, html
root = pathlib.Path(__file__).parent
css = (root/'common.css').read_text()
cjs = (root/'common.js').read_text()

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
<a class="terug" href="index.html">&larr; Overzicht kleur</a>
<p class="sub">Kleur · les {num} · ongeveer {duur} minuten</p>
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
/* ================= les {num} ================= */
{ljs}
}}
</script>
</body>
</html>
'''

for f in sorted((root/'src').glob('k*.html')):
    s = f.read_text()
    m = re.match(r'<!--meta\n(.*?)\n-->\n', s, re.S)
    meta = dict(l.split(': ', 1) for l in m.group(1).splitlines())
    rest = s[m.end():]
    body, ljs = rest.split('<script>', 1)
    ljs = ljs.rsplit('</script>', 1)[0]
    out = TPL.format(css=css, cjs=cjs, body=body.strip(), ljs=ljs.strip(),
                     search=html.escape(meta['search']), num=meta['num'], title=meta['title'],
                     sub=meta['sub'], duur=meta['duur'],
                     foot=meta.get('foot', 'Kleuren op een scherm zijn een benadering; elk scherm toont ze iets anders. Video\'s openen op YouTube.'))
    (root/'out'/(f.stem+'.html')).write_text(out)
    print(f.stem, len(out))
