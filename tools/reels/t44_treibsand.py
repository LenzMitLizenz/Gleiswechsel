"""t44 Treibsand: Schock-Hook (A), Look V2 Comic-Szene (Knallgelb / Sandorange / Pink / Kaktusgrün).
Erster Frame: eine Comic-Figur mit Krawatte steckt bis zum Bauch im Treibsand, «HILFE, TREIBSAND!».
Jedes Strampeln (noch ein Projekt, noch eine Überstunde, noch schneller antworten) zieht sie tiefer.
Wende: Stopp. Mehr strampeln zieht dich tiefer. Ein Ast mit der Aufschrift «Plan» zieht sie heraus.
Metapher: Im Job-Treibsand hilft nicht mehr Einsatz, sondern ruhiges Vorgehen mit Plan (keine Hustle-Sprache).
Trend-Bezug 6.12.: eskalierende Unterbrechungen in Cartoon-Skits (Outlier «first day in IT»), eigene Umsetzung.
Beat: pop aus tools/beats.py, Drop auf der Wende (6.0 s), davor eigene Comic-Effekte.
Aufruf: python3 t44_treibsand.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t44_treibsand"; DUR = 14.5
SKY = "#FFD21F"; SKY2 = "#FFE36B"; SAND = "#F29B38"; SAND2 = "#D97A1E"; PIT = "#B9611A"
K = "#1A1208"; PK = "#FF3D8B"; GR = "#1FA35B"; WH = "#FFFFFF"; SKIN = "#FFD9B8"; BL = "#2F5BFF"
SURF = 1210; WENDE = 6.0; AST = 8.6; RAUS = 10.0; END = 11.6
LABELS = [(1.5, "Noch ein Projekt."), (3.0, "Noch eine Überstunde."), (4.5, "Noch schneller antworten.")]
DEFS = f'<clipPath id="ob"><rect x="0" y="0" width="1080" height="{SURF + 6}"/></clipPath>'


def comic(x, y, s, fs, c=WH, fam="Anton", op=1, sw=None, rot=0):
    sw = sw or max(6, fs // 9)
    g = f'<g transform="rotate({rot} {x} {y})" opacity="{op:.2f}">'
    g += f'<text x="{x}" y="{y}" text-anchor="middle" font-family="{fam}" font-size="{fs}" fill="{c}" stroke="{K}" stroke-width="{sw}" stroke-linejoin="round" paint-order="stroke">{esc(s)}</text>'
    return g + '</g>'


def burst(cx, cy, r1, r2, n, col, rot=0):
    pts = []
    for i in range(2 * n):
        a = math.pi * i / n + rot
        r = r1 if i % 2 == 0 else r2
        pts.append(f"{cx + r * math.cos(a):.0f},{cy + r * math.sin(a) * .62:.0f}")
    return f'<polygon points="{" ".join(pts)}" fill="{col}" stroke="{K}" stroke-width="8" stroke-linejoin="round"/>'


def depth(t):
    """wie tief die Figur steckt (px unter Ausgangslage)"""
    d = 0
    for st, _ in LABELS:
        if t > st: d += 70 * ease((t - st) / .5)
    if t > RAUS: d -= 330 * ease((t - RAUS) / 1.0)
    return d


def figure(t, d):
    x, y = 540, 930 + d  # y = Schulterhöhe
    o = '<g clip-path="url(#ob)">'
    flail = t < WENDE
    # Körper (Hemd) und Krawatte
    o += f'<rect x="{x - 95}" y="{y}" width="190" height="320" rx="60" fill="{WH}" stroke="{K}" stroke-width="9"/>'
    o += f'<polygon points="{x - 18},{y + 6} {x + 18},{y + 6} {x + 26},{y + 170} {x},{y + 205} {x - 26},{y + 170}" fill="{PK}" stroke="{K}" stroke-width="7"/>'
    # Arme
    for sgn in (-1, 1):
        if flail:
            ang = -1.0 + .6 * math.sin(t * 13 + (0 if sgn < 0 else 1.7))
        elif t < AST + .3:
            ang = -1.25
        else:
            ang = -.3 if sgn > 0 else -1.25  # rechter Arm greift den Ast
        sx = x + sgn * 85; sy = y + 30
        ex = sx + sgn * 190 * math.cos(ang); ey = sy + 190 * math.sin(ang)
        o += f'<line x1="{sx}" y1="{sy}" x2="{ex:.0f}" y2="{ey:.0f}" stroke="{K}" stroke-width="44" stroke-linecap="round"/>'
        o += f'<line x1="{sx}" y1="{sy}" x2="{ex:.0f}" y2="{ey:.0f}" stroke="{WH}" stroke-width="28" stroke-linecap="round"/>'
        o += f'<circle cx="{ex:.0f}" cy="{ey:.0f}" r="26" fill="{SKIN}" stroke="{K}" stroke-width="7"/>'
    # Kopf
    hy = y - 95
    o += f'<circle cx="{x}" cy="{hy}" r="105" fill="{SKIN}" stroke="{K}" stroke-width="9"/>'
    o += f'<path d="M{x - 100},{hy - 30} Q{x},{hy - 160} {x + 100},{hy - 30} Q{x + 40},{hy - 80} {x - 100},{hy - 30}" fill="{K}"/>'
    if t < WENDE:  # Panik
        o += f'<circle cx="{x - 38}" cy="{hy}" r="20" fill="{WH}" stroke="{K}" stroke-width="6"/><circle cx="{x - 38}" cy="{hy}" r="7" fill="{K}"/>'
        o += f'<circle cx="{x + 38}" cy="{hy}" r="20" fill="{WH}" stroke="{K}" stroke-width="6"/><circle cx="{x + 38}" cy="{hy}" r="7" fill="{K}"/>'
        o += f'<ellipse cx="{x}" cy="{hy + 52}" rx="22" ry="28" fill="{K}"/>'
        for i in range(3):  # Schweisstropfen
            q = ((t * 1.6 + i / 3) % 1)
            o += f'<path d="M{x + 120 + i * 18},{hy - 40 + q * 60} q8,14 0,20 q-8,-6 0,-20" fill="{BL}" opacity="{1 - q:.2f}"/>'
    elif t < RAUS:  # ruhig, Augen zu
        o += f'<path d="M{x - 55},{hy} q17,12 34,0 M{x + 21},{hy} q17,12 34,0" stroke="{K}" stroke-width="8" fill="none" stroke-linecap="round"/>'
        o += f'<path d="M{x - 22},{hy + 50} h44" stroke="{K}" stroke-width="8" stroke-linecap="round"/>'
    else:  # erleichtert
        o += f'<circle cx="{x - 38}" cy="{hy}" r="9" fill="{K}"/><circle cx="{x + 38}" cy="{hy}" r="9" fill="{K}"/>'
        o += f'<path d="M{x - 40},{hy + 40} Q{x},{hy + 80} {x + 40},{hy + 40}" stroke="{K}" stroke-width="9" fill="none" stroke-linecap="round"/>'
    return o + '</g>'


def branch(t):
    if t < AST: return ""
    p = ease((t - AST) / .45)
    x0 = 1180 - 560 * p  # Ast schiebt sich von rechts ins Bild
    y0 = 860
    o = f'<g transform="rotate(-6 {x0} {y0})">'
    o += f'<rect x="{x0}" y="{y0 - 34}" width="560" height="68" rx="34" fill="#8A4B1C" stroke="{K}" stroke-width="8"/>'
    o += f'<path d="M{x0 + 120},{y0 - 30} q30,-70 90,-80" stroke="{K}" stroke-width="22" fill="none" stroke-linecap="round"/>'
    o += f'<ellipse cx="{x0 + 225}" cy="{y0 - 118}" rx="46" ry="26" fill="{GR}" stroke="{K}" stroke-width="6"/>'
    o += comic(x0 + 250, y0 + 24, "PLAN", 66, WH, sw=8)
    return o + '</g>'


def scene(t):
    o = f'<rect width="1080" height="{SURF}" fill="{SKY}"/>'
    for i in range(9):  # Comic-Rasterstreifen am Himmel
        o += f'<rect x="0" y="{720 + i * 46}" width="1080" height="18" fill="{SKY2}"/>'
    o += f'<circle cx="250" cy="790" r="80" fill="{WH}" stroke="{K}" stroke-width="8"/>'  # Sonne
    # Kaktus links
    o += f'<rect x="90" y="930" width="70" height="300" rx="35" fill="{GR}" stroke="{K}" stroke-width="8"/>'
    o += f'<path d="M95,1050 h-40 v-80" stroke="{K}" stroke-width="44" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    o += f'<path d="M95,1050 h-40 v-80" stroke="{GR}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    o += f'<rect x="0" y="{SURF}" width="1080" height="{1920 - SURF}" fill="{SAND}"/>'
    o += f'<line x1="0" y1="{SURF}" x2="1080" y2="{SURF}" stroke="{K}" stroke-width="8"/>'
    # Treibsand-Loch mit Wirbel
    o += f'<ellipse cx="540" cy="{SURF + 40}" rx="380" ry="90" fill="{PIT}" stroke="{K}" stroke-width="8"/>'
    sp = t * (3 if t < WENDE else .6)
    for r in (300, 210, 120):
        o += f'<ellipse cx="540" cy="{SURF + 40}" rx="{r}" ry="{r * .22:.0f}" fill="none" stroke="{SAND2}" stroke-width="10" stroke-dasharray="60 40" stroke-dashoffset="{sp * r * .6:.0f}"/>'
    for x in (130, 330, 760, 950):  # Sandpunkte
        o += f'<circle cx="{x}" cy="{SURF + 230 + (x % 7) * 10}" r="9" fill="{SAND2}"/>'
    return o


def draw(t):
    d = depth(t)
    sh = ""
    if WENDE <= t < WENDE + .35:  # Screenshake beim Stopp
        k = (1 - (t - WENDE) / .35) * 22
        sh = f'translate({k * math.sin(t * 90):.1f} {k * math.cos(t * 77):.1f})'
    o = f'<g transform="{sh}">' + scene(t)
    # Figur zuerst, dann Sand vor dem Bauch (Clip schneidet unter der Oberfläche ab)
    o += figure(t, d)
    o += f'<path d="M160,{SURF + 6} Q540,{SURF + 70} 920,{SURF + 6}" stroke="{K}" stroke-width="8" fill="none"/>'
    o += branch(t)
    # Texte
    if t < WENDE:
        o += burst(540, 470, 470, 360, 14, PK, t * .3)
        o += comic(540, 450, "HILFE,", 120, WH)
        o += comic(540, 570, "TREIBSAND!", 140, SKY, rot=-3)
        for i, (st, s) in enumerate(LABELS):
            if t >= st:
                p = ease((t - st) / .18)
                y = 1380 + i * 0
                if i == len([1 for a, _ in LABELS if t >= a]) - 1:
                    o += f'<g opacity="{p:.2f}"><rect x="90" y="{y - 78}" width="900" height="110" rx="22" fill="{WH}" stroke="{K}" stroke-width="8"/>'
                    o += txt(540, y, s, 56, K, 800, "middle", 1, "Montserrat") + '</g>'
        n = len([1 for a, _ in LABELS if t >= a])
        if n:
            o += comic(920, 880, f"-{n * 70} cm", 58, WH, "Archivo Black", rot=8)
    elif t < END:
        if t < WENDE + .12:
            o += f'<rect width="1080" height="1920" fill="{WH}" opacity="{1 - (t - WENDE) / .12:.2f}"/>'
        k = 1 + .25 * max(0, 1 - (t - WENDE) / .2)
        o += f'<g transform="translate(540 470) scale({k:.3f}) translate(-540 -470)">' + comic(540, 470, "STOPP.", 200, PK, sw=14) + '</g>'
        if t < AST:
            if t >= WENDE + .3: o += f'<rect x="50" y="1290" width="980" height="200" rx="24" fill="{WH}" stroke="{K}" stroke-width="8"/>'
            o += show(t, WENDE + .3, 540, 1375, "Strampeln zieht", 64, K, 800, "middle", "Montserrat", .15)
            o += show(t, WENDE + .3, 540, 1450, "dich tiefer rein.", 64, PK, 800, "middle", "Montserrat", .15)
        else:
            o += f'<rect x="50" y="1290" width="980" height="200" rx="24" fill="{WH}" stroke="{K}" stroke-width="8"/>'
            o += show(t, AST, 540, 1375, "Raus kommst du", 64, K, 800, "middle", "Montserrat", .15)
            o += show(t, AST, 540, 1450, "ruhig. Mit Plan.", 64, GR, 800, "middle", "Montserrat", .15)
    else:
        p = ease((t - END) / .3)
        o += f'<rect width="1080" height="1920" fill="{PK}" opacity="{p * .94:.2f}"/>'
        o += comic(540, 620, "Woran strampelst", 108, WH, op=p)
        o += comic(540, 750, "du gerade?", 108, SKY, op=p)
        o += show(t, END + .5, 540, 900, "Schick das deinem Strampel-Buddy.", 52, WH, 700, "middle", "Montserrat", .2)
        o += show(t, END + .5, 540, 1100, "Plan statt Strampeln: ab 1.1.", 60, K, 800, "middle", "Montserrat", .2)
        o += show(t, END + .5, 540, 1190, "Kommentiere FAHRKARTE.", 60, K, 800, "middle", "Montserrat", .2)
    o += '</g>'
    o += comic(540, 1540, "@gleis.wechsel", 40, WH, "Montserrat", sw=7)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, SKY, DEFS)
    sfx = [(0, mix.whoosh(.4, .4), 1), (.05, mix.square(900, 200, .35, .25), 1)]
    for st, _ in LABELS:  # Gluckser beim Einsinken
        sfx += [(st, mix.square(400, 90, .3, .3), 1), (st + .1, mix.noise(.3, .3, 9), 1)]
    sfx += [(WENDE - .8, mix.riser(.8, .3), 1), (WENDE, mix.boom(1.0, .8), 1),
            (AST, mix.whoosh(.45, .4), 1), (RAUS, mix.square(150, 900, .6, .25), 1),
            (RAUS + 1.0, mix.ping(1320, .4, .35), 1), (END, mix.arp([523, 659, 784, 1046], .08, .25), 1)]
    mix.finish(NAME, DUR, "pop", WENDE, sfx, out)
