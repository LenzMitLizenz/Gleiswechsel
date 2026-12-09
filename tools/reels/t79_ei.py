"""t79 Das Ei: Ei-Mechanik aus der Referenz vom 9.12. (Beinahe-Unfall als Hook in Sekunde 0 bis 1).
Säule 3 Nächster Schritt. Ein Ei rollt über den Tisch, kippt über die Kante, eine Hand fängt es.
Brücke: "So fühlt sich dein Job an. Jeden Sonntag. Kurz vor der Kante." Dann "Du musst nicht springen.
Nur auffangen, bevor es fällt." CTA FAHRKARTE. Ende springt zurück an den Anfang (Loop).
Ohne Stimme, nur Soundeffekte (synthetisiert): Rollen, Riser, Ticken, Stille vor dem Fang, Aufprall, Ausatmen,
Tipp-Klicks, Bass-Hit, Whooshes, Stempel, Bahnhofs-Gong.
Aufruf: python3 t79_ei.py [zielordner]  -> t79_ei_sfx.mp4"""
import sys, os, math
import numpy as np
from scipy.signal import butter, lfilter
from scipy.io import wavfile
import subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix

NAME = "t79_ei"; DUR = 12.0; SR = 44100
BG = "#15100C"; WOOD = "#6E4A2C"; WOOD2 = "#55371F"; WOOD3 = "#3E2716"; CREAM = "#F4EBDD"
ACC = "#F2A541"; RED = "#E4572E"; SKIN = "#E3B08A"; SKIN2 = "#C98F68"; WH = "#FFFFFF"
AN, ID = "Anton", "Inter Display"
TOP = 1180; EDGE = 860; RX, RY = 66, 86
DEFS = ('<radialGradient id="egg" cx="0.38" cy="0.32" r="0.75">'
        '<stop offset="0" stop-color="#FFFFFF"/><stop offset="0.6" stop-color="#F3EEE6"/>'
        '<stop offset="1" stop-color="#CFC6B8"/></radialGradient>'
        '<radialGradient id="lamp" cx="0.5" cy="0.45" r="0.6">'
        '<stop offset="0" stop-color="#3A2A1C"/><stop offset="1" stop-color="#15100C"/></radialGradient>')


def lerp(a, b, p): return a + (b - a) * p
def clamp(p): return max(0., min(1., p))


def egg_y(ang):
    a = math.radians(ang)
    return TOP - math.sqrt((RY * math.cos(a)) ** 2 + (RX * math.sin(a)) ** 2)


def egg_state(t):
    """(x, y, Winkel) des Eis"""
    if t < 2.6 or t >= 11.4:
        tt = t if t < 2.6 else t - 11.4
        p = clamp(tt / 2.6) ** 1.6
        x = lerp(240, EDGE, p); ang = (x - 240) / RX * 57.3 * .55
        return x, egg_y(ang), ang
    if t < 3.0:
        p = (t - 2.6) / .4
        ang0 = (EDGE - 240) / RX * 57.3 * .55
        return EDGE + 50 * p, egg_y(ang0) + 230 * p * p, ang0 + 70 * p
    if t < 6.6:
        k = min(1, (t - 3.0) / .15)
        return 910, 1316 - 10 * math.sin(k * math.pi), 108 + 6 * math.sin((t - 3) * 2)
    if t < 8.0:
        p = ease((t - 6.6) / 1.4)
        x = lerp(910, 540, p); y = lerp(1316, egg_y(0), p) - 160 * math.sin(math.pi * p)
        return x, y, lerp(108, 0, p)
    return 540, egg_y(0), 0


def hand_state(t):
    """(x, y, sichtbar) Handmitte"""
    if t < 2.75 or t >= 9.0: return None
    if t < 3.0: return lerp(1250, 910, ease((t - 2.75) / .23)), 1316 + 96
    if t < 6.6: return 910, 1316 + 96
    if t < 8.0:
        x, y, _ = egg_state(t); return x, y + 96 + 0 * t
    p = ease((t - 8.0) / .9)
    return lerp(540, 1300, p), lerp(egg_y(0) + 96, 1500, p)


