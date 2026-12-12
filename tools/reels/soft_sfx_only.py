"""Weiche Effekt-Spur ohne Musik für Erinnerungs-Reels (Thilo legt Instagram-Musik drüber), 12.12.2026.
Effekte sehr leise (-24 LUFS), damit sie unter der Instagram-Musik nicht stechen.
Aufruf: python3 soft_sfx_only.py t78|t85 [ordner]"""
import sys, os, subprocess
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import SR, soft_blip, soft_whoosh, soft_thump, page, soft_ping
def plan(k):
    if k == "t78":
        C = 4.6
        return "t78_znueni", 9.2, [(0, soft_blip(1046)), *[(.5 + i * .45, soft_blip(659 + 74 * i)) for i in range(4)],
            (C - .2, soft_whoosh()), (C, soft_thump()), (C + .3, page()), (C + .6, page()), (C + .9, page()), (C + 1.1, soft_ping())]
    T = [0, 1.75, 3.5, 5.25, 7.0]
    return "t85_freier_tag", 9.9, [(.05, page())] + [x for st in T[1:] for x in ((st - .2, soft_whoosh()), (st, page()))] + [(7.35, soft_thump())]
name, dur, sfx = plan(sys.argv[1]); os.chdir(sys.argv[2] if len(sys.argv) > 2 else ".")
m = np.zeros((int(SR * dur), 2))
for at, s in sfx:
    i = int(at * SR); j = min(len(m), i + len(s)); m[i:j] += s[:j - i, None]
m /= np.abs(m).max() + 1e-9; m *= .5
wavfile.write("fx.wav", SR, (m * 32767).astype(np.int16))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{name}.mp4", "-i", "fx.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                "-af", "loudnorm=I=-24:TP=-6", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", f"{name}_sfx_soft.mp4"], check=True)
os.remove("fx.wav"); print("ok", name)
