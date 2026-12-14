"""t91 Neu gelernt? (Format F7 Handschrift-Notiz, Säule Auslöser-Fragen, neu 14.12.2026).
Häuschenpapier, Handschrift. Die Frage steht ab Frame 1: «Was hast du dieses Jahr im Job neu gelernt?»
Dann «1. 2. 3.» und 5 Sekunden Zeit (Zähler). Der Zuschauer versucht es selbst. Danach in Rot:
«Leer nach 5 Sekunden?» und «Kein Zufall. Ein Muster.» Zettel: «Fehlende Entwicklung ist ein Hauptgrund
zu gehen.» Quelle: Metaanalyse FAU Erlangen-Nürnberg / Uni Ulm 2025 (78 Studien, über 800'000 Beschäftigte;
Reihenfolge Stress/Überlastung vor fehlender Entwicklung vor schlechter Führung). Keine Diagnose, kein Kündigungsrat.
Loop: am Schluss bleibt nur die Frage stehen (= Frame 1).
Look: Häuschenpapier #F6F8FB, Raster hellblau, Tinte Blau #1E3A8A, Korrektur Rot #D2412F, gelber Zettel.
Schrift: Caveat (SIL OFL, tools/fonts/Caveat.ttf). Ton: music3.py «ruhig», Wendepunkt 10.6 s, weiche Effekte.
Aufruf: python3 t91_neu_gelernt.py [zielordner]"""
import sys, os, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
_f = os.path.expanduser("~/.fonts/Caveat.ttf")
if not os.path.exists(_f):
    os.makedirs(os.path.dirname(_f), exist_ok=True)
    shutil.copy(os.path.join(HERE, "..", "fonts", "Caveat.ttf"), _f)
    subprocess.run(["fc-cache", "-f"], check=True)
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, page, SR
from t88_austrittsgespraech import mix
NAME = "t91_neu_gelernt"; DUR = 13.8
BG = "#F6F8FB"; GRID = "#D3DEEC"; INK = "#1E3A8A"; RED = "#D2412F"; NOTE = "#FFE27A"; DK = "#1B1F27"
HW = "Caveat"; ID = "Inter Display"
T_NUM = 2.4; T_TIMER = 3.0; T_TEND = 8.0; T_R1 = 8.0; T_R2 = 9.3; T_END = 10.6; T_CTA = 11.4; T_BACK = 13.2
QX = 90


def grid():
    o = ""
    for x in range(0, 1081, 45): o += f'<line x1="{x}" y1="0" x2="{x}" y2="1920" stroke="{GRID}" stroke-width="2"/>'
    for y in range(0, 1921, 45): o += f'<line x1="0" y1="{y}" x2="1080" y2="{y}" stroke="{GRID}" stroke-width="2"/>'
    o += f'<line x1="70" y1="0" x2="70" y2="1920" stroke="#E8A0A0" stroke-width="3"/>'   # Randlinie
    return o
GRID_SVG = grid()


def write(t, st, d, x, y, s, fs, c, cid, w=600, anchor="start", op=1.0):
    """Handschrift von links nach rechts aufdecken (Clip-Rechteck wächst)."""
    if t < st: return ""
    p = min(1, (t - st) / d); est = len(s) * fs * .48
    x0 = x - est if anchor == "end" else (x - est / 2 if anchor == "middle" else x)
    wpx = (est + 40) * p
    return (f'<clipPath id="{cid}"><rect x="{x0-20:.0f}" y="{y-fs:.0f}" width="{wpx:.0f}" height="{fs*1.5:.0f}"/></clipPath>'
            f'<g clip-path="url(#{cid})">{txt(x, y, s, fs, c, w, anchor, op, HW)}</g>')


def fade_back(t):
    return 1 - ease((t - T_BACK) / .5) if t >= T_BACK else 1


