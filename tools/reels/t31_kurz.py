"""t31 Wie lange dauert «kurz»? Wiedererkennung/Humor (B), Look V5 Datensatz (Orange/Schwarz/Weiss).
Zähler zählen hoch, Balken wachsen. Alle Werte sind erfundene Beispielwerte und so beschriftet.
Ohne Ton (Musik wird beim Posten gewählt). Aufruf: python3 t31_kurz.py [zielordner]"""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t31_kurz"; DUR = 15.0
O = "#FF7A1A"; K = "#141414"; WH = "#FFFFFF"; CR = "#FFE3CC"
# (Start, Label, Minuten, Anzeige-Funktion)
def hm(m): return f"{int(m)} Min." if m < 60 else f"{int(m // 60)} Std. {int(m % 60):02d}"
ROWS = [(2.0, "«Kurze Frage»", 47, hm),
        (4.0, "«Kurzes Meeting»", 75, hm),
        (6.0, "«Kurz noch was»", 150, lambda m: f"bis {17 + int((m + 0) // 60)}:{int(m % 60):02d}" if m < 150 else "bis 19:30"),
        (8.0, "«Kurze Pause»", 4, hm)]
MAXM = 150

def draw(t):
    o = ""
    o += txt(540, 330, "Wie lange dauert", 84, K, 900, "middle", 1, "Inter Display")
    o += txt(540, 540, "«KURZ»?", 190, WH, 400, "middle", 1, "Anton")
    if t >= 1.0: o += show(t, 1.0, 540, 610, "Messwerte aus dem Büroalltag (Beispiel, gefühlt)", 30, K, 600, "middle")
    for i, (st, lab, m, f) in enumerate(ROWS):
        if t < st: continue
        y = 720 + i * 160
        p = ease((t - st) / 1.2)
        cur = m * p
        o += show(t, st, 80, y, lab, 50, K, 800, "start", "Inter Display", .25)
        w = 920 * (cur / MAXM)
        col = WH if i < 3 else K
        o += f'<rect x="80" y="{y + 25}" width="920" height="64" rx="10" fill="{CR}" opacity=".35"/>'
        o += f'<rect x="80" y="{y + 25}" width="{max(8, w):.0f}" height="64" rx="10" fill="{col}"/>'
        val = f(cur) if i != 2 else ("bis " + f"{17 + int((cur + 0) // 60)}:{int(cur % 60):02d}")
        if i == 2: val = "bis " + f"{17 + int(cur // 60)}:{int(cur % 60):02d}"
        o += txt(1000, y, val, 50, K if i < 3 else WH, 900, "end", ease((t - st) / .25), "Inter Display")
    if t >= 10.0:
        a = ease((t - 10.0) / .35)
        o += f'<rect x="60" y="1305" width="960" height="140" rx="24" fill="{K}" opacity="{a:.2f}"/>'
        o += show(t, 10.0, 540, 1374, "Nur die Pause ist wirklich kurz.", 50, WH, 900, "middle", "Inter Display")
        o += show(t, 11.6, 540, 1424, "Schick das der Person, die immer «kurz» sagt.", 36, O, 700, "middle")
    o += txt(540, 1520, "@gleis.wechsel", 36, K, 600, "middle")
    return o

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, O)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
