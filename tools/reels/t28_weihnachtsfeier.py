"""t28 Weihnachtsfeier: Wiedererkennung/Humor (B), Look V1 Kinetische Typo (Knallgelb/Pink). Beat: house, Schnitte auf den Kick."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
from PIL import ImageFont
import mix
NAME = "t28_weihnachtsfeier"; DUR = 15.0
B = 60 / 124  # house-Tempo aus beats.py
YEL = "#FFE600"; PINK = "#FF2E88"; BLK = "#111111"; WHT = "#FFFFFF"
ANTON = ImageFont.truetype("/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf", 100)
# (Schläge, Zeilen, Hintergrund, Schrift, Wackeln)
SEGS = [(3, ["WEIHNACHTS-", "FEIER."], YEL, BLK, 0),
        (2, ["GLEICHER", "SAAL."], PINK, WHT, 0),
        (2, ["GLEICHES", "BUFFET."], YEL, BLK, 0),
        (2, ["GLEICHE", "REDE:"], BLK, YEL, 0),
        (3, ["«HERAUS-", "FORDERNDES", "JAHR.»"], WHT, BLK, 1),
        (2, ["«STOLZ", "AUF EUCH.»"], PINK, WHT, 1),
        (3, ["«NÄCHSTES", "JAHR WIRD", "BESSER.»"], WHT, BLK, 1),
        (3, ["DU KANNST", "SIE MIT-", "SPRECHEN?"], YEL, BLK, 0),
        (4, ["DANN BIST", "DU SCHON", "LANGE DA."], PINK, WHT, 0)]
T0 = []; acc = 0
for s in SEGS: T0.append(acc * B); acc += s[0]
END = acc * B

def fit(lines, maxw=860, maxs=300, mins=150):
    w = max(ANTON.getlength(l) for l in lines) / 100
    return max(mins, min(maxs, int(maxw / w)))

def draw(t):
    if t >= END:
        o = f'<rect width="1080" height="1920" fill="{YEL}"/>'
        k = 1 + .1 * max(0, 1 - (t - END) / .2)
        o += f'<g transform="translate(540 800) scale({k:.3f}) translate(-540 -800)">'
        o += txt(540, 700, "Wie oft hast du", 92, BLK, 400, "middle", 1, "Anton")
        o += txt(540, 810, "die Rede schon", 92, BLK, 400, "middle", 1, "Anton")
        o += txt(540, 920, "gehört?", 92, BLK, 400, "middle", 1, "Anton") + '</g>'
        o += show(t, END + .4, 540, 1080, "Zahl in die Kommentare.", 50, BLK, 800, "middle", "Inter Display")
        o += f'<rect x="270" y="1160" width="540" height="84" rx="42" fill="{PINK}"/>' if t > END + .7 else ""
        o += show(t, END + .7, 540, 1216, "Kommentiere FAHRKARTE", 38, WHT, 800, "middle", "Inter", .2)
        return o + txt(540, 1520, "@gleis.wechsel", 36, BLK, 700, "middle")
    i = max(k for k in range(len(SEGS)) if T0[k] <= t)
    beats, lines, bg, fg, shake = SEGS[i]
    local = t - T0[i]
    ph = (local % B) / B  # Zoom-Punch auf jeden Kick
    k = 1 + .07 * math.exp(-ph * 6)
    if local < .07 and i: k += .06  # Schnitt-Punch
    sx = sy = 0
    if shake: sx = 10 * math.sin(t * 70) * math.exp(-ph * 4); sy = 7 * math.cos(t * 55) * math.exp(-ph * 4)
    fs = fit(lines); lh = fs * 1.02
    y0 = 860 - (len(lines) - 1) * lh / 2 + fs * .36
    o = f'<rect width="1080" height="1920" fill="{bg}"/>'
    if local < .05 and i: o += f'<rect width="1080" height="1920" fill="{WHT if bg != WHT else PINK}"/>'  # Farbblitz
    o += f'<g transform="translate({540 + sx:.1f} {860 + sy:.1f}) scale({k:.3f}) translate(-540 -860)">'
    for j, l in enumerate(lines):
        o += txt(540, y0 + j * lh, l, fs, fg, 400, "middle", 1, "Anton")
    o += '</g>'
    if i >= 4 and i <= 6: o += txt(540, 380, "DIE REDE, JEDES JAHR", 40, fg, 700, "middle", .7, "Inter")
    return o + txt(540, 1520, "@gleis.wechsel", 36, fg, 700, "middle", .8)

if __name__ == "__main__":
    render2(NAME, DUR, draw, YEL)
    sfx = [(T0[k], mix.whoosh(.25, .25), 1) for k in range(1, len(SEGS))]
    sfx += [(END - .5, mix.riser(.5, .2), 1), (END, mix.boom(.6, .5), 1)]
    mix.finish(NAME, DUR, "house", .3, sfx, sys.argv[1] if len(sys.argv) > 1 else ".")
