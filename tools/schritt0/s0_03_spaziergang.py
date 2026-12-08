# Schritt 0: Entscheiden, Karussell 03 "Der 3-Fragen-Spaziergang" (7 Slides, 1080x1440)
# Aufruf aus dem Repo-Root: python3 tools/schritt0/s0_03_spaziergang.py
import subprocess, html, os
W, H = 1080, 1440
N = 7
OUT = "media/schritt0/s0_03_spaziergang"
BG = "#141A2E"; F = "#F4EEDF"; MUT = "#9AA3BF"; LAMP = "#FFD36E"; CARD = "#1F2742"; ROSE = "#FF9A8B"

def e(s): return html.escape(s)
def T(x, y, s, fs, c=F, w=700, a="start", fam="Inter", op=1):
    return f'<text xml:space="preserve" x="{x}" y="{y}" font-family="{fam}" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}" opacity="{op}">{e(s)}</text>'
def L(x, y, arr, fs, c=F, w=700, gap=1.3, fam="Inter"):
    return "".join(T(x, y + i * fs * gap, l, fs, c, w, "start", fam) for i, l in enumerate(arr))
def path(step):
    # gepunkteter Weg unten, Laternen-Punkt zeigt Fortschritt
    o = f'<line x1="80" y1="1270" x2="1000" y2="1270" stroke="{MUT}" stroke-width="4" stroke-dasharray="4 22" stroke-linecap="round" opacity="0.6"/>'
    x = 80 + (920 * (step - 1) / (N - 1))
    o += f'<circle cx="{x:.0f}" cy="1270" r="26" fill="{LAMP}" opacity="0.18"/><circle cx="{x:.0f}" cy="1270" r="12" fill="{LAMP}"/>'
    return o
def foot(n, swipe=True):
    o = path(n) + T(80, 1360, "@gleis.wechsel", 30, MUT, 600) + T(540, 1360, f"{n}/{N}", 30, MUT, 600, "middle")
    if swipe: o += T(1000, 1360, "Wischen →", 30, MUT, 700, "end")
    return o
def tag(x, y, s, c):
    return f'<rect x="{x}" y="{y}" width="{len(s)*19+40}" height="56" rx="28" fill="none" stroke="{c}" stroke-width="3"/>' + T(x + 20, y + 38, s, 30, c, 700)
def glow():
    return f'<defs><radialGradient id="g" cx="0.85" cy="0.08" r="0.6"><stop offset="0" stop-color="{LAMP}" stop-opacity="0.22"/><stop offset="1" stop-color="{LAMP}" stop-opacity="0"/></radialGradient></defs><rect width="{W}" height="{H}" fill="url(#g)"/>'
def save(i, body):
    os.makedirs(OUT, exist_ok=True)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{BG}"/>{glow()}{body}</svg>'
    p = f"{OUT}/s{i}.svg"; open(p, "w").write(svg)
    subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H), p, "-o", f"{OUT}/spaziergang_{i}.png"], check=True)
    os.remove(p)
def frage(i, minute, nummer, zeilen, worum, hilfe):
    b = tag(80, 150, minute, LAMP)
    b += T(80, 400, f"FRAGE {nummer}", 120, LAMP, 400, "start", "Anton")
    b += L(80, 530, zeilen, 64, F, 800, 1.22, "Inter Display")
    y = 530 + len(zeilen) * 64 * 1.22 + 60
    b += f'<rect x="80" y="{y:.0f}" width="920" height="{90 + len(hilfe)*56}" rx="24" fill="{CARD}"/>'
    b += T(120, y + 70, worum, 34, LAMP, 700) + L(120, y + 130, hilfe, 40, F, 600, 1.4)
    b += foot(i); save(i, b)

# 1 Hook
b = tag(80, 150, "SCHRITT 0: ENTSCHEIDEN", LAMP)
b += L(80, 360, ["Geh heute Abend", "30 Minuten raus.", "Nimm nur 3 Fragen mit."], 74, F, 800, 1.2, "Inter Display")
b += T(80, 760, "DER 3-FRAGEN-", 128, LAMP, 400, "start", "Anton")
b += T(80, 900, "SPAZIERGANG", 128, LAMP, 400, "start", "Anton")
b += L(80, 1040, ["Für alle, die spüren, dass etwas", "nicht stimmt, aber noch nicht suchen."], 42, MUT, 600)
b += foot(1); save(1, b)

