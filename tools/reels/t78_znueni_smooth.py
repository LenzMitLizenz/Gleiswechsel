"""t78 Znüni-Runde, Tonspur neu (12.12.2026, Feedback Thilo: Effekte zu laut und nicht weich).
Bild bleibt gleich (Videostream aus t78_znueni.mp4 kopiert), nur der Ton wird neu gemischt:
- Blips als weiche Sinus-Töne mit Ein- und Ausblendung statt Rechteck-Wellen
- Boom ohne Verzerrung (kein tanh), tiefpassgefiltert, deutlich leiser
- Effekte rund 10 dB unter der Musik, Musik führt
- Ziel -16 LUFS, True Peak -2 dB, leichter Kompressor statt hartem Limiter
Aufruf: python3 t78_znueni_smooth.py [ordner mit t78_znueni.mp4]"""
import sys, os, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
HERE = os.path.dirname(os.path.abspath(__file__))
SR = 44100; DUR = 9.2; CUT = 4.6; NAME = "t78_znueni"
rng = np.random.default_rng(3)


def t_(d): return np.arange(int(SR * d)) / SR
def env(n, a=.008, r=.06):
    e = np.ones(n); ia = max(1, int(a * SR)); ir = max(1, int(r * SR))
    e[:ia] = np.linspace(0, 1, ia); e[-ir:] *= np.linspace(1, 0, ir); return e
def soft_blip(f, d=.12, vol=.06):
    t = t_(d); s = np.sin(2 * np.pi * f * t) * np.exp(-t * 18)
    return s * env(len(t), .005, .05) * vol
def soft_whoosh(d=.4, vol=.05):
    t = t_(d); s = rng.normal(0, 1, len(t))
    s = sosfilt(butter(2, [500, 3500], 'band', fs=SR, output='sos'), s)
    return s * np.sin(np.pi * t / d) ** 2 * vol
def soft_thump(d=.6, vol=.18):
    t = t_(d); fr = 55 + 45 * np.exp(-t * 9)
    s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 6)
    s = sosfilt(butter(2, 180, 'low', fs=SR, output='sos'), s)
    return s * env(len(t), .01, .2) * vol
def page(d=.09, vol=.03):
    t = t_(d); s = rng.normal(0, 1, len(t)) * np.exp(-t * 45)
    s = sosfilt(butter(2, [1500, 6000], 'band', fs=SR, output='sos'), s)
    return s * env(len(t), .004, .04) * vol
def soft_ping(f=880, d=.5, vol=.05):
    t = t_(d); s = (np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 6)
    return s * env(len(t), .006, .15) * vol


if __name__ == "__main__":
    src = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    os.chdir(src)
    subprocess.run(["python3", os.path.join(HERE, "..", "music2.py"), str(DUR), "m.wav", str(CUT), "dur", "piano"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    m = np.zeros((int(SR * DUR), 2)); n = min(len(m), len(mu)); m[:n] += mu[:n] * .6
    sfx = [(0, soft_blip(1046)), *[(.5 + k * .45, soft_blip(659 + 74 * k)) for k in range(4)],
           (CUT - .2, soft_whoosh()), (CUT, soft_thump()),
           (CUT + .3, page()), (CUT + .6, page()), (CUT + .9, page()), (CUT + 1.1, soft_ping())]
    for at, s in sfx:
        i = int(at * SR); j = min(len(m), i + len(s)); m[i:j] += s[:j - i, None]
    fi, fo = int(.05 * SR), int(.5 * SR)
    m[:fi] *= np.linspace(0, 1, fi)[:, None]; m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    m /= np.abs(m).max() + 1e-9; m *= .7
    wavfile.write("mix.wav", SR, (m * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{NAME}.mp4", "-i", "mix.wav", "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-af", "acompressor=threshold=-20dB:ratio=2.5:attack=15:release=200,loudnorm=I=-16:TP=-2:LRA=7",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", f"{NAME}_smooth.mp4"], check=True)
    for f in ("m.wav", "mix.wav"): os.remove(f)
    print("ok", f"{src}/{NAME}_smooth.mp4")
