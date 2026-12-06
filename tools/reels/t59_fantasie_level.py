"""t59 Kündigungs-Fantasie: Welches Level? Referenzformat F3 Level-Pyramide, Kategorie B Wiedererkennung/Humor.
Look: Pyramide aus fünf Trapez-Balken auf Pflaume, Level leuchten nacheinander von Mint bis Pink auf, Häkchen auf
erledigten Stufen, Twist «Level 6: Du machst einen Plan.» als goldene Spitze. Keine Prozentzahlen, nur Level.
Ohne Stimme: Text im Bild, Schnitte auf den house-Beat (124 BPM), Pop pro Level, Ding auf der Pointe, Bass-Hit am Anfang und Ende.
Aufruf: python3 t59_fantasie_level.py [zielordner]  -> name.mp4 (Beat + Effekte) und name_sfx.mp4 (nur Effekte)"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t59_fantasie_level"
B = 60 / 124
BG = "#24103A"; DIM = "#3B2357"; WH = "#FFFFFF"; GOLD = "#FFD60A"; K = "#14081F"
LV = [("#6EE7B7", "Ab und zu ein Seufzer."),
      ("#A3E635", "Inserate scrollen im Tram."),
      ("#FACC15", "Lebenslauf heimlich geöffnet."),
      ("#FB923C", "Kündigung im Kopf formuliert."),
      ("#F43F5E", "Du übst den Satz unter der Dusche.")]
ST = [4, 8, 12, 16, 20]          # Start-Beat je Level
TW, EN = 25, 29                   # Twist, Schluss (Beat)
DUR = round(38 * B, 2)


def bar(i, fill, label_c, t_on=None, t=0):
    y = 1250 - (i + 1) * 162; hw = 450 - i * 70
    sc = 1.0
    if t_on is not None:
        d = t - t_on
        if 0 <= d < .2: sc = 1 + .08 * (1 - d / .2)
    pts = f"{540-hw},{y+150} {540+hw},{y+150} {540+hw-60},{y} {540-hw+60},{y}"
    o = f'<g transform="translate(540 {y+75}) scale({sc:.3f}) translate(-540 {-(y+75)})">'
    o += f'<polygon points="{pts}" fill="{fill}" stroke="{K}" stroke-width="6" stroke-linejoin="round"/>'
    o += txt(540, y + 98, f"LEVEL {i+1}", 64, label_c, 400, "middle", 1, "Anton")
    return o + '</g>'


def tick(i):
    y = 1250 - (i + 1) * 162 + 75; hw = 450 - i * 70
    x = 540 + hw + 12
    return (f'<circle cx="{x}" cy="{y}" r="30" fill="{WH}" stroke="{K}" stroke-width="5"/>'
            f'<path d="M{x-14} {y} L{x-3} {y+12} L{x+16} {y-12}" stroke="{K}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')


def pyramid(t, cur):
    o = ""
    for i in range(5):
        if i <= cur:
            o += bar(i, LV[i][0], K, ST[i] * B, t)
            if i < cur: o += tick(i)
        else:
            o += bar(i, DIM, "#6B4E8A")
    return o


def draw(t):
    if t >= EN * B:
        te = EN * B
        o = f'<rect width="1080" height="1920" fill="{GOLD}"/>'
        p = ease((t - te) / .25)
        sc = 1 + .1 * max(0, 1 - (t - te) / .15)
        o += f'<g transform="translate(540 560) scale({sc:.3f}) translate(-540 -560)">'
        o += txt(540, 520, "4 WOCHEN,", 170, K, 400, "middle", p, "Anton")
        o += txt(540, 700, "4 ABENDE.", 170, "#C2185B", 400, "middle", p, "Anton") + '</g>'
        o += show(t, te + .4, 540, 850, "Start: 1.1.2027", 60, K, 800, "middle", "Inter Display", .2)
        o += show(t, te + 1.0, 540, 1040, "Dein Level in die Kommentare.", 58, K, 800, "middle", "Inter Display", .2)
        o += show(t, te + 1.6, 540, 1200, "FAHRKARTE = Warteliste", 64, "#C2185B", 800, "middle", "Inter Display", .2)
        o += txt(540, 1520, "@gleis.wechsel", 40, K, 700, "middle", 1, "Inter Display")
        return o
    o = ""
    if t < TW * B:
        o += txt(540, 330, "KÜNDIGUNGS-FANTASIE", 104, GOLD, 400, "middle", 1, "Anton")
        o += txt(540, 410, "Auf welchem Level bist du?", 54, WH, 700, "middle", 1, "Inter Display")
        cur = -1
        for i, s in enumerate(ST):
            if t >= s * B: cur = i
        o += pyramid(t, cur)
        if cur >= 0:
            c, s = LV[cur]
            st = ST[cur] * B
            p = ease((t - st) / .2)
            o += f'<rect x="60" y="{1300+int(20*(1-p))}" width="960" height="130" rx="26" fill="{c}" opacity="{p:.2f}"/>'
            fs = 58 if len(s) <= 30 else 54
            o += txt(540, 1385 + int(20 * (1 - p)), s, fs, K, 800, "middle", p, "Inter Display")
        else:
            o += txt(540, 1385, "Ehrlich zählen.", 58, "#B8A2D6", 700, "middle", 1, "Inter Display")
    else:
        ts = TW * B
        o += pyramid(t, 5)
        o += tick(4)
        p = ease((t - ts) / .25)
        y = 1250 - 6 * 162 + 40
        sc = 1.4 - .4 * p
        o += f'<g transform="translate(540 {y+55}) scale({sc:.2f}) translate(-540 {-(y+55)})" opacity="{p:.2f}">'
        o += f'<polygon points="{540-150},{y+110} {540+150},{y+110} 540,{y-80}" fill="{GOLD}" stroke="{K}" stroke-width="6" stroke-linejoin="round"/>'
        o += txt(540, y + 90, "6", 110, K, 400, "middle", 1, "Anton") + '</g>'
        if t - ts < .08: o += f'<rect width="1080" height="1920" fill="{WH}" opacity=".7"/>'
        o += f'<rect x="60" y="1300" width="960" height="130" rx="26" fill="{GOLD}"/>'
        o += txt(540, 1385, "LEVEL 6: Du machst einen Plan.", 56, K, 800, "middle", 1, "Inter Display")
    o += txt(540, 1520, "@gleis.wechsel", 40, "#B8A2D6", 700, "middle", 1, "Inter Display")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, BG)
    sfx = [(0, mix.boom(.7, .55), 1)]
    for k, s in enumerate(ST):
        sfx += [(s * B - .12, mix.whoosh(.25, .3), 1), (s * B, mix.blip(500 + 120 * k, .08, .35), 1)]
    sfx += [(TW * B - .5, mix.riser(.5, .3), 1), (TW * B, mix.ping(1320, .4, .4), 1),
            (EN * B, mix.boom(.7, .55), 1), (EN * B + 1.6, mix.ping(1760, .3, .3), 1)]
    mix.finish_both(NAME, DUR, "house", .3, sfx, out)
