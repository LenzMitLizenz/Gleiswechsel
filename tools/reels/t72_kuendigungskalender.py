"""t72 Der Kündigungs-Kalender (Experiment «Schärfer», Format A Zeitschleife, Schweizer Details).
Abreisskalender: Dezember (13. abwarten) -> März (MAG) -> Juli (Ferien) -> Oktober (lohnt sich nicht mehr)
-> Dezember mit Stempel «JAHR 4». Letztes Bild = erstes Bild ohne Stempel, darum nahtloser Loop.
Text ab Frame 1 sichtbar, max. 2 Textelemente gleichzeitig (Monat + Satz), 9.8 s.
Ton: nur eigene Effekte (_sfx, für Thilos Instagram-Sound) und Version mit music2.py (pluck, moll).
Aufruf: python3 t72_kuendigungskalender.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
NAME = "t72_kuendigungskalender"; DUR = 9.8
BGC = "#F4EFE6"; RD = "#D7263D"; WH = "#FFFFFF"; BK = "#141414"; GY = "#8A8273"
AB, ID = "Archivo Black", "Inter Display"
X0, X1, YB, YP, YE = 110, 970, 500, 630, 1330
T = [0, 1.7, 3.4, 5.1, 7.1]         # Blattwechsel
PAGES = [("DEZEMBER", "«Erst den 13.", "abwarten.»"),
         ("MÄRZ", "«Erst das MAG", "abwarten.»"),
         ("JULI", "«Erst die Ferien", "abwarten.»"),
         ("OKTOBER", "«Jetzt lohnt es sich", "nicht mehr.»"),
         ("DEZEMBER", "«Erst den 13.", "abwarten.»")]
STAMP = 7.75


def punch(t, st, a=.08, d=.16): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def band(label):
    o = f'<rect x="{X0}" y="{YB}" width="{X1-X0}" height="{YP-YB}" rx="16" fill="{RD}"/>'
    o += f'<rect x="{X0}" y="{YP-20}" width="{X1-X0}" height="20" fill="{RD}"/>'
    for cx in (300, 780):
        o += f'<rect x="{cx-14}" y="{YB-40}" width="28" height="80" rx="14" fill="{BK}"/>'
    o += txt(540, YB + 92, label, 64, WH, 400, "middle", 1, AB)
    return o


def sheet(l1, l2):
    o = f'<rect x="{X0}" y="{YP}" width="{X1-X0}" height="{YE-YP}" fill="{WH}"/>'
    for k in range(1, 4):
        o += f'<rect x="{X0+k*3}" y="{YE+(k-1)*6}" width="{X1-X0-k*6}" height="6" fill="{["#EDE7DA","#E0D9C9","#D2CAB8"][k-1]}"/>'
    o += f'<line x1="{X0}" y1="{YP+14}" x2="{X1}" y2="{YP+14}" stroke="#DDD" stroke-width="3" stroke-dasharray="10 8"/>'
    o += txt(540, 950, l1, 78, BK, 800, "middle", 1, ID)
    o += txt(540, 1048, l2, 78, BK, 800, "middle", 1, ID)
    return o


def torn(t, st, pg):
    p = (t - st) / .38
    if p >= 1 or p < 0: return ""
    e = p * p
    return (f'<g opacity="{1-e:.2f}" transform="translate({-160*e:.0f} {700*e:.0f}) rotate({-28*e:.1f} {X0} {YP})">'
            + sheet(pg[1], pg[2]) + '</g>')


def draw(t):
    idx = max(i for i, s in enumerate(T) if t >= s)
    lab, l1, l2 = PAGES[idx]
    o = band(lab)
    sc = punch(t, T[idx]) if idx else 1
    o += f'<g transform="translate(540 980) scale({sc:.3f}) translate(-540 -980)">' + sheet(l1, l2) + '</g>'
    if idx: o += torn(t, T[idx], PAGES[idx - 1])
    if t >= STAMP:   # Stempel JAHR 4
        p = ease((t - STAMP) / .18); s = 1.6 - .6 * p
        o += (f'<g opacity="{p:.2f}" transform="translate(540 1225) rotate(-7) scale({s:.3f})">'
              f'<rect x="-250" y="-92" width="500" height="150" rx="18" fill="none" stroke="{RD}" stroke-width="12"/>'
              + txt(0, 22, "JAHR 4", 104, RD, 400, "middle", 1, AB) + '</g>')
    return o


def audio(sfx, dur, music=None, gain=.55):
    m = np.zeros((int(mix.SR * dur), 2))
    if music is not None:
        sr, mu = wavfile.read(music); mu = mu.astype(float) / 32767
        if mu.ndim == 1: mu = np.stack([mu, mu], 1)
        n = min(len(m), len(mu)); m[:n] += mu[:n] * gain
        fade = int(.4 * mix.SR); m[-fade:] *= np.linspace(1, 0, fade)[:, None]
    for at, s, g in sfx:
        i = int(at * mix.SR); j = min(len(m), i + len(s))
        if j > i: m[i:j] += (s[:j - i] * g)[:, None]
    m = np.tanh(m * 1.1); m /= np.abs(m).max() + 1e-9; m *= .8
    return m


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BGC)
    sfx = [(0, mix.noise(.12, .15, 25), 1)]
    for st in T[1:]:
        sfx += [(st - .05, mix.whoosh(.35, .4, False), 1), (st, mix.noise(.18, .22, 18), 1)]
    sfx += [(STAMP, mix.boom(.7, .7), 1), (STAMP + .02, mix.noise(.12, .5, 30), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, str(STAMP), "moll", "pluck"], check=True)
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
