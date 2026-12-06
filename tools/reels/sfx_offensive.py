"""Soundeffekte (ohne Musik) für die Reels t26 bis t37 der Content-Offensive.
Entscheid 6.12.: keine beats.py-Musik mehr, Musik wird beim Posten in Instagram gewählt.
Thilo (6.12. abends): Soundeffekte braucht es trotzdem bei allen Reels.
Alle Klänge sind hier synthetisiert, keine fremden Samples. Lautstärke bewusst moderat (Spitze -3 dBFS),
damit die Instagram-Musik darüber liegen kann.
Aufruf: python3 sfx_offensive.py [t26 t27 ...]   (ohne Argumente: alle)
Liest media/reels/trial/<name>.mp4, legt die Effektspur an und ersetzt die Datei (gleicher Link)."""
import sys, os, math, subprocess, importlib
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mix
SR = 44100
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
TRIAL = os.path.join(ROOT, "media", "reels", "trial")
rng = np.random.default_rng(11)


def _t(d): return np.arange(int(SR * d)) / SR
def _bp(s, lo, hi):
    b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, s)
def _lp(s, f):
    b, a = butter(2, f / (SR / 2), 'low'); return lfilter(b, a, s)


# --- eigene Effekte -------------------------------------------------------------
def kick(vol=.9):
    t = _t(.35); fr = 45 + 140 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 9) * vol
def click(vol=.35):
    t = _t(.03); return rng.normal(0, 1, len(t)) * np.exp(-t * 220) * vol
def tick(f=2400, vol=.25):
    t = _t(.04); return np.sin(2 * np.pi * f * t) * np.exp(-t * 120) * vol
def ticks(d, rate=18, f=2200, vol=.2):
    s = np.zeros(int(SR * d)); step = int(SR / rate)
    for i in range(0, len(s) - 2000, step):
        x = tick(f, vol); s[i:i + len(x)] += x
    return s
def pop(vol=.5):
    t = _t(.12); fr = 900 * np.exp(-t * 30) + 180
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40) + click(.3)[:len(t)].sum() * 0) * vol
def slap(vol=.5):  # Post-it klebt: Pop + Papierrascheln
    n = _bp(rng.normal(0, 1, int(SR * .09)), 1500, 7000) * np.exp(-_t(.09) * 45) * .6
    p = pop(1)[:len(n)]
    return (p * .7 + n) * vol
def rumble(d, vol=.8, swell=True):
    t = _t(d); s = _lp(rng.normal(0, 1, len(t)), 160) * 6
    e = (np.minimum(1, t / (d * .4)) if swell else np.ones(len(t))) * np.minimum(1, (d - t) / .25)
    return np.tanh(s * e) * vol
def rewind(d=1.2, vol=.35):
    t = _t(d); fr = 1800 - 1400 * (t / d) + 300 * np.sin(2 * np.pi * 14 * t)
    return np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)) * _lp(np.ones(len(t)), 30) * vol * .5 * np.minimum(1, (d - t) / .1)
def freeze(vol=.5):  # Tape-Stop
    t = _t(.45); fr = 520 * (1 - t / .45) ** 2 + 30
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * (1 - t / .45) * vol
def bell(d, vol=.35):  # Feueralarm-Glocke, schnell klöppelnd
    s = np.zeros(int(SR * d)); step = int(SR / 16)
    for i in range(0, len(s) - 4000, step):
        t = _t(.12); x = (np.sin(2 * np.pi * 2350 * t) + .6 * np.sin(2 * np.pi * 3200 * t)) * np.exp(-t * 30) * vol
        s[i:i + len(x)] += x
    return s
def wind(d, vol=.35):
    t = _t(d); s = _bp(rng.normal(0, 1, len(t)), 300, 2200)
    e = (.6 + .4 * np.sin(2 * np.pi * .7 * t)) * np.minimum(1, t / .2) * np.minimum(1, (d - t) / .3)
    return s * e * vol
def chime(notes, step=.09, vol=.25):
    out = []
    for f in notes:
        t = _t(.35); out.append((np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 8) * vol)
    s = np.zeros(int(SR * (step * len(notes) + .35)))
    for k, x in enumerate(out):
        i = int(k * step * SR); s[i:i + len(x)] += x
    return s
def sad(vol=.3):  # absteigend, Fehlermeldung
    return chime([660, 520, 392], .14, vol)
def stamp(vol=.7):
    return kick(vol) * .8 + np.pad(click(.6), (0, int(SR * .35) - int(SR * .03)))
def curtain(d=.6, vol=.35):  # Vorhang-Rauschen
    return mix.whoosh(d, vol)
def flap(vol=.45):  # Fallschirm öffnet
    t = _t(.5); s = _bp(rng.normal(0, 1, len(t)), 150, 1500) * np.exp(-t * 7)
    k = np.pad(kick(.5), (0, max(0, len(t) - int(SR * .35))))[:len(t)]
    return (s * 1.4 + k * .5) * vol


