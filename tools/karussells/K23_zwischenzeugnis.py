"""K23 Zwischenzeugnis. Tweet-Stil (Nutzen: heute nach einem Zwischenzeugnis fragen, Satz zum Kopieren), Corporate Design Variante B. Aufruf: python3 K23_zwischenzeugnis.py <ausgabeordner>
Keine Zahl, keine Rechtsaussage (bewusst kein «du hast ein Recht darauf»). Nacht-Produzent 25.12.2026, Ersatz-Bildpost So 3.1.2027 07:30 falls K19 kein OK."""
import sys
from gw_design import *
SLIDES = [
    '«Mein letztes Zeugnis ist *Jahre* alt.»\n\nFolie 2 zeigt, wie du heute nach einem neuen fragst.',
    'Ein Zwischenzeugnis hält fest, was du jetzt kannst. Nicht, was du vor Jahren konntest.',
    'Gute Anlässe: neue Chefin, neue Aufgabe, Umbau im Team.\n\nOder einfach ein neues Jahr.',
    'Danach fragen heisst nicht kündigen.\n\nEs heisst: Ich will wissen, wo ich stehe.',
    'So kannst du fragen:\n\n«Ich hätte gern ein Zwischenzeugnis, damit festgehalten ist, was ich übernommen habe. Bis wann geht das?»',
    'Schreib die Mail heute. Ein Entwurf reicht.\n\nDu bleibst? Es zeigt, was du kannst. Du wechselst? Es liegt bereit.',
]
QUELLE = {}

def tweet(t, i):
    dark = i in (1, 6); c = WHITE if dark else NIGHT; sub = MUTED if dark else INK2
    kopf = f'<div style="display:flex;align-items:center;gap:34px;margin-top:{150 if i == 1 else 110}px">{LOGO.format(s=170)}<div><b style="font-size:58px">Gleiswechsel</b><br><span style="font-size:46px;color:{sub}">@gleis.wechsel</span></div></div>'
    absatz = "".join(f'<p style="font-size:80px;font-weight:500;line-height:1.22;letter-spacing:-.02em;text-wrap:pretty;margin-top:{64 if n == 0 else 50}px">{mark(x)}</p>' for n, x in enumerate(t.split("\n\n")))
    q = f'<p style="position:absolute;left:96px;right:96px;bottom:110px;font-size:32px;line-height:1.35;color:{sub}">{QUELLE[i]}</p>' if i in QUELLE else ""
    knopf = q + f'<div style="position:absolute;left:96px;right:96px;bottom:110px;display:flex;justify-content:space-between;align-items:center;background:{GREEN};color:{NIGHT};padding:34px 40px;border-radius:18px;font-size:36px;font-weight:800">Link in der Bio<svg width="64" height="40" viewBox="0 0 64 40"><path d="M0 20H56M40 4L58 20L40 36" fill="none" stroke="{NIGHT}" stroke-width="7"/></svg></div>' if i == 6 else ""
    knopf = knopf if i == 6 else q
    return page("karussell", f'<span style="position:absolute;right:96px;top:88px;font-size:28px;font-weight:500;color:{sub}">{i} / 6</span>' + kopf + absatz + knopf, dark=dark)
render({f"gleiswechsel_karussell_zwischenzeugnis_{i}": ("karussell", tweet(t, i)) for i, t in enumerate(SLIDES, 1)}, sys.argv[1])
