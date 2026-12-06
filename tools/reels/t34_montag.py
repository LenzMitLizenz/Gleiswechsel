"""t34 Montag ist nicht das Problem: Steile These (D), Look V1 Kinetische Typo (Grün/Schwarz/Weiss).
Harte Schnitte im 120-BPM-Raster (0.5 s), Zoom-Punches, Screenshake, Farbblitze. Schluss mit Frage.
Ohne Ton (Musik wird beim Posten in Instagram gewählt, Entscheid 6.12.).
Aufruf: python3 t34_montag.py [zielordner]"""
import sys, os, math, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
from PIL import ImageFont
NAME = "t34_montag"; DUR = 16.0
G = "#00E07A"; K = "#0D0D0D"; WH = "#FFFFFF"
ANTON = "/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf"
_F = ImageFont.truetype(ANTON, 100)


def fit(s, maxw=940, maxfs=300):
    w = _F.getlength(s) / 100.0
    return int(min(maxfs, maxw / w))


# (Start, Ende, Wort, Hintergrund, Schrift, Shake)
WORDS = [(0.0, 1.6, "MONTAG", G, K, False),
         (1.6, 2.1, "IST", K, G, False),
         (2.1, 2.6, "NICHT", WH, K, False),
         (2.6, 3.1, "DAS", G, K, False),
         (3.1, 3.9, "PROBLEM.", K, WH, True),
         (6.7, 7.2, "IST", G, K, False),
         (7.2, 7.7, "ES", K, G, False),
         (7.7, 8.4, "MEISTENS", WH, K, False),
         (8.4, 9.0, "DER", G, K, False),
         (9.0, 10.2, "JOB.", K, G, True)]


def word(t, st, en, s, bg, fg, shake):
    lt = t - st
    sc = 1.0 if st == 0 else 1.18 - 0.18 * ease(lt / .14)  # Zoom-Punch (nicht im Hook-Frame)
    dx = dy = 0.0
    if shake and lt < .45:
        dx = 18 * math.sin(lt * 90) * (1 - lt / .45); dy = 12 * math.cos(lt * 77) * (1 - lt / .45)
    fs = fit(s)
    o = f'<rect width="1080" height="1920" fill="{bg}"/>'
    if lt < .06 and st > 0: o += f'<rect width="1080" height="1920" fill="{WH if bg != WH else G}"/>'  # Farbblitz
    o += f'<g transform="translate({540 + dx:.1f},{900 + dy:.1f}) scale({sc:.3f})">'
    o += txt(0, fs * 0.36, s, fs, fg, 400, "middle", 1, "Anton")
    o += '</g>'
    return o


def draw(t):
    o = ""
    hc = K
    for st, en, s, bg, fg, sh in WORDS:
        if st <= t < en:
            o += word(t, st, en, s, bg, fg, sh)
            if s == "MONTAG":
                o += txt(540, 1160, "ist nicht das Problem.", 72, K, 900, "middle", 1, "Inter Display")
            hc = fg
            break
    else:
        if 3.9 <= t < 6.7:
            o += f'<rect width="1080" height="1920" fill="{WH}"/>'
            o += show(t, 3.9, 540, 760, "Wenn dir schon am", 84, K, 900, "middle", "Inter Display", .2)
            o += show(t, 4.1, 540, 880, "Sonntag um 18 Uhr", 84, K, 900, "middle", "Inter Display", .2)
            o += show(t, 4.3, 540, 1000, "der Magen drückt,", 84, K, 900, "middle", "Inter Display", .2)
            o += f'<rect x="250" y="1050" width="{580 * ease((t - 4.3) / .4):.0f}" height="16" fill="{G}"/>'
        elif 10.2 <= t < 12.0:
            o += f'<rect width="1080" height="1920" fill="{G}"/>'
            o += show(t, 10.2, 540, 920, "Nicht der Wochentag.", 92, K, 900, "middle", "Inter Display", .2)
        elif t >= 12.0:
            o += f'<rect width="1080" height="1920" fill="{K}"/>'
            sc = 1.12 - 0.12 * ease((t - 12.0) / .15)
            o += f'<g transform="translate(540,800) scale({sc:.3f})">'
            o += txt(0, 0, "Montag oder Job:", 110, WH, 400, "middle", 1, "Anton")
            o += txt(0, 150, "Was ist es bei dir?", 110, G, 400, "middle", 1, "Anton") + '</g>'
            o += show(t, 12.8, 540, 1150, "Schreib es in die Kommentare.", 48, WH, 600, "middle")
            hc = WH
    o += txt(540, 1520, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, G)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
