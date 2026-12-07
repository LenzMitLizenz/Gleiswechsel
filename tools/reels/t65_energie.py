"""t65 Energie-Leiste: Hook-Test des viertbesten Posts (Akku 4 %, 125 Reichweite), nach Lernregel 7.12.
als Zeitstrahl derselben Situation gebaut (Montagmorgen in Jahr 1 / Jahr 2 / Jahr 3) mit «Schreib nur die Zahl».
Kategorie B Wiedererkennung. Look: Retro/Pixel-Game-HUD mit Pixel-Herzen und Pixel-Figur, Scanlines,
Farben Aubergine / Neon-Magenta / Cyan / Gelb. Ohne Stimme; phonk-Beat, 8-Bit-Abstieg pro verlorenem Herz,
Whoosh bei Jahreswechsel, Münz-Blip bei Einblendungen, Ding auf der Pointe, Bass-Hit Anfang/Ende.
Aufruf: python3 t65_energie.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t65_energie"; DUR = 18.6
BG = "#1A0F2E"; MG = "#FF3EA5"; CY = "#3CE7F0"; YE = "#FFD23F"; RD = "#FF3B3B"; WH = "#F5F0FF"; DK = "#0B0614"; GR = "#4A3A66"
AB, AN, ID, MO = "Archivo Black", "Anton", "Inter Display", "Liberation Mono"
P = [0, 3.4, 6.8]; SP, SE = 10.2, 14.0
PH = [("JAHR 1", 5, YE, "«Neue Woche, neue Chance.»"),
      ("JAHR 2", 3, CY, "«Noch fünf Tage.»"),
      ("JAHR 3", 1, MG, "«Das Wochenende hat nicht gereicht.»")]
HEART = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."]
SPR = [
    ["A..HHHHHH..A", "A..HHHHHH..A", "AB.SSSSSS.BA", ".B.SESSES.B.", ".B.SSSSSS.B.", ".BBSMSSMSBB.",
     "..BSSMMSSB..", "...BBBBBB...", "...BBBBBB...", "...BBBBBB...", "...LL..LL...", "...LL..LL...",
     "...LL..LL...", "..FFF..FFF.."],
    ["............", "...HHHHHH...", "...HHHHHH...", "...SSSSSS...", "...SESSES...", "...SSSSSS...",
     "...SSMMSS...", "..BBBBBBBB..", ".ABBBBBBBBA.", ".ABBBBBBBBA.", "...BBBBBB...", "...LL..LL...",
     "...LL..LL...", "..FFF..FFF.."],
    ["............", "............", "............", "....HHHHHH..", "....HHHHHH..", "....SSSSSS..",
     "....SESSES..", "....SSMMSS..", "....SMSSMS..", "..BBBBBBBB..", ".ABBBBBBBBA.", "AABBBBBBBBAA",
     "...LL..LL...", "..FFF..FFF.."]]
COL = {"H": "#2B1B12", "S": "#F2C29B", "E": DK, "M": "#7A2E2E", "A": "#F2C29B", "L": "#2E3A8C", "F": DK}
SHIRT = [YE, CY, MG]


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def phase(t):
    for k in (2, 1, 0):
        if t >= P[k]: return k
    return 0


def bitmap(rows, x0, y0, px, colmap):
    o = ""
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            col = colmap.get(ch)
            if col: o += f'<rect x="{x0+c*px}" y="{y0+r*px}" width="{px}" height="{px}" fill="{col}"/>'
    return o


def hearts(t, k):
    o = ""; px = 16; n = PH[k][1]; prev = PH[k - 1][1] if k else 5
    for i in range(5):
        x0 = 540 - 2 * 140 - 56 + i * 140; y0 = 640
        full = i < n
        if not full and i < prev:  # verliert dieses Herz gerade: blinkt aus
            lose = P[k] + .35 + (prev - 1 - i) * .25
            if t < lose or (t < lose + .4 and int((t - lose) * 12) % 2 == 0): full = True
        if k == 2 and i == 0 and t > P[2] + 1.0 and int(t * 4) % 2 == 0:
            full = False  # letztes Herz blinkt
        o += bitmap(HEART, x0, y0, px, {"X": RD if full else GR})
    return o


def scanlines():
    return "".join(f'<rect x="0" y="{y}" width="1080" height="2" fill="#000" opacity=".18"/>' for y in range(0, 1920, 6))


def draw(t):
    o = ""
    if t < SP:
        k = phase(t)
        o += f'<rect x="60" y="180" width="960" height="1440" fill="none" stroke="{GR}" stroke-width="6"/>'
        o += txt(100, 250, "MO 07:00", 40, CY, 700, "start", 1, MO)
        o += txt(980, 250, "ENERGIE", 40, YE, 700, "end", 1, MO)
        o += txt(540, 370, "Deine Energie", 84, WH, 400, "middle", 1, AB)
        o += txt(540, 470, "am Montagmorgen", 70, WH, 400, "middle", 1, AB)
        sc = punch(t, P[k], .16)
        o += f'<g transform="translate(540 580) scale({sc:.3f}) translate(-540 -580)">'
        o += txt(540, 610, PH[k][0], 110, PH[k][2], 400, "middle", 1, AN) + '</g>'
        o += hearts(t, k)
        bob = int(4 * math.sin(t * (8 if k == 0 else 3))) if k < 2 else 0
        cm = dict(COL); cm["B"] = SHIRT[k]
        o += bitmap(SPR[k], 540 - 6 * 26, 830 + bob, 26, cm)
        o += f'<rect x="160" y="{830+14*26}" width="760" height="10" fill="{GR}"/>'
        o += show(t, P[k] + 1.2, 540, 1380, PH[k][3], 46 if k == 2 else 52, WH, 800, "middle", ID, .2)
        o += txt(540, 1540, "@gleis.wechsel", 38, "#8E7FB0", 700, "middle", 1, ID)
    elif t < SE:
        o += f'<rect width="1080" height="1920" fill="{DK}"/>'
        sc = punch(t, SP, .12); p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 720) scale({sc:.3f}) translate(-540 -720)">'
        o += txt(540, 690, "Das ist keine", 104, WH, 400, "middle", p, AB)
        o += txt(540, 815, "Faulheit.", 104, WH, 400, "middle", p, AB) + '</g>'
        p2 = ease((t - SP - 1.6) / .25); sc2 = punch(t, SP + 1.6, .16)
        o += f'<g transform="translate(540 1060) scale({sc2:.3f}) translate(-540 -1060)">'
        o += txt(540, 1090, "Das ist ein Signal.", 84, MG, 400, "middle", p2, AB) + '</g>'
        o += bitmap(HEART, 540 - 56, 1200, 16, {"X": RD if int(t * 4) % 2 == 0 else GR})
        o += txt(540, 1540, "@gleis.wechsel", 38, "#8E7FB0", 700, "middle", 1, ID)
    else:
        o += f'<rect width="1080" height="1920" fill="{CY}"/>'
        sc = punch(t, SE, .12); p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 640) scale({sc:.3f}) translate(-540 -640)">'
        o += txt(540, 600, "Welches Jahr", 100, DK, 400, "middle", p, AB)
        o += txt(540, 725, "ist es bei dir?", 100, BG, 400, "middle", p, AB) + '</g>'
        o += show(t, SE + 1.5, 540, 940, "Schreib nur die Zahl.", 62, DK, 800, "middle", ID, .2)
        o += show(t, SE + 2.6, 540, 1130, "Kommentiere FAHRKARTE.", 64, MG, 800, "middle", ID, .2)
        o += txt(540, 1540, "@gleis.wechsel", 38, DK, 700, "middle", 1, ID)
    o += scanlines()
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BG)
    sfx = [(0, mix.boom(.8, .6), 1), (.05, mix.arp([523, 659, 784, 1047], .07, .2), 1)]
    for k in range(3):
        st = P[k]
        if k:
            sfx.append((st - .12, mix.whoosh(.35, .4, True), 1))
            prev, n = PH[k - 1][1], PH[k][1]
            for j, i in enumerate(range(prev - 1, n - 1, -1)):
                sfx.append((st + .35 + j * .25, mix.square(700, 220, .22, .2), 1))
        sfx.append((st + 1.2, mix.arp([988, 1319], .06, .18), 1))
    sfx += [(P[2] + 2.2, mix.buzz(.3, .2), 1), (SP - .7, mix.riser(.6, .15), 1), (SP, mix.boom(.6, .5), 1),
            (SP + 1.6, mix.ping(1320, .45, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + 1.5, mix.blip(880, .05, .2), 1), (SE + 2.6, mix.ping(1760, .3, .3), 1),
            (DUR - .9, mix.boom(.8, .5), 1)]
    mix.finish_both(NAME, DUR, "phonk", .3, sfx, out)
