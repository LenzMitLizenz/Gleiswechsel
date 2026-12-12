"""Gleiswechsel-Hausklang (ab 12.12.2026, Thilos Wunsch: weich, modern, motivierend, ein Produkt).
Original und synthetisch, keine Samples. Alle Varianten teilen Tonart-Familie, Klangfarben und
ein Erkennungsmotiv (3 Klaviertöne am Schluss), damit der Feed wie aus einem Guss klingt.

Aufruf: python3 music3.py <dauer_s> <out.wav> [variante] [wendepunkt_s|0]
Varianten:
  ruhig   Felt-Piano + Pad, ohne Beat (Nachdenkliches, Schritt 0, Sonntag)
  aufbruch Piano + Pad + weicher Puls (Kick sehr leise, Shaker), hebt sich ab dem Wendepunkt (Motivation)
  hell    wie aufbruch, Dur-Akkorde höher und etwas schneller (Humor, Wiedererkennung)
Regeln im Klang: alles tiefpassgefiltert, keine Rechteckwellen, keine Verzerrung, weiche Einsätze,
Ziel -18 LUFS als Musikbett (unter Effekten oder Stimme), True Peak -3 dB.
"""
import sys, zlib, subprocess, os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 44100
dur = float(sys.argv[1]); out = sys.argv[2]
var = sys.argv[3] if len(sys.argv) > 3 else "aufbruch"
hit = float(sys.argv[4]) if len(sys.argv) > 4 and float(sys.argv[4]) > 0 else None
rng = np.random.default_rng(zlib.crc32(out.encode()))
N = int(SR * (dur + 2)); L = np.zeros(N); R = np.zeros(N)
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)

# Tonart-Familie: D-Dur / h-Moll. Progressionen I-V-vi-IV und vi-IV-I-V (warm, hoffnungsvoll)
PROG = {
    "ruhig":    [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]],   # D  Hm  G  A
    "aufbruch": [[47, 54, 59, 62], [43, 50, 55, 59], [50, 57, 62, 66], [45, 52, 57, 61]],   # Hm G  D  A
    "hell":     [[50, 57, 62, 66], [45, 52, 57, 61], [47, 54, 59, 62], [43, 50, 55, 59]],   # D  A  Hm G
}
BPM = {"ruhig": 72, "aufbruch": 86, "hell": 94}[var]
shift = {"ruhig": 0, "aufbruch": 0, "hell": 2}[var]
beat = 60 / BPM; bar = 4 * beat

def felt(f, d, v):
    t = np.arange(int(SR * d)) / SR
    s = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.2 + k * 1.1)) for k, a in enumerate([1, .35, .12, .05], 1))
    s *= np.minimum(1, t / .012)                       # weicher Anschlag (Felt)
    rel = int(.25 * SR); s[-rel:] *= np.linspace(1, 0, rel)
    return lp(s, 2600) * v
def pad(f, d, v):
    t = np.arange(int(SR * d)) / SR
    s = sum(np.sin(2 * np.pi * f * (1 + dt) * t) for dt in (-.003, 0, .004)) / 3
    s += .3 * np.sin(2 * np.pi * f * 2 * t)
    a = np.minimum(1, t / .9) * np.clip((d - t) / 1.0, 0, 1)
    return lp(s * a, 1400) * v
def sub(f, d, v):
    t = np.arange(int(SR * d)) / SR
    s = np.sin(2 * np.pi * f * t) * np.minimum(1, t / .03) * np.clip((d - t) / .3, 0, 1)
    return s * v
def kick(v):
    t = np.arange(int(SR * .32)) / SR
    s = np.sin(2 * np.pi * np.cumsum(48 + 70 * np.exp(-t * 28)) / SR) * np.exp(-t * 11)
    return lp(s, 160) * v
def shaker(v):
    n = int(SR * .07); t = np.arange(n) / SR
    s = rng.normal(0, 1, n) * np.minimum(1, t / .01) * np.exp(-t * 55)
    return sosfilt(butter(2, [4000, 9000], 'band', fs=SR, output='sos'), s) * v
def put(sig, at, pan=0.):
    i = max(0, int(at * SR)); j = min(N, i + len(sig))
    if j <= i: return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    L[i:j] += sig[:j - i] * l; R[i:j] += sig[:j - i] * r

chords = [[n + shift for n in c] for c in PROG[var]]
scale = [62, 64, 66, 69, 71, 74]  # D-Dur-Pentatonik für die Melodie
t = 0.; ci = 0
end = dur - 1.6                     # Platz für das Erkennungsmotiv
while t < end:
    ch = chords[ci % 4]; lift = hit is not None and t >= hit - .05
    put(pad(midi(ch[1] + 12), bar + .8, .10 if not lift else .13), t, -.2)
    put(pad(midi(ch[2] + 12), bar + .8, .08), t, .2)
    put(sub(midi(ch[0] - 12), bar * .95, .16 if var != "ruhig" else .10), t)
    # gebrochene Akkorde im Felt-Piano (Achtel), sanft
    for k in range(8 if var != "ruhig" else 4):
        st = t + k * (beat / 2 if var != "ruhig" else beat)
        if st >= end: break
        n = ch[1:][k % 3] + 12
        put(felt(midi(n), 1.6, .10 + .02 * (k % 2 == 0)), st + rng.normal(0, .004), (n - 66) / 30)
    if rng.random() < .7:
        put(felt(midi(scale[int(rng.integers(len(scale)))] + 12 + shift), 2.2, .07), t + beat * 2, .3)
    # weicher Puls nur ab dem Wendepunkt (bzw. ab Takt 2 ohne Wendepunkt)
    pulse_on = var != "ruhig" and (lift or (hit is None and ci >= 1))
    if pulse_on:
        for b in range(4):
            st = t + b * beat
            if st < end: put(kick(.22), st)
            if st + beat / 2 < end: put(shaker(.025), st + beat / 2, .35)
    t += bar; ci += 1

# Erkennungsmotiv: drei Klaviertöne aufwärts (Fis, A, D), in jedem Reel gleich
for k, n in enumerate([66, 69, 74]):
    put(felt(midi(n + shift), 2.4, .13), end + .1 + k * .32, (k - 1) * .2)

mix = np.stack([L, R], 1)[:int(SR * dur)]
fi, fo = int(.25 * SR), int(.9 * SR)
mix[:fi] *= np.linspace(0, 1, fi)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix /= np.abs(mix).max() + 1e-9; mix *= .6
tmp = out + ".raw.wav"
wavfile.write(tmp, SR, (mix * 32767).astype(np.int16))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", "loudnorm=I=-18:TP=-3:LRA=7", "-ar", str(SR), out], check=True)
os.remove(tmp); print(var)
