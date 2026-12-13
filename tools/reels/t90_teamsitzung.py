"""t90 Die Teamsitzung (Format F5 Gefühl vs. Realität, Säule Auslöser-Fragen, neu 14.12.2026).
Ein Sitzungstisch von oben, 10 Plätze. Erst die Frage «Wie viele sind wirklich dabei? Tipp eine Zahl.» (Gefühl),
dann färben sich die Plätze nach dem Gallup Engagement Index Deutschland 2025, auf 10 Personen gerundet (Realität):
10 % hoch gebunden -> 1, 77 % gering gebunden -> 8, 13 % innere Kündigung -> 1.
Dann die Auslöser-Frage an den Zuschauer: «Und du? Grün, Grau oder Rot?» Muster benennen ohne Diagnose:
«Grau ist kein Urteil. Aber ein Signal.» Am Schluss färben sich die Plätze zurück (Loop zum ersten Frame).
Look: Espresso #2E231D, Holztisch, Punkte Grün/Grau/Rot. Ton: Hausklang music3.py «hell», Wendepunkt 10.7 s, weiche Effekte.
Aufruf: python3 t90_teamsitzung.py [zielordner]"""
import sys, os, subprocess, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, page, SR
from t88_austrittsgespraech import mix
NAME = "t90_teamsitzung"; DUR = 13.5
BG = "#2E231D"; TABLE = "#8A6447"; TABLE2 = "#7A5740"; WH = "#FFFFFF"; LT = "#E9DCCF"
GN = "#3DDC97"; GR = "#A7AEB8"; RD = "#FF7A6B"; ID = "Inter Display"
T_Q = 1.5; T_TIP = 2.6; T_REV = 4.4; T_L = [4.7, 5.6, 6.9]; T_YOU = 8.8; T_END = 10.7; T_BACK = 12.9
CX, CY, RX, RY = 540, 800, 250, 170
# Sitzordnung: Index -> Farbe (1 grün, 8 grau, 1 rot), Reihenfolge des Einfärbens
COL = {0: GN, 6: RD}
ORDER = [0, 1, 2, 3, 4, 5, 7, 8, 9, 6]


def seat(k):
    a = -math.pi / 2 + k * 2 * math.pi / 10
    return CX + (RX + 95) * math.cos(a), CY + (RY + 85) * math.sin(a)


def seat_col(k, t):
    """Farbe und Füllgrad eines Platzes zur Zeit t"""
    i = ORDER.index(k); st = T_REV + i * .16
    if t < st: return None, 0
    a = ease((t - st) / .3)
    if t >= T_BACK: a *= 1 - ease((t - T_BACK) / .5)
    return COL.get(k, GR), a


def draw(t):
    o = ""
    # Kopfzeile ab Frame 1
    top_a = 1 - ease((t - T_YOU + .4) / .4) if t >= T_YOU - .4 else 1
    if top_a > 0:
        o += txt(540, 330, "Teamsitzung, 10 Leute.", 66, WH, 800, "middle", top_a, ID)
        if t >= T_Q: o += show(t, T_Q, 540, 430, "Wie viele sind wirklich dabei?", 52, LT, 700, "middle", ID)
        if t >= T_TIP and t < T_REV + .3:
            a = ease((t - T_TIP) / .35) * (1 - ease((t - T_REV) / .3)) if t >= T_REV else ease((t - T_TIP) / .35)
            o += f'<rect x="330" y="1210" width="420" height="96" rx="48" fill="{LT}" opacity="{a:.2f}"/>'
            o += txt(540, 1274, "Tipp eine Zahl.", 46, BG, 800, "middle", a, ID)
    if t >= T_YOU:
        o += show(t, T_YOU, 540, 340, "Und du?", 70, WH, 800, "middle", ID)
        a = ease((t - T_YOU - .3) / .35) if t >= T_YOU + .3 else 0
        if a > 0:
            parts = [("Grün,", GN, 225), ("Grau", GR, 415), ("oder Rot?", RD, 585)]
            for s, c, x in parts:
                o += txt(x, 440, s, 60, c, 800, "start", a, ID)
    # Tisch
    o += f'<ellipse cx="{CX}" cy="{CY+10}" rx="{RX}" ry="{RY}" fill="#000" opacity=".22"/>'
    o += f'<ellipse cx="{CX}" cy="{CY}" rx="{RX}" ry="{RY}" fill="{TABLE}"/>'
    o += f'<ellipse cx="{CX}" cy="{CY}" rx="{RX-28}" ry="{RY-24}" fill="none" stroke="{TABLE2}" stroke-width="4"/>'
    for k in range(3):   # Unterlagen auf dem Tisch
        x = CX - 120 + k * 110
        o += f'<rect x="{x}" y="{CY-40}" width="70" height="90" rx="6" fill="#F4EDE4" opacity=".85" transform="rotate({(-6+k*6)} {x+35} {CY})"/>'
    for k in range(10):
        x, y = seat(k)
        c, a = seat_col(k, t)
        o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="54" fill="none" stroke="{LT}" stroke-width="5" opacity=".55"/>'
        if a > 0:
            r = 54 * (.6 + .4 * a)
            o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{c}" opacity="{a:.2f}"/>'
    # Legende (Realität)
    leg = [(GN, "1 ist voll dabei"), (GR, "8 machen Dienst nach Vorschrift"), (RD, "1 hat innerlich gekündigt")]
    if T_REV <= t < T_END:
        fa = 1 - ease((t - T_END + .4) / .4) if t >= T_END - .4 else 1
        for k, (st, (c, s)) in enumerate(zip(T_L, leg)):
            if t < st: break
            a = ease((t - st) / .3) * fa; y = 1210 + k * 82
            o += f'<circle cx="150" cy="{y-17}" r="20" fill="{c}" opacity="{a:.2f}"/>'
            o += txt(195, y, s, 48, WH, 700, "start", a, ID)
    if t >= T_END:
        a = ease((t - T_END) / .4)
        o += f'<rect x="110" y="1130" width="860" height="230" rx="28" fill="{LT}" opacity="{a:.2f}"/>'
        o += txt(540, 1222, "Grau ist kein Urteil.", 56, BG, 700, "middle", a, ID)
        o += txt(540, 1306, "Aber ein Signal.", 60, BG, 800, "middle", a, ID)
    if t >= T_END + .8:
        a = ease((t - T_END - .8) / .4)
        o += f'<rect x="250" y="1390" width="580" height="80" rx="40" fill="{GN}" opacity="{a:.2f}"/>'
        o += txt(540, 1444, "Kommentiere FAHRKARTE", 40, BG, 800, "middle", a, ID)
    if t >= T_REV:
        a = ease((t - T_REV) / .4) * .85
        o += txt(540, 1515, "Quelle: Gallup Engagement Index Deutschland 2025,", 26, LT, 500, "middle", a, "Inter")
        o += txt(540, 1549, "10 % hoch, 77 % gering, 13 % keine Bindung, auf 10 gerundet", 26, LT, 500, "middle", a, "Inter")
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run(["python3", os.path.join(here, "..", "music3.py"), str(DUR), "m.wav", "hell", f"{T_END:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_blip(660, .12, .05), 0.05)
    put(soft_blip(740, .12, .04), T_Q)
    put(page(.12, .04), T_TIP)
    for i in range(10): put(soft_blip(620 + 30 * i, .1, .03), T_REV + i * .16)
    for k, st in enumerate(T_L): put(soft_blip(780 + 80 * k, .12, .04), st)
    put(page(.12, .04), T_YOU)
    put(soft_ping(988, .6, .05), T_END)
    mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
