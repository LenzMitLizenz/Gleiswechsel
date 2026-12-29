# Gleiswechsel Corporate Design, Stand 29.12.2026 (Branding von Michael). Baut Folien als HTML und rendert PNG.
# Aufruf: python3 gw_design.py  (Beispiele nach ./out). Braucht playwright mit Chromium und die Schrift Inter.
# Bilder und die Schrift Parkinsans liegen in ../assets (Originale der Webseite, Pull Request 237).
import base64, html, os
NIGHT, WHITE, LIGHT, MUTED, GREEN = "#0B1437", "#FFFFFF", "#EEF3FF", "#CDD7FF", "#35E06A"
INK2, BRAND = "#49567F", "#2A4BFF"          # Nebentext auf hell, Enzianblau
RAIL, DOT = "#3A4A8C", "#26336B"            # stilles Gleis und inaktive Punkte auf Nachtblau (Arbeitswerte)
SIZE = {"karussell": (1080, 1350), "bildpost": (1080, 1350), "reel": (1080, 1920)}
ASSETS = os.environ.get("GW_ASSETS", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets"))  # Bilder nicht ins Repo, Pfad per GW_ASSETS
SKY = {"morgen": "linear-gradient(180deg,#b3ceff 0%,#d3e2ff 34%,#eff0fa 60%,#fff4ea 100%)",
       "nacht": "linear-gradient(180deg,#0b1437 0,#152061 48%,#37408f 78%,#5d5aa8 100%)",
       "enzian": BRAND, "luft": LIGHT, "nachtblau": NIGHT}
DARK = {"nacht", "enzian", "nachtblau"}
PFIFF = ("calm", "go", "head", "read", "search", "stop", "think", "wave")

def data(name):
    mime = "font/ttf" if name.endswith("ttf") else "image/webp"
    with open(os.path.join(ASSETS, name), "rb") as f:
        return f"data:{mime};base64,{base64.b64encode(f.read()).decode()}"

# Das Logo, unverändert aus der Webseite (brand.tsx): drei Zeichnungen, je kleiner, desto weniger Schwellen.
_T = {
 "small": ("M39.25 33V25.5a6.5 6.5 0 0 1 6.5-6.5h8.5a6.5 6.5 0 0 1 6.5 6.5V33", 9, (12,30,76,56,13), "M-14 70H22C53.36 70 46.64 44 78 44H114", (40,25.5,12), (7.4,30), ((13.25,70,0),(33.47,68.52,-16.39),(50,57,-46.53),(66.53,45.48,-16.39),(86.75,44,0))),
 "medium": ("M39.25 34V27.1a6.5 6.5 0 0 1 6.5-6.5h8.5a6.5 6.5 0 0 1 6.5 6.5V34", 8.2, (13.5,31,73,54,12.5), "M-14 70.5H22C53.36 70.5 46.64 43.5 78 43.5H114", (35,21.6,10), (6.5,26.4), ((11.25,70.5,0),(28.45,70.07,-8.17),(43.99,63.08,-40.77),(56.01,50.92,-40.77),(71.55,43.93,-8.17),(88.75,43.5,0))),
 "large": ("M39.25 35V28.75a6.5 6.5 0 0 1 6.5-6.5h8.5a6.5 6.5 0 0 1 6.5 6.5V35", 7.5, (15,32,70,52,12), "M-14 71H22C53.36 71 46.64 43 78 43H114", (30.6,18.2,8.2), (5.8,22.8), ((-3.75,71,0),(10.75,71,0),(25.37,70.88,-4.04),(39.31,66.78,-30.95),(50,57,-48.65),(60.69,47.22,-30.95),(74.63,43.12,-4.04),(89.25,43,0),(103.75,43,0))),
}
def logo(size):
    handle, sw, (x, y, w, h, rx), line, widths, (sx, sy), at = _T["small" if size <= 28 else "medium" if size <= 60 else "large"]
    rails = "".join(f'<path d="{line}" stroke="{c}" stroke-width="{b}"/>' for c, b in zip((BRAND, GREEN, BRAND), widths))
    ties = "".join(f'<rect x="{-sx/2}" y="{-sy/2}" width="{sx}" height="{sy}" transform="translate({a} {b}) rotate({r})"/>' for a, b, r in at)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 100 100" style="border-radius:27%;overflow:hidden;flex:none"><rect width="100" height="100" fill="{BRAND}"/>'
            f'<path d="{handle}" fill="none" stroke="#fff" stroke-width="{sw}"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="#fff"/><g fill="none">{rails}</g><g fill="{GREEN}">{ties}</g></svg>')

