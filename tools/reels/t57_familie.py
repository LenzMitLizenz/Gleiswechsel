"""t57 Ein Team ist keine Familie: Steile These (D), Look V4 Fake-Interface Gruppenchat (Violett / Limette / Weiss / Schwarz).
Erster Frame: riesiges Zitat «Wir sind eine Familie!», das als Nachricht in einen Gruppenchat «Team Familie» fällt.
Danach: «Wer übernimmt Samstag?», «Familie hilft sich doch.», eigene Antwort «Klar, mach ich.».
Wende (Drop): Systemmeldung, die Gruppe heisst jetzt «Kostenstelle 4410». These als Meinung, ohne Zahlen:
Familie kündigt dir nicht, ein Arbeitgeber schon. Ein gutes Team ist viel wert, Familie ist es nicht.
Fair: kein Angriff auf Vorgesetzte, keine echte Firma, kein Aufruf zum Verweigern. Schluss mit Frage an die Community.
Zielperson zum Weiterschicken: die Kollegin, die immer einspringt. Chat ohne echte App-Marke, eigenes Design.
Beat: trap aus tools/beats.py, Drop auf der Wende (5.4 s), Nachrichten-Töne und Glitch selbst synthetisiert.
Aufruf: python3 t57_familie.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t57_familie"; DUR = 15.0
VI = "#7B4DFF"; VI2 = "#6A3CF0"; LI = "#C8FF3D"; WH = "#FFFFFF"; K = "#111111"; GY = "#6B6B7B"; RD = "#FF3D5A"
BGCOL = VI
WENDE = 5.4; THESE = 8.2; END = 10.8
MSGS = [(0.0, "Teamleitung", "Wir sind eine Familie!", False),
        (1.6, "Teamleitung", "Wer übernimmt Samstag?", False),
        (2.6, "Teamleitung", "Familie hilft sich doch.", False),
        (3.8, "Du", "Klar, mach ich.", True)]
SLOTS = [470, 640, 810, 980]
ID = "Inter Display"


def wallpaper(t):
    o = ""
    for r in range(0, 1920, 160):
        for c in range(0, 1080, 160):
            x = c + (80 if (r // 160) % 2 else 0)
            o += f'<circle cx="{x}" cy="{r + 40}" r="14" fill="{VI2}"/>'
    return o


def header(t):
    renamed = t >= WENDE
    gx = 0
    if WENDE <= t < WENDE + .4:
        gx = 18 * math.sin(t * 120) * (1 - (t - WENDE) / .4)
    o = f'<g transform="translate({gx:.1f} 0)"><rect x="0" y="230" width="1080" height="190" fill="{WH}"/>'
    o += f'<line x1="0" y1="420" x2="1080" y2="420" stroke="{K}" stroke-width="4"/>'
    o += f'<path d="M70,325 l30,-30 M70,325 l30,30" stroke="{K}" stroke-width="8" stroke-linecap="round"/>'
    o += f'<circle cx="190" cy="325" r="58" fill="{RD if renamed else LI}" stroke="{K}" stroke-width="5"/>'
    o += txt(190, 350, "4410" if renamed else "TF", 40 if renamed else 50, K, 800, "middle", 1, ID)
    name = "Kostenstelle 4410" if renamed else "Team Familie"
    o += txt(275, 320, name, 60, K, 800, "start", 1, ID)
    o += txt(275, 380, "12 Mitglieder", 36, GY, 600, "start", 1, ID)
    return o + '</g>'


def bubble(y, sender, s, mine, p):
    fs = 52
    w = max(len(s) * 28 + 70, 300)
    x = 1040 - w if mine else 40
    sc = .7 + .3 * p
    ox = x + (w if mine else 0)
    o = f'<g transform="translate({ox} {y}) scale({sc:.3f}) translate({-ox} {-y})" opacity="{min(1, p * 2):.2f}">'
    o += f'<rect x="{x}" y="{y}" width="{w}" height="140" rx="34" fill="{LI if mine else WH}" stroke="{K}" stroke-width="5"/>'
    if not mine:
        o += txt(x + 34, y + 46, sender, 32, VI2, 800, "start", 1, ID)
        o += txt(x + 34, y + 108, s, fs, K, 700, "start", 1, ID)
    else:
        o += txt(x + 34, y + 88, s, fs, K, 700, "start", 1, ID)
        o += txt(x + w - 30, y + 126, "gelesen", 24, GY, 600, "end", 1, ID)
    return o + '</g>'


def caption(t, st, a, b=None, cb=LI):
    if t < st: return ""
    p = ease((t - st) / .15)
    h = 200 if b else 130
    o = f'<g opacity="{p:.2f}"><rect x="50" y="1270" width="980" height="{h}" rx="24" fill="{K}"/>'
    o += txt(540, 1355, a, 64, WH, 800, "middle", 1, ID)
    if b: o += txt(540, 1430, b, 64, cb, 800, "middle", 1, ID)
    return o + '</g>'


def kin(x, y, s, fs, c, sc=1, op=1, fam="Anton"):
    return (f'<g transform="translate({x} {y}) scale({sc:.3f})" opacity="{op:.2f}">'
            f'<text x="0" y="0" text-anchor="middle" font-family="{fam}" font-size="{fs}" fill="{c}" stroke="{K}" stroke-width="{fs // 10}" stroke-linejoin="round" paint-order="stroke">{esc(s)}</text></g>')


def draw(t):
    o = wallpaper(t) + header(t)
    # Nachrichten
    for i, (st, snd, s, mine) in enumerate(MSGS):
        if i == 0 and t < 1.3: continue
        st2 = 1.3 if i == 0 else st
        if t >= st2:
            o += bubble(SLOTS[i], snd, s, mine, ease((t - st2) / .18))
    # Hook: grosses Zitat, fällt in die erste Blase
    if t < 1.3:
        sc = 1.08 - .08 * ease(t / .15) if t < .9 else 1 - .6 * ease((t - .9) / .4)
        op = 1 if t < .9 else 1 - ease((t - .9) / .4)
        o += f'<rect width="1080" height="1920" fill="{VI}" opacity="{.85 * op:.2f}"/>'
        o += kin(540, 760, "«WIR SIND", 135, WH, sc, op, "Archivo Black")
        o += kin(540, 940, "EINE FAMILIE!»", 100, LI, sc, op, "Archivo Black")
    if 3.9 <= t < WENDE:
        o += caption(t, 3.9, "Und du sagst immer Ja.")
    # Wende: Systemmeldung
    if t >= WENDE:
        p = ease((t - WENDE) / .2)
        o += f'<g opacity="{p:.2f}"><rect x="110" y="1140" width="860" height="110" rx="55" fill="{K}"/>'
        o += txt(540, 1186, "Teamleitung hat die Gruppe umbenannt:", 36, WH, 600, "middle", 1, ID)
        o += txt(540, 1234, "«Kostenstelle 4410»", 42, RD, 800, "middle", 1, ID) + '</g>'
        if t < WENDE + .1:
            o += f'<rect width="1080" height="1920" fill="{RD}" opacity="{.7 * (1 - (t - WENDE) / .1):.2f}"/>'
        if t < THESE:
            o += caption(t, WENDE + .2, "Familie kündigt dir nicht.", "Ein Arbeitgeber schon.", RD)
    if THESE <= t < END:
        p = ease((t - THESE) / .2)
        o += f'<rect width="1080" height="1920" fill="{K}" opacity="{.93 * p:.2f}"/>'
        k1 = 1 + .25 * max(0, 1 - (t - THESE) / .15)
        o += kin(540, 560, "GUTES TEAM?", 140, WH, k1, p) + kin(540, 730, "JA.", 150, LI, k1, p)
        if t >= THESE + .6:
            k2 = 1 + .25 * max(0, 1 - (t - THESE - .6) / .15)
            o += kin(540, 940, "FAMILIE?", 140, WH, k2) + kin(540, 1110, "NEIN.", 150, RD, k2)
        o += caption(t, THESE + 1.0, "Du schuldest niemandem", "dein Bleiben.")
    if t >= END:
        p = ease((t - END) / .3)
        o += f'<rect width="1080" height="1920" fill="{LI}" opacity="{p:.2f}"/>'
        sc = .85 + .15 * p
        o += kin(540, 560, "SAGT MAN BEI", 130, WH, sc, p) + kin(540, 710, "EUCH AUCH", 130, WH, sc, p) + kin(540, 870, "«FAMILIE»?", 120, VI, sc, p, "Archivo Black")
        o += show(t, END + .5, 540, 1010, "Schick es der Kollegin,", 56, K, 800, "middle", ID, .2)
        o += show(t, END + .5, 540, 1085, "die immer einspringt.", 56, K, 800, "middle", ID, .2)
        o += show(t, END + .8, 540, 1250, "Warteliste: FAHRKARTE kommentieren.", 46, VI2, 800, "middle", ID, .2)
        o += txt(540, 1520, "@gleis.wechsel", 40, K, 700, "middle", 1, ID)
    else:
        o += txt(540, 1520, "@gleis.wechsel", 40, WH, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, VI)
    sfx = [(0, mix.boom(.8, .6), 1), (1.3, mix.whoosh(.3, .35, False), 1)]
    for st, _, _, mine in MSGS:
        st2 = 1.3 if st == 0 else st
        sfx += [(st2 + .05, mix.ping(1760 if mine else 1175, .25, .3), 1), (st2 + .12, mix.ping(2350 if mine else 1568, .2, .2), 1)]
    sfx += [(WENDE - .6, mix.riser(.6, .3), 1), (WENDE, mix.boom(.9, .75), 1), (WENDE, mix.buzz(.4, .35), 1),
            (THESE, mix.blip(523, .1, .3), 1), (THESE + .6, mix.blip(392, .12, .3), 1),
            (END, mix.whoosh(.4, .35), 1), (END + .8, mix.ping(1320, .35, .3), 1)]
    mix.finish(NAME, DUR, "trap", WENDE, sfx, out)
