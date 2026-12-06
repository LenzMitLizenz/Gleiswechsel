"""t61 2027 hat 52 Montage: Kategorie E Motivation (energiegeladen), Look Datensatz mit Zählern.
Schwarz / Neonorange / Weiss / Signalgrün, Zahlen in Archivo Black, Daten-Labels in Liberation Mono.
Fakt geprüft: Der 1.1.2027 ist ein Freitag, 2027 hat 365 Tage, also 52 Montage; der 5. Montag ist der 1.2.2027.
Ablauf: «2027 HAT 52 MONTAGE.» -> 52 Zellen zählen hoch -> die ersten 4 Wochen leuchten («4 Abende im Januar»)
-> Montag Nr. 5 pulsiert grün («Du hast einen Plan.») -> Schluss. Keine Beschämung, kein Hustle, kein Versprechen.
Ohne Stimme; trap-Beat (140 BPM), Zähler-Ticks, Whoosh, Ding, Bass-Hit.
Aufruf: python3 t61_52montage.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t61_52montage"; DUR = 16.0
BK = "#0A0A0A"; OR = "#FF6B00"; WH = "#FFFFFF"; GR = "#2BFF88"; DM = "#262626"; GY = "#8A8A8A"
B = 60 / 140
S1, S2, S3, SE = 6 * B, 12 * B, 18 * B, 25 * B
AB, MO = "Archivo Black", "Liberation Mono"
CX0, CW, CG, COLS = 72, 60, 12, 13
GY0 = 640


def punch(t, st, a=.12, d=.14): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def cell(i, fill, t=None, pulse=False):
    r, c = divmod(i, COLS)
    x = CX0 + c * (CW + CG); y = GY0 + r * (CW + CG)
    o = ""
    if pulse:
        k = .5 + .5 * math.sin(t * 2 * math.pi / B)
        o += f'<rect x="{x-10}" y="{y-10}" width="{CW+20}" height="{CW+20}" rx="12" fill="none" stroke="{GR}" stroke-width="5" opacity="{k:.2f}"/>'
    o += f'<rect x="{x}" y="{y}" width="{CW}" height="{CW}" rx="8" fill="{fill}"/>'
    tc = BK if fill in (OR, GR, WH) else GY
    o += txt(x + CW / 2, y + 39, f"{i+1}", 24, tc, 700, "middle", 1, MO)
    return o


def head(label, t):
    return (txt(72, 300, label, 34, GY, 700, "start", 1, MO)
            + f'<rect x="72" y="320" width="936" height="4" fill="{DM}"/>')


def draw(t):
    o = ""
    if t < S1:
        sc = punch(t, 0, .1) * punch(t, 2 * B, .08) * punch(t, 4 * B, .08)
        o += txt(540, 420, "2027 HAT", 120, WH, 400, "middle", 1, AB)
        o += f'<g transform="translate(540 860) scale({sc:.3f}) translate(-540 -860)">'
        o += txt(540, 1000, "52", 560, OR, 400, "middle", 1, AB) + '</g>'
        o += txt(540, 1200, "MONTAGE.", 120, WH, 400, "middle", 1, AB)
        o += txt(540, 1330, "Ja, nachgezählt.", 44, GY, 700, "middle", 1, MO)
    elif t < SE:
        if t < S2:
            n = min(52, int(52 * ease((t - S1) / (1.9))) + 1)
            o += head(f"DATENSATZ 2027 // MONTAG {n:02d}/52", t)
            for i in range(52): o += cell(i, OR if i < n else DM)
            o += txt(540, 1180, "Du kannst sie", 92, WH, 400, "middle", 1, AB)
            o += txt(540, 1290, "zählen.", 92, OR, 400, "middle", 1, AB)
        elif t < S3:
            o += head("FILTER: JANUAR // 4 ABENDE", t)
            for i in range(52): o += cell(i, OR if i < 4 else DM)
            p = ease((t - S2) / .2)
            o += txt(540, 1180, "Oder 4 Abende", 92, WH, 400, "middle", p, AB)
            o += txt(540, 1290, "im Januar nutzen.", 80, OR, 400, "middle", p, AB)
        else:
            o += head("MONTAG 05 // 1.2.2027", t)
            for i in range(52):
                o += cell(i, GR if i == 4 else (OR if i < 4 else DM), t, i == 4)
            sc = punch(t, S3, .15)
            o += f'<g transform="translate(540 1200) scale({sc:.3f}) translate(-540 -1200)">'
            o += txt(540, 1180, "Montag Nr. 5:", 92, GR, 400, "middle", 1, AB)
            o += txt(540, 1290, "Du hast einen Plan.", 80, WH, 400, "middle", 1, AB) + '</g>'
        if t - S1 < .06 or abs(t - S2) < .06 or abs(t - S3) < .06:
            o += f'<rect width="1080" height="1920" fill="{WH}" opacity=".5"/>'
    else:
        o += f'<rect width="1080" height="1920" fill="{OR}"/>'
        sc = punch(t, SE, .12)
        p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 560) scale({sc:.3f}) translate(-540 -560)">'
        o += txt(540, 520, "4 WOCHEN,", 140, BK, 400, "middle", p, AB)
        o += txt(540, 680, "4 ABENDE.", 140, WH, 400, "middle", p, AB) + '</g>'
        o += show(t, SE + .4, 540, 830, "Start: Freitag, 1.1.2027", 56, BK, 800, "middle", "Inter Display", .2)
        o += show(t, SE + 1.3, 540, 1010, "Schick's deinem Montags-Buddy.", 56, BK, 800, "middle", "Inter Display", .2)
        o += show(t, SE + 2.3, 540, 1170, "Kommentiere FAHRKARTE.", 64, WH, 800, "middle", "Inter Display", .2)
    hc = BK if t >= SE else GY
    o += txt(540, 1520, "@gleis.wechsel", 40, hc, 700, "middle", 1, "Inter Display")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BK)
    sfx = [(0, mix.boom(.8, .6), 1)]
    for k in range(18):
        sfx += [(S1 + 1.9 * (k / 18) ** .6, mix.blip(700 + 30 * k, .04, .2), 1)]
    sfx += [(S2 - .2, mix.whoosh(.3, .35), 1), (S2, mix.arp([392, 523, 659, 784], .06, .22), 1),
            (S3 - .2, mix.whoosh(.3, .35), 1), (S3, mix.ping(1320, .45, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + 2.3, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "trap", .3, sfx, out)
