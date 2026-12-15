"""t81 Der Turm: Beinahe-Unfall-Hook (Serie nach t79 Ei, t80 Tasse). Säule 2 Realitätscheck.
Ein Klotzturm wackelt schon in Sekunde 0. Klötze werden gezogen: Pause, Feierabend, Wochenende, Ferien gestrichen.
Er schwankt und stürzt ein. "Nicht du wackelst. Die Firma zieht zu viel raus." (Schlusstext neu 15.12.2026) Frage an die Community, FAHRKARTE.
Look: Nachtblau mit hellen Holzklötzen. Keine Diagnose, kein Burnout-Begriff.
Nur Soundeffekte, synthetisiert. Aufruf: python3 t81_turm.py [zielordner] -> t81_turm_sfx.mp4"""
import sys, os, math
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
import sfxlib as S

NAME = "t81_turm"; DUR = 12.0
BG = "#0F1B2D"; TABLE = "#22324A"; TABLE2 = "#18263A"; WOOD = "#E9C48F"; WOODS = "#B98B55"; WH = "#FFFFFF"; ACC = "#F2A541"
AN, ID = "Anton", "Inter Display"
TOP = 1330; LH = 68; TW = 400; SQ = 118; GAP = 23; NL = 11
rng = np.random.default_rng(81)

# Klötze: (id, layer, x Mitte, Breite)
BLOCKS = []
for L in range(NL):
    y = TOP - LH * (L + .5)
    if L % 2 == 0: BLOCKS.append(((L, 0), L, 540, TW))
    else:
        for k, dx in enumerate((-(SQ + GAP), 0, SQ + GAP)): BLOCKS.append(((L, k), L, 540 + dx, SQ))
PULLS = [((3, 2), .15, "Pause"), ((5, 0), 1.45, "Feierabend"), ((7, 2), 2.75, "Wochenende"), ((9, 0), 4.05, "Ferien")]
PULL_AT = {bid: (st, lab) for bid, st, lab in PULLS}
COLLAPSE = 6.2
PHYS = {b[0]: (rng.uniform(-420, 420) + (b[2] - 540) * 2.0, rng.uniform(-450, -50), rng.uniform(-260, 260)) for b in BLOCKS}


def lerp(a, b, p): return a + (b - a) * p


def sway(t):
    if t >= 11.4: return 1.2 * math.sin((t - 11.4) * 9)
    amp = .8 + 1.1 * sum(1 for _, st, _ in PULLS if t >= st)
    if t >= 5.35: amp = lerp(amp, 9, min(1, (t - 5.35) / .85))
    return amp * math.sin(t * (7 + t * .6))


def block_svg(x, y, w, a=0):
    return (f'<g transform="translate({x:.1f} {y:.1f}) rotate({a:.1f})">'
            f'<rect x="{-w/2:.1f}" y="{-LH/2+2}" width="{w}" height="{LH-4}" rx="5" fill="{WOOD}" stroke="{WOODS}" stroke-width="3"/>'
            f'<line x1="{-w/2+10:.1f}" y1="-4" x2="{w/2-14:.1f}" y2="-6" stroke="{WOODS}" stroke-width="2" opacity=".45"/></g>')


def tower(t):
    o = ""
    if t < COLLAPSE or t >= 11.4:
        ang = sway(t)
        o += f'<g transform="rotate({ang:.2f} 540 {TOP})">'
        for bid, L, x, w in BLOCKS:
            y = TOP - LH * (L + .5)
            if t < 11.4 and bid in PULL_AT:
                st, _ = PULL_AT[bid]
                if t >= st:
                    p = (t - st) / .5
                    if p >= 1: continue
                    dirx = 1 if x > 540 else -1
                    o += block_svg(x + dirx * 900 * p * p, y - 40 * p, w, dirx * 30 * p); continue
            o += block_svg(x, y, w)
        return o + '</g>'
    k = t - COLLAPSE
    for bid, L, x, w in BLOCKS:
        if bid in PULL_AT: continue
        vx, vy, vr = PHYS[bid]
        y0 = TOP - LH * (L + .5); floor = TOP - LH / 2 + rng.uniform(0, 0) - 0
        # Landezeit: y0 + vy*k + 1800k^2 = floor
        a, b, c = 1800, vy, y0 - floor
        kl = (-b + math.sqrt(max(0, b * b - 4 * a * c))) / (2 * a)
        kk = min(k, kl)
        y = y0 + vy * kk + 1800 * kk * kk
        xx = x + vx * kk + vx * .25 * max(0, min(k - kl, .3))
        r = vr * kk + (90 if abs(vr) > 150 and k > kl else 0) * (1 if vr > 0 else -1) * 0
        o += block_svg(xx, y, w, r)
    return o