def draw(t):
    o = GRID_SVG
    # Frage ab Frame 1, bleibt immer stehen (Loop)
    o += txt(QX, 330, "Was hast du dieses Jahr", 96, INK, 700, "start", 1, HW)
    o += txt(QX, 430, "im Job neu gelernt?", 96, INK, 700, "start", 1, HW)
    fb = fade_back(t)
    if fb <= 0: return o
    # Nummern 1. 2. 3. mit Linien
    for k in range(3):
        st = T_NUM + k * .18; y = 590 + k * 130
        if t >= st:
            a = ease((t - st) / .25) * fb
            o += txt(QX + 10, y, f"{k+1}.", 84, INK, 600, "start", a, HW)
            o += f'<line x1="{QX+90}" y1="{y+8}" x2="{QX+90+ 520*a:.0f}" y2="{y+8}" stroke="{INK}" stroke-width="3" opacity="{.35*a:.2f}"/>'
    # Zähler 5..1 rechts, mit schwindendem Ring
    if T_TIMER <= t < T_TEND + .4:
        a = ease((t - T_TIMER) / .3) * (1 - ease((t - T_TEND) / .4))
        rem = max(0.0, T_TEND - t); n = int(np.ceil(rem)) if rem > 0 else 0
        cx, cy, r = 880, 720, 95
        frac = rem / (T_TEND - T_TIMER)
        o += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFFFFF" stroke="{GRID}" stroke-width="10" opacity="{a:.2f}"/>'
        circ = 2 * 3.14159 * r
        o += (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{INK}" stroke-width="10" stroke-linecap="round" '
              f'stroke-dasharray="{circ*frac:.1f} {circ:.1f}" transform="rotate(-90 {cx} {cy})" opacity="{a:.2f}"/>')
        if n > 0: o += txt(cx, cy + 34, str(n), 96, INK, 800, "middle", a, ID)
        # Stift schwebt über «1.»
        bob = 8 * np.sin(t * 5)
        px, py = QX + 330, 596 + bob
        o += (f'<g opacity="{a:.2f}" transform="rotate(62 {px} {py})">'
              f'<rect x="{px-14}" y="{py-200}" width="28" height="170" rx="6" fill="#2B2F3A"/>'
              f'<rect x="{px-14}" y="{py-200}" width="28" height="30" rx="6" fill="{RED}"/>'
              f'<polygon points="{px-14},{py-30} {px+14},{py-30} {px},{py}" fill="#C9B79C"/>'
              f'<polygon points="{px-5},{py-10} {px+5},{py-10} {px},{py}" fill="{DK}"/></g>')
    # Rote Korrektur
    if t >= T_R1:
        o += write(t, T_R1, .7, QX, 1010, "Leer nach 5 Sekunden?", 92, RED, "r1", 700, "start", fb)
    if t >= T_R2:
        o += write(t, T_R2, .6, QX, 1110, "Kein Zufall. Ein Muster.", 92, RED, "r2", 700, "start", fb)
        p = ease((t - T_R2 - .6) / .35)
        if p > 0:   # Unterstreichung «Muster»
            o += f'<path d="M 590 1130 q 140 {14} {300*p:.0f} -4" stroke="{RED}" stroke-width="6" fill="none" stroke-linecap="round" opacity="{fb:.2f}"/>'
    # Zettel
    if t >= T_END:
        a = ease((t - T_END) / .4) * fb; dy = 30 * (1 - ease((t - T_END) / .4))
        o += (f'<g opacity="{a:.2f}" transform="rotate(-2 540 1260) translate(0 {dy:.0f})">'
              f'<rect x="96" y="1186" width="900" height="190" fill="#000" opacity=".10"/>'
              f'<rect x="90" y="1176" width="900" height="190" fill="{NOTE}"/>'
              f'{txt(540, 1255, "Fehlende Entwicklung", 58, DK, 800, "middle", 1, ID)}'
              f'{txt(540, 1330, "ist ein Hauptgrund zu gehen.", 50, DK, 600, "middle", 1, ID)}</g>')
    if t >= T_CTA:
        a = ease((t - T_CTA) / .4) * fb
        o += f'<rect x="250" y="1405" width="580" height="80" rx="40" fill="{INK}" opacity="{a:.2f}"/>'
        o += txt(540, 1459, "Kommentiere FAHRKARTE", 40, "#FFFFFF", 800, "middle", a, ID)
    if t >= T_END:
        a = ease((t - T_END) / .4) * .9 * fb
        o += txt(540, 1525, "Quelle: Metaanalyse FAU Erlangen-Nürnberg / Uni Ulm 2025,", 26, "#4A5568", 500, "middle", a, "Inter")
        o += txt(540, 1558, "78 Studien, über 800'000 Beschäftigte", 26, "#4A5568", 500, "middle", a, "Inter")
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "ruhig", f"{T_END:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(page(.12, .04), 0.05)
    for k in range(3): put(page(.08, .03), T_NUM + k * .18)
    for k in range(5): put(soft_blip(700 - 20 * k, .1, .03), T_TIMER + k)
    put(page(.14, .04), T_R1); put(page(.14, .04), T_R2)
    put(soft_ping(880, .6, .05), T_END)
    put(soft_blip(990, .1, .03), T_CTA)
    mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
