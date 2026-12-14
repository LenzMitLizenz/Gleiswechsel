"""t93 Wann zuletzt? (Format F3 POV-Meme «Kalender zurückblättern», Säule Auslöser-Fragen, neu 15.12.2026).
Situation aus dem Umfeld: Man hat um etwas gebeten (Pensum, Werkzeug, Ablauf, Lohn), passiert ist nichts.
Frage ab Frame 1: «Wann wurde zuletzt etwas verbessert, worum du gebeten hast?» Der Zuschauer blättert mit
dem Kalender selbst zurück und merkt, dass er keinen Monat findet.
Muster: Randstad Arbeitsbarometer 2025, Deutschland: nicht gewährte Verbesserungen 27 % (Kündigungsgrund, Mehrfachnennung).
Schritt für heute: beim nächsten Gespräch die Frage «Bis wann wird das umgesetzt?» stellen (Datum statt Vertröstung).
Keine Diagnose, kein «kündigen». Datumsneutral (kein «morgen im Büro»), passt auch in den Ferienmodus.
Loop: Schluss blendet zurück auf das Dezember-Blatt (= Frame 1).
Look: Indigo #1E1B4B, cremefarbene Kalenderblätter mit roter Kopfleiste, Akzent Gelb #FFD166.
Ton: music3.py «ruhig», Wendepunkt 8.0 s, weiche Effekte (page, soft_blip, soft_ping).
Aufruf: python3 t93_letzte_verbesserung.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, page, SR
from t88_austrittsgespraech import mix
NAME = "t93_letzte_verbesserung"; DUR = 11.0
BG = "#1E1B4B"; PAPER = "#FFF8EC"; RED = "#D94F3D"; INK = "#1B1A2E"; YEL = "#FFD166"; LT = "#C9C6F0"
ID = "Inter Display"
MONTHS = ["DEZ", "NOV", "OKT", "SEP", "AUG", "JUL", "JUN", "MAI"]
T0 = 0.5; STEP = 0.5            # Blättern: alle 0.5 s ein Monat zurück
T_NONE = T0 + STEP * (len(MONTHS) - 1) + 0.4   # 4.4 s
T_FACT = 5.6; T_STEP = 7.9; T_CTA = 8.9; T_LOOP = 10.4
CX, CY, CW, CH = 540, 860, 560, 560


def sheet(mi, op=1.0, dy=0, lift=0.0):
    """Kalenderblatt. lift 0..1: Blatt klappt nach oben weg (scale y)."""
    sy = max(1 - lift, .001)
    x0, y0 = -CW / 2, -CH / 2
    o = f'<g transform="translate({CX} {CY + dy:.0f}) translate(0 {y0}) scale(1 {sy:.3f}) translate(0 {-y0})" opacity="{op:.2f}">'
    o += f'<rect x="{x0+10}" y="{y0+16}" width="{CW}" height="{CH}" rx="22" fill="#000" opacity=".25"/>'
    o += f'<rect x="{x0}" y="{y0}" width="{CW}" height="{CH}" rx="22" fill="{PAPER}"/>'
    o += f'<path d="M{x0} {y0+22} a22 22 0 0 1 22 -22 h{CW-44} a22 22 0 0 1 22 22 v118 h{-CW} z" fill="{RED}"/>'
    for rx in (-150, 150):
        o += f'<rect x="{rx-10}" y="{y0-28}" width="20" height="56" rx="10" fill="#8E8AB8"/>'
    o += txt(0, y0 + 100, "2026", 58, "#FFFFFF", 800, "middle", 1, ID)
    o += txt(0, y0 + 360, MONTHS[mi], 190, INK, 800, "middle", 1, ID)
    o += txt(0, y0 + 470, "Verbessert: ?", 44, "#8A8799", 700, "middle", 1, ID)
    return o + "</g>"


def draw(t):
    o = ""
    # Frage ab Frame 1 (bleibt stehen)
    o += txt(540, 300, "Wann wurde zuletzt etwas", 60, "#FFFFFF", 800, "middle", 1, ID)
    o += txt(540, 380, "verbessert, worum du", 60, "#FFFFFF", 800, "middle", 1, ID)
    o += txt(540, 460, "gebeten hast?", 60, YEL, 800, "middle", 1, ID)
    # Blättern
    fade = 1.0
    if t >= T_NONE: fade = 1 - ease((t - T_NONE) / .4)         # Blatt tritt zurück
    if t >= T_STEP: fade = 0.0
    last = len(MONTHS) - 1
    if t >= T_LOOP:                                                     # Loop: Dezember kommt zurück
        o += sheet(0, ease((t - T_LOOP) / .5))
    elif t < T0:
        o += sheet(0, fade)
    elif t >= T0 + STEP * last:
        o += sheet(last, fade)
    else:
        idx = int((t - T0) / STEP); p = ((t - T0) - idx * STEP) / .22
        o += sheet(idx + 1, fade)
        if p < 1: o += sheet(idx, fade, 0, ease(p))                     # Blatt klappt nach oben weg
    # Auflösung
    if T_NONE <= t < T_STEP:
        a = ease((t - T_NONE) / .35) * (1 - ease((t - T_STEP + .3) / .3))
        o += txt(540, 820, "Kein Monat gefunden?", 74, "#FFFFFF", 800, "middle", a, ID)
        if t >= T_FACT:
            b = ease((t - T_FACT) / .35) * (1 - ease((t - T_STEP + .3) / .3))
            o += txt(540, 960, "Für 27 % ist genau das", 62, YEL, 800, "middle", b, ID)
            o += txt(540, 1040, "ein Kündigungsgrund.", 62, YEL, 800, "middle", b, ID)
    # Quelle (ab Zahl sichtbar bis Schluss)
    if T_FACT <= t < T_LOOP:
        q = ease((t - T_FACT) / .35) * (1 - ease((t - T_LOOP) / .3))
        o += txt(540, 1510, "«Nicht gewährte Verbesserungen» als Kündigungsgrund", 30, LT, 600, "middle", q, ID)
        o += txt(540, 1552, "Quelle: Randstad Arbeitsbarometer 2025, Deutschland", 30, LT, 600, "middle", q, ID)
    # Schritt für heute
    if T_STEP <= t < T_LOOP + .4:
        a = ease((t - T_STEP) / .35) * (1 - ease((t - T_LOOP) / .4))
        o += f'<rect x="110" y="700" width="860" height="360" rx="26" fill="{PAPER}" opacity="{a:.2f}"/>'
        o += txt(540, 780, "Beim nächsten Gespräch fragen:", 44, "#6B6880", 700, "middle", a, ID)
        if t >= T_STEP + .35:                     # max. 2 neue Zeilen gleichzeitig
            c = ease((t - T_STEP - .35) / .3) * (1 - ease((t - T_LOOP) / .4))
            o += txt(540, 900, "«Bis wann wird", 76, INK, 800, "middle", c, ID)
            o += txt(540, 990, "das umgesetzt?»", 76, INK, 800, "middle", c, ID)
        if t >= T_CTA:
            b = ease((t - T_CTA) / .35) * (1 - ease((t - T_LOOP) / .4))
            o += txt(540, 1160, "Ein Datum statt «schauen wir».", 50, "#FFFFFF", 700, "middle", b, ID)
            o += f'<rect x="330" y="1250" width="420" height="80" rx="40" fill="{YEL}" opacity="{b:.2f}"/>'
            o += txt(540, 1304, "Link in der Bio", 40, BG, 800, "middle", b, ID)
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "ruhig", f"{T_STEP:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_blip(660, .12, .04), 0.05)
    for j in range(len(MONTHS) - 1): put(page(.1, .03), T0 + STEP * j)
    put(soft_blip(740, .12, .04), T_NONE)
    put(soft_blip(880, .12, .04), T_FACT)
    put(soft_ping(988, .6, .05), T_STEP)
    put(soft_blip(880, .1, .03), T_CTA)
    put(page(.12, .03), T_LOOP)
    mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