def mark(t, ok=True):
    """*Wort* wird Signalgrün: nur auf Nachtblau oder Nacht, höchstens einmal pro Fläche."""
    a = html.escape(t).split("*")
    if len(a) == 1: return a[0]
    assert len(a) == 3, "höchstens ein grünes Wort pro Fläche"
    assert ok, "grüne Schrift nur auf Nachtblau"
    return f'{a[0]}<span style="color:{GREEN}">{a[1]}</span>{a[2]}'

def head(seite="", sub=MUTED, s=60):
    return (f'<div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:18px">{logo(s)}<b class="k" style="font-size:38px;letter-spacing:-.045em">Gleiswechsel</b></div>'
            f'<span style="font-size:32px;font-weight:600;color:{sub}">{seite}</span></div>')

def tal(grund, hoehe):
    """Alpental aus den Originalbildern, unten angeschnitten. Nur zu Morgen oder Nacht."""
    n = "night" if grund == "nacht" else "hero"
    w = round(hoehe * 2.2)
    return (f'<img src="{data(n + "-mountains.webp")}" style="position:absolute;z-index:-2;left:50%;transform:translateX(-50%);bottom:{round(hoehe*.56)}px;width:{max(1180, round(w*.78))}px">'
            f'<img src="{data(n + "-land.webp")}" style="position:absolute;z-index:-1;right:-{round(w*.03)}px;bottom:0;height:{hoehe}px">')

def pfiff(haltung, hoehe=620, rechts=60, unten=0):
    """Höchstens einmal pro Fläche, nie mit Ton, nicht umfärben oder verzerren."""
    assert haltung in PFIFF, PFIFF
    return f'<img src="{data("pfiff-" + haltung + ".webp")}" style="position:absolute;z-index:-1;right:{rechts}px;bottom:{unten}px;height:{hoehe}px">'

def page(fmt, body, grund="luft", pad="84px 84px"):
    w, h = SIZE[fmt]
    return (f'<!doctype html><meta charset="utf-8"><style>@font-face{{font-family:Parkinsans;src:url({data("parkinsans.ttf")});font-weight:300 800}}*{{box-sizing:border-box;margin:0}}'
            f'body{{width:{w}px;height:{h}px;position:relative;isolation:isolate;overflow:hidden;padding:{pad};background:{SKY[grund]};color:{WHITE if grund in DARK else NIGHT};font-family:Inter,sans-serif}}'
            f'h1,.k{{font-family:Parkinsans,sans-serif;font-weight:800}}h1{{letter-spacing:-.035em;line-height:1.04;text-wrap:balance}}</style>{body}')

def p(t, size, color="inherit", extra=""):
    return f'<p style="font-size:{size}px;font-weight:400;line-height:1.36;color:{color};{extra}">{html.escape(t)}</p>'

def h1(t, size, grund, extra=""):
    return f'<h1 style="font-size:{size}px;{extra}">{mark(t, grund in ("nacht", "nachtblau"))}</h1>'

def nebentext(grund):  # Nebelblau ist auf Enzianblau zu schwach (4.2), dort Weiss
    return WHITE if grund == "enzian" else MUTED if grund in DARK else NIGHT if grund == "morgen" else INK2

def knopf(t):
    return f'<div class="k" style="display:inline-block;background:{GREEN};color:{NIGHT};padding:26px 46px 28px;border-radius:99px;font-size:46px;font-weight:700;letter-spacing:-.02em">{html.escape(t)}</div>'

def quelle_(t, grund):
    return p("Quelle: " + t, 28, nebentext(grund), "position:absolute;left:84px;right:84px;bottom:64px") if t else ""

def deckblatt(titel, unter="", seite="1 / 6", grund="morgen", fmt="karussell", figur=""):
    """Titelfläche mit Alpental (morgen, nacht) oder mit Pfiff (figur='wave')."""
    bild = pfiff(figur) if figur else tal(grund, 640) if grund in ("morgen", "nacht") else ""
    return page(fmt, head(seite, nebentext(grund)) + h1(titel, 116, grund, "margin-top:64px") + (p(unter, 42, nebentext(grund), "margin-top:30px") if unter else "") + bild, grund)

def inhalt(satz, seite, zusatz="", quelle="", karte=""):
    """Helle Inhaltsfolie. karte = Text zum Abschreiben auf weisser Fläche."""
    b = head(seite, INK2) + h1(satz, 100, "luft", "margin-top:120px")
    if zusatz: b += p(zusatz, 44, INK2, "margin-top:44px")
    if karte: b += f'<div style="background:#fff;border-radius:40px;padding:50px 54px;margin-top:56px">{p(karte, 44)}</div>'
    return page("karussell", b + quelle_(quelle, "luft"))

