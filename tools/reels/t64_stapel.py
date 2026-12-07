"""t64 Der Stapel: Hook-Test des drittbesten Posts («Gute Arbeit, Belohnung: mehr Arbeit», 138 Reichweite),
nach Lernregel 7.12. als Zeitstrahl derselben Situation gebaut (Jahr 1 / Jahr 2 / Jahr 3) mit Mini-Antwort im Kommentar.
Kategorie B Wiedererkennung. Look: Cartoon-Szene mit Pult, Figur und wachsendem Papierstapel, Lob kommt als roter Stempel.
Farben Creme / Tomatenrot / Tannengrün. Ohne Stimme; trap-Beat, Stempel-Schlag pro Lob, Papier-Plopps pro Blatt,
Whoosh bei Jahreswechsel, Ding auf der Pointe, Bass-Hit Anfang/Ende.
Aufruf: python3 t64_stapel.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
import sfx_offensive as fx
NAME = "t64_stapel"; DUR = 19.4
CR = "#F4EADB"; RD = "#E5402B"; GN = "#123A2C"; INK = "#1B1B1B"; PA = "#FFFFFF"; PL = "#D9CDBB"; SK = "#F2C29B"
AB, AN, ID = "Archivo Black", "Anton", "Inter Display"
P = [0, 3.6, 7.2]; SP, SE = 10.8, 14.4
PH = [("JAHR 1", 3, 7, "SUPER GEMACHT", "«Du bist so zuverlässig.»"),
      ("JAHR 2", 7, 16, "AUF DICH IST VERLASS", "«Kannst du das noch übernehmen?»"),
      ("JAHR 3", 16, 27, "UNERSETZLICH", "«Ohne dich geht es nicht.»")]
DESK = 1250; SH = 21; SX = 690
DROP0 = .75   # Start der fallenden Blätter nach Phasenbeginn
DSTEP = .07


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def phase(t):
    for k in (2, 1, 0):
        if t >= P[k]: return k
    return 0


def sheet_y(t, i, k):
    """Zielhöhe von Blatt i und aktuelle Fallhöhe."""
    yt = DESK - (i + 1) * SH
    a, b = PH[k][1], PH[k][2]
    if i < a: return yt, 1
    st = P[k] + DROP0 + (i - a) * DSTEP
    if t < st: return None, 0
    p = ease((t - st) / .22)
    return yt - (1 - p) * 700, p


def scene(t, k):
    o = ""
    # Figur hinter dem Pult
    fx_, hy = 330, 1060
    o += f'<rect x="{fx_-95}" y="{hy+60}" width="190" height="{DESK-hy-40}" rx="60" fill="{GN}"/>'
    o += f'<circle cx="{fx_}" cy="{hy}" r="78" fill="{SK}"/>'
    o += f'<path d="M{fx_-80} {hy-20} Q {fx_} {hy-120} {fx_+80} {hy-20} Q {fx_} {hy-60} {fx_-80} {hy-20}" fill="{INK}"/>'
    eyes = [(-26, 0), (26, 0)]
    look = 1 if k == 2 else 0
    for dx, dy in eyes:
        o += f'<circle cx="{fx_+dx+6*look}" cy="{hy+5-4*look}" r="8" fill="{INK}"/>'
    if k == 0:
        o += f'<path d="M{fx_-24} {hy+34} Q {fx_} {hy+56} {fx_+24} {hy+34}" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    elif k == 1:
        o += f'<line x1="{fx_-20}" y1="{hy+42}" x2="{fx_+20}" y2="{hy+42}" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    else:
        o += f'<path d="M{fx_-22} {hy+48} Q {fx_} {hy+30} {fx_+22} {hy+48}" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
        dy = 10 * math.sin(t * 5)
        o += f'<path d="M{fx_+92} {hy-30+dy} q 14 26 0 34 q -14 -8 0 -34" fill="#7CC4E8"/>'
    # Stapel
    n_all = PH[k][2]
    for i in range(n_all):
        y, p = sheet_y(t, i, k)
        if y is None: continue
        rot = ((i * 37) % 7 - 3) * .9
        dx = ((i * 53) % 9 - 4) * 4
        o += (f'<g transform="translate({SX+dx} {y+SH/2:.1f}) rotate({rot:.1f})">'
              f'<rect x="-150" y="{-SH/2}" width="300" height="{SH-2}" fill="{PA}" stroke="{PL}" stroke-width="2"/></g>')
    # Pult
    o += f'<rect x="90" y="{DESK}" width="900" height="70" rx="10" fill="{INK}"/>'
    o += f'<rect x="150" y="{DESK+70}" width="40" height="80" fill="{INK}"/><rect x="890" y="{DESK+70}" width="40" height="80" fill="{INK}"/>'
    return o


def stamp(t, k):
    st = P[k] + .35
    if t < st: return ""
    p = ease((t - st) / .16)
    sc = 1.7 - .7 * p
    lab = PH[k][3]
    fs = 58
    w = len(lab) * fs * .72 + 60
    return (f'<g transform="translate(540 585) rotate(-6) scale({sc:.3f})" opacity="{min(1, p*1.4):.2f}">'
            f'<rect x="{-w/2:.0f}" y="-58" width="{w:.0f}" height="116" rx="10" fill="none" stroke="{RD}" stroke-width="9"/>'
            + txt(0, 22, lab, fs, RD, 400, "middle", 1, AB) + '</g>')


def draw(t):
    o = ""
    if t < SP:
        k = phase(t)
        o += txt(540, 300, "Gute Arbeit wird belohnt.", 72, INK, 400, "middle", 1, AB)
        sc = punch(t, P[k], .16)
        o += f'<g transform="translate(540 440) scale({sc:.3f}) translate(-540 -440)">'
        o += txt(540, 470, PH[k][0], 120, RD if k == 2 else GN, 400, "middle", 1, AN) + '</g>'
        o += scene(t, k)
        o += stamp(t, k)
        o += show(t, P[k] + 1.2, 540, 1480, PH[k][4], 52, INK, 800, "middle", ID, .2)
    elif t < SE:
        o += f'<rect width="1080" height="1920" fill="{GN}"/>'
        sc = punch(t, SP, .12)
        p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 760) scale({sc:.3f}) translate(-540 -760)">'
        o += txt(540, 700, "«Unersetzlich»", 104, CR, 400, "middle", p, AB)
        o += txt(540, 830, "klingt nach Lob.", 104, CR, 400, "middle", p, AB) + '</g>'
        p2 = ease((t - SP - 1.6) / .25)
        sc2 = punch(t, SP + 1.6, .16)
        o += f'<g transform="translate(540 1060) scale({sc2:.3f}) translate(-540 -1060)">'
        o += txt(540, 1090, "Hält dich aber fest.", 90, RD, 400, "middle", p2, AB) + '</g>'
    else:
        o += f'<rect width="1080" height="1920" fill="{RD}"/>'
        sc = punch(t, SE, .12)
        p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 640) scale({sc:.3f}) translate(-540 -640)">'
        o += txt(540, 600, "Welches Jahr", 100, CR, 400, "middle", p, AB)
        o += txt(540, 725, "ist es bei dir?", 100, INK, 400, "middle", p, AB) + '</g>'
        o += show(t, SE + 1.6, 540, 940, "Schreib nur die Zahl.", 62, CR, 800, "middle", ID, .2)
        o += show(t, SE + 2.8, 540, 1130, "Kommentiere FAHRKARTE.", 64, INK, 800, "middle", ID, .2)
    hc = INK if t < SP else CR
    o += txt(540, 1560, "@gleis.wechsel", 40, hc, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, CR)
    sfx = [(0, mix.boom(.8, .6), 1)]
    for k in range(3):
        st = P[k]
        if k: sfx.append((st - .12, mix.whoosh(.35, .4, True), 1))
        sfx.append((st + .35 + .12, fx.stamp(.7), 1))
        a, b = PH[k][1], PH[k][2]
        for i in range(a, b):
            sfx.append((st + DROP0 + (i - a) * DSTEP + .2, fx.pop(.25), 1))
        sfx.append((st + 1.2, mix.blip(880, .05, .18), 1))
    sfx += [(P[2] + 2.2, mix.buzz(.3, .2), 1), (SP - .7, mix.riser(.6, .15), 1), (SP, mix.boom(.6, .5), 1),
            (SP + 1.6, mix.ping(1320, .45, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + 1.6, mix.blip(880, .05, .2), 1), (SE + 2.8, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "trap", .3, sfx, out)
