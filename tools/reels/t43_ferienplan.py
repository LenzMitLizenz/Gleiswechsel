"""t43 Ferienplan: Gefühl vs. Realität (C), Look V3 Split-Screen (Türkis oben / Zitronengelb unten / Schwarz).
Slideshow im Takt von beats.py house (124 BPM): pro Folie 6 Schläge, Plan zuerst, Realität auf Schlag 3,
in der Mitte zählt ein Ferientage-Countdown. Auflösung ohne Beschämung: Ferien sind zum Ausruhen,
der Plan startet am 1.1. mit der Challenge «4 Wochen, 4 Abende». 3.1.2027 ist ein Sonntag (geprüft).
Aufruf: python3 t43_ferienplan.py [zielordner]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t43_ferienplan"; DUR = 15.5
TQ = "#00C2A8"; YE = "#FFE135"; K = "#111111"; WH = "#FFFFFF"; R = "#E5243B"
B = 60 / 124; SL = 6 * B  # 2.90 s pro Folie
SLIDES = [("TAG 1", "Lebenslauf", "aktualisieren.", "Raclette.", "Zweimal."),
          ("TAG 4", "Fünf Bewerbungen", "schreiben.", "Eine Serie.", "Alle Staffeln."),
          ("TAG 8", "Klären, was ich", "wirklich will.", "«Im Januar", "dann.»"),
          ("TAG 13", "Neues Jahr,", "neuer Job.", "Sonntag, 3.1.:", "Panik.")]
END = 4 * SL  # 11.6 s


def draw(t):
    if t >= END:
        o = f'<rect width="1080" height="1920" fill="{TQ}"/>'
        p = ease((t - END) / .25)
        o += f'<rect y="{960 + 960 * p:.0f}" width="1080" height="1920" fill="{YE}"/>'  # Gelb rutscht weg
        o += show(t, END + .15, 540, 640, "Kein Vorwurf:", 84, K, 400, "middle", "Archivo Black", .2)
        o += show(t, END + .15, 540, 740, "Ferien sind zum Ausruhen.", 60, K, 800, "middle", "Inter Display", .2)
        if t >= END + 1.2:
            q = ease((t - END - 1.2) / .2)
            o += f'<rect x="80" y="{860 - 20 * (1 - q):.0f}" width="920" height="300" rx="24" fill="{K}" opacity="{q:.2f}"/>'
            o += txt(540, 960, "Der Plan startet am 1.1.", 58, WH, 800, "middle", q, "Inter Display")
            o += txt(540, 1060, "4 Wochen, 4 Abende.", 72, YE, 400, "middle", q, "Archivo Black")
        o += show(t, END + 2.0, 540, 1290, "Dabei? Kommentiere FAHRKARTE.", 50, K, 800, "middle", "Inter Display", .2)
        o += txt(540, 1520, "@gleis.wechsel", 38, K, 700, "middle")
        return o
    i = int(t / SL); lt = t - i * SL
    day, p1, p2, r1, r2 = SLIDES[i]
    push = 1 - ease(lt / .18) if i > 0 else 0
    o = f'<rect width="1080" height="960" fill="{TQ}"/><rect y="960" width="1080" height="960" fill="{YE}"/>'
    o += f'<g transform="translate({1080 * push:.0f} 0)">'
    # oben: Plan
    o += txt(90, 340, "PLAN", 64, K, 400, "start", 1, "Archivo Black", 4)
    real = lt >= 3 * B
    bx, by = 90, 470
    o += f'<rect x="{bx}" y="{by}" width="80" height="80" rx="10" fill="{WH}" stroke="{K}" stroke-width="7"/>'
    o += txt(200, 535, p1, fit(p1), K, 400, "start", 1, "Archivo Black")
    o += txt(200, 535 + 110, p2, fit(p2), K, 400, "start", 1, "Archivo Black")
    if real:
        q = ease((lt - 3 * B) / .12)
        o += f'<path d="M{bx + 12} {by + 12} L{bx + 12 + 56 * q:.0f} {by + 12 + 56 * q:.0f} M{bx + 68} {by + 12} L{bx + 68 - 56 * q:.0f} {by + 12 + 56 * q:.0f}" stroke="{R}" stroke-width="12" stroke-linecap="round"/>'
    # unten: Realität
    o += txt(90, 1140, "REALITÄT", 64, K, 400, "start", 1, "Archivo Black", 4)
    if real:
        q = ease((lt - 3 * B) / .15); s = 1.25 - .25 * q
        o += f'<g transform="translate(90 1300) scale({s:.3f}) translate(-90 -1300)" opacity="{q:.2f}">'
        o += txt(90, 1300, r1, 104, K, 400, "start", 1, "Anton")
        o += txt(90, 1420, r2, 104, R, 400, "start", 1, "Anton") + '</g>'
    o += '</g>'
    # Mitte: Ferien-Countdown
    o += f'<circle cx="880" cy="960" r="125" fill="{K}"/>'
    o += txt(880, 945, "FERIEN", 34, YE, 800, "middle", 1, "Inter Display", 3)
    o += txt(880, 1008, day, 56, WH, 400, "middle", 1, "Archivo Black")
    if i == 0:  # Hook-Band im ersten Frame
        o += f'<rect x="0" y="880" width="740" height="170" fill="{K}"/>'
        o += txt(50, 952, "WEIHNACHTSFERIEN:", 54, YE, 400, "start", 1, "Archivo Black")
        o += txt(50, 1018, "Plan vs. Realität", 50, WH, 800, "start", 1, "Inter Display")
    o += txt(540, 1520, "@gleis.wechsel", 38, K, 700, "middle")
    return o


def fit(s): return int(min(76, 760 / (len(s) * .62)))


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, TQ)
    sfx = [(0, mix.whoosh(.35, .3), 1)]
    for i in range(4):
        if i: sfx.append((i * SL - .05, mix.whoosh(.25, .3), 1))
        sfx += [(i * SL + 3 * B, mix.blip(330, .12, .3), 1), (i * SL + 3 * B, mix.noise(.15, .4, 20), 1)]
    sfx += [(END, mix.whoosh(.4, .35), 1), (END + 1.2, mix.boom(.8, .6), 1), (END + 2.0, mix.ping(1320), 1)]
    mix.finish(NAME, DUR, "house", .3, sfx, out)
