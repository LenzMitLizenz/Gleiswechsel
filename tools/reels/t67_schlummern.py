"""t67 Schlummern: dritte Hook-Variante des Bestposts (Zeitsprung «Tag 1 / Tag 365 / Jahr 3», 4.12.),
nach Lernregeln 7.12. (00:15 Zeitsprung + «nur die Zahl», 04:15 Serienrahmen). Kategorie B Wiedererkennung.
Look: neues Fake-Interface Wecker-App auf dunklem Petrol mit Korall und Creme, vibrierendes Handy,
Schlummer-Zähler 0x / 1x / 4x, Uhrzeit springt 06:30 bis 07:06. Erfundene Oberfläche, keine Marken.
Ohne Stimme; pop-Beat, Wecker-Piepser, Tipp-Klicks, Whoosh beim Phasenwechsel, Ding auf der Pointe, Bass-Hits.
Aufruf: python3 t67_schlummern.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
import numpy as np
NAME = "t67_schlummern"; DUR = 19.0
BGS = ["#0E3B3F", "#0B2C30", "#081D20"]; BG2 = "#06171A"
CO = "#FF6B4A"; CR = "#FFF1DC"; MU = "#7FA7A8"; PH_ = "#12282B"; WH = "#FFFFFF"
AB, AN, ID, MO, MS = "Archivo Black", "Anton", "Inter Display", "Liberation Mono", "Montserrat"
P = [0, 4.0, 8.0]; SP, SE = 12.0, 15.4
PX0, PX1, PY0, PY1 = 250, 830, 600, 1370
# je Phase: Label, Tipps (zeit relativ, knopf "s"/"x"), Untertitel, Untertitelzeit
PHASES = [("TAG 1", [(1.2, "x")], "«Sofort hellwach.»", 1.7),
          ("TAG 365", [(1.0, "s"), (2.1, "x")], "«Noch neun Minuten.»", 2.4),
          ("JAHR 3", [(.7, "s"), (1.2, "s"), (1.7, "s"), (2.2, "s")], "«Ich steh ja gleich auf.»", 2.5)]


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def phase(t):
    for k in (2, 1, 0):
        if t >= P[k]: return k
    return 0


def state(t, k):
    """Anzahl Schlummern, Uhrzeit, klingelt?, letzter Tipp (zeit, knopf)."""
    b = P[k]; n = 0; last = None; stopped = False
    for dt, kn in PHASES[k][1]:
        if t >= b + dt:
            last = (b + dt, kn)
            if kn == "s": n += 1
            else: stopped = True
    mins = 30 + 9 * n; hh = 6 + mins // 60; mm = mins % 60
    # klingelt: ab b+.3, nach Schlummern-Tipp 0.25 s Pause, dann wieder (ausser gestoppt)
    ring = t >= b + .3 and not stopped and not (last and t - last[0] < .25)
    return n, f"{hh:02d}:{mm:02d}", ring, last


def phone(t, k):
    n, clock, ring, last = state(t, k)
    jx = (6 * np.sin(t * 90)) if ring else 0
    o = f'<g transform="translate({jx:.1f} 0)">'
    o += f'<rect x="{PX0+12}" y="{PY0+18}" width="{PX1-PX0}" height="{PY1-PY0}" rx="70" fill="#000" opacity=".35"/>'
    o += f'<rect x="{PX0}" y="{PY0}" width="{PX1-PX0}" height="{PY1-PY0}" rx="70" fill="{PH_}" stroke="{MU}" stroke-width="4"/>'
    o += f'<rect x="{540-70}" y="{PY0+26}" width="140" height="30" rx="15" fill="#000"/>'
    o += txt(540, PY0 + 140, "Montag · Wecker", 38, MU, 600, "middle", 1, ID)
    late = k == 2 and n >= 2
    o += txt(540, PY0 + 330, clock, 190, CO if late else CR, 300, "middle", 1, MS)
    # Vibrationsbögen
    if ring:
        a = .5 + .5 * np.sin(t * 25)
        for s in (1, -1):
            cx = 540 + s * 330
            for r in (40, 75):
                o += (f'<path d="M{cx - s*0} {PY0+230-r} A{r} {r} 0 0 {1 if s>0 else 0} {cx} {PY0+230+r}" stroke="{CO}" '
                      f'stroke-width="6" fill="none" opacity="{a:.2f}" stroke-linecap="round"/>')
    # Zähler
    sc = punch(t, last[0], .3) if (last and last[1] == "s") else 1
    o += f'<g transform="translate(540 {PY0+450}) scale({sc:.3f}) translate(-540 {-(PY0+450)})">'
    o += f'<rect x="{540-190}" y="{PY0+395}" width="380" height="84" rx="42" fill="{BG2}"/>'
    o += txt(540, PY0 + 451, f"Schlummern: {n}x", 40, CO if n else CR, 700, "middle", 1, MO) + '</g>'
    # Knöpfe
    ys = PY0 + 580; yx = PY0 + 700
    o += f'<rect x="{PX0+60}" y="{ys-50}" width="{PX1-PX0-120}" height="100" rx="50" fill="{CO}"/>'
    o += txt(540, ys + 17, "Schlummern", 46, PH_, 800, "middle", 1, ID)
    o += f'<rect x="{PX0+60}" y="{yx-50}" width="{PX1-PX0-120}" height="100" rx="50" fill="none" stroke="{CR}" stroke-width="4"/>'
    o += txt(540, yx + 17, "Stopp", 46, CR, 800, "middle", 1, ID)
    # Tipp-Welle
    if last and t - last[0] < .4:
        p = (t - last[0]) / .4; y = ys if last[1] == "s" else yx
        o += f'<circle cx="540" cy="{y}" r="{30 + 110*p:.0f}" fill="{WH}" opacity="{.45*(1-p):.2f}"/>'
    o += '</g>'
    return o


def draw(t):
    o = ""
    if t < SP:
        k = phase(t); b = P[k]
        o += f'<rect width="1080" height="1920" fill="{BGS[k]}"/>'
        o += txt(540, 285, "SERIE · TAG 1 BIS JAHR 3", 30, MU, 700, "middle", 1, MO)
        o += txt(540, 400, "Montag, 06:30.", 96, CR, 400, "middle", 1, AB)
        o += txt(540, 510, "Wie oft schlummern?", 74, CO, 400, "middle", 1, AB)
        o += phone(t, k)
        # Phasen-Stempel
        sc = punch(t, b + (0 if k == 0 else .05), .25)
        o += f'<g transform="translate(800 640) scale({sc:.3f}) rotate(7) translate(-800 -640)">'
        o += f'<rect x="650" y="585" width="300" height="110" rx="10" fill="{CO}"/>'
        o += txt(800, 670, PHASES[k][0], 80, WH, 400, "middle", 1, AN) + '</g>'
        o += show(t, b + PHASES[k][3], 540, 1470, PHASES[k][2], 58, WH, 800, "middle", ID, .25)
        o += txt(540, 1560, "@gleis.wechsel", 36, MU, 700, "middle", 1, ID)
        if k > 0 and t < b + .15:   # Blitz beim Phasenwechsel
            o += f'<rect width="1080" height="1920" fill="{CR}" opacity="{1 - (t-b)/.15:.2f}"/>'
    elif t < SE:
        o += f'<rect width="1080" height="1920" fill="{BG2}"/>'
        sc = punch(t, SP, .12); p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 760) scale({sc:.3f}) translate(-540 -760)">'
        o += txt(540, 720, "Der Wecker ist", 88, CR, 400, "middle", p, AB)
        o += txt(540, 845, "nicht das Problem.", 88, CR, 400, "middle", p, AB) + '</g>'
        p2 = ease((t - SP - 1.4) / .25); sc2 = punch(t, SP + 1.4, .16)
        o += f'<g transform="translate(540 1100) scale({sc2:.3f}) translate(-540 -1100)">'
        o += txt(540, 1100, "Wofür er klingelt,", 84, CO, 400, "middle", p2, AB)
        o += txt(540, 1215, "schon.", 84, CO, 400, "middle", p2, AB) + '</g>'
        o += txt(540, 1560, "@gleis.wechsel", 36, MU, 700, "middle", 1, ID)
    else:
        o += f'<rect width="1080" height="1920" fill="{CO}"/>'
        sc = punch(t, SE, .12); p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 620) scale({sc:.3f}) translate(-540 -620)">'
        o += txt(540, 640, "Und bei dir?", 120, BG2, 400, "middle", p, AB) + '</g>'
        o += show(t, SE + .9, 540, 820, "Wie oft am Montag?", 72, BG2, 800, "middle", ID, .25)
        o += show(t, SE + .9, 540, 910, "Nur die Zahl.", 72, CR, 800, "middle", ID, .25)
        if t > SE + 1.9:
            q = ease((t - SE - 1.9) / .2)
            o += f'<g transform="translate(540 1150) scale({punch(t, SE + 1.9, .14):.3f}) translate(-540 -1150)">'
            o += f'<rect x="120" y="1070" width="840" height="140" rx="16" fill="{BG2}" opacity="{q:.2f}"/>'
            o += txt(540, 1165, "Kommentiere FAHRKARTE", 62, CR, 800, "middle", q, ID) + '</g>'
        o += txt(540, 1560, "@gleis.wechsel", 36, BG2, 700, "middle", 1, ID)
    return o


def beep(d=.32, vol=.22):
    a = mix.square(1760, 1760, .07, vol); g = np.zeros(int(mix.SR * .05))
    return np.concatenate([a, g, a, np.zeros(max(0, int(mix.SR * d) - 2 * len(a) - len(g)))])


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BGS[0])
    sfx = [(0, mix.boom(.8, .6), 1)]
    for k in range(3):
        b = P[k]
        if k: sfx += [(b - .15, mix.whoosh(.35, .45, True), 1), (b + .05, mix.boom(.35, .3), 1)]
        # Wecker-Piepser während es klingelt
        tt = b + .3
        while tt < b + 3.6:
            n, _, ring, _ = state(tt + .01, k)
            if ring: sfx.append((tt, beep(), .8))
            tt += .4
        for dt, kn in PHASES[k][1]:
            sfx.append((b + dt, mix.blip(1320 if kn == "s" else 660, .05, .3), 1))
        sfx.append((b + PHASES[k][3], mix.blip(990, .05, .2), 1))
    sfx += [(SP - .6, mix.riser(.55, .15), 1), (SP, mix.boom(.7, .55), 1), (SP + 1.4, mix.ping(1320, .5, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + .9, mix.blip(880, .05, .2), 1), (SE + 1.9, mix.ping(1760, .3, .3), 1),
            (DUR - .9, mix.boom(.8, .5), 1)]
    mix.finish_both(NAME, DUR, "pop", .3, sfx, out)
