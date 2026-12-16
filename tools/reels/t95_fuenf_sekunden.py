"""t95 5 Sekunden still (Format F4 Spannungs-Hook als Cartoon, Säule Verhandeln/Lohngespräch, neu 16.12.2026).
Der Zuschauer hält die Stille nach der Lohnzahl selbst aus: Uhr zählt 1 bis 5, im Kopf feilscht man sich selbst herunter
(«200 gehen auch.» «Oder ein Gutschein?» «Vergiss es!»), jeder Gedanke wird gestrichen. Dann redet der Chef.
Hook ab Frame 1: «Sag deine Zahl. Dann 5 Sekunden nichts.» Erste Bewegung 0.15 s.
Schritt für heute: Zahl laut sagen, auf 5 zählen. 300 ist ein Beispiel, kein Lohnversprechen, keine Studie.
Look: Sonnengelb, Cartoon am Tisch. Ton: music3.py «hell», Wendepunkt 6.5 s, weiche Effekte.
Aufruf: python3 t95_fuenf_sekunden.py [zielordner]"""
import sys, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from scene import *
import math
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
import t88_austrittsgespraech as _t88
NAME = "t95_fuenf_sekunden"; DUR = 11.4
BG = "#F6C53D"; INK = "#1C2233"; RED = "#C8321F"; GRN = "#16604A"; TEAL = "#1F6F78"; SKIN1 = "#F2C9A1"; SKIN2 = "#B9794E"
ID = "Inter Display"
T_SAY = .15; T_C = 1.5; T_BOSS = 6.5; T_STEP = 7.8; T_LOOP = 11.0
TH = [(2.0, "«200 gehen auch.»"), (3.5, "«Oder ein Gutschein?»"), (5.0, "«Vergiss es!»")]


def bubble(x, y, w, h, tx, ty, fill, inner, p, op=1):
    cx, cy = x + w / 2, y + h / 2; s = .85 + .15 * p
    return (f'<g opacity="{min(1, p*1.6)*op:.2f}" transform="translate({cx} {cy}) scale({s:.3f}) translate({-cx} {-cy})">'
            f'<path d="M{tx-34} {y+h-6} L{tx+6} {y+h+ty} L{tx+34} {y+h-6} Z" fill="{fill}"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="44" fill="{fill}"/>{inner}</g>')


def person(cx, cy, skin, hair, shirt, look, mouth, blink, dy=0, sweat=0, long=False):
    o = f'<g transform="translate({cx} {cy+dy:.1f})">'
    if long: o += f'<rect x="-112" y="-60" width="224" height="215" rx="80" fill="{hair}"/>'
    o += f'<path d="M-165 330 Q-165 150 0 145 Q165 150 165 330 Z" fill="{shirt}"/>'
    o += f'<rect x="-34" y="80" width="68" height="90" rx="30" fill="{skin}"/><circle r="100" fill="{skin}"/>'
    o += f'<path d="M-102 -8 Q-108 -112 0 -116 Q108 -112 102 -8 Q70 -62 0 -62 Q-70 -62 -102 -8 Z" fill="{hair}"/>'
    for ex in (-38, 38):
        if blink: o += f'<path d="M{ex-14} 4 H{ex+14}" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>'
        else: o += f'<circle cx="{ex}" cy="4" r="18" fill="#fff"/><circle cx="{ex+look:.1f}" cy="5" r="9" fill="{INK}"/>'
    o += f'<path d="{mouth}" stroke="{INK}" stroke-width="7" fill="none" stroke-linecap="round"/>'
    if sweat: o += f'<path d="M84 {-40+sweat*50:.0f} q14 22 0 30 q-14 -8 0 -30" fill="#5AB5E8"/>'
    return o + "</g>"


