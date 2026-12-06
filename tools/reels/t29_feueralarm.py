"""t29 Feueralarm: Schock-Hook (A), Look V2 Comic-Szene (Knallgelb/Rot).
Metapher: Den Notausgang im Büro findest du in 40 Sekunden, den aus deinem Job suchst du seit Jahren.
Ohne Ton (Musik wird beim Posten in Instagram gewählt, Entscheid 6.12.).
Aufruf: python3 t29_feueralarm.py [zielordner]"""
import sys, os, math, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t29_feueralarm"; DUR = 15.0
Y = "#FFD60A"; R = "#E11D2E"; K = "#111111"; WH = "#FFFFFF"; GR = "#16A34A"; DR = "#7F1D1D"

def figure(x, y, col, run, t, label=""):
    """Comic-Figur aus einfachen Formen. run: Laufbewegung an/aus."""
    sw = math.sin(t * 18) if run else 0
    o = f'<g transform="translate({x:.0f},{y:.0f})">'
    o += f'<line x1="-14" y1="70" x2="{-14 - 26 * sw:.0f}" y2="140" stroke="{K}" stroke-width="14" stroke-linecap="round"/>'
    o += f'<line x1="14" y1="70" x2="{14 + 26 * sw:.0f}" y2="140" stroke="{K}" stroke-width="14" stroke-linecap="round"/>'
    o += f'<rect x="-38" y="-20" width="76" height="100" rx="30" fill="{col}" stroke="{K}" stroke-width="6"/>'
    o += f'<line x1="-34" y1="10" x2="{-60 + 20 * sw:.0f}" y2="{40 - 30 * abs(sw):.0f}" stroke="{K}" stroke-width="12" stroke-linecap="round"/>'
    o += f'<line x1="34" y1="10" x2="{60 - 20 * sw:.0f}" y2="{40 - 30 * abs(sw):.0f}" stroke="{K}" stroke-width="12" stroke-linecap="round"/>'
    o += f'<circle cx="0" cy="-58" r="38" fill="{WH}" stroke="{K}" stroke-width="6"/>'
    o += f'<circle cx="-12" cy="-62" r="5" fill="{K}"/><circle cx="12" cy="-62" r="5" fill="{K}"/>'
    o += (f'<ellipse cx="0" cy="-42" rx="9" ry="11" fill="{K}"/>' if run else f'<line x1="-12" y1="-40" x2="12" y2="-40" stroke="{K}" stroke-width="5"/>')
    if label: o += txt(0, 40, label, 34, WH, 900, "middle", 1, "Anton")
    return o + '</g>'

def desk(x, y):
    return (f'<rect x="{x - 90}" y="{y}" width="180" height="20" fill="{K}"/>'
            f'<rect x="{x - 80}" y="{y + 20}" width="14" height="90" fill="{K}"/><rect x="{x + 66}" y="{y + 20}" width="14" height="90" fill="{K}"/>'
            f'<rect x="{x - 50}" y="{y - 70}" width="100" height="64" rx="6" fill="{WH}" stroke="{K}" stroke-width="6"/>')

def exit_sign(x, y, op=1, q=False):
    o = f'<g opacity="{op:.2f}"><rect x="{x - 150}" y="{y - 50}" width="300" height="100" rx="12" fill="{GR}" stroke="{K}" stroke-width="6"/>'
    o += txt(x - 20, y + 16, "?" if q else "AUSGANG", 46 if not q else 70, WH, 900, "middle", 1, "Anton")
    if not q: o += f'<path d="M{x + 85} {y - 22} L{x + 125} {y} L{x + 85} {y + 22} Z" fill="{WH}"/>'
    return o + '</g>'

def bell(x, y, t, ring):
    a = 12 * math.sin(t * 40) if ring else 0
    o = f'<g transform="translate({x},{y}) rotate({a:.1f})">'
    o += f'<circle cx="0" cy="0" r="70" fill="{R}" stroke="{K}" stroke-width="8"/><circle cx="0" cy="0" r="22" fill="{K}"/>'
    o += '</g>'
    if ring:
        for k in range(3):
            r = 95 + k * 28
            o += f'<path d="M{x + r * .7:.0f} {y - r * .7:.0f} A{r} {r} 0 0 1 {x + r * .7:.0f} {y + r * .7:.0f}" stroke="{K}" stroke-width="8" fill="none"/>'
            o += f'<path d="M{x - r * .7:.0f} {y - r * .7:.0f} A{r} {r} 0 0 0 {x - r * .7:.0f} {y + r * .7:.0f}" stroke="{K}" stroke-width="8" fill="none"/>'
    return o

