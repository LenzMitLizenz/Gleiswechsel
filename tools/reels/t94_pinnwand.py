"""t94 Die Pinnwand (Format F9 neu «Pinnwand im Pausenraum», Säule Auslöser-Fragen, neu 16.12.2026).
F9-Begründung: Ein Gegenstand, den jeder Betrieb hat (Pflege, Gastro, Detailhandel, Logistik, Werkstatt, Büro).
Der Wunsch hängt als Zettel da, jede vertröstende Antwort klebt einen Teil davon zu. Man SIEHT, wie er verschwindet.
Frage ab Frame 1: «Wie lange hängt dein Wunsch schon?» (Antwort: eine Zahl).
Muster: «3 Antworten. Kein Datum.» Keine Studie, keine Zahl aus einer Quelle.
Schritt für heute: «Bis wann entscheidest du das?» aufschreiben und beim nächsten Mal fragen.
Datumsneutral für den Ferienmodus. Loop: die Antworten fallen ab, der Wunsch hängt wieder frei (= Frame 1).
Look: Terracotta-Wand, Kork, gelber/blauer/rosa/grüner Zettel. Schrift: Caveat (SIL OFL), Inter Display.
Ton: music3.py «hell», Wendepunkt 6.6 s, weiche Effekte.
Aufruf: python3 t94_pinnwand.py [zielordner]"""
import sys, os, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
_f = os.path.expanduser("~/.fonts/Caveat.ttf")
if not os.path.exists(_f):
    os.makedirs(os.path.dirname(_f), exist_ok=True)
    shutil.copy(os.path.join(HERE, "..", "fonts", "Caveat.ttf"), _f)
    subprocess.run(["fc-cache", "-f"], check=True)
from scene import *
import random
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
from t88_austrittsgespraech import mix
NAME = "t94_pinnwand"; DUR = 11.0
BG = "#8F3F2B"; CORK = "#D8AE7A"; WOOD = "#5E3A22"; INK = "#1F2430"; CREAM = "#FFF4E2"; YEL = "#FFD95A"
HW = "Caveat"; ID = "Inter Display"
T_A = [1.5, 2.7, 3.9]; T_PAT = 5.0; T_STEP = 6.6; T_CTA = 8.0; T_LOOP = 10.4
# Antworten: x, y, Breite, Höhe, Drehung, Farbe, Zeile, Monat
ANS = [(345, 735, 480, 250, -4, "#BFE0F2", "«Schauen wir.»", "März"),
       (705, 930, 540, 250, 3, "#F7C6CF", "«Nach den Ferien.»", "August"),
       (370, 1085, 500, 250, -2, "#CFE8C2", "«Nächstes Jahr.»", "Dezember")]
random.seed(7)
DOTS = "".join(f'<circle cx="{random.randint(95,985)}" cy="{random.randint(555,1395)}" r="{random.choice([2,3,4])}" fill="{random.choice(["#B98A55","#E8C596","#A87945"])}" opacity=".55"/>' for _ in range(420))


def pin(x, y, c="#D2412F"):
    return (f'<ellipse cx="{x+5}" cy="{y+9}" rx="17" ry="13" fill="#000" opacity=".22"/>'
            f'<circle cx="{x}" cy="{y}" r="17" fill="{c}"/><circle cx="{x-5}" cy="{y-5}" r="5" fill="#fff" opacity=".6"/>')


def note(cx, cy, w, h, rot, col, inner, op=1.0, sc=1.0, pc="#D2412F"):
    o = f'<g transform="translate({cx:.1f} {cy:.1f}) rotate({rot:.2f}) scale({sc:.3f})" opacity="{op:.2f}">'
    o += f'<rect x="{-w/2+8}" y="{-h/2+12}" width="{w}" height="{h}" rx="5" fill="#000" opacity=".2"/>'
    o += f'<rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="5" fill="{col}"/>'
    return o + inner + pin(0, -h / 2 + 24, pc) + "</g>"