def draw(t):
    lo = ease((t - T_LOOP) / .36) if t >= T_LOOP else 0
    v = 1 - lo
    o = txt(540, 350, "Sag deine Zahl.", 104, INK, 800, "middle", 1, ID)
    o += txt(540, 460, "Dann 5 Sekunden nichts.", 80, RED, 800, "middle", 1, ID)
    silent = T_C <= t < T_BOSS
    # Figuren: links Chef, rechts du
    look_b = 9 * math.sin((t - T_C) * 1.9) if silent else 8
    m_b = "M-22 52 H22" if t < T_BOSS else "M-28 46 Q0 72 28 46"
    m_y = "M-26 48 Q0 66 26 48" if t < T_C else ("M-24 54 q8 -9 16 0 q8 9 16 0 q8 -9 16 0" if silent else "M-30 44 Q0 78 30 44")
    bl = (t % 2.3) > 2.18
    jit = 3 * math.sin(t * 26) if silent and t > 4.4 else 0
    o += person(290, 1180, SKIN1, "#6C6F78", TEAL, look_b, m_b, bl)
    o += person(790 + jit, 1180, SKIN2, "#2A1B16", "#E9552F", -8, m_y, (t + 1.1) % 2.3 > 2.18, 0, ((t * .8) % 1) if silent else 0, True)
    o += f'<rect x="0" y="1410" width="1080" height="510" fill="#8A4B2A"/><rect x="0" y="1410" width="1080" height="26" fill="#A65F38"/>'
    # Tasse auf dem Tisch
    o += f'<rect x="480" y="1340" width="90" height="84" rx="14" fill="#fff"/><path d="M570 1360 q40 4 0 46" stroke="#fff" stroke-width="12" fill="none"/>'
    # Deine Zahl
    if t >= T_SAY:
        p = ease((t - T_SAY) / .3)
        i = txt(590, 622, "«Ich möchte 300 mehr", 58, "#fff", 800, "middle", 1, ID) + txt(590, 692, "pro Monat.»", 58, "#fff", 800, "middle", 1, ID)
        o += bubble(220, 540, 740, 190, 840, 44, INK, i, p, v * (1 - ease((t - T_STEP) / .25)))
    # Stille-Uhr über dem Chef
    if T_C <= t < T_BOSS:
        a = ease((t - T_C) / .2); el = t - T_C; n = min(5, int(el) + 1); fr = min(.9999, el / 5)
        x, y = 290, 905; ang = 2 * math.pi * fr; r = 92
        o += f'<g opacity="{a:.2f}"><circle cx="{x}" cy="{y}" r="112" fill="#fff"/>'
        o += f'<path d="M{x} {y-r} A{r} {r} 0 {1 if fr>.5 else 0} 1 {x+r*math.sin(ang):.1f} {y-r*math.cos(ang):.1f}" stroke="{RED}" stroke-width="20" fill="none" stroke-linecap="round"/>'
        o += txt(x, y + 42, str(n), 118, INK, 800, "middle", 1, ID) + "</g>"
    # Gedanken: du feilschst dich selbst herunter, jeder wird gestrichen
    for k, (st, s) in enumerate(TH):
        en = TH[k + 1][0] if k < 2 else T_BOSS
        if not st <= t < en: continue
        p = ease((t - st) / .22); fs = 48; w = len(s) * 25 + 60; cx = 760 if w < 560 else 735
        o += f'<g opacity="{p:.2f}"><rect x="{cx-w/2}" y="{860-12*p:.1f}" width="{w}" height="112" rx="56" fill="#fff"/>'
        o += f'<circle cx="800" cy="990" r="16" fill="#fff"/><circle cx="794" cy="1028" r="10" fill="#fff"/>'
        o += txt(cx, 933 - 12 * p, s, fs, "#6A7080", 700, "middle", 1, ID)
        q = ease((t - st - .85) / .22)
        if q > 0: o += f'<path d="M{cx-w/2+26} {922-12*p:.1f} h{(w-52)*q:.1f}" stroke="{RED}" stroke-width="12" stroke-linecap="round"/>'
        o += "</g>"
    # Der Chef redet zuerst
    if t >= T_BOSS:
        p = ease((t - T_BOSS) / .28)
        i = txt(405, 911, "«Okay. Warum 300?»", 58, INK, 800, "middle", 1, ID)
        o += bubble(70, 825, 670, 134, 290, 66, "#fff", i, p, v * (1 - ease((t - T_STEP) / .25)))
    # Schritt für heute
    if t >= T_STEP:
        p = ease((t - T_STEP) / .35); dy = 60 * (1 - p)
        o += f'<g opacity="{p*v:.2f}" transform="translate(0 {dy:.1f})"><rect x="70" y="540" width="940" height="480" rx="48" fill="{GRN}"/>'
        o += txt(540, 630, "Heute Abend üben:", 50, "#BFE5D2", 700, "middle", 1, ID)
        o += txt(540, 750, "Zahl laut sagen.", 96, "#fff", 800, "middle", 1, ID)
        q = ease((t - T_STEP - .7) / .3)
        o += txt(540, 862, "Auf 5 zählen.", 96, "#FFE08A", 800, "middle", q, ID)
        q = ease((t - T_STEP - 1.3) / .3)
        o += f'<g opacity="{q:.2f}"><rect x="350" y="910" width="380" height="76" rx="38" fill="#fff"/>' + txt(540, 962, "Link in der Bio", 40, GRN, 800, "middle", 1, ID) + "</g></g>"
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "hell", f"{T_BOSS:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_blip(660, .12, .04), T_SAY)
    for k in range(5): put(soft_blip(440, .09, .03), T_C + k)
    for st, _ in TH: put(page(.12, .04), st + .85)
    put(soft_ping(880, .6, .05), T_BOSS); put(soft_whoosh(.35, .025), T_STEP)
    put(soft_blip(740, .12, .04), T_STEP + .7); put(soft_blip(880, .1, .03), T_STEP + 1.3)
    _t88.out = out; _t88.mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    open(f"{out}/{NAME}_voice_lines.txt", "w").write("""t95 5 Sekunden still: Sprechtext für eine spätere Stimme (pro Zeile ab Sekunde)
0.0  Sag deine Zahl. Dann fünf Sekunden nichts.
2.0  (Stille, nur die Uhr)
6.5  Okay. Warum 300?
7.8  Heute Abend üben: Zahl laut sagen, auf fünf zählen.
""")
    print("ok", out)
