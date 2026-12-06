"""t42 Loyalität ist kein Plan: Steile These (D), Look V1 kinetische Typo (Knallorange / Schwarz / Creme).
Harte Schnitte genau auf die Kicks von beats.py trap (140 BPM: Kick auf Schritt 0 und 10 jedes Takts),
Zoom-Punch und Screenshake auf jeder Kick, Farbblitz bei jedem Kartenwechsel.
These als Meinung, keine Zahlen. Schluss mit Frage an die Community.
Trend-Bezug 6.12.: Loyalität vs. Grenzen setzen (Outlier-Reels zu «loyalty mistaken for weakness»), eigene Umsetzung.
Aufruf: python3 t42_loyal.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t42_loyal"; DUR = 15.5
OR = "#FF6A13"; K = "#111111"; CR = "#FFF1DC"; WH = "#FFFFFF"
B = 60 / 140; BAR = 4 * B
KICKS = sorted([bar * BAR + o for bar in range(10) for o in (0, 10 * B / 4) if .3 <= bar * BAR + o < DUR])
# Karten: (start, ende, hintergrund, [(text, farbe, ab_zeit)])
C = [
    (0.0, 1 * BAR, OR, [("LOYALITÄT", K, 0), ("IST KEIN", K, 0), ("PLAN.", CR, 0)]),
    (1 * BAR, 2 * BAR, K, [("DU BLEIBST.", WH, 1 * BAR), ("DU SPRINGST", OR, 1 * BAR + 2.5 * B), ("EIN.", OR, 1 * BAR + 2.5 * B)]),
    (2 * BAR, 3 * BAR, CR, [("DU SAGST", K, 2 * BAR), ("NIE NEIN.", OR, 2 * BAR + 2.5 * B)]),
    (3 * BAR, 4 * BAR, OR, [("UND", K, 3 * BAR), ("DANN?", WH, 3 * BAR + 2.5 * B)]),
    (4 * BAR, 5 * BAR, K, [("LOHNRUNDE:", WH, 4 * BAR), ("«NÄCHSTES", OR, 4 * BAR + 2.5 * B), ("JAHR.»", OR, 4 * BAR + 2.5 * B)]),
    (5 * BAR, 6 * BAR, CR, [("TREUE", K, 5 * BAR), ("IST SCHÖN.", K, 5 * BAR), ("KEIN PLAN.", OR, 5 * BAR + 2.5 * B)]),
    (6 * BAR, 7 * BAR, OR, [("DER PLAN:", K, 6 * BAR), ("OPTIONEN", WH, 6 * BAR + 2.5 * B), ("HABEN.", WH, 6 * BAR + 2.5 * B)]),
]
FIN = 7 * BAR  # 12.0 s


def last_kick(t):
    k = [x for x in KICKS if x <= t]
    return k[-1] if k else -9


def fit(s, base):
    return int(min(base, 940 / (len(s) * .55)))


def draw(t):
    lk = last_kick(t); d = t - lk
    punch = 1 + .16 * max(0, 1 - d / .14)
    sx = 22 * math.sin(t * 90) * max(0, 1 - d / .18); sy = 14 * math.cos(t * 77) * max(0, 1 - d / .18)
    if t < FIN:
        st, en, bg, lines = [c for c in C if c[0] <= t < c[1]][0]
        o = f'<rect width="1080" height="1920" fill="{bg}"/>'
        # Tempo-Streifen im Hintergrund, laufen mit dem Takt
        sc = K if bg != K else "#2A2A2A"
        off = (t * 600) % 240
        for i in range(-2, 10):
            o += f'<rect x="{-300 + i * 240 + off:.0f}" y="1620" width="110" height="300" fill="{sc}" opacity=".12" transform="skewX(-25)"/>'
        vis = [(s, c) for s, c, a in lines if t >= a]
        fs = [fit(s, 230) for s, c in vis]
        tot = sum(f * .9 + 36 for f in fs) - 36; y = 900 - tot / 2
        o += f'<g transform="translate({540 + sx:.1f} {900 + sy:.1f}) scale({punch:.3f}) translate(-540 -900)">'
        for (s, c), f in zip(vis, fs):
            y += f * .9
            o += txt(540, y, s, f, c, 400, "middle", 1, "Anton")
            y += 36
        o += '</g>'
        if t - st < .07 and st > 0:
            o += f'<rect width="1080" height="1920" fill="{WH if bg != CR else OR}" opacity=".85"/>'
        hc = WH if bg == K else K
    else:
        o = f'<rect width="1080" height="1920" fill="{K}"/>'
        o += f'<g transform="translate({540 + sx:.1f} {760 + sy:.1f}) scale({punch:.3f}) translate(-540 -760)">'
        o += txt(540, 700, "WURDE DEINE TREUE", 112, WH, 400, "middle", 1, "Anton")
        o += txt(540, 840, "JE BELOHNT?", 150, OR, 400, "middle", 1, "Anton") + '</g>'
        o += show(t, FIN + .6, 540, 1060, "Ja oder nein?", 72, CR, 800, "middle", "Inter Display", .2)
        o += show(t, FIN + .9, 540, 1150, "Schreib es in die Kommentare.", 54, CR, 600, "middle", "Inter Display", .2)
        if t - FIN < .07:
            o += f'<rect width="1080" height="1920" fill="{OR}" opacity=".85"/>'
        hc = WH
    o += txt(540, 1520, "@gleis.wechsel", 38, hc, 700, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, OR)
    sfx = [(0.0, mix.boom(.7, .7), 1), (0.0, mix.whoosh(.3, .3), 1)]
    for c in C[1:]: sfx.append((c[0] - .25, mix.whoosh(.25, .3), 1))
    sfx += [(FIN, mix.boom(1.0, .8), 1), (FIN + .6, mix.blip(1320, .08, .25), 1)]
    mix.finish(NAME, DUR, "trap", .3, sfx, out)
