"""t84 Die Zugtür (Experiment «Schärfer», Format C Spannungs-Hook, Gleis-Bild).
0-3.6 s: S-Bahn-Türen gleiten langsam zu, Warnlicht blinkt, Piepen. Auf der Scheibe «DEINE STELLE».
         Text: «Die Stelle, die dir gefällt:» / «seit 3 Wochen offen im Tab.»
3.6 s:   Türen zu (Schlag). «Bewerbungsfrist:» / «gestern.» (rot)
6.4-9.6: Zug fährt aus, leeres Perron. Gelb: «Nächste Verbindung:» / «diesmal einsteigen.»
Max. 2 Textzeilen gleichzeitig, Text ab Frame 1. Loop: leeres Perron -> neuer Zug mit offener Tür.
Ton: _sfx (nur Effekte, für Thilos Instagram-Sound) und Version mit music2.py (pluck, dur, Wendepunkt 3.6).
Aufruf: python3 t84_zugtuer.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
from t72_kuendigungskalender import audio
NAME = "t84_zugtuer"; DUR = 9.6; SHUT = 3.6; LEAVE = 6.4
BG = "#16202E"; WH = "#FFFFFF"; YL = "#FFD54A"; RD = "#FF5A5F"; GR = "#9AA7B8"
ID = "Inter Display"


def door_gap(t):
    if t >= SHUT: return 0
    p = t / SHUT
    return int(230 * (1 - p ** 1.6))  # halbe Öffnung in px


def train(xoff, gap, t, label=True):
    o = f'<g transform="translate({xoff} 0)">'
    # Wagenkasten
    o += '<rect x="-200" y="620" width="1480" height="760" rx="40" fill="#E4E7EB"/>'
    o += '<rect x="-200" y="1250" width="1480" height="70" fill="#D52B1E"/>'
    o += '<rect x="-200" y="660" width="1480" height="40" fill="#C9CED6"/>'
    # Seitenfenster
    for x in (-150, 870):
        o += f'<rect x="{x}" y="740" width="260" height="300" rx="20" fill="#1C2836"/>'
    # Türöffnung (Innenraum)
    o += '<rect x="290" y="720" width="500" height="600" fill="#0C121B"/>'
    o += '<rect x="300" y="760" width="480" height="40" fill="#F5E6A8" opacity=".35"/>'
    # Türflügel
    lw = 250 - gap
    for side in (0, 1):
        x = 290 if side == 0 else 540 + gap
        o += f'<rect x="{x}" y="720" width="{lw}" height="600" fill="#D8DCE2" stroke="#AEB5BF" stroke-width="6"/>'
        wx = x + 40 if side == 0 else x + 30
        o += f'<rect x="{wx}" y="780" width="{max(0, lw - 70)}" height="330" rx="16" fill="#2A3A4E"/>'
    if label:
        # Zielanzeige über der Tür, ab Frame 1 sichtbar
        o += '<rect x="330" y="632" width="420" height="78" rx="10" fill="#0B0B0B"/>'
        o += txt(540, 688, "DEINE STELLE", 46, "#FFB000", 800, "middle", 1, "Liberation Mono")
    # Warnlicht über der Tür
    blink = t < SHUT and int(t * 4) % 2 == 0
    o += f'<circle cx="800" cy="672" r="22" fill="{"#FF8A00" if blink else "#5A4630"}"/>'
    o += '</g>'
    return o


def draw(t):
    o = ''
    # Perron und Gleis
    o += '<rect x="0" y="1380" width="1080" height="540" fill="#3A4554"/>'
    o += '<rect x="0" y="1380" width="1080" height="26" fill="#F2F2F2"/>'
    o += '<rect x="0" y="1432" width="1080" height="10" fill="#FFFFFF" opacity=".75"/>'
    # Anzeigetafel
    o += '<rect x="640" y="300" width="0" height="0"/>'
    if t < LEAVE:
        xoff = 0
    else:
        p = (t - LEAVE) / 1.6
        xoff = int(-1800 * min(1, p ** 2))
    if xoff > -1700:
        o += train(xoff, door_gap(t), t)
    if t >= LEAVE + 1.0:
        # leeres Gleis, Abfahrtsanzeige
        op = min(1, (t - LEAVE - 1.0) / .4)
        o += f'<g opacity="{op:.2f}"><rect x="240" y="820" width="600" height="220" rx="18" fill="#0E2A5C"/>'
        o += txt(290, 905, "Nächster Zug", 44, WH, 700, "start", 1, ID)
        o += txt(290, 990, "in Kürze", 56, YL, 800, "start", 1, ID) + '</g>'
    # Text oben (max. 2 Zeilen)
    if t < SHUT:
        o += txt(80, 330, "Die Stelle, die dir gefällt:", 66, WH, 800, "start", 1, ID)
        o += txt(80, 420, "seit 3 Wochen offen im Tab.", 58, GR, 600, "start", 1, ID)
    elif t < LEAVE:
        s = 1 + .12 * max(0, 1 - (t - SHUT) / .2)
        o += txt(80, 330, "Bewerbungsfrist:", 72, WH, 800, "start", 1, ID)
        o += f'<g transform="translate(80 450) scale({s:.3f}) translate(-80 -450)">' + txt(80, 450, "gestern.", 110, RD, 800, "start", 1, ID) + '</g>'
    else:
        o += txt(80, 330, "Nächste Verbindung:", 80, YL, 800, "start", 1, ID)
        o += txt(80, 440, "diesmal einsteigen.", 80, YL, 800, "start", 1, ID)
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    beeps = [(round(.25 * k, 2), mix.blip(1760 if k % 2 == 0 else 1320, .09, .22), 1) for k in range(0, 14)]
    sfx = beeps + [(SHUT - .05, mix.boom(.6, .7), 1), (SHUT, mix.noise(.15, .3, 25), 1),
                   (LEAVE, mix.whoosh(1.2, .45, True), 1), (LEAVE + 1.1, mix.ping(990, .4, .25), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, str(SHUT), "dur", "pluck"], check=True)
        m = audio(sfx, DUR, wav)
        wavfile.write(f"{NAME}_mix.wav", mix.SR, (m * 32767).astype(np.int16))
        af = ["-af", "loudnorm=I=-14:TP=-1.5"] if mus else []
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{NAME}_stumm.mp4", "-i", f"{NAME}_mix.wav",
                        "-map", "0:v", "-map", "1:a", "-c:v", "copy", *af, "-c:a", "aac", "-b:a", "192k",
                        "-ar", "44100", "-shortest", f"{out}/{NAME}{suffix}.mp4"], check=True)
        os.remove(f"{NAME}_mix.wav")
        if wav: os.remove(wav)
    os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
