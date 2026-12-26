#!/usr/bin/env python3
"""Kleine tekentaal voor de afbeeldingen op de leskaarten (zie tools/kaarten.py).

scene("kamer; bank 110; lijst 110 60; tekst 260 40 16 'Label'") geeft een SVG van 320 x 200.
Opdrachten staan los met puntkomma's. Meubels: `naam x [y] [schaal] [kleur]`,
waarbij (x, y) het midden van de onderkant is; de vloer ligt op y=170.
"""
import html, math, shlex

KL = dict(groen='#7f9283', mos='#5c6f62', terra='#c86d51', hout='#8a7259', licht='#c9b08c', inkt='#3b3a36',
          zand='#d9cfbf', muur='#efe9df', wit='#fbf9f5', geel='#f2c55c', blauw='#5a6b8a', grijs='#a9a59b',
          lucht='#bcd3dc', rood='#b8392b', roze='#e3b7ac', beton='#bdbab2')
INK = KL['inkt']


def k(c, std=None):
    c = c or std
    return KL.get(c, c)


def R(x, y, w, h, f, r=0, extra=''):
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" fill="{f}"{f" rx={chr(34)}{r:g}{chr(34)}" if r else ""}{extra}/>'


def C(x, y, r, f, extra=''):
    return f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{f}"{extra}/>'


def L(x1, y1, x2, y2, c=INK, w=3, extra=''):
    return f'<path d="M{x1:g} {y1:g}L{x2:g} {y2:g}" stroke="{c}" stroke-width="{w:g}" stroke-linecap="round" fill="none"{extra}/>'


def P(d, f='none', s=None, w=3, extra=''):
    st = f' stroke="{s}" stroke-width="{w:g}" stroke-linecap="round" stroke-linejoin="round"' if s else ''
    return f'<path d="{d}" fill="{f}"{st}{extra}/>'


def T(x, y, size, t, c=INK, anchor='middle', weight=600):
    return (f'<text x="{x:g}" y="{y:g}" font-size="{size:g}" font-weight="{weight}" fill="{c}" text-anchor="{anchor}">'
            f'{html.escape(t)}</text>')


W, Z, H, HL = KL['wit'], KL['zand'], KL['hout'], KL['licht']

