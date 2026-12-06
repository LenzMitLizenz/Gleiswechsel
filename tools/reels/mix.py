"""Gemeinsame Helfer für die Content-Offensive (ab t26):
eigene synthetisierte Effekte, Beat aus tools/beats.py, Mux auf das stumme Video.
Alles original und synthetisch, keine fremden Klänge."""
import numpy as np, subprocess, os
from scipy.io import wavfile
SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
_rng = np.random.default_rng(7)

def _t(d): return np.arange(int(SR * d)) / SR
def square(f0, f1, d, vol=.25):
    t = _t(d); fr = np.linspace(f0, f1, len(t)); ph = 2 * np.pi * np.cumsum(fr) / SR
    return np.sign(np.sin(ph)) * vol * np.linspace(1, .3, len(t))
def blip(f=880, d=.09, vol=.3): return square(f, f, d, vol)
def arp(notes, step=.11, vol=.22):
    return np.concatenate([square(n, n, step, vol) for n in notes])
def noise(d, vol=.5, decay=6.):
    t = _t(d); return _rng.normal(0, 1, len(t)) * np.exp(-t * decay) * vol
def boom(d=1.2, vol=.9):
    t = _t(d); fr = 38 + 90 * np.exp(-t * 7)
    s = np.tanh(3 * np.sin(2 * np.pi * np.cumsum(fr) / SR)) * np.exp(-t * 2.5)
    return (s * .8 + noise(d, .45, 4)) * vol
def whoosh(d=.5, vol=.35, up=True):
    t = _t(d); s = _rng.normal(0, 1, len(t))
    from scipy.signal import butter, lfilter
    b, a = butter(2, [800 / (SR / 2), 6000 / (SR / 2)], 'band'); s = lfilter(b, a, s)
    e = np.sin(np.pi * t / d) ** 2
    return s * e * vol
def ping(f=1320, d=.35, vol=.3):
    t = _t(d); return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 9) * vol
def buzz(d=.35, vol=.25):
    t = _t(d); return np.sign(np.sin(2 * np.pi * 110 * t)) * (np.sin(2 * np.pi * 9 * t) > 0) * vol * np.exp(-t * 2)
def riser(d=.8, vol=.25):
    t = _t(d); fr = 200 + 1600 * (t / d) ** 2
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * (t / d) * vol

def finish(name, dur, style, drop, sfx, outdir, music_gain=.75):
    """sfx: Liste von (zeit_s, signal, gain). Ergebnis: outdir/name.mp4"""
    subprocess.run(["python3", f"{HERE}/../beats.py", str(dur), f"{name}_musik.wav", style, str(drop)], check=True)
    sr, m = wavfile.read(f"{name}_musik.wav"); m = m.astype(float) / 32767 * music_gain
    for at, s, g in sfx:
        i = int(at * SR); j = min(len(m), i + len(s))
        if j > i: m[i:j] += (s[:j - i] * g)[:, None]
    m = np.tanh(m * 1.1); m /= np.abs(m).max() + 1e-9; m *= .95
    wavfile.write(f"{name}_mix.wav", SR, (m * 32767).astype(np.int16))
    os.makedirs(outdir, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{name}_stumm.mp4", "-i", f"{name}_mix.wav",
                    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", f"{outdir}/{name}.mp4"], check=True)
    for f in (f"{name}_musik.wav", f"{name}_mix.wav", f"{name}_stumm.mp4"): os.remove(f)


def finish_both(name, dur, style, drop, sfx, outdir, music_gain=.75):
    """Wie finish, erzeugt zusätzlich outdir/name_sfx.mp4 (nur Effekte, ohne Musik) für das Posten mit Instagram-Musik."""
    m = np.zeros((int(SR * dur), 2))
    for at, s, g in sfx:
        i = int(at * SR); j = min(len(m), i + len(s))
        if j > i: m[i:j] += (s[:j - i] * g)[:, None]
    m = np.tanh(m * 1.1); m /= np.abs(m).max() + 1e-9; m *= .7
    wavfile.write(f"{name}_fx.wav", SR, (m * 32767).astype(np.int16))
    os.makedirs(outdir, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{name}_stumm.mp4", "-i", f"{name}_fx.wav",
                    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
                    "-shortest", f"{outdir}/{name}_sfx.mp4"], check=True)
    os.remove(f"{name}_fx.wav")
    finish(name, dur, style, drop, sfx, outdir, music_gain)
