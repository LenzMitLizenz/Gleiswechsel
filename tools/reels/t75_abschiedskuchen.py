"""t75 Der Abschiedskuchen (Experiment «Schärfer», Format C Spannungs-Hook, Schweizer Detail Abschiedskuchen).
0-3.3 s: Messer schwebt langsam über einem Kuchen «Alles Gute, Sandra!». Text «Sandra geht.» / «Nach 2 Jahren.»
3.3-6.5 s: Messer schneidet, Reihe mit 8 Kuchenstücken 2019 bis 2026 erscheint.
          Text «Du schneidest seit 8 Jahren» / «Abschiedskuchen für andere.»
6.5-9.6 s: Schluss gelb «Wann ist es» / «dein Kuchen?» (3.1 s). Loop: Messer hebt am Ende wieder an.
Max. 2 Textzeilen gleichzeitig, Text ab Frame 1. Cartoon, kein Blut, keine Verletzung.
Ton: _sfx (nur Effekte, für Thilos Instagram-Sound) und Version mit music2.py (bells, Wendepunkt 0).
Aufruf: python3 t75_abschiedskuchen.py [zielordner]"""
import sys, os, subprocess, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
from t72_kuendigungskalender import audio
NAME = "t75_abschiedskuchen"; DUR = 9.6; C1 = 3.3; C2 = 6.5
ID = "Inter Display"; WH = "#FFFFFF"; YL = "#FFD54A"; BG = "#1B2433"


def ease(p): p = max(0, min(1, p)); return p * p * (3 - 2 * p)


def knife(x, y, ang=0):
    """Tortenmesser, Spitze bei (x, y)."""
    return (f'<g transform="translate({x} {y}) rotate({ang}) scale(1.0)">'
            f'<path d="M0 0 L0 -330 Q38 -320 46 -250 L46 0 Z" fill="#DCE3EA" stroke="#9AA6B2" stroke-width="4"/>'
            f'<rect x="-8" y="-470" width="62" height="150" rx="16" fill="#5B3A29"/>'
            f'<circle cx="23" cy="-430" r="7" fill="#C9A27A"/><circle cx="23" cy="-370" r="7" fill="#C9A27A"/></g>')


def cake(cut):
    o = '<ellipse cx="540" cy="1330" rx="380" ry="70" fill="#E9EEF3"/>'  # Teller
    o += '<rect x="230" y="1080" width="620" height="240" fill="#7A4A2E"/>'
    o += '<ellipse cx="540" cy="1320" rx="310" ry="48" fill="#6A3F27"/>'
    o += '<ellipse cx="540" cy="1080" rx="310" ry="62" fill="#F6E7D2"/>'
    for k in range(9):  # Guss-Tropfen
        x = 255 + k * 70
        o += f'<rect x="{x}" y="1080" width="34" height="{40 + (k * 37) % 45}" rx="17" fill="#F6E7D2"/>'
    o += txt(540, 1094, "Alles Gute, Sandra!", 44, "#C2185B", 700, "middle", 1, "Lora")
    if cut > 0:  # Schnitt
        o += f'<line x1="540" y1="1040" x2="540" y2="{1040 + int(80 * cut)}" stroke="#5A321E" stroke-width="6"/>'
    return f'<g transform="translate(0 110)">{o}</g>'


def slices(p):
    o = ""
    for k in range(8):
        a = ease((p - k * .07) / .25)
        if a <= 0: continue
        x = 70 + k * 120; y = 1610
        o += f'<g opacity="{a:.2f}" transform="translate(0 {int((1 - a) * 30)})">'
        o += f'<path d="M{x} {y+80} L{x+100} {y+80} L{x+100} {y+22} L{x} {y} Z" fill="#7A4A2E"/>'
        o += f'<path d="M{x} {y} L{x+100} {y+22} L{x+100} {y+34} L{x} {y+12} Z" fill="#F6E7D2"/>'
        o += txt(x + 50, y + 130, str(2019 + k), 30, "#AFC0D4", 600, "middle", 1, "Inter") + '</g>'
    return o


def draw(t):
    o = f'<rect width="1080" height="1920" fill="{BG}"/>'
    o += '<rect x="0" y="1410" width="1080" height="510" fill="#2A3446"/>'  # Tisch
    if t < C1:
        o += txt(90, 360, "Sandra geht.", 104, WH, 800, "start", 1, ID)
        o += txt(90, 470, "Nach 2 Jahren.", 72, "#C9D3DF", 700, "start", 1, ID)
    elif t < C2:
        o += txt(90, 360, "Du schneidest seit 8 Jahren", 66, WH, 800, "start", 1, ID)
        o += txt(90, 450, "Abschiedskuchen für andere.", 66, WH, 800, "start", 1, ID)
    else:
        s = 1 + .08 * max(0, 1 - (t - C2) / .2)
        o += f'<g transform="translate(90 380) scale({s:.3f}) translate(-90 -380)">'
        o += txt(90, 380, "Wann ist es", 112, YL, 800, "start", 1, ID)
        o += txt(90, 505, "dein Kuchen?", 112, YL, 800, "start", 1, ID) + '</g>'
    # Messer: schwebt 0-3.3 langsam tiefer (mit leichtem Zittern), schneidet bis 3.7, hebt am Ende wieder an
    if t < C1:
        y = 1030 + 110 * ease(t / C1) + 4 * math.sin(t * 9)
        cut = 0
    elif t < C1 + .4:
        p = (t - C1) / .4; y = 1140 + 90 * ease(p); cut = ease(p)
    elif t < DUR - .9:
        y = 1230; cut = 1
    else:
        p = (t - (DUR - .9)) / .9; y = 1230 - 190 * ease(p); cut = 1
    o += cake(cut)
    o += knife(518, y, 0)
    if t >= C1 + .2:
        o += slices((t - C1 - .2) / 1.6)
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    sfx = [(0, mix.riser(C1 - .1, .16), 1), (C1, mix.noise(.25, .35, 18), 1), (C1 + .05, mix.boom(.5, .45), 1)]
    sfx += [(C1 + .2 + k * .112, mix.blip(660 + k * 60, .06, .18), 1) for k in range(8)]
    sfx += [(C2 - .05, mix.whoosh(.3, .4, True), 1), (C2 + .05, mix.ping(1320, .5, .3), 1), (DUR - .9, mix.whoosh(.6, .25, True), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, "0", "moll", "bells"], check=True)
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