# elk symbool: functie(kleur) -> svg, midden onderaan op (0,0)
SYM = {
    'bank': lambda c: R(-62, -44, 124, 34, k(c, 'groen'), 9) + R(-70, -34, 18, 28, k(c, 'groen'), 7) + R(52, -34, 18, 28, k(c, 'groen'), 7)
    + R(-54, -26, 108, 18, W, 5, ' opacity=".22"') + R(-58, -7, 5, 7, INK) + R(53, -7, 5, 7, INK),
    'fauteuil': lambda c: R(-24, -48, 48, 38, k(c, 'terra'), 10) + R(-31, -32, 13, 25, k(c, 'terra'), 6) + R(18, -32, 13, 25, k(c, 'terra'), 6)
    + R(-19, -24, 38, 15, W, 4, ' opacity=".22"') + R(-24, -7, 4, 7, INK) + R(20, -7, 4, 7, INK),
    'stoel': lambda c: P('M-13 0V-58M-13 -30H14V0', s=k(c, 'hout'), w=5) + P('M-13 -56V-42', s=k(c, 'hout'), w=8),
    'stoelr': lambda c: P('M13 0V-58M13 -30H-14V0', s=k(c, 'hout'), w=5) + P('M13 -56V-42', s=k(c, 'hout'), w=8),
    'tafel': lambda c: R(-60, -52, 120, 7, k(c, 'hout'), 2) + R(-52, -46, 6, 46, k(c, 'hout')) + R(46, -46, 6, 46, k(c, 'hout')),
    'salontafel': lambda c: R(-34, -24, 68, 6, k(c, 'hout'), 2) + R(-28, -19, 5, 19, k(c, 'hout')) + R(23, -19, 5, 19, k(c, 'hout')),
    'bed': lambda c: R(-70, -56, 9, 56, H, 3) + R(-62, -30, 130, 20, W, 5) + R(-20, -34, 88, 24, k(c, 'groen'), 6) + R(-58, -40, 30, 13, W, 5)
    + R(-62, -11, 130, 6, H) + R(60, -6, 6, 6, H),
    'kast': lambda c: R(-30, -112, 60, 112, k(c, 'hout'), 2) + L(0, -108, 0, -5, INK, 1.5) + C(-6, -56, 2, INK) + C(6, -56, 2, INK),
    'dressoir': lambda c: R(-50, -40, 100, 32, k(c, 'hout'), 2) + L(-17, -38, -17, -10, INK, 1.5) + L(17, -38, 17, -10, INK, 1.5) + R(-44, -8, 5, 8, INK) + R(39, -8, 5, 8, INK),
    'boekenkast': lambda c: R(-32, -112, 64, 112, k(c, 'hout'), 2) + ''.join(R(-27, -107 + i * 27, 54, 22, KL['muur']) + ''.join(
        R(-25 + j * 9, -103 + i * 27 + (j * i) % 3 * 2, 6, 18 - (j * i) % 3 * 2, [KL['terra'], KL['groen'], KL['blauw'], KL['geel'], INK][(i + j) % 5]) for j in range(5 - i % 2)) for i in range(4)),
    'stalamp': lambda c: L(0, -4, 0, -92, INK, 3) + R(-13, -4, 26, 4, INK, 2) + P('M-11 -114H11L18 -90H-18Z', k(c, 'geel')),
    'tafellamp': lambda c: L(0, -3, 0, -22, INK, 3) + R(-9, -3, 18, 3, INK, 1) + P('M-9 -40H9L15 -20H-15Z', k(c, 'geel')),
    'plant': lambda c: P('M-12 -24H12L9 0H-9Z', KL['terra']) + ''.join(
        P(f'M0 -24Q{a} {b} {a * 2} {b * 1.7 - 14:g}Q{a * .2:g} {b * 1.3 - 10:g} 0 -24Z', k(c, 'mos')) for a, b in [(-14, -36), (14, -36), (-6, -48), (7, -46), (-18, -22), (18, -22)]),
    'mens': lambda c: C(0, -98, 11, k(c, 'inkt')) + R(-13, -84, 26, 44, k(c, 'inkt'), 9) + R(-11, -46, 9, 46, k(c, 'inkt'), 4) + R(2, -46, 9, 46, k(c, 'inkt'), 4),
    'zitter': lambda c: C(-4, -76, 10, k(c, 'inkt')) + R(-14, -64, 20, 36, k(c, 'inkt'), 8) + R(-12, -36, 34, 10, k(c, 'inkt'), 5) + R(13, -34, 9, 34, k(c, 'inkt'), 4),
    'deur': lambda c: R(-26, -114, 52, 114, INK, 2) + R(-22, -110, 44, 110, k(c, 'licht')) + C(15, -54, 3, INK),
    'trap': lambda c: P('M-60 0V-16H-36V-32H-12V-48H12V-64H36V-80H60V0Z', k(c, 'hout')),
    'aanrecht': lambda c: R(-70, -56, 140, 6, INK, 1) + R(-66, -50, 132, 46, k(c, 'groen')) + ''.join(L(x, -48, x, -6, W, 1.5) for x in (-33, 0, 33)) + R(-64, -4, 128, 4, INK),
    'koelkast': lambda c: R(-24, -108, 48, 108, k(c, 'grijs'), 5) + L(-22, -70, 22, -70, INK, 1.5) + L(-16, -84, -16, -76, INK, 3) + L(-16, -62, -16, -46, INK, 3),
    'oven': lambda c: R(-26, -52, 52, 52, k(c, 'grijs'), 3) + R(-19, -36, 38, 26, INK, 3) + L(-16, -43, 16, -43, W, 3),
    'pan': lambda c: R(-18, -20, 36, 20, k(c, 'inkt'), 4) + L(18, -15, 34, -18, k(c, 'inkt'), 4),
    'afzuigkap': lambda c: P('M-10 -70H10V-24L34 0H-34L-10 -24Z', k(c, 'grijs')),
    'toilet': lambda c: R(-26, -66, 16, 34, W, 3, f' stroke="{INK}" stroke-width="2"') + P('M-14 -34H26Q24 -14 8 -12V0H-10V-12Z', W, INK, 2),
    'wastafel': lambda c: P('M-28 -62H28Q24 -44 8 -44H-8Q-24 -44 -28 -62Z', W, INK, 2) + P('M0 -62V-74H10V-70', s=INK, w=3),
    'bad': lambda c: P('M-60 -38H60Q56 -6 36 -6H-36Q-56 -6 -60 -38Z', W, INK, 2) + R(-36, -6, 8, 6, INK) + R(28, -6, 8, 6, INK),
    'haard': lambda c: R(-46, -66, 92, 66, k(c, 'zand')) + R(-52, -72, 104, 8, H, 2) + R(-26, -44, 52, 44, INK, 4) + P('M0 -4Q-16 -8 -10 -22Q-4 -18 -2 -34Q14 -20 10 -8Z', KL['geel']),
    'tv': lambda c: R(-40, -48, 80, 46, INK, 3) + R(-36, -44, 72, 38, k(c, 'blauw'), 1),
    'raam': lambda c: R(-34, -80, 68, 80, INK, 2) + R(-30, -76, 28, 72, k(c, 'lucht')) + R(2, -76, 28, 72, k(c, 'lucht')) + R(-38, -2, 76, 6, INK, 1),
    'lijst': lambda c: R(-32, -44, 64, 44, INK) + R(-28, -40, 56, 36, k(c, 'terra')),
    'spiegel': lambda c: P('M0 -80A28 40 0 1 1 0 0A28 40 0 1 1 0 -80Z', KL['lucht'], k(c, 'hout'), 5) + L(-8, -56, 6, -26, W, 3),
    'gordijn': lambda c: R(-22, -140, 44, 140, k(c, 'terra'), 2) + ''.join(L(x, -138, x, -4, W, 1.5, ' opacity=".5"') for x in (-11, 0, 11)),
    'kleed': lambda c: P('M-80 0L-62 -12H62L80 0Z', k(c, 'roze')),
    'plank': lambda c: R(-40, 0, 80, 5, k(c, 'hout'), 1),
    'vaas': lambda c: P('M-5 -30H5Q4 -22 10 -14Q12 0 0 0Q-12 0 -10 -14Q-4 -22 -5 -30Z', k(c, 'blauw')),
    'boeken': lambda c: R(-15, -24, 8, 24, KL['terra']) + R(-6, -20, 7, 20, KL['groen']) + R(2, -26, 8, 26, KL['blauw']) + R(11, -18, 6, 18, KL['geel']),
    'peer': lambda c: P('M0 -62A24 24 0 0 1 12 -18V-10H-12V-18A24 24 0 0 1 0 -62Z', k(c, 'geel')) + R(-11, -10, 22, 12, KL['grijs'], 3) + L(-10, -4, 10, -4, INK, 1.5),
    'zon': lambda c: C(0, 0, 17, k(c, 'geel')) + ''.join(L(23 * math.cos(a), 23 * math.sin(a), 31 * math.cos(a), 31 * math.sin(a), k(c, 'geel'), 4) for a in [i * math.pi / 4 for i in range(8)]),
    'maan': lambda c: P('M10 -19A21 21 0 1 0 10 19A24 24 0 0 1 10 -19Z', k(c, 'geel')),
    'oog': lambda c: P('M-34 0Q0 -32 34 0Q0 32 -34 0Z', W, INK, 3) + C(0, 0, 12, k(c, 'mos')) + C(0, 0, 5.5, INK),
    'vlam': lambda c: P('M0 0Q-22 -4 -14 -28Q-6 -22 -4 -46Q22 -24 14 -8Q10 0 0 0Z', k(c, 'terra')) + P('M0 -2Q-9 -6 -4 -18Q6 -14 6 -6Q4 -2 0 -2Z', KL['geel']),
    'druppel': lambda c: P('M0 -34Q14 -14 12 -8A12 12 0 0 1 -12 -8Q-14 -14 0 -34Z', k(c, 'blauw')),
    'boek': lambda c: P('M0 -36Q-20 -46 -42 -38V-2Q-20 -10 0 0Q20 -10 42 -2V-38Q20 -46 0 -36Z', W, INK, 2.5) + L(0, -36, 0, 0, INK, 2) + ''.join(L(a, y, b, y, KL['grijs'], 2) for y in (-28, -20, -12) for a, b in ((-34, -8), (8, 34))),
    'papier': lambda c: R(-28, -76, 56, 76, W, 2, f' stroke="{INK}" stroke-width="2"') + ''.join(L(-18, -62 + i * 12, 18 - (i % 2) * 10, -62 + i * 12, k(c, 'grijs'), 3) for i in range(5)),
    'kwast': lambda c: R(-5, -74, 10, 38, H, 4) + R(-15, -38, 30, 12, KL['grijs']) + P('M-15 -26H15V-6Q8 -10 4 0Q-4 -8 -8 -2Q-12 -8 -15 -4Z', k(c, 'terra')),
    'blik': lambda c: R(-24, -44, 48, 44, KL['grijs'], 4) + R(-24, -30, 48, 18, W) + P('M-24 -44A24 8 0 0 1 24 -44A24 8 0 0 1 -24 -44Z', k(c, 'terra'), INK, 1.5) + P('M-24 -40Q0 -78 24 -40', s=INK, w=2),
    'staal': lambda c: R(-20, -56, 40, 56, W, 3, f' stroke="{KL["grijs"]}" stroke-width="1.5"') + R(-16, -52, 32, 36, k(c, 'terra')),
    'liniaal': lambda c: R(-70, -20, 140, 20, k(c, 'geel'), 2) + ''.join(L(-62 + i * 10.3, -20, -62 + i * 10.3, -12 if i % 2 else -7, INK, 1.5) for i in range(13)),
    'potlood': lambda c: P('M-4 -4L4 -4L4 -60H-4Z', k(c, 'geel')) + P('M-4 -4L0 6L4 -4Z', HL) + R(-4, -66, 8, 6, KL['terra']),
    'loep': lambda c: C(0, -40, 24, k(c, 'lucht'), f' stroke="{INK}" stroke-width="5" fill-opacity=".45"') + L(17, -23, 38, 0, INK, 8),
    'weegschaal': lambda c: L(0, 0, 0, -70, INK, 4) + R(-20, -4, 40, 5, INK, 2) + L(-48, -64, 48, -64, INK, 4) + ''.join(P(f'M{x} -64L{x - 18} -34H{x + 18}ZM{x - 20} -34Q{x} -18 {x + 20} -34Z', k(c, 'terra') if x < 0 else KL['groen'], INK, 1.5) for x in (-48, 48)),
    'huis': lambda c: P('M-46 -52L0 -92L46 -52V0H-46Z', k(c, 'zand'), INK, 3) + R(-10, -32, 20, 32, H) + R(-34, -40, 16, 16, KL['lucht']) + R(18, -40, 16, 16, KL['lucht']),
    'boom': lambda c: R(-6, -40, 12, 40, H) + C(0, -62, 30, k(c, 'mos')) + C(-18, -48, 18, k(c, 'mos')) + C(18, -48, 18, k(c, 'mos')),
    'den': lambda c: R(-5, -20, 10, 20, H) + P('M0 -100L22 -62H12L30 -38H16L34 -14H-34L-16 -38H-30L-12 -62H-22Z', k(c, 'mos')),
    'blad': lambda c: P('M0 0Q-30 -20 0 -60Q30 -20 0 0Z', k(c, 'mos')) + L(0, 4, 0, -46, W, 2),
    'oor': lambda c: P('M-2 0Q-14 -4 -10 -18Q-22 -30 -16 -46Q-8 -62 10 -58Q28 -50 20 -28Q12 -18 12 -8Q8 2 -2 0Z', k(c, 'roze'), INK, 2.5) + P('M-6 -40Q4 -54 12 -40Q12 -30 2 -26', s=INK, w=2.5),
    'geluid': lambda c: ''.join(P(f'M{i * 11} {-9 - i * 9}Q{i * 11 + 9 + i * 3} 0 {i * 11} {9 + i * 9}', s=k(c, 'terra'), w=3.5) for i in range(3)),
    'geluidl': lambda c: ''.join(P(f'M{-i * 11} {-9 - i * 9}Q{-i * 11 - 9 - i * 3} 0 {-i * 11} {9 + i * 9}', s=k(c, 'terra'), w=3.5) for i in range(3)),
    'speaker': lambda c: R(-20, -64, 40, 64, INK, 4) + C(0, -44, 9, k(c, 'grijs')) + C(0, -18, 13, k(c, 'grijs')),
    'wolk': lambda c: P('M-34 0A14 14 0 0 1 -30 -26A20 20 0 0 1 8 -34A17 17 0 0 1 32 -22A12 12 0 0 1 34 0Z', k(c, 'grijs')),
    'telefoon': lambda c: R(-20, -76, 40, 76, INK, 7) + R(-16, -68, 32, 58, k(c, 'terra'), 1),
    'kubus': lambda c: P('M-30 -16L0 0V-34L-30 -50Z', k(c, 'groen')) + P('M30 -16L0 0V-34L30 -50Z', k(c, 'groen'), extra=' opacity=".7"') + P('M-30 -50L0 -34L30 -50L0 -66Z', k(c, 'groen'), extra=' opacity=".45"'),
    'fabriek': lambda c: P('M-50 0V-44L-26 -60V-44L-2 -60V-44L22 -60V0Z', k(c, 'grijs')) + R(28, -84, 16, 84, KL['terra']) + ''.join(R(-42 + i * 22, -28, 12, 12, KL['geel']) for i in range(3)),
    'rolstoel': lambda c: C(0, -98 + 20, 10, INK) + R(-9, -66, 16, 32, INK, 7) + R(-9, -40, 32, 9, INK, 4) + R(16, -38, 8, 28, INK, 4) + P('M-15 -60V-32H18', s=k(c, 'terra'), w=4) + C(-6, -20, 19, 'none', f' stroke="{k(c, "terra")}" stroke-width="4"') + C(22, -6, 6, 'none', f' stroke="{k(c, "terra")}" stroke-width="3"'),
}


