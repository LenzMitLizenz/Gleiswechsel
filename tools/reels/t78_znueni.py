"""t78 Znüni-Runde (Experiment «Schärfer», Format B POV-Meme, Schweizer Detail, ohne Fake-Interface).
0-4.6 s: «POV: Znüni um 9:30.» / «Alle reden übers Kündigen.» Kaffeeecke, 4 Tassen, Sprechblasen mit Ausgangs-Pfeil, Wandkalender 2023.
Harter Schnitt 4.6 s: Kalender blättert 2023 -> 2024 -> 2025 -> 2026, Text «Seit 3 Jahren.» (gelb) / «Gekündigt hat: niemand.» bis 9.2 s.
Loop: Ende 2026 -> Anfang 2023 (Zeitschleife). Max. 2 Textzeilen gleichzeitig, Text ab Frame 1.
Ton: _sfx (nur Effekte, für Thilos Instagram-Sound) und Version mit music2.py (piano, dur).
Aufruf: python3 t78_znueni.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
from t72_kuendigungskalender import audio
NAME = "t78_znueni"; DUR = 9.2; CUT = 4.6
BK = "#141414"; WH = "#FFFFFF"; GE = "#FFD54A"
ID = "Inter Display"


def bubble(x, y, s=1.0):
    o = f'<g transform="translate({x} {y}) scale({s:.3f})">'
    o += '<rect x="-70" y="-60" width="140" height="100" rx="30" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="6"/>'
    o += '<path d="M -20 38 L -34 72 L 6 40 Z" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="6" stroke-linejoin="round"/>'
    o += '<rect x="-14" y="40" width="22" height="8" fill="#FFFFFF"/>'
    # Ausgangs-Symbol: Tür mit Pfeil
    o += '<rect x="-42" y="-38" width="36" height="58" rx="4" fill="none" stroke="#2E7D32" stroke-width="7"/>'
    o += '<line x1="0" y1="-9" x2="44" y2="-9" stroke="#2E7D32" stroke-width="8" stroke-linecap="round"/>'
    o += '<path d="M 30 -24 L 46 -9 L 30 6" fill="none" stroke="#2E7D32" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
    return o + '</g>'


def cup(x, y, col):
    o = f'<rect x="{x-55}" y="{y-110}" width="110" height="110" rx="16" fill="{col}"/>'
    o += f'<path d="M {x+55} {y-85} q 45 0 45 35 q 0 35 -45 35" fill="none" stroke="{col}" stroke-width="16"/>'
    for k in (-20, 10):
        o += f'<path d="M {x+k} {y-130} q -14 -22 0 -44 q 14 -22 0 -44" fill="none" stroke="#B9B2A6" stroke-width="7" stroke-linecap="round" opacity=".7"/>'
    return o


def draw(t):
    after = t >= CUT
    o = '<rect width="1080" height="1920" fill="#E9E3D6"/>'
    if not after:
        o += txt(90, 380, "POV: Znüni um 9:30.", 92, BK, 800, "start", 1, ID)
        o += txt(90, 480, "Alle reden übers Kündigen.", 62, BK, 600, "start", 1, ID)
    else:
        s = 1 + .1 * max(0, 1 - (t - CUT) / .18)
        o += f'<g transform="translate(90 360) scale({s:.3f}) translate(-90 -360)">' + \
             f'<rect x="70" y="268" width="790" height="124" rx="14" fill="{BK}"/>' + \
             txt(100, 365, "Seit 3 Jahren.", 104, GE, 800, "start", 1, ID) + '</g>'
        o += txt(90, 490, "Gekündigt hat: niemand.", 68, BK, 700, "start", 1, ID)
    # Wandkalender
    if not after:
        year = "2023"
    else:
        dt = t - CUT
        year = "2023" if dt < .3 else ("2024" if dt < .6 else ("2025" if dt < .9 else "2026"))
    o += '<rect x="640" y="600" width="330" height="300" rx="14" fill="#FFFFFF" stroke="#C9C1B2" stroke-width="5"/>'
    o += '<rect x="640" y="600" width="330" height="80" rx="14" fill="#D7263D"/><rect x="640" y="650" width="330" height="30" fill="#D7263D"/>'
    o += txt(805, 660, "DEZEMBER", 44, WH, 800, "middle", 1, ID)
    o += txt(805, 820, year, 110, BK, 800, "middle", 1, ID)
    for k, cx in enumerate((700, 760, 850, 910)):
        o += f'<circle cx="{cx}" cy="612" r="9" fill="#555"/>'
    # Wanduhr
    o += '<circle cx="290" cy="760" r="120" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="12"/>'
    for k in range(12):
        a = k * np.pi / 6
        o += f'<line x1="{290+95*np.sin(a):.0f}" y1="{760-95*np.cos(a):.0f}" x2="{290+108*np.sin(a):.0f}" y2="{760-108*np.cos(a):.0f}" stroke="#1E1E1E" stroke-width="6"/>'
    o += '<line x1="290" y1="760" x2="290" y2="672" stroke="#1E1E1E" stroke-width="8" stroke-linecap="round" transform="rotate(180 290 760)"/>'
    o += '<line x1="290" y1="760" x2="290" y2="700" stroke="#1E1E1E" stroke-width="12" stroke-linecap="round" transform="rotate(285 290 760)"/>'
    o += '<circle cx="290" cy="760" r="10" fill="#1E1E1E"/>'
    # Sprechblasen (poppen nacheinander auf)
    for k, (bx, by) in enumerate(((170, 1010), (420, 960), (660, 1010), (900, 960))):
        st = .5 + k * .45
        if t >= st:
            p = min(1, (t - st) / .15)
            o += bubble(bx, by, .6 + .4 * p)
    # Tisch und Tassen
    o += '<rect x="0" y="1300" width="1080" height="56" fill="#9C7A54"/><rect x="0" y="1356" width="1080" height="564" fill="#7E6043"/>'
    for (cx, col) in ((150, "#4FA3D9"), (400, "#E9B44C"), (650, "#6BA84F"), (900, "#D7263D")):
        o += cup(cx, 1300, col)
    o += '<path d="M 512 1300 q 37 -60 75 0 z" fill="#D9A05B" stroke="#A8743A" stroke-width="5"/>'
    # Gipfeli
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, "#E9E3D6")
    sfx = [(0, mix.blip(1320, .08, .2), 1)] + [(.5 + k * .45, mix.blip(880 + 110 * k, .07, .22), 1) for k in range(4)] + \
          [(CUT - .06, mix.whoosh(.3, .45, False), 1), (CUT, mix.boom(.7, .6), 1),
           (CUT + .3, mix.noise(.08, .15, 40), 1), (CUT + .6, mix.noise(.08, .15, 40), 1), (CUT + .9, mix.noise(.08, .15, 40), 1), (CUT + 1.1, mix.ping(990, .35, .25), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, str(CUT), "dur", "piano"], check=True)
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