def cam(t):
    """(Skalierung, cx, cy)"""
    if t < 2.6 or t >= 11.4:
        tt = t if t < 2.6 else 0
        p = ease(tt / 2.6)
        return lerp(1.5, 1.6, p), lerp(520, 700, p), 1120
    if t < 3.0:
        p = ease((t - 2.6) / .4)
        return 1.6, lerp(700, 820, p), lerp(1120, 1260, p)
    if t < 6.6: return lerp(1.6, 1.9, ease((t - 3.0) / 3.4)), lerp(820, 880, ease((t - 3.0) / .5)), 1270
    if t < 8.4:
        p = ease((t - 6.6) / 1.6)
        return lerp(1.9, 1.45, p), lerp(880, 560, p), lerp(1270, 1120, p)
    return 1.45, 560, 1120


def table():
    o = f'<rect x="-400" y="{TOP}" width="{EDGE+400}" height="60" fill="{WOOD}"/>'
    o += f'<rect x="-400" y="{TOP+60}" width="{EDGE+400}" height="900" fill="{WOOD3}"/>'
    o += f'<rect x="-400" y="{TOP+56}" width="{EDGE+400}" height="8" fill="{WOOD2}"/>'
    for k, (y, x0, x1) in enumerate([(TOP + 14, -300, 700), (TOP + 30, 100, 820), (TOP + 46, -200, 420)]):
        o += f'<line x1="{x0}" y1="{y}" x2="{x1}" y2="{y}" stroke="{WOOD2}" stroke-width="3" opacity=".55"/>'
    return o


def egg(x, y, ang, shadow=True):
    o = ""
    if shadow and y < TOP:
        d = TOP - y - RY
        o += f'<ellipse cx="{x:.1f}" cy="{TOP+2}" rx="{max(20,60-d*.2):.1f}" ry="9" fill="#000" opacity=".35"/>'
    o += (f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f})">'
          f'<ellipse cx="0" cy="0" rx="{RX}" ry="{RY}" fill="url(#egg)"/>'
          f'<ellipse cx="-18" cy="-30" rx="14" ry="22" fill="#fff" opacity=".7"/></g>')
    return o


def hand(x, y):
    """offene Hand von rechts, Handfläche nach oben, Ei liegt darin"""
    o = f'<g transform="translate({x:.1f} {y:.1f})">'
    o += f'<rect x="20" y="-10" width="1400" height="120" rx="50" fill="{SKIN2}"/>'          # Unterarm
    o += f'<path d="M -120 -20 Q -130 60 -40 70 L 90 70 Q 140 60 140 -10 L 140 -40 L -110 -40 Z" fill="{SKIN}"/>'  # Handfläche
    o += f'<rect x="-150" y="-110" width="46" height="120" rx="23" fill="{SKIN}" transform="rotate(-18 -127 -50)"/>'  # Daumen
    for k in range(4):                                                                         # Finger
        o += f'<rect x="{90+k*6}" y="{-120+k*10}" width="44" height="{130-k*8}" rx="22" fill="{SKIN}" transform="rotate({12+k*4} {112+k*6} -40)"/>'
    o += f'<path d="M -90 -36 Q 0 -10 110 -36" fill="none" stroke="{SKIN2}" stroke-width="5" opacity=".6"/>'
    return o + '</g>'


def scene_at(t):
    s, cx, cy = cam(t)
    o = f'<rect width="1080" height="1920" fill="url(#lamp)"/>'
    o += f'<g transform="translate(540 1150) scale({s:.4f}) translate({-cx} {-cy})">'
    o += table()
    x, y, a = egg_state(t)
    h = hand_state(t)
    if h and y > TOP - 40 and 2.9 < t < 8.0:      # Ei liegt in der Hand: Ei zuerst, Finger davor
        o += egg(x, y, a, False) + hand(*h)
    else:
        o += egg(x, y, a)
        if h: o += hand(*h)
    o += '</g>'
    return o


def word_by_word(t, st, x, y, words, fs, c, fam, gap=.13):
    o = ""; shown = [w for k, w in enumerate(words) if t >= st + k * gap]
    if shown: o += txt(x, y, " ".join(shown), fs, c, 400, "middle", 1, fam)
    return o


def punch(t, st, a=.12, d=.18): return 1 + a * max(0, 1 - (t - st) / d) if t >= st else 1


