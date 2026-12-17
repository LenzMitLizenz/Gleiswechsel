"""t100 Ich bin heute krank (Format F8 Split-Screen, Säule Auslöser-Fragen / Umfeld, neu 17.12.2026, für Fr 25.12. 12:15).
Ein Satz geht raus: «Ich bin heute krank.» Darunter antworten zwei Teams. A: «Ausgerechnet heute?» «Und morgen wieder fit?»
B: «Gute Besserung.» «Wir regeln das hier.» Dann «Gleicher Satz. Zwei Teams.» und der Schritt für heute:
die letzte eigene Krankmeldung suchen und nachschauen, welche Antwort darunter steht. Die Hälften bleiben als A und B stehen.
Frage ab Frame 1, Tipp-Punkte ab 0 s, erste Antwort bei 0.6 s. Keine Studie, keine Diagnose, keine Gesundheitsaussage.
Look: oben Creme, Mitte Orangerot, unten Petrol. Ton: music3.py «aufbruch», Wendepunkt 7.2 s.
Aufruf: python3 t100_krankmeldung.py [zielordner]"""
import sys, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
import t88_austrittsgespraech as _t88
NAME = "t100_krankmeldung"; DUR = 11.6
BG = "#FFF6E6"; INK = "#26203A"; CA = "#E5532D"; CB = "#0F7C7A"; ID = "Inter Display"
T_A1, T_B1, T_A2, T_B2, T_TWO, T_STEP, T_ASK, T_CTA, T_LOOP = .6, 1.8, 3.0, 4.1, 5.5, 7.2, 8.4, 9.2, 11.25
YA, YB = 690, 1150   # Oberkante der Hälften
REPLIES = [("a1", "Ausgerechnet heute?", T_A1, YA + 60, "A"), ("a2", "Und morgen wieder fit?", T_A2, YA + 220, "A"),
           ("b1", "Gute Besserung.", T_B1, YB + 60, "B"), ("b2", "Wir regeln das hier.", T_B2, YB + 220, "B")]
WID = {"a1": 690, "a2": 760, "b1": 540, "b2": 660}


def fade(t, st, en=99, d=.25):
    return max(0, min(ease((t - st) / d), 1 - ease((t - en) / d) if t > en else 1))


def dots(t, y, op):
    if op <= 0: return ""
    o = f'<g opacity="{op:.2f}"><rect x="250" y="{y}" width="210" height="124" rx="46" fill="#fff"/>'
    for i in range(3):
        k = max(0, math.sin(t * 8 - i * .9))
        o += f'<circle cx="{307 + i*48}" cy="{y + 64 - 16*k:.1f}" r="13" fill="{INK}" opacity="{.35 + .5*k:.2f}"/>'
    return o + '</g>'


def bubble(t, key, s, st, y, side):
    if t < st: return ""
    p = ease((t - st) / .28); k = .82 + .18 * p; w = WID[key]
    return (f'<g opacity="{min(1, p*1.6):.2f}" transform="translate(250 {y+62}) scale({k:.3f}) translate(-250 {-(y+62)})">'
            f'<rect x="250" y="{y}" width="{w}" height="124" rx="46" fill="#fff"/>'
            f'{txt(294, y + 83, s, 60, CA if side == "A" else CB, 700, "start", 1, ID)}</g>')


def badge(t, y, s, c):
    b = 1
    if T_ASK <= t < T_LOOP: b = 1 + .14 * max(0, math.sin((t - T_ASK) * 5 - (0 if s == "A" else math.pi)))
    return (f'<g transform="translate(140 {y}) scale({b:.3f})"><circle r="74" fill="#fff"/>{txt(0, 32, s, 92, c, 800, "middle", 1, ID)}</g>')