def shake(t):
    if COLLAPSE <= t < COLLAPSE + .6:
        k = (COLLAPSE + .6 - t) / .6; return 30 * k * math.sin(t * 95), 22 * k * math.cos(t * 81)
    return 0, 0


def draw(t):
    if 9.6 <= t < 11.4:
        o = f'<rect width="1080" height="1920" fill="{ACC}"/>'
        p = ease((t - 9.6) / .2)
        o += txt(540, 620, "Welchen Block", 130, BG, 400, "middle", p, AN)
        o += txt(540, 760, "hat man dir zuletzt", 112, BG, 400, "middle", p, AN)
        o += txt(540, 900, "gestrichen?", 130, WH, 400, "middle", p, AN)
        o += show(t, 10.2, 540, 1120, "Ein Wort in die Kommentare.", 60, BG, 800, "middle", ID, .2)
        o += show(t, 10.6, 540, 1210, "Oder FAHRKARTE.", 60, BG, 800, "middle", ID, .2)
        o += txt(540, 1780, "@gleis.wechsel", 40, BG, 700, "middle", 1, ID)
        return o
    dx, dy = shake(t)
    o = f'<rect width="1080" height="1920" fill="{BG}"/>'
    o += f'<g transform="translate({dx:.1f} {dy:.1f})">'
    o += f'<rect x="-100" y="{TOP}" width="1280" height="34" fill="{TABLE}"/><rect x="-100" y="{TOP+34}" width="1280" height="700" fill="{TABLE2}"/>'
    o += tower(t) + '</g>'
    if COLLAPSE <= t < COLLAPSE + .12: o += f'<rect width="1080" height="1920" fill="#fff" opacity=".35"/>'
    # Text
    if t < .15 or t >= 11.4:
        o += txt(540, 330, "Ein Block geht noch.", 104, WH, 400, "middle", 1 if t < 11.4 else ease((t - 11.4) / .3), AN)
    elif t < 5.35:
        cur = [p for p in PULLS if t >= p[1]][-1]
        sc = 1 + .12 * max(0, 1 - (t - cur[1]) / .18)
        o += f'<g transform="translate(540 300) scale({sc:.3f}) translate(-540 -300)">'
        o += txt(540, 300, cur[2], 130, ACC, 400, "middle", 1, AN) + '</g>'
        o += txt(540, 400, "gestrichen.", 84, WH, 400, "middle", 1, AN)
    elif t < COLLAPSE:
        o += txt(540, 330, "Und dann?", 130, WH, 400, "middle", 1, AN)
    elif t >= 7.4:
        o += show(t, 7.4, 540, 300, "Nicht du", 120, WH, 400, "middle", AN, .2)
        o += show(t, 7.6, 540, 430, "wackelst.", 120, WH, 400, "middle", AN, .2)
        o += show(t, 8.4, 540, 600, "Die Firma zieht zu viel raus.", 84, ACC, 400, "middle", AN, .2)
    o += txt(540, 1780, "@gleis.wechsel", 40, "#7C8CA6", 700, "middle", 1, ID)
    return o


def soundtrack():
    c = [(0.0, S.creak(1.2, .4), 1), (0.0, mix.boom(.6, .4), 1)]
    for _, st, _ in PULLS:
        c += [(st, S.pull(.6), 1), (st + .3, mix.whoosh(.3, .25), 1), (st + .05, S.thump(.35), 1),
              (st + .4, S.wobble(.8, .25 + .05 * PULLS.index(next(p for p in PULLS if p[1] == st))), 1)]
    c += [(1.4, S.creak(1.0, .35), 1), (3.9, S.creak(1.4, .45), 1),
          (5.35, S.creak(.85, .6), 1), (5.35, S.heartbeat(.85, .6), 1), (5.35, mix.riser(.85, .25), 1),
          (COLLAPSE, S.clatter(1.6, 1.0), 1), (COLLAPSE, mix.boom(1.2, .8), 1),
          (7.4, mix.whoosh(.35, .3), 1), (8.4, mix.boom(.8, .5), 1),
          (9.55, mix.riser(.3, .15), 1), (9.6, S.stamp(.9), 1), (10.6, S.notif(.35), 1),
          (11.4, S.creak(.6, .3), 1)]
    return S.render(c, DUR, silence=(COLLAPSE - .12, COLLAPSE))


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    if "--audio" not in sys.argv: render2(NAME, DUR, draw, BG)
    S.mux(NAME, soundtrack(), out)
