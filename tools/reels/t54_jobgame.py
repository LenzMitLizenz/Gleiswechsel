"""t54 Mein Job als Game: Meme-Format (C), Look V7 Retro/Pixel (Königsblau / Knallgelb / Pink / Weiss).
Meme-Prinzip «X als Videospiel», eigene Umsetzung: Titelbildschirm «MEIN JOB ALS GAME», dann Level 1 (neu im Job, XP +100),
Level 4 (Routine, XP +10), Level 7 (gleiche Stelle, XP +0, die Figur läuft auf der Stelle).
Auflösung: «NEUES SPIEL LADEN?» mit Cursor auf JA, Speicherstand bleibt (alles, was du kannst, nimmst du mit).
Schluss mit Kommentar-Frage «In welchem Level steckst du?». Alle Zahlen sind Spielwerte, keine Statistik.
Pixel-Look: Szene als Vektor gezeichnet, danach per ffmpeg auf 360x640 (nearest neighbour) und zurück auf 1080x1920.
Slideshow im Takt von beats.py pop (112 BPM), Folienwechsel auf dem Takt, 8-bit-Effekte selbst synthetisiert.
Aufruf: python3 t54_jobgame.py [zielordner]"""
import sys, os, math, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t54_jobgame"; DUR = 15.4
BG = "#3A2BD9"; BG2 = "#2A1EA8"; YE = "#FFE600"; PK = "#FF4FA3"; WH = "#FFFFFF"; K = "#120A3A"; GR = "#39D353"; CY = "#3BE8FF"; BR = "#C0602A"
B = 60 / 112; BAR = 4 * B
S1 = 2.2; S2 = 4.6; S3 = 7.0; S4 = 9.6; S5 = 12.2
M = "Liberation Mono"


def px(x, y, w, h, c):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>'


def ptxt(x, y, s, fs, c, a="middle", op=1):
    return txt(x, y, s, fs, c, 700, a, op, M)


HERO = ["..KKKK..", ".KYYYYK.", ".KYKYKY.", ".KYYYYK.", "..KPPK..", ".KPPPPK.", ".KPPPPK.", "..K..K.."]
HERO2 = ["..KKKK..", ".KYYYYK.", ".KYKYKY.", ".KYYYYK.", "..KPPK..", ".KPPPPK.", ".KPPPPK.", ".K....K."]
BOSS = [".KKKKKK.", "KWWWWWWK", "KWKWWKWK", "KWWWWWWK", "KWKKKKWK", "KWWWWWWK", ".KKKKKK.", ".K....K."]
COLS = {"K": K, "Y": YE, "P": PK, "W": "#B9B9D9"}


def sprite(rows, x, y, s=20):
    o = ""
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch != ".": o += px(x + i * s, y + j * s, s, s, COLS[ch])
    return o


def heart(x, y, c, s=8):
    rows = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."]
    return "".join(px(x + i * s, y + j * s, s, s, c) for j, r in enumerate(rows) for i, ch in enumerate(r) if ch == "X")


def hud(t, xp, lvl, hearts):
    o = px(0, 250, 1080, 84, K)
    o += ptxt(60, 308, f"XP {xp:04d}", 44, YE, "start")
    o += ptxt(540, 308, f"LVL {lvl}", 44, WH)
    for i in range(3): o += heart(800 + i * 70, 272, PK if i < hearts else "#4A3E8A")
    return o


def ground(t, speed):
    o = ""
    off = int((t * speed) % 96)
    for x in range(-96, 1180, 96):
        o += px(x - off, 1080, 96, 48, GR) + px(x - off, 1128, 96, 72, BR) + px(x - off + 8, 1140, 32, 24, "#9A4A1E")
        o += px(x - off, 1080, 96, 8, "#7CFF8A")
    return o


def clouds(t, speed):
    o = ""
    for i, (x0, y) in enumerate([(100, 640), (620, 600), (1000, 680)]):
        x = (x0 - t * speed * .3) % 1300 - 160
        o += px(x, y, 160, 40, WH) + px(x + 32, y - 32, 96, 32, WH)
    return o


def title_box(s, c=YE, y=480):
    w = len(s) * 41 + 80
    o = px(540 - w / 2 + 12, y - 92 + 12, w, 130, K)
    o += px(540 - w / 2, y - 92, w, 130, WH) + px(540 - w / 2 + 8, y - 84, w - 16, 114, K)
    o += ptxt(540, y, s, 68, c)
    return o


def sub(lines):
    o = px(80, 1230, 920, 70 + 78 * len(lines), K)
    y = 1305
    for s, c in lines:
        o += ptxt(540, y, s, 54, c); y += 78
    return o


def popup(t, st, s, c):
    if t < st: return ""
    d = t - st
    return ptxt(760, 840 - min(60, d * 140), s, 72, c, "middle", max(.0, 1 - max(0, d - 1.2)))


def flash(t, st):
    return px(0, 0, 1080, 1920, WH) if 0 <= t - st < .07 else ""


