"""t56 Krake im Büro: Schock-Hook (A), Look V2 Comic-Szene (Aquatürkis / Koralle / Knallgelb / Schwarz).
Erster Frame: eine riesige Comic-Krake bricht hinter dem Pult hervor und schlingt ihre Arme um die Figur, «KRAKE IM BÜRO!».
Die Arme tragen Etiketten: «Kannst du kurz?», «Nur noch bis Q1», «Ohne dich geht's nicht». Jeder Arm ein Grund, noch zu bleiben.
Wende (Drop): «Kein Arm ist ein Vertrag.» Auflösung: die Arme lösen sich einer nach dem andern, die Figur steht auf.
Metapher: Viele kleine Gründe halten dich fest, keiner davon ist verbindlich. Kein Aufruf zur Kündigung, nur zum Planen.
Zielperson zum Weiterschicken: wer gerade von allen Seiten festgehalten wird. Schluss mit Kommentar-Frage.
Trend-Check 6.12. 22 Uhr nicht möglich (vidIQ-Guthaben leer), Muster aus früheren Läufen: absurder Kontrast im ersten Frame.
Beat: house aus tools/beats.py, Drop auf der Wende (6.8 s), davor eigene Comic-Effekte (Platscher, Saugnapf-Plopps).
Aufruf: python3 t56_krake.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t56_krake"; DUR = 14.6
AQ = "#1ED6C6"; AQ2 = "#14B8AA"; CO = "#FF6B57"; CO2 = "#E04B3A"; PI = "#FFC2B5"; YE = "#FFE32E"
K = "#0E1A1F"; WH = "#FFFFFF"; SKIN = "#FFD9B8"; SH = "#3D5AFE"; FL = "#0F8C82"
BGCOL = AQ
L1 = 2.0; L2 = 4.4; WENDE = 6.8; P4 = 9.0; END = 11.6
HX, HY = 760, 700  # Kopf der Krake
PX, PY = 300, 1000  # Figur (Brust)

# Arme: Start am Kopf, Griffpunkt (festhalten), Rückzugspunkt (gelöst), Zeitpunkt des Lösens
ARMS = [
    ((640, 860), (PX - 40, PY + 10), (560, 1180), P4 + .2),
    ((700, 900), (PX + 70, PY + 60), (650, 1220), P4 + .55),
    ((600, 800), (PX + 70, PY - 10), (520, 960), P4 + .9),
    ((760, 910), (PX + 120, PY + 150), (760, 1230), P4 + 1.25),
    ((860, 900), (980, 1230), (980, 1230), 99),
    ((900, 840), (1060, 1080), (1060, 1080), 99),
    ((820, 920), (880, 1250), (880, 1250), 99),
    ((920, 760), (1070, 900), (1070, 900), 99),
]
LABELS = [(L1, 0, "Kannst du kurz?"), (L1 + .5, 1, "Nur noch bis Q1"), (L1 + 1.0, 2, "Ohne dich geht's nicht")]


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


def office(t):
    o = f'<rect width="1080" height="1260" fill="{AQ}"/>'
    for i in range(0, 1080, 120):
        o += f'<rect x="{i}" y="0" width="50" height="1260" fill="{AQ2}"/>'
    # Fenster mit Wellen (die Krake kam durchs Wasser)
    o += f'<rect x="0" y="1260" width="1080" height="660" fill="{FL}"/><line x1="0" y1="1260" x2="1080" y2="1260" stroke="{K}" stroke-width="8"/>'
    # Pfützen
    o += f'<ellipse cx="760" cy="1300" rx="300" ry="40" fill="#5FE6DA" stroke="{K}" stroke-width="6"/>'
    return o


def bez(p0, p1, p2, p3, u):
    a = (1 - u) ** 3; b = 3 * (1 - u) ** 2 * u; c = 3 * (1 - u) * u * u; d = u ** 3
    return (a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1])


def arm_pts(i, t):
    s, g, r, tr = ARMS[i]
    grow = .55 + .45 * ease(t / .3)
    rel = ease((t - tr) / .45) if t >= tr else 0
    ex = s[0] + (g[0] - s[0]) * grow; ey = s[1] + (g[1] - s[1]) * grow
    ex += (r[0] - g[0]) * rel; ey += (r[1] - g[1]) * rel
    wig = 30 * math.sin(t * 3.2 + i * 1.3) * (1 if t < WENDE else 1.8)
    c1 = (s[0] + (ex - s[0]) * .3 + wig, s[1] + 160)
    c2 = (s[0] + (ex - s[0]) * .7 - wig, ey - 120 + wig)
    return s, c1, c2, (ex, ey), rel


def arms(t, front):
    o = ""
    for i in range(len(ARMS)):
        if (i < 4) != front: continue
        p0, p1, p2, p3, rel = arm_pts(i, t)
        d = f"M{p0[0]:.0f},{p0[1]:.0f} C{p1[0]:.0f},{p1[1]:.0f} {p2[0]:.0f},{p2[1]:.0f} {p3[0]:.0f},{p3[1]:.0f}"
        o += f'<path d="{d}" stroke="{K}" stroke-width="66" fill="none" stroke-linecap="round"/>'
        o += f'<path d="{d}" stroke="{CO}" stroke-width="52" fill="none" stroke-linecap="round"/>'
        for k in range(1, 8):
            x, y = bez(p0, p1, p2, p3, k / 8)
            o += f'<circle cx="{x:.0f}" cy="{y + 10:.0f}" r="9" fill="{PI}" stroke="{CO2}" stroke-width="3"/>'
        if i < 4 and rel < .5:  # Spirale um die Figur
            x, y = p3
            o += f'<path d="M{x - 40:.0f},{y:.0f} q40,-46 80,0 q-40,46 -60,10" stroke="{K}" stroke-width="40" fill="none" stroke-linecap="round" opacity="{1 - rel * 2:.2f}"/>'
            o += f'<path d="M{x - 40:.0f},{y:.0f} q40,-46 80,0 q-40,46 -60,10" stroke="{CO}" stroke-width="28" fill="none" stroke-linecap="round" opacity="{1 - rel * 2:.2f}"/>'
    return o


def head(t):
    k = .88 + .12 * ease(t / .25)
    bob = 10 * math.sin(t * 2.2)
    o = f'<g transform="translate({HX} {HY + bob:.1f}) scale({k:.3f}) translate({-HX} {-HY})">'
    o += f'<path d="M{HX - 230},{HY + 160} C{HX - 280},{HY - 260} {HX + 280},{HY - 260} {HX + 230},{HY + 160} Q{HX},{HY + 240} {HX - 230},{HY + 160} Z" fill="{CO}" stroke="{K}" stroke-width="10"/>'
    for x, y, r in ((HX - 90, HY - 120, 22), (HX + 60, HY - 150, 16), (HX + 140, HY - 60, 20), (HX - 150, HY - 20, 14)):
        o += f'<circle cx="{x}" cy="{y}" r="{r}" fill="{CO2}"/>'
    surprised = t >= P4 + 1.3
    for sgn in (-1, 1):
        ex, ey = HX + sgn * 90, HY + 40
        o += f'<ellipse cx="{ex}" cy="{ey}" rx="52" ry="{62 if surprised else 46}" fill="{WH}" stroke="{K}" stroke-width="8"/>'
        o += f'<circle cx="{ex - 20}" cy="{ey + 4}" r="20" fill="{K}"/>'
        if not surprised:  # grimmige Brauen
            o += f'<path d="M{ex - 60},{ey - 70} L{ex + 50},{ey - 50 + sgn * 0}" stroke="{K}" stroke-width="12" stroke-linecap="round" transform="rotate({sgn * 12} {ex} {ey - 60})"/>'
    if surprised:
        o += f'<ellipse cx="{HX}" cy="{HY + 150}" rx="30" ry="36" fill="{K}"/>'
    else:
        o += f'<path d="M{HX - 50},{HY + 150} q50,-30 100,0" stroke="{K}" stroke-width="10" fill="none" stroke-linecap="round"/>'
    return o + '</g>'


def desk(t):
    o = f'<rect x="40" y="1130" width="560" height="50" rx="10" fill="{YE}" stroke="{K}" stroke-width="8"/>'
    o += f'<rect x="90" y="1180" width="34" height="170" fill="{K}"/><rect x="520" y="1180" width="34" height="170" fill="{K}"/>'
    o += f'<rect x="400" y="980" width="170" height="120" rx="10" fill="{K}"/><rect x="415" y="995" width="140" height="90" rx="6" fill="#B8FFF7"/>'
    o += f'<rect x="470" y="1100" width="30" height="30" fill="{K}"/>'
    return o


def figure(t):
    free = t >= P4 + 1.5
    up = ease((t - P4 - 1.5) / .4) if free else 0
    x = PX - 40 * up; y = PY - 70 * up
    o = f'<rect x="{x - 75:.0f}" y="{y - 20:.0f}" width="150" height="190" rx="48" fill="{SH}" stroke="{K}" stroke-width="8"/>'
    o += f'<circle cx="{x:.0f}" cy="{y - 90:.0f}" r="72" fill="{SKIN}" stroke="{K}" stroke-width="8"/>'
    o += f'<path d="M{x - 70:.0f},{y - 110:.0f} Q{x:.0f},{y - 210:.0f} {x + 70:.0f},{y - 110:.0f} Q{x + 10:.0f},{y - 140:.0f} {x - 70:.0f},{y - 110:.0f}" fill="{K}"/>'
    if free:  # Arme hoch, erleichtert
        for sgn in (-1, 1):
            o += f'<path d="M{x + sgn * 60:.0f},{y + 10:.0f} l{sgn * 60},{-140 * up - 20:.0f}" stroke="{K}" stroke-width="30" stroke-linecap="round"/>'
            o += f'<path d="M{x + sgn * 60:.0f},{y + 10:.0f} l{sgn * 60},{-140 * up - 20:.0f}" stroke="{SH}" stroke-width="18" stroke-linecap="round"/>'
        o += f'<path d="M{x - 30:.0f},{y - 70:.0f} q30,30 60,0" stroke="{K}" stroke-width="8" fill="none" stroke-linecap="round"/>'
        for sgn in (-1, 1):
            o += f'<path d="M{x + sgn * 26 - 12:.0f},{y - 100:.0f} q12,-14 24,0" stroke="{K}" stroke-width="7" fill="none"/>'
    else:
        for sgn in (-1, 1):
            o += f'<circle cx="{x + sgn * 26:.0f}" cy="{y - 98:.0f}" r="13" fill="{WH}" stroke="{K}" stroke-width="5"/><circle cx="{x + sgn * 26:.0f}" cy="{y - 98:.0f}" r="5" fill="{K}"/>'
        o += f'<ellipse cx="{x:.0f}" cy="{y - 55:.0f}" rx="14" ry="10" fill="{K}"/>'
    return o


def tag(x, y, s, p, rot):
    w = 40 + len(s) * 25
    sc = .6 + .4 * p
    o = f'<g transform="translate({x} {y}) rotate({rot}) scale({sc:.2f})" opacity="{min(1, p * 2):.2f}">'
    o += f'<rect x="{-w / 2:.0f}" y="-40" width="{w:.0f}" height="76" rx="12" fill="{WH}" stroke="{K}" stroke-width="7"/>'
    o += txt(0, 14, s, 44, K, 800, "middle", 1, "Montserrat") + '</g>'
    return o


TAGPOS = [(300, 1180 - 520, -4), (330, 1180 - 410, 3), (360, 1180 - 630, -2)]


def caption(t, st, a, b=None, cb=CO2):
    if t < st: return ""
    p = ease((t - st) / .15)
    h = 200 if b else 130
    o = f'<g opacity="{p:.2f}"><rect x="50" y="1270" width="980" height="{h}" rx="24" fill="{WH}" stroke="{K}" stroke-width="8"/>'
    o += txt(540, 1355, a, 64, K, 800, "middle", 1, "Montserrat")
    if b: o += txt(540, 1430, b, 64, cb, 800, "middle", 1, "Montserrat")
    return o + '</g>'


def draw(t):
    sh = ""
    for t0, dd, a in ((0, .5, 26), (WENDE, .35, 22)):
        if t0 <= t < t0 + dd:
            k = (1 - (t - t0) / dd) * a
            sh = f'translate({k * math.sin(t * 90):.1f} {k * math.cos(t * 77):.1f})'
    o = f'<g transform="{sh}">' + office(t) + arms(t, False) + head(t) + desk(t) + figure(t) + arms(t, True)
    if t < L1:
        if t < .9:
            o += burst(760, 470, 480, 330, 14, YE, t * .4)
        sc = 1 + .2 * max(0, 1 - t / .2)
        o += f'<g transform="translate(540 330) scale({sc:.3f}) translate(-540 -330)">'
        o += comic(540, 290, "KRAKE", 170, YE, sw=16) + comic(540, 430, "IM BÜRO!", 140, WH, sw=15, rot=-3) + '</g>'
        o += comic(820, 600, "PLATSCH!", 80, WH, "Archivo Black", rot=8, op=max(0, 1 - t / 1.0))
    elif t < WENDE:
        for st, i, s in LABELS:
            if t >= st:
                x, y, r = TAGPOS[i]
                o += tag(x, y, s, ease((t - st) / .2), r)
        if t < L2:
            o += caption(t, L1, "Jeder Arm ein Grund,", "noch zu bleiben.")
        else:
            o += caption(t, L2, "Und du denkst:", "«Jetzt grad nicht.»")
    elif t < END:
        if t < WENDE + .1:
            o += f'<rect width="1080" height="1920" fill="{WH}" opacity="{1 - (t - WENDE) / .1:.2f}"/>'
        k = 1 + .25 * max(0, 1 - (t - WENDE) / .2)
        if t < P4:
            o += f'<g transform="translate(540 330) scale({k:.3f}) translate(-540 -330)">'
            o += comic(540, 300, "KEIN ARM IST", 124, WH, sw=13) + comic(540, 440, "EIN VERTRAG.", 124, YE, sw=13) + '</g>'
            o += caption(t, WENDE + .3, "Es sind Gewohnheiten.", "Keine Fesseln.")
        else:
            o += comic(540, 330, "LÖS EINEN", 130, YE, sw=13) + comic(540, 460, "NACH DEM ANDERN.", 100, WH, sw=12)
            o += caption(t, P4, "Mit Plan,", "Abend für Abend.")
            for i in range(4):
                tr = ARMS[i][3]
                if tr <= t < tr + .5:
                    x, y = ARMS[i][1]
                    o += comic(x + 60, y - 40, "PLOPP", 54, WH, "Archivo Black", op=1 - (t - tr) / .5, rot=-10)
    o += '</g>'
    if t >= END:
        p = ease((t - END) / .3)
        o += f'<rect width="1080" height="1920" fill="{YE}" opacity="{p * .96:.2f}"/>'
        sc = .85 + .15 * p
        o += f'<g transform="translate(540 600) scale({sc:.3f}) translate(-540 -600)" opacity="{p:.2f}">'
        o += comic(540, 560, "WELCHER ARM", 140, WH, sw=14) + comic(540, 720, "HÄLT DICH?", 150, CO, sw=14) + '</g>'
        o += show(t, END + .4, 540, 880, "Schick es der Person,", 56, K, 800, "middle", "Montserrat", .2)
        o += show(t, END + .4, 540, 955, "die gerade festhängt.", 56, K, 800, "middle", "Montserrat", .2)
        o += show(t, END + .6, 540, 1150, "4 Wochen, 4 Abende: ab 1.1.", 56, K, 800, "middle", "Montserrat", .2)
        o += show(t, END + .6, 540, 1230, "Kommentiere FAHRKARTE.", 60, CO2, 800, "middle", "Montserrat", .2)
    o += comic(540, 1530, "@gleis.wechsel", 40, WH, "Montserrat", sw=7)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, AQ)
    sfx = [(0, mix.boom(1.0, .8), 1), (0, mix.noise(.8, .7, 4), 1), (.1, mix.whoosh(.5, .5), 1),
           (.35, mix.square(300, 90, .35, .25), .8)]  # Platscher und Schlürfen
    for st, _, _ in LABELS:
        sfx += [(st, mix.square(900, 300, .12, .25), 1)]  # Saugnapf
    sfx += [(L2, mix.square(240, 180, .25, .15), 1)]
    sfx += [(WENDE - .8, mix.riser(.8, .3), 1), (WENDE, mix.boom(.9, .7), 1), (WENDE + .1, mix.whoosh(.4, .4), 1)]
    for i in range(4):
        sfx += [(ARMS[i][3], mix.square(200, 1200, .1, .28), 1)]  # Plopp
    sfx += [(P4 + 1.5, mix.arp([523, 659, 784], .09, .22), 1), (END, mix.boom(.7, .5), 1), (END + .6, mix.ping(1320, .35, .3), 1)]
    mix.finish(NAME, DUR, "house", WENDE, sfx, out)
