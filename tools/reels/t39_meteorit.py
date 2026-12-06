"""t39 Meteorit: Schock-Hook (A), Look V2 Comic-Szene (Nachtviolett / Orange / Creme).
Ein Comic-Meteorit rast auf ein Bürogebäude zu, die Figur am Fenster denkt: «Bitte vor dem 9-Uhr-Meeting.»
Der Meteorit stoppt kurz vor dem Dach und fliegt zurück, niemand wird getroffen.
Metapher: Wenn dich sogar ein Weltuntergang erleichtert, ist vielleicht nicht die Welt das Problem.
Ton: eigene Effektspur, keine Musik (Entscheid 6.12., Musik beim Posten wählen).
Aufruf: python3 t39_meteorit.py [zielordner]"""
import sys, os, math, shutil, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t39_meteorit"; DUR = 15.5
NV = "#25124A"; V2 = "#3B1F6E"; OR = "#FF7A1A"; YE = "#FFD23F"; CR = "#FFF4E2"; K = "#1A1026"; WH = "#FFFFFF"; R = "#FF3B3B"
random.seed(4)
STARS = [(random.uniform(0, 1080), random.uniform(0, 820), random.uniform(2, 5)) for _ in range(60)]
STOP = 3.4; BACK = 4.8; GONE = 5.8
A = (980, 560); B = (735, 765)  # Startpunkt und Stopp des Meteoriten


def meteor_pos(t):
    if t < STOP:
        p = 1 - (1 - t / STOP) ** 1.6
    elif t < BACK:
        p = 1.0
    else:
        q = ease((t - BACK) / (GONE - BACK))
        return B[0] + (1300 - B[0]) * q, B[1] + (200 - B[1]) * q, max(0, 1 - q)
    return A[0] + (B[0] - A[0]) * p, A[1] + (B[1] - A[1]) * p, p


def meteor(t):
    x, y, p = meteor_pos(t)
    if t >= GONE: return ""
    r = 95 + 30 * p
    ang = math.atan2(A[1] - B[1], A[0] - B[0])
    o = ""
    # Flammenschweif (drei Zungen)
    for k, (c, ln, wd) in enumerate(((OR, 3.4, 1.0), (YE, 2.6, .66), (WH, 1.7, .33))):
        tip_x = x + math.cos(ang) * r * ln; tip_y = y + math.sin(ang) * r * ln
        nx, ny = -math.sin(ang) * r * wd, math.cos(ang) * r * wd
        wob = 10 * math.sin(t * 30 + k)
        o += (f'<polygon points="{x + nx:.0f},{y + ny:.0f} {tip_x + wob:.0f},{tip_y - wob:.0f} {x - nx:.0f},{y - ny:.0f}" '
              f'fill="{c}" stroke="{K}" stroke-width="{6 if k == 0 else 0}" stroke-linejoin="round"/>')
    o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="#8A5A44" stroke="{K}" stroke-width="8"/>'
    for dx, dy, cr in ((-.3, -.2, .22), (.25, .15, .18), (-.05, .4, .12)):
        o += f'<circle cx="{x + dx * r:.0f}" cy="{y + dy * r:.0f}" r="{cr * r:.0f}" fill="#6B4030" stroke="{K}" stroke-width="5"/>'
    return o


def building(t, glow):
    o = f'<rect x="0" y="1600" width="1080" height="320" fill="{K}"/>'
    o += f'<rect x="150" y="900" width="780" height="700" fill="{V2}" stroke="{K}" stroke-width="10"/>'
    o += f'<rect x="130" y="880" width="820" height="40" fill="{K}"/>'
    for row in range(2):
        for col in range(4):
            if row == 0 and col in (1, 2): continue
            x = 200 + col * 180; y = 960 + row * 190
            o += f'<rect x="{x}" y="{y}" width="120" height="130" fill="#1B0E36" stroke="{K}" stroke-width="6"/>'
    # grosses, beleuchtetes Fenster mit Figur
    o += f'<rect x="380" y="960" width="320" height="230" fill="{YE}" stroke="{K}" stroke-width="8"/>'
    o += f'<circle cx="540" cy="1080" r="46" fill="{CR}" stroke="{K}" stroke-width="7"/>'
    o += f'<circle cx="524" cy="1074" r="6" fill="{K}"/><circle cx="556" cy="1074" r="6" fill="{K}"/>'
    o += f'<path d="M520,1102 Q540,1094 560,1102" stroke="{K}" stroke-width="6" fill="none" stroke-linecap="round"/>'
    o += f'<rect x="470" y="1140" width="140" height="50" fill="#5A6B8C" stroke="{K}" stroke-width="6"/>'
    if glow > 0:
        o += f'<rect width="1080" height="1920" fill="{OR}" opacity="{.08 + .12 * glow:.2f}"/>'
    return o


