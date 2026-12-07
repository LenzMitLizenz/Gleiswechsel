"""S0-02 Der Sonntagabend-Test (Reel, 12 s, ohne Stimme). Säule «Schritt 0: Entscheiden».
Übung: Sonntag 19 Uhr, kurz hinspüren, woran du denkst. Drei Antworten, drei verschiedene Probleme:
A eine Person = Umfeld, B die Arbeit selbst = Aufgabe, C nichts Konkretes, nur «immer gleich» = Komfortzone.
Look: Dämmerungsverlauf (Violett zu Orange), Karten in Creme, Anton + Inter Display. Hook-Typ: Wiedererkennung mit Uhrzeit.
Ton: trap-Beat aus tools/beats.py plus Effekte (Ticken, Kartenknall, Ding), zusätzlich Version nur mit Effekten (_sfx).
Aufruf: python3 s0_02_sonntagstest.py [zielordner]"""
import sys, os, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "reels"))
from scene import *
import mix

NAME = "s0_02_sonntagstest"; DUR = 12.0
VI = "#2B1B4A"; OR = "#F2994A"; CR = "#FFF4E6"; INK = "#1C1230"; WH = "#FFFFFF"; MU = "#E9D8FF"
ACC = ["#E4572E", "#2D7DD2", "#7A9E3B"]
AN, ID = "Anton", "Inter Display"
DEFS = (f'<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{VI}"/>'
        f'<stop offset=".62" stop-color="#7B3F6E"/><stop offset="1" stop-color="{OR}"/></linearGradient>')
C0 = 1.5; CS = [C0, C0 + 2.1, C0 + 4.2]; END = 8.6
CARDS = [("A", "Ich denke an", "eine Person.", "= Umfeld"),
         ("B", "Ich denke an", "die Arbeit selbst.", "= Aufgabe"),
         ("C", "An nichts. Nur:", "immer das Gleiche.", "= Komfortzone")]


def punch(t, st, a=.12, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def clock(cx, cy, r, t):
    o = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{WH}" stroke-width="10"/>'
    for k in range(12):
        a = k * math.pi / 6
        o += f'<line x1="{cx + (r-24)*math.sin(a):.0f}" y1="{cy - (r-24)*math.cos(a):.0f}" x2="{cx + (r-8)*math.sin(a):.0f}" y2="{cy - (r-8)*math.cos(a):.0f}" stroke="{WH}" stroke-width="6"/>'
    # 19:00, Sekundenzeiger tickt
    o += f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy - r*.78:.0f}" stroke="{WH}" stroke-width="12" stroke-linecap="round"/>'
    ha = 7 * math.pi / 6
    o += f'<line x1="{cx}" y1="{cy}" x2="{cx + r*.5*math.sin(ha):.0f}" y2="{cy - r*.5*math.cos(ha):.0f}" stroke="{WH}" stroke-width="16" stroke-linecap="round"/>'
    sa = int(t * 3) * math.pi / 30
    o += f'<line x1="{cx}" y1="{cy}" x2="{cx + r*.85*math.sin(sa):.0f}" y2="{cy - r*.85*math.cos(sa):.0f}" stroke="{OR}" stroke-width="5"/>'
    return o + f'<circle cx="{cx}" cy="{cy}" r="12" fill="{OR}"/>'


def card(t, i, y):
    st = CS[i]
    if t < st: return ""
    let, l1, l2, verdict = CARDS[i]
    p = ease((t - st) / .22); sc = punch(t, st, .08)
    dx = (1 - p) * (900 if i % 2 == 0 else -900)
    o = f'<g transform="translate({dx:.0f} 0) translate(540 {y+110}) scale({sc:.3f}) translate(-540 {-(y+110)})">'
    o += f'<rect x="70" y="{y+12}" width="940" height="220" rx="28" fill="#000" opacity=".25"/>'
    o += f'<rect x="60" y="{y}" width="940" height="220" rx="28" fill="{CR}"/>'
    o += f'<rect x="60" y="{y}" width="150" height="220" rx="28" fill="{ACC[i]}"/><rect x="150" y="{y}" width="60" height="220" fill="{ACC[i]}"/>'
    o += txt(135, y + 150, let, 120, WH, 400, "middle", 1, AN)
    o += txt(245, y + 88, l1, 46, INK, 600, "start", 1, ID)
    o += txt(245, y + 150, l2, 54, INK, 800, "start", 1, ID)
    if t >= st + .9:
        q = ease((t - st - .9) / .2); s2 = punch(t, st + .9, .2)
        o += f'<g transform="translate(985 {y+200}) scale({s2:.3f}) rotate(-4) translate(-985 {-(y+200)})" opacity="{q:.2f}">'
        o += f'<rect x="575" y="{y+160}" width="410" height="80" rx="14" fill="{INK}"/>'
        o += txt(780, y + 216, verdict, 48, WH, 800, "middle", 1, ID) + '</g>'
    return o + '</g>'


