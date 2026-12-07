"""t68 Der Kurs: vierte Hook-Variante des Bestposts (Zeitsprung «Tag 1 / Tag 365 / Jahr 3», 4.12.),
nach Lernregeln 7.12. (00:15 Zeitsprung + «nur die Zahl», 04:15 Serienrahmen).
Format F1 Gefühl vs. Realität (zwei Kurven), Kategorie A Schock-Hook (Kurssturz).
Look: neues Fake-Interface Börsen-Terminal, fast schwarz mit Neongrün, Signalrot und Bernstein.
Erfundener Fantasie-Kurs, keine Marke, keine echten Daten. Ohne Stimme; trap-Beat, Ticker-Klicks,
Abwärts-Whoosh beim Phasenwechsel, Alarm-Buzz bei Jahr 3, Ding auf der Pointe, Bass-Hits.
Aufruf: python3 t68_kurs.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
import numpy as np
NAME = "t68_kurs"; DUR = 18.6
BG = "#07100C"; PN = "#0D1A14"; GR = "#39FF88"; RD = "#FF3B4E"; AM = "#FFC24B"; WH = "#F2FFF6"; MU = "#5F8A72"
AN, ID, MO = "Anton", "Inter Display", "Liberation Mono"
P = [0, 4.0, 8.0]; SP, SE = 12.0, 15.5
CX0, CX1, CY0, CY1 = 130, 950, 760, 1230   # Chartfläche
# Kurs je Phase: Endwert; Gefühl bleibt bei 82
VAL = [100, 61, 23]
SUB = [("TAG 1", "«Endlich angekommen.»", 1.6), ("TAG 365", "«Läuft halt.»", 1.8),
       ("JAHR 3", "«Ist doch normal, oder?»", 1.8)]


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def phase(t):
    for k in (2, 1, 0):
        if t >= P[k]: return k
    return 0


def real(x):
    """Realkurs bei x in [0,3] (0 = Start, 1 = Tag 1 Ende, 2 = Tag 365, 3 = Jahr 3), mit Zacken."""
    pts = [(0, 92), (1, 100), (2, 61), (3, 23)]
    for (a, va), (b, vb) in zip(pts, pts[1:]):
        if x <= b:
            u = (x - a) / (b - a); v = va + (vb - va) * u
            return v + 4 * np.sin(x * 23) * (1 if x > .2 else x * 5)
    return 23


def py(v): return CY1 - (v - 0) / 115 * (CY1 - CY0)


def px(x): return CX0 + x / 3 * (CX1 - CX0)


def progress(t):
    k = phase(t); b = P[k]
    return k + min(1, max(0, (t - b - .2) / 2.6))


def chart(t):
    x_end = progress(t)
    o = f'<rect x="90" y="600" width="900" height="720" rx="22" fill="{PN}" stroke="#1E3A2C" stroke-width="3"/>'
    # Kopfzeile
    v = real(x_end); chg = v - 92
    if x_end <= 1: v = max(v, 92.0); chg = v - 92   # Tag 1: nie rot
    col = GR if chg >= 0 else RD
    o += txt(130, 668, "MOTIV · Kurs", 40, MU, 700, "start", 1, MO)
    o += txt(950, 676, f"{v:5.1f}", 64, col, 700, "end", 1, MO)
    o += txt(950, 726, f"{'+' if chg >= 0 else ''}{chg/92*100:.0f} %", 38, col, 700, "end", 1, MO)
    # Raster
    for i in range(1, 5):
        y = CY0 + i * (CY1 - CY0) / 5
        o += f'<line x1="{CX0}" y1="{y:.0f}" x2="{CX1}" y2="{y:.0f}" stroke="#1B3226" stroke-width="2"/>'
    for i, lab in enumerate(["Start", "Tag 1", "Tag 365", "Jahr 3"]):
        x = px(i)
        o += f'<line x1="{x:.0f}" y1="{CY0}" x2="{x:.0f}" y2="{CY1}" stroke="#1B3226" stroke-width="2" stroke-dasharray="6 8"/>'
        a = "start" if i == 0 else ("end" if i == 3 else "middle")
        o += txt(x, CY1 + 50, lab, 30, MU, 700, a, 1, MO)
    # Gefühl-Kurve (gestrichelt, bleibt oben)
    gy = py(82)
    o += (f'<line x1="{CX0}" y1="{gy:.0f}" x2="{px(x_end):.0f}" y2="{gy:.0f}" stroke="{AM}" stroke-width="7" '
          f'stroke-dasharray="18 12" stroke-linecap="round"/>')
    o += txt(CX0 + 10, gy + 58, "Gefühlt: «geht schon»", 36, AM, 700, "start", 1, ID)
    # Realkurve
    n = max(2, int(x_end * 60))
    xs = np.linspace(0, x_end, n)
    pts = " ".join(f"{px(x):.1f},{py(real(x)):.1f}" for x in xs)
    lc = GR if real(x_end) >= 80 else RD
    o += f'<polyline points="{pts}" fill="none" stroke="{lc}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>'
    ex, ey = px(x_end), py(real(x_end))
    o += f'<circle cx="{ex:.0f}" cy="{ey:.0f}" r="14" fill="{lc}"/><circle cx="{ex:.0f}" cy="{ey:.0f}" r="{24 + 8*np.sin(t*9):.0f}" fill="{lc}" opacity=".25"/>'
    if x_end > 1.6:
        lx = min(ex - 20, CX1 - 20); a = min(1, (x_end - 1.6) / .3)
        o += txt(lx, ey + 70, "Real", 40, RD, 800, "end", a, ID)
    return o


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{BG}"/>'
    # Scanlines
    o += f'<rect width="1080" height="1920" fill="url(#scan)" opacity=".5"/>'
    if t < SP:
        k = phase(t); b = P[k]
        o += txt(540, 285, "SERIE · TAG 1 BIS JAHR 3", 30, MU, 700, "middle", 1, MO)
        sc = punch(t, 0, .12)
        o += f'<g transform="translate(540 420) scale({sc:.3f}) translate(-540 -420)">'
        o += txt(540, 420, "Meine Motivation", 104, WH, 400, "middle", 1, AN)
        o += txt(540, 530, "als Aktie.", 104, GR if k == 0 else RD, 400, "middle", 1, AN) + '</g>'
        o += chart(t)
        # Phasen-Stempel
        sc = punch(t, b + .05, .25)
        o += f'<g transform="translate(540 1420) scale({sc:.3f}) translate(-540 -1420)">'
        o += f'<rect x="380" y="1365" width="320" height="100" rx="10" fill="{GR if k == 0 else RD}"/>'
        o += txt(540, 1442, SUB[k][0], 72, BG, 400, "middle", 1, AN) + '</g>'
        o += show(t, b + SUB[k][2], 540, 1545, SUB[k][1], 56, WH, 800, "middle", ID, .25)
        if k == 2 and t > b + 2.4:   # Alarmrand
            a = .5 + .5 * np.sin(t * 14)
            o += f'<rect x="10" y="10" width="1060" height="1900" fill="none" stroke="{RD}" stroke-width="14" opacity="{a:.2f}"/>'
        if k > 0 and t < b + .12:
            o += f'<rect width="1080" height="1920" fill="{RD}" opacity="{.6*(1 - (t-b)/.12):.2f}"/>'
        o += txt(540, 1650, "@gleis.wechsel", 34, MU, 700, "middle", 1, ID)
    elif t < SE:
        sc = punch(t, SP, .12); p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 740) scale({sc:.3f}) translate(-540 -740)">'
        o += txt(540, 780, "Kein Crash.", 150, WH, 400, "middle", p, AN) + '</g>'
        p2 = ease((t - SP - 1.5) / .25); sc2 = punch(t, SP + 1.5, .16)
        o += f'<g transform="translate(540 1050) scale({sc2:.3f}) translate(-540 -1050)">'
        o += txt(540, 1010, "Nur ein langsamer", 92, RD, 400, "middle", p2, AN)
        o += txt(540, 1120, "Sinkflug.", 92, RD, 400, "middle", p2, AN) + '</g>'
        o += txt(540, 1650, "@gleis.wechsel", 34, MU, 700, "middle", 1, ID)
    else:
        o += f'<rect width="1080" height="1920" fill="{GR}"/>'
        sc = punch(t, SE, .12); p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 600) scale({sc:.3f}) translate(-540 -600)">'
        o += txt(540, 560, "Wo steht", 130, BG, 400, "middle", p, AN)
        o += txt(540, 700, "dein Kurs?", 130, BG, 400, "middle", p, AN) + '</g>'
        o += show(t, SE + .8, 540, 880, "Tag 1, 365 oder Jahr 3?", 58, BG, 800, "middle", ID, .25)
        o += show(t, SE + .8, 540, 970, "Nur die Zahl.", 58, "#0B5A2E", 800, "middle", ID, .25)
        if t > SE + 1.6:
            q = ease((t - SE - 1.6) / .2)
            o += f'<g transform="translate(540 1180) scale({punch(t, SE + 1.6, .14):.3f}) translate(-540 -1180)">'
            o += f'<rect x="120" y="1100" width="840" height="140" rx="16" fill="{BG}" opacity="{q:.2f}"/>'
            o += txt(540, 1195, "Kommentiere FAHRKARTE", 62, GR, 800, "middle", q, ID) + '</g>'
        o += txt(540, 1650, "@gleis.wechsel", 34, BG, 700, "middle", 1, ID)
    return o


DEFS = ('<pattern id="scan" width="4" height="6" patternUnits="userSpaceOnUse">'
        '<rect width="4" height="2" fill="#000"/></pattern>')

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BG, DEFS)
    sfx = [(0, mix.boom(.9, .7), 1)]
    for k in range(3):
        b = P[k]
        if k: sfx += [(b - .2, mix.whoosh(.4, .45, False), 1), (b + .05, mix.boom(.4, .35), 1)]
        tt = b + .3
        while tt < b + 2.8:      # Ticker-Klicks, abwärts ab Tag 365
            sfx.append((tt, mix.blip(1400 if k == 0 else 700 - 120 * k, .03, .14), 1)); tt += .22
        sfx.append((b + SUB[k][2], mix.blip(990, .05, .2), 1))
    sfx += [(P[2] + 2.4, mix.buzz(.6, .22), 1),
            (SP - .5, mix.riser(.45, .15), 1), (SP, mix.boom(.8, .7), 1), (SP + 1.5, mix.ping(1320, .5, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + .8, mix.blip(880, .05, .2), 1), (SE + 1.6, mix.ping(1760, .3, .3), 1),
            (DUR - .9, mix.boom(.8, .5), 1)]
    mix.finish_both(NAME, DUR, "trap", .3, sfx, out)
