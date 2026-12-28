"""K19 Launch 3.1.2027, ersetzt K05: offen über den Pilot, kein Preis. Variante B."""
import sys, html
from gw_design import *
SLIDES = [
    'Wir starten mit *5 Personen*.\n\nUnd das ist okay.',
    'Vier Wochen lang testen sie unsere App in ihrem Alltag. Kostenlos.',
    'Noch ist nicht alles fertig. Zuerst muss die Basis stimmen.',
    'Wir fragen jede Person: Was hilft? Was nervt? Was fehlt?',
    'Fragen kannst du heute auch: Schreib drei Leuten, die mit dir gearbeitet haben: «Wofür würdest du mich weiterempfehlen?»',
    'Wir erzählen hier, was klappt und was nicht.\n\nWillst du später dabei sein? Komm auf die Warteliste.',
]

def tweet(t, i):
    dark = i in (1, 6); c = WHITE if dark else NIGHT; sub = MUTED if dark else INK2
    kopf = f'<div style="display:flex;align-items:center;gap:34px;margin-top:{150 if i == 1 else 110}px">{LOGO.format(s=170)}<div><b style="font-size:58px">Gleiswechsel</b><br><span style="font-size:46px;color:{sub}">@gleis.wechsel</span></div></div>'
    absatz = "".join(f'<p style="font-size:80px;font-weight:500;line-height:1.22;letter-spacing:-.02em;text-wrap:pretty;margin-top:{64 if n == 0 else 50}px">{mark(x)}</p>' for n, x in enumerate(t.split("\n\n")))
    knopf = f'<div style="position:absolute;left:96px;right:96px;bottom:110px;display:flex;justify-content:space-between;align-items:center;background:{GREEN};color:{NIGHT};padding:34px 40px;border-radius:18px;font-size:36px;font-weight:800">Link in der Bio<svg width="64" height="40" viewBox="0 0 64 40"><path d="M0 20H56M40 4L58 20L40 36" fill="none" stroke="{NIGHT}" stroke-width="7"/></svg></div>' if i == 6 else ""
    return page("karussell", f'<span style="position:absolute;right:96px;top:88px;font-size:28px;font-weight:500;color:{sub}">{i} / 6</span>' + kopf + absatz + knopf, dark=dark)
render({f"gleiswechsel_karussell_launch_wir_starten_mit_5_{i}": ("karussell", tweet(t, i)) for i, t in enumerate(SLIDES, 1)}, sys.argv[1])
