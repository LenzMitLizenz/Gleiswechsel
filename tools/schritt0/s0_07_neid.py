# Schritt 0: Entscheiden, Karussell 07 "Dein Neid weiss mehr als dein Lebenslauf" (7 Slides, 1080x1440)
# Aufruf aus dem Repo-Root: python3 tools/schritt0/s0_07_neid.py
import subprocess, html, os, math
W, H = 1080, 1440
N = 7
OUT = "media/schritt0/s0_07_neid"
BG = "#1B1E24"; INK = "#F2F0EA"; MUT = "#9BA0A8"; LIME = "#C8F03C"; CARD = "#272B33"; PINK = "#FF7A8A"

def e(s): return html.escape(s)
def T(x, y, s, fs, c=INK, w=700, a="start", fam="Inter", op=1):
    return f'<text xml:space="preserve" x="{x}" y="{y}" font-family="{fam}" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}" opacity="{op}">{e(s)}</text>'
def L(x, y, arr, fs, c=INK, w=700, gap=1.3, fam="Inter"):
    return "".join(T(x, y + i * fs * gap, l, fs, c, w, "start", fam) for i, l in enumerate(arr))
def kompass(step):
    # Kompass unten rechts: Nadel dreht sich pro Slide weiter, auf Slide 7 zeigt sie nach oben
    cx, cy, r = 1000, 1240, 34
    o = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{MUT}" stroke-width="3" opacity="0.6"/>'
    ang = math.radians(-150 + 150 * (step - 1) / (N - 1))
    dx, dy = math.sin(ang) * (r - 8), -math.cos(ang) * (r - 8)
    o += f'<line x1="{cx-dx:.1f}" y1="{cy-dy:.1f}" x2="{cx+dx:.1f}" y2="{cy+dy:.1f}" stroke="{LIME}" stroke-width="6" stroke-linecap="round"/>'
    o += f'<circle cx="{cx}" cy="{cy}" r="5" fill="{INK}"/>'
    return o
def foot(n, swipe=True):
    o = kompass(n) + T(80, 1360, "@gleis.wechsel", 30, MUT, 600) + T(540, 1360, f"{n}/{N}", 30, MUT, 600, "middle")
    if swipe: o += T(1000, 1360, "Wischen →", 30, MUT, 700, "end")
    return o
def tag(x, y, s, c, tc=BG):
    return f'<rect x="{x}" y="{y}" width="{len(s)*19+40}" height="56" rx="6" fill="{c}"/>' + T(x + 20, y + 38, s, 30, tc, 800)
def save(i, body):
    os.makedirs(OUT, exist_ok=True)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{BG}"/>{body}</svg>'
    p = f"{OUT}/s{i}.svg"; open(p, "w").write(svg)
    subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H), p, "-o", f"{OUT}/neid_{i}.png"], check=True)
    os.remove(p)
def karten(y, items, fs=38):
    o = ""
    for kopf, text, c in items:
        h = 90 + len(text) * fs * 1.32
        o += f'<rect x="80" y="{y:.0f}" width="920" height="{h:.0f}" rx="10" fill="{CARD}"/>'
        o += f'<rect x="80" y="{y:.0f}" width="12" height="{h:.0f}" rx="4" fill="{c}"/>'
        o += T(124, y + 62, kopf, 40, c, 900) + L(124, y + 116, text, fs, INK, 600, 1.32)
        y += h + 22
    return o, y

# 1 Hook
b = tag(80, 150, "SCHRITT 0: ENTSCHEIDEN", LIME)
b += T(80, 420, "DEIN NEID", 160, INK, 400, "start", "Anton")
b += T(80, 590, "WEISS MEHR", 160, INK, 400, "start", "Anton")
b += T(80, 760, "ALS DEIN", 160, INK, 400, "start", "Anton")
b += T(80, 930, "LEBENSLAUF.", 160, LIME, 400, "start", "Anton")
b += L(80, 1060, ["Eine Übung für heute Abend.", "10 Minuten, ein Zettel, ein Stift."], 46, MUT, 700)
b += foot(1); save(1, b)

