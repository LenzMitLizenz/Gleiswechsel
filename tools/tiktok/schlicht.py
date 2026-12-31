"""Schlichtes Textbild für TikTok (Experiment 1): ruhiger Grund, Sätze bleiben stehen, kein Logo.
Aufruf: python3 schlicht.py <name> <musik.wav> <out.mp4>"""
import sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1080, 1920, 30
F = '/usr/share/fonts/opentype/inter/Inter-%s.otf'
STUECKE = {  # Grund dunkel/hell, Textfarbe, Dauer, [(Sekunde, Zeilen)]
 's01_zahnarzt': ((226, 232, 239), (199, 209, 220), (11, 26, 46), (77, 95, 120), 9.4,
   [(0, ['Vorstellungsgespräch', 'um 15 Uhr.']), (2.7, ['Im Betrieb heisst das:', 'Zahnarzt.']), (5.8, ['Schon der vierte', 'diesen Monat.'])]),
 's02_es_laeuft': ((27, 45, 69), (11, 26, 46), (255, 255, 255), (169, 188, 208), 11.8,
   [(0, ['Im Lager haben', 'zwei gekündigt.']), (3.1, ['Ersatz wird gesucht.', 'Bis dahin: ihr.']), (6.7, ['Vier Monate später', 'heisst es:', '«Es läuft ja auch so.»'])]),
 's03_freier_samstag': ((234, 226, 212), (212, 201, 183), (11, 26, 46), (88, 92, 102), 10.4,
   [(0, ['Freier Samstag, 07:52.', 'Der Betrieb ruft an.']), (3.9, ['«Könntest du ...?»']), (6.1, ['Du suchst schon', 'die Arbeitsschuhe.'])]),
 's04_der_neue': ((31, 62, 60), (12, 32, 36), (255, 255, 255), (170, 198, 194), 12.0,
   [(0, ['Der Neue fragt:', '«Wie lange bist du', 'schon hier?»']), (4.7, ['Du sagst: «Zu lange.»']), (7.3, ['Ihr lacht.', 'Nur er hält es', 'für einen Witz.'])]),
}
if __name__ == '__main__':
    a, b, col, sub, dur, saetze = STUECKE[sys.argv[1]]
    f = ImageFont.truetype(F % 'SemiBold', 76); fs = ImageFont.truetype(F % 'Medium', 32)
    LH, GAP, X = 98, 74, 90
    hoehe = sum(len(z) * LH for _, z in saetze) + GAP * (len(saetze) - 1)
    y = 800 - hoehe // 2; ebenen = []
    for s, zeilen in saetze:
        m = Image.new('L', (W, H)); d = ImageDraw.Draw(m)
        for z in zeilen:
            assert X + d.textlength(z, f) <= W - 150, z
            d.text((X, y), z, 255, f); y += LH
        y += GAP; ebenen.append((s, np.asarray(m, np.float32)[..., None] / 255))
    m = Image.new('L', (W, H)); ImageDraw.Draw(m).text((X, 1290), '@gleis.wechsel', 255, fs)
    hand = np.asarray(m, np.float32)[..., None] / 255
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); rng = np.random.default_rng(3)
    korn = [rng.normal(0, 2.2, (H, W, 1)).astype(np.float32) for _ in range(4)]
    A, B, C, D = (np.array(c, np.float32) for c in (a, b, col, sub))
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', sys.argv[2],
        '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-t', str(dur), '-movflags', '+faststart', sys.argv[3]], stdin=subprocess.PIPE)
    for i in range(int(dur * FPS)):
        t = i / FPS; cx = W * (.25 + .5 * t / dur); cy = H * (.22 + .12 * t / dur)
        g = np.exp(-(((xx - cx) / 900) ** 2 + ((yy - cy) / 1100) ** 2))[..., None]
        im = B + (A - B) * g + korn[(i // 3) % 4]
        for s, e in ebenen:
            k = 1. if s == 0 else min(1, max(0, (t - s) / .2)); im = im + (C - im) * e * k
        im = im + (D - im) * hand
        p.stdin.write(np.clip(im, 0, 255).astype(np.uint8).tobytes())
    p.stdin.close(); sys.exit(p.wait())
