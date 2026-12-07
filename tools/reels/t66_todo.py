"""t66 Die To-do-Liste: zweite Hook-Variante des Bestposts (Zeitsprung «Tag 1 / Tag 365 / Jahr 3», 4.12.),
nach Lernregel 7.12. (00:15) und neu 7.12. (04:15, Serienrahmen). Kategorie B Wiedererkennung, Format F6 Handschrift.
Look: gelber Haftnotizzettel auf Nachtblau, blaue Tinte (Caveat), roter Marker. Jede Phase ein neuer Zettel,
die gleiche offene Zeile «Lebenslauf updaten» wandert mit. Ohne Stimme; house-Beat, Stift-Kratzen beim Schreiben,
Zisch beim Durchstreichen, Whoosh beim Zettelwechsel, Ding auf der Pointe, Bass-Hit Anfang/Ende.
Aufruf: python3 t66_todo.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t66_todo"; DUR = 19.8
NV = "#14213D"; NV2 = "#0E1830"; NOTE = "#FFE45C"; NOTE2 = "#F2D33F"; INK = "#1F3FB5"; RED = "#E63946"
WH = "#FFFFFF"; MU = "#8FA0C8"
AB, AN, ID, MO, CV = "Archivo Black", "Anton", "Inter Display", "Liberation Mono", "Caveat"
P = [0, 4.2, 8.4]; SP, SE = 12.6, 15.6
X0, X1, Y0, Y1 = 200, 880, 640, 1310
PH = [("TAG 1", -2.5, ["Einkaufen", "Velo flicken"], "«Mach ich am Wochenende.»"),
      ("TAG 365", 2.0, ["Zahnarzt", "Geschenke"], "«Nach dem Projekt.»"),
      ("JAHR 3", -1.2, ["Steuern", "Ferien buchen"], "«Im Januar. Ganz sicher.»")]
OPEN = "Lebenslauf updaten"
YI = [915, 1035, 1180]


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def phase(t):
    for k in (2, 1, 0):
        if t >= P[k]: return k
    return 0


def write(t, st, x, y, s, fs, c=INK, d=.35, w_est=None):
    """Handschrift-Reveal: Text erscheint von links nach rechts (Deckstreifen in Zettelfarbe)."""
    if t < st: return ""
    p = ease((t - st) / d); w = w_est or len(s) * fs * .42
    o = txt(x, y, s, fs, c, 600, "start", 1, CV)
    if p < 1: o += f'<rect x="{x + w*p - 4:.0f}" y="{y - fs*.85:.0f}" width="{max(0, min(w*(1-p) + 30, X1 - (x + w*p - 4))):.0f}" height="{fs*1.05:.0f}" fill="{NOTE}"/>'
    return o


def strike(t, st, x, y, w, c=INK, d=.25):
    if t < st: return ""
    p = ease((t - st) / d)
    return (f'<path d="M{x-8} {y-22} Q{x + w/2} {y-30} {x + (w+16)*p - 8:.0f} {y-20}" stroke="{c}" stroke-width="7" '
            f'fill="none" stroke-linecap="round"/>')


def note(t, k):
    b = P[k]; lab, rot, items, _ = PH[k]
    sl = 0 if k == 0 else (1 - ease((t - b) / .3)) * 900
    o = f'<g transform="translate({sl:.0f} 0) rotate({rot} 540 975)">'
    o += f'<rect x="{X0+14}" y="{Y0+22}" width="{X1-X0}" height="{Y1-Y0}" fill="#000" opacity=".35"/>'
    o += f'<rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="{NOTE}"/>'
    o += f'<rect x="{X0}" y="{Y0}" width="{X1-X0}" height="60" fill="{NOTE2}"/>'
    o += txt(X0 + 60, Y0 + 150, "To-do", 96, INK, 700, "start", 1, CV)
    o += f'<path d="M{X0+60} {Y0+172} Q{X0+170} {Y0+182} {X0+270} {Y0+168}" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    for i, it in enumerate(items):
        ws = b + .3 + i * .6
        o += write(t, ws, X0 + 60, YI[i], "- " + it, 68)
        o += strike(t, ws + .42, X0 + 100, YI[i], len(it) * 68 * .45)
    ws = b + 1.5
    o += write(t, ws, X0 + 60, YI[2], "- " + OPEN, 72, d=.45)
    wl = len(OPEN) * 72 * .40
    if k == 1 and t >= b + 2.0:
        p = ease((t - b - 2.0) / .3)
        for dy in (18, 32):
            o += f'<path d="M{X0+100} {YI[2]+dy} L{X0+100+wl*p:.0f} {YI[2]+dy-4}" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    if k == 2 and t >= b + 2.0:
        p = ease((t - b - 2.0) / .5); L = 1700
        o += (f'<ellipse cx="{X0+90+wl/2:.0f}" cy="{YI[2]-22}" rx="{wl/2+70:.0f}" ry="78" fill="none" stroke="{RED}" '
              f'stroke-width="9" stroke-linecap="round" stroke-dasharray="{L}" stroke-dashoffset="{L*(1-p):.0f}" transform="rotate(-4 540 {YI[2]-22})"/>')
        o += show(t, b + 2.4, X1 - 40, YI[2] - 95, "!!", 90, RED, 700, "end", CV, .2)
    o += '</g>'
    # Stempel-Etikett oben rechts (ausserhalb der Drehung, damit es klar lesbar bleibt)
    sc = punch(t, b + (0 if k == 0 else .3), .25)
    o += f'<g transform="translate(800 625) scale({sc:.3f}) rotate(6) translate(-800 -625)">'
    o += f'<rect x="{800-150}" y="565" width="300" height="110" rx="10" fill="{RED}"/>'
    o += txt(800, 650, lab, 80, WH, 400, "middle", 1, AN) + '</g>'
    return o


def draw(t):
    o = ""
    if t < SP:
        k = phase(t)
        o += f'<rect width="1080" height="1920" fill="{NV}"/>'
        o += txt(540, 285, "SERIE · TAG 1 BIS JAHR 3", 30, MU, 700, "middle", 1, MO)
        o += txt(540, 395, "Seit 3 Jahren", 92, WH, 400, "middle", 1, AB)
        o += txt(540, 500, "auf der Liste.", 92, NOTE, 400, "middle", 1, AB)
        if k > 0 and t < P[k] + .3:   # alter Zettel fliegt nach links weg
            o += f'<g transform="translate({-ease((t - P[k]) / .3) * 1000:.0f} 0)">{note(P[k] - .01, k - 1)}</g>'
        o += note(t, k)
        o += show(t, P[k] + 2.1, 540, 1450, PH[k][3], 54, WH, 800, "middle", ID, .25)
        o += txt(540, 1550, "@gleis.wechsel", 36, MU, 700, "middle", 1, ID)
    elif t < SE:
        o += f'<rect width="1080" height="1920" fill="{NV2}"/>'
        sc = punch(t, SP, .12); p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 760) scale({sc:.3f}) translate(-540 -760)">'
        o += txt(540, 720, "Es fehlt", 110, WH, 400, "middle", p, AB)
        o += txt(540, 850, "kein Wille.", 110, WH, 400, "middle", p, AB) + '</g>'
        p2 = ease((t - SP - 1.3) / .25); sc2 = punch(t, SP + 1.3, .16)
        o += f'<g transform="translate(540 1080) scale({sc2:.3f}) translate(-540 -1080)">'
        o += txt(540, 1080, "Es fehlt ein", 96, NOTE, 400, "middle", p2, AB)
        o += txt(540, 1200, "erster Abend.", 96, NOTE, 400, "middle", p2, AB) + '</g>'
        if t > SP + 1.8:
            q = ease((t - SP - 1.8) / .4)
            o += f'<path d="M300 1250 Q540 {1268} {300 + 480*q:.0f} 1244" stroke="{RED}" stroke-width="10" fill="none" stroke-linecap="round"/>'
        o += txt(540, 1550, "@gleis.wechsel", 36, MU, 700, "middle", 1, ID)
    else:
        o += f'<rect width="1080" height="1920" fill="{NOTE}"/>'
        sc = punch(t, SE, .12); p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 620) scale({sc:.3f}) translate(-540 -620)">'
        o += txt(540, 640, "Und bei dir?", 120, NV, 400, "middle", p, AB) + '</g>'
        o += show(t, SE + 1.0, 540, 830, "Wie viele Jahre?", 96, INK, 700, "middle", CV, .25)
        o += show(t, SE + 1.0, 540, 930, "Nur die Zahl.", 96, INK, 700, "middle", CV, .25)
        if t > SE + 2.1:
            o += f'<g transform="translate(540 1150) scale({punch(t, SE + 2.1, .14):.3f}) translate(-540 -1150)">'
            o += f'<rect x="120" y="1070" width="840" height="140" rx="16" fill="{RED}" opacity="{ease((t-SE-2.1)/.2):.2f}"/>'
            o += txt(540, 1165, "Kommentiere FAHRKARTE", 62, WH, 800, "middle", ease((t - SE - 2.1) / .2), ID) + '</g>'
        o += txt(540, 1550, "@gleis.wechsel", 36, NV, 700, "middle", 1, ID)
    return o


def scribble(d=.3, vol=.12):
    s = mix.noise(d, vol, 1.5)
    import numpy as np
    t = mix._t(d); return s * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 14 * t)))


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, NV)
    sfx = [(0, mix.boom(.8, .6), 1)]
    for k in range(3):
        b = P[k]
        if k:
            sfx += [(b - .1, mix.whoosh(.4, .45, True), 1), (b + .3, mix.boom(.35, .25), 1)]
        for i in range(2):
            ws = b + .3 + i * .6
            sfx += [(ws, scribble(.3), 1), (ws + .42, mix.whoosh(.18, .35), 1)]
        sfx.append((b + 1.5, scribble(.42), 1))
        if k == 1: sfx.append((b + 2.0, mix.whoosh(.2, .3), 1))
        if k == 2: sfx += [(b + 2.0, scribble(.5, .16), 1), (b + 2.4, mix.blip(660, .08, .25), 1)]
        sfx.append((b + 2.1, mix.blip(990, .05, .2), 1))
    sfx += [(SP - .6, mix.riser(.55, .15), 1), (SP, mix.boom(.7, .55), 1), (SP + 1.3, mix.ping(1320, .5, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + 1.0, mix.blip(880, .05, .2), 1), (SE + 2.1, mix.ping(1760, .3, .3), 1),
            (DUR - .9, mix.boom(.8, .5), 1)]
    mix.finish_both(NAME, DUR, "house", .3, sfx, out)