def draw(t):
    o = '<rect width="1080" height="1920" fill="url(#dusk)"/>'
    if t < END:
        if t < C0:
            # Hook: grosse Uhr, Frage knallt rein
            o += clock(540, 760, 260, t)
            sc = punch(t, 0, .18, .25)
            o += f'<g transform="translate(540 300) scale({sc:.3f}) translate(-540 -300)">'
            o += txt(540, 330, "SONNTAG, 19:00", 130, WH, 400, "middle", 1, AN) + '</g>'
            o += show(t, .35, 540, 1240, "Woran denkst du", 80, WH, 900, "middle", ID, .2)
            o += show(t, .45, 540, 1340, "gerade?", 80, OR, 900, "middle", ID, .2)
        else:
            o += txt(540, 300, "SONNTAG, 19:00", 96, WH, 400, "middle", 1, AN)
            o += txt(540, 390, "Woran denkst du gerade?", 54, MU, 700, "middle", 1, ID)
            for i in range(3): o += card(t, i, 520 + i * 290)
            o += show(t, CS[2] + 1.5, 540, 1440, "Drei Antworten. Drei Probleme.", 50, WH, 800, "middle", ID, .25)
        o += txt(540, 1620, "@gleis.wechsel", 36, MU, 700, "middle", 1, ID)
    else:
        o += f'<rect width="1080" height="1920" fill="{CR}"/>'
        p = ease((t - END) / .2); sc = punch(t, END, .12)
        o += f'<g transform="translate(540 600) scale({sc:.3f}) translate(-540 -600)">'
        o += txt(540, 560, "Erst wissen,", 120, INK, 400, "middle", p, AN)
        o += txt(540, 690, "was es ist.", 120, ACC[0], 400, "middle", p, AN) + '</g>'
        o += show(t, END + .7, 540, 840, "Dann entscheiden.", 72, INK, 800, "middle", ID, .25)
        o += show(t, END + 1.4, 540, 1000, "Schick das jemandem", 44, INK, 600, "middle", ID, .25)
        o += show(t, END + 1.4, 540, 1060, "für seinen nächsten Sonntag.", 44, INK, 600, "middle", ID, .25)
        if t > END + 2.0:
            a = ease((t - END - 2.0) / .2)
            o += f'<g transform="translate(540 1230) scale({punch(t, END + 2.0, .14):.3f}) translate(-540 -1230)">'
            o += f'<rect x="120" y="1160" width="840" height="140" rx="16" fill="{ACC[0]}" opacity="{a:.2f}"/>'
            o += txt(540, 1253, "Kommentiere FAHRKARTE", 62, WH, 800, "middle", a, ID) + '</g>'
        o += txt(540, 1620, "@gleis.wechsel", 36, INK, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, VI, DEFS)
    import numpy as np
    tick = lambda: mix.blip(2400, .025, .18)
    sfx = [(0, mix.boom(.8, .6), 1)] + [(k / 3, tick(), 1) for k in range(1, 5)]
    sfx += [(.35, mix.whoosh(.25, .3), 1), (C0 - .25, mix.whoosh(.3, .4), 1)]
    for st in CS:
        sfx += [(st, mix.boom(.3, .3), 1), (st + .02, mix.noise(.08, .5, 40), 1), (st + .9, mix.ping(1320, .4, .35), 1)]
    sfx += [(CS[2] + 1.5, mix.blip(990, .06, .2), 1), (END - .6, mix.riser(.55, .15), 1), (END, mix.boom(.8, .6), 1),
            (END + .7, mix.blip(880, .05, .2), 1), (END + 2.0, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "trap", C0, sfx, out)
