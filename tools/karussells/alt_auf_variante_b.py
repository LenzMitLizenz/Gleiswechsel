"""Ältere Karussells (schwarz oder dunkelgrün) in Variante B. Text unverändert, nur «Link in der Bio» wird zum Knopf.
Thilo 25.12.2026: alle Posts, auch Karussells, im Corporate Design. Aufruf: python3 alt_auf_variante_b.py <ausgabeordner>
Aufbau wie K23 (Tweet-Stil)."""
import sys, os, re, ast
from gw_design import *
HIER = os.path.dirname(os.path.abspath(__file__))
# Datei: grünes Wort auf Folie 1
STUECKE = {"K08_launch_gern_bleiben": "gern", "K10_dein_datum": "Datum", "K11_fuenf_jahre": "deine Antwort",
           "K12_danke_suchen": "Handy", "K13_weiterbildung": "Antrag", "K14_zum_ersten_mal": "zum ersten Mal"}
def lies(k):
    d = {}
    for n in ast.parse(open(f"{HIER}/{k}.py", encoding="utf-8").read()).body:
        if isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") in ("SLIDES", "NOTES"): d[n.targets[0].id] = ast.literal_eval(n.value)
    return d["SLIDES"], d.get("NOTES", {})
def fest(x):  # keine Umbrüche in «Folie 2», «Excel-Kurs», «4 Abende»
    return re.sub(r"(Folie|Jahr:|Jahren:|Vor|«4|, 4|2|12) (?=\d|Wochen|Abende|Monate|%)", "\\1\u00a0", x).replace("Excel-", "Excel\u2011").replace("\n", "<br>")
def tweet(t, i, q):
    dark = i in (1, 6); c = WHITE if dark else NIGHT; sub = MUTED if dark else INK2
    kopf = f'<div style="display:flex;align-items:center;gap:34px;margin-top:{150 if i == 1 else 110}px">{LOGO.format(s=170)}<div><b style="font-size:58px">Gleiswechsel</b><br><span style="font-size:46px;color:{sub}">@gleis.wechsel</span></div></div>'
    absatz = "".join(f'<p style="font-size:80px;font-weight:500;line-height:1.22;letter-spacing:-.02em;text-wrap:pretty;margin-top:{64 if n == 0 else 50}px">{fest(mark(x))}</p>' for n, x in enumerate(t.split("\n\n")))
    unten = f'<p style="position:absolute;left:96px;right:96px;bottom:110px;font-size:32px;line-height:1.35;color:{sub}">{q}</p>' if q else ""
    if i == 6: unten = f'<div style="position:absolute;left:96px;right:96px;bottom:110px;display:flex;justify-content:space-between;align-items:center;background:{GREEN};color:{NIGHT};padding:34px 40px;border-radius:18px;font-size:36px;font-weight:800">Link in der Bio<svg width="64" height="40" viewBox="0 0 64 40"><path d="M0 20H56M40 4L58 20L40 36" fill="none" stroke="{NIGHT}" stroke-width="7"/></svg></div>'
    return page("karussell", f'<span style="position:absolute;right:96px;top:88px;font-size:28px;font-weight:500;color:{sub}">{i} / 6</span>' + kopf + absatz + unten, dark=dark)
for k, w in STUECKE.items():
    S, N = lies(k); assert len(S) == 6 and w in S[0], k
    S[0] = S[0].replace(w, f"*{w}*", 1)
    S[5] = re.sub(r"\s*Link in der Bio\.$", "", S[5]).replace("Zur Warteliste:", "Komm auf die Warteliste.")
    name = k.split("_", 1)[1]
    os.makedirs(f"{sys.argv[1]}/{k}", exist_ok=True)
    render({f"gleiswechsel_karussell_{name}_b_{i}": ("karussell", tweet(t, i, N.get(i, ""))) for i, t in enumerate(S, 1)}, f"{sys.argv[1]}/{k}")
