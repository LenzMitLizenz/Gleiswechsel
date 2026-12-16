"""K07 Launch-Karussell 1.1.2027 (ersetzt K03). Nutzen: die Rückfrage «Was genau?» an die Person, die an Silvester «alles anders» gesagt hat.
Kritiker 15.12. umgesetzt: wörtlicher Satz auf Folie 1, Schritt für heute vor der Challenge, kein «falsch», keine «Begleitung».
Ohne Preis: CHF 190 nennt K05 am 3.1. (offener Punkt Claude-Pro-Abo). Folie 5 sagt «Heute startet», darum nur am 1.1."""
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
    "«2027 wird im Job alles anders.»\n\nWer hat das an Silvester bei euch gesagt? Schick dieser Person heute zwei Wörter: «Was genau?»",
    "1) Ein guter Vorsatz lässt sich nachzählen: «Dreimal pro Woche gehe ich pünktlich nach Hause.»",
    "2) Schreib dazu, wer das entscheidet. Mit dieser Person redest du im Januar. Nicht nur mit der Kaffeerunde.",
    "3) Dein erster Satz im Januar: «Ich möchte dreimal pro Woche pünktlich gehen. Wie bekommen wir das hin?»",
    "4) Heute startet unsere Challenge «4 Wochen, 4 Abende»: ein Abend pro Woche für deinen nächsten Schritt.",
    "5) Gründungsplatz: Wir richten Gleiswechsel mit dir im Video-Call ein. Zur Warteliste: Link in der Bio.",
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

BG = (12, 44, 32)  # Dunkelgrün wie die Pins
AV = avatar(180)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "media", "posts", "K07_launch_was_genau")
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
    d.text((x0 + 215, top + 112), "@gleis.wechsel", font=handle_f, fill=(150, 178, 162))
    y = top + head_h + gap
    assert y + body_h <= H - 90, f"Überlauf Folie {i}"
    for ln in lines:
        d.text((x0, y), ln, font=body_f, fill=(236, 236, 236))
        y += lh
    d.text((W - 120, H - 70), f"{i}/6", font=small_f, fill=(110, 140, 124))
    im.save(f"{out}/gleiswechsel_karussell_launch_was_genau_{i}.png")
print("ok")
