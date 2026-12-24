"""t97 Das Karussellpferd (Idee I01 aus dem Ideen-Eingang, Format F9 neu «Karussell», Säule Auslöser-Fragen, neu 17.12.2026).
Karussell = viel Bewegung, gleicher Ort. Jede Runde ist ein Jahr, jede Runde dieselbe Ansage: «Nächstes Jahr wird es ruhiger.»
In Runde 4 springt ein Pferd ab, die Haltestange steckt noch («Klar, mach ich.»). Es schüttelt sie ab.
Schritt für heute: aufschreiben, was nicht mitkommt in den nächsten Job.
Look: Rosa Himmel, rot-weisses Dach, eigener Cartoon. Ton: music3.py «aufbruch», Wendepunkt beim Absprung.
Aufruf: python3 t97_karussellpferd.py [zielordner]"""
import sys, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from scene import *
import math
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
import t88_austrittsgespraech as _t88
NAME = "t97_karussellpferd"; DUR = 11.8
BG = "#C3D6FF"; INK = "#0B1437"; RED = "#2A4BFF"; CREAM = "#FFFFFF"; GOLD = "#FFC445"; GRASS = "#3D59E8"
ID = "Inter Display"
R = 1.55; T_J = 3 * R; T_RUN = T_J + .75; T_OFF = 7.0; T_STEP = 7.7; T_LOOP = 11.4
YEARS = ["2023", "2024", "2025", "2026"]


def leg(x, y, a, b, col, hoof):
    """Bein mit Ober- und Unterschenkel, Winkel in Grad (0 = senkrecht nach unten, positiv = nach vorn/rechts)."""
    a, b = math.radians(a), math.radians(b)
    kx, ky = x + 62 * math.sin(a), y + 62 * math.cos(a)
    fx, fy = kx + 58 * math.sin(b), ky + 58 * math.cos(b)
    hx, hy = kx + 72 * math.sin(b), ky + 72 * math.cos(b)
    return (f'<path d="M{x} {y} L{kx:.1f} {ky:.1f} L{fx:.1f} {fy:.1f}" stroke="{col}" stroke-width="27" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M{fx:.1f} {fy:.1f} L{hx:.1f} {hy:.1f}" stroke="{hoof}" stroke-width="27" stroke-linecap="butt"/>')


def horse(col, mane, saddle, dark, run=None, wag=0, pole=0, happy=False):
    """Blick nach rechts, Mittelpunkt = Sattel. run = Galopp-Phase oder None (Karussellpose)."""
    if run is None: L = [(52, 70, -10), (72, 35, -45), (-82, -40, -5), (-62, -62, -25)]
    else:
        s = lambda p: math.sin(2 * math.pi * (run + p))
        L = [(52, 46 * s(0), 46 * s(0) - 34 + 28 * s(.2)), (72, 46 * s(.12), 46 * s(.12) - 34 + 28 * s(.32)),
             (-82, 44 * s(.5), 44 * s(.5) - 14 + 30 * s(.72)), (-62, 44 * s(.62), 44 * s(.62) - 14 + 30 * s(.84))]
    o = ""
    for i in (0, 2): o += leg(L[i][0], 44, L[i][1], L[i][2], dark, INK)
    # Schweif
    o += f'<path d="M-108 -18 C-160 {-40+wag:.0f} -185 {10+wag:.0f} -178 {70+wag:.0f} C-160 {50+wag:.0f} -150 {55+wag*.6:.0f} -140 {60+wag*.5:.0f} C-146 20 -130 10 -106 12 Z" fill="{mane}"/>'
    # Rumpf, Hals, Kopf in einem Pfad
    o += (f'<path d="M-112 4 C-116 -46 -70 -54 -30 -44 C0 -38 28 -46 48 -74 C64 -100 74 -126 96 -146 L104 -172 L118 -148 '
          f'C134 -142 144 -130 158 -108 C172 -90 182 -84 180 -70 C178 -56 160 -52 146 -60 C134 -66 126 -72 116 -72 '
          f'C112 -46 106 -14 96 18 C86 50 50 62 0 60 C-60 64 -108 50 -112 4 Z" fill="{col}"/>')
    # Mähne
    o += f'<path d="M104 -160 C80 -152 62 -128 50 -100 C40 -80 24 -62 2 -50 C22 -44 44 -52 58 -66 C56 -56 60 -52 64 -50 C76 -74 84 -104 108 -134 Z" fill="{mane}"/>'
    o += f'<circle cx="132" cy="-112" r="7.5" fill="{INK}"/>'
    o += f'<circle cx="170" cy="-76" r="4" fill="{INK}"/>'
    if happy: o += f'<path d="M144 -66 q12 8 24 -4" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    # Zaum und Sattel
    o += f'<path d="M150 -118 L140 -64 M118 -146 L122 -74" stroke="{saddle}" stroke-width="8" fill="none" stroke-linecap="round"/>'
    o += f'<path d="M-50 -50 Q-10 -34 30 -50 L36 14 Q-8 30 -52 14 Z" fill="{saddle}"/><path d="M-52 8 Q-8 24 36 8" stroke="{GOLD}" stroke-width="8" fill="none"/>'
    for i in (1, 3): o += leg(L[i][0], 44, L[i][1], L[i][2], col, INK)
    return o


