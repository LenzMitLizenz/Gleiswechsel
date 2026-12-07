"""Story-Bild 1080x1920 im Türchen-Stil (dunkelblau, Inter, grüne/rote Akzente).
Aufruf: python3 tools/stories/make_story.py <spec.json>
Spec: {"name":"s_0812_a","kopf":"Mittagsfrage","punkt":"gruen"|"rot",
       "zeilen":["...","*grün","!rot"],"size":96,
       "optionen":[["A","am Pult"],["B","draussen"]],   (optional)
       "fuss":["Antwort per DM: A oder B"]}
Wichtiges liegt zwischen y 250 und 1500 (Story-Sicherheitszone)."""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BG = (16, 36, 62); WHITE = (255, 255, 255); GREEN = (74, 222, 128); RED = (239, 83, 80)
SUB = (201, 211, 223); HDR = (169, 182, 198); BOX = (30, 54, 86); RAIL = (60, 84, 116)
FD = "/usr/share/fonts/opentype/inter/"
def f(n, s): return ImageFont.truetype(FD + n, s)
def tracked(d, x0, y, text, font, fill, track):
    for k, ch in enumerate(text):
        d.text((x0 + d.textlength(text[:k], font=font) + track * k, y), ch, font=font, fill=fill, anchor="ls")
    return d.textlength(text, font=font) + track * (len(text) - 1)
spec = json.load(open(sys.argv[1]))
im = Image.new("RGB", (1080, 1920), BG); d = ImageDraw.Draw(im)
dot = GREEN if spec.get("punkt", "gruen") == "gruen" else RED
d.ellipse((92, 318, 116, 342), fill=dot)
d.text((132, 330), spec.get("kopf", "Gleiswechsel"), font=f("Inter-SemiBold.otf", 36), fill=HDR, anchor="lm")
size = spec.get("size", 96); fh = f("InterDisplay-Bold.otf", size); y = 470 + int(size * 0.75)
for z in spec["zeilen"]:
    col = GREEN if z.startswith("*") else (RED if z.startswith("!") else WHITE)
    w = tracked(d, 92, y, z.lstrip("*!"), fh, col, -size * 0.035); assert w <= 900, (z, w)
    y += int(size * 1.1)
y += 40
for buchst, txt in spec.get("optionen", []):
    d.rounded_rectangle((92, y, 988, y + 130), radius=28, fill=BOX)
    d.text((150, y + 65), buchst, font=f("InterDisplay-Bold.otf", 64), fill=GREEN, anchor="lm")
    d.text((240, y + 65), txt, font=f("Inter-SemiBold.otf", 52), fill=WHITE, anchor="lm")
    y += 160
y += 20
for s in spec.get("fuss", []):
    d.text((94, y + 40), s, font=f("Inter-Medium.otf", 46), fill=SUB, anchor="ls"); y += 66
assert y < 1500, y
# Gleis unten als Wiedererkennung
for x in range(0, 1080, 40): d.rectangle((x + 20, 1640, x + 32, 1720), fill=(34, 56, 86))
d.rectangle((0, 1655, 1080, 1661), fill=RAIL); d.rectangle((0, 1700, 1080, 1706), fill=RAIL)
out = os.path.join(ROOT, "media/stories", spec["name"] + ".png"); im.save(out); print("ok", out)
