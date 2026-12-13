"""t89 Gleiche Zeit, anderes Gleis: das Lohngespräch (Format F8 Split-Screen, Säule Verhandeln/Lohngespräch, neu 13.12.2026).
Oben Gleis 1 (Nachtblau): wartet aufs Lohngespräch, hofft, dass es jemand merkt; die Uhr läuft.
Unten Gleis 2 (Sand): bereitet es heute vor, ein Zettel mit 3 Zeilen füllt sich.
Schluss mit konkreter Übung: «Drei Zeilen. Heute Abend.» Keine Lohnversprechen, nur Vorbereitung.
Ton: Hausklang music3.py «aufbruch», Wendepunkt beim Schluss, weiche Effekte.
Aufruf: python3 t89_gleiche_zeit.py [zielordner]"""
import sys, os, subprocess, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
from t88_austrittsgespraech import mix
NAME = "t89_gleiche_zeit"; DUR = 14.0
TOP = "#1F2A44"; BOT = "#EADCC4"; WH = "#FFFFFF"; LT = "#AEB9D0"; INK = "#1C2430"; BR = "#7A5A40"; GN = "#1F9D6B"
ID = "Inter Display"
T_TOP1 = 0.3; T_BOT1 = 2.2; T_TOP2 = 4.0; T_CARD = 5.4; T_L = [5.7, 7.3, 8.9]; T_END = 10.2
LINES = ["Was ich 2026 übernommen habe", "Was es dem Team gebracht hat", "Was ich vorschlage"]


def clock(cx, cy, r, t, a):
    ang = t * 140                                   # Minutenzeiger dreht schnell: Zeit vergeht
    o = f'<g opacity="{a:.2f}"><circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{LT}" stroke-width="7"/>'
    for k in range(12):
        x1 = cx + (r - 14) * math.sin(k * math.pi / 6); y1 = cy - (r - 14) * math.cos(k * math.pi / 6)
        o += f'<circle cx="{x1:.1f}" cy="{y1:.1f}" r="4" fill="{LT}"/>'
    for ln, sp, w in ((r * .78, ang, 6), (r * .5, ang / 12 + 150, 9)):
        x = cx + ln * math.sin(math.radians(sp)); y = cy - ln * math.cos(math.radians(sp))
        o += f'<line x1="{cx}" y1="{cy}" x2="{x:.1f}" y2="{y:.1f}" stroke="{WH}" stroke-width="{w}" stroke-linecap="round"/>'
    return o + '</g>'


def draw(t):
    o = f'<rect width="1080" height="960" fill="{TOP}"/><rect y="960" width="1080" height="960" fill="{BOT}"/>'
    dim = 1 - .75 * ease((t - T_END + .3) / .4) if t >= T_END - .3 else 1
    o += f'<g opacity="{dim:.2f}">'
    # Gleis 1
    o += txt(90, 300, "GLEIS 1", 34, LT, 800, "start", 1, "Inter", 3)
    o += o_show(t, T_TOP1, 90, 420, "Wartet aufs Lohngespräch.", 54, WH)
    o += o_show(t, T_TOP2, 90, 500, "Hofft, dass es jemand merkt.", 54, LT, 600)
    o += clock(870, 720, 110, t, ease(t / .3))
    # Gleis 2
    o += txt(90, 1050, "GLEIS 2", 34, BR, 800, "start", 1, "Inter", 3)
    o += o_show(t, T_BOT1, 90, 1150, "Bereitet es heute vor.", 54, INK)
    if t >= T_CARD:
        a = ease((t - T_CARD) / .35)
        o += f'<g opacity="{a:.2f}" transform="translate(0 {int(24*(1-a))})"><rect x="90" y="1210" width="900" height="330" rx="20" fill="#FFFFFF"/>'
        for k, (st, ln) in enumerate(zip(T_L, LINES)):
            y = 1300 + k * 92
            o += f'<line x1="200" y1="{y+16}" x2="940" y2="{y+16}" stroke="#E7E1D6" stroke-width="3"/>'
            o += txt(130, y, f"{k+1}", 46, GN, 800, "start", 1, ID)
            if t >= st:
                n = min(len(ln), int((t - st) * 18) + 1)
                o += txt(200, y, ln[:n], 44, INK, 700, "start", 1, ID)
        o += '</g>'
    o += '</g>'
    # Hook ab Frame 1: Mittelpill
    pa = 1 if t < T_END - .3 else 1 - ease((t - T_END + .3) / .3)
    if pa > 0:
        o += f'<rect x="240" y="912" width="600" height="96" rx="48" fill="{GN}" opacity="{pa:.2f}"/>'
        o += txt(540, 976, "Gleiche Zeit. Anderes Gleis.", 42, WH, 800, "middle", pa, ID)
    if t >= T_END:
        a = ease((t - T_END) / .4)
        o += f'<rect x="90" y="740" width="900" height="420" rx="32" fill="{WH}" opacity="{a:.2f}"/>'
        o += txt(540, 850, "ÜBUNG FÜR HEUTE", 34, GN, 800, "middle", a, "Inter", 3)
        o += txt(540, 960, "Drei Zeilen aufschreiben.", 62, INK, 800, "middle", a, ID)
        o += txt(540, 1040, "Nicht leer ins Lohngespräch.", 50, INK, 600, "middle", a, ID)
    return o


def o_show(t, st, x, y, s, fs, c, w=700):
    return show(t, st, x, y, s, fs, c, w, "start", ID)


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, TOP)
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run(["python3", os.path.join(here, "..", "music3.py"), str(DUR), "m.wav", "aufbruch", f"{T_END:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_whoosh(.4, .04), 0.0)
    put(soft_blip(587, .12, .05), T_TOP1); put(soft_blip(740, .12, .05), T_BOT1); put(soft_blip(554, .12, .05), T_TOP2)
    put(page(.12, .05), T_CARD)
    for k, st in enumerate(T_L): put(soft_blip(784 + 98 * k, .12, .05), st)
    put(soft_ping(988, .6, .05), T_END)
    mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
