"""K20 Was verdienen Sie heute? Tweet-Stil (Lohnfrage im Bewerbungsgespräch), Corporate Design Variante B. Aufruf: python3 K20_was_verdienen_sie.py <ausgabeordner>"""
import sys
from gw_design import *
SLIDES = [
    '«Was verdienen Sie *heute*?»\n\nAntworte nicht sofort mit einer Zahl.',
    'Der Anruf kommt in der Pause, zwischen zwei Kunden. Du sagst schnell deinen Lohn. Und plötzlich geht es nur noch um ihn.',
    'Dabei sagt dein heutiger Lohn wenig über die neue Stelle. Andere Schichten, andere Aufgaben, andere Verantwortung.',
    'Frag zurück:\n\n«Welcher Lohn ist für diese Stelle vorgesehen?»',
    'Fragt die Person nochmals, bleib ehrlich:\n\n«Für die neue Aufgabe stelle ich mir ... Franken vor.»',
    'Schreib beide Sätze heute ins Handy.\n\nDu bleibst? Der erste passt auch zu deiner jetzigen Stelle.',
]

def tweet(t, i):
    dark = i in (1, 6); c = WHITE if dark else NIGHT; sub = MUTED if dark else INK2
    kopf = f'<div style="display:flex;align-items:center;gap:34px;margin-top:{150 if i == 1 else 110}px">{LOGO.format(s=170)}<div><b style="font-size:58px">Gleiswechsel</b><br><span style="font-size:46px;color:{sub}">@gleis.wechsel</span></div></div>'
    absatz = "".join(f'<p style="font-size:80px;font-weight:500;line-height:1.22;letter-spacing:-.02em;text-wrap:pretty;margin-top:{64 if n == 0 else 50}px">{mark(x)}</p>' for n, x in enumerate(t.split("\n\n")))
    knopf = f'<div style="position:absolute;left:96px;right:96px;bottom:110px;display:flex;justify-content:space-between;align-items:center;background:{GREEN};color:{NIGHT};padding:34px 40px;border-radius:18px;font-size:36px;font-weight:800">Link in der Bio<svg width="64" height="40" viewBox="0 0 64 40"><path d="M0 20H56M40 4L58 20L40 36" fill="none" stroke="{NIGHT}" stroke-width="7"/></svg></div>' if i == 6 else ""
    return page("karussell", f'<span style="position:absolute;right:96px;top:88px;font-size:28px;font-weight:500;color:{sub}">{i} / 6</span>' + kopf + absatz + knopf, dark=dark)
render({f"gleiswechsel_karussell_was_verdienen_sie_{i}": ("karussell", tweet(t, i)) for i, t in enumerate(SLIDES, 1)}, sys.argv[1])
