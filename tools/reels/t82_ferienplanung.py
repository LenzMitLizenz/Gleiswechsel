"""t82 Ferienplanung (Experiment «Schärfer», Format B POV-Meme mit Zeitsprung, Schweizer Detail).
0-4.4 s: «POV: Ferien eintragen» / «für einen Job, den du nicht mehr willst.» Ferienplan Juli, grüner Block wird gezogen.
Harter Schnitt 4.4 s: «Juli.» / «Ferien: genehmigt. Job: derselbe.» Stempel GENEHMIGT.
7.2-10.0 s: dunkel, «Ferien planst du ein Jahr voraus.» / gelb «Und den Wechsel?»
Max. 2 Textzeilen gleichzeitig, Text ab Frame 1. Loop zurück zum Ferienplan.
Ton: _sfx (nur Effekte, für Thilos Instagram-Sound) und Version mit music2.py (lofi, dur).
Aufruf: python3 t82_ferienplanung.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
from t72_kuendigungskalender import audio
NAME = "t82_ferienplanung"; DUR = 10.0; CUT = 4.4; END = 7.2
BK = "#141414"; RD = "#D7263D"; WH = "#FFFFFF"; YE = "#FFD54A"; GR = "#3FB26B"
ID = "Inter Display"


def cal(t, summer):
    """Ferienplan Juli 2027 als Tabelle (Wochen 27 bis 31)."""
    o = ''
    x0, y0, w, h = 90, 700, 900, 560
    o += f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="18" fill="#FFFFFF" stroke="#C9CED6" stroke-width="4"/>'
    o += f'<rect x="{x0}" y="{y0}" width="{w}" height="90" rx="18" fill="#2F5D8C"/><rect x="{x0}" y="{y0+60}" width="{w}" height="30" fill="#2F5D8C"/>'
    o += txt(x0 + 34, y0 + 60, "Ferienplan 2027 · Team", 40, WH, 700, "start", 1, "Inter")
    o += txt(x0 + w - 34, y0 + 60, "Juli", 40, "#CFE0F2", 600, "end", 1, "Inter")
    weeks = ["KW 27", "KW 28", "KW 29", "KW 30", "KW 31"]
    names = ["Sandra", "Marco", "Du", "Petra"]
    cw = (w - 200) / 5
    for i, k in enumerate(weeks):
        o += txt(x0 + 200 + cw * i + cw / 2, y0 + 140, k, 30, "#6B7480", 600, "middle", 1, "Inter")
    for r, n in enumerate(names):
        y = y0 + 180 + r * 92
        o += f'<line x1="{x0+20}" y1="{y-18}" x2="{x0+w-20}" y2="{y-18}" stroke="#E3E6EA" stroke-width="3"/>'
        o += txt(x0 + 34, y + 44, n, 38, BK, 800 if n == "Du" else 500, "start", 1, "Inter")
        # bestehende Blöcke der Kollegen
        if n == "Sandra": o += f'<rect x="{x0+200+cw*0+8}" y="{y+6}" width="{cw*2-16}" height="56" rx="10" fill="#B9C7D6"/>'
        if n == "Marco": o += f'<rect x="{x0+200+cw*3+8}" y="{y+6}" width="{cw*2-16}" height="56" rx="10" fill="#B9C7D6"/>'
        if n == "Petra": o += f'<rect x="{x0+200+cw*1+8}" y="{y+6}" width="{cw-16}" height="56" rx="10" fill="#B9C7D6"/>'
        if n == "Du":
            p = 1 if summer else ease((t - 0.6) / 2.2)
            ww = max(0, (cw * 3 - 16) * p)
            if ww > 4:
                o += f'<rect x="{x0+200+cw*1+8}" y="{y+6}" width="{ww:.1f}" height="56" rx="10" fill="{GR}"/>'
                if p > .55: o += txt(x0 + 200 + cw * 1 + 30, y + 46, "Ferien", 32, WH, 700, "start", min(1, (p - .55) * 4), "Inter")
            if not summer and p < 1:
                cx = x0 + 200 + cw * 1 + 8 + ww
                o += f'<path d="M{cx:.0f} {y+30} l0 46 l12 -12 l10 22 l8 -4 l-10 -21 l17 0 z" fill="{BK}" stroke="{WH}" stroke-width="3"/>'
    return o


def draw(t):
    if t < CUT:
        o = '<rect width="1080" height="1920" fill="#ECE6DA"/>'
        o += txt(90, 380, "POV: Ferien eintragen", 84, BK, 800, "start", 1, ID)
        o += txt(90, 470, "für einen Job, den du nicht mehr willst.", 50, BK, 600, "start", 1, ID)
        o += cal(t, False)
        o += txt(90, 1360, "Abgabe bis Freitag, bitte. Danke!", 36, "#6B7480", 500, "start", 1, "Inter")
        return o
    if t < END:
        o = '<rect width="1080" height="1920" fill="#F6C453"/>'
        o += '<circle cx="900" cy="300" r="110" fill="#FFE9A8" opacity=".7"/>'
        s = 1 + .1 * max(0, 1 - (t - CUT) / .18)
        o += f'<g transform="translate(90 380) scale({s:.3f}) translate(-90 -380)">' + txt(90, 380, "Juli.", 130, BK, 800, "start", 1, ID) + '</g>'
        o += txt(90, 480, "Ferien: genehmigt. Job: derselbe.", 56, BK, 700, "start", 1, ID)
        o += cal(t, True)
        k = ease((t - CUT - .35) / .2)
        if k > 0:
            sc = 1.25 - .25 * k
            o += (f'<g transform="translate(560 1080) rotate(-8) scale({sc:.3f})" opacity="{.92*k:.2f}">'
                  f'<rect x="-250" y="-62" width="500" height="112" rx="12" fill="none" stroke="{RD}" stroke-width="9"/>'
                  + txt(0, 24, "GENEHMIGT", 70, RD, 800, "middle", 1, "Archivo Black", 3) + '</g>')
        return o
    o = '<rect width="1080" height="1920" fill="#10243E"/>'
    a = ease((t - END) / .3)
    o += txt(90, 860, "Ferien planst du", 84, WH, 800, "start", a, ID)
    o += txt(90, 960, "ein Jahr voraus.", 84, WH, 800, "start", a, ID)
    b = ease((t - END - .7) / .3)
    o += txt(90, 1110, "Und den Wechsel?", 96, YE, 800, "start", b, ID)
    o += txt(540, 1480, "@gleis.wechsel", 36, "#6B7A8F", 600, "middle", ease((t - END - 1.1) / .4))
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    if os.environ.get("FRAMES"):
        for tt in [0, 2, 4.3, 6, 9.9]:
            svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">{draw(tt)}</svg>'
            open(f"{out}/f_{tt}.svg", "w").write(svg)
            subprocess.run(["rsvg-convert", "-w", "540", "-h", "960", f"{out}/f_{tt}.svg", "-o", f"{out}/f_{tt}.png"], check=True)
        sys.exit()
    render2(NAME, DUR, draw, "#ECE6DA")
    sfx = [(0, mix.blip(1320, .08, .25), 1), (.6, mix.blip(880, .06, .2), 1), (2.8, mix.blip(1320, .06, .2), 1),
           (CUT - .06, mix.whoosh(.3, .45, False), 1), (CUT, mix.boom(.7, .6), 1), (CUT + .35, mix.noise(.12, .5, 25), 1),
           (END, mix.whoosh(.4, .35, True), 1), (END + .7, mix.ping(990, .4, .25), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, str(CUT), "dur", "lofi"], check=True)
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
