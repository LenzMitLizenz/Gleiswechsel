"""t27 Lieferung: Steile These (D), Look V4 Lieferstatus-Tracker (weiss/orange, ohne Marke). Beat: phonk."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t27_lieferung"; DUR = 16.0
BG = "#F4F4F5"; CARD = "#FFFFFF"; INK = "#18181B"; GR = "#71717A"; OR = "#F97316"; RED = "#DC2626"; LG = "#E4E4E7"
STEPS = [(1.8, "2023", "Bestellt", "«Hier kannst du wachsen.»"),
         (4.0, "2024", "Versandt", "«Nächstes Jahr, versprochen.»"),
         (6.2, "2025", "In Zustellung", "«Budget ist gerade knapp.»"),
         (8.4, "2026", "Zustellung verzögert", "«Du bist so wichtig hier.»")]

def truck(x, y, c):
    return (f'<g transform="translate({x:.0f},{y})"><rect x="-46" y="-34" width="56" height="40" rx="6" fill="{c}"/>'
            f'<path d="M10 -22 L32 -22 L44 -6 L44 6 L10 6 Z" fill="{c}"/><circle cx="-28" cy="10" r="10" fill="{INK}"/>'
            f'<circle cx="28" cy="10" r="10" fill="{INK}"/></g>')

def draw(t):
    late = t >= 8.4
    o = f'<rect x="0" y="0" width="1080" height="210" fill="{CARD}"/>'
    o += txt(80, 150, "Sendungsverfolgung", 44, INK, 700, "start", 1, "Inter Display")
    o += f'<rect x="60" y="240" width="960" height="430" rx="36" fill="{CARD}" stroke="{LG}" stroke-width="3"/>'
    o += txt(110, 310, "Sendung GW-2023-0815", 30, GR, 500)
    o += txt(110, 405, "Deine Beförderung", 80, INK, 800, "start", 1, "Inter Display")
    o += txt(110, 485, "ist unterwegs.", 80, INK, 800, "start", 1, "Inter Display")
    pill = "Zustellung verzögert" if late else "In Zustellung"
    pw = 430 if late else 280
    o += f'<rect x="110" y="520" width="{pw}" height="60" rx="30" fill="{RED if late else OR}"/>'
    o += txt(110 + pw / 2, 561, pill, 30, "#fff", 700, "middle")
    # Fortschritt: Lastwagen fährt vor, ab 2026 zurück
    p = .78 if t < 8.4 else .78 - .5 * ease((t - 8.4) / 1.0)
    if t < 1.0: p = .55 + .23 * ease(t / 1.0)
    o += f'<rect x="110" y="642" width="860" height="12" rx="6" fill="{LG}"/><rect x="110" y="642" width="{860 * p:.0f}" height="12" rx="6" fill="{RED if late else OR}"/>'
    o += truck(110 + 860 * p, 624, RED if late else OR)
    o += txt(970, 622, "Ziel", 26, GR, 600, "end")
    # Zeitachse
    y0 = 790
    for k, (st, yr, lab, q) in enumerate(STEPS):
        y = y0 + k * 165
        if k < 3: o += f'<rect x="138" y="{y + 20}" width="6" height="145" fill="{LG}"/>'
        if t < st:
            o += f'<circle cx="141" cy="{y}" r="18" fill="{CARD}" stroke="{LG}" stroke-width="5"/>'
            continue
        c = RED if k == 3 else OR
        o += f'<circle cx="141" cy="{y}" r="20" fill="{c}"/>'
        o += show(t, st, 200, y + 12, f"{yr} · {lab}", 40, c if k == 3 else INK, 800, "start", "Inter Display", .25)
        o += show(t, st + .15, 200, y + 72, q, 40, GR, 500, "start", "Inter", .25)
    if t >= 9.2: o += show(t, 9.2, 540, 1420, "Neuer Liefertermin: unbekannt", 34, RED, 700, "middle", "Inter", .25) if t < 10.4 else ""
    # These
    if t >= 10.4:
        o += cover(t, 10.4, OR)
        o += show(t, 10.5, 540, 560, "STEILE THESE", 44, "#fff", 800, "middle", "Inter")
        o += show(t, 10.6, 540, 720, "Loyalität wird", 104, INK, 400, "middle", "Archivo Black")
        o += show(t, 10.75, 540, 850, "selten befördert.", 104, INK, 400, "middle", "Archivo Black")
        o += show(t, 12.6, 540, 1060, "Wie lange wartest du schon", 54, "#fff", 800, "middle", "Inter Display")
        o += show(t, 12.7, 540, 1135, "auf deine Lieferung?", 54, "#fff", 800, "middle", "Inter Display")
        o += show(t, 13.3, 540, 1270, "Jahre in die Kommentare.", 40, INK, 600, "middle", "Inter")
    o += txt(540, 1520, "@gleis.wechsel", 36, INK if t >= 10.4 else GR, 600, "middle")
    return o

if __name__ == "__main__":
    render2(NAME, DUR, draw, BG)
    sfx = [(0.05, mix.whoosh(.5, .3), 1)] + [(st, mix.ping(1320 if k < 3 else 990), 1) for k, (st, *_) in enumerate(STEPS)]
    sfx += [(8.45, mix.buzz(.4), 1), (10.0, mix.riser(.4), 1), (10.4, mix.boom(.8, .6), 1)]
    mix.finish(NAME, DUR, "phonk", .3, sfx, sys.argv[1] if len(sys.argv) > 1 else ".")
