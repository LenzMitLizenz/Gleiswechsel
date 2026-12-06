"""t35 Lawine: Schock-Hook (A), Look V2 Comic-Szene (Eisblau / Weiss / Dunkelviolett / Signalrot).
Metapher: Einzelne kleine Frust-Momente sind harmlos wie Schneeflocken. Zusammen werden sie eine Lawine.
Der Schock im ersten Frame (Lawine über einer kleinen Figur) wird eingefroren und zurückgespult, niemand
wird getroffen. Ohne Ton (Musik wird beim Posten in Instagram gewählt, Entscheid 6.12.).
Aufruf: python3 t35_lawine.py [zielordner]"""
import sys, os, math, shutil, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t35_lawine"; DUR = 16.0
ICE = "#CFEFFF"; SKY = "#9ADFFF"; WH = "#FFFFFF"; V = "#2A1650"; R = "#FF2D55"; GR = "#7C8DB5"

random.seed(7)
PUFFS = [(random.uniform(-80, 1160), random.uniform(0, 1), random.uniform(60, 130)) for _ in range(26)]


def mountain():
    return (f'<polygon points="-40,1700 380,380 720,1100 1120,520 1120,1920 -40,1920" fill="{ICE}" stroke="{V}" stroke-width="8"/>'
            f'<polygon points="380,380 300,640 360,600 420,700 470,560" fill="{ICE}" stroke="{V}" stroke-width="5"/>'
            f'<rect x="0" y="1560" width="1080" height="360" fill="{WH}"/>'
            f'<line x1="0" y1="1560" x2="1080" y2="1560" stroke="{V}" stroke-width="8"/>')


def figure(x, y, scared=True, s=1.0):
    o = f'<g transform="translate({x:.0f},{y:.0f}) scale({s})">'
    o += f'<line x1="-14" y1="60" x2="-30" y2="130" stroke="{V}" stroke-width="13" stroke-linecap="round"/>'
    o += f'<line x1="14" y1="60" x2="30" y2="130" stroke="{V}" stroke-width="13" stroke-linecap="round"/>'
    o += f'<rect x="-34" y="-10" width="68" height="84" rx="20" fill="{R}" stroke="{V}" stroke-width="6"/>'
    if scared:
        o += f'<line x1="-28" y1="6" x2="-70" y2="-60" stroke="{V}" stroke-width="11" stroke-linecap="round"/>'
        o += f'<line x1="28" y1="6" x2="70" y2="-60" stroke="{V}" stroke-width="11" stroke-linecap="round"/>'
    else:
        o += f'<line x1="-28" y1="10" x2="-56" y2="66" stroke="{V}" stroke-width="11" stroke-linecap="round"/>'
        o += f'<line x1="28" y1="10" x2="56" y2="66" stroke="{V}" stroke-width="11" stroke-linecap="round"/>'
        o += f'<rect x="44" y="56" width="58" height="42" rx="6" fill="{V}"/>'  # Mappe
    o += f'<circle cx="0" cy="-48" r="34" fill="{WH}" stroke="{V}" stroke-width="6"/>'
    if scared:
        o += f'<circle cx="-11" cy="-54" r="7" fill="{WH}" stroke="{V}" stroke-width="4"/><circle cx="11" cy="-54" r="7" fill="{WH}" stroke="{V}" stroke-width="4"/>'
        o += f'<ellipse cx="0" cy="-30" rx="9" ry="12" fill="{V}"/>'
    else:
        o += f'<circle cx="-11" cy="-54" r="4" fill="{V}"/><circle cx="11" cy="-54" r="4" fill="{V}"/>'
        o += f'<line x1="-10" y1="-32" x2="10" y2="-32" stroke="{V}" stroke-width="5" stroke-linecap="round"/>'
    return o + '</g>'


