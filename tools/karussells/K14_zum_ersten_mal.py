"""K14 Zum ersten Mal (Mo 28.12.2026 07:30). Nutzen: Routine als Tauschmaterial nutzen, Neues verlangen oder suchen. Argument-Bank Nr. 7 Langeweile (CH, HR-Barometer 2024)."""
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
    'Wann hast du bei der Arbeit zuletzt etwas zum ersten Mal gemacht?\n\nNur den Monat. Folie 2 zeigt, was er dir sagt.',
    'Liegt der Monat über ein Jahr zurück, kannst du deinen Job blind. Das ist kein Fehler. Das ist Tauschmaterial.',
    'In der Schweiz langweilt sich fast ein Viertel der Angestellten mindestens manchmal bei der Arbeit. Vor zehn Jahren: 12 %.',
    'Schreib heute drei Aufgaben auf, die du blind kannst. Zum Beispiel: Inventur, Dienstplan, Monatsabschluss.',
    'Im Januar sagst du: «Eine davon kann ich jemandem beibringen. Darf ich dafür etwas Neues übernehmen?»',
    'Antwort: «Wir brauchen dich dort»? Such Inserate mit dem, was du lernen willst.\n\nLink in der Bio.',
]
NOTES = {3: 'Schweiz, 2032 Befragte. Quelle: HR-Barometer 2024'}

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
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "media", "posts", "K14_zum_ersten_mal")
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
    im.save(f"{out}/gleiswechsel_karussell_zum_ersten_mal_{i}.png")
print("ok")
