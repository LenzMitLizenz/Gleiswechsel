"""t55 Gute Arbeit spricht nicht für sich: Steile These (D), Look V5 Datensatz (Knallorange / Weiss / Elektroblau / Schwarz).
Dashboard mit klar markierten Beispielwerten (erfunden, keine Statistik): «Erledigt diese Woche» zählt auf 47 hoch,
«davon gesehen» bleibt bei 3, Balkenvergleich. These als Meinung: Wer still liefert, wird leicht übersehen.
Sichtbar machen ist kein Angeben, auch nicht im Lebenslauf. Schluss mit Ja/Nein-Frage an die Community (Kommentare),
Zielperson zum Weiterschicken: die Kollegin, die alles erledigt und nie erwähnt wird.
Zahlen-Punches auf den Schlägen von beats.py phonk (130 BPM), Drop sofort (0.3 s).
Aufruf: python3 t55_sichtbar.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t55_sichtbar"; DUR = 15.6
OR = "#FF6A00"; WH = "#FFFFFF"; BL = "#1F3BFF"; K = "#111111"; GY = "#8C8C8C"; LO = "#FFE3CF"
B = 60 / 130
S1 = 2.4; S2 = 5.0; S3 = 7.6; S4 = 10.2; S5 = 12.6
AB = "Archivo Black"; ID = "Inter Display"


def punch(t, st):
    k = int(max(0, t - st) / B); d = t - st - k * B
    return 1 + .06 * max(0, 1 - d / .1)


def tile(x, y, w, h, fill=WH):
    return f'<rect x="{x + 10}" y="{y + 10}" width="{w}" height="{h}" rx="28" fill="{K}"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="28" fill="{fill}" stroke="{K}" stroke-width="6"/>'


def grid():
    o = ""
    for x in range(0, 1080, 90): o += f'<line x1="{x}" y1="0" x2="{x}" y2="1920" stroke="#FF8A33" stroke-width="2"/>'
    for y in range(0, 1920, 90): o += f'<line x1="0" y1="{y}" x2="1080" y2="{y}" stroke="#FF8A33" stroke-width="2"/>'
    return o


def tag(s, y=290, c=K, fc=WH):
    w = len(s) * 24 + 60
    return f'<rect x="{540 - w / 2}" y="{y - 46}" width="{w}" height="64" rx="32" fill="{c}"/>' + txt(540, y, s, 36, fc, 800, "middle", 1, ID, 3)


def beispiel(y=1440):
    return txt(540, y, "Beispielwerte, keine Statistik", 32, K, 600, "middle", .8, ID)


def scaled(t, st, cx, cy, inner):
    sc = punch(t, st)
    return f'<g transform="translate({cx} {cy}) scale({sc:.3f}) translate({-cx} {-cy})">{inner}</g>'


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{OR}"/>' + grid()
    if t < S1:
        o += tag("STEILE THESE")
        sc = 1.06 - .06 * ease(t / .18)
        inner = txt(540, 560, "GUTE ARBEIT", 128, K, 400, "middle", 1, AB)
        inner += txt(540, 720, "SPRICHT NICHT", 108, WH, 400, "middle", 1, AB)
        inner += txt(540, 880, "FÜR SICH.", 150, K, 400, "middle", 1, AB)
        o += f'<g transform="translate(540 720) scale({sc:.3f}) translate(-540 -720)">{inner}</g>'
        o += f'<rect x="240" y="960" width="600" height="18" fill="{BL}"/>'
    elif t < S2:
        o += tag("DIESE WOCHE")
        o += tile(110, 380, 860, 640)
        n = int(47 * ease((t - S1) / 1.4))
        o += txt(540, 510, "Erledigt", 64, GY, 800, "middle", 1, ID)
        o += scaled(t, S1, 540, 800, txt(540, 870, str(n), 340, K, 400, "middle", 1, AB))
        o += txt(540, 960, "Aufgaben", 56, K, 700, "middle", 1, ID)
        o += show(t, S1 + .9, 540, 1160, "Mails, Fixes, Einspringen.", 58, K, 800, "middle", ID, .25)
        o += beispiel()
    elif t < S3:
        o += tag("DAVON GESEHEN")
        o += tile(110, 380, 860, 760)
        p = ease((t - S2) / .6)
        o += txt(170, 500, "Erledigt", 50, K, 800, "start", 1, ID) + txt(910, 500, "47", 64, K, 400, "end", 1, AB)
        o += f'<rect x="170" y="530" width="{740 * p:.0f}" height="110" rx="14" fill="{K}"/>'
        o += txt(170, 760, "Gesehen", 50, BL, 800, "start", 1, ID) + txt(910, 760, "3", 64, BL, 400, "end", 1, AB)
        o += f'<rect x="170" y="790" width="{740 * 3 / 47 * p:.0f}" height="110" rx="14" fill="{BL}"/>'
        o += scaled(t, S2, 540, 1040, txt(540, 1070, "6 %", 120, BL, 400, "middle", 1, AB)) if t > S2 + .7 else ""
        o += show(t, S2 + .9, 540, 1270, "Der Rest: unsichtbar.", 62, K, 800, "middle", ID, .25)
        o += beispiel()
    elif t < S4:
        o += tag("DAS PROBLEM", 290, WH, K)
        o += scaled(t, S3, 540, 700, txt(540, 640, "WER STILL", 150, WH, 400, "middle", 1, AB) + txt(540, 800, "LIEFERT,", 150, K, 400, "middle", 1, AB))
        o += show(t, S3 + .6, 540, 1000, "wird leicht übersehen.", 72, K, 800, "middle", ID, .25)
        o += tile(330, 1100, 420, 200)
        o += txt(540, 1230, "47 → 3", 90, BL, 400, "middle", 1, AB)
    elif t < S5:
        o += tag("DARUM", 290, BL, WH)
        o += scaled(t, S4, 540, 700, txt(540, 640, "ZEIGEN", 170, WH, 400, "middle", 1, AB) + txt(540, 800, "IST KEIN", 150, K, 400, "middle", 1, AB) + txt(540, 960, "ANGEBEN.", 150, K, 400, "middle", 1, AB))
        o += show(t, S4 + .7, 540, 1170, "Im Job. Und im Lebenslauf.", 62, K, 800, "middle", ID, .25)
    else:
        o += f'<rect width="1080" height="1920" fill="{K}"/>'
        o += tag("DEINE MEINUNG", 290, OR, K)
        o += scaled(t, S5, 540, 600, txt(540, 500, "MUSS GUTE", 130, WH, 400, "middle", 1, AB) + txt(540, 650, "ARBEIT FÜR", 130, WH, 400, "middle", 1, AB) + txt(540, 800, "SICH SPRECHEN?", 92, OR, 400, "middle", 1, AB))
        o += show(t, S5 + .5, 540, 960, "JA oder NEIN in die Kommentare.", 54, WH, 800, "middle", ID, .25)
        o += show(t, S5 + .9, 540, 1060, "FAHRKARTE = Warteliste", 50, OR, 700, "middle", ID, .25)
        if t - S5 < .07: o += f'<rect width="1080" height="1920" fill="{OR}" opacity=".85"/>'
    for st in (S1, S2, S3, S4):
        if 0 <= t - st < .06: o += f'<rect width="1080" height="1920" fill="{BL}" opacity=".8"/>'
    hc = WH if t >= S5 else K
    o += txt(540, 1525, "@gleis.wechsel", 38, hc, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, OR)
    sfx = [(0, mix.boom(.8, .7), 1), (0, mix.whoosh(.3, .3), 1)]
    for i in range(10): sfx.append((S1 + i * .14, mix.blip(600 + i * 60, .04, .18), 1))
    sfx += [(S2, mix.whoosh(.3, .3), 1), (S2 + .7, mix.square(700, 250, .3, .2), 1)]
    sfx += [(S3, mix.boom(.6, .5), 1), (S4, mix.whoosh(.3, .3), 1), (S4 + .7, mix.ping(1320, .3, .25), 1)]
    sfx += [(S5 - .6, mix.riser(.6, .25), 1), (S5, mix.boom(.9, .7), 1), (S5 + .9, mix.blip(1320, .08, .22), 1)]
    mix.finish(NAME, DUR, "phonk", .3, sfx, out)
