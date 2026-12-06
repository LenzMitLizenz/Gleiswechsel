"""t41 Boot: Schock-Hook (A), Look V7 Retro/Pixel (Pink-Himmel / Kobaltblau / Weiss / Orange).
Erster Frame: ein Pixel-Boot läuft voll Wasser, die Figur schöpft mit der Kaffeetasse und ruft «Läuft!».
Metapher: Kaffee, Wochenende, Ferien sind Schöpfbecher. Ein grösserer Becher hilft nicht, wechsle das Boot.
Beat: phonk aus tools/beats.py, Drop auf der Wende (4.6 s), davor eigene Pixel-Effekte.
Aufruf: python3 t41_boot.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import numpy as np
import mix
NAME = "t41_boot"; DUR = 15.0
SKY = "#FF5FA2"; SKY2 = "#FF8BC0"; SEA = "#1E3FD8"; SEA2 = "#3D63FF"; FOAM = "#BFD0FF"
K = "#14102A"; WH = "#FFFFFF"; OR = "#FF8A1F"; BR = "#8A4A1C"; BR2 = "#B8672A"; YE = "#FFE14D"
MONO = "Liberation Mono"; WENDE = 4.6; NEU = 11.8
S = 22  # Pixelgrösse
FIG = ["...KKKK...", "..KSSSSK..", "..KSKSKK..", "..KSSSSK..", "...KKKK...", ".WWWTTWWW.",
       "WWWWTTWWWW", "WWWWTTWWWW", "WWWWTTWWWW", ".WWWWWWWW."]
CUP = ["WWWW.", "WWWWW", "WWWW.", ".WW.."]
COL = {"K": K, "S": "#F2C29B", "W": WH, "T": OR}


def pix(rows, x, y, s, op=1):
    o = f'<g opacity="{op:.2f}">'
    for j, r in enumerate(rows):
        for i, c in enumerate(r):
            if c in COL: o += f'<rect x="{x + i * s:.0f}" y="{y + j * s:.0f}" width="{s}" height="{s}" fill="{COL[c]}"/>'
    return o + '</g>'


def ptxt(x, y, s, fs, c=WH, a="middle", fam=MONO, w=700, op=1):
    sh = max(4, fs // 12)
    return txt(x + sh, y + sh, s, fs, K, w, a, op, fam) + txt(x, y, s, fs, c, w, a, op, fam)


def sea(t):
    o = f'<rect x="0" y="1230" width="1080" height="690" fill="{SEA}"/>'
    off = int(t * 60) % 64
    for row, yy in enumerate((1230, 1280, 1340)):
        for x in range(-64, 1144, 64):
            xx = x + (off if row % 2 == 0 else -off)
            o += f'<rect x="{xx}" y="{yy}" width="32" height="{S}" fill="{SEA2 if row else FOAM}"/>'
    return o


def sky(t):
    o = f'<rect width="1080" height="1240" fill="{SKY}"/>'
    for i, (x, y) in enumerate(((120, 780), (760, 690), (420, 860))):  # Pixelwolken
        x = (x + t * 18 * (1 + i % 2)) % 1180 - 100
        o += f'<rect x="{x:.0f}" y="{y}" width="140" height="28" fill="{SKY2}"/><rect x="{x + 28:.0f}" y="{y - 28}" width="70" height="28" fill="{SKY2}"/>'
    o += f'<rect x="860" y="760" width="88" height="88" fill="{YE}" opacity=".9"/>'  # Pixelsonne
    return o


def boat(t, x0=150, sink=0., water=0., bail=True, op=1):
    bob = 6 * math.sin(t * 3.2)
    y0 = 1120 + sink + bob
    o = f'<g opacity="{op:.2f}">'
    # Rumpf in Stufen
    o += f'<rect x="{x0}" y="{y0}" width="{30 * S}" height="{S * 2}" fill="{BR2}"/>'
    o += f'<rect x="{x0 + S}" y="{y0 + S * 2}" width="{28 * S}" height="{S * 2}" fill="{BR}"/>'
    o += f'<rect x="{x0 + 3 * S}" y="{y0 + S * 4}" width="{24 * S}" height="{S * 2}" fill="{BR}"/>'
    # Wasser im Boot (steigt)
    if water > 0:
        h = int(water * 3.2 * S)
        o += f'<rect x="{x0 + S}" y="{y0 - h + S * 2}" width="{28 * S}" height="{h}" fill="{SEA2}" opacity=".85"/>'
    # Leck: Pixel-Fontäne
    if water > 0:
        k = int(t * 10) % 3
        for i in range(3):
            o += f'<rect x="{x0 + 23 * S + (i - 1) * S}" y="{y0 - S * (i + k % 2 + 1)}" width="{S}" height="{S}" fill="{FOAM}"/>'
    # Figur
    fx, fy = x0 + 5 * S, y0 - len(FIG) * S + S * 2
    o += pix(FIG, fx, fy, S)
    if bail:
        ph = (t * 2.2) % 1
        up = ph > .5
        cx = fx + 10 * S + (2 * S if up else 0); cy = fy + (2 * S if up else 7 * S)
        o += pix(CUP, cx, cy, S)
        if up:  # Spritzer fliegen aus dem Boot
            q = (ph - .5) * 2
            for i in range(4):
                o += f'<rect x="{cx + 60 + i * 26 + q * 90:.0f}" y="{cy - 30 - q * 120 + i * 18 + q * q * 160:.0f}" width="{S}" height="{S}" fill="{FOAM}"/>'
    return o + '</g>'


def newboat(t):
    if t < NEU: return ""
    p = ease((t - NEU) / .6)
    x0 = 1100 - 255 * p
    y0 = 1170 + 5 * math.sin(t * 3)
    o = f'<rect x="{x0}" y="{y0}" width="220" height="{S * 2}" fill="{OR}"/>'
    o += f'<rect x="{x0 + S}" y="{y0 + S * 2}" width="{220 - 2 * S}" height="{S * 2}" fill="{YE}"/>'
    o += f'<rect x="{x0 + 100}" y="{y0 - 150}" width="{S}" height="150" fill="{K}"/>'
    o += f'<polygon points="{x0 + 122},{y0 - 150} {x0 + 205},{y0 - 40} {x0 + 122},{y0 - 40}" fill="{WH}"/>'
    return o


def hud(t, n):
    o = f'<rect x="0" y="250" width="1080" height="70" fill="{K}" opacity=".85"/>'
    o += txt(60, 298, "JAHR 4", 40, YE, 700, "start", 1, MONO)
    o += txt(1020, 298, f"GESCHÖPFT {n:,}".replace(",", "'"), 40, WH, 700, "end", 1, MONO)
    return o


def draw(t):
    o = sky(t) + sea(t)
    sink = min(60, t * 9) if t < NEU else 60
    water = min(1, .35 + t * .12)
    o += boat(t, sink=sink, water=water)
    o += newboat(t)
    n = int(1240 + t * 2.2)
    o += hud(t, n)
    if t < WENDE:
        o += ptxt(540, 460, "DEIN BOOT", 118, WH, fam="Archivo Black", w=400)
        o += ptxt(540, 590, "SINKT.", 118, YE, fam="Archivo Black", w=400)
        if t >= 1.2:  # Sprechblase
            p = ease((t - 1.2) / .15)
            o += f'<g opacity="{p:.2f}"><rect x="150" y="780" width="300" height="96" fill="{WH}" stroke="{K}" stroke-width="8"/>'
            o += f'<rect x="250" y="872" width="28" height="28" fill="{WH}"/><rect x="250" y="900" width="14" height="14" fill="{WH}"/>'
            o += txt(300, 845, "Läuft!", 54, K, 700, "middle", 1, MONO) + '</g>'
    else:
        if t < WENDE + .15:
            o += f'<rect width="1080" height="1920" fill="{WH}" opacity="{1 - (t - WENDE) / .15:.2f}"/>'
        panel = f'<rect x="60" y="380" width="960" height="{330 if t < NEU else 420}" fill="{K}" opacity=".88"/>'
        o += panel
        if t < 9.4:
            o += show(t, WENDE, 540, 480, "Du schöpfst seit Jahren:", 56, WH, 700, "middle", MONO, .15)
            o += show(t, 6.0, 540, 580, "Kaffee.", 60, YE, 700, "middle", MONO, .12)
            o += show(t, 6.8, 540, 660, "Wochenende. Ferien.", 60, YE, 700, "middle", MONO, .12)
        elif t < NEU:
            o += show(t, 9.4, 540, 510, "Ein grösserer", 76, WH, 400, "middle", "Archivo Black", .12)
            o += show(t, 9.7, 540, 620, "Becher hilft nicht.", 76, YE, 400, "middle", "Archivo Black", .12)
        else:
            k = 1 + .15 * max(0, 1 - (t - NEU) / .2)
            o += f'<g transform="translate(540 520) scale({k:.3f}) translate(-540 -520)">'
            o += txt(540, 520, "WECHSLE DAS BOOT.", 74, YE, 400, "middle", 1, "Archivo Black") + '</g>'
            o += show(t, NEU + .5, 540, 610, "Wie lange schöpfst du schon?", 46, WH, 700, "middle", MONO, .15)
            o += show(t, NEU + .9, 540, 680, "> NEUES BOOT? [JA]", 44, OR, 700, "middle", MONO, .15)
    o += ptxt(540, 1520, "@gleis.wechsel", 38, WH, fam="Inter", w=700)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, SKY)
    sfx = []
    t = 0.0
    while t < DUR - 1:  # Schöpf-Blips im Takt der Tasse
        if t < NEU: sfx.append((t + .23, mix.blip(660 if int(t * 2.2) % 2 else 880, .07, .25), 1))
        t += 1 / 2.2
    sfx += [(.0, mix.noise(.6, .35, 5), 1), (1.2, mix.arp([523, 659, 784], .07, .2), 1),
            (WENDE - .7, mix.riser(.7, .3), 1), (WENDE, mix.boom(1.0, .8), 1),
            (6.0, mix.blip(1046, .08, .25), 1), (6.8, mix.blip(1046, .08, .25), 1),
            (9.4, mix.whoosh(.4, .35), 1), (NEU, mix.boom(.8, .6), 1), (NEU, mix.arp([523, 659, 784, 1046], .08, .25), 1),
            (NEU + .9, mix.blip(1320, .1, .3), 1)]
    mix.finish(NAME, DUR, "phonk", WENDE, sfx, out)