# 2 Schritt 1
b = tag(80, 150, "SCHRITT 1 VON 4", LIME)
b += L(80, 330, ["Schreib 3 Menschen", "auf, deren Arbeitsalltag", "dich kurz neidisch macht."], 64, INK, 800, 1.2, "Inter Display")
b += L(80, 600, ["Kollegin, Schulfreund, jemand", "aus dem Netz. Spontan, nicht lange", "überlegen. Der erste Stich zählt."], 40, MUT, 600, 1.35)
k, _ = karten(820, [("WICHTIG", ["Neid ist hier kein schlechtes Gefühl.", "Er ist ein Messgerät. Er zeigt,", "was dir fehlt."], LIME)])
b += k + foot(2); save(2, b)

# 3 Schritt 2
b = tag(80, 150, "SCHRITT 2 VON 4", LIME)
b += L(80, 330, ["Was genau", "beneidest du?"], 72, INK, 800, 1.2, "Inter Display")
b += L(80, 520, ["Pro Person ein Kreuz, auch mehrere:"], 40, MUT, 600)
k, _ = karten(580, [("A  INHALT", ["Was sie den ganzen Tag macht."], LIME),
                    ("B  FREIHEIT", ["Wann, wo und wie sie arbeitet."], LIME),
                    ("C  LEUTE", ["Mit wem sie arbeitet."], LIME),
                    ("D  LOHN UND STATUS", ["Was sie verdient, wie sie gesehen wird."], PINK)])
b += k + foot(3); save(3, b)

# 4 Schritt 3 Lesehilfe
b = tag(80, 150, "SCHRITT 3 VON 4", LIME)
b += L(80, 320, ["Zähl die Kreuze."], 72, INK, 800, 1.2, "Inter Display")
k, yend = karten(400, [("MEISTENS A", ["Die Aufgabe passt nicht zu dir.", "Das löst kein neues Büro."], LIME),
                    ("MEISTENS B ODER C", ["Es ist das Umfeld. Manchmal reicht", "ein anderes Team, nicht ein neuer Beruf."], LIME),
                    ("MEISTENS D", ["Es geht um Geld und Anerkennung.", "Das kannst du auch intern ansprechen,", "bevor du kündigst."], PINK)])
b += k + L(80, yend + 50, ["Gleichstand? Fang mit dem Buchstaben an,", "der beim Lesen am meisten zwickt."], 36, MUT, 600, 1.35)
b += foot(4); save(4, b)

# 5 Schritt 4 ehrliche Frage
b = tag(80, 150, "SCHRITT 4 VON 4", LIME)
b += L(80, 330, ["Würdest du auch", "ihre schlechten Tage", "nehmen?"], 72, INK, 800, 1.2, "Inter Display")
b += L(80, 620, ["Den Stress, die Unsicherheit,", "die langweiligen Dienstage."], 40, MUT, 600, 1.35)
k, _ = karten(780, [("JA", ["Dann ist es ein echter Hinweis.", "Nimm ihn ernst."], LIME),
                    ("NEIN", ["Dann beneidest du das Foto, nicht", "den Job. Auch gut zu wissen."], PINK)])
b += k + foot(5); save(5, b)

# 6 Kompass-Satz
b = T(80, 260, "DEIN KOMPASS", 110, LIME, 400, "start", "Anton")
b += L(80, 380, ["Fass alles in einem Satz zusammen:"], 40, MUT, 600)
b += f'<rect x="80" y="430" width="920" height="300" rx="12" fill="{CARD}"/>'
b += L(124, 530, ["«Ich suche mehr ________", "und weniger ________.»"], 56, INK, 800, 1.5, "Inter Display")
b += L(80, 840, ["Kleinster Schritt in 7 Tagen:", "Frag eine der 3 Personen,", "wie ihr Dienstag wirklich aussieht."], 46, INK, 700, 1.35)
b += L(80, 1100, ["Kein Vergleich, wer besser ist.", "Nur: Was davon willst du auch?"], 36, MUT, 600, 1.35)
b += foot(6); save(6, b)

# 7 CTA
b = L(80, 300, ["Schick das der Person,", "die du gerade", "beneidest."], 76, INK, 800, 1.2, "Inter Display")
b += T(80, 650, "Und frag sie nach ihrem Dienstag.", 42, MUT, 600)
b += f'<line x1="80" y1="740" x2="1000" y2="740" stroke="{INK}" stroke-width="2" opacity="0.3"/>'
b += L(80, 850, ["Wenn du entschieden hast,", "hilft dir Gleiswechsel", "bei der Bewerbung."], 52, INK, 700)
b += T(80, 1120, "Kommentiere FAHRKARTE", 64, LIME, 900, "start", "Inter Display")
b += foot(7, False); save(7, b)
