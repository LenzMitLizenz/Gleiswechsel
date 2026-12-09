"""t80 Die Tasse: Beinahe-Unfall-Hook (Serie nach t79 Ei), diesmal fällt sie wirklich.
Säule 1 Büroalltag. 16:58, Laptop fast zu. Tasse rutscht zur Kante, wackelt, "Hast du kurz Zeit?" ploppt auf, Tasse zerschellt.
"Jeden Tag um 16:58. Die kurze Frage ist nie kurz." CTA: Schick das jemandem.
Heller Büro-Look (Hellgrau/Blau, Korallen-Tasse) als Kontrast zum dunklen Ei.
Nur Soundeffekte, synthetisiert. Aufruf: python3 t80_tasse.py [zielordner] -> t80_tasse_sfx.mp4"""
import sys, os, math, subprocess
import numpy as np
from scipy.io import wavfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
import sfxlib as S

NAME = "t80_tasse"; DUR = 11.0
WALL = "#E7ECF1"; DESK = "#C3CDD7"; DESK2 = "#94A3B2"; INK = "#16202B"; MUG = "#E4572E"; MUG2 = "#B8401F"
BLUE = "#2F6FED"; WH = "#FFFFFF"
AN, ID = "Anton", "Inter Display"
TOP = 1200; EDGE = 880; MW, MH = 150, 170
DEFS = ''
rng = np.random.default_rng(80)
SHARDS = [(rng.uniform(-260, 260), rng.uniform(-900, -300), rng.uniform(-500, 500), rng.uniform(16, 42)) for _ in range(14)]


def lerp(a, b, p): return a + (b - a) * p
def clamp(p): return max(0., min(1., p))


def mug_state(t):
    """(x Mitte unten, y unten, Winkel, sichtbar)"""
    if t < 2.4 or t >= 10.4:
        tt = t if t < 2.4 else t - 10.4
        p = clamp(tt / 2.4) ** 1.5
        return lerp(380, EDGE - 10, p), TOP, 0
    if t < 3.5:   # wackelt an der Kante
        k = t - 2.4
        return EDGE - 10 + 4 * math.sin(k * 30), TOP, 14 * math.sin(k * 9) * (0.6 + .4 * k)
    if t < 3.95:  # fällt
        p = (t - 3.5) / .45
        return EDGE + 60 * p, TOP + 700 * p * p, 14 + 120 * p
    return None


def desk():
    o = f'<rect x="-400" y="{TOP}" width="{EDGE+400}" height="40" fill="{DESK}"/>'
    o += f'<rect x="-400" y="{TOP+40}" width="{EDGE+400}" height="1200" fill="{DESK2}"/>'
    # Laptop links, fast zugeklappt
    o += f'<rect x="-60" y="{TOP-16}" width="300" height="16" rx="4" fill="#5B6773"/>'
    o += f'<rect x="-50" y="{TOP-150}" width="16" height="140" rx="4" fill="#5B6773" transform="rotate(62 -42 {TOP-12})"/>'
    return o


def mug(x, y, a):
    o = f'<g transform="translate({x:.1f} {y:.1f}) rotate({a:.1f})">'
    o += f'<path d="M {MW/2-6} {-MH+40} q 70 0 70 55 q 0 55 -70 55" fill="none" stroke="{MUG2}" stroke-width="22"/>'
    o += f'<rect x="{-MW/2}" y="{-MH}" width="{MW}" height="{MH}" rx="18" fill="{MUG}"/>'
    o += f'<rect x="{-MW/2}" y="{-MH}" width="{MW}" height="18" rx="9" fill="{MUG2}"/>'
    o += f'<rect x="{-MW/2+18}" y="{-MH+34}" width="16" height="{MH-60}" rx="8" fill="#fff" opacity=".25"/>'
    o += '</g>'
    return o


def shards(t):
    if t < 3.95: return ""
    k = t - 3.95; o = ""
    for dx, vy, vx, sz in SHARDS:
        x = EDGE + 60 + dx * .2 + vx * k * .6; y = TOP + 700 + vy * k + 1600 * k * k
        if y > 2600: continue
        o += f'<rect x="{x:.0f}" y="{y:.0f}" width="{sz:.0f}" height="{sz*.7:.0f}" fill="{MUG}" transform="rotate({k*400+dx:.0f} {x:.0f} {y:.0f})"/>'
    return o


def cam(t):
    if t < 2.4 or t >= 10.4:
        tt = t if t < 2.4 else 0; p = ease(tt / 2.4)
        return lerp(1.45, 1.65, p), lerp(560, 760, p), 1130
    if t < 3.5: return lerp(1.65, 1.95, ease((t - 2.4) / 1.1)), 820, 1150
    return 1.95, 840, 1180


def shake(t):
    if 3.9 <= t < 4.4:
        k = (4.4 - t) / .5; return 26 * k * math.sin(t * 90), 18 * k * math.cos(t * 77)
    return 0, 0


