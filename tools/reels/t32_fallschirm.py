"""t32 Fallschirm: Schock-Hook (A), Look V2 Comic-Szene (Himmelblau hell / Orange / Schwarz).
Metapher: Kündigen ohne Plan ist wie Springen ohne Fallschirm. Erst packen (Lebenslauf, Profil,
Bewerbungen), dann springen. Ohne Ton (Musik wird beim Posten in Instagram gewählt, Entscheid 6.12.).
Aufruf: python3 t32_fallschirm.py [zielordner]"""
import sys, os, math, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t32_fallschirm"; DUR = 16.0
SKY = "#8FD8FF"; O = "#FF7A00"; K = "#111111"; WH = "#FFFFFF"; Y = "#FFE14D"; GR = "#16A34A"


def cloud(x, y, s=1.0):
    return (f'<g transform="translate({x:.0f},{y:.0f}) scale({s})">'
            f'<ellipse cx="0" cy="0" rx="120" ry="48" fill="{WH}" stroke="{K}" stroke-width="6"/>'
            f'<ellipse cx="-50" cy="-30" rx="60" ry="46" fill="{WH}" stroke="{K}" stroke-width="6"/>'
            f'<ellipse cx="40" cy="-38" rx="70" ry="54" fill="{WH}" stroke="{K}" stroke-width="6"/>'
            f'<rect x="-114" y="-6" width="228" height="50" fill="{WH}"/>'
            f'<line x1="-120" y1="44" x2="120" y2="44" stroke="{K}" stroke-width="6"/></g>')


def faller(x, y, t, mouth="o", arms_up=True, label="DU", rot=0):
    """Figur im freien Fall, aus einfachen Formen."""
    w = math.sin(t * 14) * 10
    o = f'<g transform="translate({x:.0f},{y:.0f}) rotate({rot:.1f})">'
    # Beine
    o += f'<line x1="-16" y1="70" x2="{-40 + w:.0f}" y2="140" stroke="{K}" stroke-width="14" stroke-linecap="round"/>'
    o += f'<line x1="16" y1="70" x2="{40 - w:.0f}" y2="140" stroke="{K}" stroke-width="14" stroke-linecap="round"/>'
    # Rucksack hinten
    o += f'<rect x="-46" y="-14" width="92" height="96" rx="26" fill="{O}" stroke="{K}" stroke-width="6"/>'
    o += f'<rect x="-36" y="-20" width="72" height="100" rx="28" fill="#3B82F6" stroke="{K}" stroke-width="6"/>'
    if arms_up:
        o += f'<line x1="-30" y1="0" x2="{-90 - w:.0f}" y2="-70" stroke="{K}" stroke-width="12" stroke-linecap="round"/>'
        o += f'<line x1="30" y1="0" x2="{90 + w:.0f}" y2="-70" stroke="{K}" stroke-width="12" stroke-linecap="round"/>'
    else:
        o += f'<line x1="-30" y1="0" x2="-70" y2="-90" stroke="{K}" stroke-width="12" stroke-linecap="round"/>'
        o += f'<line x1="30" y1="0" x2="70" y2="-90" stroke="{K}" stroke-width="12" stroke-linecap="round"/>'
    o += f'<circle cx="0" cy="-58" r="38" fill="{WH}" stroke="{K}" stroke-width="6"/>'
    o += f'<circle cx="-12" cy="-64" r="5" fill="{K}"/><circle cx="12" cy="-64" r="5" fill="{K}"/>'
    if mouth == "o": o += f'<ellipse cx="0" cy="-42" rx="10" ry="13" fill="{K}"/>'
    else: o += f'<path d="M-14 -46 Q0 -32 14 -46" stroke="{K}" stroke-width="5" fill="none"/>'
    if label: o += txt(0, 50, label, 34, WH, 400, "middle", 1, "Anton")
    return o + '</g>'


