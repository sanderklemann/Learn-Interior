#!/usr/bin/env python3
"""Zet de korte versie (5 of 6 veegkaarten) boven aan de theorie van elke les.

Gebruik: python3 tools/kaarten.py   (maak_app.py roept dit zelf aan)
De kaarten staan in bron/app/kaarten/*.txt, per kaart een blok:

    k: #d1a               beeld
    # Titel [Label]       label is optioneel (Vuistregel, Onderbouwd, ...)
    Eén of twee zinnen, met **vet** voor het kernwoord.

Een les begint met `== EP1`. Soorten beeld:
    k: selector           kopie van een figuur uit de volledige uitleg; `^` erachter neemt
                          de hele vergelijking (.ab) mee, `@2` het tweede element, `+` erachter
                          maakt het kader ruimer als de tekening buiten haar viewBox valt
    f: naam               foto uit img/, met de bronvermelding uit de les
    d: naam=tekst|...     twee foto's naast elkaar
    v: #kleur=tekst|...   kleurvlakken
    s: ...  b: ...  g: ...  tekening, staafjes of groot getal (zie tekening.py)
De kaarten vervangen het blok "In het kort"; de volledige uitleg staat eronder.
"""
import html, pathlib, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from tekening import balken, groot, scene

repo = pathlib.Path(__file__).resolve().parent.parent
out = repo / 'docs'

CSS = """<style id="kaartstijl">
.kort{margin:0 0 30px}
.kort .rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 calc(-1*max(4vw,16px));padding:2px max(4vw,16px) 6px;scroll-padding:0 max(4vw,16px);overscroll-behavior-x:contain}
.kort .rail::-webkit-scrollbar{display:none}
.kort .rail:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}
.kk{flex:0 0 94%;scroll-snap-align:center;scroll-snap-stop:always;background:var(--card);border:2px solid var(--line);border-radius:22px;overflow:hidden;display:flex;flex-direction:column;container-type:inline-size}
.kk .kv{aspect-ratio:8/5;max-height:44vh;width:100%;background:#efe9df;overflow:hidden;display:grid;grid-template-rows:minmax(0,1fr);place-items:center;position:relative;flex:none}
.kk .kv.kloon{background:var(--bg);padding:0 14px}
.kk .kv>svg{width:100%;height:100%;display:block}
.kk .kv>img{width:100%;height:100%;object-fit:cover;display:block}
.kk .kv.heel>img{object-fit:contain}
.kk .kv .kl{width:100%;transform-origin:center}
.kk .kv .kl>*{margin:0!important}
.kk .kl svg{max-width:100%}.kk .kl .sub{display:none}.kk .kl .strip{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}.kk .kl .ab figcaption{font-size:13px;line-height:1.3;overflow-wrap:anywhere}
.kk .kv.duo2{grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:3px;place-items:stretch}
.kk .duo2 div{position:relative;overflow:hidden}.kk .duo2 img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}
.kk .duo2 span,.kk .vlakken span{position:absolute;left:6px;right:6px;bottom:8px;text-align:center;font-weight:600;font-size:14px;line-height:1.25}
.kk .duo2 span i,.kk .vlakken span i{font-style:normal;background:#fbf9f5;color:#1e1e1c;border-radius:10px;padding:2px 8px;display:inline-block;max-width:100%}
.kk .kv.vlakken{display:flex;place-items:stretch}.kk .vlakken div{flex:1;position:relative;min-width:0}.kk .vlakken.veel span{font-size:clamp(11px,3cqi,14px);left:1px;right:1px}.kk .vlakken.veel span i{padding:2px 4px}
.kk .kt{padding:14px 18px 16px;display:flex;flex-direction:column;flex:1}
.kk h3{font-size:26px;line-height:1.12;margin:0 0 6px}
.kk .flag{margin:0 0 8px;align-self:flex-start}
.kk p{margin:0;font-size:17px;line-height:1.5}
.kk .bron{font-size:12px;line-height:1.35;color:var(--mute);margin-top:auto;padding-top:10px}.kk .bron a{color:inherit}
.kort .kn{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 12px}
.kort .kn button{min-width:52px;padding:0;font-size:22px;border-radius:999px}
.kort .stip{display:flex;gap:8px;align-items:center}.kort .stip i{width:9px;height:9px;border-radius:9px;background:var(--line);transition:width .2s,background-color .2s}
.kort .stip i.nu{width:26px;background:var(--acc)}
.kort .kd{display:flex;gap:10px;flex-wrap:wrap}.kort .kd button{flex:1 1 0;white-space:nowrap;padding:0 12px}
.uitleg>h2{border-top:2px solid var(--line);padding-top:24px;scroll-margin-top:0}
@media (min-width:701px){.kk{flex-basis:min(100%,640px)}.kk .kt{padding:18px 24px 20px}.kk h3{font-size:30px}.kk p{font-size:18px}.kk .bron{font-size:13px}}
@media (max-width:360px){.kort .kd button{padding:0 8px;font-size:15px}}
</style>
"""

