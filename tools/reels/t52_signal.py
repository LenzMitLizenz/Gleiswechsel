"""t52 Müde ist ein Signal: Motivation (E), Look V1 kinetische Typo (Knallgrün / Schwarz / Weiss / Violett).
Harte Schnitte und Wort-Einsätze auf den Kicks von beats.py house (124 BPM, Kick auf jedem Schlag),
Zoom-Punch und Screenshake auf jedem Kick, Farbblitz bei jedem Kartenwechsel, Signallicht springt von Rot auf Grün.
Botschaft ohne Beschämung: Müdigkeit ist kein Fehler, sondern ein Signal. Nicht mehr durchbeissen, sondern
die Weiche stellen, klein anfangen. Challenge «4 Wochen, 4 Abende» ab 1.1.2027. Schluss mit Frage (Sends).
Aufruf: python3 t52_signal.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t52_signal"; DUR = 15.0
GN = "#2BFF6A"; K = "#0E0E10"; WH = "#FFFFFF"; VI = "#7B2CFF"; RD = "#FF3B3B"
B = 60 / 124; BAR = 4 * B
KICKS = [i * B for i in range(40) if .3 <= i * B < DUR] + [0.0]
KICKS.sort()
C = [
    (0.0, GN, [("MÜDE?", K, 0)], [("KEIN FEHLER.", VI, 2 * B)]),
    (1 * BAR, K, [("DAS IST", WH, 1 * BAR)], [("EIN SIGNAL.", GN, 1 * BAR + 2 * B)]),
    (2 * BAR, WH, [("NICHT:", K, 2 * BAR)], [("MEHR", RD, 2 * BAR + 2 * B), ("DURCHBEISSEN.", RD, 2 * BAR + 2 * B)]),
    (3 * BAR, VI, [("SONDERN:", WH, 3 * BAR)], [("WEICHE", GN, 3 * BAR + 2 * B), ("STELLEN.", GN, 3 * BAR + 2 * B)]),
    (4 * BAR, GN, [("KLEIN", K, 4 * BAR)], [("ANFANGEN.", K, 4 * BAR + 2 * B)]),
    (5 * BAR, K, [("AB 1.1.", WH, 5 * BAR)], [("4 WOCHEN.", GN, 5 * BAR + 2 * B), ("4 ABENDE.", GN, 5 * BAR + 2 * B)]),
]
FIN = 6 * BAR  # 11.6 s


def last_kick(t):
    k = [x for x in KICKS if x <= t]
    return k[-1] if k else -9


def fit(s, base):
    return int(min(base, 960 / (len(s) * .5)))


def signal(t, cx, cy, on_green):
    o = f'<rect x="{cx - 70}" y="{cy - 150}" width="140" height="300" rx="70" fill="{K}" stroke="{WH}" stroke-width="6"/>'
    o += f'<circle cx="{cx}" cy="{cy - 70}" r="50" fill="{RD if not on_green else "#3A1414"}"/>'
    o += f'<circle cx="{cx}" cy="{cy + 70}" r="50" fill="{GN if on_green else "#123A1E"}"/>'
    if on_green:
        o += f'<circle cx="{cx}" cy="{cy + 70}" r="80" fill="{GN}" opacity=".25"/>'
    return o


def draw(t):
    lk = last_kick(t); d = t - lk
    punch = 1 + .14 * max(0, 1 - d / .12)
    sx = 18 * math.sin(t * 90) * max(0, 1 - d / .15); sy = 12 * math.cos(t * 77) * max(0, 1 - d / .15)
    if t < FIN:
        st, bg, top, bot = [c for c in C if c[0] <= t][-1]
        o = f'<rect width="1080" height="1920" fill="{bg}"/>'
        sc = K if bg != K else "#2A2A2A"
        off = (t * 700) % 240
        for i in range(-2, 10):
            o += f'<rect x="{-300 + i * 240 + off:.0f}" y="1600" width="110" height="320" fill="{sc}" opacity=".13" transform="skewX(-25)"/>'
            o += f'<rect x="{-300 + i * 240 - off:.0f}" y="0" width="110" height="240" fill="{sc}" opacity=".13" transform="skewX(25)"/>'
        vis = [(s, c) for s, c, a in top + bot if t >= a]
        fs = [fit(s, 250) for s, c in vis]
        tot = sum(f * .9 + 40 for f in fs) - 40; y = 880 - tot / 2
        o += f'<g transform="translate({540 + sx:.1f} {880 + sy:.1f}) scale({punch:.3f}) translate(-540 -880)">'
        for (s, c), f in zip(vis, fs):
            y += f * .9
            o += txt(540, y, s, f, c, 400, "middle", 1, "Anton")
            y += 40
        o += '</g>'
        if C[1][0] <= t < C[2][0]:  # Signal neben «EIN SIGNAL.»: springt auf dem zweiten Wort auf Grün
            o += signal(t, 540, 1280, t >= C[1][0] + 2 * B)
        if t - st < .07 and st > 0:
            o += f'<rect width="1080" height="1920" fill="{WH if bg != WH else GN}" opacity=".85"/>'
        hc = WH if bg in (K, VI) else K
    else:
        o = f'<rect width="1080" height="1920" fill="{K}"/>'
        o += f'<g transform="translate({540 + sx:.1f} {720 + sy:.1f}) scale({punch:.3f}) translate(-540 -720)">'
        o += txt(540, 600, "WEM SENDEST DU", 140, WH, 400, "middle", 1, "Anton")
        o += txt(540, 820, "DIESES SIGNAL?", 170, GN, 400, "middle", 1, "Anton") + '</g>'
        o += show(t, FIN + .6, 540, 1060, "Kommentiere FAHRKARTE.", 66, WH, 800, "middle", "Inter Display", .2)
        o += signal(t, 540, 1290, True)
        if t - FIN < .07:
            o += f'<rect width="1080" height="1920" fill="{GN}" opacity=".85"/>'
        hc = WH
    o += txt(540, 1525, "@gleis.wechsel", 38, hc, 700, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, GN)
    sfx = [(0.0, mix.boom(.7, .7), 1), (0.0, mix.whoosh(.3, .3), 1)]
    for c in C[1:]: sfx.append((c[0] - .25, mix.whoosh(.25, .3), 1))
    sfx += [(C[1][0] + 2 * B, mix.ping(1568, .4, .3), 1), (FIN, mix.boom(1.0, .8), 1), (FIN + .6, mix.blip(1320, .08, .25), 1)]
    mix.finish(NAME, DUR, "house", .3, sfx, out)