def wall(front_y, t):
    """Lawinenfront aus Schneewolken, front_y = untere Kante."""
    o = f'<rect x="-60" y="-60" width="1200" height="{front_y - 60:.0f}" fill="{WH}"/>'
    for x, k, r in PUFFS:
        yy = front_y - 80 - k * 260 + 14 * math.sin(t * 9 + x)
        o += f'<circle cx="{x:.0f}" cy="{yy:.0f}" r="{r:.0f}" fill="{WH}" stroke="{V}" stroke-width="7"/>'
    for x, k, r in PUFFS[::2]:
        yy = front_y - 160 - k * 200
        o += f'<circle cx="{x + 40:.0f}" cy="{yy:.0f}" r="{r * .8:.0f}" fill="{WH}"/>'
    # Speedlines
    for i in range(6):
        lx = 90 + i * 180
        o += f'<line x1="{lx}" y1="{front_y + 30:.0f}" x2="{lx}" y2="{front_y + 120:.0f}" stroke="{V}" stroke-width="6" stroke-linecap="round" opacity=".5"/>'
    return o


def flake(x, y, s, rot=0):
    o = f'<g transform="translate({x:.0f},{y:.0f}) rotate({rot:.0f}) scale({s:.2f})">'
    for a in range(0, 180, 60):
        o += f'<g transform="rotate({a})"><line x1="-40" y1="0" x2="40" y2="0" stroke="{V}" stroke-width="7" stroke-linecap="round"/>'
        o += f'<line x1="24" y1="0" x2="36" y2="-12" stroke="{V}" stroke-width="5"/><line x1="24" y1="0" x2="36" y2="12" stroke="{V}" stroke-width="5"/>'
        o += f'<line x1="-24" y1="0" x2="-36" y2="-12" stroke="{V}" stroke-width="5"/><line x1="-24" y1="0" x2="-36" y2="12" stroke="{V}" stroke-width="5"/></g>'
    return o + '</g>'


def label(x, y, s, op=1, c=V, fs=66):
    w = len(s) * fs * 0.56 + 60
    return (f'<g opacity="{op:.2f}"><rect x="{x - w / 2:.0f}" y="{y - fs - 8:.0f}" width="{w:.0f}" height="{fs + 34:.0f}" rx="18" fill="{c}"/>'
            + txt(x, y + 4, s, fs, WH, 800, "middle", 1, "Inter Display") + '</g>')


FLAKES = [(3.6, "Meeting ohne Grund"), (5.1, "Wieder vertröstet"), (6.6, "Lob? Fehlanzeige."), (8.1, "Sonntagsbauch")]