def plane(x, y):
    return (f'<g transform="translate({x:.0f},{y:.0f})">'
            f'<rect x="-260" y="-60" width="520" height="120" rx="60" fill="{WH}" stroke="{K}" stroke-width="7"/>'
            f'<path d="M-40 -20 L-160 -170 L-90 -170 L60 -20 Z" fill="{O}" stroke="{K}" stroke-width="7"/>'
            f'<path d="M180 -40 L250 -140 L290 -140 L260 -30 Z" fill="{O}" stroke="{K}" stroke-width="7"/>'
            + "".join(f'<circle cx="{-170 + i * 70}" cy="-8" r="16" fill="{SKY}" stroke="{K}" stroke-width="5"/>' for i in range(5))
            + f'<rect x="150" y="-36" width="70" height="90" rx="10" fill="{K}"/></g>')


def speedlines(t, op=1.0):
    o = ""
    for i in range(9):
        x = 120 + i * 105
        y = (2200 - ((t * 2400 + i * 330) % 2400))
        o += f'<line x1="{x}" y1="{y:.0f}" x2="{x}" y2="{y + 160:.0f}" stroke="{WH}" stroke-width="8" stroke-linecap="round" opacity="{op * .8:.2f}"/>'
    return o


def check(x, y, op):
    return (f'<g opacity="{op:.2f}"><rect x="{x}" y="{y - 44}" width="60" height="60" rx="10" fill="{WH}" stroke="{K}" stroke-width="6"/>'
            f'<path d="M{x + 12} {y - 14} l14 16 l24 -32" stroke="{GR}" stroke-width="10" fill="none" stroke-linecap="round"/></g>')


def canopy(x, y, s):
    o = f'<g transform="translate({x:.0f},{y:.0f}) scale({s:.3f})">'
    o += f'<path d="M-300 0 Q0 -260 300 0 Q225 -30 150 0 Q75 -30 0 0 Q-75 -30 -150 0 Q-225 -30 -300 0 Z" fill="{O}" stroke="{K}" stroke-width="8"/>'
    o += f'<path d="M-150 0 Q-75 -230 0 -0 M0 0 Q75 -230 150 0" stroke="{K}" stroke-width="5" fill="none" opacity=".35"/>'
    for xx in (-300, -150, 150, 300):
        o += f'<line x1="{xx}" y1="0" x2="{xx * .12:.0f}" y2="300" stroke="{K}" stroke-width="4"/>'
    return o + '</g>'


