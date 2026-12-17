"""t101 Dein Stück (Format F5 Gefühl vs. Realität als Diagramm, Säule Auslöser-Fragen / Umfeld, neu 17.12.2026, für Sa 26.12. 12:15).
Ein Kreis ist der Job, am ersten Tag ganz rot: «Kunden beraten». Mit jedem «Kannst du das auch noch?» schiebt sich ein dunkles
Stück hinein (Neue einarbeiten, Dienstplan schreiben, Ware bestellen, Reklamationen), bis vom Job aus dem Inserat wenig bleibt.
Schritt für heute: ein Stück aufschreiben, das nicht im Inserat stand. Satz für den Januar: «Was lasse ich dafür weg?»
Illustration an einem Beispiel aus dem Verkauf, keine Studie, keine Prozentzahlen. Look: Pistazie, Himbeerrot, Dunkelgrün.
Frage ab Frame 1, erstes Stück ab 0.45 s. Ton: music3.py «hell», Wendepunkt 6.9 s.
Aufruf: python3 t101_dein_stueck.py [zielordner]"""
import sys, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
import t88_austrittsgespraech as _t88
NAME = "t101_dein_stueck"; DUR = 11.6
BG = "#CFE3A1"; INK = "#1C2B20"; RED = "#D0234F"; G1 = "#24382B"; G2 = "#3D5A46"; ID = "Inter Display"
T_S = [.45, 1.5, 2.55, 3.6]; T_PAY, T_STEP, T_ASK, T_CTA, T_LOOP = 4.9, 6.9, 8.3, 9.0, 11.2
EXTRA = [("Neue", "einarbeiten", .22, G1), ("Dienstplan", "schreiben", .23, G2), ("Ware", "bestellen", .20, G1), ("Rekla-", "mationen", .21, G2)]
R = 400


def fade(t, st, en=99, d=.25):
    return max(0, min(ease((t - st) / d), 1 - ease((t - en) / d) if t > en else 1))


def grow(t, i):
    """Anteil des Stücks i: wächst nach dem «auch noch», geht am Schluss für den Loop zurück."""
    g = ease((t - T_S[i]) / .5) if t > T_S[i] else 0
    return g * (1 - ease((t - T_LOOP) / .3) if t > T_LOOP else 1)


def wedge(a0, a1, fill, off=0, op=1):
    if a1 - a0 < .002: return ""
    m = 2 * math.pi; am = (a0 + a1) / 2 * m
    dx, dy = off * math.sin(am), -off * math.cos(am)
    if a1 - a0 > .9995: return f'<circle cx="{dx:.1f}" cy="{dy:.1f}" r="{R}" fill="{fill}" opacity="{op:.2f}"/>'
    p = lambda a: f"{R*math.sin(a*m)+dx:.2f} {-R*math.cos(a*m)+dy:.2f}"
    return (f'<path d="M{dx:.2f} {dy:.2f} L{p(a0)} A{R} {R} 0 {1 if a1-a0 > .5 else 0} 1 {p(a1)} Z" fill="{fill}" opacity="{op:.2f}" '
            f'stroke="{BG}" stroke-width="10" stroke-linejoin="round"/>')


def pie(t):
    """Rotes Stück beginnt oben mittig und schrumpft; die anderen füllen im Uhrzeigersinn nach."""
    gs = [grow(t, i) for i in range(4)]; fr = [g * e[2] for g, e in zip(gs, EXTRA)]
    red = 1 - sum(fr)
    dim = fade(t, T_PAY, T_STEP) * .62
    pick = fade(t, T_STEP + .25, T_LOOP)
    pop = 46 * fade(t, T_PAY, T_STEP) * (1 + .12 * math.sin((t - T_PAY) * 5))
    a = -red / 2; o = wedge(a, a + red, RED, pop); full = red
    lab = ""
    if full > .5:
        lab += txt(0, -20, "Kunden", 84, "#fff", 800, "middle", 1, ID) + txt(0, 75, "beraten", 84, "#fff", 800, "middle", 1, ID) if full > .985 else ""
    if full <= .985:
        k = min(1, max(0, (red - .14) / .86)); y = -(pop + 262 - 190 * k); fs = 46 + 30 * k
        lab += txt(0, y - fs * .1, "Kunden", fs, "#fff", 800, "middle", 1, ID) + txt(0, y + fs * 1.0, "beraten", fs, "#fff", 800, "middle", 1, ID)
    a += red
    for i, (l1, l2, _, c) in enumerate(EXTRA):
        f = fr[i]; off = 70 * pick if i == 1 else 0
        op = 1 - dim if i != 1 or pick <= 0 else 1
        if pick > 0 and i != 1: op = 1 - .62 * pick
        o += wedge(a, a + f, c, off, op)
        if gs[i] > .55:
            am = (a + f / 2) * 2 * math.pi; rr = 248 + off; q = min(1, (gs[i] - .55) / .35)
            x, y = rr * math.sin(am), -rr * math.cos(am); q *= op if op < 1 else 1
            lab += txt(x, y - 6, l1, 46, "#fff", 700, "middle", q, ID) + txt(x, y + 44, l2, 46, "#fff", 700, "middle", q, ID)
        a += f
    return o + lab


