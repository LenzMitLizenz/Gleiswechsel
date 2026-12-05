"""Originale Lo-fi-Piano-Spur, lokal synthetisiert (lizenzfrei, keine Samples).
Aufruf: python3 music.py <dauer_s> <out.wav> [wendepunkt_s|0] [moll|dur|hell]
"""
import sys, numpy as np
from scipy.signal import butter, lfilter
from scipy.io import wavfile

SR = 44100
dur = float(sys.argv[1]); out = sys.argv[2]
hit = float(sys.argv[3]) if len(sys.argv) > 3 and float(sys.argv[3]) > 0 else None
rng = np.random.default_rng(7)
N = int(SR * (dur + 0.5))
mix = np.zeros((N, 2))

def midi(m): return 440 * 2 ** ((m - 69) / 12)

def piano(f, length, vel=0.5, dec=1.6):
    t = np.arange(int(SR * length)) / SR
    s = np.zeros_like(t)
    for k, a in enumerate([1, .45, .22, .12, .06, .03], 1):
        detune = 1 + rng.normal(0, .0007)
        s += a * np.sin(2 * np.pi * f * k * detune * t) * np.exp(-t * (dec + k * (.9 if dec > 1 else .35)))
    att = np.minimum(1, t / .008)
    s *= att * vel
    # Hammer-Klopfen, gefilzt
    s[:400] += rng.normal(0, .02, 400) * np.linspace(1, 0, 400) * vel
    return s

def place(sig, at, pan=0.0):
    i = max(0, int(at * SR)); j = min(N, i + len(sig))
    if j <= i: return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    mix[i:j, 0] += sig[: j - i] * l
    mix[i:j, 1] += sig[: j - i] * r

mode = sys.argv[4] if len(sys.argv) > 4 else 'moll'
bpm = {'moll': 70, 'dur': 84, 'hell': 96}[mode]; beat = 60 / bpm
# Am9, Fmaj7, Cmaj7, Em7 (bittersüss)
chords = [[45, 57, 60, 64, 67, 71], [41, 53, 57, 60, 64], [36, 48, 55, 59, 64], [40, 52, 55, 59, 62]]
melody = [76, 74, 72, 71, 72, 69, 67, 69]
if mode in ('dur', 'hell'):
    chords = [[48, 60, 64, 67, 71, 74], [43, 55, 59, 62, 67], [45, 57, 60, 64, 67], [41, 53, 57, 60, 64, 69]]
    melody = [79, 76, 74, 72, 74, 76, 79, 81]

t = 0.0; ci = 0
while t < dur - 0.3:
    stop = hit is not None and t >= hit - 0.05
    ch = chords[ci % 4]
    for n_i, m in enumerate(ch):
        place(piano(midi(m), 7.5 if stop else 4.5, (.22 if m > 50 else .32) * (1.25 if stop else 1), .3 if stop else 1.6), t + n_i * .018 + rng.uniform(0, .01), pan=(m - 58) / 30)
    if not stop:
        for b in range(2):
            if rng.random() < .8:
                m = melody[(ci * 2 + b) % len(melody)]
                place(piano(midi(m), 2.0, .2), t + b * beat + rng.uniform(-.02, .02), pan=.25)
    if stop:
        break
    t += 4 * beat * 0.5  # Akkord alle 2 Schläge
    ci += 1
    if hit is not None and t > hit:
        t = hit  # beim "Morgen" ein letzter, gehaltener Akkord

# leiser Beat bis zum Moment "Morgen"
end_beat = hit if hit else dur
tb = 0.0
while tb < end_beat - 0.1:
    tt = np.arange(int(SR * .35)) / SR
    kick = np.sin(2 * np.pi * (55 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9) * .35
    place(kick, tb)
    hat = rng.normal(0, 1, int(SR * .05)) * np.exp(-np.arange(int(SR * .05)) / SR * 80) * .03
    place(hat, tb + beat / 2, .3)
    if int(round(tb / beat)) % 2 == 1:
        sn = rng.normal(0, 1, int(SR * .18)) * np.exp(-np.arange(int(SR * .18)) / SR * 22) * .06
        place(sn, tb, -.1)
    tb += beat

# Vinyl-Knistern
crackle = rng.normal(0, .004, (N, 2))
pops = (rng.random((N, 2)) < 0.00015) * rng.normal(0, .25, (N, 2))
mix += crackle + pops

b, a = butter(2, 3800 / (SR / 2), "low")
mix = lfilter(b, a, mix, axis=0)
mix = mix[: int(SR * dur)]
fade = int(SR * 1.2)
mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
mix[: int(SR * .3)] *= np.linspace(0, 1, int(SR * .3))[:, None]
mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.8
wavfile.write(out, SR, (mix * 32767).astype(np.int16))
