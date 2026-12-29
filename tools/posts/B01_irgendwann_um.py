# B01 Bildpost «Ich steig irgendwann um.» (Lücke Fr 15.1.2027 17:30, Roadmap Januar)
# Neubau 30.12.2026 im neuen Look (Designsprache 2.0, Kompass 0.27 Kap. 6): 1080 x 1350, Grund Nacht mit Alpental.
# Satz aus dem Reel vom 25.12.2026 12:15 (1177 Konten). Grün nur an einer Stelle: «irgendwann». Logo zählt nicht.
# Aufruf: GW_ASSETS=<Ordner mit parkinsans.ttf und Bildern> python3 tools/posts/B01_irgendwann_um.py
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "design2"))
from gw_design import bildpost_satz, render

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "media", "posts", "B01_irgendwann_um")
if __name__ == "__main__":
    render({"gleiswechsel_bildpost_irgendwann_um": ("bildpost", bildpost_satz("«Ich steig *irgendwann* um.»", "Woran merkst du, dass es jetzt ist?", grund="nacht"))}, OUT)
