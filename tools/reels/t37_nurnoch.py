"""t37 Nur noch bis ...: Wiedererkennung/Humor (B), Look Post-it-Monitor (Kork, Neon-Post-its, Bildschirm),
neue Variante von V4 Fake-Interface. Post-its kleben sich nacheinander an den Bildschirm, jedes verschiebt
das Ziel weiter. Ohne Ton (Musik wird beim Posten gewählt, Entscheid 6.12.).
Aufruf: python3 t37_nurnoch.py [zielordner]"""
import sys, os, math, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t37_nurnoch"; DUR = 15.0
CORK = "#C99A62"; DOT = "#B3824C"; MON = "#1E1E24"; SCR = "#2E3A4F"; K = "#111111"; WH = "#FFFFFF"
NOTES = [  # (Start, Zeile1, Zeile2, Farbe, x, y, Drehung)
    (0.0, "Nur noch bis", "Freitag.", "#FFF35C", 540, 760, -3),
    (2.0, "Nur noch bis", "zum Lohn.", "#FF8FD1", 330, 560, 5),
    (3.6, "Nur noch bis", "zu den Ferien.", "#7CF5A0", 760, 600, -6),
    (5.2, "Nur noch bis", "Silvester.", "#7FD8FF", 330, 1000, -4),
    (6.8, "Nur noch bis", "zum Bonus.", "#FFB45C", 760, 1010, 6),
    (8.4, "Nur noch bis", "2027.", "#FFF35C", 540, 830, 2),
]


def note(t, st, a, b, c, x, y, r, big=False):
    lt = t - st
    if lt < 0: return ""
    p = ease(lt / .22)
    sc = (1.5 - .5 * p) if st > 0 else 1.0
    s = 1.25 if big else 1.0
    o = f'<g transform="translate({x},{y}) rotate({r}) scale({sc * s:.3f})" opacity="{1 if st == 0 else min(1, .2 + p):.2f}">'
    o += f'<rect x="-196" y="-176" width="400" height="380" fill="#000" opacity=".22"/>'
    o += f'<rect x="-200" y="-190" width="400" height="380" fill="{c}"/>'
    o += f'<rect x="-200" y="-190" width="400" height="50" fill="#000" opacity=".06"/>'
    o += txt(0, -30, a, 50, K, 700, "middle", 1, "Montserrat")
    fs = 66 if len(b) <= 11 else (52 if len(b) <= 14 else 42)
    o += txt(0, 60, b, fs, K, 400, "middle", 1, "Archivo Black")
    return o + '</g>'


def backdrop():
    o = f'<rect width="1080" height="1920" fill="{CORK}"/>'
    for i in range(0, 1080, 60):
        for j in range(0, 1920, 60):
            if (i * 7 + j * 3) % 11 < 3: o += f'<circle cx="{i + 20}" cy="{j + 30}" r="5" fill="{DOT}"/>'
    # Monitor
    o += f'<rect x="70" y="330" width="940" height="980" rx="30" fill="{MON}"/>'
    o += f'<rect x="100" y="360" width="880" height="900" rx="10" fill="{SCR}"/>'
    o += f'<rect x="460" y="1310" width="160" height="120" fill="{MON}"/><rect x="340" y="1420" width="400" height="30" rx="10" fill="{MON}"/>'
    o += txt(540, 420, "Posteingang (214)", 34, "#8FA3C0", 600, "middle")
    return o


def draw(t):
    o = ""
    hc = K
    if t < 10.4:
        o += backdrop()
        last = None
        for n in NOTES:
            if n[0] <= t:
                last = n
        for n in NOTES:
            if n is last: continue
            o += note(t, *n)
        if t >= 9.0:
            o += f'<rect width="1080" height="1920" fill="#000" opacity="{.25 * ease((t - 9) / .3):.2f}"/>'
        o += note(t, *last, big=(last[0] in (0.0, 8.4)))
        hc = K
    elif t < 12.0:
        o += f'<rect width="1080" height="1920" fill="#FFF35C"/>'
        sc = 1.12 - .12 * ease((t - 10.4) / .15)
        o += f'<g transform="translate(540,860) scale({sc:.3f})">'
        o += txt(0, 0, "Und dann?", 190, K, 400, "middle", 1, "Archivo Black") + '</g>'
        o += show(t, 10.7, 540, 1060, "Nur noch bis ...", 80, K, 700, "middle", "Montserrat", .25)
    else:
        o += f'<rect width="1080" height="1920" fill="{K}"/>'
        o += show(t, 12.0, 540, 800, "Bis wann sagst du", 96, WH, 400, "middle", "Archivo Black", .2)
        o += show(t, 12.1, 540, 930, "«nur noch»?", 120, "#FFF35C", 400, "middle", "Archivo Black", .2)
        o += show(t, 12.6, 540, 1110, "Schick das deinem", 50, WH, 600, "middle")
        o += show(t, 12.7, 540, 1175, "Nur-noch-Kollegen.", 50, WH, 600, "middle")
        hc = WH
    o += f'<rect x="370" y="1488" width="340" height="50" rx="25" fill="{WH if hc == K else K}" opacity="{.85 if hc == K else 0}"/>'
    o += txt(540, 1524, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, CORK)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
