"""t98 Der Türspalt (Format F9 neu «Tür», Säule Auslöser-Fragen, neu 17.12.2026).
Die beste Freundin steht vor der Tür und will in dein Team. Du hast drei Antworten, die Tür geht mit jeder weiter zu.
Der Zuschauer wählt 1, 2 oder 3 und merkt selbst: Was du ihr rätst, gilt auch für dich.
Schritt für heute: den Satz «Ich würde sie holen, wenn ...» fertig schreiben. Keine Studie, keine Zahl.
Look: Tannengrün, Cartoon, orange Tür. Ton: music3.py «hell», Wendepunkt bei der Pointe.
Aufruf: python3 t98_tuerspalt.py [zielordner]"""
import sys, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from scene import *
import math
import numpy as np
from scipy.io import wavfile
from t78_znueni_smooth import soft_blip, soft_ping, soft_whoosh, soft_thump, page, SR
from t95_fuenf_sekunden import person
import t88_austrittsgespraech as _t88
NAME = "t98_tuerspalt"; DUR = 11.2
BG = "#2F6554"; INK = "#1B2A2F"; DOOR = "#D9622B"; DOOR2 = "#B94E1F"; CREAM = "#FFF8EA"; SUN = "#FFD36B"; GRN = "#1F4D3F"
ID = "Inter Display"
T_A = [1.9, 3.2, 4.5]; T_P = 6.0; T_STEP = 7.6; T_LOOP = 10.8
ANS = ["«Ja, komm sofort!»", "«Kommt aufs Team an.»", "«Tu dir das nicht an.»"]
ANG = [76, 58, 38]                      # Öffnungswinkel je Antwort
COL = ["#1F7A55", "#A86A00", "#B3331F"]
X0, X1, Y0, Y1 = 290, 790, 720, 1500    # Türöffnung


def eio(p): p = max(0, min(1, p)); return p * p * (3 - 2 * p)


def key(t, pts):
    v = pts[0][1]
    for st, d, val in pts[1:]:
        v += (val - v) * eio((t - st) / d)
    return v