def eigene(t, op):
    """Eigene Nachricht mit wackelndem Fieberthermometer und Frage."""
    if op <= 0: return ""
    r = 7 * math.sin(t * 7) * math.exp(-t * .5) if t < T_LOOP else 0
    th = (f'<g transform="translate(168 372) rotate({24 + r:.2f})"><rect x="-19" y="-92" width="38" height="150" rx="19" fill="#fff" stroke="{INK}" stroke-width="7"/>'
          f'<circle cy="66" r="33" fill="{CA}" stroke="{INK}" stroke-width="7"/><rect x="-7" y="{20 - 62*ease(t/1.2 if t < T_LOOP else 0):.1f}" width="14" height="{40 + 62*ease(t/1.2 if t < T_LOOP else 0):.1f}" fill="{CA}"/></g>')
    return (f'<g opacity="{op:.2f}">{th}<rect x="260" y="290" width="740" height="150" rx="52" fill="{INK}"/>'
            f'{txt(630, 389, "Ich bin heute krank.", 70, "#fff", 700, "middle", 1, ID)}'
            f'{txt(540, 590, "Was kommt bei dir zurück?", 74, INK, 800, "middle", 1, ID)}</g>')


def zwei(s1, s2, y1, fs1, fs2, op, c2=INK):
    return "" if op <= 0 else txt(540, y1, s1, fs1, INK, 800, "middle", op, ID) + txt(540, y1 + 118, s2, fs2, c2, 800, "middle", op, ID)


def draw(t):
    # oben
    o = eigene(t, 1 if t < T_TWO else 1 - ease((t - T_TWO) / .22))
    o += zwei("Gleicher Satz.", "Zwei Teams.", 425, 104, 104, fade(t, T_TWO + .2, T_STEP), CA)
    q = fade(t, T_STEP + .2, T_LOOP, .16)
    if q > 0:
        o += txt(540, 345, "Such heute deine", 78, INK, 800, "middle", q, ID) + txt(540, 440, "letzte Krankmeldung.", 78, INK, 800, "middle", q, ID)
        o += txt(540, 585, "Welche Antwort steht darunter?", 62, CA, 800, "middle", min(q, fade(t, T_ASK)), ID)
    # Hälften
    o += f'<rect y="{YA}" width="1080" height="{YB-YA}" fill="{CA}"/><rect y="{YB}" width="1080" height="{H-YB}" fill="{CB}"/>'
    o += badge(t, YA + 203, "A", CA) + badge(t, YB + 203, "B", CB)
    z = 1 - ease((t - T_LOOP) / .14) if t > T_LOOP else 1
    inner = "".join(bubble(t, *r) for r in REPLIES)
    for s1, y1, s2, y2 in ((T_A1, YA + 60, T_A2, YA + 220), (T_B1, YB + 60, T_B2, YB + 220)):
        if t < s1: inner += dots(t, y1, 1)
        elif t < s2: inner += dots(t, y2, ease((t - s1 - .35) / .2))
    o += f'<g opacity="{z:.2f}">{inner}</g>'
    r = fade(t, T_CTA, T_LOOP, .16)
    if r > 0: o += f'<g opacity="{r:.2f}"><rect x="250" y="1520" width="400" height="84" rx="42" fill="{INK}"/>{txt(450, 1577, "Link in der Bio", 44, "#fff", 800, "middle", 1, ID)}</g>'
    if t >= T_LOOP:
        l = ease((t - T_LOOP - .12) / .2); o += eigene(0, l) + dots(0, YA + 60, l) + dots(0, YB + 60, l)
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "aufbruch", f"{T_STEP:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_blip(330, .18, .05), T_A1); put(soft_blip(660, .18, .05), T_B1)
    put(soft_blip(294, .18, .05), T_A2); put(soft_blip(784, .18, .05), T_B2)
    put(soft_whoosh(.3, .03), T_TWO); put(soft_whoosh(.35, .03), T_STEP); put(page(.12, .04), T_STEP + .2)
    put(soft_ping(880, .5, .05), T_ASK); put(soft_blip(740, .1, .03), T_CTA)
    _t88.out = out; _t88.mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    open(f"{out}/{NAME}_voice_lines.txt", "w").write("""t100 Ich bin heute krank: Sprechtext für eine spätere Stimme (pro Zeile ab Sekunde)
0.0  Ich bin heute krank. Was kommt bei dir zurück?
5.5  Gleicher Satz. Zwei Teams.
7.2  Such heute deine letzte Krankmeldung.
8.4  Welche Antwort steht darunter?
""")
    print("ok", out)
