"""t77 Büro-WC (Experiment «Schärfer», Format B POV-Meme, Schweizer Büroalltag).
0-4.8 s: «POV: Büro-WC.» / «Du liest Stelleninserate.» Handy im privaten Fenster, Uhr 10:12.
Harter Schnitt 4.8 s: «14:47.» (gelb) / «Zum vierten Mal heute.» Andere Inserate, Uhr 14:47, bis 9.0 s.
Max. 2 Textzeilen gleichzeitig, Text ab Frame 1. Loop: Ende -> Anfang (wieder auf dem WC).
Erfundene Inserate, keine Firmen, keine Marken. Ton: _sfx (nur Effekte) und music2 lofi moll.
Aufruf: python3 t77_buero_wc.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
from t72_kuendigungskalender import audio
NAME = "t77_buero_wc"; DUR = 9.0; CUT = 4.8
BK = "#141414"; WH = "#FFFFFF"; YE = "#FFD54A"
ID = "Inter Display"
ADS1 = [("Projektleiter/in 80-100 %", "Zürich · ab sofort"),
        ("Business Analyst/in", "Bern · 2 Tage Homeoffice"),
        ("Teamleitung Support", "Basel · 4-Tage-Woche")]
ADS2 = [("Product Owner/in", "Winterthur · 90 %"),
        ("Sachbearbeiter/in Finanzen", "Luzern · Gleitzeit"),
        ("Projektleiter/in 80-100 %", "Zürich · ab sofort")]


def draw(t):
    late = t >= CUT
    o = '<rect width="1080" height="1920" fill="#DCE5E3"/>'
    for x in range(0, 1081, 120):
        o += f'<line x1="{x}" y1="0" x2="{x}" y2="1920" stroke="#C3CFCC" stroke-width="4"/>'
    for y in range(0, 1921, 120):
        o += f'<line x1="0" y1="{y}" x2="1080" y2="{y}" stroke="#C3CFCC" stroke-width="4"/>'
    # Textfeld oben auf hellem Band
    o += '<rect x="60" y="270" width="960" height="250" rx="26" fill="#FFFFFF" opacity=".93"/>'
    if not late:
        o += txt(100, 385, "POV: Büro-WC.", 96, BK, 800, "start", 1, ID)
        o += txt(100, 475, "Du liest Stelleninserate.", 62, BK, 600, "start", 1, ID)
    else:
        s = 1 + .1 * max(0, 1 - (t - CUT) / .18)
        o += f'<g transform="translate(100 385) scale({s:.3f}) translate(-100 -385)">' + \
             txt(100, 385, "14:47.", 110, "#D99A00", 800, "start", 1, ID) + '</g>'
        o += txt(100, 475, "Zum vierten Mal heute.", 62, BK, 700, "start", 1, ID)
    # Papierrolle an der Wand
    o += '<rect x="900" y="610" width="120" height="16" rx="8" fill="#9AA5A8"/>'
    o += '<circle cx="960" cy="680" r="62" fill="#FAFAF7" stroke="#D5D9D6" stroke-width="5"/><circle cx="960" cy="680" r="20" fill="#CFC6B4"/>'
    o += '<rect x="898" y="680" width="10" height="130" fill="#FAFAF7"/>'
    # Handy
    o += '<rect x="220" y="640" width="640" height="1120" rx="70" fill="#15181C"/>'
    o += '<rect x="244" y="664" width="592" height="1072" rx="52" fill="#1F2329"/>'
    o += txt(290, 730, "14:47" if late else "10:12", 34, "#E8ECEF", 700, "start", 1, "Inter")
    o += '<rect x="740" y="708" width="50" height="24" rx="6" fill="none" stroke="#E8ECEF" stroke-width="3"/>'
    o += f'<rect x="744" y="712" width="{18 if late else 36}" height="16" rx="3" fill="{"#F2C14E" if late else "#E8ECEF"}"/>'
    # privates Fenster
    o += '<rect x="270" y="770" width="540" height="70" rx="35" fill="#2E343C"/>'
    o += '<circle cx="315" cy="805" r="15" fill="none" stroke="#B9C2CC" stroke-width="5"/><circle cx="353" cy="805" r="15" fill="none" stroke="#B9C2CC" stroke-width="5"/>'
    o += '<line x1="330" y1="805" x2="338" y2="805" stroke="#B9C2CC" stroke-width="5"/>'
    o += txt(388, 818, "Privates Fenster", 34, "#B9C2CC", 600, "start", 1, "Inter")
    o += txt(270, 905, "Stellen", 44, WH, 800, "start", 1, "Inter")
    o += txt(810, 905, "34 neu" if not late else "41 neu", 30, "#7CFC9A", 700, "end", 1, "Inter")
    for k, (a, b) in enumerate(ADS2 if late else ADS1):
        y = 945 + k * 235
        o += f'<rect x="270" y="{y}" width="540" height="205" rx="26" fill="#2C323A"/>'
        o += f'<rect x="300" y="{y+30}" width="64" height="64" rx="14" fill="#3E4650"/>'
        o += txt(300, y + 135, a, 34, WH, 700, "start", 1, "Inter")
        o += txt(300, y + 180, b, 28, "#AEB8C2", 500, "start", 1, "Inter")
        o += f'<path d="M760 {y+42} l0 40 l-16 -12 l-16 12 l0 -40 z" fill="{"#7CFC9A" if (late and k == 2) else "none"}" stroke="#AEB8C2" stroke-width="4"/>'
    o += '<rect x="470" y="1700" width="140" height="10" rx="5" fill="#8A939C"/>'
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, "#DCE5E3")
    sfx = [(0, mix.blip(1320, .06, .2), 1), (.6, mix.noise(.08, .08, 40), 1), (1.6, mix.noise(.08, .08, 40), 1),
           (CUT - .06, mix.whoosh(.3, .45, False), 1), (CUT, mix.boom(.6, .6), 1), (CUT + .35, mix.ping(990, .3, .25), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, str(CUT), "moll", "lofi"], check=True)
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
