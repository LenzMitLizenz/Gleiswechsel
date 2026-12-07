"""t63 Dieser eine Tab: Hook-Test des zweitbesten Posts («Jeder, der wechseln will, hat diesen einen Tab», 164 Reichweite),
nach Lernregel 7.12. als Zeitstrahl derselben Situation gebaut (Januar / Juni / Dezember) mit Mini-Antwort im Kommentar.
Kategorie B Wiedererkennung. Look: neues Fake-Interface Browserfenster mit wachsender Tab-Leiste,
Kobaltblau/Weiss/Limette, Warnrot für die Markierung. Ohne Stimme; house-Beat, Klick-Pops pro neuem Tab,
Whoosh bei Monatswechsel, Ding auf der Pointe, Bass-Hit Anfang/Ende.
Aufruf: python3 t63_dertab.py [zielordner]  -> name.mp4 und name_sfx.mp4"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t63_dertab"; DUR = 18.6
BL = "#2438D6"; WH = "#FFFFFF"; LI = "#C8F43A"; RD = "#FF3B3B"; BK = "#10142B"; GY = "#E6E8F0"; G2 = "#C9CDDA"
AB, AN, ID, MO = "Archivo Black", "Anton", "Inter Display", "Liberation Mono"
P1, P2, P3, SP, SE = 0, 3.6, 7.2, 10.8, 14.0
PH = [("JANUAR", 3, "«Schau ich am Wochenende an.»"),
      ("JUNI", 18, "«Nach dem Projekt.»"),
      ("DEZEMBER", 46, "«Der läuft ja nicht weg.»")]
OTHER = ["Posteingang", "Kalender", "Meeting-Notizen", "Rezepte", "Wetter", "Ferien 2027", "Tabelle Q3"]
X0, X1, Y0, Y1 = 80, 1000, 520, 1240


def punch(t, st, a=.1, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def ntabs(t):
    for k in (2, 1):
        st = [P1, P2, P3][k]
        if t >= st:
            a, b = PH[k - 1][1], PH[k][1]
            return int(round(a + (b - a) * ease((t - st) / .7))), k
    return PH[0][1], 0


def browser(t, n, k):
    o = f'<rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" rx="28" fill="{WH}"/>'
    o += f'<rect x="{X0}" y="{Y0}" width="{X1-X0}" height="96" rx="28" fill="{GY}"/><rect x="{X0}" y="{Y0+60}" width="{X1-X0}" height="36" fill="{GY}"/>'
    for i, c in enumerate(("#FF6B5E", "#FFC23D", "#36C95A")):
        o += f'<circle cx="{X0+36+i*30}" cy="{Y0+30}" r="9" fill="{c}"/>'
    tx0, tx1 = X0 + 20, X1 - 20
    tw = min(250, (tx1 - tx0) / n)
    for i in range(n):
        x = tx0 + i * tw
        job = i == 1
        act = i == 0
        fill = WH if act else (LI if job else G2)
        o += f'<rect x="{x+1:.1f}" y="{Y0+52}" width="{tw-2:.1f}" height="44" rx="{min(10, tw/3):.1f}" fill="{fill}"/>'
        if tw >= 70:
            lab = "Offene Stellen" if job else OTHER[i % len(OTHER)] if i < 3 else "Neuer Tab"
            mx = int((tw - 22) / 15)
            if len(lab) > mx: lab = lab[:max(1, mx - 1)] + "…"
            o += txt(x + 12, Y0 + 82, lab, 24, BK, 600, "start", 1, "Inter")
    # Adresszeile
    o += f'<rect x="{X0+24}" y="{Y0+112}" width="{X1-X0-48}" height="54" rx="27" fill="{GY}"/>'
    o += txt(X0 + 50, Y0 + 148, "posteingang  ·  214 ungelesen", 26, "#596080", 400, "start", 1, MO)
    # Inhalt: Monat und Zähler
    lab = PH[k][0]
    sc = punch(t, [P1, P2, P3][k], .14)
    o += f'<g transform="translate(540 860) scale({sc:.3f}) translate(-540 -860)">'
    o += txt(540, 930, lab, 190, BL, 400, "middle", 1, AN) + '</g>'
    o += txt(540, 1040, f"{n} Tabs offen", 54, BK, 800, "middle", 1, ID)
    o += txt(540, 1130, "Stellen-Tab: ungelesen", 40, "#596080", 600, "middle", 1, ID)
    # Markierung des Job-Tabs
    jx = tx0 + tw * 1.5
    if k == 2:
        p = ease((t - P3 - .8) / .4)
        r = 1 + .06 * math.sin(t * 8)
        o += (f'<ellipse cx="{jx:.1f}" cy="{Y0+74}" rx="{34*r:.1f}" ry="{32*r:.1f}" fill="none" stroke="{RD}" stroke-width="8" opacity="{p:.2f}"/>'
              f'<path d="M{jx+150:.0f} {Y0-50} Q {jx+60:.0f} {Y0-40} {jx+30:.0f} {Y0+30}" fill="none" stroke="{RD}" stroke-width="9" stroke-linecap="round" opacity="{p:.2f}"/>'
              f'<path d="M{jx+14:.0f} {Y0+6} L{jx+30:.0f} {Y0+32} L{jx+52:.0f} {Y0+12}" fill="none" stroke="{RD}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="{p:.2f}"/>')
        o += txt(jx + 170, Y0 - 36, "da ist er noch", 50, LI, 800, "start", p, ID)
    return o


def draw(t):
    o = ""
    if t < SP:
        n, k = ntabs(t)
        o += txt(540, 330, "Dieser eine Tab.", 92, WH, 400, "middle", 1, AB)
        if k < 2: o += txt(540, 420, "Du weisst, welcher.", 52, LI, 800, "middle", 1, ID)
        o += browser(t, n, k)
        o += show(t, [P1, P2, P3][k] + .5, 540, 1360, PH[k][2], 58, WH, 800, "middle", ID, .2)
    elif t < SE:
        o += f'<rect width="1080" height="1920" fill="{BK}"/>'
        sc = punch(t, SP, .12)
        p = ease((t - SP) / .25)
        o += f'<g transform="translate(540 760) scale({sc:.3f}) translate(-540 -760)">'
        o += txt(540, 700, "Der Tab läuft", 108, WH, 400, "middle", p, AB)
        o += txt(540, 830, "nicht weg.", 108, WH, 400, "middle", p, AB) + '</g>'
        p2 = ease((t - SP - 1.4) / .25)
        sc2 = punch(t, SP + 1.4, .16)
        o += f'<g transform="translate(540 1060) scale({sc2:.3f}) translate(-540 -1060)">'
        o += txt(540, 1100, "Dein Jahr schon.", 96, LI, 400, "middle", p2, AB) + '</g>'
    else:
        o += f'<rect width="1080" height="1920" fill="{LI}"/>'
        sc = punch(t, SE, .12)
        p = ease((t - SE) / .2)
        o += f'<g transform="translate(540 640) scale({sc:.3f}) translate(-540 -640)">'
        o += txt(540, 600, "Wie viele Monate", 90, BK, 400, "middle", p, AB)
        o += txt(540, 725, "ist deiner offen?", 90, BL, 400, "middle", p, AB) + '</g>'
        o += show(t, SE + 1.6, 540, 940, "Schreib nur die Zahl.", 62, BK, 800, "middle", ID, .2)
        o += show(t, SE + 2.8, 540, 1130, "Kommentiere FAHRKARTE.", 64, BL, 800, "middle", ID, .2)
    hc = BK if t >= SE else WH
    o += txt(540, 1530, "@gleis.wechsel", 40, hc, 700, "middle", 1, ID)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BL)
    sfx = [(0, mix.boom(.8, .6), 1), (.5, mix.blip(990, .05, .22), 1)]
    for k, st in ((1, P2), (2, P3)):
        sfx += [(st - .1, mix.whoosh(.35, .4, True), 1), (st + .5, mix.blip(880, .05, .2), 1)]
        a, b = PH[k - 1][1], PH[k][1]
        prev = a
        for f in range(0, 22):   # Klick pro neuem Tab, gebündelt
            tt = st + f * .7 / 21
            cur = int(round(a + (b - a) * ease(f / 21)))
            if cur > prev: sfx.append((tt, mix.blip(1400 + 40 * (cur % 5), .025, .12), 1)); prev = cur
    sfx += [(P3 + .8, mix.buzz(.3, .2), 1), (SP - .7, mix.riser(.6, .15), 1), (SP, mix.boom(.6, .5), 1),
            (SP + 1.4, mix.ping(1320, .45, .4), 1),
            (SE, mix.boom(.8, .6), 1), (SE + 1.6, mix.blip(880, .05, .2), 1), (SE + 2.8, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "house", .3, sfx, out)
