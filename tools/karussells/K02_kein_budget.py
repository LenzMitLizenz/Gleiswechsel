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
    "«Wenn der Chef ‹kein Budget› sagt, ist das Lohngespräch vorbei.»\n→ falsch.\n\nDas verlängert nur, bis du merkst:",
    "1) ‹Kein Budget› heisst oft nur: nicht jetzt. Deine Frage darauf: «Ab wann dann?»",
    "2) Lass dir das Datum der nächsten Lohnrunde nennen. Und halt es schriftlich fest.",
    "3) Frag, was du bis dahin zeigen musst, damit es reicht. Dann hast du einen Plan statt einen Trost.",
    "4) Lohn ist nicht der einzige Hebel. Weiterbildung oder Pensum kannst du separat verhandeln.",
    "5) Zweimal ‹kein Budget› ohne Datum ist auch eine Antwort. Auf die Frage, ob du bleiben willst.",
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
    d.ellipse((0, 0, s - 1, s - 1), fill=(22, 92, 60))
    # two rails switching: simple track switch mark
    lw = s // 16
    c = (245, 245, 245)
    d.line((s * 0.30, s * 0.80, s * 0.30, s * 0.22), fill=c, width=lw)
    d.line((s * 0.30, s * 0.62, s * 0.70, s * 0.22), fill=c, width=lw)
    d.line((s * 0.70, s * 0.80, s * 0.70, s * 0.50), fill=(220, 70, 60), width=lw)
    return im.resize((size, size), Image.LANCZOS)

AV = avatar(180)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "media", "posts", "K02_kein_budget")
os.makedirs(out, exist_ok=True)
for i, text in enumerate(SLIDES, 1):
    im = Image.new("RGB", (W, H), (0, 0, 0))
    d = ImageDraw.Draw(im)
    x0 = 80
    lines = wrap(d, text, body_f, W - 2 * x0)
    lh = 104
    body_h = len(lines) * lh
    head_h = 180
    gap = 70
    top = (H - (head_h + gap + body_h)) // 2 if i == 1 else 400
    im.paste(AV, (x0, top), AV)
    d.text((x0 + 215, top + 38), "Gleiswechsel", font=name_f, fill=(245, 245, 245))
    d.text((x0 + 215, top + 112), "@gleis.wechsel", font=handle_f, fill=(140, 140, 145))
    y = top + head_h + gap
    for ln in lines:
        d.text((x0, y), ln, font=body_f, fill=(236, 236, 236))
        y += lh
    d.text((W - 120, H - 70), f"{i}/6", font=small_f, fill=(90, 90, 95))
    im.save(f"{out}/gleiswechsel_karussell_kein_budget_{i}.png")
print("ok")
