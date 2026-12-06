"""t58 Nach den Feiertagen: Wiedererkennung/Humor (B), Look V1 kinetische Typo (Weiss / Signalrot / Schwarz / Knallgelb).
Erster Frame: «DEZEMBER IM BÜRO:» riesig auf Weiss. Danach Frage-Antwort-Schnitte im Takt:
«Das Projekt?» «NACH DEN FEIERTAGEN.» «Das Feedback?» «NACH DEN FEIERTAGEN.» «Dein Neustart?» «NACH DEN FEIERTAGEN.»
Pointe: «Diesmal stimmt's.» Die Challenge startet wirklich nach den Feiertagen (1.1.2027).
Zielperson zum Weiterschicken: der Kollege, der alles auf Januar schiebt. Keine Beschämung, Augenzwinkern.
Schnitte auf jeden Schlag von beats.py pop (112 BPM), Kick ab Sekunde 0 (Drop 0), Zoom-Punch, Screenshake, Farbwechsel.
Aufruf: python3 t58_feiertage.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t58_feiertage"; DUR = 15.0
WH = "#FFFFFF"; RD = "#E8150B"; K = "#0D0D0D"; YE = "#FFE500"; GY = "#9A9A9A"
BGCOL = WH
B = 60 / 112
# (start_beat, end_beat, art, zeilen, zähler)
SL = [(0, 3, "hook", ["DEZEMBER", "IM BÜRO:"], 0),
      (3, 5, "q", ["DAS", "PROJEKT?"], 0),
      (5, 8, "a", ["NACH DEN", "FEIERTAGEN."], 1),
      (8, 10, "q2", ["DAS", "FEEDBACK?"], 0),
      (10, 13, "a", ["NACH DEN", "FEIERTAGEN."], 2),
      (13, 15, "q", ["DEIN", "NEUSTART?"], 0),
      (15, 18, "a", ["NACH DEN", "FEIERTAGEN."], 3),
      (18, 21, "twist", ["DIESMAL", "STIMMT'S."], 0)]
END = 21 * B
COL = {"hook": (WH, K, RD), "q": (K, WH, YE), "q2": (WH, K, RD), "a": (RD, WH, K), "twist": (K, YE, WH)}


def punch(t, st):
    k = int(max(0, t - st) / B); d = t - st - k * B
    return 1 + .12 * max(0, 1 - d / .13)


def shake(t):
    d = t % (2 * B)
    if d < .12:
        a = (1 - d / .12) * 16
        return a * math.sin(t * 97), a * math.cos(t * 83)
    return 0, 0


def big(lines, c, sub, t, st):
    sc = punch(t, st)
    o = f'<g transform="translate(540 800) scale({sc:.3f}) translate(-540 -800)">'
    fs = [200, 200]
    for i, s in enumerate(lines):
        f = fs[i] if len(s) <= 9 else 168
        o += txt(540, 720 + i * 230, s, f, c if i == 0 else sub, 400, "middle", 1, "Anton")
    return o + '</g>'


def stamp(n, t, st):
    p = ease((t - st) / .15)
    sc = 1.6 - .6 * p
    o = f'<g transform="translate(860 1230) rotate(-12) scale({sc:.2f})" opacity="{p:.2f}">'
    o += f'<circle r="105" fill="{YE}" stroke="{K}" stroke-width="8"/>'
    o += txt(0, 22, f"{n}x", 84, K, 400, "middle", 1, "Anton")
    return o + '</g>'


def draw(t):
    if t >= END:
        p = ease((t - END) / .25)
        o = f'<rect width="1080" height="1920" fill="{YE}"/>'
        sc = punch(t, END)
        o += f'<g transform="translate(540 560) scale({sc:.3f}) translate(-540 -560)">'
        o += txt(540, 540, "4 WOCHEN,", 170, K, 400, "middle", p, "Anton")
        o += txt(540, 720, "4 ABENDE.", 170, RD, 400, "middle", p, "Anton") + '</g>'
        o += show(t, END + .3, 540, 860, "Start: 1.1.2027. Wirklich.", 58, K, 800, "middle", "Inter Display", .2)
        o += show(t, END + .6, 540, 1030, "Schick es dem Kollegen,", 56, K, 700, "middle", "Inter Display", .2)
        o += show(t, END + .6, 540, 1100, "der alles auf Januar schiebt.", 56, K, 700, "middle", "Inter Display", .2)
        o += show(t, END + .9, 540, 1260, "Kommentiere FAHRKARTE.", 62, RD, 800, "middle", "Inter Display", .2)
        o += txt(540, 1520, "@gleis.wechsel", 40, K, 700, "middle", 1, "Inter Display")
        return o
    for sb, eb, kind, lines, n in SL:
        st, en = sb * B, eb * B
        if st <= t < en:
            bg, c1, c2 = COL[kind]
            sx, sy = shake(t)
            o = f'<rect width="1080" height="1920" fill="{bg}"/>'
            if t - st < .06 and st > 0:
                o += f'<rect width="1080" height="1920" fill="{YE if bg != YE else RD}" opacity=".8"/>'
            o += f'<g transform="translate({sx:.1f} {sy:.1f})">'
            if kind == "hook":
                o += big(lines, c1, c2, t, st)
                o += f'<rect x="170" y="1010" width="740" height="26" fill="{RD}"/>'
                o += txt(540, 1150, "Jede Frage. Eine Antwort.", 60, K, 800, "middle", 1, "Inter Display")
            elif kind == "twist":
                o += big(lines, c1, c2, t, st)
                o += txt(540, 1150, "Ab 1.1. geht's los.", 66, WH, 800, "middle", 1, "Inter Display")
            else:
                o += big(lines, c1, c2, t, st)
                if n: o += stamp(n, t, st)
            o += '</g>'
            hc = WH if bg in (K, RD) else K
            o += txt(540, 1520, "@gleis.wechsel", 40, hc, 700, "middle", 1, "Inter Display")
            return o
    return ""


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, WH)
    sfx = [(0, mix.boom(.6, .5), 1)]
    for sb, eb, kind, lines, n in SL:
        st = sb * B
        if kind == "a":
            sfx += [(st, mix.buzz(.25, .3), 1), (st + .02, mix.square(700, 350, .18, .2), 1)]
        elif kind == "twist":
            sfx += [(st, mix.arp([523, 659, 784, 1046], .07, .25), 1)]
        else:
            sfx += [(st, mix.whoosh(.25, .35), 1)]
    sfx += [(END, mix.boom(.6, .5), 1), (END + .9, mix.ping(1320, .35, .3), 1)]
    mix.finish(NAME, DUR, "pop", 0, sfx, out)
