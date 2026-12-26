import re, pathlib, html, json, shutil
root = pathlib.Path(__file__).parent
css = (root/'common.css').read_text()
cjs = (root/'common.js').read_text() + '\n' + (root/'games.js').read_text()
TPL = (root.parent/'kleurlessen'/'build.py').read_text().split("TPL = '''",1)[1].split("'''",1)[0]
TPL = TPL.replace('<p class="sub">Kleur · les {num}', '<p class="sub">{dom} · les {num}')
TPL = TPL.replace('<a class="terug" href="index.html">&larr; Overzicht kleur</a>', '<a class="terug" href="index.html#{pre}">&larr; Overzicht {dom}</a>')
assert '{dom}' in TPL and '{pre}' in TPL
DOMS = {'LI':'Licht','MA':'Materialen en afwerkingen','ST':'Stijl- en designgeschiedenis'}
idx = {k:[] for k in DOMS}
P2 = '''<section class="part" id="p2">
<section id="g1">
<div class="head"><h2 id="gt"></h2><span class="step" id="s1"></span></div>
<p id="q1" style="font-size:19px;margin:0 0 10px"></p>
<div id="ga"></div>
<div class="res" id="r1" hidden></div>
</section>
<section id="g2" hidden>
<div class="head"><h2>Begripsvragen</h2><span class="step" id="s2"></span></div>
<div id="qa"></div>
</section>
</section>'''
# beeldvragen (beeldvragen.json) komen achter de vragen in Q; hun nummers in herhaling.json tellen dus door
BV = json.loads((root/'beeldvragen.json').read_text())
def beeldvraag(v):
    B = BV['beelden']
    img = lambda n: f'<img{"" if n.startswith(("bv-", "st")) and not n.startswith("steen") else ' class="vul"'} src="img/{n}.jpg" alt="{html.escape(B[n]["alt"])}">'
    q = {'q': v['q'], 'a': v['a']}
    if 'fotos' in v:
        namen = v['fotos']
        q['o'] = [img(n) for n in namen]
        q['w'] = [None if i == v['a'] else f'Dit is {B[n]["naam"]}.' for i, n in enumerate(namen)]
    else:
        namen = [v['beeld']]
        q['vis'] = f'<figure class="ph bv">{img(v["beeld"])}</figure>'
        q['o'], q['w'] = v['o'], v['w']
    assert 0 <= v['a'] < len(q['o']) == len(q['w'])
    bron = ' · '.join(f'{B[n]["naam"][0].upper()}{B[n]["naam"][1:]}. {B[n]["bron"]}' for n in namen)
    q['e'] = f'{v["e"]}</p><p class="cite">{bron}'
    return ' ' + json.dumps(q, ensure_ascii=False)
def voegtoe(code, ljs):
    vs = BV['vragen'].get(code)
    if not vs: return ljs
    i = ljs.index('const Q=[')
    j = ljs.index('\n];', i)
    return ljs[:j].rstrip().rstrip(',') + ',\n' + ',\n'.join(map(beeldvraag, vs)) + ljs[j:]
(root/'out'/'img').mkdir(parents=True, exist_ok=True)
for f in (root/'img').glob('*.jpg'): shutil.copy2(f, root/'out'/'img'/f.name)
def key(f): m=re.match(r'([a-z]+)(\d+)',f.stem); return (m.group(1), int(m.group(2)))
for f in sorted((root/'src').glob('*.html'), key=key):
    s = f.read_text()
    m = re.match(r'<!--meta\n(.*?)\n-->\n', s, re.S)
    meta = dict(l.split(': ', 1) for l in m.group(1).splitlines())
    rest = s[m.end():]
    body, ljs = rest.split('<script>', 1)
    ljs = ljs.rsplit('</script>', 1)[0]
    ljs = voegtoe(meta['num'], ljs)
    if 'id="p2"' not in body:
        body = body.rstrip() + '\n' + P2
    d = meta['num'][:2]
    out = TPL.format(pre=d, css=css, cjs=cjs, body=body.strip(), ljs=ljs.strip(), dom=DOMS[d],
                     search=html.escape(meta['search']), num=meta['num'], title=meta['title'],
                     sub=meta['sub'], duur=meta['duur'],
                     foot=meta.get('foot', "Video's en bronnen openen buiten de app."))
    (root/'out'/(f.stem+'.html')).write_text(out)
    idx[d].append((meta['num'], meta['title'], meta['sub'], meta['duur'], f.stem+'.html'))
    print(f.stem, len(out))
(root/'out'/'lessen.json').write_text(json.dumps(idx, ensure_ascii=False))
