"""t62 Nur vorübergehend: Hook-Test des bisher besten Posts (Zeitsprung «Tag 1 / Tag 365 / Jahr 3», 4.12.),
gleiche Mechanik, neue Situation. Kategorie B Wiedererkennung. Look: Abreisskalender auf Senfgelb, Signalrot/Weiss/Schwarz.
Zahlen in Anton, Überschriften in Archivo Black, Zitate in Inter Display. Ohne Stimme; pop-Beat (112 BPM),
Abreiss-Whoosh pro Blatt, Pop bei Einblendungen, Ding auf der Pointe, Bass-Hit Anfang/Ende.
Aufruf: python3 t62_voruebergehend.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t62_voruebergehend"; DUR = 17.2
SG = "#F2C14E"; RD = "#D7263D"; WH = "#FFFFFF"; BK = "#141414"; GY = "#B9B2A3"
B = 60 / 112
S1, S2, S3, SE = 6 * B, 12 * B, 18 * B, 24 * B
AB, AN, ID = "Archivo Black", "Anton", "Inter Display"
X0, X1, YB, YP, YE = 200, 880, 470, 600, 1290   # Kalender: Band oben, Blatt, Ende
PAGES = [("TAG 1", "1", 400, "Tag 1 im neuen Job:", "«Nur vorübergehend.»"),
         ("TAG 365", "365", 380, "Tag 365:", "«Nur bis das Projekt steht.»"),
         ("JAHR 3", "1'095", 270, "Jahr 3:", "«Nächstes Jahr dann.»")]


def punch(t, st, a=.1, d=.16): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def page(num, fs, mark=False, t=0):
    o = f'<rect x="{X0}" y="{YP}" width="{X1-X0}" height="{YE-YP}" fill="{WH}"/>'
    for k in range(1, 4):   # angedeutete Blätter darunter
        o += f'<rect x="{X0+k*3}" y="{YE}" width="{X1-X0-k*6}" height="6" fill="{["#EDE7DA","#E0D9C9","#D2CAB8"][k-1]}"/>'
    o += f'<line x1="{X0}" y1="{YP+14}" x2="{X1}" y2="{YP+14}" stroke="#DDD" stroke-width="3" stroke-dasharray="10 8"/>'
    if num: o += txt(540, 950 + fs * .36, num, fs, BK, 400, "middle", 1, AN)
    if mark:
        p = ease((t - S3 - .25) / .6)
        L = 1500
        o += txt(540, 990, "DEIN", 120, RD, 400, "middle", ease((t - S3 - .5) / .3), AB)
        o += txt(540, 1110, "DATUM", 120, RD, 400, "middle", ease((t - S3 - .5) / .3), AB)
        o += (f'<ellipse cx="540" cy="1000" rx="300" ry="210" fill="none" stroke="{RD}" stroke-width="12" '
              f'stroke-linecap="round" stroke-dasharray="{L}" stroke-dashoffset="{L*(1-p):.0f}" transform="rotate(-6 540 1000)"/>')
    return o


def band(label):
    o = f'<rect x="{X0}" y="{YB}" width="{X1-X0}" height="{YP-YB}" rx="14" fill="{RD}"/>'
    o += f'<rect x="{X0}" y="{YP-20}" width="{X1-X0}" height="20" fill="{RD}"/>'
    for cx in (330, 750):
        o += f'<rect x="{cx-14}" y="{YB-40}" width="28" height="80" rx="14" fill="{BK}"/>'
    o += txt(540, YB + 92, label, 62, WH, 400, "middle", 1, AB)
    return o


def torn(t, st, num, fs):
    """altes Blatt fliegt nach unten links weg"""
    p = (t - st) / .38
    if p >= 1: return ""
    e = p * p
    return (f'<g opacity="{1-e:.2f}" transform="translate({-160*e:.0f} {700*e:.0f}) rotate({-28*e:.1f} {X0} {YP})">'
            + page(num, fs) + '</g>')


def draw(t):
    o = ""
    if t < SE:
        idx = 0 if t < S1 else 1 if t < S2 else 2 if t < S3 else 3
        if idx < 3:
            lab, num, fs, top, q = PAGES[idx]
            o += band(lab)
            sc = punch(t, [0, S1, S2][idx], .12)
            o += f'<g transform="translate(540 950) scale({sc:.3f}) translate(-540 -950)">' + page(num, fs) + '</g>'
            o += txt(540, 330, top, 84, BK, 400, "middle", 1, AB)
            o += show(t, [0, S1, S2][idx] + .45, 540, 1440, q, 58, BK, 800, "middle", ID, .2)
        else:
            o += band("UND JETZT?")
            o += page("", 0, True, t)
            o += txt(540, 310, "Vorübergehend hat", 76, BK, 400, "middle", 1, AB)
            o += txt(540, 405, "kein Enddatum.", 76, RD, 400, "middle", 1, AB)
            o += show(t, S3 + 1.3, 540, 1440, "Ausser du setzt eins.", 64, BK, 800, "middle", ID, .2)
        for k, st in enumerate([S1, S2, S3]):
            if st <= t < st + .4: o += torn(t, st, PAGES[k][1], PAGES[k][2])
    else:
        o += f'<rect width="1080" height="1920" fill="{RD}"/>'
        sc = punch(t, SE, .12)
        p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 640) scale({sc:.3f}) translate(-540 -640)">'
        o += txt(540, 600, "Auf welchem Tag", 104, WH, 400, "middle", p, AB)
        o += txt(540, 730, "bist du?", 104, SG, 400, "middle", p, AB) + '</g>'
        o += show(t, SE + .9, 540, 920, "Schreib nur die Zahl.", 62, WH, 800, "middle", ID, .2)
        o += show(t, SE + 2.0, 540, 1120, "Kommentiere FAHRKARTE.", 64, SG, 800, "middle", ID, .2)
    hc = WH if t >= SE else BK
    o += txt(540, 1530, "@gleis.wechsel", 40, hc, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, SG)
    sfx = [(0, mix.boom(.8, .6), 1), (.45, mix.blip(990, .05, .22), 1)]
    for st in (S1, S2, S3):
        sfx += [(st - .05, mix.whoosh(.35, .4, False), 1), (st, mix.noise(.18, .25, 18), 1),
                (st + .45, mix.blip(990, .05, .22), 1)]
    sfx += [(S3 + .3, mix.riser(.6, .15), 1), (S3 + 1.3, mix.ping(1320, .45, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + .9, mix.blip(880, .05, .2), 1), (SE + 2.0, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "pop", .3, sfx, out)
