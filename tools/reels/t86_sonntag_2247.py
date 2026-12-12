"""t86 Sonntag, 22:47 (Format «Tipp-Reel», neu 12.12.2026). Säule 4 Schritt 0 / Motivation.
Ein Texteditor im Vollbild: «Hiermit kündige ich» wird getippt und wieder gelöscht (Entwurf 12),
dann: «Dir fehlt nicht der Mut.» / «Dir fehlt der nächste Schritt.» / «Erst die Bewerbung. Dann die Kündigung.»
Stimme: vorbereitet, aber noch keine (HeyGen-Kontingent aufgebraucht). Die Zeitpunkte unten (LINES) sind so gesetzt,
dass eine Sprachaufnahme pro Zeile darübergelegt werden kann (voice_lines.txt).
Ton: Hausklang tools/music3.py «aufbruch» mit Wendepunkt bei «nächste Schritt», dazu leises Tippen.
Dateien: t86_sonntag_2247.mp4 (Musik + Tippen, automatisch möglich), _sfx.mp4 (nur Tippen, Erinnerung).
Aufruf: python3 t86_sonntag_2247.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
NAME = "t86_sonntag_2247"; DUR = 13.5; LIFT = 6.6
BG = "#16191E"; PAPER = "#1E232A"; WH = "#EDEFF2"; GY = "#7C8594"; GN = "#3DDC97"; RD = "#FF6B6B"
MONO = "Liberation Mono"; FS = 66; CW = FS * .6; X0 = 110; LH = 96
# (start, cps, [zeilen], y_erste_zeile, farbe)
DEL0, DEL1 = 2.5, 3.2
B1 = (-0.25, 13, ["Hiermit kündige ich"], 760, WH)
B2 = (4.0, 16, ["Dir fehlt nicht", "der Mut."], 760, WH)
B3 = (LIFT, 15, ["Dir fehlt der", "nächste Schritt."], 1000, WH)
B4 = (9.6, 18, ["Erst die Bewerbung.", "Dann die Kündigung."], 1240, WH)
CUE = [0.0, 3.25, 4.0, LIFT, 9.6]  # Einsätze für eine spätere Stimme (Zeile für Zeile)


def typed_lines(t, blk, nmax=None):
    st, cps, lines, y, col = blk
    if t < st: return "", None
    n = int((t - st) * cps) if nmax is None else nmax
    o = ""; cur = None; left = n
    for i, ln in enumerate(lines):
        k = max(0, min(len(ln), left)); left -= len(ln)
        yy = y + i * LH
        if k:
            o += txt(X0, yy, ln[:k], FS, col, 700, "start", 1, MONO)
        if 0 <= k < len(ln) or (i == len(lines) - 1):
            if cur is None: cur = (X0 + k * CW, yy)
        if left <= 0: break
    return o, cur


def chars(blk): return sum(len(l) for l in blk[2])
def done_at(blk): return blk[0] + chars(blk) / blk[1]


def cursor(t, pos):
    if pos is None or (int(t * 2.2) % 2): return ""
    x, y = pos
    return f'<rect x="{x+4:.0f}" y="{y-FS*.78:.0f}" width="6" height="{FS*.92:.0f}" fill="{GN}"/>'


def draw(t):
    o = f'<rect x="60" y="300" width="960" height="1230" rx="28" fill="{PAPER}"/>'
    for k, c in enumerate(("#FF5F57", "#FEBC2E", "#28C840")):
        o += f'<circle cx="{110+k*40}" cy="350" r="11" fill="{c}" opacity=".85"/>'
    o += txt(540, 360, "entwurf.txt", 34, GY, 500, "middle", 1, "Inter")
    o += txt(540, 470, "Sonntag, 22:47", 52, GY, 700, "middle", 1, "Inter Display")
    pos = None
    # Block 1: tippen, dann löschen
    if t < DEL0 or B1[0] > t:
        s, pos = typed_lines(t, B1)
        o += s
    elif t < DEL1:
        n = chars(B1); k = int(n * (1 - (t - DEL0) / (DEL1 - DEL0)))
        s, pos = typed_lines(t, B1, k); o += s
        if k == 0: pos = (X0, B1[3])
    if DEL1 <= t < B2[0] + .4:
        a = ease((t - DEL1) / .3)
        o += txt(540, 640, "Entwurf 12. Gelöscht.", 50, RD, 700, "middle", a, "Inter Display")
        if t < B2[0]: pos = (X0, B1[3])
    # Block 2 bis 4
    for blk in (B2, B3, B4):
        if t >= blk[0]:
            s, p = typed_lines(t, blk); o += s
            if t < done_at(blk) + .9 or blk is B4: pos = p
    # «nächste Schritt.» grün nachfärben, sobald fertig getippt
    if t >= done_at(B3) + .15:
        a = ease((t - done_at(B3) - .15) / .35)
        o += txt(X0, B3[3] + LH, "nächste Schritt.", FS, GN, 700, "start", a, MONO)
    if t >= done_at(B4) + .3:
        a = ease((t - done_at(B4) - .3) / .4)
        o += f'<rect x="250" y="1415" width="580" height="96" rx="48" fill="{GN}" opacity="{a:.2f}"/>'
        o += txt(540, 1478, "Kommentiere FAHRKARTE", 42, BG, 800, "middle", a, "Inter Display")
    o += cursor(t, pos)
    return o


SR = 44100
def clicks():
    """leises Tippen: pro Zeichen ein kurzer, gefilterter Klick, beim Löschen etwas tiefer"""
    rng = np.random.default_rng(86); m = np.zeros(int(SR * DUR))
    sos = butter(2, [1800, 5200], 'band', fs=SR, output='sos')
    def tick(at, v, f0=1):
        n = int(SR * .035); s = rng.normal(0, 1, n) * np.exp(-np.arange(n) / SR * 160)
        s = sosfilt(sos, s) * v * f0
        if at < 0: return
        i = int(at * SR); j = min(len(m), i + n); m[i:j] += s[:j - i]
    for blk in (B1, B2, B3, B4):
        for k in range(chars(blk)):
            tk = blk[0] + k / blk[1]
            if blk is B1 and tk >= DEL0: break
            tick(tk + rng.normal(0, .006), .05 * rng.uniform(.7, 1.1))
    for k in range(chars(B1)):
        tick(DEL0 + k * (DEL1 - DEL0) / chars(B1), .035, .8)
    return m


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    fx = clicks()
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run(["python3", os.path.join(here, "..", "music3.py"), str(DUR), "m.wav", "aufbruch", str(LIFT)], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    for suffix, with_music in (("", True), ("_sfx", False)):
        m = np.zeros((len(fx), 2)); m += fx[:, None]
        if with_music:
            n = min(len(m), len(mu)); m[:n] += mu[:n] * 1.0
        m /= np.abs(m).max() + 1e-9; m *= .7
        wavfile.write("mix.wav", SR, (m * 32767).astype(np.int16))
        target = "loudnorm=I=-16:TP=-2:LRA=7" if with_music else "loudnorm=I=-24:TP=-6"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{NAME}_stumm.mp4", "-i", "mix.wav", "-map", "0:v", "-map", "1:a",
                        "-c:v", "copy", "-af", target, "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest",
                        f"{out}/{NAME}{suffix}.mp4"], check=True)
    for f in ("m.wav", "mix.wav", f"{NAME}_stumm.mp4"): os.remove(f)
    print("ok", out)
