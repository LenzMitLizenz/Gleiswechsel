"""K18 Launch 1.1.2027, ersetzt K07: ohne Gründungsplatz, mit Pilot (5 Personen, kostenlos). Variante B."""
import sys, html
from gw_design import *
SLIDES = [
    '«2027 wird im Job alles anders.»\n\nWer hat das an Silvester gesagt? Schick dieser Person zwei Wörter: *«Was genau?»*',
    'Ein guter Vorsatz lässt sich nachzählen:\n\n«Dreimal pro Woche gehe ich pünktlich nach Hause.»',
    'Schreib dazu, wer das entscheidet. Mit dieser Person redest du im Januar. Nicht nur mit der Kaffeerunde.',
    'Dein erster Satz: «Ich möchte dreimal pro Woche pünktlich gehen. Wie bekommen wir das hin?»',
    'Heute startet unsere Challenge «4 Wochen, 4 Abende»: ein Abend pro Woche für deinen nächsten Schritt.',
    'Unsere App testen zuerst 5 Personen, kostenlos.\n\nWillst du später dabei sein? Komm auf die Warteliste.',
]

def tweet(t, i):
    dark = i in (1, 6); c = WHITE if dark else NIGHT; sub = MUTED if dark else INK2
    kopf = f'<div style="display:flex;align-items:center;gap:34px;margin-top:{150 if i == 1 else 110}px">{LOGO.format(s=170)}<div><b style="font-size:58px">Gleiswechsel</b><br><span style="font-size:46px;color:{sub}">@gleis.wechsel</span></div></div>'
    absatz = "".join(f'<p style="font-size:80px;font-weight:500;line-height:1.22;letter-spacing:-.02em;text-wrap:pretty;margin-top:{64 if n == 0 else 50}px">{mark(x)}</p>' for n, x in enumerate(t.split("\n\n")))
    knopf = f'<div style="position:absolute;left:96px;right:96px;bottom:110px;display:flex;justify-content:space-between;align-items:center;background:{GREEN};color:{NIGHT};padding:34px 40px;border-radius:18px;font-size:36px;font-weight:800">Link in der Bio<svg width="64" height="40" viewBox="0 0 64 40"><path d="M0 20H56M40 4L58 20L40 36" fill="none" stroke="{NIGHT}" stroke-width="7"/></svg></div>' if i == 6 else ""
    return page("karussell", f'<span style="position:absolute;right:96px;top:88px;font-size:28px;font-weight:500;color:{sub}">{i} / 6</span>' + kopf + absatz + knopf, dark=dark)
render({f"gleiswechsel_karussell_launch_was_genau_pilot_{i}": ("karussell", tweet(t, i)) for i, t in enumerate(SLIDES, 1)}, sys.argv[1])