# --- Spuren je Reel ---------------------------------------------------------------
def cues(name):
    m = importlib.import_module(name)
    c = []
    if name == "t26_gameover":
        c = [(0.0, mix.square(1400, 300, 1.2, .18), 1), (1.2, mix.boom(1.3), 1),
             (1.45, mix.arp([523, 494, 440, 392, 349, 330, 262], .13, .2), 1),
             (3.4, mix.blip(660), 1), (4.3, mix.arp([660, 990], .07, .25), 1),
             (11.9, mix.arp([392, 523, 659, 784, 1047], .08, .2), 1)]
        for k in range(5):
            at = 5.0 + k * 1.45 + .8 * 1.45
            if at < 11.9: c.append((at, mix.boom(.5, .35), 1))
    elif name == "t27_lieferung":
        c = [(0.0, mix.whoosh(.5, .3), 1)] + [(st, mix.ping(1320 if k < 3 else 990), 1) for k, (st, *_) in enumerate(m.STEPS)]
        c += [(8.45, mix.buzz(.4), 1), (10.0, mix.riser(.4), 1), (10.4, mix.boom(.8, .6), 1)]
    elif name == "t28_weihnachtsfeier":
        c = [(0.0, kick(), 1)] + [(x, kick(), 1) for x in m.T0[1:]] + [(x, mix.whoosh(.25, .25), 1) for x in m.T0[1:]]
        c += [(m.END - .5, mix.riser(.5, .2), 1), (m.END, mix.boom(.6, .5), 1)]
    elif name == "t29_feueralarm":
        c = [(0.0, bell(2.2), 1), (2.2, ticks(1.6, 25), 1), (3.85, mix.ping(1320), 1),
             (5.0, mix.whoosh(.4, .3), 1), (7.0, mix.whoosh(.4, .3), 1), (9.0, sad(), 1),
             (10.8, mix.whoosh(.5, .3), 1), (11.5, chime([523, 659, 784]), 1)]
    elif name == "t30_jahresgespraech":
        c = [(0.0, curtain(.7), 1), (0.05, click(.4), 1)]
        for st, *_ in m.PAIRS:
            c += [(st, mix.ping(1100, .3, .25), 1), (st + 1.2, mix.buzz(.3, .2), 1)]
        c += [(10.4, curtain(.7), 1), (10.9, kick(.7), 1), (11.4, kick(.7), 1), (12.7, mix.ping(880), 1)]
    elif name == "t31_kurz":
        c = [(0.0, click(.5), 1), (0.0, mix.blip(880, .06, .2), 1)]
        for st, _, mm, _ in m.ROWS:
            dd = 1.2
            c += [(st, mix.whoosh(.25, .25), 1), (st, ticks(dd, 22), 1), (st + dd, tick(1500, .35), 1)]
        c += [(10.0, kick(.7), 1), (11.6, mix.ping(1320), 1)]
    elif name == "t32_fallschirm":
        c = [(0.0, wind(2.9, .3), 1), (0.0, mix.whoosh(.8, .35), 1), (2.9, mix.boom(.7, .5), 1), (3.0, wind(2.6, .25), 1),
             (5.6, freeze(), 1)]
        for k, at in enumerate((6.6, 7.4, 8.2)):
            c.append((at, chime([660 + 110 * k], .1, .3), 1))
        c += [(10.0, flap(), 1), (11.6, mix.whoosh(.4, .3), 1), (12.4, mix.ping(1320), 1)]
    elif name == "t33_priorad":
        c = [(0.55, kick(.7), 1), (0.6, click(.6), 1)]
        last = math.floor(m.rot(0.95) / 22.5)
        for i in range(int(.95 * 100), int(8.6 * 100)):
            tt = i / 100; k = math.floor(m.rot(tt) / 22.5)
            if k != last: c.append((tt, tick(2600, .3), 1)); last = k
        c += [(8.6, chime([523, 659, 784, 1047], .08, .3), 1), (8.6, mix.boom(.4, .25), 1),
              (11.0, kick(.7), 1), (11.4, kick(.7), 1), (13.4, mix.whoosh(.4, .3), 1)]
        c.insert(0, (0.0, mix.blip(1047, .06, .2), 1))
    elif name == "t34_montag":
        for st, en, s, bg, fg, sh in m.WORDS:
            c += [(st, kick(.9 if sh else .75), 1), (st, click(.3), 1)]
            if sh: c.append((st, mix.boom(.5, .35), 1))
        c += [(3.9, mix.whoosh(.3, .3), 1), (10.2, kick(.8), 1), (12.0, kick(.9), 1), (12.0, mix.boom(.6, .4), 1)]
    elif name == "t35_lawine":
        c = [(0.0, rumble(1.8, .85), 1), (0.0, mix.boom(1.0, .5), 1), (1.8, freeze(.55), 1), (1.85, rewind(1.5), 1),
             (3.6, mix.ping(1320, .3, .22), 1)]
        for st, _ in m.FLAKES:
            c += [(st, chime([1568, 2093], .06, .18), 1), (st + 1.25, pop(.35), 1)]
        c += [(9.6, rumble(2.0, .9), 1), (11.6, kick(.85), 1), (11.6, mix.boom(.5, .35), 1), (13.2, mix.whoosh(.4, .3), 1),
              (13.8, chime([523, 659, 784], .1, .25), 1)]
    elif name == "t36_gehtschon":
        c = [(0.0, stamp(.8), 1), (0.9, mix.whoosh(.3, .25), 1), (2.4, kick(.6), 1), (3.2, click(.4), 1),
             (3.6, ticks(2.2, 24, 2600, .18), 1), (5.8, mix.ping(1320, .35, .3), 1),
             (7.4, mix.whoosh(.35, .3), 1), (7.4, mix.riser(.8, .18), 1), (8.2, stamp(.7), 1),
             (10.6, kick(.9), 1), (10.6, mix.boom(.6, .45), 1), (12.6, mix.whoosh(.4, .3), 1), (13.3, mix.ping(990), 1)]
    elif name == "t37_nurnoch":
        c = [(0.0, slap(.6), 1)] + [(n[0], slap(.6), 1) for n in m.NOTES[1:]]
        c += [(10.4, freeze(.5), 1), (10.45, kick(.7), 1), (12.0, mix.whoosh(.4, .3), 1), (12.6, mix.ping(1320), 1)]
    elif name == "t38_einabend":
        for k, (st, en, lines, bg, fg, sh) in enumerate(m.CUTS):
            c += [(st, kick(.95), 1), (st, click(.35), 1)]
            if sh: c.append((st, mix.boom(.5, .35), 1))
        c += [(8.8, mix.riser(.6, .2), 1), (m.END, mix.boom(.7, .45), 1), (m.END + .5, pop(.5), 1),
              (m.END + .9, chime([523, 659, 784, 1047], .08, .25), 1)]
    elif name == "t39_meteorit":
        c = [(0.0, rumble(m.STOP, .85), 1), (0.0, mix.whoosh(1.2, .35), 1), (0.0, kick(.7), 1),
             (1.1, pop(.4), 1), (m.STOP, freeze(.55), 1), (m.STOP + .05, stamp(.6), 1),
             (m.BACK, rewind(1.0), 1), (m.GONE + .4, mix.whoosh(.4, .3), 1), (m.GONE + .55, kick(.6), 1),
             (8.9, kick(.9), 1), (8.9, mix.boom(.6, .4), 1), (11.6, mix.whoosh(.4, .3), 1), (12.2, mix.ping(1320), 1)]
    elif name == "t40_meeting":
        c = [(0.0, mix.blip(880, .06, .2), 1), (0.0, ticks(m.TOAST, 2, 2000, .12), 1)]
        for nm, ini, bg, av, ev, st in m.TILES:
            if ev < 50:
                c.append((ev, click(.45), 1))
                c.append((ev, freeze(.45) if st == "eingefroren" else mix.ping(990, .25, .22), 1))
        c += [(m.CHAT, pop(.5), 1), (m.CHAT + .05, mix.ping(1320, .3, .25), 1),
              (m.TOAST, kick(.9), 1), (m.TOAST, chime([784, 659, 523], .1, .3), 1), (m.TOAST + .1, mix.boom(.6, .35), 1),
              (m.END, mix.whoosh(.4, .3), 1), (m.END + .6, mix.ping(1320), 1)]
    return c, m.DUR


