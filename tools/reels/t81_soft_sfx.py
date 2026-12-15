"""t81 Der Turm: weiche Effekt-Spur ohne Musik (Muster t59_soft_sfx.py, -24 LUFS), Morgenlauf 15.12.2026.
Aufruf: python3 t81_soft_sfx.py <ordner mit t81_turm_sfx.mp4> -> t81_turm_sfx_soft.mp4"""
import sys, os, subprocess
import numpy as np
from scipy.io import wavfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from t78_znueni_smooth import SR, soft_blip, soft_whoosh, soft_thump, page, soft_ping
DUR = 12.0; PULLS = [.15, 1.45, 2.75, 4.05]; C = 6.2
sfx = [(0, soft_blip(523))]
for k, s in enumerate(PULLS): sfx += [(s, soft_whoosh()), (s + .35, soft_blip(659 - 55 * k))]
sfx += [(C, soft_thump())] + [(C + .1 + .13 * k, page()) for k in range(6)]
sfx += [(7.4, soft_blip(587)), (8.4, soft_ping()), (9.4, soft_whoosh()), (10.2, soft_blip(784)), (10.6, soft_ping())]
os.chdir(sys.argv[1] if len(sys.argv) > 1 else ".")
m = np.zeros((int(SR * DUR), 2))
for at, s in sfx:
    i = int(at * SR); j = min(len(m), i + len(s)); m[i:j] += s[:j - i, None]
m /= np.abs(m).max() + 1e-9; m *= .5
wavfile.write("fx.wav", SR, (m * 32767).astype(np.int16))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "t81_turm_sfx.mp4", "-i", "fx.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                "-af", "loudnorm=I=-24:TP=-6", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", "t81_turm_sfx_soft.mp4"], check=True)
os.remove("fx.wav"); print("ok")
