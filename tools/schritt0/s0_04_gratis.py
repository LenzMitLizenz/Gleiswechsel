"""S0-04 Deine Stärke machst du gratis (Reel, 11.5 s, ohne Stimme). Säule «Schritt 0: Entscheiden».
Übung: 3 Dinge aufschreiben, um die dich andere immer wieder bitten. Dann zählen: Wie viele Stunden
hast du letzte Woche genau das gemacht? Fast keine heisst: kein Fleissproblem, ein Einsatzproblem.
Look: Signalgelb mit schwarzer Tinte, Sprechblasen und Strichliste, Wochenbalken. Hook-Typ: steile These.
Ton: house-Beat aus tools/beats.py plus Effekte, zusätzlich Version nur mit Effekten (_sfx).
Aufruf: python3 s0_04_gratis.py [zielordner]"""
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "reels"))
from scene import *
import mix

NAME = "s0_04_gratis"; DUR = 11.5
YE = "#FFD400"; INK = "#111111"; WH = "#FFFFFF"; RE = "#E63946"; GR = "#6B6B6B"
AN, ID = "Anton", "Inter Display"
H1 = 1.7          # Ende Hook
B0 = [H1 + .1, H1 + .7, H1 + 1.3]   # Sprechblasen
W0 = 4.6          # Übung + Wochenbalken
V0 = 7.4          # Urteil
END = 9.0         # Schlusskarte
BUB = ["Kannst du kurz drüberschauen?", "Wie würdest du das sagen?", "Du kannst doch Excel, oder?"]