JS = r"""<script>(()=>{
const S=document.getElementById('kort'),R=S.querySelector('.rail'),K=[...R.children],U=document.getElementById('uitleg'),B=[...S.querySelectorAll('.stip i')],
 [V,N]=S.querySelectorAll('.kn button');
/* figuren uit de volledige uitleg overnemen: de les heeft ze op dit punt al getekend */
S.querySelectorAll('[data-k]').forEach((v,n)=>{
 let [s,i]=v.dataset.k.split('@'),op=s.endsWith('^'),ruim=s.endsWith('+');if(op||ruim)s=s.slice(0,-1);
 let e=U.querySelectorAll(s)[(i||1)-1];if(op&&e)e=e.closest('.ab');
 if(!e){console.error('kaartbeeld ontbreekt',v.dataset.k);return}
 const c=e.cloneNode(true),ids={};
 [c,...c.querySelectorAll('[id]')].forEach(x=>{if(x.id){ids[x.id]='kk'+n+x.id;x.id=ids[x.id]}});
 [c,...c.querySelectorAll('*')].forEach(x=>{for(const a of [...x.attributes])if(a.value.includes('#')){const w=a.value.replace(/#([\w-]+)/g,(m,k)=>ids[k]?'#'+ids[k]:m);if(w!==a.value)x.setAttribute(a.name,w)}if(x.tabIndex>=0)x.setAttribute('tabindex','-1')});
 c.querySelectorAll('figcaption').forEach(x=>{if(!x.closest('.ab,.duo'))x.remove()});
 const d=document.createElement('div');d.className='kl';d.setAttribute('inert','');d.append(c);v.append(d);
 if(ruim)d.querySelectorAll('svg').forEach(x=>{const o=x.viewBox.baseVal,b=x.getBBox(),l=Math.min(o.x,b.x-4),t=Math.min(o.y,b.y-4);
  x.setAttribute('viewBox',[l,t,Math.max(o.x+o.width,b.x+b.width+4)-l,Math.max(o.y+o.height,b.y+b.height+4)-t].join(' '))});
});
const pas=()=>S.querySelectorAll('.kl').forEach(d=>{d.style.transform='';d.style.width='';const h=d.parentNode.clientHeight-20;if(d.offsetHeight>h&&h>0)d.style.transform=`scale(${h/d.offsetHeight})`});
new ResizeObserver(pas).observe(R);
let nu=0;
const stand=()=>{const m=R.scrollLeft+R.clientWidth/2;let b=1e9;K.forEach((k,i)=>{const a=Math.abs(k.offsetLeft-R.offsetLeft+k.offsetWidth/2-m);if(a<b){b=a;nu=i}});
 B.forEach((x,i)=>x.classList.toggle('nu',i===nu));V.disabled=!nu;N.disabled=nu===K.length-1;S.querySelector('.tel').textContent=`Kaart ${nu+1} van ${K.length}`};
const naar=i=>{const k=K[Math.max(0,Math.min(K.length-1,i))];R.scrollTo({left:k.offsetLeft-R.offsetLeft-(R.clientWidth-k.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
R.addEventListener('scroll',stand,{passive:true});V.onclick=()=>naar(nu-1);N.onclick=()=>naar(nu+1);
R.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();naar(nu+1)}if(e.key==='ArrowLeft'){e.preventDefault();naar(nu-1)}};
document.getElementById('kToets').onclick=()=>document.getElementById('toToets').click();
document.getElementById('kMeer').onclick=()=>U.scrollIntoView({behavior:'smooth'});
stand();
})()</script>
"""


def lees():
    lessen = {}
    for f in sorted((repo / 'bron/app/kaarten').glob('*.txt')):
        for deel in re.split(r'^== ', f.read_text(), flags=re.M)[1:]:
            code, _, rest = deel.partition('\n')
            code, kaarten = code.strip(), []
            for blok in re.split(r'\n\s*\n', rest.strip()):
                r = blok.split('\n')
                m = re.fullmatch(r'# (.+?)(?: \[(.+)\])?', r[1]) if len(r) == 3 else None
                if not m or not re.match(r'[kfdvsbg]: ', r[0]):
                    sys.exit(f'{f.name}, {code}: kaart niet goed opgebouwd:\n{blok}')
                kaarten.append((r[0][0], r[0][3:].strip(), m[1], m[2], r[2]))
            if code in lessen or not 5 <= len(kaarten) <= 6:
                sys.exit(f'{code}: dubbel of geen 5-6 kaarten ({len(kaarten)})')
            lessen[code] = kaarten
    return lessen


