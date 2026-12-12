"""t87 Die 5 häufigsten Kündigungsgründe (Format F6/F9 «Selbst-Check», Säule Auslöser-Fragen, neu 12.12.2026).
Heller Look (Creme, Tinte, Grün). 5 Gründe erscheinen nacheinander mit leerer Checkbox und Prozentzahl
(Randstad Arbeitsbarometer 2025, Deutschland). Die Frage oben bleibt stehen: «Wie viele hakst du ab?»
Schluss: «3 oder mehr? Das ist kein schlechter Montag. Das ist ein Muster.» Der Zuschauer zählt selbst mit:
die Erkenntnis kommt von ihm, nicht von uns (Auslöser-Prinzip).
Ton: Hausklang music3.py «hell», Wendepunkt beim Schluss, weiche Pop-Klicks pro Zeile.
Aufruf: python3 t87_fuenf_gruende.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, SR
NAME = "t87_fuenf_gruende"; DUR = 13.0
BG = "#F4EFE6"; INK = "#1C2430"; GY = "#8A8F98"; GN = "#1F9D6B"; ID = "Inter Display"
ROWS = [("Zu tiefer Lohn", "37 %"), ("Toxische Kultur", "36 %"), ("Keine Work-Life-Balance", "33 %"),
        ("Kein Vertrauen in die Führung", "28 %"), ("Nichts wird besser", "27 %")]
T0 = 0.9; STEP = 1.45; END = T0 + 5 * STEP + .3       # Schluss ab ca. 8.45 s
Y0 = 640; DY = 150


def draw(t):
    o = txt(540, 330, "Die 5 häufigsten", 64, INK, 800, "middle", 1, ID)
    o += txt(540, 410, "Kündigungsgründe.", 64, INK, 800, "middle", 1, ID)
    o += txt(540, 500, "Wie viele hakst du ab?", 46, GN, 700, "middle", 1, ID)
    for k, (lab, pct) in enumerate(ROWS):
        st = T0 + k * STEP
        if t < st: break
        a = ease((t - st) / .3); y = Y0 + k * DY + int(18 * (1 - a))
        o += f'<rect x="110" y="{y-52}" width="62" height="62" rx="12" fill="none" stroke="{INK}" stroke-width="6" opacity="{a:.2f}"/>'
        o += txt(200, y, lab, 46, INK, 700, "start", a, ID)
        o += txt(970, y, pct, 46, GY, 700, "end", a, ID)
    if t >= END:
        a = ease((t - END) / .4)
        o += f'<rect x="80" y="1380" width="920" height="200" rx="28" fill="{INK}" opacity="{a:.2f}"/>'
        o += txt(540, 1460, "3 oder mehr? Kein schlechter Montag.", 44, "#FFFFFF", 700, "middle", a, ID)
        o += txt(540, 1530, "Das ist ein Muster.", 52, "#3DDC97", 800, "middle", a, ID)
    o += txt(540, 1660, "Quelle: Randstad Arbeitsbarometer 2025, Deutschland", 26, GY, 500, "middle", 1, "Inter")
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run(["python3", os.path.join(here, "..", "music3.py"), str(DUR), "m.wav", "hell", f"{END:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    for k in range(5):
        s = soft_blip(784 + 98 * k, .12, .05); i = int((T0 + k * STEP) * SR); fx[i:i + len(s)] += s
    s = soft_ping(988, .6, .05); i = int(END * SR); fx[i:i + len(s)] += s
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
    for f in ("m.wav", "mix.wav", f"{NAME}_stumm.mp4"): os.remove(f)
    print("ok", out)
