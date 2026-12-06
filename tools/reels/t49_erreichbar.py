"""t49 Immer erreichbar ist keine Leistung: Steile These (D), Look V7 Retro/Pixel im Handheld-Grün (vier Grüntöne).
Ein 8-bit-Spiel: die Pixel-Figur bekommt Pings zu Unzeiten (MO 22:14, SA 09:30, Ferien), der Akku-Balken fällt.
Dann ploppt «ERFOLG FREIGESCHALTET: Immer erreichbar» auf, Belohnung: 0 Punkte. These als Meinung,
Schluss mit Frage an die Community. Keine Zahlen als Fakt, keine Aufforderung zur Arbeitsverweigerung.
Beat: trap aus tools/beats.py (Drop 0.3 s), eigene 8-bit-Effekte auf jedem Ping.
Aufruf: python3 t49_erreichbar.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t49_erreichbar"; DUR = 15.6
D0 = "#0F380F"; D1 = "#306230"; L1 = "#8BAC0F"; L0 = "#C4DE5A"; BG = D0
MONO = "Liberation Mono"; S = 20
PINGS = [(2.2, "MO 22:14", "«Kurze Frage...»"), (4.0, "SA 09:30", "«Nur ganz kurz»"), (5.8, "FERIEN", "«Bist du da?»")]
ERFOLG = 7.6; NULL = 9.4; THESE = 11.1; END = 12.8
FIG = ["..DDDD..", ".DLLLLD.", ".DLDLDD.", ".DLLLLD.", "..DDDD..", ".DDDDDD.", "DDDDDDDD", "DDDDDDDD", "D.DDDD.D", "..D..D.."]
PHONE = ["DDDD", "DLLD", "DLLD", "DLLD", "DDDD"]
COL = {"D": D0, "L": L0, "M": D1}


def pix(rows, x, y, s):
    o = ""
    for j, r in enumerate(rows):
        for i, c in enumerate(r):
            if c in COL: o += f'<rect x="{x + i * s:.0f}" y="{y + j * s:.0f}" width="{s}" height="{s}" fill="{COL[c]}"/>'
    return o


def ptxt(x, y, s, fs, c=D0, a="middle", op=1, sh=D1):
    o = txt(x + fs // 14 + 2, y + fs // 14 + 2, s, fs, sh, 700, a, op, MONO) if sh else ""
    return o + txt(x, y, s, fs, c, 700, a, op, MONO)


def akku(t):
    lvl = 1.0
    for st, _, _ in PINGS:
        if t >= st: lvl -= .25 * ease((t - st) / .3)
    return lvl


def hud(t):
    lvl = akku(t)
    o = ptxt(110, 350, "AKKU", 44, D0, "start", sh=None)
    o += f'<rect x="250" y="312" width="520" height="50" fill="{D0}"/><rect x="258" y="320" width="504" height="34" fill="{L0}"/>'
    segs = int(round(lvl * 12))
    for i in range(segs):
        o += f'<rect x="{262 + i * 42}" y="324" width="36" height="26" fill="{D1 if lvl > .3 else D0}"/>'
    o += f'<rect x="770" y="324" width="14" height="26" fill="{D0}"/>'
    o += ptxt(970, 350, f"{int(lvl * 100):3d}%", 44, D0, "end", sh=None)
    return o


def stage(t):
    o = f'<rect x="60" y="250" width="960" height="1250" fill="{L0}"/>'
    for y in range(250, 1500, 8):  # Scanlines
        o += f'<rect x="60" y="{y}" width="960" height="2" fill="{L1}" opacity=".35"/>'
    o += hud(t)
    # Boden und Pult
    o += f'<rect x="60" y="1040" width="960" height="{S}" fill="{D1}"/>'
    o += f'<rect x="460" y="900" width="{S * 18}" height="{S}" fill="{D0}"/><rect x="480" y="920" width="{S}" height="120" fill="{D0}"/><rect x="780" y="920" width="{S}" height="120" fill="{D0}"/>'
    # Figur, hüpft bei Ping
    jump = 0
    for st, _, _ in PINGS:
        if st <= t < st + .35: jump = -40 * math.sin(math.pi * (t - st) / .35)
    o += pix(FIG, 300, 840 + jump, S)
    # Handy auf dem Pult, blinkt
    ring = any(st <= t < st + 1.2 for st, _, _ in PINGS)
    o += pix(PHONE, 640 + (6 if ring and int(t * 20) % 2 else 0), 800, S)
    if ring and int(t * 6) % 2 == 0:
        o += ptxt(720, 760, "!!", 70, D0, sh=None)
    return o


def dialog(t, st, a, b, c2=D0):
    if t < st: return ""
    o = f'<rect x="100" y="1110" width="880" height="270" fill="{D0}"/><rect x="112" y="1122" width="856" height="246" fill="{L0}"/>'
    o += ptxt(540, 1215, typed(a, t, st, 40), 64, D0, sh=None)
    o += ptxt(540, 1315, typed(b, t, st + .25, 40), 64, D1, sh=None)
    if int(t * 3) % 2 == 0: o += f'<polygon points="930,1340 960,1340 945,1358" fill="{D0}"/>'
    return o


def draw(t):
    sh = ""
    for st, _, _ in PINGS:
        if st <= t < st + .25:
            k = (1 - (t - st) / .25) * 16; sh = f'translate({k * math.sin(t * 90):.1f} {k * math.cos(t * 70):.1f})'
    o = f'<g transform="{sh}">' + stage(t)
    if t < PINGS[0][0]:
        o += f'<rect x="100" y="470" width="880" height="300" fill="{D0}"/>'
        o += ptxt(540, 590, "IMMER ERREICHBAR", 80, L0, sh=None)
        o += ptxt(540, 700, "IST KEINE LEISTUNG.", 66, L1, sh=None)
        if t > .8 and int(t * 3) % 2 == 0: o += ptxt(540, 1250, "PRESS START", 60, D0)
    elif t < ERFOLG:
        cur = [p for p in PINGS if t >= p[0]][-1]
        o += dialog(t, cur[0], cur[1], cur[2])
    elif t < THESE:
        p = ease((t - ERFOLG) / .25)
        y = 420 + 60 * (1 - p)
        o += f'<rect x="100" y="{y:.0f}" width="880" height="300" fill="{D0}"/><rect x="112" y="{y + 12:.0f}" width="856" height="276" fill="{L1}"/>'
        o += pix(["..DD..", ".DLLD.", "DLLLLD", ".DLLD.", "..DD.."], 150, y + 40, 18)
        o += ptxt(580, y + 95, "ERFOLG FREIGESCHALTET", 46, D0, sh=None)
        o += ptxt(580, y + 190, "Immer erreichbar", 62, D0, sh=None)
        if t >= NULL:
            k = 1 + .3 * max(0, 1 - (t - NULL) / .2)
            o += f'<g transform="translate(540 1245) scale({k:.3f}) translate(-540 -1245)">'
            o += f'<rect x="100" y="1110" width="880" height="270" fill="{D0}"/>'
            o += ptxt(540, 1215, "Belohnung:", 64, L1, sh=None) + ptxt(540, 1315, "0 PUNKTE", 80, L0, sh=None) + '</g>'
    elif t < END:
        o += f'<rect x="60" y="250" width="960" height="1250" fill="{D0}" opacity="{ease((t - THESE) / .15) * .92:.2f}"/>'
        o += show(t, THESE, 540, 700, "Wer nie offline ist,", 72, L0, 700, "middle", MONO, .15)
        o += show(t, THESE, 540, 820, "lädt nie auf.", 90, L1, 700, "middle", MONO, .15)
    else:
        o += f'<rect x="60" y="250" width="960" height="1250" fill="{L1}"/>'
        o += ptxt(540, 560, "Ab wann bist du", 74, D0)
        o += ptxt(540, 670, "offline?", 110, D0)
        o += ptxt(540, 770, "Oder nie?", 74, D0)
        o += show(t, END + .5, 540, 960, "Schick das deinem", 52, D0, 700, "middle", MONO, .2)
        o += show(t, END + .5, 540, 1030, "Dauer-Online-Team.", 52, D0, 700, "middle", MONO, .2)
        o += show(t, END + .7, 540, 1210, "CONTINUE? ab 1.1.", 56, D0, 700, "middle", MONO, .2)
        if t >= END + .7: o += f'<rect x="130" y="1235" width="820" height="80" fill="{D0}" opacity="{ease((t - END - .7) / .2):.2f}"/>'
        o += show(t, END + .7, 540, 1290, "Kommentiere FAHRKARTE", 56, L0, 700, "middle", MONO, .2)
    o += '</g>'
    o += txt(540, 1560, "@gleis.wechsel", 40, L0, 700, "middle", 1, MONO)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, D0, "")
    sfx = [(0, mix.arp([392, 523, 659, 784], .07, .25), 1)]
    for st, _, _ in PINGS:
        sfx += [(st, mix.arp([1568, 1318, 1568, 1318], .05, .25), 1), (st + .3, mix.square(600, 200, .25, .2), 1)]
    sfx += [(ERFOLG, mix.arp([523, 659, 784, 1046, 1318], .07, .25), 1), (NULL, mix.square(300, 60, .5, .3), 1),
            (THESE, mix.boom(.8, .5), 1), (END, mix.arp([659, 784, 1046], .09, .22), 1)]
    mix.finish(NAME, DUR, "trap", .3, sfx, out)