def draw(t):
    lo = eio((t - T_LOOP) / .38)
    ang = key(t, [(0, 64), (.12, .7, ANG[0]), (T_A[0], .4, 80), (T_A[1], .45, ANG[1]), (T_A[2], .45, ANG[2]), (T_P, .6, 72), (T_LOOP, .38, 64)])
    fx = key(t, [(0, 620), (T_A[1], .45, 680), (T_A[2], .45, 726), (T_P, .6, 620)])
    # Wand und Boden
    o = f'<rect x="0" y="1500" width="1080" height="420" fill="#234C3F"/><rect x="0" y="1484" width="1080" height="18" fill="#4F8A77"/>'
    # Draussen
    o += f'<clipPath id="oe"><rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}"/></clipPath><g clip-path="url(#oe)">'
    o += f'<rect x="{X0}" y="{Y0}" width="{X1-X0}" height="{Y1-Y0}" fill="#FFE7B0"/><circle cx="690" cy="830" r="52" fill="{SUN}"/>'
    o += f'<path d="M{X0} 1330 Q430 1260 560 1320 T{X1} 1290 V1500 H{X0} Z" fill="#DDBB7A"/>'
    i = -1 if t < T_A[0] else (0 if t < T_A[1] else (1 if t < T_A[2] else (2 if t < T_P else 0)))
    mouth = ["M-30 44 Q0 78 30 44", "M-22 54 Q0 60 24 48", "M-16 56 Q0 46 16 56"][max(0, i)]
    bob = 5 * math.sin(t * 5.2) if i <= 0 else 0
    wave = math.sin(t * 13) * 16 if t < 1.7 else 0
    if t < 1.9 or t > T_LOOP:     # winkender Arm
        up = 1 - eio((t - 1.6) / .3) if t < 3 else lo
        if up > 0: o += f'<g transform="translate({fx+108} {1330+bob:.1f}) rotate({wave+18:.1f}) scale(1 {up:.2f})"><path d="M0 60 V-110" stroke="#7A3E8E" stroke-width="52" stroke-linecap="round"/><circle cy="-150" r="34" fill="#E8B58C"/></g>'
    o += person(fx, 1120, "#E8B58C", "#5B2A1E", "#7A3E8E", -7, mouth, (t % 2.1) > 1.98, bob, 0, True)
    # Bewerbungsmappe
    o += f'<g transform="translate({fx-70:.1f} {1400+bob:.1f}) rotate(-6)"><rect x="-88" y="-64" width="200" height="150" rx="12" fill="#2F5FA8"/><rect x="-66" y="-84" width="156" height="60" rx="6" fill="#fff"/><path d="M-50 -62 h110 M-50 -44 h80" stroke="#9FB3CF" stroke-width="8"/><rect x="-88" y="-50" width="200" height="136" rx="12" fill="#3B73C6"/>' + txt(12, 32, "CV", 54, "#fff", 800, "middle", 1, ID) + "</g></g>"
    # Rahmen
    o += f'<path d="M{X0-34} {Y1} V{Y0-34} H{X1+34} V{Y1} H{X1} V{Y0} H{X0} V{Y1} Z" fill="{CREAM}"/>'
    # Türblatt (öffnet nach innen, Angel links)
    a = math.radians(ang); w = (X1 - X0) * math.cos(a); k = 1 + .22 * math.sin(a); cy = (Y0 + Y1) / 2
    xe = X0 + w * k; yt = cy - (cy - Y0) * k; yb = cy + (Y1 - cy) * k
    o += f'<path d="M{X0} {Y0} L{xe:.1f} {yt:.1f} V{yb:.1f} L{X0} {Y1} Z" fill="{DOOR}"/>'
    def pt(u, v):                        # u 0..1 von der Angel, v 0..1 von oben
        kk = 1 + (k - 1) * u; x = X0 + (xe - X0) * u; return f"{x:.1f} {cy + (Y0 + (Y1-Y0)*v - cy) * kk:.1f}"
    for v0, v1 in ((.08, .46), (.54, .92)):
        o += f'<path d="M{pt(.14,v0)} L{pt(.86,v0)} L{pt(.86,v1)} L{pt(.14,v1)} Z" fill="{DOOR2}"/>'
    th = 16 * math.sin(a) + 4
    o += f'<path d="M{xe:.1f} {yt:.1f} h{th:.1f} V{yb:.1f} h{-th:.1f} Z" fill="#8F3A14"/>'
    px, py = map(float, pt(.93, .5).split()); o += f'<circle cx="{px:.1f}" cy="{py:.1f}" r="15" fill="{SUN}"/>'
    # Text oben
    l2 = max(0, lo * 2 - 1); l1 = 1 - min(1, lo * 2)     # Schluss: erst Karte weg, dann Titel
    q = 1 - ease((t - T_A[0] + .1) / .15) if t < T_LOOP else l2
    if q > 0:
        o += txt(540, 330, "Deine beste Freundin", 92, "#fff", 800, "middle", q, ID) + txt(540, 434, "will in dein Team.", 92, SUN, 800, "middle", q, ID)
    q = ease((t - T_A[0]) / .2) * (1 - ease((t - T_P) / .2))
    if q > 0:
        o += txt(540, 330, "Was sagst du ihr?", 100, "#fff", 800, "middle", q, ID) + txt(540, 440, "1, 2 oder 3?", 100, SUN, 800, "middle", q, ID)
    q = (1 - ease((t - T_A[0] + .1) / .15)) if t < T_LOOP else l2
    if q > 0:
        o += f'<g opacity="{q:.2f}"><path d="M530 620 L566 690 L600 620 Z" fill="#fff"/><rect x="170" y="500" width="740" height="128" rx="58" fill="#fff"/>' + txt(540, 583, "«Soll ich mich bewerben?»", 56, INK, 800, "middle", 1, ID) + "</g>"
    for j, st in enumerate(T_A):
        en = T_A[j + 1] if j < 2 else T_P
        if st <= t < en:
            p = ease((t - st) / .22); s = .9 + .1 * p
            o += f'<g opacity="{p:.2f}" transform="translate(540 564) scale({s:.3f}) translate(-540 -564)"><rect x="70" y="500" width="940" height="132" rx="66" fill="{CREAM}"/><circle cx="138" cy="566" r="50" fill="{COL[j]}"/>'
            o += txt(138, 592, str(j + 1), 72, "#fff", 800, "middle", 1, ID) + txt(590, 588, ANS[j], 66, COL[j], 800, "middle", 1, ID) + "</g>"
    # Pointe
    a_ = ease((t - T_P - .1) / .25) * (1 - ease((t - T_STEP + .15) / .15))
    if a_ > 0:
        o += txt(540, 400, "Was du ihr rätst,", 100, "#fff", 800, "middle", a_, ID)
        o += txt(540, 516, "gilt auch für dich.", 100, SUN, 800, "middle", a_ * ease((t - T_P - .5) / .25), ID)
    # Schritt für heute
    if t >= T_STEP:
        p = ease((t - T_STEP) / .35); v = p * l1
        o += f'<g opacity="{v:.2f}" transform="translate(0 {60*(1-p):.1f})"><rect x="70" y="300" width="940" height="600" rx="48" fill="{CREAM}"/>'
        o += txt(540, 396, "Diesen Satz heute fertig schreiben:", 46, "#5A6B66", 700, "middle", 1, ID)
        o += txt(540, 510, "«Ich würde sie", 96, INK, 800, "middle", 1, ID) + txt(540, 620, "holen, wenn ...»", 96, DOOR2, 800, "middle", ease((t - T_STEP - .4) / .3), ID)
        z = ease((t - T_STEP - .9) / .9)
        o += f'<path d="M190 712 H{190+700*z:.0f}" stroke="{INK}" stroke-width="6" stroke-linecap="round" opacity=".8"/>'
        if t > T_STEP + .9 and int(t * 2.4) % 2 == 0: o += f'<rect x="{196}" y="650" width="7" height="50" fill="{DOOR2}"/>'
        q = ease((t - T_STEP - 1.5) / .3)
        o += f'<g opacity="{q:.2f}"><rect x="350" y="776" width="380" height="80" rx="40" fill="{GRN}"/>' + txt(540, 830, "Link in der Bio", 40, "#fff", 800, "middle", 1, ID) + "</g></g>"
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BG)
    subprocess.run(["python3", os.path.join(HERE, "..", "music3.py"), str(DUR), "m.wav", "hell", f"{T_P:.2f}"], check=True)
    sr, mu = wavfile.read("m.wav"); mu = mu.astype(float) / 32767
    if mu.ndim == 1: mu = np.stack([mu, mu], 1)
    fx = np.zeros(int(SR * DUR))
    def put(s, at):
        i = int(at * SR); fx[i:i + len(s)] += s[:len(fx) - i]
    put(soft_blip(660, .1, .035), .05); put(soft_blip(660, .1, .035), .22)      # Klopfen
    for k, st in enumerate(T_A): put(soft_blip(740 - 110 * k, .12, .04), st); put(soft_whoosh(.4, .02), st)
    put(soft_whoosh(.5, .025), T_P); put(soft_ping(880, .6, .05), T_P + .5)
    put(page(.14, .04), T_STEP); put(soft_blip(880, .1, .03), T_STEP + 1.5)
    _t88.out = out; _t88.mix(fx, mu, out, NAME)
    os.remove("m.wav"); os.remove(f"{NAME}_stumm.mp4")
    open(f"{out}/{NAME}_voice_lines.txt", "w").write("""t98 Der Türspalt: Sprechtext für eine spätere Stimme (pro Zeile ab Sekunde)
0.0  Deine beste Freundin will in dein Team. Was sagst du?
1.9  Eins: Ja, komm sofort.
3.2  Zwei: Kommt aufs Team an.
4.5  Drei: Tu dir das nicht an.
6.0  Was du ihr rätst, gilt auch für dich.
7.6  Schreib den Satz heute fertig: Ich würde sie holen, wenn ...
""")
    print("ok", out)