def draw(t):
    if 10.0 <= t < 11.4:
        o = f'<rect width="1080" height="1920" fill="{BG}"/>'
        sc = punch(t, 10.15, .18, .25); p = ease((t - 10.0) / .2)
        o += f'<g opacity="{p:.2f}" transform="translate(540 900) scale({sc:.3f}) rotate(-7) translate(-540 -900)">'
        o += f'<rect x="230" y="760" width="620" height="280" rx="22" fill="{CREAM}"/>'
        o += f'<rect x="250" y="780" width="580" height="240" rx="14" fill="none" stroke="{RED}" stroke-width="5" stroke-dasharray="16 10"/>'
        o += f'<circle cx="230" cy="900" r="34" fill="{BG}"/><circle cx="850" cy="900" r="34" fill="{BG}"/>'
        o += txt(540, 925, "FAHRKARTE", 120, RED, 400, "middle", 1, AN)
        o += txt(540, 990, "Warteliste · Start 1.1.2027", 34, "#5A4632", 700, "middle", 1, ID) + '</g>'
        o += txt(540, 560, "Kommentiere", 110, WH, 400, "middle", ease((t - 10.0) / .25), AN)
        o += show(t, 10.5, 540, 1260, "Wir schicken dir den Link.", 56, ACC, 700, "middle", ID, .2)
        o += txt(540, 1780, "@gleis.wechsel", 40, "#B9A68E", 700, "middle", 1, ID)
        return o
    o = scene_at(t)
    # Textebene oben
    if t < 3.2 or t >= 11.4:
        o += txt(540, 420, "Sonntag, 21:47.", 150, WH, 400, "middle", 1 if t < 11.4 else ease((t - 11.4) / .3), AN)
        if 1.3 <= t < 3.2:
            o += show(t, 1.3, 540, 540, "Morgen wieder Büro.", 64, ACC, 700, "middle", ID, .2)
    elif t < 5.0:
        o += word_by_word(t, 3.35, 540, 400, ["So", "fühlt", "sich"], 130, WH, AN)
        o += word_by_word(t, 3.35 + 3 * .13, 540, 540, ["dein", "Job", "an."], 130, WH, AN)
    elif t < 6.6:
        sc = punch(t, 5.0)
        o += f'<g transform="translate(540 420) scale({sc:.3f}) translate(-540 -420)">'
        o += txt(540, 420, "Jeden Sonntag.", 130, WH, 400, "middle", 1, AN) + '</g>'
        o += show(t, 5.45, 540, 550, "Kurz vor der Kante.", 72, RED, 800, "middle", ID, .2)
    elif t < 8.3:
        o += show(t, 6.7, 540, 400, "Du musst nicht", 120, WH, 400, "middle", AN, .2)
        o += show(t, 6.95, 540, 530, "springen.", 120, ACC, 400, "middle", AN, .2)
    else:
        o += show(t, 8.3, 540, 400, "Nur auffangen,", 120, WH, 400, "middle", AN, .2)
        o += show(t, 8.55, 540, 530, "bevor es fällt.", 120, ACC, 400, "middle", AN, .2)
    o += txt(540, 1780, "@gleis.wechsel", 40, "#B9A68E", 700, "middle", 1, ID)
    return o


# --- Sound ------------------------------------------------------------------------
rng = np.random.default_rng(79)
def _t(d): return np.arange(int(SR * d)) / SR
def _bp(s, lo, hi):
    b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, s)
def _lp(s, f):
    b, a = butter(2, f / (SR / 2), 'low'); return lfilter(b, a, s)


def roll(d, vol=.5):
    """Ei rollt über Holz: dumpfes Rumpeln mit Schalen-Klappern, wird schneller und lauter"""
    t = _t(d); base = _bp(rng.normal(0, 1, len(t)), 90, 900) * 2.2
    rate = 4 + 14 * (t / d) ** 1.6
    clack = (np.sin(2 * np.pi * np.cumsum(rate) / SR) > .93).astype(float)
    clack = _bp(clack * rng.normal(0, 1, len(t)), 1200, 5000) * 3
    env = (.25 + .75 * (t / d) ** 1.3) * np.minimum(1, (d - t) / .03)
    return np.tanh((base + clack) * env) * vol


def tock(vol=.6):
    """Holz-Tock: Ei wird abgesetzt"""
    t = _t(.18); s = np.sin(2 * np.pi * 520 * t) * np.exp(-t * 45) + _bp(rng.normal(0, 1, len(t)), 800, 3000) * np.exp(-t * 90) * .6
    return s * vol


def thump(vol=.9):
    """weicher Fang in der Hand: tiefer Puff + Hautklatsch"""
    t = _t(.4); fr = 70 + 90 * np.exp(-t * 30)
    body = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 14)
    slap = _bp(rng.normal(0, 1, len(t)), 600, 4000) * np.exp(-t * 60) * .7
    return (body + slap) * vol


