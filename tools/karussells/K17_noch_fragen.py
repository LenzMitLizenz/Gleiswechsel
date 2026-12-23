"""K17 Noch Fragen? Ja, vier. Nutzen-Karussell (Bewerbungsgespräch), Corporate Design Variante B. Aufruf: python3 K17_noch_fragen.py <ausgabeordner>"""
import sys
from gw_design import *
S = [
    deckblatt("«Haben Sie noch Fragen?» *Ja, vier.*", "Zum Speichern vor dem Gespräch. Wischen →"),
    inhalt("«Warum ist die Stelle frei?»", "2 / 6", "Eine klare Antwort dauert zehn Sekunden. Bleibt sie vage, frag nach: «Wie lange war die letzte Person hier?»"),
    inhalt("«Woran merken Sie nach drei Monaten, dass ich passe?»", "3 / 6", "Kommt etwas Konkretes, hast du dein Ziel für die Probezeit. Kommt nichts, hat es sich noch niemand überlegt."),
    inhalt("«Was passiert hier an einem Tag, an dem zwei Leute fehlen?»", "4 / 6", "Im Spital, im Lager, im Büro: Hör hin, ob es einen Plan gibt. Oder nur Lob für alle, die einspringen."),
    inhalt("«Was hat das Team zuletzt geändert, weil jemand etwas gesagt hat?»", "5 / 6", "Ein Beispiel genügt. Fällt niemandem eins ein, ist das die Antwort."),
    schluss("Nimm *zwei* davon mit.", "Schreib sie heute auf einen Zettel. Du darfst ihn im Gespräch hervornehmen. Und wenn du bleibst: Die letzte Frage passt auch ins Mitarbeitergespräch.", "Link in der Bio"),
]
render({f"gleiswechsel_karussell_noch_fragen_{i}": ("karussell", s) for i, s in enumerate(S, 1)}, sys.argv[1])
