# Schritt 0: Entscheiden, Karussell 09 "Kündigen ist kein Plan" (7 Slides, 1080x1440)
# Aufruf aus dem Repo-Root: python3 tools/schritt0/s0_09_keinplan.py
import subprocess, html, os
W, H = 1080, 1440
N = 7
OUT = "media/schritt0/s0_09_keinplan"
BG = "#D8C3A0"; INK = "#1F1A14"; MUT = "#5E4F3C"; RED = "#C2382A"; GRN = "#2E6B45"; CARD = "#EBDDC4"

def e(s): return html.escape(s)
def T(x, y, s, fs, c=INK, w=700, a="start", fam="Inter", op=1):
    return f'<text xml:space="preserve" x="{x}" y="{y}" font-family="{fam}" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}" opacity="{op}">{e(s)}</text>'
def L(x, y, arr, fs, c=INK, w=700, gap=1.3, fam="Inter"):
    return "".join(T(x, y + i * fs * gap, l, fs, c, w, "start", fam) for i, l in enumerate(arr))
def boxes(done):
    # Drei Kästchen unten als Fortschritt: abgehakt, sobald die Frage behandelt ist
    o = ""
    for k in range(3):
        x = 80 + k * 90
        o += f'<rect x="{x}" y="1230" width="56" height="56" rx="6" fill="none" stroke="{INK}" stroke-width="4"/>'
        if k < done:
            o += f'<polyline points="{x+10},{1258} {x+24},{1274} {x+48},{1240}" fill="none" stroke="{RED}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
    return o
def foot(n, done, swipe=True):
    o = boxes(done) + T(80, 1360, "@gleis.wechsel", 30, MUT, 600) + T(540, 1360, f"{n}/{N}", 30, MUT, 600, "middle")
    if swipe: o += T(1000, 1360, "Wischen →", 30, MUT, 700, "end")
    return o
def tag(x, y, s, c):
    return f'<rect x="{x}" y="{y}" width="{len(s)*19+40}" height="56" rx="6" fill="{c}"/>' + T(x + 20, y + 38, s, 30, CARD, 800)
def save(i, body):
    os.makedirs(OUT, exist_ok=True)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{BG}"/>{body}</svg>'
    p = f"{OUT}/s{i}.svg"; open(p, "w").write(svg)
    subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H), p, "-o", f"{OUT}/keinplan_{i}.png"], check=True)
    os.remove(p)
def karten(y, items, fs=38):
    o = ""
    for kopf, text, c in items:
        h = 95 + len(text) * fs * 1.32
        o += f'<rect x="80" y="{y:.0f}" width="920" height="{h:.0f}" rx="10" fill="{CARD}"/>'
        o += f'<rect x="80" y="{y:.0f}" width="14" height="{h:.0f}" rx="4" fill="{c}"/>'
        o += T(130, y + 62, kopf, 40, c, 900) + L(130, y + 118, text, fs, INK, 600, 1.32)
        y += h + 25
    return o, y
def frage(i, nummer, zeilen, hilfe, items):
    b = tag(80, 150, f"FRAGE {nummer} VON 3", RED)
    b += L(80, 320, zeilen, 68, INK, 800, 1.2, "Inter Display")
    y = 320 + len(zeilen) * 68 * 1.2 + 20
    b += L(80, y, hilfe, 38, MUT, 600, 1.35)
    y += len(hilfe) * 38 * 1.35 + 35
    k, _ = karten(y, items)
    b += k + foot(i, nummer); save(i, b)

# 1 Hook
b = tag(80, 150, "SCHRITT 0: ENTSCHEIDEN", INK)
b += T(80, 440, "KÜNDIGEN", 190, INK, 400, "start", "Anton")
b += T(80, 640, "IST KEIN", 190, INK, 400, "start", "Anton")
b += T(80, 840, "PLAN.", 190, RED, 400, "start", "Anton")
b += L(80, 980, ["Es ist der letzte Schritt.", "Diese 3 Fragen kommen vorher."], 48, MUT, 700)
b += foot(1, 0); save(1, b)