def schluss(titel, unter, cta="", seite="6 / 6", grund="nacht"):
    return page("karussell", head(seite, nebentext(grund)) + h1(titel, 112, grund, "margin-top:64px") + p(unter, 44, nebentext(grund), "margin-top:32px") + (f'<div style="margin-top:44px">{knopf(cta)}</div>' if cta else "") + (tal(grund, 520) if grund in ("morgen", "nacht") else ""), grund)

def bildpost_satz(satz, unter="", grund="nacht", figur=""):
    return deckblatt(satz, unter, "", grund, "bildpost", figur)

def bildpost_zahl(n, satz, frage, quelle):
    dots = "".join(f'<i style="aspect-ratio:1;border-radius:50%;background:{GREEN if i < n else DOT}"></i>' for i in range(100))
    return page("bildpost", head() + f'<div style="display:flex;gap:60px;align-items:center;margin-top:70px"><p class="k" style="font-size:230px;line-height:.9;letter-spacing:-.05em;color:{GREEN};flex:1">{n}&nbsp;%</p><div style="width:400px;display:grid;grid-template-columns:repeat(10,1fr);gap:11px">{dots}</div></div>'
                + h1(satz, 100, "nachtblau", "margin-top:70px") + p(frage, 44, MUTED, "margin-top:36px") + quelle_(quelle, "nachtblau"), "nachtblau")

def reel_titel(titel, unter="", grund="nacht", figur=""):
    """Text zwischen y 300 und 1250, seitlich mindestens 65 px, oben rechts frei (Reel-Zeichen im Raster)."""
    bild = pfiff(figur, 760, 90, 330) if figur else tal(grund, 900) if grund in ("morgen", "nacht") else ""
    return page("reel", head("", nebentext(grund), 68) + h1(titel, 124, grund, "margin-top:50px") + (p(unter, 50, nebentext(grund), "margin-top:34px") if unter else "") + bild, grund, pad="300px 84px 0")

def render(pages, out="out"):
    from playwright.sync_api import sync_playwright
    os.makedirs(out, exist_ok=True)
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for name, (fmt, doc) in pages.items():
            w, h = SIZE[fmt]; t = b.new_page(viewport={"width": w, "height": h}); t.set_content(doc); t.evaluate("document.fonts.ready")
            grenze = 1250 if fmt == "reel" else h - 56
            over = t.evaluate(f"[...document.querySelectorAll('h1,p,b,.k')].some(e=>{{const r=e.getBoundingClientRect();return r.right>innerWidth-60||r.bottom>{grenze}||e.scrollWidth>e.clientWidth+2&&e.tagName!='B'}})")
            font = t.evaluate("document.fonts.check('800 100px Parkinsans')")
            if over: print("ÜBERLAUF:", name)
            if not font: print("SCHRIFT FEHLT:", name)
            t.screenshot(path=f"{out}/{name}.png"); t.close()
        b.close()

if __name__ == "__main__":
    K, B, R = "karussell", "bildpost", "reel"
    render({
        "1_deckblatt_morgen": (K, deckblatt("Nachfragen ohne Bauchweh.", "Ein Satz reicht.")),
        "2_inhalt": (K, inhalt("Zwei Wochen keine Antwort?", "2 / 6", "So kannst du nachfragen:", karte="«Vor zwei Wochen habe ich mich bei Ihnen beworben. Die Stelle interessiert mich weiterhin sehr. Können Sie mir sagen, wie es weitergeht?»")),
        "3_inhalt_quelle": (K, inhalt("Wann hast du zuletzt mehr verdient, ohne danach zu fragen?", "3 / 6", "Ich weiss es nicht mehr.", "Randstad Arbeitsbarometer 2025, Deutschland")),
        "4_schluss_nacht": (K, schluss("Alles einsteigen, bitte.", "Vier Wochen, fünf Personen.", "Fahrkarte sichern")),
        "5_bildpost_satz": (B, bildpost_satz("«Ich steig *irgendwann* um.»", "Und wann ist irgendwann?")),
        "6_bildpost_zahl": (B, bildpost_zahl(8, "der Angestellten in der Schweiz sind wirklich dabei.", "Gehörst du dazu?", "Gallup 2026, Schweiz")),
        "7_pfiff": (B, bildpost_satz("Zeit für einen Gleiswechsel.", grund="morgen", figur="wave")),
        "8_reel_nacht": (R, reel_titel("Dein freier Tag. 6:40 klingelt das Telefon.")),
        "9_enzian": (B, bildpost_satz("Du gibst alles. Seit 3 Jahren.", "Was hat sich verändert?", grund="enzian", figur="think")),
    })
