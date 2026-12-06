"""t30 Jahresgespräch: Steile These (D), Look V3 Split-Screen (Pink oben, Grün unten) mit Countdown und Theatervorhang.
Keine Zahlen als Fakt, These als Meinung, Schluss mit Frage. Ohne Ton (Musik wird beim Posten gewählt).
Aufruf: python3 t30_jahresgespraech.py [zielordner]"""
import sys, os, math, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t30_jahresgespraech"; DUR = 16.0
P = "#FF3D8B"; G = "#2FE39B"; K = "#121212"; WH = "#FFFFFF"; CUR = "#B3122E"
PAIRS = [(2.0, ["«Du hast", "viel bewegt.»"], ["Budget:", "eingefroren."]),
         (4.8, ["«Wir sehen dein", "Potenzial.»"], ["Nächstes Jahr", "dann wieder."]),
         (7.6, ["«Wo siehst du dich", "in 5 Jahren?»"], ["Gleicher Stuhl.", "Gleiche Frage."])]
MIN = ["30:00", "19:00", "08:00"]

def curtain(t, st, close=True):
    p = ease((t - st) / .6) if t >= st else 0
    w = 540 * p
    o = ""
    for side in (0, 1):
        x = 0 if side == 0 else 1080 - w
        o += f'<rect x="{x:.0f}" y="0" width="{w:.0f}" height="1920" fill="{CUR}"/>'
        for k in range(6):
            fx = x + (k + .5) * w / 6
            o += f'<line x1="{fx:.0f}" y1="0" x2="{fx:.0f}" y2="1920" stroke="#7A0C1F" stroke-width="10" opacity=".55"/>'
    o += f'<rect x="0" y="0" width="1080" height="{120 * p:.0f}" fill="#7A0C1F"/>'
    return o

def draw(t):
    o = f'<rect width="1080" height="960" fill="{P}"/><rect y="960" width="1080" height="960" fill="{G}"/>'
    if t < 2.0:
        # Hook: These ab Frame 1
        o += txt(540, 560, "DEIN", 190, K, 400, "middle", 1, "Anton")
        o += txt(540, 760, "JAHRESGESPRÄCH", 132, WH, 400, "middle", 1, "Anton")
        o += txt(540, 1200, "IST THEATER.", 170, K, 400, "middle", 1, "Anton")
    elif t < 10.4:
        o += txt(540, 330, "WAS GESAGT WIRD", 44, K, 900, "middle", 1, "Inter Display", 4)
        o += txt(540, 1090, "WAS DANACH PASSIERT", 44, K, 900, "middle", 1, "Inter Display", 4)
        cur = [p for p in PAIRS if t >= p[0]][-1]; i = PAIRS.index(cur); st = cur[0]
        for j, l in enumerate(cur[1]): o += show(t, st + j * .1, 540, 560 + j * 105, l, 92, WH, 900, "middle", "Inter Display", .25)
        for j, l in enumerate(cur[2]): o += show(t, st + .9 + j * .1, 540, 1310 + j * 105, l, 92, K, 900, "middle", "Inter Display", .25)
        # Countdown-Pille auf der Trennlinie
        o += f'<rect x="250" y="915" width="580" height="90" rx="45" fill="{K}"/>'
        o += txt(540, 976, f"Termin endet in {MIN[i]}", 36, WH, 700, "middle", 1, "Liberation Mono")
    else:
        o += curtain(t, 10.4)
        o += show(t, 10.9, 540, 760, "Nicht überall.", 88, WH, 900, "middle", "Inter Display")
        o += show(t, 11.4, 540, 870, "Aber oft.", 88, G, 900, "middle", "Inter Display")
        o += show(t, 12.7, 540, 1060, "Theater oder ehrlich?", 62, WH, 800, "middle", "Inter Display")
        o += show(t, 13.1, 540, 1140, "Wie war deins?", 62, P, 800, "middle", "Inter Display")
    o += txt(540, 1520, "@gleis.wechsel", 36, WH if t >= 10.4 else K, 600, "middle")
    return o

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, P)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
