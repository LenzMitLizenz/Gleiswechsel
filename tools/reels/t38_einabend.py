"""t38 Ein Abend reicht für den Anfang: Motivation (E), Look V1 kinetische Typo (Pink / Knallgelb / Schwarz / Weiss).
Riesige Wörter, harter Schnitt auf jeden Effekt-Kick, Farbblitz, Zoom-Punch, Screenshake. Botschaft: nicht alles
auf einmal, ein Abend pro Woche, Challenge «4 Wochen, 4 Abende» ab 1.1.2027.
Ton: eigene Effektspur (Kicks auf jedem Schnitt), keine Musik (Entscheid 6.12., Musik beim Posten wählen).
Aufruf: python3 t38_einabend.py [zielordner]"""
import sys, os, shutil, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
from PIL import ImageFont
NAME = "t38_einabend"; DUR = 16.0
P = "#FF2E93"; Y = "#FFE600"; K = "#111111"; WH = "#FFFFFF"
_F = {}


def width(s, fs, fam="Anton"):
    path = {"Anton": "/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf",
            "Archivo Black": "/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf"}[fam]
    if (fam, fs) not in _F: _F[(fam, fs)] = ImageFont.truetype(path, fs)
    return _F[(fam, fs)].getlength(s)


def fit(s, fs, maxw=960, fam="Anton"):
    while width(s, fs, fam) > maxw and fs > 60: fs -= 6
    return fs


# (Start, Ende, Zeilen, Hintergrund, Schrift, Shake)
CUTS = [
    (0.0, 1.6, ["NEUES JAHR.", "GLEICHER JOB?"], Y, K, False),
    (1.6, 2.4, ["NEIN."], K, P, True),
    (2.4, 3.0, ["NICHT"], P, WH, False),
    (3.0, 3.6, ["ALLES"], WH, K, False),
    (3.6, 4.2, ["AUF"], Y, K, False),
    (4.2, 5.0, ["EINMAL."], K, Y, True),
    (5.0, 6.0, ["EIN", "ABEND."], P, Y, False),
    (6.0, 7.0, ["DANN", "NOCH EINER."], WH, P, False),
    (7.0, 8.2, ["4 WOCHEN."], K, WH, True),
    (8.2, 9.4, ["4 ABENDE."], Y, K, True),
    (9.4, 11.4, ["START", "1.1.2027"], P, WH, True),
]
END = 11.4


def draw(t):
    o = ""
    if t < END:
        for st, en, lines, bg, fg, sh in CUTS:
            if st <= t < en: break
        lt = t - st
        o += f'<rect width="1080" height="1920" fill="{bg}"/>'
        sc = 1.0 + .16 * (1 - ease(lt / .14)) if st > 0 else 1.0
        random.seed(int(t * 30))
        amp = (18 if sh else 6) * max(0, 1 - lt / .25)
        dx, dy = random.uniform(-amp, amp), random.uniform(-amp, amp)
        n = len(lines)
        fs = min(fit(l, 300 if n == 1 else 230) for l in lines)
        lh = fs * 1.02
        y0 = 900 - (n - 1) * lh / 2 + fs * .36
        o += f'<g transform="translate({540 + dx:.1f},{900 + dy:.1f}) scale({sc:.3f}) translate(-540,-900)">'
        for k, l in enumerate(lines):
            o += txt(540, y0 + k * lh, l, fs, fg, 400, "middle", 1, "Anton")
        o += '</g>'
        if lt < .07 and st > 0: o += f'<rect width="1080" height="1920" fill="{WH if bg != WH else P}" opacity=".55"/>'
        hc = WH if bg in (K, P) else K
    else:
        lt = t - END
        o += f'<rect width="1080" height="1920" fill="{K}"/>'
        o += show(t, END, 540, 760, "Ein Abend pro Woche.", 104, Y, 400, "middle", "Anton", .2)
        if t >= END + .5:
            p = ease((t - END - .5) / .2)
            o += f'<rect x="120" y="{1010 + 20 * (1 - p):.0f}" width="840" height="170" rx="85" fill="{P}" opacity="{p:.2f}"/>'
            o += txt(540, 1118 + 20 * (1 - p), "Kommentiere FAHRKARTE", 56, WH, 800, "middle", p, "Inter Display")
        o += show(t, END + .9, 540, 1300, "Schick das deiner Person für 2027.", 46, WH, 500, "middle")
        hc = WH
    o += txt(540, 1520, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, K)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
