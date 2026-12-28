# B01 Bildpost «Ich steig irgendwann um.» (Lücke Fr 15.1.2027 17:30, Roadmap Januar)
# Ein Satz auf Nachtblau, 1080 x 1080. Der Satz stammt aus dem Reel vom 25.12.2026 12:15
# («Ich steig irgendwann um.», 1177 Konten, Posting-Register).
# Grün nur an einer Stelle: die Weiche unten. Kopf ohne Logo-Zeichen, damit es keine zweite grüne Stelle gibt.
import os, sys, html
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "karussells"))
from gw_design import page, head, weiche, render, MUTED, WHITE

SATZ = "«Ich steig irgendwann um.»"
FUSS = "Link in der Bio"
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "media", "posts", "B01_irgendwann_um")

body = (head("@gleis.wechsel")
        + f'<h1 style="font-size:116px;margin-top:150px;max-width:860px">{html.escape(SATZ)}</h1>'
        + weiche(150, 600)
        + f'<p style="position:absolute;left:96px;bottom:84px;font-size:32px;font-weight:700;color:{MUTED}">{FUSS}</p>')

if __name__ == "__main__":
    render({"gleiswechsel_bildpost_irgendwann_um": ("bildpost", page("bildpost", body))}, OUT)
