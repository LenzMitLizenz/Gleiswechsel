"""Erzeugt zu bestehenden Reels eine Version nur mit Effekten (ohne Beat aus tools/beats.py),
ohne die Bilder neu zu rendern: das Video wird aus <name>.mp4 übernommen, die Effekte aus dem
Original-Skript neu gemischt. Ergebnis: <zielordner>/<name>_sfx.mp4. Bestehende Dateien bleiben unverändert.
Aufruf: python3 nur_effekte.py <zielordner> t41_boot t42_loyal ..."""
import sys, os, runpy, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import scene, eng2, mix
OUT = os.path.abspath(sys.argv[1])


def fake_render(name, dur, draw, bg="#0B0F14", defs=""):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{OUT}/{name}.mp4", "-an", "-c:v", "copy",
                    f"{name}_stumm.mp4"], check=True)


def _both_fx_only(name, dur, style, drop, sfx, outdir, music_gain=.75):
    import numpy as np
    from scipy.io import wavfile
    SR = mix.SR; m = np.zeros((int(SR * dur), 2))
    for at, s, g in sfx:
        i = int(at * SR); j = min(len(m), i + len(s))
        if j > i: m[i:j] += (s[:j - i] * g)[:, None]
    m = np.tanh(m * 1.1); m /= np.abs(m).max() + 1e-9; m *= .7
    wavfile.write(f"{name}_fx.wav", SR, (m * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{name}_stumm.mp4", "-i", f"{name}_fx.wav",
                    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
                    "-shortest", f"{OUT}/{name}_sfx.mp4"], check=True)
    os.remove(f"{name}_fx.wav"); os.remove(f"{name}_stumm.mp4")


for mod in (scene, eng2):
    mod.render2 = fake_render
mix.finish = _both_fx_only
mix.finish_both = _both_fx_only
for name in sys.argv[2:]:
    sys.argv = [f"{HERE}/{name}.py", OUT]
    runpy.run_path(f"{HERE}/{name}.py", run_name="__main__")
    print("ok", name, flush=True)
