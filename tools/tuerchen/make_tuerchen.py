"""Türchen-Karussell (1080x1350, 5 Folien) im Stil von Türchen 1 bis 7.
Aufruf: python3 tools/tuerchen/make_tuerchen.py <spec.json>
Spec: {"nr":8,"farbe":"gruen"|"rot","ordner":"T08_13-12","folien":[{"zeilen":["...","*gelb/gruen"],"sub":["..."]},...]}
Zeilen mit * am Anfang werden grün, mit ! rot gesetzt. Hintergrund/Gleis werden aus Türchen 6 (grün) bzw. 7 (rot) übernommen."""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BG = (16, 36, 62); WHITE = (255, 255, 255); GREEN = (74, 222, 128); RED = (239, 83, 80)
SUB = (201, 211, 223); HDR = (169, 182, 198); CNT = (118, 133, 153)
FD = "/usr/share/fonts/opentype/inter/"
def f(name, size): return ImageFont.truetype(FD + name, size)
def tracked(d, xy, text, font, fill, track):
    """Text mit engerer Laufweite (track in px pro Zeichen, negativ = enger), Kerning bleibt erhalten."""
    x0, y = xy
    for k, ch in enumerate(text):
        x = x0 + d.textlength(text[:k], font=font) + track * k
        d.text((x, y), ch, font=font, fill=fill, anchor="ls")
    return d.textlength(text, font=font) + track * (len(text) - 1)
spec = json.load(open(sys.argv[1]))
tpl = "T06_11-12/tuerchen6" if spec["farbe"] == "gruen" else "T07_12-12/tuerchen7"
dot = GREEN if spec["farbe"] == "gruen" else RED
label = f"Türchen {spec['nr']} · " + ("Grünes Signal" if spec["farbe"] == "gruen" else "Rotes Signal")
out = os.path.join(ROOT, "media/tuerchen", spec["ordner"]); os.makedirs(out, exist_ok=True)
n = len(spec["folien"])
for i, fo in enumerate(spec["folien"], 1):
    base = Image.open(os.path.join(ROOT, "media/tuerchen", f"{tpl}_folie{min(i,5) if i==n else 1}.png")).convert("RGB")
    if i == n: base = Image.open(os.path.join(ROOT, "media/tuerchen", f"{tpl}_folie5.png")).convert("RGB")
    im = base.copy(); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 1080, 990), fill=BG)
    # Kopfzeile
    d.ellipse((92, 128, 116, 152), fill=dot)
    d.text((132, 140), label, font=f("Inter-SemiBold.otf", 34), fill=HDR, anchor="lm")
    d.text((988, 140), f"{i}/{n}", font=f("Inter-Medium.otf", 30), fill=CNT, anchor="rm")
    size = fo.get("size", 100); fh = f("InterDisplay-Bold.otf", size); lh = int(size * 1.08)
    y = 330 + int(size * 0.75)
    for z in fo["zeilen"]:
        col = GREEN if z.startswith("*") else (RED if z.startswith("!") else WHITE)
        z = z.lstrip("*!")
        w = tracked(d, (92, y), z, fh, col, -size * 0.035)
        assert w <= 900, (i, z, w)
        y += lh
    y += 20
    fs = f("Inter-Medium.otf", 44)
    for s in fo.get("sub", []):
        d.text((94, y + 30), s, font=fs, fill=SUB, anchor="ls"); y += 62
    assert y < 1080, (i, y)
    im.save(os.path.join(out, f"tuerchen{spec['nr']}_folie{i}.png"))
print("ok", out)
