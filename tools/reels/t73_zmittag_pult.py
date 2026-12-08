"""t73 Zmittag am Pult (Experiment «Schärfer», Format B POV-Meme, Schweizer Detail).
0-4.6 s: «POV: Zmittag am Pult,» / «damit du um 17 Uhr raus bist.» Wanduhr 12:04, Tageslicht.
Harter Schnitt 4.6 s: Uhr 18:40 (rot), Fenster dunkel, Text «18:40.» / «Immer noch am Pult.» bis 8.4 s.
Max. 2 Textzeilen gleichzeitig, Text ab Frame 1. Loop: Ende dunkel -> Anfang hell (Zeitschleife).
Ton: _sfx (nur Effekte, für Thilos Instagram-Sound) und Version mit music2.py (marimba, dur).
Aufruf: python3 t73_zmittag_pult.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
from t72_kuendigungskalender import audio
NAME = "t73_zmittag_pult"; DUR = 8.4; CUT = 4.6
BK = "#141414"; RD = "#D7263D"; WH = "#FFFFFF"
ID = "Inter Display"


def lerp(a, b, p): return tuple(int(a[i] + (b[i] - a[i]) * p) for i in range(3))
def hexc(c): return "#%02x%02x%02x" % c


def draw(t):
    night = t >= CUT
    wall = (236, 230, 218) if not night else (44, 52, 70)
    o = f'<rect width="1080" height="1920" fill="{hexc(wall)}"/>'
    # Textfeld oben
    if not night:
        o += txt(90, 380, "POV: Zmittag am Pult,", 84, BK, 800, "start", 1, ID)
        o += txt(90, 480, "damit du um 17 Uhr raus bist.", 60, BK, 600, "start", 1, ID)
    else:
        s = 1 + .1 * max(0, 1 - (t - CUT) / .18)
        o += f'<g transform="translate(90 360) scale({s:.3f}) translate(-90 -360)">' + txt(90, 360, "18:40.", 120, "#FFD54A", 800, "start", 1, ID) + '</g>'
        o += txt(90, 480, "Immer noch am Pult.", 68, WH, 700, "start", 1, ID)
    # Fenster
    sky = "#8EC9F0" if not night else "#0E1424"
    o += f'<rect x="600" y="640" width="380" height="300" rx="10" fill="{sky}" stroke="#5A4E3C" stroke-width="14"/>'
    o += '<line x1="790" y1="640" x2="790" y2="940" stroke="#5A4E3C" stroke-width="10"/>'
    if not night:
        o += '<circle cx="900" cy="720" r="38" fill="#FFE08A"/>'
    else:
        o += '<circle cx="680" cy="710" r="26" fill="#E8E2C8"/><circle cx="692" cy="702" r="24" fill="#0E1424"/>'
        for x, y in ((860, 690), (930, 760), (720, 860), (880, 880)):
            o += f'<rect x="{x}" y="{y}" width="34" height="46" fill="#F2C14E" opacity=".85"/>'
    # Wanduhr digital
    o += '<rect x="100" y="660" width="400" height="190" rx="22" fill="#1E1E1E"/>'
    o += txt(300, 795, "12:04" if not night else "18:40", 120, "#7CFC9A" if not night else RD, 700, "middle", 1, "Liberation Mono")
    # Pult
    o += '<rect x="0" y="1260" width="1080" height="60" fill="#9C7A54"/><rect x="0" y="1320" width="1080" height="600" fill="#7E6043"/>'
    # Laptop
    scr = "#DDE7F2" if not night else "#9FB6D6"
    o += '<rect x="170" y="960" width="470" height="300" rx="16" fill="#3A3F47"/>'
    o += f'<rect x="192" y="982" width="426" height="256" rx="6" fill="{scr}"/>'
    for k in range(5):
        w = [300, 360, 240, 330, 280][k]
        o += f'<rect x="222" y="{1010+k*40}" width="{w}" height="16" rx="8" fill="#7A8796" opacity=".7"/>'
    o += '<rect x="120" y="1250" width="570" height="22" rx="8" fill="#2A2E35"/>'
    # Tupperware mit Zmittag
    full = 1 if not night else .55
    o += '<rect x="720" y="1120" width="260" height="140" rx="22" fill="#F4F7F9" opacity=".95" stroke="#C9D3DB" stroke-width="5"/>'
    o += f'<rect x="740" y="{1140+int(100*(1-full))}" width="220" height="{int(100*full)}" rx="14" fill="#E9B44C"/>'
    for cx in (780, 840, 905):
        if full == 1 or cx != 905:
            o += f'<circle cx="{cx}" cy="{1215}" r="18" fill="#6BA84F"/>'
    o += '<rect x="700" y="1090" width="300" height="26" rx="10" fill="#4FA3D9"/>' if not night else \
         '<rect x="690" y="1238" width="300" height="22" rx="10" fill="#4FA3D9" transform="rotate(-6 840 1250)"/>'
    # Gabel
    o += '<rect x="1000" y="1150" width="12" height="105" rx="6" fill="#B8BEC6"/>'
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, "#ECE6DA")
    sfx = [(0, mix.blip(1320, .08, .25), 1), (.25, mix.noise(.1, .12, 30), 1),
           (CUT - .06, mix.whoosh(.3, .45, False), 1), (CUT, mix.boom(.7, .65), 1), (CUT + .3, mix.blip(660, .12, .3), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, str(CUT), "dur", "marimba"], check=True)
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
