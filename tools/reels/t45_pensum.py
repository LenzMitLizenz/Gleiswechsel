"""t45 Mehr Arbeit ist keine Beförderung: Steile These (D), Look V5 Datensatz (Weiss / Limette / Tannengrün / Schwarz).
Ein Dashboard mit klar markierten Beispielwerten (erfunden, keine Statistik): Aufgaben zählen Jahr für Jahr hoch,
der Titel bleibt «unverändert», freie Abende zählen runter. These als Meinung, Schluss mit Frage an die Community.
Zahlen-Punches auf den Kicks von beats.py trap (140 BPM, Kick auf Schritt 0 und 10 jedes Takts).
Aufruf: python3 t45_pensum.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t45_pensum"; DUR = 15.0
BG = "#F6F6F0"; LI = "#B8F03C"; TG = "#0E5B3A"; K = "#111111"; GY = "#8A8A84"; GL = "#E4E4DC"; RD = "#FF4D2E"
MONO = "Liberation Mono"; B = 60 / 140; BAR = 4 * B
KICKS = sorted([bar * BAR + o for bar in range(12) for o in (0, 10 * B / 4) if .3 <= bar * BAR + o < DUR])
YEARS = [(1.7, "2024", 8), (3.4, "2025", 14), (5.1, "2026", 23)]
TITEL = 6.9; ABEND = 8.6; THESE = 10.4; FRAGE = 12.4


def punch(t, st, amt=.18, d=.18):
    return 1 + amt * max(0, 1 - (t - st) / d) if t >= st else 1


def kick_punch(t):
    k = [x for x in KICKS if x <= t]
    return punch(t, k[-1], .05, .15) if k else 1


def counter(t, st, a, b, d=.6):
    if t < st: return a
    return round(a + (b - a) * ease((t - st) / d))


def card(y, h, title, op=1):
    o = f'<g opacity="{op:.2f}"><rect x="70" y="{y}" width="940" height="{h}" rx="28" fill="#FFFFFF" stroke="{GL}" stroke-width="4"/>'
    o += txt(110, y + 62, title, 34, GY, 700, "start", 1, MONO) + '</g>'
    return o


def draw(t):
    o = ""
    # Kopfzeile: These (Hook ab Frame 1)
    o += f'<rect x="0" y="0" width="1080" height="250" fill="{BG}"/>'
    o += txt(70, 360, "MEHR ARBEIT IST", 112, K, 400, "start", 1, "Anton")
    o += f'<rect x="62" y="390" width="{min(956, 956 * (0.35 + t / .8))}" height="118" fill="{LI}"/>'
    o += txt(70, 490, "KEINE BEFÖRDERUNG.", 112, K, 400, "start", 1, "Anton")
    o += txt(70, 560, "BEISPIELWERTE, ERFUNDEN · 3 JAHRE GLEICHE STELLE", 28, GY, 700, "start", 1, MONO)
    if t < THESE:
        # Karte 1: Aufgaben-Balken
        o += card(610, 420, "DEINE AUFGABEN")
        n = 0
        for i, (st, yr, v) in enumerate(YEARS):
            x = 130 + i * 290
            h = 0 if t < st else 250 * v / 23 * ease((t - st) / .5)
            o += f'<rect x="{x}" y="{960 - h:.0f}" width="200" height="{h:.0f}" rx="10" fill="{TG if i < 2 else LI}" stroke="{K if i == 2 else TG}" stroke-width="{4 if i == 2 else 0}"/>'
            o += txt(x + 100, 1005, yr, 32, GY, 700, "middle", 1, MONO)
            if t >= st:
                n = counter(t, st, n, v, .5)
                k = punch(t, st)
                cy = 960 - h - 20
                o += f'<g transform="translate({x + 100} {cy:.0f}) scale({k:.3f}) translate({-x - 100} {-cy:.0f})">'
                o += txt(x + 100, cy, str(counter(t, st, 0, v, .5)), 64, K, 400, "middle", 1, "Archivo Black") + '</g>'
        # Karte 2: Titel
        o += card(1060, 180, "DEIN TITEL", 1 if t >= TITEL else .25)
        if t >= TITEL:
            k = punch(t, TITEL, .3, .2)
            o += f'<g transform="translate(540 1185) scale({k:.3f}) translate(-540 -1185)">'
            o += f'<line x1="110" y1="1170" x2="620" y2="1170" stroke="{K}" stroke-width="6" stroke-dasharray="18 12"/>'
            o += f'<rect x="650" y="1120" width="320" height="82" rx="12" fill="none" stroke="{RD}" stroke-width="6" transform="rotate(-4 810 1161)"/>'
            o += txt(810, 1178, "UNVERÄNDERT", 40, RD, 700, "middle", 1, MONO) + '</g>'
        # Karte 3: freie Abende
        o += card(1270, 200, "FREIE ABENDE PRO WOCHE", 1 if t >= ABEND else .25)
        if t >= ABEND:
            v = counter(t, ABEND + .2, 5, 2, .9)
            o += txt(110, 1435, f"5 → {v}", 80, TG, 400, "start", 1, "Archivo Black")
            for i in range(5):
                on = i < v
                o += f'<rect x="{520 + i * 92}" y="1372" width="70" height="70" rx="14" fill="{LI if on else GL}" stroke="{TG if on else GY}" stroke-width="4"/>'
    elif t < FRAGE:
        p = ease((t - THESE) / .25)
        o += f'<rect x="0" y="600" width="1080" height="{900 * p:.0f}" fill="{TG}"/>'
        o += show(t, THESE + .15, 540, 860, "Kein Aufstieg.", 104, LI, 400, "middle", "Anton", .2)
        o += show(t, THESE + .5, 540, 1010, "Nur mehr", 104, "#FFFFFF", 400, "middle", "Anton", .2)
        o += show(t, THESE + .5, 540, 1130, "vom Gleichen.", 104, "#FFFFFF", 400, "middle", "Anton", .2)
        o += show(t, THESE + .9, 540, 1290, "Meine Meinung. Deine?", 44, LI, 700, "middle", MONO, .2)
    else:
        p = ease((t - FRAGE) / .25)
        o += f'<rect x="0" y="600" width="1080" height="900" fill="{LI}" opacity="{p:.2f}"/>'
        o += show(t, FRAGE, 540, 820, "Was ist bei dir", 96, K, 400, "middle", "Anton", .2)
        o += show(t, FRAGE, 540, 935, "seit dem Start", 96, K, 400, "middle", "Anton", .2)
        o += show(t, FRAGE, 540, 1050, "dazugekommen?", 96, TG, 400, "middle", "Anton", .2)
        o += show(t, FRAGE + .4, 540, 1210, "Aufgaben oder Titel? Schreib's unten.", 40, K, 700, "middle", MONO, .2)
        o += show(t, FRAGE + .4, 540, 1290, "Neues Gleis ab 1.1.: FAHRKARTE", 40, TG, 700, "middle", MONO, .2)
    # dezenter Kick-Puls auf der Statuszeile
    k = kick_punch(t)
    o += f'<circle cx="1000" cy="300" r="{14 * k:.1f}" fill="{RD}"/>'
    o += txt(975, 312, "LIVE", 32, K, 700, "end", 1, MONO)
    o += txt(540, 1530, "@gleis.wechsel", 38, K, 700, "middle", 1, "Inter")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BG)
    sfx = [(0, mix.blip(1320, .08, .25), 1)]
    for st, _, v in YEARS:
        sfx += [(st, mix.square(300, 1200, .4, .2), 1), (st + .5, mix.ping(1568, .25, .25), 1)]
    sfx += [(TITEL, mix.buzz(.35, .3), 1), (ABEND, mix.square(900, 300, .7, .18), 1),
            (THESE - .5, mix.riser(.5, .3), 1), (THESE, mix.boom(.9, .7), 1), (FRAGE, mix.whoosh(.4, .35), 1)]
    mix.finish(NAME, DUR, "trap", .3, sfx, out)
