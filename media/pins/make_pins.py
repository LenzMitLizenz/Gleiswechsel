from PIL import Image, ImageDraw, ImageFont
import os, sys

W, H = 1080, 1350
FD = "/usr/share/fonts/opentype/inter/"
f_name = ImageFont.truetype(FD + "InterDisplay-Bold.otf", 46)
f_handle = ImageFont.truetype(FD + "InterDisplay-Medium.otf", 38)
f_body = ImageFont.truetype(FD + "InterDisplay-Medium.otf", 66)
f_title = ImageFont.truetype(FD + "InterDisplay-Bold.otf", 118)
f_small = ImageFont.truetype(FD + "InterDisplay-Medium.otf", 28)
GREEN = (46, 107, 74)
RED = (214, 72, 58)
GREY = (140, 140, 140)
THEMES = {
 "gruen": dict(bg=(30, 66, 46), fg=(255, 255, 255), sub=(170, 200, 182), ring=(255, 255, 255)),
 "creme": dict(bg=(244, 240, 232), fg=(22, 37, 28), sub=(120, 125, 118), ring=None),
 "weiss": dict(bg=(255, 255, 255), fg=(15, 20, 25), sub=(115, 120, 125), ring=None),
}
T = THEMES[os.environ.get("THEME", "gruen")]

def avatar(size=130):
    s = size * 4
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse([0, 0, s - 1, s - 1], fill=GREEN)
    lw = int(s * 0.07)
    x0 = int(s * 0.33)
    d.line([(x0, s * 0.24), (x0, s * 0.76)], fill="white", width=lw)
    d.line([(x0, s * 0.56), (s * 0.66, s * 0.24)], fill="white", width=lw)
    d.line([(s * 0.66, s * 0.52), (s * 0.66, s * 0.76)], fill=RED, width=lw)
    return im.resize((size, size), Image.LANCZOS)

def real_avatar(size=130):
    c = Image.open("av_crop.png").convert("RGBA")
    m = Image.new("L", c.size, 0)
    ImageDraw.Draw(m).ellipse([34, 34, 526, 526], fill=255)
    c.putalpha(m)
    return c.resize((size, size), Image.LANCZOS)

AV = real_avatar()

def wrap(text, font, maxw, d):
    lines = []
    for para in text.split("\n"):
        words, cur = para.split(" "), ""
        for w in words:
            t = (cur + " " + w).strip()
            if d.textlength(t, font=font) <= maxw:
                cur = t
            else:
                lines.append(cur); cur = w
        lines.append(cur)
    return lines

def slide(text, idx, total, path):
    im = Image.new("RGB", (W, H), T["bg"])
    d = ImageDraw.Draw(im)
    x, y = 100, 300
    if T["ring"]:
        ImageDraw.Draw(im).ellipse([x - 4, y - 4, x + 134, y + 134], fill=T["ring"])
    im.paste(AV, (x, y), AV)
    d.text((x + 160, y + 22), "Gleiswechsel", font=f_name, fill=T["fg"])
    d.text((x + 160, y + 78), "@gleis.wechsel", font=f_handle, fill=T["sub"])
    ty = y + 210
    if text.startswith("#"):
        title, sub = text[1:].split("|")
        for ln in wrap(title, f_title, W - 2 * x, d):
            d.text((x, ty), ln, font=f_title, fill=T["fg"]); ty += 138
        ty += 30
        d.rectangle([x, ty, x + 120, ty + 12], fill=(214, 72, 58))
        ty += 60
        for ln in wrap(sub, f_body, W - 2 * x, d):
            d.text((x, ty), ln, font=f_body, fill=T["sub"]); ty += 84
        d.text((W - 100, H - 90), f"{idx}/{total}", font=f_small, fill=T["sub"], anchor="ra")
        im.save(path)
        return ty
    for ln in wrap(text, f_body, W - 2 * x, d):
        if ln == "":
            ty += 40; continue
        d.text((x, ty), ln, font=f_body, fill=T["fg"])
        ty += 84
    d.text((W - 100, H - 90), f"{idx}/{total}", font=f_small, fill=T["sub"], anchor="ra")
    im.save(path)
    return ty

PINS = {
 "Pin1_Was_ist_Gleiswechsel": [
  "#Was ist Gleiswechsel?|Kein Zug. Kein Kündigungsaufruf.",
  "Eine Bewegung für Angestellte.\n\nIn jeder Branche: Pflege, Lager, Laden, Büro, Baustelle.",
  "Wir glauben: Angestellt sein ist kein Fehler.\n\nDu musst nicht dein eigenes Ding machen, um zufrieden zu sein.",
  "Aber warte nicht, bis sich etwas von selbst ändert.\n\nDas tut es selten.",
  "Gleis wechseln heisst: deine Lage selbst in die Hand nehmen.\n\nBleiben und verbessern. Oder wechseln.",
  "Folge uns, wenn du nicht mehr warten willst.",
 ],
 "Pin2_Was_wir_wollen": [
  "#Was wir wollen.|Für Angestellte, die nicht mehr warten.",
  "Dass du dich in deinem Job sicher fühlst.\n\nNicht nur bis zur nächsten Reorganisation.",
  "Dass du weisst, was du wert bist.\n\nUnd es im Lohngespräch auch sagst.",
  "Dass du ehrlich einschätzen kannst:\n\nLiegt es am Job oder am Umfeld?",
  "Dass ein Wechsel eine Entscheidung ist.\n\nKeine Flucht.",
  "Wenn einer anfängt, trauen sich andere auch.\n\nFang du an.",
 ],
 "Pin3_Was_dich_erwartet": [
  "#Was dich hier erwartet.|Und wie du einsteigst.",
  "Jeden Tag: was im Arbeitsalltag schiefläuft.\n\nUnd was du dagegen tun kannst.",
  "Selbst-Checks mit echten Zahlen.\n\nDamit du siehst: schlechter Tag oder Muster?",
  "Konkrete Vorbereitung für Lohngespräch, Mitarbeitergespräch und Bewerbung.",
  "Ab 1.1.: die Challenge\n«4 Wochen, 4 Abende».\n\nEin Abend pro Woche für deinen nächsten Schritt.",
  "Kommentiere FAHRKARTE.\n\nDann bist du dabei.",
 ],
}

out = sys.argv[1]
for name, slides in PINS.items():
    for i, t in enumerate(slides, 1):
        p = os.path.join(out, f"{name}_{i}.png")
        bottom = slide(t, i, len(slides), p)
        if bottom > H - 130:
            print("OVERFLOW", p, bottom)
print("done")