def exhale(d=.9, vol=.3):
    t = _t(d); s = _bp(rng.normal(0, 1, len(t)), 400, 2500)
    return s * np.sin(np.pi * t / d) ** 1.5 * np.exp(-t * 1.2) * vol


def fall(d=.4, vol=.45):
    t = _t(d); s = _bp(rng.normal(0, 1, len(t)), 500, 5000)
    return s * (t / d) ** 2 * vol


def typekey(vol=.45):
    t = _t(.05); return _bp(rng.normal(0, 1, len(t)), 1500, 7000) * np.exp(-t * 140) * vol + np.pad(mix.ping(2400, .04, .1), (0, len(t)))[:len(t)]


def clock(d, per=1.0, vol=.35, f=1700):
    s = np.zeros(int(SR * d)); step = int(SR * per)
    for k, i in enumerate(range(0, len(s) - 3000, step)):
        t = _t(.05); x = (np.sin(2 * np.pi * (f if k % 2 == 0 else f * .8) * t) * np.exp(-t * 110)
                          + _bp(rng.normal(0, 1, len(t)), 2000, 6000) * np.exp(-t * 200) * .5) * vol
        s[i:i + len(x)] += x
    return s


def gong(vol=.35):
    """Bahnhofs-Gong, drei Töne aufsteigend"""
    out = np.zeros(int(SR * 1.6))
    for k, f in enumerate([523.25, 659.25, 783.99]):
        t = _t(1.2); x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) + .15 * np.sin(2 * np.pi * 3.01 * f * t)) * np.exp(-t * 3.2) * vol
        i = int(k * .18 * SR); out[i:i + len(x)] += x
    return out


def stamp(vol=.9):
    t = _t(.35); fr = 50 + 120 * np.exp(-t * 35)
    k = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 12)
    c = _bp(rng.normal(0, 1, len(t)), 1000, 6000) * np.exp(-t * 80) * .8
    return (k + c) * vol


def soundtrack():
    c = [(0.0, roll(2.6, .55), 1), (0.0, clock(2.6, .5, .25), 1), (0.25, mix.riser(2.35, .22), 1),
         (0.0, mix.boom(.7, .45), 1),
         (2.6, fall(.38, .5), 1),
         # 2.98 bis 3.15 Stille, dann der Fang
         (3.15, thump(1.0), 1), (3.35, exhale(.9, .3), 1)]
    words = 6
    for k in range(words): c.append((3.35 + k * .13, typekey(.5), 1))
    c += [(3.9, clock(1.1, 1.0, .3, 1200), 1), (5.0, mix.boom(1.0, .75), 1), (5.45, mix.whoosh(.3, .3), 1),
          (5.6, clock(1.0, 1.0, .3, 1200), 1),
          (6.6, mix.whoosh(.5, .35), 1), (7.95, tock(.7), 1), (8.3, mix.whoosh(.35, .3), 1),
          (8.6, exhale(.7, .18), 1), (9.6, mix.riser(.4, .18), 1),
          (10.0, mix.whoosh(.3, .35), 1), (10.15, stamp(1.0), 1), (10.35, gong(.4), 1),
          (10.5, typekey(.4), 1),
          (11.4, roll(.6, .35), 1), (11.4, clock(.6, .5, .2), 1)]
    a = np.zeros(int(SR * DUR) + SR)
    for at, s, g in c:
        i = int(at * SR); j = min(len(a), i + len(s))
        if j > i: a[i:j] += s[:j - i] * g
    a[int(2.98 * SR):int(3.15 * SR)] = 0          # harte Stille vor dem Fang
    a = a[:int(SR * DUR)]
    a = np.tanh(a * 1.3); a = a / (np.abs(a).max() + 1e-9) * .89
    return a


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    if "--audio" not in sys.argv:
        render2(NAME, DUR, draw, BG, DEFS)
    a = soundtrack()
    wavfile.write(f"{NAME}_fx.wav", SR, (a * 32767).astype(np.int16))
    os.makedirs(out, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{NAME}_stumm.mp4", "-i", f"{NAME}_fx.wav",
                    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", f"{out}/{NAME}_sfx.mp4"], check=True)
    os.remove(f"{NAME}_fx.wav")
    print("ok", f"{out}/{NAME}_sfx.mp4")
