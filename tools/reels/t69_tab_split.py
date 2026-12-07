"""t69 Gleicher Tab, anderes Gleis: zweite Hook-Variante des zweitbesten Posts («diesen einen Tab»),
nach Lernregeln 7.12. (Zeitsprung Januar/Juni/Dezember, «nur die Zahl», Serienrahmen).
Format F2 «Gleiche Zeit, anderes Gleis» (geteiltes Bild, oben Konsum, unten Investition, gleiche Zeit),
Kategorie B Wiedererkennung. Look: Split-Screen in kinetischer Typo, Graphit oben, Knallgelb unten,
Monats-Pille auf der Trennlinie. Erfundene Inhalte, keine Marken. Ohne Stimme; phonk-Beat,
Zähler-Ticks oben, Pop pro Häkchen unten, Whoosh beim Monatswechsel, Ding auf der Pointe, Bass-Hits.
Aufruf: python3 t69_tab_split.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
import numpy as np
NAME = "t69_tab_split"; DUR = 19.3
BG = "#14161C"; TP = "#262A35"; TM = "#9AA0AE"; YE = "#FFD60A"; DK = "#14161C"; WH = "#FFFFFF"; GR = "#1F9D55"
AN, ID, MO = "Anton", "Inter Display", "Liberation Mono"
P = [0, 4.0, 8.0]; SP, SE = 12.0, 15.5
MON = ["JANUAR", "JUNI", "DEZEMBER"]
CNT = [3, 41, 187]
QUO = ["«Nächste Woche.»", "«Nach den Ferien.»", "«Im neuen Jahr dann.»"]
TODO = ["Lebenslauf aktualisiert", "5 Bewerbungen raus", "Tab geschlossen"]
QT, CT = 1.6, 2.2   # Zeit relativ zur Phase: Zitat oben, Häkchen unten
A0, A1, B0, B1 = 595, 1035, 1085, 1545


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def phase(t):
    for k in (2, 1, 0):
        if t >= P[k]: return k
    return 0


def count(t, k):
    b = P[k]; lo = CNT[k - 1] if k else 0
    u = ease(min(1, max(0, (t - b - .3) / 1.6)))
    return int(round(lo + (CNT[k] - lo) * u))


def tabchip(x, y, w):
    o = f'<path d="M{x} {y+70} L{x+20} {y} L{x+w-20} {y} L{x+w} {y+70} Z" fill="#3A3F4D"/>'
    o += f'<circle cx="{x+50}" cy="{y+36}" r="12" fill="{YE}"/>'
    o += txt(x + 80, y + 48, "Die Stelle, die passt", 36, WH, 600, "start", 1, ID)
    o += txt(x + w - 50, y + 48, "×", 40, TM, 600, "middle", 1, ID)
    return o


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{BG}"/>'
    if t < SP:
        k = phase(t); b = P[k]
        o += txt(540, 285, "SERIE · JANUAR BIS DEZEMBER", 30, TM, 700, "middle", 1, MO)
        sc = punch(t, 0, .12)
        o += f'<g transform="translate(540 420) scale({sc:.3f}) translate(-540 -420)">'
        o += txt(540, 400, "Gleicher Tab.", 104, WH, 400, "middle", 1, AN)
        o += txt(540, 510, "Anderes Gleis.", 104, YE, 400, "middle", 1, AN) + '</g>'
        # oben A
        o += f'<rect x="60" y="{A0}" width="960" height="{A1-A0}" rx="26" fill="{TP}"/>'
        o += txt(100, A0 + 64, "A · 20 Min. pro Woche: anschauen", 38, TM, 700, "start", 1, ID)
        o += tabchip(100, A0 + 100, 600)
        n = count(t, k); tick = t - b - .3
        sc = 1 + .06 * abs(np.sin(tick * 30)) if 0 < tick < 1.6 else 1
        o += f'<g transform="translate(100 {A0+300}) scale({sc:.3f}) translate(-100 {-(A0+300)})">'
        o += txt(100, A0 + 300, f"Angeschaut: {n}x", 76, WH, 700, "start", 1, MO) + '</g>'
        o += show(t, b + QT, 100, A0 + 378, QUO[k], 54, YE, 800, "start", ID, .25)
        # unten B
        o += f'<rect x="60" y="{B0}" width="960" height="{B1-B0}" rx="26" fill="{YE}"/>'
        o += txt(100, B0 + 100, "B · 20 Min. pro Woche: benutzen", 38, DK, 800, "start", 1, ID)
        for i in range(3):
            y = B0 + 200 + i * 100
            done = i < k or (i == k and t >= b + CT)
            o += f'<rect x="100" y="{y-46}" width="60" height="60" rx="12" fill="none" stroke="{DK}" stroke-width="6"/>'
            if done:
                st = P[i] + CT
                s2 = punch(t, st, .5, .2)
                o += f'<g transform="translate(130 {y-16}) scale({s2:.3f}) translate(-130 {-(y-16)})">'
                o += f'<path d="M110 {y-18} L127 {y} L156 {y-40}" stroke="{GR}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'
                o += txt(190, y, TODO[i], 54, DK, 800, "start", ease((t - st) / .2), ID)
            elif i == k:
                o += txt(190, y, "…", 54, DK, 800, "start", .35, ID)
        # Monats-Pille auf der Trennlinie
        sc = punch(t, b + .05, .3)
        o += f'<g transform="translate(540 1060) scale({sc:.3f}) translate(-540 -1060)">'
        o += f'<rect x="330" y="1012" width="420" height="96" rx="48" fill="{WH}" stroke="{BG}" stroke-width="8"/>'
        o += txt(540, 1086, MON[k], 68, DK, 400, "middle", 1, AN) + '</g>'
        if k > 0 and t < b + .12:
            o += f'<rect width="1080" height="1920" fill="{YE}" opacity="{.7*(1 - (t-b)/.12):.2f}"/>'
        o += txt(540, 1640, "@gleis.wechsel", 34, TM, 700, "middle", 1, ID)
    elif t < SE:
        sc = punch(t, SP, .12); p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 760) scale({sc:.3f}) translate(-540 -760)">'
        o += txt(540, 720, "Gleiche", 140, WH, 400, "middle", p, AN)
        o += txt(540, 870, "20 Minuten.", 140, WH, 400, "middle", p, AN) + '</g>'
        p2 = ease((t - SP - 1.5) / .25); sc2 = punch(t, SP + 1.5, .16)
        o += f'<g transform="translate(540 1110) scale({sc2:.3f}) translate(-540 -1110)">'
        o += f'<rect x="130" y="1020" width="820" height="170" rx="20" fill="{YE}" opacity="{p2:.2f}"/>'
        o += txt(540, 1150, "Anderes Gleis.", 120, DK, 400, "middle", p2, AN) + '</g>'
        o += txt(540, 1640, "@gleis.wechsel", 34, TM, 700, "middle", 1, ID)
    else:
        o += f'<rect width="1080" height="1920" fill="{YE}"/>'
        sc = punch(t, SE, .12); p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 600) scale({sc:.3f}) translate(-540 -600)">'
        o += txt(540, 540, "Wie oft heute", 110, DK, 400, "middle", p, AN)
        o += txt(540, 670, "schon angeschaut?", 110, DK, 400, "middle", p, AN) + '</g>'
        o += show(t, SE + 1.0, 540, 860, "Nur die Zahl.", 72, "#6B5A00", 800, "middle", ID, .25)
        if t > SE + 1.9:
            q = ease((t - SE - 1.9) / .2)
            o += f'<g transform="translate(540 1080) scale({punch(t, SE + 1.9, .14):.3f}) translate(-540 -1080)">'
            o += f'<rect x="120" y="1000" width="840" height="140" rx="16" fill="{DK}" opacity="{q:.2f}"/>'
            o += txt(540, 1095, "Kommentiere FAHRKARTE", 62, YE, 800, "middle", q, ID) + '</g>'
        o += txt(540, 1640, "@gleis.wechsel", 34, DK, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BG)
    sfx = [(0, mix.boom(.9, .7), 1)]
    for k in range(3):
        b = P[k]
        if k: sfx += [(b - .2, mix.whoosh(.4, .45, True), 1), (b + .05, mix.boom(.4, .35), 1)]
        tt = b + .35
        while tt < b + 1.9:
            sfx.append((tt, mix.blip(1500, .025, .12), 1)); tt += .12
        sfx += [(b + QT, mix.blip(990, .05, .2), 1), (b + CT, mix.ping(1100, .25, .3), 1)]
    sfx += [(SP - .5, mix.riser(.45, .15), 1), (SP, mix.boom(.8, .7), 1), (SP + 1.5, mix.ping(1320, .5, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + 1.0, mix.blip(880, .05, .2), 1), (SE + 1.9, mix.ping(1760, .3, .3), 1),
            (DUR - .9, mix.boom(.8, .5), 1)]
    mix.finish_both(NAME, DUR, "phonk", .3, sfx, out)