def bronnen(paginas):
    """afbeelding -> (alt, bijschrift) uit de foto's in de lessen"""
    b = {}
    for s in paginas.values():
        for m in re.finditer(r'<figure class="ph"[^>]*>\s*<img src="img/([\w-]+)\.jpg"[^>]*?alt="([^"]*)"[^>]*>\s*<figcaption>(.*?)</figcaption>', s, re.S):
            b.setdefault(m[1], (m[2], m[3]))
    return b


def krediet(cap):
    i = cap.find('Foto: ')
    return cap[i:] if i >= 0 else 'Beeld: ' + cap


def beeld(soort, w, fotos):
    """(html van het beeld, bronregel)"""
    if soort == 'k':
        return f'<div class="kv kloon" data-k="{html.escape(w)}"></div>', ''
    if soort in 'sbg':
        return f'<div class="kv">{dict(s=scene, b=balken, g=groot)[soort](w)}</div>', ''
    if soort == 'v':
        t = ''.join(f'<div style="background:{c}">' + (f'<span><i>{html.escape(n)}</i></span>' if n else '') + '</div>'
                    for c, _, n in (x.partition('=') for x in w.split('|')))
        return f'<div class="kv vlakken{" veel" if w.count("|") > 2 else ""}">{t}</div>', ''
    if soort == 'f':
        naam, _, wijze = w.partition(' ')
        alt, cap = fotos[naam]
        return f'<div class="kv{" heel" if wijze == "heel" else ""}"><img src="img/{naam}.jpg" alt="{alt}" loading="lazy"></div>', krediet(cap)
    delen = [x.partition('=') for x in w.split('|')]
    t = ''.join(f'<div><img src="img/{n}.jpg" alt="{fotos[n][0]}" loading="lazy"><span><i>{html.escape(l)}</i></span></div>' for n, _, l in delen)
    return f'<div class="kv duo2" style="--n:{len(delen)}">{t}</div>', ' · '.join(dict.fromkeys(krediet(fotos[n][1]) for n, _, _ in delen))


def main():
    lessen = lees()
    paginas = {p.stem.upper(): p.read_text() for p in out.glob('*.html') if re.fullmatch(r'[a-z]+\d+', p.stem)}
    if set(lessen) != set(paginas):
        sys.exit(f'kaarten: verschil met de lessen: {set(lessen) ^ set(paginas)}')
    fotos = bronnen(paginas)
    for code, s in paginas.items():
        kaarten = []
        for i, (soort, w, titel, label, tekst) in enumerate(lessen[code]):
            b, bron = beeld(soort, w, fotos)
            t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', html.escape(tekst, quote=False))
            kaarten.append(f'<article class="kk" aria-label="Kaart {i + 1} van {len(lessen[code])}">{b}<div class="kt"><h3>{html.escape(titel, quote=False)}</h3>'
                           + (f'<span class="flag">{label}</span>' if label else '') + f'<p>{t}</p>'
                           + (f'<p class="bron">{bron}</p>' if bron else '') + '</div></article>')
        n = len(kaarten)
        kort = ('<section class="kort" id="kort" aria-label="Korte versie">\n<div class="rail" tabindex="0">\n' + '\n'.join(kaarten) + '\n</div>\n'
                '<div class="kn"><button type="button" aria-label="Vorige kaart">&larr;</button>'
                f'<div class="stip" aria-hidden="true">{"<i></i>" * n}</div><span class="tel" aria-live="polite" style="position:absolute;clip-path:inset(50%)"></span>'
                '<button type="button" aria-label="Volgende kaart">&rarr;</button></div>\n'
                '<div class="kd"><button class="go" type="button" id="kToets">Naar de toets</button>'
                '<button type="button" id="kMeer">Volledige uitleg</button></div>\n</section>\n')
        s, a = re.subn(r'<div class="sum"[^>]*>.*?</div>\s*', '', s, count=1, flags=re.S)
        s, b = re.subn(r'(<section class="part show" id="p1">\s*)(.*?)(</section>)',
                       lambda m: m[1] + kort + '<div class="uitleg" id="uitleg">\n<h2>Volledige uitleg</h2>\n' + m[2] + '</div>\n' + m[3], s, count=1, flags=re.S)
        assert a == b == 1, (code, a, b)
        s = s.replace('</head>', CSS + '</head>', 1).replace('</body>', JS + '</body>', 1)
        (out / f'{code.lower()}.html').write_text(s)
    print(f'kaarten: {sum(map(len, lessen.values()))} in {len(lessen)} lessen')


if __name__ == '__main__':
    main()
