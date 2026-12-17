"""Voegt videokaarten toe aan src/*.html van de lessen. Gebruik: python3 insert.py [--write]
Idempotent: een video die al in het bestand staat wordt overgeslagen. Leest elk bestand vlak voor het schrijven."""
import sys, re, html, os
sys.path.insert(0, os.path.dirname(__file__))
from videos import V

BASE = '/mnt/project-files'
DIRS = {'li': 'lessen-lms', 'ma': 'lessen-lms', 'st': 'lessen-lms',
        'ep': 'lessen-basis', 'ot': 'lessen-basis', 'mr': 'lessen-basis',
        'rp': 'lessen-rbb', 'bw': 'lessen-rbb', 'bk': 'lessen-rbb'}
WRITE = '--write' in sys.argv
e = html.escape

def card(vid, title, chan, dur, tip):
    return ('\n<div class="vid"><div class="pl" aria-hidden="true"></div><div>\n'
            f'<b>{e(title)}</b>\n'
            f'<span class="meta">kanaal {e(chan)} · {dur}</span><br>\n'
            f'<span class="chk">{e(tip)}</span><br>\n'
            f'<a href="https://www.youtube.com/watch?v={vid}" target="_blank" rel="noopener">Bekijk op YouTube</a>\n'
            '</div></div>')

problems = 0
for les, vids in V.items():
    path = f"{BASE}/{DIRS[les[:2]]}/src/{les}.html"
    s = open(path, encoding='utf-8').read()
    orig = s
    for vid, title, chan, dur, tip, anchor in vids:
        if f'watch?v={vid}' in s:
            continue
        heads = [m for m in re.finditer(r'<h3[^>]*>(.*?)</h3>', s, re.S) if re.sub('<[^>]+>', '', m.group(1)).strip().startswith(anchor)]
        if len(heads) != 1:
            print(f'{les}: anker "{anchor}" gevonden {len(heads)}x'); problems += 1; continue
        end = s.find('</article>', heads[0].end())
        if end < 0:
            print(f'{les}: geen </article> na "{anchor}"'); problems += 1; continue
        end += len('</article>')
        # na eerder ingevoegde kaarten direct achter dit blok
        while s.startswith('\n<div class="vid">', end):
            end = s.index('</div></div>', end) + len('</div></div>')
        s = s[:end] + card(vid, title, chan, dur, tip) + s[end:]
        # bronnenlijst
        m = re.search(r'<summary>Alle bronnen</summary>\s*<div><ul class="src">(.*?)</ul>', s, re.S)
        if m:
            li = f'<li>{e(chan)}. <a href="https://www.youtube.com/watch?v={vid}" target="_blank" rel="noopener">{e(title)}</a> (video).</li>\n'
            s = s[:m.end(1)] + li + s[m.end(1):]
        else:
            print(f'{les}: geen bronnenlijst')
    if s != orig:
        n = s.count('class="vid"') - orig.count('class="vid"')
        print(f'{les}: +{n} video')
        if WRITE:
            cur = open(path, encoding='utf-8').read()
            if cur != orig:
                print(f'{les}: bestand veranderd tijdens run, overgeslagen'); problems += 1; continue
            open(path, 'w', encoding='utf-8').write(s)
print('problemen:', problems)
