# Schritt 0: Entscheiden, Karussell 01 "Der Energie-Check" (6 Slides, 1080x1440)
# Aufruf aus dem Repo-Root: python3 tools/schritt0/s0_01_energiecheck.py
import subprocess, html, os
W, H = 1080, 1440
OUT = "media/schritt0/s0_01_energiecheck"
BG = "#13241D"; F = "#F2EBDD"; MUT = "#9FB3A8"; UP = "#7BE0A1"; DOWN = "#FF8A65"; NEU = "#C9C2B2"; CARD = "#1D3329"

def e(s): return html.escape(s)
def T(x, y, s, fs, c=F, w=700, a="start", fam="Inter", op=1):
    return f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}" opacity="{op}">{e(s)}</text>'
def L(x, y, arr, fs, c=F, w=700, gap=1.3, fam="Inter"):
    return "".join(T(x, y + i * fs * gap, l, fs, c, w, "start", fam) for i, l in enumerate(arr))
def foot(n, swipe=True):
    o = T(80, 1350, "@gleis.wechsel", 30, MUT, 600) + T(540, 1350, f"{n}/6", 30, MUT, 600, "middle")
    if swipe: o += T(1000, 1350, "Wischen →", 30, MUT, 700, "end")
    return o
def tag(x, y, s, c):
    return f'<rect x="{x}" y="{y}" width="{len(s)*19+40}" height="56" rx="28" fill="none" stroke="{c}" stroke-width="3"/>' + T(x + 20, y + 38, s, 30, c, 700)
def save(i, body):
    os.makedirs(OUT, exist_ok=True)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{BG}"/>{body}</svg>'
    p = f"{OUT}/s{i}.svg"; open(p, "w").write(svg)
    subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H), p, "-o", f"{OUT}/energiecheck_{i}.png"], check=True)
    os.remove(p)

# 1 Hook
b = tag(80, 150, "SCHRITT 0: ENTSCHEIDEN", UP)
b += L(80, 360, ["Du weisst, dass", "etwas nicht stimmt.", "Aber nicht, was."], 76, F, 800, 1.2, "Inter Display")
b += T(80, 760, "DER ENERGIE-", 130, UP, 400, "start", "Anton")
b += T(80, 900, "CHECK", 130, UP, 400, "start", "Anton")
b += L(80, 1040, ["5 Abende. 2 Minuten pro Abend.", "Danach weisst du mehr als nach", "2 Jahren Grübeln."], 44, MUT, 600)
b += foot(1); save(1, b)

# 2 Die Übung
b = T(80, 230, "DIE ÜBUNG", 96, F, 400, "start", "Anton")
b += L(80, 330, ["Jeden Abend schreibst du auf,", "was du heute gemacht hast.", "Jede Tätigkeit bekommt ein Zeichen:"], 44, F, 600)
rows = [("▲", "gibt mir Energie", UP), ("▼", "zieht mir Energie ab", DOWN), ("●", "neutral, egal", NEU)]
y = 540
for sym, txt, c in rows:
    b += f'<rect x="80" y="{y}" width="920" height="150" rx="24" fill="{CARD}"/>'
    b += T(170, y + 105, sym, 80, c, 700, "middle", "DejaVu Sans") + T(260, y + 95, txt, 54, c, 800)
    y += 180
b += L(80, 1130, ["Nicht nachdenken. Bauchgefühl."], 44, MUT, 600)
b += foot(2); save(2, b)

# 3 Beispiel
b = T(80, 230, "SO SIEHT DAS AUS", 96, F, 400, "start", "Anton")
b += T(80, 300, "Beispiel, erfunden. Ein Dienstag:", 40, MUT, 600)
ex = [("Kundin ein Problem erklärt", "▲", UP), ("Neue Präsentation gebaut", "▲", UP), ("Status-Meeting, 3. Mal", "▼", DOWN),
      ("Reporting abgetippt", "▼", DOWN), ("Mails sortiert", "●", NEU), ("Neue Kollegin eingearbeitet", "▲", UP)]
y = 390
for txt, sym, c in ex:
    b += f'<rect x="80" y="{y}" width="920" height="120" rx="20" fill="{CARD}"/>'
    b += T(120, y + 76, txt, 44, F, 700) + T(940, y + 84, sym, 60, c, 700, "middle", "DejaVu Sans")
    y += 140
b += foot(3); save(3, b)

# 4 Nach 5 Tagen: 3 Fragen
b = T(80, 230, "NACH 5 TAGEN", 96, F, 400, "start", "Anton")
b += T(80, 300, "3 Fragen an deine Liste:", 44, MUT, 600)
qs = [("1", ["Welche ▲ kommen immer wieder?", "Dort liegen deine Stärken."]),
      ("2", ["Ist beim ▼ die Aufgabe das", "Problem, oder die Leute drumherum?"]),
      ("3", ["Wie viel Prozent deiner Woche", "ist ▲? Schätz es ehrlich."])]
y = 400
for n, ls in qs:
    b += f'<rect x="80" y="{y}" width="920" height="250" rx="24" fill="{CARD}"/>'
    b += T(140, y + 150, n, 110, UP, 400, "middle", "Anton")
    b += L(220, y + 100, ls, 42, F, 700, 1.35)
    y += 280
b += foot(4); save(4, b)

# 5 Die ehrliche Unterscheidung
b = T(80, 230, "EHRLICH SEIN", 96, F, 400, "start", "Anton")
cases = [("Die Aufgabe ist falsch.", "Dann brauchst du einen anderen Job.", DOWN),
         ("Das Umfeld ist falsch.", "Dann vielleicht nur ein anderes Team.", DOWN),
         ("Alles okay, nur bequem.", "Sicherer Lohn ist ein echter Grund.", UP)]
y = 320
for h, s, c in cases:
    b += f'<rect x="80" y="{y}" width="920" height="200" rx="24" fill="{CARD}"/>'
    b += f'<rect x="80" y="{y}" width="14" height="200" rx="7" fill="{c}"/>'
    b += T(130, y + 85, h, 50, c, 800) + T(130, y + 150, s, 40, F, 600)
    y += 225
b += L(80, 1080, ["Keins davon ist Versagen. Nur nicht", "wissen, welches es ist, kostet Jahre."], 42, F, 700)
b += L(80, 1220, ["Erschöpft dich alles, auch am Wochenende?", "Dann sprich mit einer Fachperson."], 34, MUT, 600)
b += foot(5); save(5, b)

# 6 CTA
b = L(80, 300, ["Schick das jemandem,", "der seit 2 Jahren sagt,", "er kündigt bald."], 72, F, 800, 1.2, "Inter Display")
b += T(80, 650, "Und speichere es für Sonntagabend.", 44, MUT, 600)
b += f'<line x1="80" y1="740" x2="1000" y2="740" stroke="{MUT}" stroke-width="2" opacity="0.5"/>'
b += L(80, 850, ["Wenn du entschieden hast,", "hilft dir Gleiswechsel", "bei der Bewerbung."], 52, F, 700)
b += T(80, 1120, "Kommentiere FAHRKARTE", 64, UP, 900, "start", "Inter Display")
b += foot(6, False); save(6, b)
