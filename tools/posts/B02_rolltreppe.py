# B02 Bildpost «Du gibst alles. Die Rolltreppe läuft trotzdem nach unten.» (Lücke Sa 16.1.2027 17:30, Roadmap Januar)
# Neuer Look (Designsprache 2.0, Kompass 0.27 Kap. 6): 1080 x 1350, Grund Morgenhimmel mit Alpental (B01 Nacht).
# Satz aus dem Reel vom 26.12.2026 12:15 (468 Konten). Kein grünes Wort: Grün heisst «weiter», die Treppe läuft nach unten.
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "design2"))
from gw_design import bildpost_satz, render

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "media", "posts", "B02_rolltreppe")
if __name__ == "__main__":
    render({"gleiswechsel_bildpost_rolltreppe": ("bildpost", bildpost_satz("Du gibst alles. Die Rolltreppe läuft trotzdem nach unten.", "Wann ging es für dich zuletzt nach oben?", grund="morgen"))}, OUT)