# 2 Regeln
b = T(80, 230, "DIE REGELN", 96, F, 400, "start", "Anton")
rules = [("Allein.", "Keine Begleitung, kein Hund, der zieht."),
         ("Ohne Kopfhörer.", "Kein Podcast denkt für dich."),
         ("10 Minuten pro Frage.", "Nicht zur nächsten springen."),
         ("Keine Lösung suchen.", "Nur ehrlich antworten.")]
y = 320
for h, s in rules:
    b += f'<rect x="80" y="{y}" width="920" height="190" rx="24" fill="{CARD}"/>'
    b += f'<circle cx="140" cy="{y+95}" r="14" fill="{LAMP}"/>'
    b += T(190, y + 85, h, 52, F, 800) + T(190, y + 145, s, 38, MUT, 600)
    y += 215
b += foot(2); save(2, b)

# 3 bis 5 Fragen
frage(3, "MINUTE 0 BIS 10", 1,
      ["Wann habe ich mich", "in den letzten 4 Wochen", "bei der Arbeit lebendig", "gefühlt?"],
      "WORUM ES GEHT: DEINE STÄRKEN",
      ["Ein konkreter Moment, kein Gefühl.", "Was hast du da genau gemacht?"])
frage(4, "MINUTE 10 BIS 20", 2,
      ["Was genau will ich", "nicht mehr?"],
      "WORUM ES GEHT: EHRLICH UNTERSCHEIDEN",
      ["A  die Aufgabe selbst", "B  die Leute, das Umfeld", "C  eigentlich nichts. Wechseln", "    ist nur unbequem."])
frage(5, "MINUTE 20 BIS 30", 3,
      ["Ich bin in einem Jahr", "noch genau hier.", "Ist das okay?"],
      "WORUM ES GEHT: DEINE ENTSCHEIDUNG",
      ["Achte auf die erste Reaktion", "im Körper, nicht auf die", "Argumente danach."])

# 6 Danach
b = T(80, 230, "ZU HAUSE", 96, F, 400, "start", "Anton")
b += L(80, 320, ["Pro Frage genau einen Satz", "aufschreiben. Mehr nicht."], 46, F, 700)
reads = [("Frage 1 hat dich überrascht?", "Dort liegt eine Stärke, die dein Job nicht nutzt.", LAMP),
         ("Bei Frage 2 war es A oder B?", "Das ist ein echter Grund. Kein Jammern.", LAMP),
         ("Bei Frage 2 war es C?", "Auch okay. Sicherheit ist ein Wert. Nur wähl sie bewusst.", ROSE)]
y = 470
for h, s, c in reads:
    b += f'<rect x="80" y="{y}" width="920" height="200" rx="24" fill="{CARD}"/>'
    b += f'<rect x="80" y="{y}" width="14" height="200" rx="7" fill="{c}"/>'
    b += T(130, y + 80, h, 44, c, 800)
    words = s.split(" "); l1, l2 = [], []
    for w_ in words:
        (l1 if len(" ".join(l1 + [w_])) <= 27 and not l2 else l2).append(w_)
    b += L(130, y + 135, [" ".join(l1), " ".join(l2)], 36, F, 600, 1.3)
    y += 225
b += L(80, 1180, ["Fühlt sich jeder Tag schwer an, nicht nur der Job?", "Dann sprich mit einer Fachperson."], 32, MUT, 600)
b += foot(6); save(6, b)

# 7 CTA
b = L(80, 300, ["Schick das der Person,", "mit der du sonst", "spazieren gehst."], 72, F, 800, 1.2, "Inter Display")
b += T(80, 650, "Ihr geht trotzdem allein. Danach redet ihr.", 44, MUT, 600)
b += f'<line x1="80" y1="740" x2="1000" y2="740" stroke="{MUT}" stroke-width="2" opacity="0.5"/>'
b += L(80, 850, ["Wenn du entschieden hast,", "hilft dir Gleiswechsel", "bei der Bewerbung."], 52, F, 700)
b += T(80, 1120, "Kommentiere FAHRKARTE", 64, LAMP, 900, "start", "Inter Display")
b += foot(7, False); save(7, b)
