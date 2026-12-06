"""t47 Elefant im Meeting: Schock-Hook (A), Look V2 Comic-Szene (Lavendel / Knallgelb / Elefantengrau / Pink).
Erster Frame: ein Comic-Elefant kracht durch die Wand ins Sitzungszimmer, «ELEFANT IM MEETING!».
Die Kollegen reden einfach weiter (Budget, «Sonst noch was?»). Wende: der Elefant hält ein Schild
«ICH WILL WAS ANDERES.» Metapher: Der Elefant im Raum ist oft der eigene Wechselwunsch, den alle spüren
und niemand ausspricht. Auflösung: aussprechen, zuerst zu dir selbst (keine Kündigungsaufforderung).
Trend-Bezug 6.12.: Outlier «ruhige Büroszene, dann absurder Kontrast» (Instagram, Büro-Humor), eigene Umsetzung.
Beat: pop aus tools/beats.py, Drop auf der Wende (5.6 s), davor eigene Comic-Effekte.
Aufruf: python3 t47_elefant.py [zielordner]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t47_elefant"; DUR = 14.5
LAV = "#B9A6FF"; LAV2 = "#A893FB"; FL = "#5B3FD6"; YE = "#FFD21F"; GY = "#9AA3AE"; GY2 = "#7C8692"
K = "#16122A"; PK = "#FF3D8B"; WH = "#FFFFFF"; SKIN = "#FFD9B8"; SKIN2 = "#C98B5E"; GR = "#22C76A"
WENDE = 5.6; AUS = 8.4; END = 10.9
BUBBLES = [(1.6, 3.6, "Nächster Punkt: Budget.", "Alle sehen ihn."),
           (3.6, WENDE, "Sonst noch was?", "Niemand sagt was.")]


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
        pts.append(f"{cx + r * math.cos(a):.0f},{cy + r * math.sin(a) * .5:.0f}")
    return f'<polygon points="{" ".join(pts)}" fill="{col}" stroke="{K}" stroke-width="8" stroke-linejoin="round"/>'


def room(t):
    o = f'<rect width="1080" height="1260" fill="{LAV}"/>'
    for i in range(8):
        o += f'<rect x="{i * 140}" y="0" width="60" height="1260" fill="{LAV2}"/>'
    # Whiteboard links mit Kritzel-Balken
    o += f'<rect x="70" y="620" width="380" height="250" rx="14" fill="{WH}" stroke="{K}" stroke-width="8"/>'
    for i, h in enumerate((90, 140, 60, 170)):
        o += f'<rect x="{120 + i * 80}" y="{830 - h}" width="46" height="{h}" fill="{PK if i == 3 else GY}"/>'
    o += f'<rect x="0" y="1260" width="1080" height="660" fill="{FL}"/>'
    o += f'<line x1="0" y1="1260" x2="1080" y2="1260" stroke="{K}" stroke-width="8"/>'
    return o


def hole(t):
    """Loch in der rechten Wand mit Rissen und fliegenden Brocken"""
    o = f'<path d="M520,560 L600,520 L700,560 L790,500 L900,540 L1000,490 L1080,520 L1080,1260 L560,1260 L540,1120 L500,1000 L530,860 L490,720 Z" fill="#2A1F5C" stroke="{K}" stroke-width="10" stroke-linejoin="round"/>'
    for x1, y1, x2, y2 in ((520, 560, 430, 470), (490, 720, 400, 690), (500, 1000, 420, 1050), (790, 500, 820, 400)):
        o += f'<path d="M{x1},{y1} L{(x1 + x2) / 2 + 15:.0f},{(y1 + y2) / 2 - 10:.0f} L{x2},{y2}" stroke="{K}" stroke-width="7" fill="none"/>'
    if t < 2.0:
        r = random.Random(3)
        for i in range(10):
            ang = r.uniform(math.pi * .7, math.pi * 1.35); sp = r.uniform(400, 900)
            x = 560 + math.cos(ang) * sp * t; y = 800 + math.sin(ang) * sp * t + 900 * t * t
            sz = r.randint(24, 54)
            o += f'<rect x="{x:.0f}" y="{y:.0f}" width="{sz}" height="{sz * .7:.0f}" fill="{LAV2}" stroke="{K}" stroke-width="6" transform="rotate({t * 400 + i * 40:.0f} {x:.0f} {y:.0f})"/>'
    return o


def elephant(t):
    k = .75 + .25 * ease(t / .45)  # kracht herein
    x, y = 800, 860
    nod = 8 * math.sin(t * 2.4)
    o = f'<g transform="translate({x} {y + nod:.1f}) scale({k:.3f}) translate({-x} {-y})">'
    # Ohren
    for sgn in (-1, 1):
        o += f'<ellipse cx="{x + sgn * 230}" cy="{y - 20}" rx="170" ry="220" fill="{GY2}" stroke="{K}" stroke-width="10"/>'
        o += f'<ellipse cx="{x + sgn * 225}" cy="{y - 10}" rx="110" ry="160" fill="#F2A6C4"/>'
    # Kopf
    o += f'<ellipse cx="{x}" cy="{y}" rx="230" ry="250" fill="{GY}" stroke="{K}" stroke-width="10"/>'
    # Stosszähne
    for sgn in (-1, 1):
        o += f'<path d="M{x + sgn * 70},{y + 150} q{sgn * 30},90 {sgn * 110},110 q{-sgn * 70},-50 {-sgn * 60},-120 Z" fill="{WH}" stroke="{K}" stroke-width="8" stroke-linejoin="round"/>'
    # Rüssel (schwingt; nach der Wende hält er das Schild)
    sw = 25 * math.sin(t * 3) if t < WENDE else 0
    o += f'<path d="M{x - 55},{y + 90} C{x - 60},{y + 260} {x - 40 + sw:.0f},{y + 330} {x - 120 + sw:.0f},{y + 400}" stroke="{K}" stroke-width="122" fill="none" stroke-linecap="round"/>'
    o += f'<path d="M{x - 55},{y + 90} C{x - 60},{y + 260} {x - 40 + sw:.0f},{y + 330} {x - 120 + sw:.0f},{y + 400}" stroke="{GY}" stroke-width="102" fill="none" stroke-linecap="round"/>'
    for i in range(4):
        yy = y + 190 + i * 50
        o += f'<path d="M{x - 95},{yy} q40,14 80,0" stroke="{GY2}" stroke-width="7" fill="none" stroke-linecap="round"/>'
    # Augen
    if t < AUS:
        for sgn in (-1, 1):
            o += f'<circle cx="{x + sgn * 85}" cy="{y - 40}" r="34" fill="{WH}" stroke="{K}" stroke-width="7"/><circle cx="{x + sgn * 85 - 12}" cy="{y - 36}" r="14" fill="{K}"/>'
        o += f'<path d="M{x - 130},{y - 105} l70,22 M{x + 130},{y - 105} l-70,22" stroke="{K}" stroke-width="9" stroke-linecap="round"/>'
    else:  # erleichtert
        for sgn in (-1, 1):
            o += f'<path d="M{x + sgn * 85 - 32},{y - 40} q32,-26 64,0" stroke="{K}" stroke-width="10" fill="none" stroke-linecap="round"/>'
        o += f'<circle cx="{x - 150}" cy="{y + 40}" r="30" fill="#F2A6C4" opacity=".8"/><circle cx="{x + 150}" cy="{y + 40}" r="30" fill="#F2A6C4" opacity=".8"/>'
    return o + '</g>'


def person(x, y, shirt, hair, t, talk=False, look=False):
    o = f'<rect x="{x - 80}" y="{y}" width="160" height="200" rx="50" fill="{shirt}" stroke="{K}" stroke-width="8"/>'
    o += f'<circle cx="{x}" cy="{y - 60}" r="78" fill="{SKIN if hair != YE else SKIN2}" stroke="{K}" stroke-width="8"/>'
    o += f'<path d="M{x - 76},{y - 80} Q{x},{y - 190} {x + 76},{y - 80} Q{x + 20},{y - 120} {x - 76},{y - 80}" fill="{hair}" stroke="{K}" stroke-width="6"/>'
    dx = 14 if look else -10  # Blick zum Laptop (links) oder zum Elefanten
    for sgn in (-1, 1):
        o += f'<circle cx="{x + sgn * 28 + dx}" cy="{y - 62}" r="9" fill="{K}"/>'
    if talk and int(t * 8) % 2 == 0:
        o += f'<ellipse cx="{x + dx}" cy="{y - 18}" rx="16" ry="12" fill="{K}"/>'
    else:
        o += f'<path d="M{x - 18 + dx},{y - 20} h36" stroke="{K}" stroke-width="7" stroke-linecap="round"/>'
    return o


def table(t):
    o = f'<rect x="-20" y="1150" width="700" height="60" rx="12" fill="{YE}" stroke="{K}" stroke-width="9"/>'
    o += f'<rect x="60" y="1210" width="40" height="160" fill="{K}"/><rect x="560" y="1210" width="40" height="160" fill="{K}"/>'
    o += f'<polygon points="150,1150 290,1150 310,1080 170,1080" fill="{K}"/>'  # Laptop
    o += f'<rect x="400" y="1100" width="60" height="50" rx="8" fill="{WH}" stroke="{K}" stroke-width="6"/>'  # Tasse
    return o


def bubble(x, y, s, p):
    w = 80 + len(s) * 30
    o = f'<g opacity="{p:.2f}"><rect x="{x}" y="{y - 70}" width="{w}" height="100" rx="40" fill="{WH}" stroke="{K}" stroke-width="7"/>'
    o += f'<polygon points="{x + 70},{y + 26} {x + 120},{y + 26} {x + 60},{y + 90}" fill="{WH}" stroke="{K}" stroke-width="7" stroke-linejoin="round"/>'
    o += f'<rect x="{x + 66}" y="{y + 18}" width="58" height="12" fill="{WH}"/>'
    o += txt(x + w / 2, y + 2, s, 50, K, 800, "middle", 1, "Montserrat") + '</g>'
    return o


def caption(t, st, a, b=None, cb=PK):
    if t < st: return ""
    p = ease((t - st) / .15)
    h = 200 if b else 130
    o = f'<g opacity="{p:.2f}"><rect x="50" y="1300" width="980" height="{h}" rx="24" fill="{WH}" stroke="{K}" stroke-width="8"/>'
    o += txt(540, 1385, a, 64, K, 800, "middle", 1, "Montserrat")
    if b: o += txt(540, 1460, b, 64, cb, 800, "middle", 1, "Montserrat")
    return o + '</g>'


def sign(t):
    if t < WENDE + .15: return ""
    p = ease((t - WENDE - .15) / .3)
    y = 1300 - 280 * p
    o = f'<g transform="rotate(-4 770 {y + 100:.0f})">'
    o += f'<rect x="490" y="{y:.0f}" width="560" height="200" rx="16" fill="{WH}" stroke="{K}" stroke-width="10"/>'
    o += txt(770, y + 88, "ICH WILL", 74, K, 400, "middle", 1, "Anton")
    o += txt(770, y + 172, "WAS ANDERES.", 74, PK, 400, "middle", 1, "Anton")
    return o + '</g>'


def draw(t):
    sh = ""
    if t < .5 or WENDE <= t < WENDE + .35:
        t0 = 0 if t < .5 else WENDE
        k = (1 - (t - t0) / (.5 if t0 == 0 else .35)) * 24
        sh = f'translate({k * math.sin(t * 90):.1f} {k * math.cos(t * 77):.1f})'
    o = f'<g transform="{sh}">' + room(t) + hole(t) + elephant(t)
    look = t >= WENDE
    o += person(150, 960, PK, K, t, talk=(1.6 <= t < WENDE and int(t / 2) % 2 == 0), look=look)
    o += person(390, 980, GR, YE, t, talk=(3.6 <= t < WENDE), look=look)
    o += table(t) + sign(t)
    if t < 1.6:
        o += burst(540, 360, 500, 380, 14, YE, t * .3)
        o += comic(540, 330, "ELEFANT", 150, WH)
        o += comic(540, 470, "IM MEETING!", 120, PK, rot=-3)
        o += comic(560, 640, "KRACH!", 80, YE, "Archivo Black", rot=-8, op=max(0, 1 - t / 1.2))
    elif t < WENDE:
        for st, en, s, cap in BUBBLES:
            if st <= t < en:
                o += bubble(60, 600, s, ease((t - st) / .15))
                o += caption(t, st, cap)
    elif t < END:
        if t < WENDE + .12:
            o += f'<rect width="1080" height="1920" fill="{WH}" opacity="{1 - (t - WENDE) / .12:.2f}"/>'
        k = 1 + .25 * max(0, 1 - (t - WENDE) / .2)
        if t < AUS:
            o += f'<g transform="translate(540 380) scale({k:.3f}) translate(-540 -380)">' + comic(540, 300, "DER ELEFANT", 130, YE, sw=13) + comic(540, 440, "IM RAUM:", 130, WH, sw=13) + '</g>'
            o += caption(t, WENDE + .3, "Oft ist es ein Satz,", "den alle spüren.")
        else:
            o += comic(540, 330, "SPRICH IHN AUS.", 118, YE, sw=12)
            o += caption(t, AUS, "Zuerst zu dir selbst.", "Dann mit Plan.", GR)
    else:
        p = ease((t - END) / .3)
        o += f'<rect width="1080" height="1920" fill="{YE}" opacity="{p * .96:.2f}"/>'
        o += comic(540, 560, "Was ist dein", 120, WH, op=p)
        o += comic(540, 700, "Elefant im Büro?", 120, PK, op=p)
        o += show(t, END + .5, 540, 860, "Schick das der Person,", 54, K, 700, "middle", "Montserrat", .2)
        o += show(t, END + .5, 540, 930, "die ihn auch sieht.", 54, K, 700, "middle", "Montserrat", .2)
        o += show(t, END + .6, 540, 1120, "4 Wochen, 4 Abende: ab 1.1.", 58, K, 800, "middle", "Montserrat", .2)
        o += show(t, END + .6, 540, 1205, "Kommentiere FAHRKARTE.", 58, PK, 800, "middle", "Montserrat", .2)
    o += '</g>'
    o += comic(540, 1550, "@gleis.wechsel", 40, WH, "Montserrat", sw=7)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, LAV, "")
    sfx = [(0, mix.boom(1.0, .8), 1), (0, mix.noise(.6, .6, 5), 1), (.15, mix.square(180, 60, .4, .3), 1),
           (.5, mix.square(220, 520, .5, .25), .8)]  # Trompeten-Tröte, synthetisch
    for st, _, _, _ in BUBBLES:
        sfx += [(st, mix.blip(660, .07, .25), 1), (st + .09, mix.blip(880, .07, .25), 1)]
    sfx += [(WENDE - .8, mix.riser(.8, .3), 1), (WENDE, mix.boom(.9, .7), 1), (WENDE + .15, mix.whoosh(.4, .4), 1),
            (AUS, mix.ping(1320, .4, .35), 1), (END, mix.arp([523, 659, 784, 1046], .08, .25), 1)]
    mix.finish(NAME, DUR, "pop", WENDE, sfx, out)
