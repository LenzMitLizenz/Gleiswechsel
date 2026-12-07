"""t71 Gute Arbeit, Antwort A oder B: Hook-Variante des drittbesten Posts («Gute Arbeit, Belohnung: mehr Arbeit»),
diesmal als A/B-Rätsel (F4) im Videocall statt als Stapel (t64). Antwort A «Klar, mach ich.» im Zeitsprung
Woche 1 bis 3 (Serienrahmen nach Lernregeln 7.12.), dann Antwort B «Gern. Was soll dafür liegen bleiben?».
Keine Behauptung, welche Antwort mehr bringt: Schluss als Frage «Nur A oder B». Kategorie D steile These, fair.
Look: neues Fake-Interface Videocall, Schiefer/Signalorange/Mint, Figuren als neutrale Silhouetten.
Ohne Stimme; house-Beat, Call-Ton, Nachrichten-Pops, Whoosh pro Woche, Ding auf Pointe, Bass-Hits.
Aufruf: python3 t71_videocall_ab.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t71_videocall_ab"; DUR = 18.8
BG = "#1B1F2A"; TL = "#2A3040"; OR = "#FF6B2C"; MT = "#3DDC84"; WH = "#FFFFFF"; MU = "#8C93A6"; DK = "#141821"
AN, ID, MO = "Anton", "Inter Display", "Liberation Mono"
W0, WS = 3.0, 2.0
CNT = [3, 5, 8]
B0, SP, SE = 9.0, 13.0, 15.8


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def person(cx, cy, col):
    return (f'<circle cx="{cx}" cy="{cy-40}" r="58" fill="{col}"/>'
            f'<path d="M{cx-110} {cy+120} Q{cx-110} {cy+30} {cx} {cy+30} Q{cx+110} {cy+30} {cx+110} {cy+120} Z" fill="{col}"/>')


def bubble(x, y, w, lines, fill, col, t, st, right=False):
    if t < st: return ""
    p = ease((t - st) / .2); sc = punch(t, st, .12, .2)
    h = 40 + 60 * len(lines); ax = x + w if right else x
    o = f'<g opacity="{p:.2f}" transform="translate({ax} {y}) scale({sc:.3f}) translate({-ax} {-y})">'
    o += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="30" fill="{fill}"/>'
    for i, s in enumerate(lines):
        o += txt(x + 34, y + 72 + 60 * i, s, 46, col, 800, "start", 1, ID)
    return o + '</g>'


def week(t):
    if t < W0: return -1
    return min(2, int((t - W0) // WS))


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{BG}"/>'
    if t < SP:
        k = week(t); isB = t >= B0
        o += txt(540, 290, "ANTWORT B" if isB else "SERIE · WOCHE 1 BIS 3", 30, MT if isB else MU, 700, "middle", 1, MO)
        sc = punch(t, 0, .12)
        o += f'<g transform="translate(540 420) scale({sc:.3f}) translate(-540 -420)">'
        o += txt(540, 400, "Gute Arbeit.", 100, WH, 400, "middle", 1, AN) + '</g>'
        sc2 = punch(t, B0, .15)
        o += f'<g transform="translate(540 510) scale({sc2:.3f}) translate(-540 -510)">'
        o += txt(540, 510, "Oder Antwort B:" if isB else "Deine Belohnung:", 100, MT if isB else OR, 400, "middle",
                 1 if isB else ease((t - .5) / .25), AN) + '</g>'
        # Call-Fenster
        o += f'<rect x="60" y="580" width="960" height="790" rx="30" fill="{DK}"/>'
        o += f'<circle cx="110" cy="628" r="12" fill="#FF4D4D"/>'
        o += txt(140, 640, "Wöchentliches Update", 34, WH, 700, "start", 1, ID)
        mm = int(t * 3) + 14
        o += txt(990, 640, f"00:{mm:02d}", 34, MU, 700, "end", 1, MO)
        for i, (lab, col) in enumerate([("Teamleitung", "#5A6378"), ("Du", "#7C6BD6")]):
            x = 90 + i * 460
            o += f'<rect x="{x}" y="680" width="440" height="300" rx="22" fill="{TL}"/>'
            o += person(x + 220, 830, col)
            o += f'<rect x="{x+16}" y="928" width="{len(lab)*19+36}" height="38" rx="10" fill="{DK}" opacity=".8"/>'
            o += txt(x + 34, 956, lab, 28, WH, 700, "start", 1, ID)
        if t >= W0 and not isB:  # sprechender Rahmen bei «Du»
            o += f'<rect x="550" y="680" width="440" height="300" rx="22" fill="none" stroke="{OR}" stroke-width="6"/>'
        elif t < W0 and t > 1.0:
            o += f'<rect x="90" y="680" width="440" height="300" rx="22" fill="none" stroke="{MT}" stroke-width="6"/>'
        o += bubble(90, 1005, 680, ["Super gemacht!", "Kannst du das auch noch?"], "#3A4152", WH, t, 1.0)
        if isB:
            o += bubble(290, 1190, 700, ["Gern. Was soll dafür", "liegen bleiben?"], MT, DK, t, B0 + .4, True)
        elif k >= 0:
            o += bubble(560, 1190, 430, ["Klar, mach ich."], OR, WH, t, W0 + k * WS + .3, True)
        # unter dem Fenster
        if k >= 0 and not isB:
            b = W0 + k * WS; sc = punch(t, b, .3)
            o += f'<g transform="translate(250 1475) scale({sc:.3f}) translate(-250 -1475)">'
            o += f'<rect x="90" y="1430" width="320" height="90" rx="45" fill="{WH}"/>'
            o += txt(250, 1494, f"WOCHE {k+1}", 52, DK, 400, "middle", 1, AN) + '</g>'
            n = CNT[k]
            o += txt(450, 1462, "Deine Projekte:", 34, MU, 700, "start", 1, ID)
            for j in range(n):
                st = b + .3 + j * .06
                if t >= st:
                    o += f'<rect x="{450 + j*66}" y="1480" width="54" height="40" rx="8" fill="{OR}" opacity="{ease((t-st)/.15):.2f}"/>'
            if t < b + .12 and k > 0:
                o += f'<rect width="1080" height="1920" fill="{OR}" opacity="{.5*(1-(t-b)/.12):.2f}"/>'
        elif isB:
            o += show(t, B0 + 1.6, 540, 1490, "Gleiche Frage. Andere Antwort.", 52, MT, 800, "middle", ID, .25)
        elif t < W0:
            o += show(t, 1.4, 540, 1490, "Was antwortest du?", 52, WH, 800, "middle", ID, .25)
        o += txt(540, 1640, "@gleis.wechsel", 34, MU, 700, "middle", 1, ID)
    elif t < SE:
        o += f'<rect width="1080" height="1920" fill="{OR}"/>'
        sc = punch(t, SP, .12); p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 760) scale({sc:.3f}) translate(-540 -760)">'
        o += txt(540, 720, "Gute Arbeit", 140, WH, 400, "middle", p, AN)
        o += txt(540, 870, "verdient", 140, WH, 400, "middle", p, AN) + '</g>'
        p2 = ease((t - SP - 1.3) / .25); sc2 = punch(t, SP + 1.3, .16)
        o += f'<g transform="translate(540 1110) scale({sc2:.3f}) translate(-540 -1110)">'
        o += f'<rect x="110" y="1020" width="860" height="170" rx="22" fill="{DK}" opacity="{p2:.2f}"/>'
        o += txt(540, 1150, "eine Frage zurück.", 108, WH, 400, "middle", p2, AN) + '</g>'
        o += txt(540, 1640, "@gleis.wechsel", 34, DK, 700, "middle", 1, ID)
    else:
        sc = punch(t, SE, .12); p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 560) scale({sc:.3f}) translate(-540 -560)">'
        o += txt(540, 520, "Was sagst du", 116, WH, 400, "middle", p, AN)
        o += txt(540, 650, "meistens?", 116, WH, 400, "middle", p, AN) + '</g>'
        if t > SE + .8:
            q = ease((t - SE - .8) / .2); s3 = punch(t, SE + .8, .2)
            o += f'<g transform="translate(540 810) scale({s3:.3f}) translate(-540 -810)">'
            o += f'<rect x="250" y="745" width="270" height="120" rx="20" fill="{OR}" opacity="{q:.2f}"/>'
            o += f'<rect x="560" y="745" width="270" height="120" rx="20" fill="{MT}" opacity="{q:.2f}"/>'
            o += txt(385, 835, "A", 90, WH, 400, "middle", q, AN) + txt(695, 835, "B", 90, DK, 400, "middle", q, AN) + '</g>'
            o += txt(540, 950, "Nur A oder B.", 60, MU, 800, "middle", q, ID)
        if t > SE + 1.6:
            q = ease((t - SE - 1.6) / .2)
            o += f'<g transform="translate(540 1150) scale({punch(t, SE + 1.6, .14):.3f}) translate(-540 -1150)">'
            o += txt(540, 1090, "Neues Gleis ab 1.1.:", 46, WH, 700, "middle", q, ID)
            o += f'<rect x="140" y="1125" width="800" height="130" rx="18" fill="{WH}" opacity="{q:.2f}"/>'
            o += txt(540, 1213, "Kommentiere FAHRKARTE", 60, DK, 800, "middle", q, ID) + '</g>'
        o += txt(540, 1640, "@gleis.wechsel", 34, MU, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BG)
    sfx = [(0, mix.boom(.9, .7), 1), (.1, mix.arp([523, 659, 784], .09, .15), 1), (.5, mix.blip(990, .05, .2), 1),
           (1.0, mix.ping(1046, .3, .3), 1), (1.4, mix.blip(880, .05, .15), 1)]
    for k in range(3):
        b = W0 + k * WS
        sfx += [(b - .25, mix.whoosh(.35, .4), 1), (b, mix.boom(.4, .35), 1), (b + .3, mix.ping(1318, .25, .3), 1)]
        for j in range(CNT[k]): sfx.append((b + .3 + j * .06, mix.blip(1400 + 60 * j, .025, .12), 1))
    sfx += [(B0 - .3, mix.whoosh(.4, .45), 1), (B0, mix.boom(.6, .5), 1), (B0 + .4, mix.ping(1568, .3, .3), 1),
            (B0 + 1.6, mix.blip(990, .05, .2), 1),
            (SP - .5, mix.riser(.45, .15), 1), (SP, mix.boom(.8, .7), 1), (SP + 1.3, mix.ping(1760, .5, .4), 1),
            (SE, mix.boom(.7, .6), 1), (SE + .8, mix.blip(880, .06, .25), 1), (SE + 1.6, mix.ping(1760, .3, .3), 1),
            (DUR - .9, mix.boom(.8, .5), 1)]
    mix.finish_both(NAME, DUR, "house", .3, sfx, out)
