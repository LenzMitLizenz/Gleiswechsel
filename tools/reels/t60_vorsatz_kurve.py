"""t60 Vorsatz vs. Plan: Referenzformat F1 «Gefühl vs. Realität»-Diagramm, Kategorie C Meme.
Look: Karopapier (Creme mit hellblauem Raster), zwei handgezeichnete Kurven in blauer Tinte und Rotstift, Schrift Caveat.
Oben «Mit Vorsatz»: Steilflug am 1.1., Absturz am ersten Montag, flach bis «nächstes Jahr dann».
Unten «Mit Plan»: vier kleine Stufen (Abend 1 bis 4), Kreis um «erste Bewerbung raus».
Keine Zahlen als Fakt, reine Illustration. Ohne Stimme; phonk-Beat (130 BPM) plus Kritzel-, Pop-, Absturz- und Ding-Effekte.
Aufruf: python3 t60_vorsatz_kurve.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os, math
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t60_vorsatz_kurve"; DUR = 18.5
PAPER = "#F7F2E3"; GRID = "#C9DAF0"; INK = "#1D3FBF"; RED = "#E11D2E"; K = "#1A1A1A"
CV = "Caveat"
rng = np.random.default_rng(5)
X0, W = 130, 840
C1, C2 = 900, 1430   # Achsen-Ursprung y
H = 380
T1A, T1B = 2.2, 6.0   # Kurve 1 zeichnen
T2A, T2B = 7.6, 11.6  # Kurve 2 zeichnen
TE = 13.0


def vorsatz(x):
    if x < .12: return .05
    if x < .22: return .05 + .9 * (x - .12) / .1
    if x < .34: return .95 - .02 * (x - .22) / .12
    if x < .40: return .93 - .85 * (x - .34) / .06
    return .08 - .03 * (x - .4)


def plan(x):
    k = min(4, int(x / .2)); r = (x - k * .2) / .2
    base = .15 + k * .19
    if k == 4: return base
    return base + (.19 * min(1, max(0, (r - .7) / .3)))


def pts(f, y0, n=140):
    xs = np.linspace(0, 1, n)
    j = rng.normal(0, 2.2, n)
    return [(X0 + 20 + x * (W - 40), y0 - 20 - f(x) * (H - 40) + jj) for x, jj in zip(xs, j)]
P1 = pts(vorsatz, C1); P2 = pts(plan, C2)


def P(f, y0, x): return X0 + 20 + x * (W - 40), y0 - 20 - f(x) * (H - 40)


def poly(ps, frac, c, sw=8):
    n = max(2, int(len(ps) * max(0, min(1, frac))))
    s = " ".join(f"{x:.1f},{y:.1f}" for x, y in ps[:n])
    return f'<polyline points="{s}" stroke="{c}" stroke-width="{sw}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'


def axes(y0):
    return (f'<path d="M{X0} {y0-H} L{X0+1.5} {y0} L{X0+W} {y0+2}" stroke="{K}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M{X0+W-18} {y0-12} L{X0+W} {y0+2} L{X0+W-18} {y0+16}" stroke="{K}" stroke-width="6" fill="none" stroke-linecap="round"/>')


def hw(x, y, s, fs, c, a="middle", op=1, w=700):
    return txt(x, y, s, fs, c, w, a, op, CV)


def pop(t, st, x, y, s, fs, c, a="middle"):
    if t < st: return ""
    p = ease((t - st) / .2); sc = 1.3 - .3 * p
    return f'<g transform="translate({x} {y}) scale({sc:.2f}) translate({-x} {-y})">' + hw(x, y, s, fs, c, a, p) + '</g>'


def grid():
    o = ""
    for x in range(0, 1081, 60): o += f'<line x1="{x}" y1="0" x2="{x}" y2="1920" stroke="{GRID}" stroke-width="2"/>'
    for y in range(0, 1921, 60): o += f'<line x1="0" y1="{y}" x2="1080" y2="{y}" stroke="{GRID}" stroke-width="2"/>'
    return o
GRIDSVG = grid()


def draw(t):
    o = GRIDSVG
    o += hw(540, 300, "Neuer Job 2027?", 120, K)
    o += hw(540, 385, "Vorsatz gegen Plan.", 66, RED)
    # Diagramm 1
    o += hw(X0, 485, "MIT VORSATZ", 58, INK, "start", 1, 700) + axes(C1)
    o += hw(X0 + W, C1 + 50, "Januar", 44, K, "end")
    o += poly(P1, (t - T1A) / (T1B - T1A), INK)
    x, y = P(vorsatz, C1, .42); o += pop(t, T1A + .9, x + 10, y - 260, "1.1.: Alles neu!", 56, INK, "start")
    x, y = P(vorsatz, C1, .40); o += pop(t, T1A + 2.2, x + 110, y - 150, "erster Montag", 50, RED)
    if t >= T1A + 2.2:
        o += f'<path d="M{x+40} {y-140} Q {x+10} {y-120} {x+8} {y-60}" stroke="{RED}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    x, y = P(vorsatz, C1, .8); o += pop(t, T1B - .2, x, y - 40, "nächstes Jahr dann.", 54, K)
    # Diagramm 2
    if t >= T2A - .6:
        o += hw(X0, 1015, "MIT PLAN", 58, INK, "start", ease((t - T2A + .6) / .3), 700) + axes(C2)
        o += hw(X0 + W, C2 + 50, "Januar", 44, K, "end")
        o += poly(P2, (t - T2A) / (T2B - T2A), RED)
        for k in range(4):
            x, y = P(plan, C2, .1 + k * .2)
            o += pop(t, T2A + .4 + k * .95, x, y + 58, f"Abend {k+1}", 46, INK)
        if t >= T2B:
            x, y = P(plan, C2, .9)
            p = ease((t - T2B) / .35)
            o += f'<ellipse cx="{x-20}" cy="{y-10}" rx="{120*p:.0f}" ry="{70*p:.0f}" fill="none" stroke="{INK}" stroke-width="6"/>'
            o += pop(t, T2B + .2, x - 60, y - 105, "erste Bewerbung raus", 50, INK)
    o += txt(540, 1520, "@gleis.wechsel", 40, K, 700, "middle", 1, "Inter Display")
    if t >= TE:
        p = ease((t - TE) / .3)
        o += f'<rect x="70" y="{560+int(40*(1-p))}" width="940" height="760" rx="20" fill="{PAPER}" stroke="{K}" stroke-width="6" opacity="{p:.2f}" transform="rotate(-1.5 540 940)"/>'
        o += f'<g opacity="{p:.2f}">'
        o += hw(540, 720, "Ein Vorsatz", 120, K) + hw(540, 840, "ist kein Plan.", 120, RED)
        o += '</g>'
        o += show(t, TE + 1.2, 540, 1010, "4 Wochen, 4 Abende. Ab 1.1.", 60, INK, 800, "middle", "Inter Display", .25)
        o += show(t, TE + 2.4, 540, 1160, "FAHRKARTE in die Kommentare.", 56, K, 800, "middle", "Inter Display", .25)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, PAPER)
    sfx = [(0, mix.boom(.7, .5), 1), (T1A, mix.noise(1.0, .12, 1.5), 1),
           (T1A + .9, mix.blip(880, .08, .3), 1), (T1A + 2.0, mix.whoosh(.4, .35), 1),
           (T1A + 2.2, mix.boom(.5, .45), 1), (T1B - .2, mix.buzz(.3, .2), 1),
           (T2A - .6, mix.whoosh(.3, .3), 1), (T2A, mix.noise(1.0, .1, 1.5), 1)]
    for k in range(4): sfx += [(T2A + .4 + k * .95, mix.blip(523 * 2 ** (k / 4), .08, .3), 1)]
    sfx += [(T2B, mix.ping(1320, .4, .35), 1), (TE, mix.boom(.7, .5), 1), (TE + 2.4, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "phonk", .3, sfx, out)
