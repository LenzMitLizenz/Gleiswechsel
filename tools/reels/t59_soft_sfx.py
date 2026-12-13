"""t59 Fantasie-Level: weiche Effekt-Spur ohne Musik (Muster soft_sfx_only.py, -24 LUFS), Nachtlauf 13.12.2026.
Aufruf: python3 t59_soft_sfx.py <ordner mit t59_fantasie_level.mp4>"""
import sys, os, subprocess
import numpy as np
from scipy.io import wavfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from t78_znueni_smooth import SR, soft_blip, soft_whoosh, soft_thump, soft_ping
B = 60 / 124; ST = [4, 8, 12, 16, 20]; TW, EN = 25, 29; DUR = round(38 * B, 2)
sfx = [(0, soft_thump())]
for k, s in enumerate(ST):
    sfx += [(s * B - .2, soft_whoosh()), (s * B, soft_blip(523 + 66 * k))]
sfx += [(TW * B - .2, soft_whoosh()), (TW * B, soft_ping()), (EN * B, soft_thump()), (EN * B + 1.6, soft_ping())]
os.chdir(sys.argv[1] if len(sys.argv) > 1 else ".")
m = np.zeros((int(SR * DUR), 2))
for at, s in sfx:
    i = int(at * SR); j = min(len(m), i + len(s)); m[i:j] += s[:j - i, None]
m /= np.abs(m).max() + 1e-9; m *= .5
wavfile.write("fx.wav", SR, (m * 32767).astype(np.int16))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "t59_fantasie_level.mp4", "-i", "fx.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                "-af", "loudnorm=I=-24:TP=-6", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", "t59_fantasie_level_sfx_soft.mp4"], check=True)
os.remove("fx.wav"); print("ok")
