"""t33 Prio-Rad: Wiedererkennung/Humor (B), Look V4 Fake-Interface Spielshow-Glücksrad (Pink/Knallgelb/Schwarz).
Alles ist dringend, also entscheidet das Rad. Jedes Feld ist irgendeine Form von dringend.
Ohne Ton (Musik wird beim Posten in Instagram gewählt, Entscheid 6.12.).
Aufruf: python3 t33_priorad.py [zielordner]"""
import sys, os, math, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t33_priorad"; DUR = 16.0
P = "#FF2E93"; Y = "#FFE600"; K = "#111111"; WH = "#FFFFFF"; PD = "#C2126B"
CX, CY, R = 540, 1000, 340
SEG = ["DRINGEND", "SEHR DRINGEND", "ASAP", "BIS GESTERN", "PRIO 1", "PRIO 1A", "CHEF FRAGT", "DRINGEND!!"]
COLS = [Y, WH, K, Y, WH, K, Y, WH]
TCOL = {Y: K, WH: K, K: Y}
WIN = 3
R_FINAL = 360 * 5 - (WIN * 45 + 22.5)
T0, T1 = 0.9, 6.2


def pt(a, r):
    return CX + r * math.sin(math.radians(a)), CY - r * math.cos(math.radians(a))


def rot(t):
    if t < T0: return -8 * math.sin(t * 3)  # leichtes Wackeln vor dem Dreh
    p = min(1, (t - T0) / (T1 - T0))
    return R_FINAL * (1 - (1 - p) ** 4)


def wheel(t, hl=False):
    a = rot(t)
    o = f'<circle cx="{CX}" cy="{CY}" r="{R + 30}" fill="{K}"/>'
    for i in range(16):
        x, y = pt(i * 22.5, R + 15)
        on = int(t * 6 + i) % 2 == 0
        o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="8" fill="{Y if on else WH}"/>'
    o += f'<g transform="rotate({a:.2f} {CX} {CY})">'
    for i, s in enumerate(SEG):
        a0, a1 = i * 45, (i + 1) * 45
        x0, y0 = pt(a0, R); x1, y1 = pt(a1, R)
        fill = COLS[i]
        if hl and i == WIN and int(t * 8) % 2 == 0: fill = P
        o += f'<path d="M{CX} {CY} L{x0:.1f} {y0:.1f} A{R} {R} 0 0 1 {x1:.1f} {y1:.1f} Z" fill="{fill}" stroke="{K}" stroke-width="5"/>'
        c = i * 45 + 22.5
        tc = TCOL[COLS[i]] if fill == COLS[i] else WH
        fs = 40 if len(s) <= 10 else 33
        o += f'<g transform="rotate({c - 90:.1f} {CX} {CY})">' + txt(CX + R - 26, CY + 14, s, fs, tc, 400, "end", 1, "Anton") + '</g>'
    o += '</g>'
    o += f'<circle cx="{CX}" cy="{CY}" r="62" fill="{P}" stroke="{K}" stroke-width="8"/>'
    o += txt(CX, CY + 16, "PRIO", 42, WH, 400, "middle", 1, "Anton")
    # Zeiger oben
    wob = 0
    if T0 < t < T1:
        sp = (1 - min(1, (t - T0) / (T1 - T0))) ** 3
        wob = -14 * sp * abs(math.sin(math.radians(rot(t) * 4)))
    o += (f'<g transform="rotate({wob:.1f} {CX} {CY - R - 40})"><path d="M{CX - 40} {CY - R - 70} L{CX + 40} {CY - R - 70} L{CX} {CY - R + 20} Z" '
          f'fill="{P}" stroke="{K}" stroke-width="7"/></g>')
    return o


def chrome(t):
    o = f'<rect x="250" y="250" width="580" height="64" rx="32" fill="{K}"/>'
    o += f'<circle cx="290" cy="282" r="12" fill="{Y if int(t * 2) % 2 == 0 else P}"/>'
    o += txt(560, 294, "PRIO-RAD · RUNDE 47", 34, WH, 400, "middle", 1, "Anton", 2)
    return o


def button(t):
    pressed = 0.55 <= t < 0.95
    dy = 8 if pressed else 0
    o = f'<rect x="330" y="{1388}" width="420" height="96" rx="48" fill="{K}"/>'
    o += f'<rect x="330" y="{1378 + dy}" width="420" height="96" rx="48" fill="{Y}" stroke="{K}" stroke-width="6"/>'
    o += txt(540, 1442 + dy, "DREHEN", 52, K, 400, "middle", 1, "Anton", 4)
    return o


def confetti(t, st):
    o = ""
    cols = [Y, WH, K, P]
    for i in range(26):
        x = (i * 97) % 1080
        y = 200 + ((t - st) * (300 + (i * 37) % 200) + (i * 53) % 400)
        a = (t * 200 + i * 30) % 360
        o += f'<rect x="{x}" y="{y:.0f}" width="22" height="12" fill="{cols[i % 4]}" stroke="{K}" stroke-width="2" transform="rotate({a:.0f} {x + 11} {y + 6:.0f})"/>'
    return o


def draw(t):
    o = ""
    if t < 11.0:
        o += chrome(t)
        o += txt(540, 450, "Alles ist dringend.", 112, K, 400, "middle", 1, "Anton")
        o += txt(540, 535, "Also entscheidet das Rad.", 54, WH, 800, "middle", 1, "Inter Display")
        o += wheel(t, t >= T1)
        o += button(t)
        if t >= T1:
            p = ease((t - T1) / .3)
            if t < 8.6:
                o += f'<rect x="60" y="{900 - 40 * (1 - p):.0f}" width="960" height="220" rx="28" fill="{K}" opacity="{p:.2f}" stroke="{Y}" stroke-width="6"/>'
                o += show(t, T1, 540, 970, "Ergebnis:", 48, WH, 700, "middle", "Inter Display")
                o += show(t, T1 + .1, 540, 1080, "BIS GESTERN", 120, Y, 400, "middle", "Anton")
            else:
                o += confetti(t, 8.6)
                o += f'<rect x="60" y="880" width="960" height="250" rx="28" fill="{Y}" stroke="{K}" stroke-width="8"/>'
                o += show(t, 8.6, 540, 965, "Dein Gewinn:", 50, K, 800, "middle", "Inter Display")
                o += show(t, 8.7, 540, 1080, "2 NEUE TICKETS", 112, P, 400, "middle", "Anton")
    elif t < 13.4:
        o += f'<rect width="1080" height="1920" fill="{Y}"/>'
        o += show(t, 11.0, 540, 820, "Wenn alles Prio 1 ist,", 92, K, 400, "middle", "Anton")
        o += show(t, 11.4, 540, 960, "ist nichts Prio 1.", 92, P, 400, "middle", "Anton")
    else:
        o += f'<rect width="1080" height="1920" fill="{K}"/>'
        o += show(t, 13.4, 540, 820, "Schick das der Person", 76, WH, 900, "middle", "Inter Display")
        o += show(t, 13.5, 540, 920, "mit 40 offenen Tickets.", 76, Y, 900, "middle", "Inter Display")
    hc = WH if t >= 13.4 else K
    if t < 11.0: hc = WH
    o += txt(540, 1540, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, P)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