def bubble(t, st):
    if t < st: return ""
    p = ease((t - st) / .25)
    o = f'<g opacity="{p:.2f}">'
    o += f'<circle cx="430" cy="930" r="14" fill="{WH}" stroke="{K}" stroke-width="5"/>'
    o += f'<circle cx="390" cy="880" r="22" fill="{WH}" stroke="{K}" stroke-width="5"/>'
    o += f'<ellipse cx="300" cy="740" rx="250" ry="120" fill="{WH}" stroke="{K}" stroke-width="7"/>'
    o += txt(300, 728, "Bitte vor dem", 46, K, 800, "middle", 1, "Inter Display")
    o += txt(300, 784, "9-Uhr-Meeting.", 46, K, 800, "middle", 1, "Inter Display")
    return o + '</g>'


def draw(t):
    o = ""
    if t < GONE + .4:
        o += f'<rect width="1080" height="1920" fill="{NV}"/>'
        for x, y, r in STARS: o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="{CR}" opacity=".7"/>'
        frozen = STOP <= t < BACK
        glow = meteor_pos(t)[2] * (1 if not frozen else .6)
        shake = 0 if frozen or t > BACK else 10 * meteor_pos(t)[2]
        random.seed(int(t * 30))
        dx, dy = random.uniform(-shake, shake), random.uniform(-shake, shake)
        o += f'<g transform="translate({dx:.1f},{dy:.1f})">' + building(t, glow) + meteor(t) + '</g>'
        o += bubble(t, 1.1)
        # Kopfzeile
        o += f'<rect x="60" y="250" width="960" height="190" rx="12" fill="{OR}" stroke="{K}" stroke-width="8"/>'
        o += txt(540, 330, "EIN METEORIT", 84, K, 400, "middle", 1, "Anton")
        o += txt(540, 418, "RAST AUFS BÜRO.", 84, K, 400, "middle", 1, "Anton")
        if frozen:
            p = ease((t - STOP) / .15)
            o += f'<rect width="1080" height="1920" fill="{CR}" opacity="{.18 * p:.2f}"/>'
            o += f'<g transform="translate(860,560) rotate(-8) scale({.6 + .4 * p:.2f})">'
            o += f'<rect x="-170" y="-70" width="340" height="120" rx="10" fill="{WH}" stroke="{K}" stroke-width="7"/>'
            o += txt(0, 18, "MOMENT.", 76, R, 400, "middle", 1, "Anton") + '</g>'
        hc = WH
    elif t < 11.6:
        o += f'<rect width="1080" height="1920" fill="{CR}"/>'
        # Halbton-Punkte als Comic-Raster
        for gy in range(0, 1920, 60):
            for gx in range(0, 1080, 60):
                o += f'<circle cx="{gx + (30 if (gy // 60) % 2 else 0)}" cy="{gy}" r="5" fill="{OR}" opacity=".18"/>'
        st = GONE + .4
        o += show(t, st, 540, 640, "Wenn dich ein", 110, K, 400, "middle", "Anton", .2)
        o += show(t, st + .15, 540, 770, "Weltuntergang", 110, OR, 400, "middle", "Anton", .2)
        o += show(t, st + .3, 540, 900, "erleichtert ...", 110, K, 400, "middle", "Anton", .2)
        if t >= 8.9:
            p = ease((t - 8.9) / .2)
            o += f'<g transform="translate(540,1180) rotate(-2) scale({1.2 - .2 * p:.2f})" opacity="{p:.2f}">'
            o += f'<rect x="-470" y="-120" width="940" height="250" rx="16" fill="{NV}" stroke="{K}" stroke-width="8"/>'
            o += txt(0, -22, "ist vielleicht nicht", 72, WH, 400, "middle", 1, "Anton")
            o += txt(0, 76, "die Welt das Problem.", 72, YE, 400, "middle", 1, "Anton") + '</g>'
        hc = K
    else:
        o += f'<rect width="1080" height="1920" fill="{NV}"/>'
        o += show(t, 11.6, 540, 700, "Wer hat das auch", 104, WH, 400, "middle", "Anton", .2)
        o += show(t, 11.75, 540, 830, "schon gedacht?", 104, OR, 400, "middle", "Anton", .2)
        o += show(t, 12.2, 540, 1020, "Schick das deiner Montags-Person.", 52, CR, 600, "middle", "Inter Display", .2)
        hc = WH
    o += txt(540, 1520, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, NV)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
