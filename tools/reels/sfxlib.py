"""Gemeinsame synthetisierte Soundeffekte für die Beinahe-Unfall-Serie (t79 ff.). Keine fremden Samples."""
import os, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
import mix
SR = 44100
rng = np.random.default_rng(99)


def _t(d): return np.arange(int(SR * d)) / SR
def _bp(s, lo, hi):
    b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, s)
def _lp(s, f):
    b, a = butter(2, f / (SR / 2), 'low'); return lfilter(b, a, s)


def scrape(d, vol=.5):
    """Keramik/Holz rutscht über Tisch: raues Schaben mit Rucklern"""
    t = _t(d); s = _bp(rng.normal(0, 1, len(t)), 300, 3000)
    jit = .5 + .5 * (np.sin(2 * np.pi * np.cumsum(6 + 10 * t / d) / SR) > 0)
    env = (.3 + .7 * t / d) * jit * np.minimum(1, (d - t) / .04)
    return np.tanh(s * 2 * env) * vol


def wobble(d, vol=.45):
    """Klappern beim Wackeln an der Kante"""
    s = np.zeros(int(SR * d)); per = .16
    for k in range(int(d / per)):
        i = int(k * per * SR); x = clack(.5 + .5 * (k % 2)); s[i:i + len(x)] += x[:len(s) - i]
    return s * vol


def clack(vol=.6):
    t = _t(.06); return (_bp(rng.normal(0, 1, len(t)), 1500, 6000) * np.exp(-t * 90) + np.sin(2 * np.pi * 900 * t) * np.exp(-t * 70) * .5) * vol


def heartbeat(d, vol=.5):
    s = np.zeros(int(SR * d)); per = .55
    for k in range(int(d / per) + 1):
        for off, g in ((0, 1), (.16, .7)):
            i = int((k * per + off) * SR)
            if i >= len(s): continue
            t = _t(.2); x = np.sin(2 * np.pi * (55 + 30 * np.exp(-t * 30)) * t) * np.exp(-t * 18) * g * vol
            s[i:i + len(x)] += x[:len(s) - i]
    return s


def notif(vol=.5):
    """Chat-Benachrichtigung: zwei helle Töne"""
    out = np.zeros(int(SR * .45))
    for k, f in enumerate((1318.5, 1760.0)):
        t = _t(.3); x = (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 14) * vol
        i = int(k * .1 * SR); out[i:i + len(x)] += x
    return out


def fall(d=.4, vol=.45):
    t = _t(d); return _bp(rng.normal(0, 1, len(t)), 500, 5000) * (t / d) ** 2 * vol


def shatter(vol=1.0):
    """Keramik zerschellt: Aufprall + viele helle Splitter"""
    d = 1.2; s = np.zeros(int(SR * d)); t = _t(d)
    s += _bp(rng.normal(0, 1, len(t)), 2000, 9000) * np.exp(-t * 5) * .8
    for _ in range(40):
        i = int(abs(rng.normal(0, .18)) * SR); f = rng.uniform(2500, 7000)
        tt = _t(.05); x = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 80) * rng.uniform(.2, .6)
        if i + len(x) < len(s): s[i:i + len(x)] += x
    tt = _t(.3); s[:len(tt)] += np.sin(2 * np.pi * (60 + 80 * np.exp(-tt * 25)) * tt) * np.exp(-tt * 12) * .9
    return np.tanh(s * 1.5) * vol


def clatter(d=1.4, vol=1.0, n=26):
    """Holzklötze stürzen: viele dumpfe Klacks, dicht am Anfang"""
    s = np.zeros(int(SR * d))
    for _ in range(n):
        i = int(abs(rng.normal(0, .25)) * SR); f = rng.uniform(250, 700)
        tt = _t(.12); x = (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 40) + _bp(rng.normal(0, 1, len(tt)), 600, 3500) * np.exp(-tt * 70) * .6) * rng.uniform(.4, 1)
        if i + len(x) < len(s): s[i:i + len(x)] += x
    tt = _t(.4); s[:len(tt)] += np.sin(2 * np.pi * (50 + 60 * np.exp(-tt * 20)) * tt) * np.exp(-tt * 9) * .8
    return np.tanh(s * 1.3) * vol


def creak(d, vol=.35):
    """Holz knarzt: tiefes, unregelmässiges Reiben"""
    t = _t(d); f = 90 + 40 * np.sin(2 * np.pi * 1.3 * t) + 20 * np.sin(2 * np.pi * 3.7 * t)
    saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    s = _bp(saw * (1 + .5 * rng.normal(0, 1, len(t))), 150, 1800)
    return s * np.sin(np.pi * t / d) * vol


def pull(vol=.5):
    """Klotz wird herausgezogen: kurzes Reiben + Klick"""
    t = _t(.35); s = _bp(rng.normal(0, 1, len(t)), 400, 2500) * np.sin(np.pi * t / .35) * .7
    s[-int(SR * .06):] += clack(.8)[:int(SR * .06)]
    return s * vol


def thump(vol=.9):
    t = _t(.4); body = np.sin(2 * np.pi * np.cumsum(70 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 14)
    return (body + _bp(rng.normal(0, 1, len(t)), 600, 4000) * np.exp(-t * 60) * .7) * vol


def typekey(vol=.45):
    t = _t(.05); return _bp(rng.normal(0, 1, len(t)), 1500, 7000) * np.exp(-t * 140) * vol


def stamp(vol=.9):
    t = _t(.35); k = np.sin(2 * np.pi * np.cumsum(50 + 120 * np.exp(-t * 35)) / SR) * np.exp(-t * 12)
    return (k + _bp(rng.normal(0, 1, len(t)), 1000, 6000) * np.exp(-t * 80) * .8) * vol


def render(cues, dur, silence=None):
    a = np.zeros(int(SR * dur) + 2 * SR)
    for at, s, g in cues:
        i = int(at * SR); j = min(len(a), i + len(s))
        if j > i: a[i:j] += s[:j - i] * g
    if silence: a[int(silence[0] * SR):int(silence[1] * SR)] = 0
    a = a[:int(SR * dur)]
    a = np.tanh(a * 1.3); return a / (np.abs(a).max() + 1e-9) * .89


def mux(name, a, out):
    wavfile.write(f"{name}_fx.wav", SR, (a * 32767).astype(np.int16))
    os.makedirs(out, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{name}_stumm.mp4", "-i", f"{name}_fx.wav",
                    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", f"{out}/{name}_sfx.mp4"], check=True)
    os.remove(f"{name}_fx.wav"); os.remove(f"{name}_stumm.mp4")
    print("ok", f"{out}/{name}_sfx.mp4")
