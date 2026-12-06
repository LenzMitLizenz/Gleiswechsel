"""t36 «Geht schon» ist teuer: Steile These (D), Look V5 Datensatz (Knallgelb / Schwarz / Weiss).
Zähler zählt Arbeitsstunden eines Beispieljahres hoch (42-Stunden-Woche x 46 Wochen = 1'932 Std.,
klar als Beispielrechnung beschriftet), Balken vergleicht mit wacher Zeit (16 Std. x 365 = 5'840 Std.).
Keine Statistik, reine Rechnung. Schluss mit Frage. Ohne Ton (Musik wird beim Posten gewählt, Entscheid 6.12.).
Aufruf: python3 t36_gehtschon.py [zielordner]"""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t36_gehtschon"; DUR = 15.5
Y = "#FFE600"; K = "#111111"; WH = "#FFFFFF"; G = "#5C5C5C"


def num(n):
    return f"{n:,}".replace(",", "'")


def draw(t):
    o = ""
    hc = K
    if t < 2.4:
        o += f'<rect width="1080" height="1920" fill="{Y}"/>'
        sc = 1.0 + .03 * ease(t / 2.4)
        o += f'<g transform="translate(540,820) scale({sc:.3f})">'
        o += txt(0, 0, "«GEHT SCHON»", 150, K, 400, "middle", 1, "Anton")
        o += txt(0, 190, "IST TEUER.", 190, K, 400, "middle", 1, "Anton") + '</g>'
        o += f'<rect x="200" y="1100" width="680" height="16" fill="{K}"/>'
        o += show(t, .9, 540, 1230, "Ich rechne es dir vor.", 56, K, 700, "middle", "Inter Display", .25)
    elif t < 7.4:
        lt = t - 2.4
        o += f'<rect width="1080" height="1920" fill="{K}"/>'
        o += txt(540, 360, "BEISPIELRECHNUNG", 40, Y, 800, "middle", 1, "Inter", 6)
        o += show(t, 2.4, 540, 470, "42 Std. pro Woche", 64, WH, 800, "middle", "Inter Display", .2)
        o += show(t, 3.2, 540, 560, "× 46 Arbeitswochen", 64, WH, 800, "middle", "Inter Display", .2)
        v = int(1932 * ease(max(0, lt - 1.2) / 2.2))
        o += txt(540, 940, num(v), 300, Y, 400, "middle", 1, "Anton")
        o += show(t, 4.0, 540, 1060, "Stunden im Job. Pro Jahr.", 64, WH, 800, "middle", "Inter Display", .25)
        # Fortschrittsbalken
        o += f'<rect x="140" y="1180" width="800" height="28" rx="14" fill="#2B2B2B"/>'
        o += f'<rect x="140" y="1180" width="{800 * v / 1932:.0f}" height="28" rx="14" fill="{Y}"/>'
        hc = WH
    elif t < 10.6:
        lt = t - 7.4
        o += f'<rect width="1080" height="1920" fill="{WH}"/>'
        o += txt(540, 360, "BEISPIELRECHNUNG", 40, G, 800, "middle", 1, "Inter", 6)
        o += show(t, 7.4, 540, 470, "Wache Zeit im Jahr:", 64, K, 800, "middle", "Inter Display", .2)
        o += show(t, 7.4, 540, 560, "16 Std. × 365 = 5'840", 64, K, 800, "middle", "Inter Display", .2)
        p = ease(lt / .8)
        o += f'<rect x="140" y="700" width="800" height="160" rx="20" fill="#EDEDED" stroke="{K}" stroke-width="6"/>'
        o += f'<rect x="140" y="700" width="{800 * .331 * p:.0f}" height="160" rx="20" fill="{Y}" stroke="{K}" stroke-width="6"/>'
        o += txt(140 + 800 * .331 * p / 2, 805, "JOB", 60, K, 400, "middle", min(1, p * 2), "Anton")
        o += show(t, 8.2, 540, 1060, "Ein Drittel", 170, K, 400, "middle", "Anton", .2)
        o += show(t, 8.4, 540, 1170, "deiner wachen Zeit.", 72, K, 800, "middle", "Inter Display", .2)
    elif t < 12.6:
        o += f'<rect width="1080" height="1920" fill="{Y}"/>'
        sc = 1.12 - .12 * ease((t - 10.6) / .15)
        o += f'<g transform="translate(540,860) scale({sc:.3f})">'
        o += txt(0, 0, "ZU VIEL FÜR", 160, K, 400, "middle", 1, "Anton")
        o += txt(0, 190, "«GEHT SCHON».", 160, K, 400, "middle", 1, "Anton") + '</g>'
    else:
        o += f'<rect width="1080" height="1920" fill="{K}"/>'
        o += show(t, 12.6, 540, 780, "Ist dein Job", 120, WH, 400, "middle", "Anton", .2)
        o += show(t, 12.7, 540, 920, "mehr als", 120, WH, 400, "middle", "Anton", .2)
        o += show(t, 12.8, 540, 1060, "«geht schon»?", 120, Y, 400, "middle", "Anton", .2)
        o += show(t, 13.3, 540, 1220, "Ehrliche Antwort in die Kommentare.", 46, WH, 600, "middle")
        hc = WH
    o += txt(540, 1520, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, Y)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