def pole(x, y0, y1, w=16):
    o = f'<rect x="{x-w/2:.1f}" y="{y0:.1f}" width="{w}" height="{y1-y0:.1f}" rx="{w/2}" fill="{GOLD}"/>'
    return o + f'<rect x="{x-w/2+3:.1f}" y="{y0:.1f}" width="4" height="{y1-y0:.1f}" fill="#FFE6A3"/>'


COLS = [("#FFFFFF", "#FF9A5C", RED, "#D5DEF6"), ("#FF9A5C", "#0B1437", "#FFFFFF", "#E37F43"),
        ("#1B2A86", "#8FA3FF", "#FFD257", "#111C5E"), ("#FFD257", "#FFFFFF", RED, "#E3B63D")]


def carousel(t):
    """Seitenansicht mit echter Kreisbahn: hinten kleiner und gespiegelt."""
    cx = 540; a0 = 2 * math.pi * min(t, T_J + 2) / R
    o = f'<ellipse cx="{cx}" cy="1478" rx="470" ry="40" fill="#2C44C4"/>'
    o += f'<path d="M100 1400 H980 V1440 Q540 1500 100 1440 Z" fill="{RED}"/><ellipse cx="{cx}" cy="1400" rx="440" ry="46" fill="{CREAM}"/>'
    items = []
    for k in range(4):
        if k == 0 and t >= T_J: continue
        a = a0 + k * math.pi / 2; c = math.cos(a)
        items.append((c, a, k))
    items.sort()
    mid = f'<rect x="{cx-70}" y="800" width="140" height="600" fill="{CREAM}"/>'
    for j in range(-1, 4):
        xx = cx - 70 + ((j * 47 + a0 * 70) % 188) - 24
        x0, x1 = max(cx - 70, xx), min(cx + 70, xx + 22)
        if x1 > x0: mid += f'<rect x="{x0:.1f}" y="800" width="{x1-x0:.1f}" height="600" fill="{GOLD}" opacity=".55"/>'
    done = False
    for c, a, k in items:
        if c > 0 and not done: o += mid; done = True
        s = .84 + .2 * c; x = cx + 315 * math.sin(a); y = 1150 + 34 * c + 20 * math.sin(2 * a0 + k * 1.7) * (1 if k else 0)
        yb = 1400 + 36 * c
        sx = math.copysign(max(.22, min(1, abs(c) * 1.5)), c)
        o += pole(x, 790, yb, 14)
        o += f'<g transform="translate({x:.1f} {y:.1f}) scale({s*sx*1.02:.3f} {s*1.02:.3f})">{horse(*COLS[k])}</g>'
        o += pole(x, 790, y - 48 * s, 14)
    if not done: o += mid
    # Dach mit laufenden Streifen
    o += f'<clipPath id="dach"><path d="M540 622 L1000 770 Q1000 812 960 812 H120 Q80 812 80 770 Z"/></clipPath><g clip-path="url(#dach)"><rect x="60" y="600" width="960" height="230" fill="{CREAM}"/>'
    for j in range(-1, 8):
        u0 = ((j / 8 + (a0 / (2 * math.pi)) * .5) % 1); u1 = u0 + .0625
        f = lambda u: 540 + 470 * math.sin(math.pi * (min(u, 1) - .5))
        o += f'<path d="M540 615 L{f(u0):.1f} 772 V830 H{f(u1):.1f} V772 Z" fill="{RED}"/>'
    o += f'<rect x="60" y="770" width="960" height="8" fill="{INK}" opacity=".15"/></g><circle cx="540" cy="618" r="15" fill="{GOLD}"/>'
    # Lämpchen
    for j in range(13):
        on = (j + int(t * 5)) % 2
        o += f'<circle cx="{108+j*72}" cy="818" r="10" fill="{"#FFF0C2" if on else GOLD}"/>'
    return o