def draw(t):
    lo = ease((t - T_LOOP) / .5) if t >= T_LOOP else 0
    o = ""
    # Kopfzeile: Frage ab Frame 1, bleibt bis zum Schritt stehen
    o += txt(540, 360, "Wie lange hängt", 92, "#FFFFFF", 800, "middle", 1, ID)
    o += txt(540, 462, "dein Wunsch schon?", 92, YEL, 800, "middle", 1, ID)
    # Pinnwand
    o += f'<rect x="60" y="520" width="960" height="910" rx="14" fill="{WOOD}"/>'
    o += f'<rect x="84" y="544" width="912" height="862" rx="6" fill="{CORK}"/>' + DOTS
    # Wunsch
    w = txt(0, -50, "Bitte Dienstplan", 92, INK, 700, "middle", 1, HW)
    w += txt(0, 45, "früher aushängen.", 92, INK, 700, "middle", 1, HW)
    w += txt(0, 135, "Danke!", 84, INK, 700, "middle", 1, HW)
    o += note(540, 785, 700, 400, 1.5, YEL, w)
    # Antworten kleben den Wunsch zu
    for (x, y, bw, bh, r, c, s, m), st in zip(ANS, T_A):
        if t < st: continue
        p = ease((t - st) / .28)
        i = txt(0, 30, s, 72, INK, 700, "middle", 1, HW)
        i += txt(0, 96, m, 48, "#5A6070", 700, "middle", 1, HW)
        k = ANS.index((x, y, bw, bh, r, c, s, m))
        o += note(x, y - 40 * (1 - p) + 700 * lo * lo, bw, bh, r + 8 * lo * (-1) ** k, c, i,
                  min(1, p * 1.6) * max(0, 1 - 1.8 * lo), 1.18 - .18 * p, "#2E5FA3")
    # Muster
    if T_PAT <= t < T_STEP + .3:
        a = ease((t - T_PAT) / .3) * (1 - ease((t - T_STEP) / .25))
        o += f'<rect x="150" y="1235" width="780" height="140" rx="24" fill="{INK}" opacity="{a*.95:.2f}"/>'
        o += txt(540, 1326, "3 Antworten. Kein Datum.", 60, "#FFFFFF", 800, "middle", a, ID)
    # Schritt für heute: grosser weisser Zettel obendrauf
    if t >= T_STEP:
        p = ease((t - T_STEP) / .3)
        i = txt(0, -140, "Heute aufschreiben, nächstes Mal fragen:", 38, "#5A6070", 700, "middle", 1, ID)
        i += txt(0, -5, "«Bis wann", 136, "#C23321", 700, "middle", 1, HW)
        i += txt(0, 120, "entscheidest du das?»", 100, "#C23321", 700, "middle", 1, HW)
        o += note(540, 940 - 50 * (1 - p) + 700 * lo * lo, 850, 480, -1.2 - 6 * lo, "#FFFFFF", i,
                  min(1, p * 1.6) * max(0, 1 - 1.8 * lo), 1.12 - .12 * p)
    if t >= T_CTA:
        a = ease((t - T_CTA) / .35) * (1 - lo)
        o += f'<rect x="330" y="1280" width="420" height="88" rx="44" fill="{INK}" opacity="{a:.2f}"/>'
        o += txt(540, 1338, "Link in der Bio", 42, "#FFFFFF", 800, "middle", a, ID)
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "hell", f"{T_STEP:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_blip(660, .12, .04), 0.05)
    for k, st in enumerate(T_A):
        put(page(.12, .04), st); put(soft_blip(587 - 60 * k, .12, .03), st + .08)
    put(soft_blip(740, .12, .04), T_PAT)
    put(page(.14, .04), T_STEP); put(soft_ping(988, .6, .05), T_STEP + .1)
    put(soft_blip(880, .1, .03), T_CTA)
    put(soft_whoosh(.4, .025), T_LOOP)
    import t88_austrittsgespraech as _t88
    _t88.out = out
    mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
