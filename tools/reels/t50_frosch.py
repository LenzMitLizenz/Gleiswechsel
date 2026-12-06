"""t50 Der Frosch kocht: Schock-Hook (A), Look V2 Comic-Szene (Türkis / Creme / Knallorange / Froschgrün).
Erster Frame: ein Comic-Frosch sitzt in einem brodelnden Topf, «DER FROSCH KOCHT!».
Zurückspulen: drei Jahre früher war es lauwarm. Jede Kleinigkeit (+1 Projekt, «kurze Frage»,
Ferien verschoben) dreht die Hitze hoch, der Frosch sagt jedes Mal «Geht schon.».
Wende: Langsam heiss merkt man nicht. Auflösung: früh merken, dann mit Plan raus (der Frosch hüpft auf
eine Matte «PLAN», niemand wird verletzt). Keine Kündigungsaufforderung, keine Beschämung.
Trend-Check 6.12. abends nicht möglich (vidIQ-Guthaben leer), Muster aus früheren Läufen: absurder Kontrast im ersten Frame.
Beat: phonk aus tools/beats.py, Drop auf der Wende (7.1 s), davor eigene Comic-Effekte.
Aufruf: python3 t50_frosch.py [zielordner]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t50_frosch"; DUR = 15.9
TU = "#16BFB0"; TU2 = "#12A89B"; CR = "#FFF3DA"; OR = "#FF6A13"; YE = "#FFD21F"; FG = "#6BD43A"; FG2 = "#3E9E1F"
K = "#14201E"; WH = "#FFFFFF"; RD = "#E8322B"; BL = "#3B82F6"; PT = "#E25A3C"; PT2 = "#B8402A"
REW = 1.8; P1 = 2.1; P2 = 4.1; P3 = 6.1; WENDE = 8.1; JUMP = 10.1; END = 12.3
TAGS = [(P2, "+1 Projekt"), (P2 + .6, "+ «Kurze Frage»"), (P3, "Ferien verschoben")]
PHASES = [(P1, P2, "Gemütlich.", "Vor drei Jahren: lauwarm."),
          (P2, P3, "Geht schon.", None),
          (P3, WENDE, "Geht schon...", None)]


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


def temp(t):
    if t < REW: return 96
    if t < P1: return 96 - 74 * ease((t - REW) / .3)
    if t < P2: return 22
    if t < P3: return 22 + 25 * ease((t - P2) / .4)
    if t < WENDE: return 47 + 33 * ease((t - P3) / .4) + 10 * (t - P3) / (WENDE - P3)
    return 90


def tcol(v):
    a = max(0, min(1, (v - 20) / 70))
    c1 = (59, 130, 246); c2 = (232, 50, 43)
    return "#%02X%02X%02X" % tuple(int(c1[i] + (c2[i] - c1[i]) * a) for i in range(3))


def kitchen(t):
    o = f'<rect width="1080" height="1220" fill="{TU}"/>'
    for y in range(0, 1220, 120):
        for x in range(0, 1080, 120):
            if (x // 120 + y // 120) % 2 == 0:
                o += f'<rect x="{x}" y="{y}" width="120" height="120" fill="{TU2}"/>'
    o += f'<rect x="0" y="1200" width="1080" height="720" fill="{CR}"/>'
    o += f'<line x1="0" y1="1200" x2="1080" y2="1200" stroke="{K}" stroke-width="8"/>'
    o += f'<rect x="170" y="1170" width="720" height="40" rx="10" fill="#3A4644" stroke="{K}" stroke-width="7"/>'
    return o


def flames(t, v):
    o = ""
    n = 7
    h = 20 + 40 * (v - 20) / 70
    for i in range(n):
        x = 270 + i * 80
        hh = h * (1 + .25 * math.sin(t * 25 + i * 1.7))
        o += f'<path d="M{x - 26},1172 Q{x},{1172 - hh * 2:.0f} {x + 26},1172 Z" fill="{OR}" stroke="{K}" stroke-width="5"/>'
        o += f'<path d="M{x - 12},1172 Q{x},{1172 - hh:.0f} {x + 12},1172 Z" fill="{YE}"/>'
    return o


def steam(t, v):
    a = max(0, (v - 30) / 60)
    if a <= 0: return ""
    o = ""
    for i in range(5):
        x = 300 + i * 110; ph = (t * .9 + i * .23) % 1
        y0 = 760 - ph * 260
        o += f'<path d="M{x},{y0 + 120:.0f} q30,-40 0,-80 q-30,-40 0,-80" stroke="{WH}" stroke-width="16" fill="none" stroke-linecap="round" opacity="{a * (1 - ph) * .9:.2f}"/>'
    return o


def frog(t, v, x=525, y=850, sc=1.0, happy=False):
    o = f'<g transform="translate({x} {y}) scale({sc:.3f}) translate(-525 -850)">'
    o += f'<ellipse cx="525" cy="870" rx="160" ry="105" fill="{FG}" stroke="{K}" stroke-width="9"/>'
    for sgn in (-1, 1):
        ex = 525 + sgn * 78
        o += f'<circle cx="{ex}" cy="772" r="58" fill="{FG}" stroke="{K}" stroke-width="9"/>'
        o += f'<circle cx="{ex}" cy="770" r="38" fill="{WH}" stroke="{K}" stroke-width="5"/>'
        if happy:
            o += f'<path d="M{ex - 22},774 q22,-24 44,0" stroke="{K}" stroke-width="9" fill="none" stroke-linecap="round"/>'
        else:
            pr = 14 + 8 * max(0, (v - 50) / 40)
            o += f'<circle cx="{ex + sgn * 4}" cy="772" r="{pr:.0f}" fill="{K}"/>'
    hot = max(0, (v - 35) / 55)
    o += f'<ellipse cx="420" cy="880" rx="34" ry="20" fill="{RD}" opacity="{hot * .7:.2f}"/><ellipse cx="630" cy="880" rx="34" ry="20" fill="{RD}" opacity="{hot * .7:.2f}"/>'
    if happy or v < 30:
        o += f'<path d="M455,895 q70,45 140,0" stroke="{K}" stroke-width="9" fill="none" stroke-linecap="round"/>'
    else:
        wob = 6 * math.sin(t * 30) * hot
        o += f'<path d="M460,905 q35,{-14 + wob:.0f} 65,0 q35,{14 - wob:.0f} 65,0" stroke="{K}" stroke-width="9" fill="none" stroke-linecap="round"/>'
    if v > 40 and not happy:  # Schweisstropfen
        for i, (dx, dy) in enumerate(((-170, -40), (170, -10), (-150, 40))):
            if v > 40 + i * 15:
                yy = 800 + dy + (t * 120 + i * 40) % 60
                o += f'<path d="M{525 + dx},{yy:.0f} q-16,26 0,36 q16,-10 0,-36 Z" fill="#9BE7FF" stroke="{K}" stroke-width="4"/>'
    return o + '</g>'


def pot(t, v):
    o = f'<rect x="230" y="880" width="590" height="250" rx="34" fill="{PT}" stroke="{K}" stroke-width="10"/>'
    o += f'<rect x="270" y="910" width="40" height="190" rx="18" fill="#F08A6E" opacity=".7"/>'
    for sgn, xx in ((-1, 200), (1, 850)):
        o += f'<rect x="{xx - 40 if sgn < 0 else xx - 10}" y="930" width="50" height="34" rx="12" fill="{PT2}" stroke="{K}" stroke-width="7"/>'
    o += f'<rect x="200" y="858" width="650" height="44" rx="16" fill="{PT2}" stroke="{K}" stroke-width="9"/>'
    # Blasen am Topfrand
    if v > 40:
        r = random.Random(int(t * 10))
        for i in range(int((v - 40) / 8)):
            bx = r.randint(250, 800); br = r.randint(10, 22)
            o += f'<circle cx="{bx}" cy="{850 - r.randint(0, 20)}" r="{br}" fill="#BDEFFF" stroke="{K}" stroke-width="5"/>'
    return o


def thermo(t, v, op=1):
    if op <= 0: return ""
    o = f'<g opacity="{op:.2f}">'
    o += f'<rect x="950" y="380" width="70" height="620" rx="35" fill="{WH}" stroke="{K}" stroke-width="8"/>'
    h = 560 * (v - 10) / 90
    o += f'<rect x="966" y="{990 - h:.0f}" width="38" height="{h:.0f}" rx="19" fill="{tcol(v)}"/>'
    o += f'<circle cx="985" cy="1040" r="58" fill="{tcol(v)}" stroke="{K}" stroke-width="8"/>'
    for i in range(6):
        o += f'<line x1="950" y1="{460 + i * 90}" x2="975" y2="{460 + i * 90}" stroke="{K}" stroke-width="5"/>'
    o += comic(985, 345, f"{int(v)}°", 62, tcol(v) if v > 30 else WH, sw=8)
    return o + '</g>'


def tag(x, y, s, p, rot):
    w = 70 + len(s) * 27
    o = f'<g opacity="{p:.2f}" transform="rotate({rot} {x} {y}) translate({x} {y}) scale({.7 + .3 * p:.3f}) translate({-x} {-y})">'
    o += f'<rect x="{x}" y="{y - 62}" width="{w}" height="86" rx="10" fill="{YE}" stroke="{K}" stroke-width="7"/>'
    o += txt(x + w / 2, y, s, 48, K, 800, "middle", 1, "Montserrat") + '</g>'
    return o


def bubble(x, y, s, p):
    w = 80 + len(s) * 30
    o = f'<g opacity="{p:.2f}"><rect x="{x}" y="{y - 70}" width="{w}" height="100" rx="40" fill="{WH}" stroke="{K}" stroke-width="7"/>'
    o += f'<polygon points="{x + 40},{y + 26} {x + 90},{y + 26} {x + 20},{y + 90}" fill="{WH}" stroke="{K}" stroke-width="7" stroke-linejoin="round"/>'
    o += f'<rect x="{x + 36}" y="{y + 18}" width="58" height="12" fill="{WH}"/>'
    o += txt(x + w / 2, y + 2, s, 50, K, 800, "middle", 1, "Montserrat") + '</g>'
    return o


def caption(t, st, a, b=None, cb=OR):
    if t < st: return ""
    p = ease((t - st) / .15)
    h = 190 if b else 120
    o = f'<g opacity="{p:.2f}"><rect x="50" y="1260" width="980" height="{h}" rx="24" fill="{WH}" stroke="{K}" stroke-width="8"/>'
    o += txt(540, 1340, a, 62, K, 800, "middle", 1, "Montserrat")
    if b: o += txt(540, 1415, b, 62, cb, 800, "middle", 1, "Montserrat")
    return o + '</g>'


def rewind(t):
    """VHS-Rückspul-Look zwischen Hook und Rückblende"""
    if not (REW <= t < P1 + .1): return ""
    o = ""
    r = random.Random(int(t * 60))
    for i in range(6):
        y = r.randint(200, 1700)
        o += f'<rect x="0" y="{y}" width="1080" height="{r.randint(6, 26)}" fill="{WH}" opacity=".55"/>'
    for i in range(2):
        x = 330 + i * 120
        o += f'<polygon points="{x + 110},620 {x + 110},800 {x},710" fill="{WH}" stroke="{K}" stroke-width="8"/>'
    return o


def draw(t):
    v = temp(t)
    sh = ""
    if t < .5 or WENDE <= t < WENDE + .35:
        t0 = 0 if t < .5 else WENDE
        k = (1 - (t - t0) / (.5 if t0 == 0 else .35)) * 22
        sh = f'translate({k * math.sin(t * 90):.1f} {k * math.cos(t * 77):.1f})'
    o = f'<g transform="{sh}">' + kitchen(t) + steam(t, v)
    thop = 1 if t < JUMP else max(0, 1 - (t - JUMP) / .3)
    o += thermo(t, v, thop)
    if t < JUMP:
        o += frog(t, v)
    else:
        p = ease((t - JUMP) / .55)
        x = 525 + (975 - 525) * p; y = 850 + (1130 - 850) * p - 420 * math.sin(math.pi * min(1, (t - JUMP) / .55))
        o += f'<rect x="880" y="1112" width="190" height="84" rx="18" fill="{FG2}" stroke="{K}" stroke-width="8"/>'
        o += frog(t, 30, x, y - 75, 1 - .45 * p, happy=t > JUMP + .55)
        o += txt(975, 1182, "PLAN", 50, WH, 400, "middle", 1, "Anton")
    o += pot(t, v) + flames(t, v)
    if t < REW:
        o += burst(470, 440, 450, 360, 14, YE, t * .3)
        o += comic(470, 420, "DER FROSCH", 140, WH)
        o += comic(470, 560, "KOCHT!", 140, RD, rot=-3)
    elif t < P1:
        o += rewind(t)
    elif t < WENDE:
        for i, (st, s) in enumerate(TAGS):
            if t >= st:
                o += tag(60, 360 + i * 118, s, ease((t - st) / .2), (-3, 2, -2)[i])
        for st, en, b, cap in PHASES:
            if st <= t < en:
                o += bubble(500, 690, b, ease((t - st) / .15))
                if cap: o += caption(t, st, cap)
    elif t < END:
        if t < WENDE + .12:
            o += f'<rect width="1080" height="1920" fill="{WH}" opacity="{1 - (t - WENDE) / .12:.2f}"/>'
        k = 1 + .25 * max(0, 1 - (t - WENDE) / .2)
        if t < JUMP:
            o += f'<g transform="translate(540 420) scale({k:.3f}) translate(-540 -420)">' + comic(540, 370, "LANGSAM HEISS", 125, YE, sw=13) + comic(540, 510, "MERKT MAN NICHT.", 112, WH, sw=12) + '</g>'
        else:
            o += comic(540, 420, "MERK ES FRÜH.", 130, YE, sw=13)
            o += caption(t, JUMP, "Dann mit Plan raus.")
    else:
        p = ease((t - END) / .3)
        o += f'<rect width="1080" height="1920" fill="{OR}" opacity="{p * .97:.2f}"/>'
        o += comic(540, 520, "Wem wird es", 118, WH, op=p)
        o += comic(540, 655, "langsam zu warm?", 118, YE, op=p)
        o += show(t, END + .5, 540, 840, "Schick es weiter.", 62, K, 800, "middle", "Montserrat", .2)
        o += show(t, END + .8, 540, 1080, "Kommentiere FAHRKARTE.", 64, WH, 800, "middle", "Montserrat", .2)
    o += '</g>'
    o += comic(540, 1530, "@gleis.wechsel", 40, WH, "Montserrat", sw=7)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, TU, "")
    sfx = [(0, mix.boom(1.0, .8), 1), (0, mix.noise(1.2, .35, 2.5), 1), (.1, mix.square(900, 300, .35, .2), 1)]
    sfx += [(REW, mix.square(300, 2400, .3, .18), 1), (REW + .3, mix.whoosh(.3, .3), 1)]  # Rückspulen
    for st, _ in TAGS: sfx += [(st, mix.blip(520, .06, .25), 1), (st + .07, mix.blip(780, .06, .25), 1)]
    for st, _, _, _ in PHASES: sfx.append((st + .1, mix.square(400, 240, .12, .2), .9))  # Quaken
    sfx += [(WENDE - .8, mix.riser(.8, .3), 1), (WENDE, mix.boom(.9, .7), 1),
            (JUMP, mix.square(300, 1200, .35, .22), 1), (JUMP + .55, mix.ping(1320, .4, .35), 1),
            (END, mix.arp([523, 659, 784, 1046], .08, .25), 1)]
    mix.finish(NAME, DUR, "phonk", WENDE, sfx, out)
