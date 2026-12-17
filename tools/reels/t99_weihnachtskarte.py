"""t99 Die Weihnachtskarte (Format F7 Handschrift-Notiz, Säule Auslöser-Fragen, neu 17.12.2026, für Do 24.12. 12:15).
Vier Karten vom Chef, vier Namen, jedes Mal derselbe Text. Danach schreibt Marco der Kollegin Sandra eine,
die nur auf sie passt: «danke, dass du im März meine Schicht übernommen hast.» Schluss: «Und was gehört auf deine?»
Frage ab Frame 1: «Welcher Satz gilt nur dir?», erste neue Karte bei 0.5 s.
Schritt für heute: einer Kollegin einen Satz schicken, der nur auf sie passt. Keine Studie, keine Zahl aus einer Quelle.
Look: Eisblau #BFE0EA, cremefarbene Karten, Tinte Dunkelblau, zweite Karte gelb mit grüner Tinte. Schrift Caveat (SIL OFL).
Ton: music3.py «ruhig», Wendepunkt 4.9 s. Aufruf: python3 t99_weihnachtskarte.py [zielordner]"""
import sys, os, subprocess, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
_f = os.path.expanduser("~/.fonts/Caveat.ttf")
if not os.path.exists(_f):
    os.makedirs(os.path.dirname(_f), exist_ok=True)
    shutil.copy(os.path.join(HERE, "..", "fonts", "Caveat.ttf"), _f); subprocess.run(["fc-cache", "-f"], check=True)
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
import t88_austrittsgespraech as _t88
NAME = "t99_weihnachtskarte"; DUR = 11.6
BG = "#BFE0EA"; INK = "#15324B"; CARD = "#FFFBF1"; RED = "#C8372D"; GREEN = "#14603F"; YEL = "#FFE58A"
HW = "Caveat"; ID = "Inter Display"
NAMES = [("Liebe Sandra,", -.5, -2), ("Lieber Marco,", .5, 1.6), ("Liebe Leila,", 1.4, -1.2), ("Lieber Urs,", 2.3, 2)]
T_ALL = 3.2; T_REAL = 4.9; T_ONLY = 8.0; T_END = 8.7; T_LOOP = 11.2
CX, CY = 540, 850   # Kartenmitte, Karte 880 x 660
LINES = [("danke, dass du im März", 5.75, .8), ("meine Schicht", 6.55, .5), ("übernommen hast.", 7.05, .55)]


def write(t, st, d, x, y, s, fs, c, cid):
    if t < st: return ""
    p = min(1, (t - st) / d); wpx = (len(s) * fs * .5 + 40) * p
    return (f'<clipPath id="{cid}"><rect x="{x-20}" y="{y-fs}" width="{wpx:.0f}" height="{fs*1.5:.0f}"/></clipPath>'
            f'<g clip-path="url(#{cid})">{txt(x, y, s, fs, c, 700, "start", 1, HW)}</g>')


def stern(x, y, r, c):
    return "".join(f'<line x1="{x-r*np.cos(a):.1f}" y1="{y-r*np.sin(a):.1f}" x2="{x+r*np.cos(a):.1f}" y2="{y+r*np.sin(a):.1f}" stroke="{c}" stroke-width="7" stroke-linecap="round"/>' for a in (0, np.pi/3, 2*np.pi/3))


def karte(inner, t, st, rot, col, edge):
    p = ease((t - st) / .34) if st >= 0 else 1
    y = CY + 1200 * (1 - p)
    return (f'<g transform="translate({CX} {y:.1f}) rotate({rot * p + 9 * (1 - p):.2f})">'
            f'<rect x="-432" y="-318" width="880" height="660" rx="22" fill="{INK}" opacity=".16"/>'
            f'<rect x="-440" y="-330" width="880" height="660" rx="22" fill="{col}" stroke="{edge}" stroke-width="5"/>{inner}</g>')


def chef(name):
    return (stern(340, -235, 44, RED) + txt(-370, -190, name, 112, RED, 700, "start", 1, HW)
            + txt(-370, -60, "danke für deinen Einsatz", 84, INK, 700, "start", 1, HW)
            + txt(-370, 45, "in diesem Jahr.", 84, INK, 700, "start", 1, HW)
            + txt(-370, 215, "Schöne Festtage, dein Chef", 80, INK, 700, "start", 1, HW))


