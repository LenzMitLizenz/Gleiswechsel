"""S0-06 Der 80-Test (Reel, 12 s, ohne Stimme). Säule «Schritt 0: Entscheiden».
Übung: Stell dir vor, du bist 80. Was ärgert dich mehr: «versucht und gescheitert» oder «nie versucht»?
Dann heute Abend zwei Sätze vervollständigen: «Mit 80 bin ich froh, dass ich …» und
«Mit 80 ärgere ich mich, dass ich …». Prüffrage: Steht dein Job im zweiten Satz?
Look: Bordeaux mit Creme, Minze (froh) und Koralle (ärgern), Alterszähler 30 bis 80 als Hook.
Ton: pop-Beat aus tools/beats.py plus Effekte, zusätzlich Version nur mit Effekten (_sfx).
Aufruf: python3 s0_06_achtzig.py [zielordner]"""
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "reels"))
from scene import *
import mix

NAME = "s0_06_achtzig"; DUR = 12.0
BG = "#4A0D1A"; CR = "#F6E9D7"; MI = "#7FE0B5"; CO = "#FF6B5B"; INK = "#1A0509"
AN, ID = "Anton", "Inter Display"
H1 = 1.8          # Ende Hook
C0 = 1.9          # Karten A/B
X0 = 5.3          # Übung: zwei Sätze
END = 9.3         # Schlusskarte


def punch(t, st, a=.12, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def scaled(t, st, cx, cy, inner, a=.12):
    return f'<g transform="translate({cx} {cy}) scale({punch(t, st, a):.3f}) translate({-cx} {-cy})">{inner}</g>'


def card(t, st, y, label, l1, l2, col):
    if t < st: return ""
    p = ease((t - st) / .2)
    o = f'<g opacity="{p:.2f}" transform="translate({-60*(1-p):.0f} 0)">'
    o += f'<rect x="100" y="{y+12}" width="880" height="230" rx="28" fill="{INK}"/>'
    o += f'<rect x="90" y="{y}" width="880" height="230" rx="28" fill="{CR}"/>'
    o += f'<rect x="90" y="{y}" width="150" height="230" rx="28" fill="{col}"/>'
    o += f'<rect x="200" y="{y}" width="40" height="230" fill="{col}"/>'
    o += txt(165, y + 155, label, 110, INK, 400, "middle", 1, AN)
    o += txt(280, y + 100, l1, 54, INK, 800, "start", 1, ID)
    o += txt(280, y + 175, l2, 54, INK, 800, "start", 1, ID)
    return scaled(t, st, 530, y + 115, o + '</g>', .06)


def line_slot(t, st, y, head, col):
    # Satzanfang plus Schreiblinie, die sich von links nach rechts zieht
    if t < st: return ""
    p = ease((t - st) / .25)
    o = txt(110, y, head, 60, CR, 800, "start", p, ID)
    o += txt(110, y + 80, "dass ich …", 60, CR, 800, "start", p, ID)
    o += f'<line x1="430" y1="{y+92}" x2="{430 + 540*ease((t-st-.2)/.4):.0f}" y2="{y+92}" stroke="{col}" stroke-width="8" stroke-linecap="round"/>' if t > st + .2 else ""
    o += f'<rect x="70" y="{y-62}" width="12" height="170" rx="6" fill="{col}" opacity="{p:.2f}"/>'
    return o


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{BG}"/>'
    if t < H1:
        o += txt(540, 520, "STELL DIR VOR,", 96, CR, 400, "middle", 1, AN)
        o += txt(540, 640, "DU BIST", 96, CR, 400, "middle", 1, AN)
        age = 30 + int(round(50 * ease(min(1, t / .85))))
        o += scaled(t, .85, 540, 900, txt(540, 1020, str(age), 380, MI if age == 80 else CR, 400, "middle", 1, AN), .18)
        o += show(t, 1.05, 540, 1220, "Was ärgert dich mehr?", 64, CR, 800, "middle", ID, .2)
    elif t < X0:
        o += txt(540, 330, "Was ärgert dich mehr?", 72, CR, 900, "middle", 1, ID)
        o += card(t, C0 + .15, 470, "A", "Ich habe es versucht.", "Es hat nicht geklappt.", MI)
        o += card(t, C0 + 1.1, 800, "B", "Ich habe es", "nie versucht.", CO)
        if t >= C0 + 2.2:
            q = ease((t - C0 - 2.2) / .2)
            o += scaled(t, C0 + 2.2, 540, 1260, txt(540, 1290, "Die meisten sagen B.", 80, CO, 400, "middle", q, AN), .2)
    elif t < END:
        o += txt(540, 330, "Heute Abend, 2 Sätze:", 76, CR, 900, "middle", 1, ID)
        o += line_slot(t, X0 + .2, 560, "Mit 80 bin ich froh,", MI)
        o += line_slot(t, X0 + 1.0, 850, "Mit 80 ärgere ich mich,", CO)
        if t >= X0 + 2.1:
            q = ease((t - X0 - 2.1) / .18)
            o += scaled(t, X0 + 2.1, 540, 1250, f'<rect x="90" y="1150" width="900" height="200" rx="18" fill="{CR}" opacity="{q:.2f}" transform="rotate(-1.5 540 1250)"/>'
                        + txt(540, 1230, "Steht dein Job", 64, INK, 900, "middle", q, ID)
                        + txt(540, 1310, "im zweiten Satz?", 64, INK, 900, "middle", q, ID), .2)
    else:
        p = ease((t - END) / .2)
        o += scaled(t, END, 540, 560, txt(540, 500, "Schick das jemandem,", 66, CR, 900, "middle", p, ID)
                    + txt(540, 590, "der seit Jahren", 66, CR, 900, "middle", p, ID)
                    + txt(540, 680, "«irgendwann» sagt.", 66, MI, 900, "middle", p, ID), .1)
        o += show(t, END + .5, 540, 840, "Wenn du entschieden hast,", 46, CR, 600, "middle", ID, .2)
        o += show(t, END + .5, 540, 905, "hilft dir Gleiswechsel bei der Bewerbung.", 46, CR, 600, "middle", ID, .2)
        if t > END + 1.0:
            a = ease((t - END - 1.0) / .2)
            o += scaled(t, END + 1.0, 540, 1090, f'<rect x="120" y="1020" width="840" height="140" rx="16" fill="{CR}" opacity="{a:.2f}"/>'
                        + txt(540, 1113, "Kommentiere FAHRKARTE", 62, BG, 800, "middle", a, ID), .14)
    o += txt(540, 1680, "@gleis.wechsel", 36, CR, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BG)
    sfx = [(0, mix.boom(.6, .5), 1)]
    for k in range(10): sfx += [(k * .085, mix.blip(600 + k * 60, .03, .12), 1)]
    sfx += [(.85, mix.boom(.9, .65), 1), (1.05, mix.blip(990, .05, .2), 1), (H1 - .2, mix.whoosh(.25, .35), 1),
            (C0 + .15, mix.ping(1320, .25, .3), 1), (C0 + 1.1, mix.ping(1568, .25, .3), 1),
            (C0 + 2.2, mix.boom(.4, .45), 1), (X0 - .2, mix.whoosh(.25, .35), 1),
            (X0 + .4, mix.noise(.35, .12, 8), 1), (X0 + 1.2, mix.noise(.35, .12, 8), 1),
            (X0 + 2.1, mix.buzz(.3, .22), 1), (END - .45, mix.riser(.4, .15), 1), (END, mix.boom(.7, .55), 1),
            (END + 1.0, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "pop", H1, sfx, out)
