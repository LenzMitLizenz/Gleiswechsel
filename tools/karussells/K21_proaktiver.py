"""K21 Sei proaktiver. Nutzen-Karussell (Mitarbeitergespräch, vage Rückmeldung), Corporate Design Variante B. Aufruf: python3 K21_proaktiver.py <ausgabeordner>"""
import sys
from gw_design import *
S = [
    deckblatt("«Sei doch etwas *proaktiver*.»", "Und was machst du morgen anders? Wischen →"),
    inhalt("Am nächsten Tag stehst du im Laden. Und weisst nicht, was gemeint war.", "2 / 6", "Mehr auffüllen? Mehr reden? Länger bleiben?"),
    inhalt("«Proaktiver» ist ein Eindruck. Abhaken kann man ihn nicht.", "3 / 6", "Genauso wenig wie «mehr mitdenken» oder «präsenter sein»."),
    inhalt("«Woran würdest du in vier Wochen merken, dass es besser ist?»", "4 / 6", "Frag das direkt im Gespräch. Oder schick es morgen als Nachricht."),
    inhalt("Aus «proaktiver» wird: «Melde leere Regale vor Schichtende.»", "5 / 6", "Beispiel aus dem Verkauf. Das kannst du machen, und ihr seht es beide."),
    schluss("Frag *zweimal*.", "Speichere die Frage heute im Handy. Kommt auch beim zweiten Mal kein Beispiel, darfst du dich fragen, ob du hier weiterkommst. Oder anderswo.", "Link in der Bio"),
]
render({f"gleiswechsel_karussell_proaktiver_{i}": ("karussell", s) for i, s in enumerate(S, 1)}, sys.argv[1])
