"""t76 Die 7:12 (Experiment «Schärfer», Format A Zeitschleife, Schweizer Detail: S-Bahn-Pendeln).
Zugfenster (flach, keine echte Bahn, kein Logo): Morgen 07:12 «Heute Abend schreib ich die Bewerbung.»
-> Abend 18:04 «Morgen. Heute war zu viel.» -> Morgen 07:12 (gleicher Satz) -> Abend 18:04 «Morgen.»
-> Stempel «TAG 214». Loop: Schluss (Abend) springt in den nächsten Morgen = Anfang.
Max. 2 Textelemente gleichzeitig (Zeit-Band + Satz), Stempel erst am Schluss. 9.5 s.
Ton: _sfx (nur eigene Effekte, für Thilos Instagram-Sound) und Version mit music2.py (piano, moll).
Aufruf: python3 t76_die_712.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
from t72_kuendigungskalender import audio, punch
NAME = "t76_die_712"; DUR = 9.5
BK = "#141414"; WH = "#FFFFFF"; RD = "#D7263D"; YE = "#FFD23F"
AB, ID = "Archivo Black", "Inter Display"
T = [0, 2.4, 4.5, 6.2]
STAMP = 6.9
SCENES = [("07:12 · S-BAHN", "«Heute Abend schreib", "ich die Bewerbung.»", "m"),
          ("18:04 · S-BAHN", "«Morgen. Heute", "war zu viel.»", "a"),
          ("07:12 · S-BAHN", "«Heute Abend schreib", "ich die Bewerbung.»", "m"),
          ("18:04 · S-BAHN", "«Morgen.»", "", "a")]
PAL = {"m": dict(bg="#DCE3EA", sky1="#A9C3DA", sky2="#F2E6D3", hill="#6F8A7A", hill2="#8FA898", frame="#3A4654",
                 band="#2F6FB0", card=WH, tx=BK),
       "a": dict(bg="#121A26", sky1="#1B2A44", sky2="#E07A3F", hill="#0E1522", hill2="#1A2436", frame="#05080D",
                 band="#C2410C", card="#1E2A3A", tx=WH)}
WX0, WX1, WY0, WY1 = 120, 960, 300, 860   # Fenster


def window(t, p):
    o = f'<defs><linearGradient id="s{p["sky1"][1:]}" x1="0" y1="0" x2="0" y2="1">' \
        f'<stop offset="0" stop-color="{p["sky1"]}"/><stop offset="1" stop-color="{p["sky2"]}"/></linearGradient>' \
        f'<clipPath id="w"><rect x="{WX0}" y="{WY0}" width="{WX1-WX0}" height="{WY1-WY0}" rx="46"/></clipPath></defs>'
    o += f'<rect x="{WX0-26}" y="{WY0-26}" width="{WX1-WX0+52}" height="{WY1-WY0+52}" rx="64" fill="{p["frame"]}"/>'
    o += '<g clip-path="url(#w)">'
    o += f'<rect x="{WX0}" y="{WY0}" width="{WX1-WX0}" height="{WY1-WY0}" fill="url(#s{p["sky1"][1:]})"/>'
    # Hügel hinten (langsam) und vorne (schnell), Zugfahrt nach links
    for layer, (col, speed, base, amp, wl) in enumerate(((p["hill2"], 60, 690, 60, 520), (p["hill"], 260, 760, 40, 300))):
        off = (t * speed) % wl
        pts = [f"{WX0-wl},{WY1}"]
        x = WX0 - wl - off
        while x < WX1 + wl:
            pts.append(f"{x:.0f},{base}"); pts.append(f"{x+wl/2:.0f},{base-amp}")
            x += wl
        pts.append(f"{WX1+wl},{WY1}")
        o += f'<polygon points="{" ".join(pts)}" fill="{col}"/>'
    # Fahrleitungsmasten, schnell
    off = (t * 900) % 420
    for k in range(4):
        x = WX1 + 60 - off - k * 420
        o += f'<rect x="{x:.0f}" y="{WY0}" width="16" height="{WY1-WY0}" fill="{p["frame"]}" opacity=".55"/>'
    o += '</g>'
    # Spiegelung / Fensterteilung
    o += f'<line x1="{(WX0+WX1)/2}" y1="{WY0}" x2="{(WX0+WX1)/2}" y2="{WY1}" stroke="{p["frame"]}" stroke-width="18"/>'
    return o


def draw(t):
    idx = max(i for i, s in enumerate(T) if t >= s)
    lab, l1, l2, mode = SCENES[idx]
    p = PAL[mode]
    o = f'<rect width="1080" height="1920" fill="{p["bg"]}"/>'
    o += window(t, p)
    sc = punch(t, T[idx], .06) if idx else 1
    # Zeit-Band
    o += f'<rect x="250" y="930" width="580" height="104" rx="52" fill="{p["band"]}"/>'
    o += txt(540, 1003, lab, 52, WH, 400, "middle", 1, AB)
    # Satz-Karte
    o += f'<g transform="translate(540 1220) scale({sc:.3f}) translate(-540 -1220)">'
    o += f'<rect x="90" y="1080" width="900" height="{300 if l2 else 200}" rx="36" fill="{p["card"]}"/>'
    if l2:
        o += txt(540, 1205, l1, 74, p["tx"], 800, "middle", 1, ID)
        o += txt(540, 1300, l2, 74, p["tx"], 800, "middle", 1, ID)
    else:
        o += txt(540, 1208, l1, 84, p["tx"], 800, "middle", 1, ID)
    o += '</g>'
    if t >= STAMP:
        q = ease((t - STAMP) / .18); s = 1.6 - .6 * q
        o += (f'<g opacity="{q:.2f}" transform="translate(540 1440) rotate(-6) scale({s:.3f})">'
              f'<rect x="-250" y="-92" width="500" height="150" rx="18" fill="none" stroke="{YE}" stroke-width="12"/>'
              + txt(0, 22, "TAG 214", 100, YE, 400, "middle", 1, AB) + '</g>')
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, PAL["m"]["bg"])
    rumble = mix.noise(DUR, .05, .2)
    sfx = [(0, rumble, 1)]
    for st in T[1:]:
        sfx += [(st - .05, mix.whoosh(.35, .35, False), 1), (st, mix.ping(1100 if st in (T[1], T[3]) else 1480, .3, .18), 1)]
    sfx += [(STAMP, mix.boom(.7, .7), 1), (STAMP + .02, mix.noise(.12, .5, 30), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, str(STAMP), "moll", "piano"], check=True)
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