def draw(t):
    lo = ease((t - T_LOOP) / .36) if t >= T_LOOP else 0
    cam = 0 if t < T_J + .2 else ease((t - T_J - .2) / .9)
    if lo: cam = 1 - lo
    ct = t if t < T_LOOP else (t - DUR) + 4 * R       # Schluss fährt zurück aufs drehende Karussell
    o = ""
    # Hügel und Wiese, ziehen vorbei
    run = max(0, t - T_J) * 900
    for (amp, base, col, sp, wl) in ((60, 1330, "#A9C1FF", .18, 760), (34, 1400, "#7F97FF", .45, 540)):
        pts = " ".join(f"L{x} {base - amp*math.sin((x + run*sp)/wl*2*math.pi):.1f}" for x in range(0, 1081, 40))
        o += f'<path d="M0 1920 {pts} L1080 1920 Z" fill="{col}"/>'
    o += f'<rect x="0" y="1430" width="1080" height="490" fill="{GRASS}"/>'
    for j in range(9):
        x = (j * 157 - run) % 1413 - 120; y = 1500 + (j * 83) % 300
        o += f'<path d="M{x:.0f} {y} q8 -34 2 -46 M{x+14:.0f} {y} q2 -26 14 -38 M{x-12:.0f} {y} q-2 -22 -12 -30" stroke="#2438A8" stroke-width="7" fill="none" stroke-linecap="round"/>'
    if cam < 1:
        o += f'<g transform="translate({-1150*cam:.1f} 0)">{carousel(ct if lo else t)}</g>'
    # Titel: Runde 1 bis 4
    q = 1 - ease((t - T_J - .25) / .25)
    if lo: q = lo
    if q > 0:
        o += txt(540, 330, "In welcher Runde", 98, INK, 800, "middle", q, ID) + txt(540, 434, "bist du?", 98, RED, 800, "middle", q, ID)
        n = min(3, int(t / R)) if not lo else 0; tl = t - n * R if not lo else 9
        # dieselbe Ansage jede Runde: hüpft kurz
        p = 1 if n == 0 else ease(tl / .22); s = 1 + .10 * (1 - p)
        o += f'<g opacity="{q:.2f}" transform="translate(540 532) scale({s:.3f}) translate(-540 -532)"><path d="M520 570 L540 612 L566 570 Z" fill="#fff"/><rect x="110" y="480" width="860" height="104" rx="52" fill="#fff"/>'
        o += txt(540, 551, "«Nächstes Jahr wird es ruhiger.»", 54, INK, 800, "middle", 1, ID) + "</g>"
        o += f'<g opacity="{q:.2f}" transform="translate({-1150*cam:.1f} 0)"><g transform="translate(540 738) scale({s:.3f}) translate(-540 -738)"><rect x="330" y="684" width="420" height="104" rx="26" fill="{INK}"/>'
        o += txt(540, 757, f"Runde {n+1}: {YEARS[n]}", 58, "#FFD257", 800, "middle", 1, ID) + "</g></g>"
    # Das Pferd springt ab und galoppiert
    if t >= T_J and lo < 1:
        p = min(1, (t - T_J) / .75); e = 1 - (1 - p) ** 2
        x = 540 + 40 * math.sin(math.pi * p); land = 1272
        y = 1184 + (land - 1184) * e - 210 * math.sin(math.pi * p)
        ph = (t - T_J) * 2.3; hop = 16 * abs(math.sin(math.pi * ph)) if p >= 1 else 0
        shake = 0
        if T_OFF - .55 < t < T_OFF + .15: shake = 9 * math.sin(t * 46)
        tilt = -16 * math.cos(math.pi * p) if p < 1 else 3.5 * math.sin(2 * math.pi * ph) + shake
        s = 1.04 + .34 * ease((t - T_J) / 1.1)
        ox = 1250 * lo
        o += f'<ellipse cx="{x+ox:.0f}" cy="1462" rx="{190*s*.8:.0f}" ry="20" fill="#2438A8" opacity="{.5*p:.2f}"/>'
        # Stange
        pl = ""
        if t < T_OFF + .9:
            u = max(0, t - T_OFF)
            tr = f'translate({-620*u:.0f} {-520*u + 900*u*u:.0f}) rotate({-300*u:.0f} 0 -110)'
            pl = f'<g transform="{tr}">{pole(-8, -235, 110 if u else -44)}'
            if t > T_RUN - .1:
                a = ease((t - T_RUN + .1) / .25)
                # Fähnchen an der Stange
                pl += f'<g opacity="{a:.2f}"><path d="M-12 -238 H-336 L-308 -190 L-336 -142 H-12 Z" fill="{INK}"/>' + txt(-161, -177, "«Klar, mach ich.»", 35, "#FFD257", 800, "middle", 1, ID) + "</g>"
            pl += "</g>"
        o += f'<g transform="translate({x+ox:.1f} {y-hop:.1f}) rotate({tilt:.2f}) scale({s:.3f})">{pole(-8, 60, 112) if t < T_OFF else ""}{horse(*COLS[0], run=ph, wag=14*math.sin(2*math.pi*ph), happy=t>T_OFF)}{pl}</g>'
    # Zwischentext
    a = ease((t - T_RUN + .15) / .25) * (1 - ease((t - T_STEP + .2) / .2))
    if a > 0:
        o += txt(540, 400, "Abgesprungen.", 100, INK, 800, "middle", a, ID)
        o += txt(540, 514, "Und die Stange?", 100, RED, 800, "middle", a * ease((t - T_RUN - .45) / .25), ID)
    # Schritt für heute
    if t >= T_STEP:
        p = ease((t - T_STEP) / .35); v = p * (1 - lo)
        o += f'<g opacity="{v:.2f}" transform="translate(0 {60*(1-p):.1f})"><rect x="70" y="300" width="940" height="590" rx="48" fill="{INK}"/>'
        o += txt(540, 392, "Heute aufschreiben:", 50, "#C3D6FF", 700, "middle", 1, ID)
        o += txt(540, 500, "Was kommt nicht mit", 86, "#fff", 800, "middle", 1, ID)
        o += txt(540, 600, "in den nächsten Job?", 86, "#FFD257", 800, "middle", ease((t - T_STEP - .5) / .3), ID)
        q = ease((t - T_STEP - 1.2) / .3)
        o += txt(540, 704, "«Klar, mach ich.»", 78, "#fff", 700, "middle", q, "Caveat")
        z = ease((t - T_STEP - 1.6) / .3)
        if z > 0: o += f'<path d="M330 684 q210 -14 {420*z:.0f} -6" stroke="{RED}" stroke-width="10" fill="none" stroke-linecap="round"/>'
        q = ease((t - T_STEP - 2.0) / .3)
        o += f'<g opacity="{q:.2f}"><rect x="350" y="768" width="380" height="80" rx="40" fill="#35E06A"/>' + txt(540, 822, "Link in der Bio", 40, INK, 800, "middle", 1, ID) + "</g></g>"
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    fonts = os.path.expanduser("~/.fonts"); os.makedirs(fonts, exist_ok=True)
    subprocess.run(["cp", os.path.join(HERE, "..", "fonts", "Caveat.ttf"), fonts], check=True); subprocess.run(["fc-cache", "-f"])
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "aufbruch", f"{T_J:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    for k in range(4): put(soft_blip(587, .12, .04), .03 + k * R)
    put(soft_whoosh(.5, .03), T_J)
    for k in range(7): put(soft_blip(220 if k % 2 else 247, .07, .025), T_RUN + k / 4.6)
    put(soft_whoosh(.35, .025), T_OFF); put(page(.14, .04), T_STEP); put(soft_ping(880, .6, .05), T_STEP + .5)
    put(page(.12, .035), T_STEP + 1.6); put(soft_blip(880, .1, .03), T_STEP + 2.0)
    _t88.out = out; _t88.mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    open(f"{out}/{NAME}_voice_lines.txt", "w").write("""t97 Das Karussellpferd: Sprechtext für eine spätere Stimme (pro Zeile ab Sekunde)
0.0  Nächstes Jahr wird es ruhiger.
1.6  Nächstes Jahr wird es ruhiger.
3.1  Nächstes Jahr wird es ruhiger.
5.3  Abgesprungen. Und die Stange?
7.7  Heute aufschreiben: Was kommt nicht mit in den nächsten Job?
""")
    print("ok", out)
