# Gleiswechsel Corporate Design, Variante B. Baut Folien als HTML und rendert PNG.
# Aufruf: python3 gw_design.py  (Beispiele nach ./out). Braucht playwright mit Chromium und die Schrift Inter.
import html, os
NIGHT, WHITE, LIGHT, MUTED, GREEN = "#0B1A2E", "#FFFFFF", "#EEF2F6", "#A9BCD0", "#39E06A"
INK2, RAIL, DOT = "#4D5F78", "#33465F", "#24364F"   # Nebentext auf hell, totes Gleis, inaktive Punkte
SIZE = {"karussell": (1080, 1350), "bildpost": (1080, 1080), "reel": (1080, 1920)}

LOGO = '''<svg width="{s}" height="{s}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#0B1A2E" stroke="#39E06A" stroke-width="5"/><path d="M42 12V88M54 12V88" stroke="#5B6F8C" stroke-width="3"/><path d="M38 22H58M38 32H58M38 42H58M38 52H58M38 62H58M38 72H58M38 82H58" stroke="#33465F" stroke-width="3"/><path d="M48 72C50 52 62 40 74 22" fill="none" stroke="#39E06A" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="72" r="3.5" fill="#FFF"/></svg>'''

def weiche(bottom, x=540):
    """Erkennungszeichen: Gleis-Linie, die abzweigt. Nur auf Nachtblau."""
    c = f"C{x+160} 150 {x+220} 36 1080 36"
    return f'''<svg style="position:absolute;left:0;bottom:{bottom}px" width="1080" height="180" viewBox="0 0 1080 180"><defs><filter id="g" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs><path d="M0 150H1080" stroke="{RAIL}" stroke-width="9"/><path d="M{x} 150{c}" fill="none" stroke="{GREEN}" stroke-width="20" opacity=".45" filter="url(#g)"/><path d="M0 150H{x}{c}" fill="none" stroke="{GREEN}" stroke-width="9"/><circle cx="{x}" cy="150" r="12" fill="#FFF"/></svg>'''

def mark(t):
    """*Wort* wird Signalgrün (nur auf Nachtblau, höchstens einmal pro Folie)."""
    a = html.escape(t).split("*")
    assert len(a) in (1, 3), "höchstens ein grünes Wort pro Folie"
    return a[0] if len(a) == 1 else f'{a[0]}<span style="color:{GREEN};{"white-space:nowrap" if len(a[1]) < 13 else ""}">{a[1]}</span>{a[2]}'

def head(page="", dark=True, logo=False, s=76):
    sub = MUTED if dark else INK2
    left = (f'<div style="display:flex;align-items:center;gap:18px">{LOGO.format(s=s)}<div><b style="font-size:30px">Gleiswechsel</b><br><span style="font-size:24px;color:{sub}">@gleis.wechsel</span></div></div>'
            if logo else '<b style="font-size:28px">Gleiswechsel</b>')
    return f'<div style="display:flex;justify-content:space-between;align-items:center">{left}<span style="font-size:28px;font-weight:500;color:{sub}">{page}</span></div>'

def page(fmt, body, dark=True, pad="88px 96px"):
    w, h = SIZE[fmt]
    return (f'<!doctype html><meta charset="utf-8"><style>*{{box-sizing:border-box;margin:0}}body{{width:{w}px;height:{h}px;position:relative;overflow:hidden;padding:{pad};'
            f'background:{NIGHT if dark else LIGHT};color:{WHITE if dark else NIGHT};font-family:Inter,sans-serif}}h1{{font-weight:800;letter-spacing:-.035em;line-height:1.04}}</style>{body}')

def p(t, size, color, extra=""):
    return f'<p style="font-size:{size}px;font-weight:500;line-height:1.3;color:{color};{extra}">{mark(t)}</p>'

def deckblatt(titel, fuss, seite="1 / 6"):
    return page("karussell", head(seite, logo=True) + f'<h1 style="font-size:100px;margin-top:230px">{mark(titel)}</h1>' + weiche(150) + p(fuss, 32, WHITE, "position:absolute;left:96px;bottom:84px"))