def bub(x, y, w, h, s, fs, fill, col, tail):
    tx = x + tail
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="44" fill="{fill}"/><path d="M{tx} {y+h-14} l0 52 l58 -52 Z" fill="{fill}"/>'
            f'{txt(x + w/2, y + h/2 + fs*.36, s, fs, col, 700, "middle", 1, ID)}')


def zeile(s1, s2, op, c2=INK, fs=84):
    return "" if op <= 0 else txt(540, 330, s1, fs, INK, 800, "middle", op, ID) + txt(540, 430, s2, fs, c2, 800, "middle", op, ID)


def draw(t):
    lp_ = ease((t - T_LOOP) / .3) if t > T_LOOP else 0
    o = zeile("Wie viel von deinem Job", "stand im Inserat?", (1 - ease((t - T_PAY) / .2)) if t < T_LOOP else ease((t - T_LOOP - .15) / .2))
    o += zeile("Im Inserat stand nur", "das rote Stück.", fade(t, T_PAY + .15, T_STEP, .2), RED)
    s = ease((t - T_STEP) / .5) * (1 - lp_) if t > T_STEP else 0
    cy = 925 - 345 * s; sc = 1 - .27 * s
    br = 1 + .012 * math.sin(t * 2 * math.pi / DUR * 4)
    o += f'<g transform="translate(540 {cy:.1f}) scale({sc*br:.4f})"><circle r="{R+26}" fill="#fff" opacity=".55"/>{pie(t)}</g>'
    # «auch noch?» mit Zähler
    n = sum(t >= x for x in T_S); b = fade(t, T_S[0] - .25, T_STEP, .2)
    if b > 0:
        last = max([x for x in T_S if x <= t] or [0]); k = 1 + .07 * max(0, 1 - (t - last) / .3) if n else 1
        o += f'<g opacity="{b:.2f}" transform="translate(540 1440) scale({k:.3f}) translate(-540 -1440)">{bub(110, 1385, 690, 116, "«Kannst du das auch noch?»", 46, "#fff", INK, 70)}'
        o += f'<circle cx="890" cy="1443" r="68" fill="{INK}"/>{txt(890, 1464, f"{max(n,1)}x", 58, "#fff", 800, "middle", 1, ID)}</g>'
    q = fade(t, T_STEP + .2, T_LOOP, .2)
    if q > 0:
        o += txt(540, 1035, "Schreib heute ein Stück auf,", 70, INK, 800, "middle", q, ID) + txt(540, 1122, "das nicht im Inserat stand.", 70, INK, 800, "middle", q, ID)
    r = fade(t, T_ASK, T_LOOP, .2)
    if r > 0:
        k = .9 + .1 * r
        o += (f'<g opacity="{r:.2f}" transform="translate(540 1320) scale({k:.3f}) translate(-540 -1320)">{txt(540, 1240, "Und frag im Januar:", 52, INK, 600, "middle", 1, ID)}'
              f'{bub(70, 1280, 940, 156, "«Was lasse ich dafür weg?»", 64, RED, "#fff", 110)}</g>')
    c = fade(t, T_CTA, T_LOOP, .2)
    if c > 0: o += f'<g opacity="{c:.2f}"><rect x="340" y="1490" width="400" height="80" rx="40" fill="{INK}"/>{txt(540, 1545, "Link in der Bio", 44, "#fff", 800, "middle", 1, ID)}</g>'
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "hell", f"{T_STEP:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    for i, st in enumerate(T_S): put(soft_blip(660 - 70 * i, .16, .05), st); put(soft_whoosh(.3, .02), st)
    put(soft_ping(784, .5, .05), T_PAY); put(soft_whoosh(.4, .03), T_STEP); put(page(.12, .04), T_STEP + .3)
    put(soft_ping(880, .5, .05), T_ASK); put(soft_blip(740, .1, .03), T_CTA)
    _t88.out = out; _t88.mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    open(f"{out}/{NAME}_voice_lines.txt", "w").write("""t101 Dein Stück: Sprechtext für eine spätere Stimme (pro Zeile ab Sekunde)
0.0  Wie viel von deinem Job stand im Inserat?
2.6  Kannst du das auch noch?
4.9  Im Inserat stand nur das rote Stück.
6.9  Schreib heute ein Stück auf, das nicht im Inserat stand.
9.2  Und frag im Januar: Was lasse ich dafür weg?
""")
    print("ok", out)
