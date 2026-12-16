"""t57 Ein Team ist keine Familie: weiche Effekt-Spur ohne Musik (Muster t59_soft_sfx.py, -24 LUFS), Morgenlauf 16.12.2026.
Aufruf: python3 t57_soft_sfx.py <ordner mit t57_familie.mp4>"""
import sys, os, subprocess
import numpy as np
from scipy.io import wavfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from t78_znueni_smooth import SR, soft_blip, soft_whoosh, soft_thump, soft_ping
DUR = 15.0; WENDE = 5.4; THESE = 8.2; END = 10.8
sfx = [(0, soft_thump()), (1.1, soft_whoosh()), (1.35, soft_blip(587)), (1.65, soft_blip(587)), (2.65, soft_blip(587)), (3.85, soft_blip(784)),
       (WENDE - .2, soft_whoosh()), (WENDE, soft_thump()), (THESE, soft_blip(659)), (THESE + .6, soft_blip(523)),
       (END - .2, soft_whoosh()), (END + .8, soft_ping())]
os.chdir(sys.argv[1] if len(sys.argv) > 1 else ".")
m = np.zeros((int(SR * DUR), 2))
for at, s in sfx:
    i = int(at * SR); j = min(len(m), i + len(s)); m[i:j] += s[:j - i, None]
m /= np.abs(m).max() + 1e-9; m *= .5
wavfile.write("fx.wav", SR, (m * 32767).astype(np.int16))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "t57_familie.mp4", "-i", "fx.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                "-af", "loudnorm=I=-24:TP=-6", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", "t57_familie_sfx_soft.mp4"], check=True)
os.remove("fx.wav"); print("ok")