def popup(t, st):
    if t < st: return ""
    p = ease((t - st) / .18); sc = .8 + .2 * p
    o = f'<g opacity="{p:.2f}" transform="translate(540 520) scale({sc:.3f}) translate(-540 -520)">'
    o += f'<rect x="150" y="420" width="780" height="200" rx="28" fill="{WH}" stroke="#D5DCE3" stroke-width="3"/>'
    o += f'<circle cx="250" cy="520" r="52" fill="{BLUE}"/>' + txt(250, 538, "C", 52, WH, 800, "middle", 1, ID)
    o += txt(330, 490, "Chef · jetzt", 34, "#6B7785", 700, "start", 1, ID)
    o += txt(330, 560, "Hast du kurz Zeit?", 58, INK, 800, "start", 1, ID) + '</g>'
    return o


def draw(t):
    if 8.0 <= t < 10.4:
        o = f'<rect width="1080" height="1920" fill="{MUG}"/>'
        sc = 1 + .1 * max(0, 1 - (t - 8.0) / .18)
        o += f'<g transform="translate(540 640) scale({sc:.3f}) translate(-540 -640)">'
        o += txt(540, 600, "Schick das", 140, WH, 400, "middle", ease((t - 8) / .2), AN)
        o += txt(540, 750, "jemandem,", 140, INK, 400, "middle", ease((t - 8) / .2), AN) + '</g>'
        o += show(t, 8.5, 540, 930, "der um 16:58", 72, WH, 800, "middle", ID, .2)
        o += show(t, 8.7, 540, 1020, "immer noch online ist.", 72, WH, 800, "middle", ID, .2)
        o += show(t, 9.3, 540, 1250, "Kommentiere FAHRKARTE.", 60, INK, 800, "middle", ID, .2)
        o += txt(540, 1780, "@gleis.wechsel", 40, WH, 700, "middle", 1, ID)
        return o
    s, cx, cy = cam(t); dx, dy = shake(t)
    o = f'<rect width="1080" height="1920" fill="{WALL}"/>'
    o += f'<g transform="translate({540+dx:.1f} {1150+dy:.1f}) scale({s:.4f}) translate({-cx} {-cy})">'
    o += desk()
    m = mug_state(t)
    if m: o += mug(*m)
    o += shards(t) + '</g>'
    if 3.95 <= t < 4.15:
        o += f'<rect width="1080" height="1920" fill="#fff" opacity="{1-(t-3.95)/.2:.2f}"/>'
    # Text
    if t < 3.4 or t >= 10.4:
        o += txt(540, 400, "16:58.", 190, INK, 400, "middle", 1 if t < 10.4 else ease((t - 10.4) / .3), AN)
        if 1.0 <= t < 3.4:
            o += show(t, 1.0, 540, 520, "Laptop zu. Fast geschafft.", 62, BLUE, 800, "middle", ID, .2)
    elif t < 5.6:
        o += popup(t, 3.4)
        if t >= 4.3:
            sc = 1 + .12 * max(0, 1 - (t - 4.3) / .18)
            o += f'<g transform="translate(540 300) scale({sc:.3f}) translate(-540 -300)">'
            o += txt(540, 300, "Jeden Tag.", 150, INK, 400, "middle", 1, AN) + '</g>'
    else:
        o += show(t, 5.6, 540, 400, "Die kurze Frage", 120, INK, 400, "middle", AN, .2)
        o += show(t, 6.2, 540, 540, "ist nie kurz.", 120, MUG, 400, "middle", AN, .2)
    o += txt(540, 1780, "@gleis.wechsel", 40, "#6B7785", 700, "middle", 1, ID)
    return o


def soundtrack():
    c = [(0.0, S.scrape(2.4, .5), 1), (0.0, mix.boom(.6, .4), 1), (0.2, mix.riser(2.2, .2), 1),
         (1.0, S.typekey(.4), 1),
         (2.4, S.wobble(1.1, .45), 1), (2.4, S.heartbeat(1.1, .5), 1),
         (3.4, S.notif(.55), 1), (3.5, S.fall(.45, .45), 1),
         (3.95, S.shatter(1.0), 1), (3.95, mix.boom(1.0, .7), 1),
         (4.3, S.thump(.6), 1), (5.6, mix.whoosh(.35, .3), 1), (6.2, mix.boom(.8, .5), 1),
         (7.95, mix.riser(.3, .15), 1), (8.0, S.stamp(.9), 1), (9.3, S.notif(.35), 1),
         (10.4, S.scrape(.6, .35), 1)]
    return S.render(c, DUR, silence=(3.86, 3.95))


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    if "--audio" not in sys.argv: render2(NAME, DUR, draw, WALL, DEFS)
    S.mux(NAME, soundtrack(), out)