def scene(src):
    out = [R(0, 0, 320, 200, KL['muur'])]
    for deel in src.split(';'):
        a = shlex.split(deel)
        if not a:
            continue
        n, a = a[0], a[1:]
        f = lambda i, d=0: float(a[i]) if len(a) > i else d
        g = lambda i, d=None: a[i] if len(a) > i else d
        if n == 'kamer':
            out.append(R(0, 0, 320, 170, k(g(0), 'muur')) + R(0, 170, 320, 30, k(g(1), 'zand')))
        elif n == 'vlak':
            out.append(R(0, 0, 320, 200, k(g(0), 'muur')))
        elif n == 'split':
            out.append(R(0, 0, 160, 200, k(g(0), 'muur')) + R(160, 0, 160, 200, k(g(1), 'zand')))
        elif n == 'vloer':
            out.append(R(0, 170, 320, 30, k(g(0), 'zand')))
        elif n == 'plan':  # omtrek van een kamer van boven
            out.append(R(20, 14, 280, 172, W, 0, f' stroke="{INK}" stroke-width="7"'))
        elif n == 'rect':
            out.append(R(f(0), f(1), f(2), f(3), k(g(4), 'groen'), f(5)))
        elif n == 'kader':
            out.append(R(f(0), f(1), f(2), f(3), 'none', f(6), f' stroke="{k(g(4), "inkt")}" stroke-width="{f(5, 3):g}"'))
        elif n == 'rond':
            out.append(C(f(0), f(1), f(2), k(g(3), 'groen')))
        elif n == 'ring':
            out.append(C(f(0), f(1), f(2), 'none', f' stroke="{k(g(3), "inkt")}" stroke-width="{f(4, 3):g}"'))
        elif n == 'lijn':
            out.append(L(f(0), f(1), f(2), f(3), k(g(4), 'inkt'), f(5, 3)))
        elif n == 'stip':
            out.append(L(f(0), f(1), f(2), f(3), k(g(4), 'terra'), f(5, 3), ' stroke-dasharray="7 7"'))
        elif n in ('pijl', 'maat'):
            x1, y1, x2, y2, c, w = f(0), f(1), f(2), f(3), k(g(4), 'terra'), f(5, 3)
            h = math.atan2(y2 - y1, x2 - x1)
            punt = lambda x, y, h: P('M' + 'L'.join(f'{x - 10 * math.cos(h + b):.1f} {y - 10 * math.sin(h + b):.1f}' if b else f'{x:g} {y:g}' for b in (.5, 0, -.5)), s=c, w=w)
            out.append(L(x1, y1, x2, y2, c, w) + punt(x2, y2, h) + (punt(x1, y1, h + math.pi) if n == 'maat' else ''))
        elif n == 'tekst':
            out.append(T(f(0), f(1), f(2), g(3), k(g(4), 'inkt')))
        elif n == 'pil':  # label in een afgerond vlak
            t, w = g(2), len(g(2)) * 7.6 + 18
            c = g(3)
            out.append(R(f(0) - w / 2, f(1) - 12, w, 24, k(c, 'wit'), 12) + T(f(0), f(1) + 5, 14, t, INK if c in (None, 'wit', 'geel', 'zand', 'roze') else W))
        elif n == 'pad':
            out.append(P(g(0), k(g(1), 'groen') if g(1) != '-' else 'none', k(g(2)) if g(2) else None, f(3, 3)))
        elif n == 'kruis':
            x, y, r = f(0), f(1), f(2, 10)
            out.append(L(x - r, y - r, x + r, y + r, KL['rood'], 6) + L(x - r, y + r, x + r, y - r, KL['rood'], 6))
        elif n == 'vink':
            x, y, r = f(0), f(1), f(2, 10)
            out.append(P(f'M{x - r:g} {y:g}L{x - r / 4:g} {y + r * .8:g}L{x + r:g} {y - r * .8:g}', s=KL['mos'], w=6))
        elif n == 'hanglamp':  # x, onderkant kap, schaal, kleur
            x, y, s = f(0), f(1, 70), f(2, 1)
            out.append(L(x, 0, x, y - 18 * s, INK, 2) + P(f'M{x - 7 * s:g} {y - 20 * s:g}H{x + 7 * s:g}L{x + 24 * s:g} {y:g}H{x - 24 * s:g}Z', k(g(3), 'terra')))
        elif n == 'licht':  # lichtbundel: x top, y top, x onder links, x onder rechts, y onder
            out.append(P(f'M{f(0):g} {f(1):g}L{f(2):g} {f(4):g}H{f(3):g}Z', KL['geel'], extra=f' opacity="{f(5, .45):g}"'))
        elif n in SYM:
            x, y, s = f(0), f(1, 170), f(2, 1)
            out.append(f'<g transform="translate({x:g} {y:g}) scale({s:g})">{SYM[n](g(3))}</g>')
        else:
            raise ValueError(f'onbekende tekenopdracht: {n}')
    return '<svg viewBox="0 0 320 200" aria-hidden="true">' + ''.join(out) + '</svg>'


