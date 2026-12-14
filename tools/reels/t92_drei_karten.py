"""t92 Drei Karten fürs Mitarbeitergespräch (Format F9 neu «Karteikarten», Säule Mitarbeitergespräch, neu 14.12.2026).
F9-Begründung: Lernkarten, die sich nacheinander umdrehen. Der Zuschauer bekommt ein greifbares Werkzeug
(die 3 Fragen auf eine Karte schreiben und ins Gespräch mitnehmen) statt einer Aussage. Neu gegenüber F1 Tipp-Reel:
kein Text-Editor, sondern ein Gegenstand, den man nachbauen kann; das Umdrehen erzeugt pro Frage einen eigenen Moment.
Fragen (Fokus Umfeld, die Antworten zeigen, ob es im Betrieb weitergeht):
  «Was soll ich weniger machen?» · «Wer entscheidet über meinen nächsten Schritt?» · «Wohin ging die Person vor mir?»
Schluss: «Die Antworten zeigen, ob es hier weitergeht.» Keine Zahlen, keine Versprechen.
Loop: Karte 3 dreht zurück auf die Rückseite «Frage 1» (= Frame 1).
Look: Petrol #0F4C5C, weisse Karteikarten mit roter Kopflinie und blauen Linien, Akzent Mint.
Ton: music3.py «aufbruch», Wendepunkt 10.5 s, weiche Effekte.
Aufruf: python3 t92_drei_karten.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
from t88_austrittsgespraech import mix
NAME = "t92_drei_karten"; DUR = 14.0
BG = "#0F4C5C"; CARD = "#FFFFFF"; RULE = "#BFD3EA"; REDL = "#E06A5A"; INK = "#14202B"; MINT = "#7FE0C2"; LT = "#D7ECEF"
ID = "Inter Display"
T_C = [3.0, 5.4, 8.3]; T_END = 10.5; T_CTA = 11.6; T_BACK = 13.4
QS = [("«Was soll ich", "weniger machen?»"), ("«Wer entscheidet über", "meinen nächsten Schritt?»"),
      ("«Wohin ging die", "Person vor mir?»")]
CX, CY, CW, CH = 540, 880, 820, 480


def card_svg(cx, cy, sx, rot, face, k, op=1.0):
    """Eine Karteikarte. face: 'back' (Frage n gross) oder 'front' (Fragetext). sx: horizontale Skalierung (Umdrehen)."""
    x0, y0 = -CW / 2, -CH / 2
    o = f'<g transform="translate({cx:.0f} {cy:.0f}) rotate({rot:.2f}) scale({max(sx, .001):.3f} 1)" opacity="{op:.2f}">'
    o += f'<rect x="{x0+10}" y="{y0+14}" width="{CW}" height="{CH}" rx="14" fill="#000" opacity=".18"/>'
    o += f'<rect x="{x0}" y="{y0}" width="{CW}" height="{CH}" rx="14" fill="{CARD}"/>'
    o += f'<line x1="{x0}" y1="{y0+92}" x2="{x0+CW}" y2="{y0+92}" stroke="{REDL}" stroke-width="4"/>'
    for j in range(1, 5):
        yy = y0 + 92 + j * 76
        o += f'<line x1="{x0}" y1="{yy}" x2="{x0+CW}" y2="{yy}" stroke="{RULE}" stroke-width="3"/>'
    if face == "back":
        o += txt(0, 60, f"Frage {k+1}", 110, INK, 800, "middle", 1, ID)
    else:
        o += txt(x0 + 40, y0 + 64, f"Frage {k+1} von 3", 34, "#7A8794", 600, "start", 1, ID)
        a, b = QS[k]
        fs = 64 if max(len(a), len(b)) <= 18 else 54
        o += txt(0, 20, a, fs, INK, 800, "middle", 1, ID)
        o += txt(0, 100, b, fs, INK, 800, "middle", 1, ID)
    return o + "</g>"


def flip(t, st, k):
    """Umdrehen über 0.4 s: erste Hälfte Rückseite schrumpft, zweite Hälfte Vorderseite wächst."""
    p = (t - st) / .4
    if p < .5: return card_svg(CX, CY, 1 - ease(p * 2), 0, "back", k)
    return card_svg(CX, CY, ease((p - .5) * 2), 0, "front", k)


def draw(t):
    o = ""
    # Kopf ab Frame 1
    o += txt(540, 330, "Nächstes Mitarbeitergespräch?", 62, "#FFFFFF", 800, "middle", 1, ID)
    o += txt(540, 420, "3 Fragen auf eine Karte.", 56, MINT, 700, "middle", 1, ID)
    # Stapel dahinter (Rückseiten), wird mit jeder Karte kleiner
    left = sum(1 for s in T_C if t < s)
    for j in range(left - 1, 0, -1):
        o += card_svg(CX + 14 * j, CY + 16 * j, 1, 2 * j, "back", 0, .9)
    if t >= T_BACK:                               # Loop: Stapel kommt zurück
        sa = ease((t - T_BACK) / .5)
        for j in (2, 1): o += card_svg(CX + 14 * j, CY + 16 * j, 1, 2 * j, "back", 0, .9 * sa)
    if t < T_C[0]:
        o += card_svg(CX, CY, 1, 0, "back", 0)
    for k, st in enumerate(T_C):
        nxt = T_C[k + 1] if k < 2 else None
        if t < st: break
        if nxt is not None and t >= nxt - .35:
            p = ease((t - nxt + .35) / .35)       # weg nach rechts oben
            if p < 1: o += card_svg(CX + 900 * p, CY - 200 * p, 1, 14 * p, "front", k, 1 - p)
            continue
        if k == 2 and t >= T_BACK:
            p = (t - T_BACK) / .5                  # Loop: zurück auf «Frage 1»
            if p < .5: o += card_svg(CX, CY, 1 - ease(p * 2), 0, "front", 2)
            else: o += card_svg(CX, CY, ease(min(1, (p - .5) * 2)), 0, "back", 0)
            continue
        o += flip(t, st, k) if t < st + .4 else card_svg(CX, CY, 1, 0, "front", k)
    # Schluss
    if T_END <= t:
        fa = 1 - ease((t - T_BACK) / .4) if t >= T_BACK else 1
        a = ease((t - T_END) / .4) * fa
        o += txt(540, 1240, "Die Antworten zeigen,", 60, "#FFFFFF", 700, "middle", a, ID)
        o += txt(540, 1320, "ob es hier weitergeht.", 64, MINT, 800, "middle", a, ID)
        if t >= T_CTA:
            a2 = ease((t - T_CTA) / .4) * fa
            o += f'<rect x="250" y="1400" width="580" height="80" rx="40" fill="{MINT}" opacity="{a2:.2f}"/>'
            o += txt(540, 1454, "Kommentiere FAHRKARTE", 40, BG, 800, "middle", a2, ID)
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "aufbruch", f"{T_END:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_blip(660, .12, .04), 0.05)
    for k, st in enumerate(T_C):
        put(page(.12, .04), st)
        if k > 0: put(soft_whoosh(.3, .025), st - .35)
    put(soft_ping(988, .6, .05), T_END)
    put(soft_blip(880, .1, .03), T_CTA)
    put(page(.12, .03), T_BACK)
    mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