# 2 Warum
b = L(80, 300, ["Die Kündigung im Kopf", "ist schnell geschrieben."], 64, INK, 800, 1.2, "Inter Display")
b += L(80, 520, ["Meist an einem schlechten Tag.", "Und meist ohne Antwort darauf,", "was am Montag danach kommt."], 44, INK, 600, 1.35)
b += f'<rect x="80" y="800" width="920" height="210" rx="10" fill="{CARD}"/>'
b += L(120, 880, ["Heute Abend, 15 Minuten, ein Zettel.", "Drei Fragen. Abhaken, was klar ist."], 40, INK, 700, 1.45)
b += foot(2, 0); save(2, b)

# 3 bis 5 Fragen
frage(3, 1, ["Wovon weg?", "Wohin hin?"],
      ["Vervollständige beide Sätze:", "«Ich will weg von ___.»", "«Ich will hin zu ___.»"],
      [("BEIDE SÄTZE GEHEN", ["Du hast eine Richtung.", "Haken setzen."], GRN),
       ("NUR DER ERSTE GEHT", ["Du weisst, was du nicht willst.", "Noch nicht, was du willst.", "Dann zuerst suchen, nicht kündigen."], RED)])
frage(4, 2, ["Wie viele Monate", "trägst du?"],
      ["Fixkosten pro Monat aufschreiben.", "Erspartes geteilt durch Fixkosten", "ergibt deine Monate."],
      [("SCHAU AUCH NACH", ["Deine Kündigungsfrist im Vertrag.", "Wer selbst kündigt, bekommt oft", "erst später Taggeld. Frag beim RAV."], RED),
       ("FAUSTREGEL", ["Je weniger Monate, desto eher gilt:", "erst der neue Vertrag, dann kündigen."], GRN)])
frage(5, 3, ["Was kannst du testen,", "ohne zu kündigen?"],
      ["Bevor du springst, prüf den Boden."],
      [("ZUM BEISPIEL", ["Ein Kaffee mit jemandem aus dem", "Beruf, der dich reizt. Ein Schnuppertag.", "Ein Abendkurs. Ein internes Projekt."], GRN),
       ("WARUM", ["Wer testet, entscheidet mit Erfahrung.", "Wer nur kündigt, entscheidet mit Wut."], RED)])

# 6 Auswertung
b = T(80, 230, "DEIN ZETTEL", 110, INK, 400, "start", "Anton")
k, y = karten(320, [
    ("3 HAKEN", ["Dann ist Kündigen kein Sprung mehr.", "Sondern ein Schritt mit Plan."], GRN),
    ("1 ODER 2 HAKEN", ["Nicht weiter grübeln. Die offene", "Frage ist dein Auftrag für diese Woche.", "Ein Termin, eine Rechnung, ein Kaffee."], RED),
    ("BLEIBEN", ["ist auch erlaubt. Wenn die Fragen", "zeigen, dass es nicht der Job ist."], INK)])
b += k
b += L(80, 1110, ["Kannst du gerade einfach nicht mehr? Das ist", "keine Planungsfrage. Sprich mit einer Fachperson."], 32, MUT, 600)
b += foot(6, 3); save(6, b)

# 7 CTA
b = L(80, 300, ["Schick das jemandem,", "der morgen kündigen", "will."], 76, INK, 800, 1.2, "Inter Display")
b += L(80, 600, ["Nicht, um ihn aufzuhalten.", "Damit er gut landet."], 44, MUT, 600, 1.35)
b += f'<line x1="80" y1="740" x2="1000" y2="740" stroke="{INK}" stroke-width="2" opacity="0.3"/>'
b += L(80, 850, ["Wenn du entschieden hast,", "hilft dir Gleiswechsel", "bei der Bewerbung."], 52, INK, 700)
b += T(80, 1120, "Kommentiere FAHRKARTE", 64, RED, 900, "start", "Inter Display")
b += foot(7, 3, False); save(7, b)