def draw(t):
    o = ""
    hc = V
    if t < 1.8:
        # HOOK: Lawine stürzt auf die kleine Figur zu
        o += f'<rect width="1080" height="1920" fill="{SKY}"/>' + mountain()
        fy = 980 + 260 * ease(t / 1.8)
        sx = 14 * math.sin(t * 70); sy = 10 * math.cos(t * 63)
        o += f'<g transform="translate({sx:.1f},{sy:.1f})">' + wall(fy, t) + '</g>'
        o += figure(540, 1290, True, 1.3)
        o += f'<g transform="translate(540,560) rotate(-4) scale({1.0 + .04 * math.sin(t * 30):.3f})">'
        o += f'<rect x="-400" y="-150" width="800" height="210" rx="20" fill="{R}" stroke="{V}" stroke-width="8"/>'
        o += txt(0, 20, "LAWINE!", 200, WH, 400, "middle", 1, "Anton") + '</g>'
    elif t < 3.6:
        # Standbild + Zurückspulen
        lt = t - 1.8
        o += f'<rect width="1080" height="1920" fill="{GR}"/>'
        fy = 1240 - 400 * ease(lt / 1.6)
        o += f'<g opacity=".55">' + mountain() + wall(fy, 1.8) + '</g>'
        o += figure(540, 1290, True, 1.3)
        for i in range(5):  # Spul-Streifen
            yy = (i * 420 + lt * 2600) % 1920
            o += f'<rect x="0" y="{yy:.0f}" width="1080" height="10" fill="{WH}" opacity=".5"/>'
        o += f'<rect x="60" y="300" width="960" height="250" rx="24" fill="{V}"/>'
        o += f'<polygon points="380,350 430,320 430,380" fill="{R}"/><polygon points="330,350 380,320 380,380" fill="{R}"/>'
        o += txt(600, 400, "STOPP.", 72, R, 400, "middle", 1, "Archivo Black")
        o += show(t, 2.0, 540, 500, "Wie konnte das passieren?", 60, WH, 800, "middle", "Inter Display", .25)
        hc = WH
    elif t < 9.6:
        # Flocken fallen einzeln und häufen sich an
        o += f'<rect width="1080" height="1920" fill="{ICE}"/>'
        o += f'<rect x="60" y="270" width="960" height="150" rx="24" fill="{WH}" stroke="{V}" stroke-width="6"/>'
        o += show(t, 3.6, 540, 370, "Eine Flocke ist harmlos.", 66, V, 900, "middle", "Inter Display", .25)
        n = sum(1 for st, _ in FLAKES if t >= st)
        # Haufen wächst
        hh = 40 + 70 * n + 30 * max(0, t - 3.6)
        o += f'<ellipse cx="540" cy="{1470:.0f}" rx="{220 + 60 * n:.0f}" ry="{hh:.0f}" fill="{WH}" stroke="{V}" stroke-width="7"/>'
        o += f'<rect x="0" y="1470" width="1080" height="450" fill="{ICE}"/>'
        o += f'<line x1="0" y1="1470" x2="1080" y2="1470" stroke="{V}" stroke-width="7"/>'
        o += figure(910, 1340, False, .8)
        for st, s in FLAKES:
            if st <= t < st + 1.5:
                lt = t - st
                fy = 540 + 520 * ease(lt / 1.3)
                o += flake(540, fy, 1.4, lt * 120)
                o += label(540, 700 + 40 * ease(lt / .3), s, min(1, lt / .2) * (1 if lt < 1.2 else max(0, (1.5 - lt) / .3)))
        hc = V
    elif t < 11.6:
        # Zusammen: Lawine
        lt = t - 9.6
        o += f'<rect width="1080" height="1920" fill="{SKY}"/>' + mountain()
        fy = 700 + 500 * ease(lt / 2.0)
        sx = 12 * math.sin(t * 70)
        o += f'<g transform="translate({sx:.1f},0)">' + wall(fy, t) + '</g>'
        o += figure(540, 1290, True, 1.3)
        o += f'<rect x="60" y="270" width="960" height="190" rx="24" fill="{V}"/>'
        o += show(t, 9.6, 540, 395, "Zusammen: eine Lawine.", 70, WH, 900, "middle", "Inter Display", .2)
        hc = V
    elif t < 13.2:
        o += f'<rect width="1080" height="1920" fill="{R}"/>'
        o += flake(540, 640, 2.4, (t - 11.6) * 40)
        o += show(t, 11.6, 540, 1000, "Raus, bevor", 130, WH, 400, "middle", "Anton", .2)
        o += show(t, 11.7, 540, 1150, "sie rollt.", 130, WH, 400, "middle", "Anton", .2)
        hc = WH
    else:
        o += f'<rect width="1080" height="1920" fill="{V}"/>'
        o += flake(540, 560, 1.9, (t - 13.2) * 30).replace(V, WH)
        o += show(t, 13.2, 540, 900, "Was war deine", 108, WH, 400, "middle", "Anton", .2)
        o += show(t, 13.3, 540, 1030, "erste Flocke?", 108, SKY, 400, "middle", "Anton", .2)
        o += show(t, 13.8, 540, 1200, "Schreib sie in die Kommentare.", 48, WH, 600, "middle")
        hc = WH
    o += txt(540, 1520, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, SKY)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
