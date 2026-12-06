"""t26 Game Over: Schock-Hook (A), Look V7 Retro/Pixel. Beat: trap, Drop beim Einschlag."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import numpy as np
import mix
NAME = "t26_gameover"; DUR = 15.0
BG = "#9BBC0F"; L = "#8BAC0F"; M = "#306230"; D = "#0F380F"
MONO = "Liberation Mono"

WORKER = ["....DDDD....", "...DDDDDD...", "...DLLLLD...", "...DLDLDD...", "...DLLLLD...", "....DDDD....",
          "..MMMMMMMM..", ".MMMMMMMMMM.", ".MM.MMMM.MM.", ".MM.MMMM.MM.", "DDDDDDDDDDDD", "D..........D",
          "D..........D", "D..........D"]
DEAD = [r.replace("DLDLDD", "DMLMDD") for r in WORKER]
PC = ["MMMMMM", "MLLLLM", "MLLLLM", "MMMMMM", "..MM..", ".MMMM."]
METEOR = ["...DDDD...", ".DDMMMMDD.", ".DMMMMMMD.", "DMMLMMMMMD", "DMMMMMMLMD", "DMMMMMMMMD", "DMLMMMMMMD",
          ".DMMMMMMD.", ".DDMMMMDD.", "...DDDD..."]
HEART = [".DD.DD.", "DDDDDDD", "DDDDDDD", ".DDDDD.", "..DDD..", "...D..."]
COL = {"D": D, "M": M, "L": L}

def pix(rows, x, y, s, op=1):
    o = f'<g opacity="{op:.2f}">'
    for j, r in enumerate(rows):
        for i, c in enumerate(r):
            if c in COL: o += f'<rect x="{x + i * s:.0f}" y="{y + j * s:.0f}" width="{s}" height="{s}" fill="{COL[c]}"/>'
    return o + '</g>'

def meteor(cx, cy, s):
    o = ""
    for k in range(1, 6):  # Pixel-Schweif nach oben rechts
        q = s * (1.6 - k * .2)
        o += f'<rect x="{cx + k * s * 1.6 - q / 2:.0f}" y="{cy - k * s * 2.2 - q / 2:.0f}" width="{q:.0f}" height="{q:.0f}" fill="{L if k % 2 else M}"/>'
    o += pix(METEOR, cx - 5 * s, cy - 5 * s, s)
    o += txt(cx, cy + s * .7, "MONTAG", int(s * 2.1), BG, 700, "middle", 1, MONO)
    return o

def scene_desk(dead=False):
    o = f'<rect x="0" y="1340" width="1080" height="16" fill="{D}"/>'
    for i in range(0, 1080, 64): o += f'<rect x="{i}" y="1372" width="32" height="16" fill="{M}"/>'
    o += pix(DEAD if dead else WORKER, 432, 1088, 18) + pix(PC, 612, 1196, 14)
    return o

DEB = [(np.cos(a) * v, -abs(np.sin(a)) * v * 1.3) for a, v in zip(np.linspace(0, 2 * np.pi, 22), np.random.default_rng(4).uniform(300, 900, 22))]
def debris(t0, t, cx=540, cy=1150, s=22):
    if not (0 <= t - t0 < 1.2): return ""
    dt = t - t0; o = ""
    for k, (vx, vy) in enumerate(DEB):
        x = cx + vx * dt; y = cy + vy * dt + 900 * dt * dt
        if y < 1340: o += f'<rect x="{x:.0f}" y="{y:.0f}" width="{s}" height="{s}" fill="{D if k % 2 else M}"/>'
    return o

def win(t, a, b, x, y, s, fs, c, w=800, fam="Inter Display", anc="middle"):
    return show(t, a, x, y, s, fs, c, w, anc, fam, .2) if a <= t < b else ""

def hud(t, count=None):
    o = txt(80, 300, "LEVEL 7: GLEICHE STELLE", 46, D, 700, "start", 1, MONO)
    o += pix(HEART, 900, 262, 8) + txt(980, 302, "x1", 40, D, 700, "start", 1, MONO)
    if count is not None: o += txt(80, 360, f"VERSUCH {count:,}".replace(",", "'"), 40, M, 700, "start", 1, MONO)
    return o

def draw(t):
    o = ""
    if t < 1.4:  # Hook: Meteor im Anflug, Einschlag bei 1.2
        sh = 26 * math.sin(t * 80) * (1.4 - t) / .2 if t > 1.2 else 0
        o += f'<g transform="translate({sh:.1f},{-sh * .5:.1f})">' + hud(t)
        o += txt(540, 470, "ACHTUNG:", 96, D, 400, "middle", 1, "Archivo Black")
        o += txt(540, 580, "MONTAG IM ANFLUG!", 76, D, 400, "middle", 1, "Archivo Black")
        p = min(1, t / 1.2) ** 1.6
        o += scene_desk(t > 1.2)
        if t < 1.2: o += meteor(860 - 300 * p, 830 + 310 * p, 26)
        o += debris(1.2, t) + '</g>'
        if 1.2 <= t < 1.4: o += f'<rect width="1080" height="1920" fill="#F2F7D0" opacity="{1 - (t - 1.2) / .2:.2f}"/>'
    elif t < 3.2:  # GAME OVER
        o += f'<rect width="1080" height="1920" fill="{D}"/>'
        k = 1 + .12 * max(0, 1 - (t - 1.4) / .25)
        o += f'<g transform="translate(540 820) scale({k:.3f}) translate(-540 -820)">'
        o += txt(540, 780, "GAME", 230, BG, 400, "middle", 1, "Archivo Black")
        o += txt(540, 1010, "OVER", 230, BG, 400, "middle", 1, "Archivo Black") + '</g>'
        o += debris(1.2, t)
    elif t < 5.0:  # Continue?
        o += f'<rect width="1080" height="1920" fill="{D}"/>'
        o += txt(540, 720, "WEITERSPIELEN?", 84, BG, 700, "middle", 1, MONO)
        sel = t > 4.3
        on = not (sel and int((t - 4.3) * 12) % 2)
        if on: o += f'<polygon points="330,880 330,940 380,910" fill="{BG}"/>'
        o += txt(420, 935, "JA", 84, BG, 700, "start", 1, MONO)
        o += txt(420, 1065, "NEIN", 84, M, 700, "start", 1, MONO)
        o += txt(540, 1240, f"{max(0, 9 - int((t - 3.2) * 2))}", 120, L, 700, "middle", 1, MONO)
    elif t < 11.9:  # Gleiches Level, immer wieder
        tt = t - 5.0
        cnt = int(2 + 1841 * ease(min(1, tt / 2.6)))
        o += hud(t, cnt)
        cyc = (tt % 1.45) / 1.45; hit = cyc > .8
        if not hit:
            q = (cyc / .8) ** 1.6
            o += meteor(900 - 340 * q, 860 + 270 * q, 16)
        o += scene_desk(hit)
        if hit: o += debris(t - (cyc - .8) * 1.45, t, 540, 1150, 14)
        o += win(t, 5.2, 7.8, 540, 560, "Gleiches Level.", 70, D)
        o += win(t, 6.0, 7.8, 540, 650, "Jeden Montag.", 70, D)
        o += win(t, 7.8, 9.9, 540, 560, "Du bist nicht schlecht", 66, D)
        o += win(t, 7.9, 9.9, 540, 645, "in diesem Spiel.", 66, D)
        if t >= 9.9:
            o += f'<rect x="90" y="490" width="900" height="200" rx="0" fill="{D}"/>'
            o += win(t, 9.9, 12, 540, 570, "Du bist nur", 66, BG)
            o += win(t, 10.0, 12, 540, 655, "im falschen Level.", 66, BG)
    else:  # Neues Spiel
        o += f'<rect width="1080" height="1920" fill="{D}"/>'
        k = 1 + .1 * max(0, 1 - (t - 11.9) / .25)
        o += f'<g transform="translate(540 700) scale({k:.3f}) translate(-540 -700)">'
        o += txt(540, 640, "NEUES", 170, BG, 400, "middle", 1, "Archivo Black")
        o += txt(540, 820, "SPIEL?", 170, BG, 400, "middle", 1, "Archivo Black") + '</g>'
        if int(t * 3) % 2 == 0: o += f'<polygon points="390,950 390,1010 440,980" fill="{BG}"/>'
        o += txt(480, 1005, "JA", 84, BG, 700, "start", 1, MONO)
        o += show(t, 12.3, 540, 1170, "Kommentiere FAHRKARTE", 52, L, 800, "middle", "Inter Display")
        o += show(t, 12.5, 540, 1245, "Neues Level ab 1. Januar", 42, BG, 600, "middle", "Inter")
    o += txt(540, 1520, "@gleis.wechsel", 36, M if t < 1.4 or 5.0 <= t < 11.9 else L, 600, "middle")
    return o

if __name__ == "__main__":
    render2(NAME, DUR, draw, BG)
    sfx = [(0.0, mix.square(1400, 300, 1.2, .18), 1), (1.2, mix.boom(1.3), 1),
           (1.45, mix.arp([523, 494, 440, 392, 349, 330, 262], .13, .2), 1),
           (3.4, mix.blip(660), 1), (4.3, mix.arp([660, 990], .07, .25), 1),
           (11.9, mix.arp([392, 523, 659, 784, 1047], .08, .2), 1)]
    for k in range(5):  # kleine Einschläge im Loop
        at = 5.0 + k * 1.45 + .8 * 1.45
        if at < 11.9: sfx.append((at, mix.boom(.5, .35), 1))
    mix.finish(NAME, DUR, "trap", 1.2, sfx, sys.argv[1] if len(sys.argv) > 1 else ".")