def draw(t):
    o = ""
    if t < 5.6:
        # Szene 1: Sprung, Reissleine, statt Schirm nur ein Zettel
        shake = 0.0
        if 2.9 <= t < 3.6: shake = 14 * math.sin(t * 70) * (1 - (t - 2.9) / .7)
        o += f'<g transform="translate({shake:.1f},{shake * .5:.1f})">'
        o += f'<rect width="1080" height="1920" fill="{SKY}"/>'
        cy = (t * 260) % 2300
        o += cloud(250, 1700 - cy, 1.0) + cloud(820, 2300 - cy, .8) + cloud(760, 1180 - cy, .7)
        o += speedlines(t, min(1, t / .6))
        o += '<g transform="translate(540,1000) scale(1.7) translate(-540,-1000)">'
        if t < 1.2: o += plane(700 + t * 300, 850 - t * 300)
        fx = 540 + 30 * math.sin(t * 2)
        fy = 960 + min(1, t / 1.0) * 60
        mouth = "o"
        o += faller(fx, fy, t, mouth, t < 2.6, "DU")
        if t >= 2.6:
            # Reissleine gezogen: ein Zettel flattert heraus
            p = ease((t - 2.6) / .5)
            sx = fx + 150 * p; sy = fy - 40 - 70 * p
            a = 14 * math.sin(t * 22)
            o += f'<line x1="{fx + 20:.0f}" y1="{fy - 10:.0f}" x2="{sx:.0f}" y2="{sy + 60:.0f}" stroke="{K}" stroke-width="5"/>'
            o += (f'<g transform="translate({sx:.0f},{sy:.0f}) rotate({a:.1f})"><rect x="-110" y="-70" width="220" height="140" fill="{WH}" stroke="{K}" stroke-width="6"/>'
                  + txt(0, -12, "KÜNDIGUNG", 38, K, 400, "middle", 1, "Anton")
                  + "".join(f'<line x1="-80" y1="{14 + i * 18}" x2="80" y2="{14 + i * 18}" stroke="{K}" stroke-width="4" opacity=".4"/>' for i in range(3))
                  + '</g>')
        o += '</g>'
        if 2.9 <= t < 3.4:
            o += f'<rect width="1080" height="1920" fill="{WH}" opacity="{.7 * (1 - (t - 2.9) / .5):.2f}"/>'
        o += '</g>'
        # Text (immer ruhig, nicht mitgeschüttelt)
        if t < 3.0:
            o += f'<rect x="60" y="260" width="960" height="300" rx="24" fill="{K}"/>'
            o += txt(540, 395, "Springen ohne", 112, Y, 400, "middle", 1, "Anton")
            o += txt(540, 525, "Fallschirm?", 112, WH, 400, "middle", 1, "Anton")
        else:
            o += f'<rect x="60" y="260" width="960" height="300" rx="24" fill="{K}"/>'
            o += show(t, 3.0, 540, 380, "So fühlt sich Kündigen", 72, WH, 900, "middle", "Inter Display")
            o += show(t, 3.1, 540, 470, "ohne Plan an.", 72, Y, 900, "middle", "Inter Display")
    elif t < 10.0:
        # Szene 2: Fallschirm packen (Checkliste)
        o += f'<rect width="1080" height="1920" fill="{O}"/>'
        o += show(t, 5.6, 540, 380, "Pack zuerst", 120, K, 400, "middle", "Anton")
        o += show(t, 5.7, 540, 510, "den Fallschirm.", 120, WH, 400, "middle", "Anton")
        # Rucksack
        b = 1 + .05 * math.sin(t * 8) if t > 6.4 else 1
        o += (f'<g transform="translate(540,800) scale({b:.3f})"><rect x="-150" y="-120" width="300" height="240" rx="60" fill="#3B82F6" stroke="{K}" stroke-width="8"/>'
              f'<rect x="-100" y="-40" width="200" height="110" rx="24" fill="{O}" stroke="{K}" stroke-width="7"/>'
              f'<path d="M-90 -120 Q0 -200 90 -120" stroke="{K}" stroke-width="10" fill="none"/></g>')
        items = [(6.6, "Lebenslauf"), (7.4, "Profil"), (8.2, "3 Bewerbungen")]
        for i, (st, s) in enumerate(items):
            y = 1090 + i * 120
            if t >= st:
                p = ease((t - st) / .3)
                o += f'<rect x="200" y="{y - 70}" width="680" height="96" rx="20" fill="{WH}" stroke="{K}" stroke-width="6" opacity="{p:.2f}"/>'
                o += check(230, y, p)
                o += txt(320, y, s, 58, K, 800, "start", p, "Inter Display")
    elif t < 11.6:
        # Szene 3: Schirm offen, ruhig schwebend
        o += f'<rect width="1080" height="1920" fill="{SKY}"/>'
        o += cloud(230, 1300 + (t - 10) * 40, .9) + cloud(860, 1000 + (t - 10) * 30, .7)
        s = ease((t - 10.0) / .4)
        fy = 1110 + 20 * math.sin(t * 3)
        o += '<g transform="translate(540,1000) scale(1.35) translate(-540,-1000)">'
        o += canopy(540, fy - 360, max(.05, s))
        o += faller(540, fy, t, "smile", False, "DU") + '</g>'
        o += f'<rect x="60" y="270" width="960" height="150" rx="24" fill="{K}"/>'
        o += show(t, 10.0, 540, 375, "Dann springst du ruhig.", 72, WH, 900, "middle", "Inter Display")
    else:
        # Schluss
        o += f'<rect width="1080" height="1920" fill="{K}"/>'
        o += canopy(540, 640, .8)
        o += show(t, 11.6, 540, 900, "Wann packst du", 104, WH, 400, "middle", "Anton")
        o += show(t, 11.7, 540, 1020, "deinen Fallschirm?", 104, O, 400, "middle", "Anton")
        o += show(t, 12.4, 540, 1200, "Schick das jemandem,", 48, WH, 600, "middle")
        o += show(t, 12.5, 540, 1265, "der bald springen will.", 48, WH, 600, "middle")
    hc = WH if (t >= 11.6 or 5.6 <= t < 10.0) else K
    o += txt(540, 1520, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, SKY)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