def punch(t, st, a=.12, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def scaled(t, st, cx, cy, inner, a=.12):
    return f'<g transform="translate({cx} {cy}) scale({punch(t, st, a):.3f}) translate({-cx} {-cy})">{inner}</g>'


def bubble(t, i):
    st = B0[i]
    if t < st: return ""
    p = ease((t - st) / .18)
    y = 640 + i * 230; left = i % 2 == 0
    x = 80 if left else 1000 - 820
    o = f'<g opacity="{p:.2f}" transform="translate(0 {30*(1-p):.0f})">'
    o += f'<rect x="{x+10}" y="{y+10}" width="820" height="150" rx="40" fill="{INK}"/>'
    o += f'<rect x="{x}" y="{y}" width="820" height="150" rx="40" fill="{WH}" stroke="{INK}" stroke-width="6"/>'
    tx = x + 60 if left else x + 760
    o += f'<path d="M{tx-20} {y+148} L{tx + (-30 if left else 30)} {y+200} L{tx+20} {y+148} Z" fill="{WH}" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>'
    o += f'<rect x="{tx-24}" y="{y+138}" width="48" height="12" fill="{WH}"/>'
    o += txt(x + 410, y + 92, BUB[i], 46, INK, 700, "middle", 1, ID) + '</g>'
    return scaled(t, st, 540, y + 75, o, .06)


def tally(t, x, y):
    # Strichliste: zählt mit jeder Blase hoch, nach der dritten noch zwei Striche plus Querstrich
    marks = [B0[0], B0[1], B0[2], B0[2] + .35, B0[2] + .55]
    o = ""
    for k, st in enumerate(marks):
        if t < st: continue
        p = ease((t - st) / .1)
        o += f'<line x1="{x+k*34}" y1="{y}" x2="{x+k*34+4}" y2="{y - 110*p:.0f}" stroke="{RE}" stroke-width="12" stroke-linecap="round"/>'
    if t >= B0[2] + .8:
        p = ease((t - B0[2] - .8) / .12)
        o += f'<line x1="{x-20}" y1="{y-20}" x2="{x-20 + 190*p:.0f}" y2="{y-20 - 80*p:.0f}" stroke="{RE}" stroke-width="12" stroke-linecap="round"/>'
    return o


def week(t):
    # Wochenbalken 42 h, nur ein kleines Stück ist «deine Stärke» (Beispielwert)
    o = show(t, W0, 540, 330, "Schreib 3 Dinge auf.", 84, INK, 900, "middle", ID, .2)
    o += show(t, W0 + .5, 540, 470, "Dann zähl:", 56, INK, 700, "middle", ID, .2)
    o += show(t, W0 + .5, 540, 550, "Wie viele Stunden letzte Woche", 56, INK, 700, "middle", ID, .2)
    o += show(t, W0 + .5, 540, 630, "hast du genau das gemacht?", 56, INK, 700, "middle", ID, .2)
    if t >= W0 + 1.2:
        p = ease((t - W0 - 1.2) / .3)
        o += f'<rect x="90" y="820" width="{900*p:.0f}" height="170" rx="18" fill="{INK}"/>'
        o += txt(540, 1060, "Deine Woche: 42 Stunden", 44, INK, 700, "middle", p, ID)
        for d, lab in enumerate(["Mo", "Di", "Mi", "Do", "Fr"]):
            o += txt(260 + d * 165, 925, lab, 46, "#444444", 700, "middle", p, ID)
    if t >= W0 + 1.9:
        q = ease((t - W0 - 1.9) / .25)
        o += f'<rect x="90" y="820" width="{64*q:.0f}" height="170" rx="18" fill="{RE}"/>'
        o += scaled(t, W0 + 1.9, 300, 1190,
                    f'<path d="M160 1130 L130 1010 L195 1060 Z" fill="{RE}" opacity="{q:.2f}"/>'
                    + txt(210, 1200, "3 h davon?", 96, RE, 400, "start", q, AN), .2)
        o += txt(540, 1310, "(Beispielwert)", 36, "#444444", 600, "middle", q, ID)
    return o


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{YE}"/>'
    if t < H1:
        p = ease(t / .12)
        o += scaled(t, 0, 540, 760, txt(540, 660, "DEINE GRÖSSTE", 120, INK, 400, "middle", p, AN)
                    + txt(540, 850, "STÄRKE", 150, INK, 400, "middle", p, AN), .2)
        if t >= .55:
            q = ease((t - .55) / .12)
            o += scaled(t, .55, 540, 1060, f'<rect x="110" y="960" width="860" height="190" rx="12" fill="{INK}" opacity="{q:.2f}" transform="rotate(-2 540 1055)"/>'
                        + txt(540, 1095, "MACHST DU GRATIS.", 104, YE, 400, "middle", q, AN), .25)
        o += show(t, 1.0, 540, 1300, "Weil sie dir leicht fällt.", 54, INK, 700, "middle", ID, .2)
    elif t < W0:
        o += txt(540, 330, "Worum bitten dich", 80, INK, 900, "middle", 1, ID)
        o += txt(540, 430, "andere immer wieder?", 80, INK, 900, "middle", 1, ID)
        for i in range(3): o += bubble(t, i)
        o += tally(t, 420, 1510)
    elif t < V0:
        o += week(t)
    elif t < END:
        p = ease((t - V0) / .15)
        o += f'<rect width="1080" height="1920" fill="{INK}"/>'
        o += txt(540, 620, "Fast nie?", 110, YE, 400, "middle", p, AN)
        o += show(t, V0 + .35, 540, 820, "Kein Fleissproblem.", 76, WH, 900, "middle", ID, .2)
        if t >= V0 + .8:
            q = ease((t - V0 - .8) / .15)
            o += scaled(t, V0 + .8, 540, 960, f'<rect x="90" y="890" width="900" height="140" rx="12" fill="{RE}" opacity="{q:.2f}"/>'
                        + txt(540, 985, "Ein Einsatzproblem.", 80, WH, 900, "middle", q, ID), .2)
    else:
        p = ease((t - END) / .2)
        o += scaled(t, END, 540, 560, txt(540, 520, "Schick das der Person,", 66, INK, 900, "middle", p, ID)
                    + txt(540, 610, "die dich immer fragt.", 66, INK, 900, "middle", p, ID), .1)
        o += show(t, END + .5, 540, 780, "Wenn du entschieden hast,", 46, INK, 600, "middle", ID, .2)
        o += show(t, END + .5, 540, 845, "hilft dir Gleiswechsel bei der Bewerbung.", 46, INK, 600, "middle", ID, .2)
        if t > END + 1.0:
            a = ease((t - END - 1.0) / .2)
            o += scaled(t, END + 1.0, 540, 1030, f'<rect x="120" y="960" width="840" height="140" rx="16" fill="{INK}" opacity="{a:.2f}"/>'
                        + txt(540, 1053, "Kommentiere FAHRKARTE", 62, YE, 800, "middle", a, ID), .14)
    col = YE if V0 <= t < END else INK
    o += txt(540, 1680, "@gleis.wechsel", 36, col, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, YE)
    sfx = [(0, mix.boom(.8, .6), 1), (.02, mix.noise(.08, .5, 40), 1), (.55, mix.boom(.4, .45), 1), (1.0, mix.blip(990, .05, .2), 1),
           (H1 - .2, mix.whoosh(.25, .35), 1)]
    for st in B0: sfx += [(st, mix.ping(1568, .25, .3), 1)]
    for k in (B0[2] + .35, B0[2] + .55): sfx += [(k, mix.blip(2200, .03, .15), 1)]
    sfx += [(B0[2] + .8, mix.noise(.12, .35, 25), 1), (W0 - .2, mix.whoosh(.25, .35), 1), (W0 + .5, mix.blip(880, .05, .2), 1),
            (W0 + 1.2, mix.whoosh(.3, .3), 1), (W0 + 1.9, mix.buzz(.3, .25), 1), (V0 - .5, mix.riser(.45, .15), 1),
            (V0, mix.boom(.8, .6), 1), (V0 + .8, mix.boom(.3, .4), 1), (END, mix.whoosh(.25, .3), 1),
            (END + 1.0, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "house", H1, sfx, out)