def draw(t):
    o = ""
    if t < 5.0:
        # Szene 1: Alarm im Büro
        sh = 10 * math.sin(t * 55) * max(0, 1 - t / 1.6)
        o += f'<g transform="translate({sh:.1f},{sh * .6:.1f})">'
        flash = (math.sin(t * 2 * math.pi * 1.5) > 0) and t < 2.2
        if flash: o += f'<rect width="1080" height="1920" fill="{R}" opacity=".18"/>'
        o += f'<rect x="0" y="1300" width="1080" height="12" fill="{K}"/>'
        o += bell(180, 570, t, t < 2.2)
        o += exit_sign(800, 580)
        o += '<g transform="translate(540,1300) scale(1.45) translate(-540,-1300)">'
        for i, dx in enumerate((260, 470, 680)): o += desk(dx, 1170)
        cols = ["#3B82F6", "#F97316", "#A855F7", "#14B8A6"]
        for i in range(4):
            sx = 230 + i * 200
            if t < 2.0: x = sx; run = t > 0.4
            else: x = sx + (t - 2.0 - i * .12) * 520; run = True
            if x < 1180: o += figure(x, 1150, cols[i], run, t + i)
        o += '</g></g>'
        o += txt(540, 400, "FEUERALARM!", 150, K, 400, "middle", 1, "Anton")
        if t >= 2.2:
            o += show(t, 2.2, 540, 730, "Alle draussen in", 64, K, 900, "middle", "Inter Display")
            sec = min(40, int((t - 2.2) / 1.6 * 40))
            o += show(t, 2.2, 540, 850, f"0:{sec:02d}", 120, R, 400, "middle", "Anton")
    elif t < 10.8:
        # Szene 2: Du am Pult, der Ausgang wird zum Fragezeichen
        o += f'<rect width="1080" height="1920" fill="{Y}"/>'
        o += f'<rect x="0" y="1300" width="1080" height="12" fill="{K}"/>'
        o += '<g transform="translate(540,1300) scale(1.45) translate(-540,-1300)">' + desk(540, 1170) + figure(540, 1150, R, False, t, "DU") + '</g>'
        q = t >= 7.0
        o += exit_sign(540, 720, 1, q)
        o += show(t, 5.0, 540, 420, "Den Notausgang", 78, K, 900, "middle", "Inter Display")
        o += show(t, 5.15, 540, 510, "kennst du.", 78, K, 900, "middle", "Inter Display")
        if t >= 7.0:
            o += f'<rect x="0" y="330" width="1080" height="230" fill="{Y}"/>'
            o += show(t, 7.0, 540, 420, "Und den aus", 78, R, 900, "middle", "Inter Display")
            o += show(t, 7.15, 540, 510, "deinem Job?", 78, R, 900, "middle", "Inter Display")
        if t >= 9.0:
            o += f'<rect x="140" y="830" width="800" height="120" rx="60" fill="{K}"/>'
            o += show(t, 9.0, 540, 912, "Gesucht seit: 3 Jahren", 54, Y, 800, "middle", "Inter")
    else:
        # Schluss
        o += f'<rect width="1080" height="1920" fill="{R}"/>'
        o += exit_sign(540, 520, ease((t - 10.8) / .4))
        o += show(t, 10.9, 540, 800, "Du musst nicht rennen.", 76, WH, 900, "middle", "Inter Display")
        o += show(t, 11.5, 540, 910, "Nur wissen, wo", 76, Y, 900, "middle", "Inter Display")
        o += show(t, 11.6, 540, 1000, "die Tür ist.", 76, Y, 900, "middle", "Inter Display")
        o += show(t, 12.4, 540, 1180, "Schick das der Person,", 44, WH, 600, "middle")
        o += show(t, 12.5, 540, 1240, "die auch noch sucht.", 44, WH, 600, "middle")
    o += txt(540, 1520, "@gleis.wechsel", 36, WH if t >= 10.8 else K, 600, "middle")
    return o

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, Y)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
