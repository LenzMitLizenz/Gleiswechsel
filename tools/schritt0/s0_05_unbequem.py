# Schritt 0: Entscheiden, Karussell 05 "Unbequem oder falsch?" (7 Slides, 1080x1440)
# Aufruf aus dem Repo-Root: python3 tools/schritt0/s0_05_unbequem.py
import subprocess, html, os
W, H = 1080, 1440
N = 7
OUT = "media/schritt0/s0_05_unbequem"
BG = "#EFE6D6"; INK = "#1E1A17"; MUT = "#7A6E62"; RUST = "#B3401E"; TEAL = "#1F6F68"; CARD = "#E3D7C3"

def e(s): return html.escape(s)
def T(x, y, s, fs, c=INK, w=700, a="start", fam="Inter", op=1):
    return f'<text xml:space="preserve" x="{x}" y="{y}" font-family="{fam}" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}" opacity="{op}">{e(s)}</text>'
def L(x, y, arr, fs, c=INK, w=700, gap=1.3, fam="Inter"):
    return "".join(T(x, y + i * fs * gap, l, fs, c, w, "start", fam) for i, l in enumerate(arr))
def gauge(step):
    # Skala unten: links UNBEQUEM, rechts FALSCH, Zeiger wandert als Fortschritt
    o = f'<line x1="80" y1="1270" x2="1000" y2="1270" stroke="{INK}" stroke-width="3" opacity="0.25"/>'
    for k in range(N):
        x = 80 + 920 * k / (N - 1)
        o += f'<line x1="{x:.0f}" y1="1258" x2="{x:.0f}" y2="1282" stroke="{INK}" stroke-width="3" opacity="0.3"/>'
    x = 80 + 920 * (step - 1) / (N - 1)
    o += f'<polygon points="{x-16:.0f},1236 {x+16:.0f},1236 {x:.0f},1262" fill="{RUST}"/>'
    return o
def foot(n, swipe=True):
    o = gauge(n) + T(80, 1360, "@gleis.wechsel", 30, MUT, 600) + T(540, 1360, f"{n}/{N}", 30, MUT, 600, "middle")
    if swipe: o += T(1000, 1360, "Wischen →", 30, MUT, 700, "end")
    return o
def tag(x, y, s, c):
    return f'<rect x="{x}" y="{y}" width="{len(s)*19+40}" height="56" rx="6" fill="{c}"/>' + T(x + 20, y + 38, s, 30, BG, 800)
def save(i, body):
    os.makedirs(OUT, exist_ok=True)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{BG}"/>{body}</svg>'
    p = f"{OUT}/s{i}.svg"; open(p, "w").write(svg)
    subprocess.run(["rsvg-convert", "-w", str(W), "-h", str(H), p, "-o", f"{OUT}/unbequem_{i}.png"], check=True)
    os.remove(p)
def frage(i, nummer, zeilen, hilfe, karten=None):
    b = tag(80, 150, f"FRAGE {nummer} VON 3", RUST)
    b += L(80, 330, zeilen, 68, INK, 800, 1.2, "Inter Display")
    y = 330 + len(zeilen) * 68 * 1.2 + 30
    b += L(80, y, hilfe, 38, MUT, 600, 1.35)
    y += len(hilfe) * 38 * 1.35 + 40
    for kopf, text, c in (karten or []):
        h = 95 + len(text) * 50
        b += f'<rect x="80" y="{y:.0f}" width="920" height="{h}" rx="10" fill="{CARD}"/>'
        b += f'<rect x="80" y="{y:.0f}" width="14" height="{h}" rx="4" fill="{c}"/>'
        b += T(130, y + 62, kopf, 42, c, 900) + L(130, y + 118, text, 38, INK, 600, 1.3)
        y += h + 25
    b += foot(i); save(i, b)

# 1 Hook
b = tag(80, 150, "SCHRITT 0: ENTSCHEIDEN", INK)
b += T(80, 420, "DER RICHTIGE", 150, INK, 400, "start", "Anton")
b += T(80, 580, "SCHRITT FÜHLT", 150, INK, 400, "start", "Anton")
b += T(80, 740, "SICH OFT", 150, INK, 400, "start", "Anton")
b += T(80, 900, "FALSCH AN.", 150, RUST, 400, "start", "Anton")
b += L(80, 1030, ["3 Fragen, ob es Angst ist", "oder ein echtes Nein."], 46, MUT, 700)
b += foot(1); save(1, b)