def inhalt(satz, seite, zusatz="", quelle=""):
    b = head(seite, dark=False) + f'<div style="width:120px;height:9px;background:{GREEN};margin-top:200px"></div><h1 style="font-size:84px;margin-top:44px">{html.escape(satz)}</h1>'
    if zusatz: b += p(zusatz, 40, INK2, "margin-top:44px")
    if quelle: b += p("Quelle: " + quelle, 24, INK2, "position:absolute;left:96px;right:96px;bottom:96px")
    return page("karussell", b, dark=False)

def schluss(titel, unter, cta, seite="6 / 6"):
    btn = f'<div style="position:absolute;left:96px;right:96px;bottom:110px;display:flex;justify-content:space-between;align-items:center;background:{GREEN};color:{NIGHT};padding:34px 40px;border-radius:18px;font-size:36px;font-weight:800">{html.escape(cta)}<svg width="64" height="40" viewBox="0 0 64 40"><path d="M0 20H56M40 4L58 20L40 36" fill="none" stroke="{NIGHT}" stroke-width="7"/></svg></div>'
    return page("karussell", head(seite) + f'<h1 style="font-size:96px;margin-top:180px">{mark(titel)}</h1>' + p(unter, 44, MUTED, "margin-top:40px") + btn)

def bildpost_zahl(n, satz, frage, quelle):
    dots = "".join(f'<i style="aspect-ratio:1;border-radius:50%;background:{GREEN if i < n else DOT}"></i>' for i in range(100))
    return page("bildpost", f'<div style="display:flex;gap:64px;height:100%"><div style="flex:1"><b style="font-size:28px">Gleiswechsel</b><p style="font-size:200px;font-weight:800;line-height:.9;letter-spacing:-.05em;color:{GREEN};margin-top:90px">{n}&nbsp;%</p><h1 style="font-size:52px;letter-spacing:-.02em;margin-top:30px">{html.escape(satz)}</h1>{p(frage, 32, MUTED, "margin-top:30px")}</div><div style="width:380px;align-self:center;display:grid;grid-template-columns:repeat(10,1fr);gap:10px">{dots}</div></div>' + p("Quelle: " + quelle, 24, MUTED, "position:absolute;left:88px;bottom:56px"), pad="80px 88px")

def reel_titel(titel, unter, fuss=""):
    # Text bleibt zwischen y 250 und 1450, damit Instagram nichts überdeckt.
    return page("reel", head(logo=True, s=88) + f'<h1 style="font-size:112px;margin-top:170px">{mark(titel)}</h1>' + p(unter, 60, MUTED, "font-weight:700;margin-top:44px") + weiche(560, 440) + (p(fuss, 40, WHITE, "position:absolute;left:96px;bottom:480px") if fuss else ""), pad="250px 96px 0")

def render(pages, out="out"):
    from playwright.sync_api import sync_playwright
    os.makedirs(out, exist_ok=True)
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for name, (fmt, doc) in pages.items():
            w, h = SIZE[fmt]; t = b.new_page(viewport={"width": w, "height": h}); t.set_content(doc); t.evaluate("document.fonts.ready")
            over = t.evaluate("[...document.querySelectorAll('h1,p,b')].some(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth-60||r.bottom>innerHeight-40||e.scrollWidth>e.clientWidth+2&&e.tagName!='B'})")
            if over: print("ÜBERLAUF:", name)
            t.screenshot(path=f"{out}/{name}.png"); t.close()
        b.close()

if __name__ == "__main__":
    K, B, R = "karussell", "bildpost", "reel"
    render({
        "1_deckblatt": (K, deckblatt("5 Fragen, die du dir *nicht gern* stellst.", "Zähl ehrlich mit. Wischen →")),
        "2_inhalt": (K, inhalt("Wann hast du zuletzt mehr verdient, ohne danach zu fragen?", "2 / 6", "Ich weiss es nicht mehr.", "Randstad Arbeitsbarometer 2025, Deutschland")),
        "3_schluss": (K, schluss("3 oder mehr? *Ein Muster.*", "Schreib heute auf, was sich ändern müsste.", "Link in der Bio")),
        "4_bildpost": (B, bildpost_zahl(8, "der Angestellten in der Schweiz sind wirklich dabei.", "Gehörst du dazu?", "Gallup 2026, Schweiz")),
        "5_reel": (R, reel_titel("Dein Chef sagt *«nächstes Jahr».*", "Seit drei Jahren.", "Was sagst du?")),
    })
