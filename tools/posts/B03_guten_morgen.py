# B03 Bildpost «Betriebsklima merkt man am «Guten Morgen».» (Lücke So 17.1.2027 17:30, Roadmap Januar)
# Neuer Look (Designsprache 2.0, Kompass 0.29 Kap. 6): 1080 x 1350, Grund Enzianblau (B01 Nacht, B02 Morgen).
# Satz aus dem Reel vom 23.12.2026 20:31 (130 Konten). Gegenstand aus dem Satz im Bild (Hinweis Kritiker 30.12.):
# eine weisse Sprechblase «Guten Morgen!», daneben die Antwort als leere, gestrichelte Blase. Kein Grün:
# Grün heisst «weiter», hier kommt nichts zurück. Auf Enzianblau ist jede Schrift weiss (Kompass Kap. 6).
# Aufruf: GW_ASSETS=<Ordner mit parkinsans.ttf> python3 tools/posts/B03_guten_morgen.py
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "design2"))
from gw_design import page, head, h1, p, nebentext, render, NIGHT

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "media", "posts", "B03_guten_morgen")
G = "enzian"

# Zwei Blasen mit Volumen (weicher Verlauf, Lichtkante), unten im Bild, viel Luft darüber.
BLASEN = f'''
<svg width="1080" height="560" viewBox="0 0 1080 560" style="position:absolute;left:0;bottom:40px;z-index:-1">
 <defs>
  <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE4FF"/></linearGradient>
  <radialGradient id="glanz" cx=".3" cy=".25" r=".6"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
  <filter id="weich" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="22" stdDeviation="22" flood-color="#0B1437" flood-opacity=".35"/></filter>
 </defs>
 <g filter="url(#weich)">
  <rect x="84" y="70" width="640" height="250" rx="125" fill="url(#w)"/>
  <path d="M190 300 L150 400 L290 312 Z" fill="#DCE4FF"/>
 </g>
 <rect x="84" y="70" width="640" height="250" rx="125" fill="url(#glanz)"/>
 <text x="404" y="216" text-anchor="middle" font-family="Parkinsans" font-weight="800" font-size="70" letter-spacing="-2.5" fill="{NIGHT}">Guten Morgen!</text>
 <rect x="586" y="336" width="410" height="180" rx="95" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="5" stroke-dasharray="22 18"/>
 <path d="M832 516 L918 552 L878 516" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="5" stroke-dasharray="14 12" stroke-linecap="round" stroke-linejoin="round"/>
</svg>'''

def b03():
    body = (head("", nebentext(G)) + h1("Betriebsklima merkt man am «Guten Morgen».", 112, G, "margin-top:64px")
            + p("Wer grüsst bei euch zuerst?", 44, nebentext(G), "margin-top:30px") + BLASEN)
    return page("bildpost", body, G)

if __name__ == "__main__":
    render({"gleiswechsel_bildpost_guten_morgen": ("bildpost", b03())}, OUT)
