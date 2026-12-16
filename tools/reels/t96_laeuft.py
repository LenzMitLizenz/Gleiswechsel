"""t96 Läuft. (Format F3 POV-Meme «tippen und löschen», Säule Auslöser-Fragen, neu 16.12.2026).
Vor den Feiertagen fragt die Familie «Und, wie läufts im Job?». Man tippt den ehrlichen Satz, löscht ihn, schickt «Läuft.»
Frage ab Frame 1: «Was löschst du, bevor du ‹Läuft› schreibst?» Bewegung ab 0.3 s (Cursor tippt).
Schritt für heute: den gelöschten Satz als Frage notieren: «Weisst du, was ich hier alles mache?»
Keine Studie, keine Zahl, kein Gesundheitsbezug. Look: Kobaltblau, heller Chat, gelber Notizzettel.
Ton: music3.py «ruhig», Wendepunkt 7.0 s. Aufruf: python3 t96_laeuft.py [zielordner]"""
import sys, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from scene import *
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, page, SR
import t88_austrittsgespraech as _t88
NAME = "t96_laeuft"; DUR = 11.6
BG = "#2340B5"; INK = "#1B2033"; YEL = "#FFD84D"; GREY = "#E9ECF4"; ID = "Inter Display"
A = ["Mein Chef weiss nicht,", "was ich mache."]; B = ["Er hat auch nie gefragt."]; C = ["Läuft. Bei dir?"]
# (Zeilen, Start, Tippende, Löschstart, Löschende)
SEG = [(A, .3, 2.3, 2.75, 3.15), (B, 3.3, 4.7, 5.15, 5.5), (C, 5.65, 6.15, None, 6.45)]
T_SEND = 6.45; T_STEP = 7.4; T_LOOP = 11.2


def cut(lines, n):
    r = []
    for l in lines:
        r.append(l[:max(0, n)]); n -= len(l)
    return r


def draw(t):
    lo = ease((t - T_LOOP) / .36) if t >= T_LOOP else 0
    v = 1 - lo
    o = txt(540, 350, "Was löschst du, bevor du", 76, "#fff", 800, "middle", 1, ID)
    o += txt(540, 450, "«Läuft» schreibst?", 100, YEL, 800, "middle", 1, ID)
    # Chatfenster
    o += '<rect x="60" y="530" width="960" height="900" rx="56" fill="#fff"/>'
    o += f'<path d="M60 640 V586 a56 56 0 0 1 56 -56 H964 a56 56 0 0 1 56 56 V640 Z" fill="{GREY}"/>'
    o += f'<circle cx="140" cy="585" r="34" fill="#E86A4A"/>' + txt(140, 600, "M", 42, "#fff", 800, "middle", 1, ID) + txt(195, 600, "Mami", 44, INK, 800, "start", 1, ID)
    o += f'<rect x="100" y="690" width="720" height="124" rx="46" fill="{GREY}"/>' + txt(145, 769, "Und, wie läufts im Job?", 54, INK, 600, "start", 1, ID)
    # gesendete Nachricht
    if t >= T_SEND:
        p = ease((t - T_SEND) / .28)
        o += f'<g opacity="{min(1,p*1.5)*v:.2f}" transform="translate(0 {170*(1-p):.1f})"><rect x="500" y="850" width="480" height="124" rx="46" fill="{BG}"/>' + txt(740, 929, "Läuft. Bei dir?", 54, "#fff", 600, "middle", 1, ID) + "</g>"
    # Eingabefeld mit Tippen und Löschen
    cur = ["", ""]; deleting = False
    for L, s, e, ds, de in SEG:
        if t >= s and t < de:
            n = sum(map(len, L)); k = n if t >= e else int(n * (t - s) / (e - s))
            if ds and t >= ds: k = int(n * (1 - (t - ds) / (de - ds))); deleting = True
            cur = (cut(L, k) + [""])[:2]
    bd = "#D3341F" if deleting else "#AEB7CE"
    o += f'<rect x="100" y="1140" width="880" height="230" rx="46" fill="#fff" stroke="{bd}" stroke-width="{8 if deleting else 5}"/>'
    col = "#D3341F" if deleting else INK
    o += txt(145, 1238, cur[0], 62, col, 600, "start", 1, ID)
    if cur[1]: o += txt(145, 1322, cur[1], 62, col, 600, "start", 1, ID)
    if not any(cur): 
        o += txt(160, 1238, "Nachricht", 62, "#B4BACB", 500, "start", 1, ID)
        if (t % .8) < .45 or t < .3: o += f'<rect x="142" y="1186" width="6" height="66" fill="{BG}"/>'
    # Schritt für heute: gelber Notizzettel
    if t >= T_STEP:
        p = ease((t - T_STEP) / .35)
        o += f'<g opacity="{min(1,p*1.5)*v:.2f}" transform="translate(540 {1195+80*(1-p)+300*lo:.1f}) rotate({-1.5*p:.2f})">'
        o += f'<rect x="-462" y="-178" width="940" height="430" rx="20" fill="#000" opacity=".18"/><rect x="-470" y="-190" width="940" height="430" rx="20" fill="{YEL}"/>'
        o += txt(0, -105, "Heute notieren, im Januar fragen:", 48, "#5B4A10", 700, "middle", 1, ID)
        o += txt(0, 5, "«Weisst du, was ich", 84, INK, 800, "middle", 1, ID) + txt(0, 102, "hier alles mache?»", 84, INK, 800, "middle", 1, ID)
        q = ease((t - T_STEP - 1.4) / .3)
        o += f'<g opacity="{q:.2f}"><rect x="-190" y="142" width="380" height="74" rx="37" fill="{INK}"/>' + txt(0, 193, "Link in der Bio", 40, "#fff", 800, "middle", 1, ID) + "</g></g>"
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "ruhig", f"{T_STEP:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    for L, s, e, ds, de in SEG:
        n = sum(map(len, L))
        for k in range(0, n, 2): put(page(.05, .016), s + (e - s) * k / n)
        if ds: put(soft_whoosh(de - ds, .02), ds)
    put(soft_blip(740, .14, .05), T_SEND)
    put(page(.14, .04), T_STEP); put(soft_ping(988, .6, .05), T_STEP + .1); put(soft_blip(880, .1, .03), T_STEP + 1.4)
    _t88.out = out; _t88.mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    open(f"{out}/{NAME}_voice_lines.txt", "w").write("""t96 Läuft.: Sprechtext für eine spätere Stimme (pro Zeile ab Sekunde)
0.0  Was löschst du, bevor du «Läuft» schreibst?
2.4  Mein Chef weiss nicht, was ich mache.
4.7  Er hat auch nie gefragt.
6.5  Läuft. Bei dir?
7.4  Heute notieren, im Januar fragen: Weisst du, was ich hier alles mache?
""")
    print("ok", out)
