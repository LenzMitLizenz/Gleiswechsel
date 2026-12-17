"""K10 Dein Datum (Sa 26.12.2026 07:30). Nutzen: in fünf Folien den frühesten ersten Arbeitstag in einem neuen Job ausrechnen.
Fristen und Zustellung geprüft am 17.12.2026: SECO, https://www.seco.admin.ch/de/faq-kuendigung (Seite gelesen), gleich auf https://ch.ch/de/kundigung-arbeitsvertrag.
Gesetzliche Fristen nach der Probezeit, wenn Vertrag und GAV nichts anderes sagen. Keine Rechtsberatung, keine Aufforderung zu kündigen.
Dunkelgrün, weil K09 (25.12.) schwarz ist."""
from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1080, 1350
F = "/usr/share/fonts/opentype/inter/"
name_f = ImageFont.truetype(F + "InterDisplay-Bold.otf", 62)
handle_f = ImageFont.truetype(F + "InterDisplay-Medium.otf", 50)
body_f = ImageFont.truetype(F + "InterDisplay-Medium.otf", 84)
mono_f = ImageFont.truetype(F + "InterDisplay-Bold.otf", 56)
small_f = ImageFont.truetype(F + "InterDisplay-Medium.otf", 30)

SLIDES = [
    "«Ich komme da eh nicht so schnell weg.»\n\nWie schnell genau? Ab Folie 2 rechnest du dein Datum aus.",
    "Such in deinem Arbeitsvertrag das Wort «Kündigungsfrist». Daneben steht deine Zahl. Sonst schau im GAV nach.",
    "Nichts gefunden? Dann gilt nach der Probezeit:\n\n1. Jahr: 1 Monat\n2. bis 9. Jahr: 2 Monate\nab 10. Jahr: 3 Monate",
    "Beispiel: 2 Monate Frist. Die Kündigung kommt im Januar an. Letzter Tag: 31. März. Neuer Job: ab 1. April.",
    "Noch Ferien offen? Frag, ob du sie am Schluss nehmen kannst. Dann liegen zwischen zwei Jobs ein paar freie Tage.",
    "Schreib dein Datum auf. Du musst nichts damit machen. Aber jetzt kennst du es.\n\nLink in der Bio.",
]
NOTES = {3: "Schweiz, jeweils auf Monatsende. Quelle: SECO, FAQ Kündigung", 4: "Es zählt, wann sie ankommt, nicht der Poststempel. Quelle: SECO"}

def wrap(draw, text, font, maxw):
    lines = []
    for para in text.split("\n"):
        if para == "":
            lines.append("")
            continue
        cur = ""
        for w in para.split(" "):
            t = (cur + " " + w).strip()
            if draw.textlength(t, font=font) <= maxw:
                cur = t
            else:
                lines.append(cur)
                cur = w
        lines.append(cur)
    return lines

def avatar(size):
    s = size * 4
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse((0, 0, s - 1, s - 1), fill=(236, 236, 236))
    d.ellipse((s//40, s//40, s - 1 - s//40, s - 1 - s//40), fill=(22, 92, 60))
    # two rails switching: simple track switch mark
    lw = s // 16
    c = (245, 245, 245)
    d.line((s * 0.30, s * 0.80, s * 0.30, s * 0.22), fill=c, width=lw)
    d.line((s * 0.30, s * 0.62, s * 0.70, s * 0.22), fill=c, width=lw)
    d.line((s * 0.70, s * 0.80, s * 0.70, s * 0.50), fill=(220, 70, 60), width=lw)
    return im.resize((size, size), Image.LANCZOS)

BG = (12, 44, 32)  # Dunkelgrün #0C2C20
AV = avatar(180)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "media", "posts", "K10_dein_datum")
os.makedirs(out, exist_ok=True)
for i, text in enumerate(SLIDES, 1):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    x0 = 80
    lines = wrap(d, text, body_f, W - 2 * x0)
    lh = 104
    body_h = len(lines) * lh
    head_h = 180
    gap = 70
    top = (H - (head_h + gap + body_h)) // 2 if i == 1 else 290
    im.paste(AV, (x0, top), AV)
    d.text((x0 + 215, top + 38), "Gleiswechsel", font=name_f, fill=(245, 245, 245))
    d.text((x0 + 215, top + 112), "@gleis.wechsel", font=handle_f, fill=(160, 180, 170))
    y = top + head_h + gap
    assert y + body_h <= H - 90, f"Überlauf Folie {i}"
    for ln in lines:
        d.text((x0, y), ln, font=body_f, fill=(236, 236, 236))
        y += lh
    d.text((W - 120, H - 70), f"{i}/6", font=small_f, fill=(140, 165, 152))
    if i in NOTES:
        d.text((x0, H - 120), NOTES[i], font=small_f, fill=(170, 192, 181))
    im.save(f"{out}/gleiswechsel_karussell_dein_datum_{i}.png")
print("ok")