def stempel(t, st, x, y, s, c, w, rot):
    if t < st: return ""
    p = ease((t - st) / .22); k = 1.25 - .25 * p
    return (f'<g opacity="{p:.2f}" transform="translate({x} {y}) rotate({rot}) scale({k:.3f})">'
            f'<rect x="{-w/2}" y="-58" width="{w}" height="116" rx="24" fill="{c}"/>{txt(0, 21, s, 60, "#fff", 800, "middle", 1, ID)}</g>')


def schnee(t):
    return "".join(f'<circle cx="{(i*i*97+i*31)%1080}" cy="{(i*i*i*53+i*407 + t*(60+20*(i%3)))%1920:.0f}" r="{6+i%5}" fill="#fff" opacity=".75"/>' for i in range(34))


def szene1(t):
    o = txt(540, 330, "Weihnachtskarte vom Chef:", 68, INK, 700, "middle", 1, ID) + txt(540, 430, "Welcher Satz gilt nur dir?", 78, RED, 800, "middle", 1, ID)
    for n, st, rot in NAMES:
        if t >= st: o += karte(chef(n), t, st, rot, CARD, "#E6D9BE")
    return o + stempel(t, T_ALL, 600, 1225, "Passt auf alle vier.", RED, 680, -4)


def draw(t):
    o = schnee(t)
    if t < T_REAL or t >= T_LOOP:
        if t >= T_LOOP:   # Loop: zurück zu Karte 1 mit Titel
            q = ease((t - T_LOOP) / .36)
            return o + f'<g opacity="{1-q:.2f}">{szene2(T_LOOP)}</g><g opacity="{q:.2f}">{szene1(0)}</g>'
        return o + szene1(t)
    p = ease((t - T_REAL) / .3)
    if p < 1: o += f'<g opacity="{1-p:.2f}">{szene1(T_REAL)}</g>'
    return o + szene2(t)


def szene2(t):
    p = ease((t - T_REAL) / .3)
    o = txt(540, 330, "Schreib einer Kollegin heute", 68, INK, 800, "middle", p, ID) + txt(540, 430, "einen Satz nur für sie.", 84, GREEN, 800, "middle", p, ID)
    inner = stern(340, -235, 44, GREEN) + write(t, 5.25, .45, -370, -190, "Liebe Sandra,", 112, GREEN, "c0")
    for i, (s, st, d) in enumerate(LINES): inner += write(t, st, d, -370, -70 + 102 * i, s, 90, INK, f"c{i+1}")
    inner += write(t, 7.6, .3, -370, 265, "Dein Marco", 84, GREEN, "c9")
    o += karte(inner, t, T_REAL, -1.5, YEL, "#E8C95A")
    o += stempel(t, T_ONLY, 795, 1170, "Nur Sandra.", GREEN, 400, -4)
    if t >= T_END:
        q = ease((t - T_END) / .3)
        o += txt(540, 1345 + 30 * (1 - q), "Und was gehört auf deine?", 78, INK, 800, "middle", q, ID)
        r = ease((t - T_END - .9) / .3)
        o += f'<g opacity="{r:.2f}"><rect x="340" y="1405" width="400" height="84" rx="42" fill="{INK}"/>{txt(540, 1462, "Link in der Bio", 42, "#fff", 800, "middle", 1, ID)}</g>'
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "ruhig", f"{T_REAL:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    for _, st, _r in NAMES[1:]: put(soft_whoosh(.3, .03), st); put(page(.12, .04), st + .25)
    put(soft_blip(440, .16, .05), T_ALL); put(soft_whoosh(.35, .03), T_REAL)
    for st, d in [(5.25, .45)] + [(l[1], l[2]) for l in LINES] + [(7.6, .3)]:
        for k in range(int(d / .11)): put(page(.07, .02), st + k * .11)
    put(soft_ping(880, .5, .05), T_ONLY); put(soft_ping(988, .6, .045), T_END); put(soft_blip(740, .1, .03), T_END + .9)
    _t88.out = out; _t88.mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    open(f"{out}/{NAME}_voice_lines.txt", "w").write("""t99 Die Weihnachtskarte: Sprechtext für eine spätere Stimme (pro Zeile ab Sekunde)
0.0  Weihnachtskarte vom Chef: Welcher Satz gilt nur dir?
3.2  Passt auf alle vier.
4.9  Schreib einer Kollegin heute einen Satz nur für sie.
8.7  Und was gehört auf deine?
""")
    print("ok", out)
