"""t70 Akku-Level: Hook-Variante des viertbesten Posts («Akku 4 %»), diesmal nicht als Zeitsprung,
sondern als Level-Check (F3 Level-Pyramide, als liegende Batterie mit 5 Segmenten statt Pyramide).
Kategorie E Motivation: Level 5 braucht keinen vollen Akku, nur einen Abend. Kein Urteil über Müdigkeit.
Look: Creme/Nachtblau mit Elektroblau, Segmente von Rot bis Blau, kinetische Typo.
Ohne Stimme; pop-Beat, Low-Battery-Piepser, Lade-Riser und Pop pro Level, Ding auf Level 5 und Pointe, Bass-Hits.
Aufruf: python3 t70_akku_level.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
import numpy as np
NAME = "t70_akku_level"; DUR = 19.2
CR = "#F6F1E7"; NV = "#13213C"; BL = "#2F5BFF"; RD = "#E8412C"; MU = "#7A8296"; WH = "#FFFFFF"
SEG = ["#E8412C", "#F28C28", "#F2C230", "#2DBE6C", "#2F5BFF"]
AN, ID, MO = "Anton", "Inter Display", "Liberation Mono"
L0, LS = 2.6, 2.0
LV = ["Sofa, Handy, 23 Uhr.", "Kopf noch im Büro.", "Inserate angeschaut.", "Ein Inserat gespeichert.", "Ein Abend fürs neue Gleis."]
SP, SE = 12.8, 16.2


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def lvl_t(i): return L0 + i * LS


def battery(t):
    x0, y0, w, h = 150, 690, 740, 190
    o = f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="34" fill="{WH}" stroke="{NV}" stroke-width="14"/>'
    o += f'<rect x="{x0+w+6}" y="{y0+55}" width="40" height="80" rx="12" fill="{NV}"/>'
    sw = (w - 40 - 4 * 12) / 5
    n = sum(1 for i in range(5) if t >= lvl_t(i))
    if n == 0:  # 4 % blinkt
        if int(t * 3) % 2 == 0:
            o += f'<rect x="{x0+20}" y="{y0+20}" width="26" height="{h-40}" rx="8" fill="{RD}"/>'
        o += txt(x0 + w / 2, y0 + h / 2 + 30, "4 %", 90, RD, 400, "middle", 1, AN)
    for i in range(n):
        st = lvl_t(i); p = ease((t - st) / .25)
        xx = x0 + 20 + i * (sw + 12)
        o += f'<rect x="{xx:.0f}" y="{y0+20}" width="{sw*p:.0f}" height="{h-40}" rx="12" fill="{SEG[i]}"/>'
    if t >= lvl_t(0):  # Blitz
        sc = punch(t, lvl_t(n - 1), .3, .25)
        o += f'<g transform="translate(520 {y0-40}) scale({sc:.3f}) translate(-520 {-(y0-40)})">'
        o += f'<circle cx="520" cy="{y0-40}" r="44" fill="{NV}"/>'
        o += f'<path d="M528 {y0-74} L500 {y0-34} L522 {y0-34} L510 {y0-6} L542 {y0-50} L520 {y0-50} Z" fill="#F2C230"/></g>'
    return o


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{CR}"/>'
    if t < SP:
        o += txt(540, 300, "AKKU-CHECK · LEVEL 1 BIS 5", 32, MU, 700, "middle", 1, MO)
        sc = punch(t, 0, .12)
        o += f'<g transform="translate(540 440) scale({sc:.3f}) translate(-540 -440)">'
        o += txt(540, 450, "Feierabend. Akku 4 %.", 94, NV, 400, "middle", 1, AN) + '</g>'
        o += show(t, .7, 540, 570, "Welches Level geht trotzdem?", 58, BL, 800, "middle", ID, .25)
        o += battery(t)
        for i in range(5):
            st = lvl_t(i); y = 1010 + i * 112
            if t < st:
                o += f'<rect x="90" y="{y-50}" width="150" height="66" rx="33" fill="none" stroke="#D8D2C4" stroke-width="4"/>'
                o += txt(165, y - 6, f"LVL {i+1}", 30, "#C9C2B2", 700, "middle", 1, MO)
                continue
            sc = punch(t, st, .25, .2); p = ease((t - st) / .25)
            o += f'<g transform="translate(165 {y-17}) scale({sc:.3f}) translate(-165 {-(y-17)})">'
            o += f'<rect x="90" y="{y-50}" width="150" height="66" rx="33" fill="{SEG[i]}"/>'
            o += txt(165, y - 6, f"LVL {i+1}", 30, WH, 700, "middle", 1, MO) + '</g>'
            o += txt(270 + int(30 * (1 - p)), y, LV[i], 50, NV, 800, "start", p, ID)
        if t >= lvl_t(4):
            q = ease((t - lvl_t(4) - .3) / .3)
            o += f'<rect x="80" y="{1010+4*112-62}" width="920" height="90" rx="20" fill="none" stroke="{BL}" stroke-width="6" opacity="{q:.2f}"/>'
        o += txt(540, 1640, "@gleis.wechsel", 34, MU, 700, "middle", 1, ID)
    elif t < SE:
        o += f'<rect width="1080" height="1920" fill="{NV}"/>'
        o += show(t, SP, 540, 560, "KEIN URTEIL.", 40, "#9DB0FF", 700, "middle", MO, .2)
        sc = punch(t, SP, .12); p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 760) scale({sc:.3f}) translate(-540 -760)">'
        o += txt(540, 730, "Level 5 braucht", 106, WH, 400, "middle", p, AN)
        o += txt(540, 870, "keinen vollen Akku.", 106, WH, 400, "middle", p, AN) + '</g>'
        p2 = ease((t - SP - 1.4) / .25); sc2 = punch(t, SP + 1.4, .16)
        o += f'<g transform="translate(540 1110) scale({sc2:.3f}) translate(-540 -1110)">'
        o += f'<rect x="100" y="1020" width="880" height="170" rx="22" fill="{BL}" opacity="{p2:.2f}"/>'
        o += txt(540, 1150, "Nur einen Abend.", 108, WH, 400, "middle", p2, AN) + '</g>'
        o += txt(540, 1640, "@gleis.wechsel", 34, "#9DB0FF", 700, "middle", 1, ID)
    else:
        sc = punch(t, SE, .12); p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 560) scale({sc:.3f}) translate(-540 -560)">'
        o += txt(540, 560, "Dein Level heute?", 116, NV, 400, "middle", p, AN) + '</g>'
        o += show(t, SE + .8, 540, 720, "Nur die Zahl.", 74, BL, 800, "middle", ID, .25)
        if t > SE + 1.5:
            q = ease((t - SE - 1.5) / .2)
            o += f'<g transform="translate(540 1000) scale({punch(t, SE + 1.5, .14):.3f}) translate(-540 -1000)">'
            o += txt(540, 940, "4 Wochen, 4 Abende ab Januar:", 46, NV, 700, "middle", q, ID)
            o += f'<rect x="140" y="980" width="800" height="130" rx="18" fill="{NV}" opacity="{q:.2f}"/>'
            o += txt(540, 1068, "Kommentiere FAHRKARTE", 60, WH, 800, "middle", q, ID) + '</g>'
        o += txt(540, 1640, "@gleis.wechsel", 34, MU, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, CR)
    sfx = [(0, mix.boom(.9, .7), 1), (.25, mix.blip(440, .12, .25), 1), (.85, mix.blip(440, .12, .25), 1),
           (1.45, mix.blip(330, .2, .25), 1)]
    for i in range(5):
        st = lvl_t(i)
        sfx += [(st - .35, mix.riser(.35, .12), 1), (st, mix.blip(700 + 140 * i, .06, .25), 1),
                (st + .02, mix.boom(.3, .25), 1)]
    sfx += [(lvl_t(4) + .3, mix.ping(1320, .45, .35), 1),
            (SP - .3, mix.whoosh(.35, .45), 1), (SP, mix.boom(.8, .7), 1), (SP + 1.4, mix.ping(1568, .5, .4), 1),
            (SE - .3, mix.whoosh(.35, .4), 1), (SE, mix.boom(.7, .6), 1), (SE + .8, mix.blip(880, .05, .2), 1),
            (SE + 1.5, mix.ping(1760, .3, .3), 1), (DUR - .9, mix.boom(.8, .5), 1)]
    mix.finish_both(NAME, DUR, "pop", .3, sfx, out)
