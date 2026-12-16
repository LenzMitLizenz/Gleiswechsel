"""K08 Launch-Karussell 2.1.2027 (ersetzt K04). Nutzen: die Frage «Was müsste sich ändern, damit du gern bleibst?» und der Satz fürs Gespräch.
Kritiker 15.12. umgesetzt: Frage auf Folie 1, dann aufschreiben, eine Antwort auswählen, Satz sagen; kein «keine Zeit», kein «falsch».
Schwarz, weil K07 (1.1.) und K05 (3.1.) dunkelgrün sind."""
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
    "«Was müsste sich ändern, damit du gern bleibst?»\n\nDas fragt die Firma oft erst, wenn du kündigst. Frag dich heute.",
    "1) Schreib drei Antworten auf, nur für dich. Zum Beispiel: «Nicht mehr jede Woche einspringen.»",
    "2) Kreis eine Antwort ein. Die, bei der du sagen würdest: Dann bleibe ich gern.",
    "3) Sag im nächsten Gespräch: «Ich möchte gern bleiben. Dafür brauche ich einen fixen freien Tag.»",
    "4) Kommt ein Ja, hast du etwas verbessert. Kommt ein Nein, weisst du, woran du bist.",
    "5) Ein Abend pro Woche, vier Wochen lang: unsere Challenge «4 Wochen, 4 Abende». Zur Warteliste: Link in der Bio.",
]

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

BG = (0, 0, 0)  # Schwarz
AV = avatar(180)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "media", "posts", "K08_launch_gern_bleiben")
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
    d.text((x0 + 215, top + 112), "@gleis.wechsel", font=handle_f, fill=(140, 140, 140))
    y = top + head_h + gap
    assert y + body_h <= H - 90, f"Überlauf Folie {i}"
    for ln in lines:
        d.text((x0, y), ln, font=body_f, fill=(236, 236, 236))
        y += lh
    d.text((W - 120, H - 70), f"{i}/6", font=small_f, fill=(110, 110, 110))
    im.save(f"{out}/gleiswechsel_karussell_launch_gern_bleiben_{i}.png")
print("ok")
