"""t85 Der freie Tag, Tonspur neu (12.12.2026): gleiche weiche Effekte wie t78_znueni_smooth.py.
Bild bleibt, Effekte leiser und ohne Verzerrung, Musik führt, -16 LUFS, True Peak -2 dB.
Aufruf: python3 t85_freier_tag_smooth.py [ordner mit t85_freier_tag.mp4]"""
import sys, os, subprocess
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import SR, soft_whoosh, soft_thump, page, HERE
NAME = "t85_freier_tag"; DUR = 9.9; T = [0, 1.75, 3.5, 5.25, 7.0]; STAMP = 7.35

if __name__ == "__main__":
    os.chdir(os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "."))
    subprocess.run(["python3", os.path.join(HERE, "..", "music2.py"), str(DUR), "m.wav", str(STAMP), "moll", "piano"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    m = np.zeros((int(SR * DUR), 2)); n = min(len(m), len(mu)); m[:n] += mu[:n] * .6
    sfx = [(.05, page())] + [x for st in T[1:] for x in ((st - .2, soft_whoosh()), (st, page()))] + [(STAMP, soft_thump())]
    for at, s in sfx:
        i = int(at * SR); j = min(len(m), i + len(s)); m[i:j] += s[:j - i, None]
    fi, fo = int(.05 * SR), int(.5 * SR)
    m[:fi] *= np.linspace(0, 1, fi)[:, None]; m[-fo:] *= np.linspace(1, 0, fo)[:, None]
    m /= np.abs(m).max() + 1e-9; m *= .7
    wavfile.write("mix.wav", SR, (m * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{NAME}.mp4", "-i", "mix.wav", "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-af", "acompressor=threshold=-20dB:ratio=2.5:attack=15:release=200,loudnorm=I=-16:TP=-2:LRA=7",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", f"{NAME}_smooth.mp4"], check=True)
    for f in ("m.wav", "mix.wav"): os.remove(f)
    print("ok")