def build(name):
    c, dur = cues(name)
    a = np.zeros(int(SR * dur) + SR)
    for at, s, g in c:
        i = int(at * SR); j = min(len(a), i + len(s))
        if j > i: a[i:j] += s[:j - i] * g
    a = a[:int(SR * dur)]
    a = np.tanh(a * 1.2)
    a = a / (np.abs(a).max() + 1e-9) * 0.63  # Spitze ca. -4 dBFS (Reserve für AAC)
    wav = f"{name}_sfx.wav"; wavfile.write(wav, SR, (a * 32767).astype(np.int16))
    src = os.path.join(TRIAL, f"{name}.mp4"); tmp = f"{name}_tmp.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-i", wav, "-map", "0:v:0", "-map", "1:a:0",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-t", str(dur), tmp], check=True)
    os.replace(tmp, src); os.remove(wav)
    print("ok", name)


ALL = ["t26_gameover", "t27_lieferung", "t28_weihnachtsfeier", "t29_feueralarm", "t30_jahresgespraech", "t31_kurz",
       "t32_fallschirm", "t33_priorad", "t34_montag", "t35_lawine", "t36_gehtschon", "t37_nurnoch", "t38_einabend", "t39_meteorit", "t40_meeting"]

if __name__ == "__main__":
    sel = sys.argv[1:] or ALL
    for n in ALL:
        if any(n.startswith(s) for s in sel): build(n)
