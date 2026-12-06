"""t46 Die ehrlichste Anzeigetafel: Wiedererkennung/Humor (B), Look V4 Fake-Interface Fallblatt-Anzeige
(Knallorange / Creme / Schwarz / Grün). Eine erfundene Abfahrtstafel fürs Büro (keine echte Bahn, kein Logo):
Zmittag +35, Feierabend +90, Wochenende verkürzt, Ferien mit Handy. Pointe: pünktlich ist nur der Montag.
Fallblätter klappern zeichenweise, Beat phonk aus tools/beats.py (Drop 0.3 s), eigene Klapper-Effekte.
Aufruf: python3 t46_anzeigetafel.py [zielordner]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t46_anzeigetafel"; DUR = 15.0
OR = "#FF6A13"; CR = "#FFF3DC"; K = "#141414"; K2 = "#2A2A2A"; GN = "#1FCB6B"; YE = "#FFD23F"; RD = "#FF3B3B"
MONO = "Liberation Mono"; POINTE = 9.2; END = 12.0
ROWS = [(1.0, "12:00", "ZMITTAG", "+35'", "Meeting überzogen", YE),
        (2.6, "17:00", "FEIERABEND", "+90'", "«Nur noch kurz was»", YE),
        (4.2, "FR 16", "WOCHENENDE", "GEKÜRZT", "Laptop fährt mit", RD),
        (5.8, "23.12", "FERIEN", "MIT HANDY", "Mails fahren mit", RD),
        (7.4, "MO 07", "MONTAG", "", "", GN)]
ABC = "ABCDEFGHIJKLMNOPRSTUZ0123456789"
Y0 = 640; RH = 136; CW = 46


def flap(x, y, ch, t, st, i):
    """eine Fallblatt-Zelle; dreht vor st+i*0.04 zufällig"""
    o = f'<rect x="{x}" y="{y - 52}" width="{CW - 6}" height="70" rx="6" fill="{K2}"/>'
    o += f'<line x1="{x}" y1="{y - 17}" x2="{x + CW - 6}" y2="{y - 17}" stroke="{K}" stroke-width="3"/>'
    stop = st + .35 + i * .045
    if t < st: c = " "
    elif t < stop: c = random.Random(int(t * 30) * 31 + i * 7 + int(st * 10)).choice(ABC)
    else: c = ch
    if c.strip():
        o += txt(x + (CW - 6) / 2, y + 2, c, 52, CR, 700, "middle", 1, MONO)
    return o


def row(t, n, st, zeit, ziel, info, note, col):
    y = Y0 + n * RH
    o = f'<rect x="50" y="{y - 70}" width="980" height="{RH - 10}" rx="14" fill="{K}"/>'
    if t >= st:
        o += txt(80, y + 2, zeit, 38, YE, 700, "start", 1, MONO)
    for i in range(10):
        ch = ziel[i] if i < len(ziel) else " "
        o += flap(230 + i * CW, y, ch, t, st, i)
    if t >= st + .6 and note:
        o += txt(232, y + 46, note, 30, "#C8C8C8", 500, "start", 1, "Inter")
    inf = info
    if n == 4 and t >= POINTE: inf = "PÜNKTLICH"
    if inf and t >= st + .5:
        flash = n == 4 and POINTE <= t < POINTE + .5 and int(t * 12) % 2
        o += txt(1010, y + 2, inf, 40, K if flash else col, 700, "end", 1, MONO)
    elif t >= st + .5 and n == 4:
        o += txt(1010, y + 2, "· · ·", 40, "#777777", 700, "end", 1, MONO)
    return o


def draw(t):
    shake = ""
    if POINTE <= t < POINTE + .3:
        k = (1 - (t - POINTE) / .3) * 16
        shake = f'translate({k * math.sin(t * 95):.1f} {k * math.cos(t * 71):.1f})'
    o = f'<g transform="{shake}">'
    o += txt(540, 330, "DIE EHRLICHSTE", 112, K, 400, "middle", 1, "Anton")
    o += txt(540, 445, "ANZEIGETAFEL.", 112, CR, 400, "middle", 1, "Anton")
    # Kopf der Tafel
    o += f'<rect x="50" y="480" width="980" height="78" rx="14" fill="{CR}"/>'
    o += txt(80, 534, "ABFAHRT · BÜRO", 40, K, 700, "start", 1, MONO)
    sec = int(t) % 60
    o += txt(1000, 534, f"08:59:{sec:02d}", 40, K, 700, "end", 1, MONO)
    for n, r in enumerate(ROWS):
        o += row(t, n, *r)
    if POINTE <= t < END:
        p = ease((t - POINTE) / .2)
        o += f'<rect x="50" y="1330" width="980" height="150" rx="18" fill="{GN}" opacity="{p:.2f}"/>'
        o += show(t, POINTE, 540, 1387, "Pünktlich ist nur", 52, K, 800, "middle", "Montserrat", .15)
        o += show(t, POINTE, 540, 1452, "der Montag.", 52, K, 800, "middle", "Montserrat", .15)
    o += '</g>'
    if t >= END:
        p = ease((t - END) / .25)
        o += f'<rect width="1080" height="1920" fill="{CR}" opacity="{p * .96:.2f}"/>'
        o += show(t, END, 540, 700, "Schick das deinem", 92, K, 400, "middle", "Anton", .2)
        o += show(t, END, 540, 810, "Pendel-Gspänli.", 92, OR, 400, "middle", "Anton", .2)
        o += show(t, END + .4, 540, 1000, "Welcher Zug ist bei dir", 50, K, 700, "middle", "Montserrat", .2)
        o += show(t, END + .4, 540, 1065, "am meisten verspätet?", 50, K, 700, "middle", "Montserrat", .2)
        o += show(t, END + .8, 540, 1230, "Neues Gleis ab 1.1.: FAHRKARTE", 42, K, 700, "middle", MONO, .2)
    o += txt(540, 1540, "@gleis.wechsel", 38, K, 700, "middle", 1, "Inter")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, OR)
    sfx = [(0, mix.ping(988, .35, .3), 1), (.25, mix.ping(784, .45, .3), 1)]  # Ansage-Gong (eigene Töne)
    for st, *_ in ROWS:  # Fallblatt-Klappern
        for i in range(10):
            sfx.append((st + i * .045, mix.noise(.03, .35, 60), 1))
    sfx += [(POINTE - .4, mix.riser(.4, .25), 1), (POINTE, mix.boom(.8, .6), 1), (POINTE + .05, mix.ping(1568, .4, .3), 1),
            (END, mix.whoosh(.4, .35), 1)]
    mix.finish(NAME, DUR, "phonk", .3, sfx, out)
