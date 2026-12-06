"""t48 Von aussen / von innen: Gefühl vs. Realität (C), Look V3 Split-Screen (Mint oben / Knallrot-Orange unten / Schwarz).
Slideshow im Takt von beats.py house (124 BPM): Hook-Zitat «Du sitzt ja nur am PC.», danach drei Folien,
oben ruhig «von aussen», unten Chaos «von innen» (erscheint 2 Schläge später, Zoom-Punch auf dem Kick).
Trend-Bezug 6.12.: Outlier-Muster «Wenn jemand sagt, dein Job sei einfach» (Aussen vs. Innen), eigene Umsetzung,
keine fremden Clips. Countdown-Punkte in der Trennlinie. Zielperson zum Weiterschicken: wer meint, du sitzt nur rum.
Aufruf: python3 t48_vonaussen.py [zielordner]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t48_vonaussen"; DUR = 14.6
MI = "#BFF5DC"; MI2 = "#8EE6BE"; RO = "#FF4A1C"; RO2 = "#D93812"; K = "#111111"; WH = "#FFFFFF"; YE = "#FFE14D"
SKIN = "#FFD9B8"; BG = MI
B = 60 / 124; MID = 960
HOOK = 5 * B
SLIDES = [("1 Bildschirm.", "47 Tabs, 3 Chats,", "1 Feuer."),
          ("Trinkt Kaffee.", "Es ist der dritte.", "Es ist 10:12."),
          ("Feierabend 17:00.", "Kopf im Büro", "bis 22:00.")]
SL = 6 * B
END = HOOK + 3 * SL


def punch(t, st, amt=.16, d=.2):
    return 1 + amt * max(0, 1 - (t - st) / d) if t >= st else 1


def label(x, y, s, fg, bg):
    w = 70 + len(s) * 30
    return f'<rect x="{x - w / 2:.0f}" y="{y - 44}" width="{w}" height="62" rx="31" fill="{bg}"/>' + txt(x, y, s, 38, fg, 800, "middle", 1, "Montserrat", 3)


def calm(t):
    """ruhige Figur am Pult, oben"""
    y = 760 + 4 * math.sin(t * 2)
    o = f'<rect x="300" y="860" width="480" height="26" rx="8" fill="{K}"/>'
    o += f'<rect x="560" y="700" width="200" height="140" rx="12" fill="{WH}" stroke="{K}" stroke-width="7"/><rect x="645" y="840" width="30" height="22" fill="{K}"/>'
    o += f'<rect x="370" y="{y + 20:.0f}" width="140" height="90" rx="40" fill="{MI2}" stroke="{K}" stroke-width="7"/>'
    o += f'<circle cx="440" cy="{y - 30:.0f}" r="52" fill="{SKIN}" stroke="{K}" stroke-width="7"/>'
    o += f'<path d="M420,{y - 34:.0f} q8,6 16,0 M450,{y - 34:.0f} q8,6 16,0" stroke="{K}" stroke-width="5" fill="none"/>'
    o += f'<path d="M428,{y - 10:.0f} q14,8 28,0" stroke="{K}" stroke-width="5" fill="none"/>'
    return o


def chaos(t, st, i):
    """Chaos unten: aufpoppende Fenster, wackelnde Figur mit Spiralaugen"""
    if t < st: return ""
    r = random.Random(i * 11)
    o = ""
    n = min(9, int((t - st) / (B / 2)) + 3)
    for j in range(n):
        x = r.randint(40, 820); y = r.randint(1385, 1400); rot = r.randint(-14, 14)
        o += f'<g transform="rotate({rot} {x + 100} {y})"><rect x="{x}" y="{y - 40}" width="210" height="80" rx="12" fill="{WH}" stroke="{K}" stroke-width="6"/>'
        o += f'<circle cx="{x + 30}" cy="{y}" r="14" fill="{RO}"/><rect x="{x + 56}" y="{y - 10}" width="{r.randint(70, 130)}" height="18" rx="9" fill="#CFCFCF"/></g>'
    return o


def hook_scene(t):
    o = f'<rect width="1080" height="{MID}" fill="{MI}"/><rect y="{MID}" width="1080" height="{1920 - MID}" fill="{RO}"/>'
    o += calm(t)
    k = punch(t, 0, .12, .3)
    o += f'<g transform="translate(540 {MID}) scale({k:.3f}) translate(-540 {-MID})">'
    o += f'<rect x="60" y="{MID - 190}" width="960" height="380" rx="30" fill="{K}"/>'
    o += txt(540, MID - 45, "«Du sitzt ja", 112, WH, 400, "middle", 1, "Archivo Black")
    o += txt(540, MID + 115, "nur am PC.»", 112, YE, 400, "middle", 1, "Archivo Black")
    o += '</g>'
    o += chaos(t, 2 * B, 0)
    return o


def slide(t, i):
    st = HOOK + i * SL
    a, b1, b2 = SLIDES[i]
    o = f'<rect width="1080" height="{MID}" fill="{MI}"/>'
    o += calm(t)
    o += label(540, 330, "VON AUSSEN", MI, K)
    k = punch(t, st)
    o += f'<g transform="translate(540 520) scale({k:.3f}) translate(-540 -520)">' + txt(540, 560, a, 110, K, 400, "middle", 1, "Anton") + '</g>'
    # unten
    sb = st + 2 * B
    shake = ""
    if t >= sb:
        q = max(0, 1 - (t - sb) / .3) * 18 + 3
        shake = f'translate({q * math.sin(t * 70):.1f} {q * math.cos(t * 53):.1f})'
    o += f'<g transform="{shake}"><rect x="-30" y="{MID}" width="1140" height="{1920 - MID + 30}" fill="{RO}"/>'
    for j in range(6):
        o += f'<rect x="{-200 + j * 260 + (t * 300) % 260:.0f}" y="{MID}" width="110" height="{1920 - MID}" fill="{RO2}" transform="skewX(-20)"/>'
    o += label(540, MID + 110, "VON INNEN", RO, K)
    if t >= sb:
        k2 = punch(t, sb, .2)
        o += f'<g transform="translate(540 1200) scale({k2:.3f}) translate(-540 -1200)">'
        o += txt(540, 1200, b1, 100, WH, 400, "middle", 1, "Anton")
        o += txt(540, 1320, b2, 100, YE, 400, "middle", 1, "Anton") + '</g>'
    o += chaos(t, sb, i + 1) + '</g>'
    return o


def dots(t):
    """Countdown-Punkte auf der Trennlinie"""
    o = f'<rect x="0" y="{MID - 8}" width="1080" height="16" fill="{K}"/>'
    cur = int((t - HOOK) // SL) if t >= HOOK else -1
    for j in range(3):
        on = j <= cur
        o += f'<circle cx="{450 + j * 90}" cy="{MID}" r="26" fill="{YE if on else WH}" stroke="{K}" stroke-width="7"/>'
    return o


def draw(t):
    if t < HOOK:
        o = hook_scene(t)
    elif t < END:
        o = slide(t, int((t - HOOK) // SL)) + dots(t)
    else:
        p = ease((t - END) / .3)
        o = f'<rect width="1080" height="1920" fill="{K}"/>'
        o += f'<rect width="1080" height="{MID}" fill="{MI}" opacity="{p:.2f}"/><rect y="{MID}" width="1080" height="{1920 - MID}" fill="{RO}" opacity="{p:.2f}"/>'
        o += show(t, END + .05, 540, 520, "Schick das jemandem,", 82, K, 400, "middle", "Anton", .2)
        o += show(t, END + .05, 540, 640, "der denkt, du sitzt", 82, K, 400, "middle", "Anton", .2)
        o += show(t, END + .05, 540, 760, "nur rum.", 82, RO, 400, "middle", "Anton", .2)
        o += dots(END - .01)
        o += show(t, END + .5, 540, 1180, "Wie sieht dein Innen aus?", 58, WH, 800, "middle", "Montserrat", .2)
        o += show(t, END + .5, 540, 1300, "Neues Gleis ab 1.1.:", 58, K, 800, "middle", "Montserrat", .2)
        o += show(t, END + .5, 540, 1385, "Kommentiere FAHRKARTE.", 58, YE, 800, "middle", "Montserrat", .2)
    o += f'<rect x="370" y="1500" width="340" height="60" rx="30" fill="{K}"/>' + txt(540, 1543, "@gleis.wechsel", 38, WH, 700, "middle", 1, "Montserrat")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, MI, "")
    sfx = [(0, mix.whoosh(.35, .4), 1), (0, mix.blip(1200, .08, .25), 1), (2 * B, mix.buzz(.4, .3), 1)]
    for i in range(3):
        st = HOOK + i * SL
        sfx += [(st, mix.ping(1046, .25, .25), 1), (st + 2 * B, mix.noise(.25, .45, 12), 1),
                (st + 2 * B, mix.square(300, 80, .25, .25), 1)]
        for j in range(4):
            sfx.append((st + 2 * B + j * B / 2, mix.blip(1400 + 200 * j, .05, .18), 1))
    sfx += [(END, mix.arp([523, 659, 784, 1046], .08, .25), 1)]
    mix.finish(NAME, DUR, "house", .3, sfx, out)
