import sys, math, subprocess
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.io import wavfile
import mix, sfx_offensive as fx
import t74_gezielter as R
SR = 44100
dur = R.DUR
c = []
for b in R.balls:
    if b.phase == "A":
        c.append((b.t0, fx.tick(2400 + (b.t0 * 120) % 600, .12), 1))           # counter ticking
        if not b.hit: c.append((b.land_time(), fx.click(.08), 1))
    else:
        c.append((b.t0 - .05, mix.whoosh(.3, .3), 1))
        c.append((b.t0, fx.tick(2200, .2), 1))
        if not b.hit: c.append((b.land_time(), fx.kick(.35), 1))
for ht in R.HIT_TIMES:
    c.append((ht, fx.pop(.6), 1))
    c.append((ht + .03, mix.ping(1568 if ht > R.T_RESET else 1175, .4, .3), 1))
c.append((R.T_RESET - .35, fx.freeze(.45), 1))                                 # tape stop: "Oder gezielter?"
c.append((R.T_RESET, mix.whoosh(.45, .4), 1))
for k in range(4):                                                             # steps
    c.append((R.T_WALK[0] + .15 + k * .31, fx.kick(.25), 1))
c.append((R.T_END - .45, mix.riser(.45, .2), 1))
c.append((R.T_END, mix.boom(.8, .5), 1))
c.append((R.T_END + .1, fx.chime([523, 659, 784, 1047], .08, .22), 1))
a = np.zeros(int(SR * dur) + SR)
for at, s, g in c:
    i = int(at * SR); j = min(len(a), i + len(s))
    if j > i: a[i:j] += s[:j - i] * g
a = a[:int(SR * dur)]
a = np.tanh(a * 1.2); a = a / (np.abs(a).max() + 1e-9) * 0.63
wavfile.write("fx.wav", SR, (a * 32767).astype(np.int16))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "gezielter_stumm.mp4", "-i", "fx.wav", "-map", "0:v:0", "-map", "1:a:0",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-t", str(dur), sys.argv[1]], check=True)
print("ok")
