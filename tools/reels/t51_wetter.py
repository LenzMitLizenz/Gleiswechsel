"""t51 Der perfekte Moment kommt nie: Steile These (D), Look V4 Fake-Interface Wetter-Radar
(Hellmodus Weiss / Pink / Radar-Grün-Gelb-Rot, ohne echte App oder Marke).
Eine erfundene «Wechsel-Wetter»-App prognostiziert den perfekten Moment für den Jobwechsel:
Januar (Bonus kommt noch), Frühling (Projekt-Sturm), Sommer (Ferien-Hoch), Herbst (Budget-Nebel).
These als Meinung: Warten ist auch eine Entscheidung. Keine Zahlen, keine Kündigungsaufforderung.
Schluss mit Frage an die Community. Kartenwechsel und Zoom-Punch auf den Kicks von beats.py pop
(112 BPM, Kick auf Schritt 0 und 8 jedes Takts), Drop 0.3 s.
Aufruf: python3 t51_wetter.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t51_wetter"; DUR = 15.9
BGc = "#F6F5EF"; PK = "#FF2E88"; K = "#16161D"; WH = "#FFFFFF"; MAP = "#E3ECDD"; MAP2 = "#CFDCC8"
GN = "#2FCB6B"; YE = "#FFD21F"; RD = "#FF3B3B"; VI = "#B03BFF"; GY = "#8B90A0"; SKY = "#8FD3FF"
B = 60 / 112; BAR = 4 * B
KICKS = [i * 2 * B for i in range(20) if i * 2 * B < DUR]
SEASONS = [(1 * BAR, "JANUAR", "Bonus kommt noch.", "Lieber warten.", "snow", (GN, YE)),
           (2 * BAR, "FRÜHLING", "Projekt-Sturm.", "Jetzt nicht.", "storm", (YE, RD)),
           (3 * BAR, "SOMMER", "Ferien-Hoch.", "Nach den Ferien.", "sun", (GN, GN)),
           (4 * BAR, "HERBST", "Budget-Nebel.", "Nächstes Jahr dann.", "fog", (YE, VI))]
THESE = 5 * BAR; END = 6 * BAR


def last_kick(t):
    k = [x for x in KICKS if x <= t]
    return k[-1] if k else -9


def header(t):
    o = f'<rect x="50" y="250" width="980" height="150" rx="36" fill="{PK}"/>'
    o += txt(100, 322, "WECHSEL-WETTER", 46, WH, 400, "start", 1, "Archivo Black")
    o += txt(100, 372, "Standort: dein Job", 36, WH, 600, "start", .9, "Inter")
    o += f'<rect x="760" y="290" width="235" height="66" rx="33" fill="{WH}"/>'
    o += txt(877, 334, "Prognose live", 30, PK, 800, "middle", 1, "Inter")
    return o


def blob(cx, cy, r, col, op=.75):
    return f'<ellipse cx="{cx:.0f}" cy="{cy:.0f}" rx="{r:.0f}" ry="{r * .7:.0f}" fill="{col}" opacity="{op}"/>'


def radar(t, cols):
    o = f'<rect x="50" y="430" width="980" height="720" rx="36" fill="{MAP}"/>'
    o += '<clipPath id="m"><rect x="50" y="430" width="980" height="720" rx="36"/></clipPath><g clip-path="url(#m)">'
    # Fantasie-Landkarte: Flüsse, Strassen, Orte
    o += f'<path d="M50,820 C250,760 380,900 560,840 S880,760 1030,860" stroke="#9CC9E8" stroke-width="26" fill="none"/>'
    o += f'<path d="M200,430 L260,1150 M50,600 L1030,690 M700,430 L760,1150" stroke="{MAP2}" stroke-width="12" fill="none"/>'
    # Niederschlagszellen ziehen über die Karte
    drift = (t * 60) % 400
    c1, c2 = cols
    for i, (x, y, r) in enumerate(((300, 620, 170), (620, 980, 210), (860, 600, 150), (140, 1030, 120))):
        xx = x + drift - 200 + 30 * math.sin(t + i)
        col = c1 if i % 2 == 0 else c2
        o += blob(xx, y, r, GN, .55) + blob(xx + 10, y, r * .65, col, .75) + blob(xx + 15, y, r * .3, RD if col != GN else YE, .8)
    # Radar-Sweep
    a = t * 2.2
    cx, cy = 540, 790
    x2 = cx + 900 * math.cos(a); y2 = cy + 900 * math.sin(a)
    o += f'<line x1="{cx}" y1="{cy}" x2="{x2:.0f}" y2="{y2:.0f}" stroke="{K}" stroke-width="5" opacity=".35"/>'
    for r in (180, 360, 540):
        o += f'<circle cx="{cx}" cy="{cy}" r="{r}" stroke="{K}" stroke-width="3" fill="none" opacity=".15"/>'
    for x, y, s in ((260, 560, "Büro"), (760, 1080, "Zuhause"), (600, 500, "Sitzungszimmer")):
        o += f'<circle cx="{x}" cy="{y}" r="12" fill="{K}"/>' + txt(x + 24, y + 12, s, 34, K, 700, "start", 1, "Inter")
    o += '</g>'
    return o


def icon(kind, x, y, t):
    o = ""
    cloud = lambda cx, cy, c: (f'<circle cx="{cx - 50}" cy="{cy}" r="44" fill="{c}"/><circle cx="{cx + 10}" cy="{cy - 26}" r="60" fill="{c}"/>'
                               f'<circle cx="{cx + 66}" cy="{cy + 4}" r="40" fill="{c}"/><rect x="{cx - 94}" y="{cy}" width="200" height="44" rx="22" fill="{c}"/>')
    if kind == "sun":
        rot = t * 60
        o += f'<g transform="rotate({rot:.0f} {x} {y})">'
        for i in range(10):
            a = i * math.pi / 5
            o += f'<line x1="{x + 80 * math.cos(a):.0f}" y1="{y + 80 * math.sin(a):.0f}" x2="{x + 110 * math.cos(a):.0f}" y2="{y + 110 * math.sin(a):.0f}" stroke="{YE}" stroke-width="16" stroke-linecap="round"/>'
        o += f'</g><circle cx="{x}" cy="{y}" r="62" fill="{YE}"/>'
    elif kind == "snow":
        o += cloud(x, y - 20, GY)
        for i, dx in enumerate((-60, 0, 60)):
            yy = y + 60 + (t * 70 + i * 20) % 50
            o += txt(x + dx, yy, "*", 70, SKY, 800, "middle", 1, "DejaVu Sans")
    elif kind == "storm":
        o += cloud(x, y - 20, "#5A6070")
        o += f'<polygon points="{x + 5},{y + 20} {x - 35},{y + 95} {x},{y + 95} {x - 20},{y + 160} {x + 45},{y + 70} {x + 10},{y + 70} {x + 30},{y + 20}" fill="{YE}"/>'
    else:
        for i in range(4):
            off = 20 * math.sin(t * 3 + i)
            o += f'<rect x="{x - 100 + off:.0f}" y="{y - 70 + i * 42}" width="200" height="22" rx="11" fill="{GY}" opacity="{.9 - i * .15:.2f}"/>'
    return o


def card(t, st, name, a, b, kind):
    p = ease((t - st) / .18)
    y0 = 1180 + 60 * (1 - p)
    o = f'<g opacity="{p:.2f}"><rect x="50" y="{y0:.0f}" width="980" height="300" rx="36" fill="{WH}" stroke="{K}" stroke-width="5"/>'
    o += icon(kind, 200, y0 + 130, t)
    o += txt(360, y0 + 95, name, 74, K, 400, "start", 1, "Archivo Black")
    o += txt(360, y0 + 175, a, 54, K, 700, "start", 1, "Inter")
    o += txt(360, y0 + 245, b, 54, PK, 800, "start", 1, "Inter")
    return o + '</g>'


def draw(t):
    d = t - last_kick(t)
    punch = 1 + .07 * max(0, 1 - d / .14)
    o = header(t)
    if t < END:
        cols = (GN, YE)
        for st, _, _, _, _, c in SEASONS:
            if t >= st: cols = c
        o += f'<g transform="translate(540 790) scale({punch:.3f}) translate(-540 -790)">' + radar(t, cols) + '</g>'
    if t < SEASONS[0][0]:
        o += f'<rect x="90" y="500" width="900" height="560" rx="30" fill="{WH}" stroke="{K}" stroke-width="6"/>'
        o += f'<g transform="translate(540 780) scale({punch:.3f}) translate(-540 -780)">'
        o += txt(540, 650, "DER PERFEKTE", 100, K, 400, "middle", 1, "Archivo Black")
        o += txt(540, 820, "MOMENT", 160, K, 400, "middle", 1, "Archivo Black")
        o += txt(540, 970, "KOMMT NIE.", 120, PK, 400, "middle", 1, "Archivo Black") + '</g>'
    elif t < THESE:
        for st, name, a, b, kind, _ in SEASONS:
            if st <= t < st + BAR:
                o += card(t, st, name, a, b, kind)
                if t - st < .06:
                    o += f'<rect width="1080" height="1920" fill="{WH}" opacity=".8"/>'
    elif t < END:
        p = ease((t - THESE) / .15)
        o += f'<rect x="50" y="430" width="980" height="1050" rx="36" fill="{YE}" opacity="{p:.2f}"/>'
        o += f'<g transform="translate(540 900) scale({punch:.3f}) translate(-540 -900)">'
        o += txt(540, 780, "WARTEN", 190, K, 400, "middle", p, "Archivo Black")
        o += txt(540, 930, "IST AUCH EINE", 94, K, 400, "middle", p, "Archivo Black")
        o += txt(540, 1060, "ENTSCHEIDUNG.", 94, PK, 400, "middle", p, "Archivo Black") + '</g>'
        if t - THESE < .07:
            o += f'<rect width="1080" height="1920" fill="{PK}" opacity=".7"/>'
    else:
        p = ease((t - END) / .2)
        o = f'<rect width="1080" height="1920" fill="{PK}" opacity="{p:.2f}"/>' if p < 1 else f'<rect width="1080" height="1920" fill="{PK}"/>'
        o += f'<g transform="translate(540 700) scale({punch:.3f}) translate(-540 -700)">'
        o += txt(540, 560, "AUF WELCHES", 110, WH, 400, "middle", p, "Archivo Black")
        o += txt(540, 720, "WETTER", 170, YE, 400, "middle", p, "Archivo Black")
        o += txt(540, 850, "WARTEST DU?", 110, WH, 400, "middle", p, "Archivo Black") + '</g>'
        o += show(t, END + .7, 540, 1000, "Kommentiere FAHRKARTE.", 66, WH, 800, "middle", "Inter", .2)
        o += txt(540, 1525, "@gleis.wechsel", 40, WH, 700, "middle")
        return o
    o += txt(540, 1530, "@gleis.wechsel", 40, K, 700, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BGc)
    sfx = [(0, mix.ping(1760, .4, .3), 1), (.12, mix.ping(1320, .4, .3), 1)]
    for st, *_ in SEASONS:
        sfx += [(st - .3, mix.whoosh(.3, .3), 1), (st, mix.blip(990, .06, .22), 1), (st + .07, mix.blip(1320, .06, .22), 1)]
    sfx += [(THESE - .6, mix.riser(.6, .25), 1), (THESE, mix.boom(.8, .6), 1), (END, mix.arp([659, 784, 988, 1319], .08, .22), 1)]
    mix.finish(NAME, DUR, "pop", .3, sfx, out)