def balken(spec):
    """label;waarde;tekst[;kleur] gescheiden door |  -> horizontale staven op schaal"""
    rijen = [r.split(';') for r in spec.split('|')]
    top = max(float(r[1]) for r in rijen)
    n = len(rijen)
    h = min(48, 176 / n)
    y0 = (200 - n * h) / 2
    w = min(220, 290 - 8.6 * max(len(r[2]) for r in rijen))  # ruimte voor de langste waarde
    out = [R(0, 0, 320, 200, KL['muur'])]
    for i, r in enumerate(rijen):
        y = y0 + i * h
        out.append(T(14, y + h * .36, min(14, h * .36), r[0], anchor='start', weight=500))
        out.append(R(14, y + h * .46, w, h * .3, KL['zand'], 4) + R(14, y + h * .46, max(3, w * float(r[1]) / top), h * .3, k(r[3] if len(r) > 3 else None, 'groen'), 4))
        out.append(T(22 + w, y + h * .74, 15, r[2], anchor='start'))
    return '<svg viewBox="0 0 320 200" aria-hidden="true">' + ''.join(out) + '</svg>'


def groot(spec):
    """grote tekst|bijschrift"""
    t, _, sub = spec.partition('|')
    size = min(84, 300 / (len(t) * .56))
    return (f'<svg viewBox="0 0 320 200" aria-hidden="true">{R(0, 0, 320, 200, KL["muur"])}{C(160, 96, 86, KL["zand"], " opacity=" + chr(34) + ".55" + chr(34))}'
            f'<text x="160" y="{(104 if sub else 112) + size * .22:g}" font-size="{size:g}" font-weight="500" fill="{KL["terra"]}" text-anchor="middle" style="font-family:\'Cormorant Garamond\',Georgia,serif">{html.escape(t)}</text>'
            + (T(160, 172, 15, sub) if sub else '') + '</svg>')