def draw(t):
    o = px(0, 0, 1080, 1920, BG)
    for y in range(0, 1920, 64): o += px(0, y, 1080, 32, BG2) if (y // 64) % 2 else ""
    beat = (t % B) < .08
    if t < S1:
        o += ground(t, 0)
        sc = 1.15 - .15 * ease(t / .2)
        o += f'<g transform="translate(540 520) scale({sc:.3f}) translate(-540 -520)">'
        o += ptxt(540, 440, "MEIN JOB", 150, YE) + ptxt(540, 600, "ALS GAME", 150, PK) + '</g>'
        if int(t * 3) % 2 == 0: o += ptxt(540, 760, "PRESS START", 56, WH)
        o += sprite(HERO, 460, 920)
    elif t < S2:
        o += clouds(t, 300) + ground(t, 300) + hud(t, 100 + int(min(1, (t - S1) / .6) * 100), 1, 3)
        o += title_box("LEVEL 1: NEU IM JOB")
        bob = 14 if int(t / (B / 2)) % 2 else 0
        o += sprite(HERO if bob else HERO2, 400, 920 - bob)
        for i in range(3):
            cx = 620 + i * 120 - (t - S1) * 200
            if cx > 470: o += px(cx, 860, 40, 56, YE) + px(cx + 10, 870, 20, 36, "#FFB800")
        o += popup(t, S1 + .3, "XP +100", YE)
        o += sub([("Alles neu.", YE)])
        o += flash(t, S1)
    elif t < S3:
        o += clouds(t, 120) + ground(t, 120) + hud(t, 840 + int(min(1, (t - S2) / .6) * 10), 4, 2)
        o += title_box("LEVEL 4: ROUTINE")
        bob = 8 if int(t / B) % 2 else 0
        o += sprite(HERO if bob else HERO2, 400, 920 - bob)
        o += popup(t, S2 + .3, "XP +10", WH)
        o += sub([("Kannst du im Schlaf.", YE)])
        o += flash(t, S2)
    elif t < S4:
        o += clouds(t, 0) + ground(t, 0) + hud(t, 860, 7, 1)
        o += title_box("LEVEL 7: GLEICHE STELLE", PK)
        o += sprite(HERO if int(t / (B / 2)) % 2 else HERO2, 300, 920)
        o += sprite(BOSS, 650, 920)
        o += ptxt(380, 890, "...", 48, WH)
        o += popup(t, S3 + .3, "XP +0", PK)
        o += sub([("Gleicher Boss.", PK)])
        o += flash(t, S3)
    elif t < S5:
        o += px(0, 0, 1080, 1920, K)
        o += ptxt(540, 470, "NEUES SPIEL", 110, YE) + ptxt(540, 600, "LADEN?", 110, YE)
        sel = t >= S4 + 1.0
        o += ptxt(540, 790, ("> " if sel else "  ") + "JA  ", 90, WH if sel else "#8A86B8")
        o += ptxt(540, 900, ("  " if sel else "> ") + "NEIN", 90, "#8A86B8" if sel else WH)
        o += sub([("Dein Können kommt mit.", GR)])
        o += flash(t, S4)
        if sel and t - (S4 + 1.0) < .08: o += px(0, 0, 1080, 1920, GR)
    else:
        o += px(0, 0, 1080, 1920, PK)
        d = t - S5
        sc = 1 + .12 * max(0, 1 - d / .15)
        o += f'<g transform="translate(540 600) scale({sc:.3f}) translate(-540 -600)">'
        o += ptxt(540, 460, "IN WELCHEM", 120, WH) + ptxt(540, 600, "LEVEL", 150, YE) + ptxt(540, 740, "STECKST DU?", 120, WH) + '</g>'
        o += show(t, S5 + .5, 540, 900, "1, 4 oder 7?", 64, K, 700, "middle", M, .2)
        o += show(t, S5 + .8, 540, 990, "FAHRKARTE = Warteliste", 52, K, 700, "middle", M, .2)
        o += sprite(HERO if int(t / (B / 2)) % 2 else HERO2, 460, 1140 - (12 if int(t / (B / 2)) % 2 else 0))
        o += flash(t, S5)
    hc = WH if not (t >= S5) else K
    o += ptxt(540, 1525, "@gleis.wechsel", 40, hc)
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BG)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{NAME}_stumm.mp4", "-vf",
                    "scale=360:640:flags=area,scale=1080:1920:flags=neighbor", "-c:v", "libx264", "-preset", "veryfast",
                    "-crf", "18", "-pix_fmt", "yuv420p", f"{NAME}_px.mp4"], check=True)
    shutil.move(f"{NAME}_px.mp4", f"{NAME}_stumm.mp4")
    sfx = [(0, mix.arp([523, 659, 784, 1047], .08, .25), 1), (.4, mix.blip(1047, .06, .2), 1)]
    sfx += [(S1, mix.square(400, 1600, .25, .2), 1), (S1 + .3, mix.arp([988, 1319], .07, .22), 1)]
    sfx += [(S2, mix.square(400, 900, .2, .18), 1), (S2 + .3, mix.blip(880, .07, .2), 1)]
    sfx += [(S3, mix.square(600, 150, .5, .2), 1), (S3 + .3, mix.blip(220, .15, .25), 1)]
    sfx += [(S4, mix.whoosh(.3, .3), 1), (S4 + 1.0, mix.arp([523, 784, 1047, 1568], .07, .25), 1)]
    sfx += [(S5, mix.boom(.7, .6), 1), (S5 + .8, mix.blip(1320, .08, .22), 1)]
    mix.finish(NAME, DUR, "pop", .3, sfx, out)