# 2 Warum
b = T(80, 300, "UNBEQUEM", 130, TEAL, 400, "start", "Anton")
b += T(80, 430, "IST NICHT", 90, INK, 400, "start", "Anton")
b += T(80, 580, "FALSCH.", 130, RUST, 400, "start", "Anton")
b += L(80, 720, ["Am Anfang fühlen sich beide", "gleich an: Herzklopfen, Ausreden,", "«vielleicht nächstes Jahr»."], 44, INK, 600, 1.35)
b += f'<rect x="80" y="930" width="920" height="200" rx="10" fill="{CARD}"/>'
b += L(120, 1010, ["Heute Abend, 10 Minuten, Papier.", "Denk an den Schritt, den du aufschiebst."], 40, INK, 700, 1.4)
b += foot(2); save(2, b)

# 3 bis 5 Fragen
frage(3, 1, ["Wenn es sicher", "klappen würde:", "Würde ich es tun?"],
      ["Bewerbung, Gespräch, Kündigung,", "Weiterbildung. Was auch immer es ist."],
      [("JA", ["Dann ist es unbequem. Du hast", "Angst vor dem Weg, nicht vor dem Ziel."], TEAL),
       ("NEIN", ["Dann ist es vielleicht falsch.", "Das Ziel passt nicht zu dir."], RUST)])
frage(4, 2, ["Was ist das Schlimmste,", "das realistisch", "passiert?"],
      ["Links aufschreiben. Rechts daneben:", "«Was würde ich dann tun?»"],
      [("MEISTENS", ["steht rechts etwas Lösbares.", "Dann war es Angst, kein Grund."], TEAL),
       ("MANCHMAL", ["steht da etwas, das du nicht", "tragen kannst. Das ist ein echtes Nein."], RUST)])
frage(5, 3, ["Was kostet mich", "das Bleiben?"],
      ["Schreib 3 Dinge auf, die du jeden", "Monat bezahlst. Nicht in Franken."],
      [("ZUM BEISPIEL", ["Sonntagabende. Laune zu Hause.", "Die Frage «Was wäre wenn?»"], INK),
       ("WICHTIG", ["Bleiben kann richtig sein.", "Aber auch Bleiben ist eine Entscheidung."], TEAL)])

# 6 Auswertung
b = T(80, 230, "DEINE AUSWERTUNG", 96, INK, 400, "start", "Anton")
cards = [("UNBEQUEM", ["Ja bei Frage 1, Lösbares bei Frage 2:", "Mach den kleinsten Schritt in 48 h.", "Zum Beispiel eine Person fragen,", "wie sie gewechselt hat."], TEAL),
         ("FALSCH", ["Nein bei Frage 1 oder ein echtes Nein", "bei Frage 2: Kein Versagen.", "Ein gutes Nein spart dir ein Jahr."], RUST)]
y = 320
for kopf, text, c in cards:
    h = 90 + len(text) * 52
    b += f'<rect x="80" y="{y}" width="920" height="{h}" rx="10" fill="{CARD}"/>'
    b += f'<rect x="80" y="{y}" width="14" height="{h}" rx="4" fill="{c}"/>'
    b += T(130, y + 70, kopf, 48, c, 900) + L(130, y + 130, text, 38, INK, 600, 1.35)
    y += h + 30
b += L(80, 1120, ["Fühlt sich jeder Schritt bedrohlich an,", "nicht nur dieser? Dann sprich mit einer Fachperson."], 32, MUT, 600)
b += foot(6); save(6, b)

# 7 CTA
b = L(80, 300, ["Schick das jemandem,", "der seit Monaten", "«ja, aber» sagt."], 76, INK, 800, 1.2, "Inter Display")
b += T(80, 650, "Nicht als Druck. Als 10 Minuten Klarheit.", 42, MUT, 600)
b += f'<line x1="80" y1="740" x2="1000" y2="740" stroke="{INK}" stroke-width="2" opacity="0.3"/>'
b += L(80, 850, ["Wenn du entschieden hast,", "hilft dir Gleiswechsel", "bei der Bewerbung."], 52, INK, 700)
b += T(80, 1120, "Kommentiere FAHRKARTE", 64, RUST, 900, "start", "Inter Display")
b += foot(7, False); save(7, b)
