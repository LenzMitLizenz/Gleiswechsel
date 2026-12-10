"""S0-08 Der 3-Wort-Test (Reel, 12 s, ohne Stimme). Säule «Schritt 0: Entscheiden».
Übung: Beschreib deinen Job in 3 Wörtern, ohne nachzudenken. Dann zählen: Wie viele Wörter
handeln von der Arbeit selbst? 0 heisst: Dich hält die Sicherheit, nicht der Job.
Das darf sein, aber bewusst. Unterscheidung Bequemlichkeit / Aufgabe ohne Schuld.
Look: Tiefes Petrolblau mit Kreide-Weiss und Bernstein, drei Wortkacheln wie Scrabble-Steine.
Ton: phonk-Beat aus tools/beats.py plus Effekte, zusätzlich Version nur mit Effekten (_sfx).
Aufruf: python3 s0_08_dreiwort.py [zielordner]"""
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "reels"))
from scene import *
import mix

NAME = "s0_08_dreiwort"; DUR = 12.0
BG = "#0E3B43"; CR = "#F3EFE6"; AM = "#FFB547"; INK = "#082226"; RD = "#FF6B5B"
AN, ID = "Anton", "Inter Display"
H1 = 1.8    # Ende Hook
W0 = 1.9    # Beispielwörter
X0 = 5.4    # Übung zählen
END = 9.3   # Schluss


def punch(t, st, a=.12, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def scaled(t, st, cx, cy, inner, a=.12):
    return f'<g transform="translate({cx} {cy}) scale({punch(t, st, a):.3f}) translate({-cx} {-cy})">{inner}</g>'


def tile(t, st, x, y, w, word, fill=CR, fs=56, fc=INK):
    """Wortkachel, fällt von oben ein. Leer (word=None) = gestrichelter Platzhalter."""
    if word is None:
        return f'<rect x="{x}" y="{y}" width="{w}" height="150" rx="20" fill="none" stroke="{CR}" stroke-width="6" stroke-dasharray="22 16" opacity=".7"/>'
    if t < st: return ""
    p = ease((t - st) / .18)
    dy = -120 * (1 - p)
    o = f'<g opacity="{p:.2f}" transform="translate(0 {dy:.0f})">'
    o += f'<rect x="{x+8}" y="{y+12}" width="{w}" height="150" rx="20" fill="{INK}"/>'
    o += f'<rect x="{x}" y="{y}" width="{w}" height="150" rx="20" fill="{fill}"/>'
    o += txt(x + w / 2, y + 100, word, fs, fc, 900, "middle", 1, ID)
    return scaled(t, st, x + w / 2, y + 75, o + '</g>', .1)


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{BG}"/>'
    if t < H1:
        o += scaled(t, 0, 540, 520, txt(540, 470, "BESCHREIB", 130, CR, 400, "middle", 1, AN)
                    + txt(540, 610, "DEINEN JOB", 130, CR, 400, "middle", 1, AN), .15)
        o += scaled(t, .45, 540, 800, txt(540, 840, "IN 3 WÖRTERN.", 130, AM, 400, "middle", 1 if t >= .45 else 0, AN), .2)
        if t >= .9:
            for i, x in enumerate((90, 400, 710)):
                if t >= .9 + i * .15: o += tile(t, 9, x, 1040, 280, None)
        o += show(t, 1.2, 540, 1330, "Ohne nachzudenken.", 60, CR, 800, "middle", ID, .2)
    elif t < X0:
        o += txt(540, 330, "Viele sagen so etwas:", 70, CR, 900, "middle", 1, ID)
        o += tile(t, W0 + .15, 90, 480, 280, "Sicher.")
        o += tile(t, W0 + .55, 400, 480, 280, "Bezahlt.")
        o += tile(t, W0 + .95, 710, 480, 280, "Nah.")
        if t >= W0 + 1.6:
            q = ease((t - W0 - 1.6) / .2)
            o += scaled(t, W0 + 1.6, 540, 820, txt(540, 850, "ALLES GRÜNDE", 104, AM, 400, "middle", q, AN)
                        + txt(540, 970, "ZU BLEIBEN.", 104, AM, 400, "middle", q, AN), .15)
        if t >= W0 + 2.5:
            q = ease((t - W0 - 2.5) / .2)
            o += txt(540, 1150, "Keins sagt, was du", 62, CR, 800, "middle", q, ID)
            o += txt(540, 1230, "an der Arbeit gern machst.", 62, CR, 800, "middle", q, ID)
    elif t < END:
        o += txt(540, 300, "Heute Abend zählen:", 76, CR, 900, "middle", 1, ID)
        o += show(t, X0 + .15, 540, 420, "Wie viele deiner 3 Wörter", 58, CR, 700, "middle", ID, .2)
        o += show(t, X0 + .15, 540, 495, "handeln von der Arbeit selbst?", 58, CR, 700, "middle", ID, .2)
        if t >= X0 + .8:
            o += scaled(t, X0 + .8, 540, 720, txt(540, 820, "0", 300, RD, 400, "middle", 1, AN), .25)
        if t >= X0 + 1.4:
            q = ease((t - X0 - 1.4) / .2)
            o += txt(540, 1010, "Dann hält dich die Sicherheit,", 58, CR, 800, "middle", q, ID)
            o += txt(540, 1085, "nicht der Job.", 58, CR, 800, "middle", q, ID)
        if t >= X0 + 2.4:
            q = ease((t - X0 - 2.4) / .18)
            o += scaled(t, X0 + 2.4, 540, 1290, f'<rect x="70" y="1190" width="940" height="200" rx="18" fill="{AM}" opacity="{q:.2f}" transform="rotate(-1.5 540 1290)"/>'
                        + txt(540, 1270, "Das darf sein.", 56, INK, 900, "middle", q, ID)
                        + txt(540, 1350, "Aber entscheide es bewusst.", 56, INK, 900, "middle", q, ID), .2)
    else:
        p = ease((t - END) / .2)
        o += scaled(t, END, 540, 560, txt(540, 500, "Schick das jemandem,", 66, CR, 900, "middle", p, ID)
                    + txt(540, 590, "dessen 3 Wörter", 66, CR, 900, "middle", p, ID)
                    + txt(540, 680, "du schon kennst.", 66, AM, 900, "middle", p, ID), .1)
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
    sfx = [(0, mix.boom(.6, .55), 1), (.45, mix.boom(.8, .6), 1)]
    for i in range(3): sfx += [(.9 + i * .15, mix.blip(700 + i * 150, .04, .15), 1)]
    sfx += [(1.2, mix.noise(.3, .1, 8), 1), (H1 - .2, mix.whoosh(.25, .35), 1)]
    for i in range(3): sfx += [(W0 + .15 + i * .4, mix.noise(.12, .35, 25), 1), (W0 + .15 + i * .4, mix.boom(.25, .3), 1)]
    sfx += [(W0 + 1.6, mix.boom(.5, .5), 1), (W0 + 2.5, mix.ping(1320, .25, .25), 1),
            (X0 - .2, mix.whoosh(.25, .35), 1), (X0 + .8, mix.buzz(.35, .3), 1),
            (X0 + 1.4, mix.ping(990, .2, .2), 1), (X0 + 2.4, mix.boom(.4, .45), 1),
            (END - .45, mix.riser(.4, .15), 1), (END, mix.boom(.7, .55), 1), (END + 1.0, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "phonk", H1, sfx, out)
