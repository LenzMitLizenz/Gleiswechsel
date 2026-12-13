"""t88 Das Austrittsgespräch (Format F9 neu «Formular», Säule Auslöser-Fragen, neu 13.12.2026).
Begründung F9: Ein Formular ist ein Ding aus dem Arbeitsalltag, das jeder kennt. Die offizielle Antwort ist
angekreuzt («Neue Herausforderung»), daneben klebt ein Zettel mit dem, was laut Forschung wirklich dahinter steckt.
Der Zuschauer vergleicht selbst und beantwortet die Frage «Hast du so einen Grund? Ja oder Nein.» für sich.
Zahlen/Reihenfolge: Metaanalyse FAU Erlangen-Nürnberg / Uni Ulm 2025 (78 Studien, über 800'000 Beschäftigte):
Stress und Überlastung vor fehlender Entwicklung vor schlechter Führung; rund ein Viertel der Gründe wird verschwiegen.
Look: Stahlblau, weisse Formularkarte, gelber Zettel. Ton: Hausklang music3.py «ruhig», weiche Effekte.
Aufruf: python3 t88_austrittsgespraech.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, page, SR
NAME = "t88_austrittsgespraech"; DUR = 14.0
BG = "#2E4A6B"; CARD = "#FFFFFF"; INK = "#1C2430"; GY = "#7C8594"; NOTE = "#FFE27A"; LT = "#DCE6F2"; GN = "#3DDC97"
ID = "Inter Display"
T_NOTE = 2.4; T_L = [3.6, 4.7, 5.8]; T_FACT = 6.9; T_Q = 9.2; T_END = 11.3
LINES = ["Stress, Überlastung", "Keine Entwicklung", "Schlechte Führung"]


def tick(x, y, a):
    return (f'<rect x="{x}" y="{y-50}" width="58" height="58" rx="10" fill="none" stroke="{INK}" stroke-width="5"/>'
            f'<path d="M{x+12} {y-22} L{x+26} {y-8} L{x+50} {y-40}" stroke="{INK}" stroke-width="7" fill="none" '
            f'stroke-linecap="round" stroke-linejoin="round" opacity="{a:.2f}"/>')


def draw(t):
    fade = 1 - ease((t - T_Q + .5) / .5) if t >= T_Q - .5 else 1     # Formular + Zettel gehen vor der Frage weg
    o = txt(540, 330, "Austrittsgespräch.", 72, "#FFFFFF", 800, "middle", 1, ID)
    if fade > 0:
        o += f'<g opacity="{fade:.2f}">'
        o += f'<rect x="90" y="420" width="900" height="330" rx="26" fill="{CARD}"/>'
        o += txt(140, 510, "GRUND DER KÜNDIGUNG", 32, GY, 700, "start", 1, "Inter", 2)
        o += tick(140, 640, 1)
        o += txt(230, 628, "Neue Herausforderung", 54, INK, 700, "start", 1, ID)
        o += f'<line x1="140" y1="700" x2="940" y2="700" stroke="#E3E6EB" stroke-width="3"/>'
        if t >= T_NOTE:
            a = ease((t - T_NOTE) / .35); dy = int(30 * (1 - a))
            o += f'<g transform="translate(0 {dy}) rotate(-2 540 1040)" opacity="{a:.2f}">'
            o += f'<rect x="130" y="810" width="820" height="460" rx="8" fill="{NOTE}"/>'
            o += f'<rect x="130" y="810" width="820" height="34" fill="#F2D35E"/>'
            o += txt(180, 920, "Was dahinter steckt:", 52, INK, 800, "start", 1, ID)
            for k, (st, ln) in enumerate(zip(T_L, LINES)):
                if t < st: break
                b = ease((t - st) / .3)
                o += txt(180, 1030 + k * 90, f"{k+1}", 50, "#B08A00", 800, "start", b, ID)
                o += txt(240, 1030 + k * 90, ln, 50, INK, 700, "start", b, ID)
            o += '</g>'
        if t >= T_FACT:
            a = ease((t - T_FACT) / .35)
            o += txt(540, 1380, "Und rund ein Viertel der Gründe", 46, "#FFFFFF", 700, "middle", a, ID)
            o += txt(540, 1442, "wird gar nicht genannt.", 46, NOTE, 800, "middle", a, ID)
        o += '</g>'
    if t >= T_Q:
        a = ease((t - T_Q) / .4)
        o += txt(540, 760, "Hast du so einen Grund?", 66, "#FFFFFF", 800, "middle", a, ID)
        o += txt(540, 850, "Ja oder Nein.", 56, LT, 600, "middle", a, ID)
    if t >= T_END:
        a = ease((t - T_END) / .4)
        o += f'<rect x="90" y="990" width="900" height="250" rx="28" fill="{NOTE}" opacity="{a:.2f}"/>'
        o += txt(540, 1092, "Dann ist es kein Detail.", 54, INK, 700, "middle", a, ID)
        o += txt(540, 1178, "Dann ist es dein Grund.", 58, INK, 800, "middle", a, ID)
    o += txt(540, 1525, "Quelle: Metaanalyse FAU Erlangen-Nürnberg / Uni Ulm 2025,", 26, LT, 500, "middle", .8, "Inter")
    o += txt(540, 1561, "78 Studien, über 800'000 Beschäftigte", 26, LT, 500, "middle", .8, "Inter")
    return o


def mix(fx, mu, out, NAME):
    """Effekte mindestens 8 dB unter der Musik (RMS der aktiven Effekt-Stellen gegen Musik-RMS)."""
    act = np.abs(fx) > 1e-4
    fr = np.sqrt(np.mean(fx[act] ** 2)) if act.any() else 1
    mr = np.sqrt(np.mean(mu ** 2))
    fx = fx * min(1.0, mr * 10 ** (-9 / 20) / fr)
    for suffix, with_music in (("", True), ("_sfx", False)):
        m = np.zeros((len(fx), 2)); m += fx[:, None]
        if with_music:
            n = min(len(m), len(mu)); m[:n] += mu[:n]
        m /= np.abs(m).max() + 1e-9; m *= .7
        wavfile.write("mix.wav", SR, (m * 32767).astype(np.int16))
        target = "loudnorm=I=-16:TP=-2:LRA=7" if with_music else "loudnorm=I=-24:TP=-6"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{NAME}_stumm.mp4", "-i", "mix.wav", "-map", "0:v", "-map", "1:a",
                        "-c:v", "copy", "-af", target, "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest",
                        f"{out}/{NAME}{suffix}.mp4"], check=True)
        if not with_music:   # loudnorm trifft bei spärlichen Effekten das Ziel nicht: auf -24 LUFS nachziehen
            f = f"{out}/{NAME}{suffix}.mp4"
            r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
            i_ = float(r.split("Integrated loudness:")[1].split("I:")[1].split("LUFS")[0])
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-c:v", "copy", "-af", f"volume={-24 - i_:.2f}dB",
                            "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "tmp_sfx.mp4"], check=True)
            os.replace("tmp_sfx.mp4", f)
    os.remove("mix.wav")


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run(["python3", os.path.join(here, "..", "music3.py"), str(DUR), "m.wav", "ruhig", f"{T_END:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_blip(660, .12, .05), 0.05)
    put(page(.12, .05), T_NOTE)
    for k, st in enumerate(T_L): put(soft_blip(740 + 90 * k, .12, .05), st)
    put(soft_blip(880, .14, .05), T_FACT)
    put(page(.12, .04), T_Q)
    put(soft_ping(988, .6, .05), T_END)
    mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
