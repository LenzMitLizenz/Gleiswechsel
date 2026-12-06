"""t40 Das 30-Minuten-Meeting: Wiedererkennung/Humor (B), Look V4 Fake-Interface Videocall-Raster
(Hellmodus Mint / Weiss / Grün / Pastellkacheln). Sechs Kacheln, eine nach der anderen kippt
(Kamera aus, Zmittag mit Mikro an, eingefroren, falscher Bildschirm), «Du» schreibt in den Chat,
Pointe: Folgetermin über 60 Minuten. Keine echten Marken, erfundene Oberfläche.
Ton: eigene Effektspur, keine Musik (Entscheid 6.12., Musik beim Posten wählen).
Aufruf: python3 t40_meeting.py [zielordner]"""
import sys, os, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
NAME = "t40_meeting"; DUR = 16.0
MINT = "#E6FBF1"; G = "#00A86B"; DK = "#0F2A1E"; WH = "#FFFFFF"; GR = "#7A8C84"; R = "#FF4D4D"
# (Name, Initiale, Kachelfarbe, Avatarfarbe, Ereigniszeit, Status)
TILES = [
    ("Teamleitung", "T", "#C8F5DC", "#2E8B57", 7.0, "Noch ganz kurz ..."),
    ("Marketing", "M", "#FFE3B3", "#E08A00", 2.2, "Kamera aus"),
    ("IT", "I", "#D7E3FF", "#3A64D8", 3.4, "Zmittag, Mikro an"),
    ("Praktikum", "P", "#FFD3E0", "#D6336C", 4.6, "eingefroren"),
    ("Projektleitung", "L", "#E8D9FF", "#7048E8", 5.8, "falscher Bildschirm"),
    ("Du", "D", "#FFF3A6", "#B08900", 99, ""),
]
CHAT = 8.0; TOAST = 10.0; END = 12.4


def clock(t):
    s = int(58 * 60 + 4 + t * 95)
    h, r = divmod(s, 3600); m, sec = divmod(r, 60)
    return f"{h}:{m:02d}:{sec:02d}" if h else f"{m:02d}:{sec:02d}"


def tile(t, k):
    name, ini, bg, av, ev, st = TILES[k]
    x = 70 + (k % 2) * 490; y = 500 + (k // 2) * 300; w, h = 450, 280
    on = t >= ev
    o = ""
    speaking = (k == 0 and not on) or (k == 0 and on)
    fill = "#2A2F2D" if (on and st == "Kamera aus") else bg
    o += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="{fill}"/>'
    if speaking and t < TOAST:
        o += f'<rect x="{x - 4}" y="{y - 4}" width="{w + 8}" height="{h + 8}" rx="26" fill="none" stroke="{G}" stroke-width="8"/>'
    cx, cy = x + w / 2, y + 120
    if on and st == "Kamera aus":
        o += f'<circle cx="{cx}" cy="{cy}" r="58" fill="#4A514E"/>'
        o += txt(cx, cy + 22, ini, 64, WH, 800, "middle", 1, "Inter Display")
    elif on and st == "falscher Bildschirm":
        # erfundener Bildschirm: Ferien-Suchfenster mit Palme aus Formen
        o += f'<rect x="{x + 30}" y="{y + 24}" width="{w - 60}" height="170" rx="10" fill="{WH}" stroke="{GR}" stroke-width="3"/>'
        o += f'<rect x="{x + 30}" y="{y + 24}" width="{w - 60}" height="30" rx="10" fill="#DDE3E0"/>'
        o += f'<rect x="{x + 50}" y="{y + 70}" width="{w - 100}" height="110" rx="8" fill="#9BE3FF"/>'
        o += f'<rect x="{x + 50}" y="{y + 150}" width="{w - 100}" height="30" fill="#FFE08A"/>'
        o += f'<rect x="{x + 222}" y="{y + 92}" width="10" height="62" fill="#8A5A2B"/>'
        o += f'<ellipse cx="{x + 227}" cy="{y + 90}" rx="44" ry="14" fill="#2E8B57"/>'
        o += txt(x + 70, y + 108, "Last Minute ...", 26, DK, 700, "start", 1, "Inter")
    else:
        o += f'<circle cx="{cx}" cy="{cy}" r="58" fill="{av}"/>'
        eye = 'r="7"' if not (k == 5 and t >= CHAT - .6) else 'r="3"'
        o += f'<circle cx="{cx - 20}" cy="{cy - 8}" {eye} fill="{WH}"/><circle cx="{cx + 20}" cy="{cy - 8}" {eye} fill="{WH}"/>'
        mouth = f'M{cx - 20},{cy + 22} L{cx + 20},{cy + 22}' if k == 5 else f'M{cx - 20},{cy + 18} Q{cx},{cy + 32} {cx + 20},{cy + 18}'
        o += f'<path d="{mouth}" stroke="{WH}" stroke-width="6" fill="none" stroke-linecap="round"/>'
        if on and st == "Zmittag, Mikro an":
            o += f'<ellipse cx="{cx + 62}" cy="{cy + 40}" rx="40" ry="12" fill="{WH}" stroke="{GR}" stroke-width="3"/>'
            o += f'<path d="M{cx + 40},{cy + 36} Q{cx + 62},{cy + 10} {cx + 84},{cy + 36}" fill="#F2A65A"/>'
        if on and st == "eingefroren":
            o += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="#9BB8FF" opacity=".45"/>'
            o += f'<rect x="{cx - 60}" y="{cy - 90}" width="120" height="14" fill="#9BB8FF" opacity=".9"/>'
    # Namenszeile
    o += f'<rect x="{x + 14}" y="{y + h - 54}" width="{len(name) * 17 + 30}" height="40" rx="10" fill="{DK}" opacity=".78"/>'
    o += txt(x + 29, y + h - 25, name, 26, WH, 600, "start", 1, "Inter")
    mic_off = k in (1, 3, 4, 5) or (k == 2 and not on)
    o += f'<circle cx="{x + w - 36}" cy="{y + h - 34}" r="18" fill="{R if mic_off else G}"/>'
    # Status-Pille
    if on and st:
        p = ease((t - ev) / .2)
        pw = len(st) * 17 + 44
        o += f'<g opacity="{p:.2f}"><rect x="{cx - pw / 2}" y="{y + 196 - 40 + 10 * (1 - p):.0f}" width="{pw}" height="52" rx="26" fill="{WH}" stroke="{DK}" stroke-width="3"/>'
        o += txt(cx, y + 196 - 4 + 10 * (1 - p), st, 29, DK, 700, "middle", 1, "Inter Display") + '</g>'
    return o


def draw(t):
    o = ""
    if t < END:
        o += f'<rect width="1080" height="1920" fill="{MINT}"/>'
        # Kopf: Hook
        o += f'<rect x="60" y="250" width="960" height="200" rx="26" fill="{WH}" stroke="{DK}" stroke-width="5"/>'
        o += txt(100, 335, "Geplant: 30 Minuten.", 70, DK, 400, "start", 1, "Anton")
        o += txt(100, 422, "Läuft seit:", 58, GR, 700, "start", 1, "Inter Display")
        o += txt(990, 422, clock(t), 74, R, 400, "end", 1, "Anton")
        o += f'<circle cx="960" cy="312" r="14" fill="{R}" opacity="{.4 + .6 * (int(t * 2) % 2):.1f}"/>'
        o += txt(935, 322, "REC", 28, R, 800, "end", 1, "Inter")
        for k in range(6): o += tile(t, k)
        # Steuerleiste
        for k, (cx, c) in enumerate(((380, "#DDE3E0"), (480, "#DDE3E0"), (600, "#DDE3E0"), (720, R))):
            o += f'<circle cx="{cx}" cy="1430" r="34" fill="{c}"/>'
        o += f'<rect x="698" y="1424" width="44" height="12" rx="6" fill="{WH}"/>'
        if t >= CHAT:
            p = ease((t - CHAT) / .25)
            o += f'<g transform="translate(0,{30 * (1 - p):.0f})" opacity="{p:.2f}">'
            o += f'<rect x="110" y="880" width="860" height="250" rx="28" fill="{DK}"/>'
            o += txt(160, 950, "Du, im Chat:", 36, "#8FE3B9", 700, "start", 1, "Inter")
            o += txt(160, 1025, "Das hätte eine Mail", 62, WH, 800, "start", 1, "Inter Display")
            o += txt(160, 1095, "sein können.", 62, WH, 800, "start", 1, "Inter Display") + '</g>'
        if t >= TOAST:
            p = ease((t - TOAST) / .2)
            o += f'<rect width="1080" height="1920" fill="{DK}" opacity="{.45 * p:.2f}"/>'
            o += f'<g transform="translate(540,1020) scale({1.15 - .15 * p:.3f})" opacity="{p:.2f}">'
            o += f'<rect x="-470" y="-170" width="940" height="330" rx="28" fill="{WH}" stroke="{G}" stroke-width="8"/>'
            o += txt(0, -88, "NEUE EINLADUNG", 36, G, 800, "middle", 1, "Inter", 4)
            o += txt(0, 0, "Folgetermin:", 74, DK, 400, "middle", 1, "Anton")
            o += txt(0, 100, "60 Minuten.", 96, R, 400, "middle", 1, "Anton") + '</g>'
        hc = DK
    else:
        o += f'<rect width="1080" height="1920" fill="{G}"/>'
        o += show(t, END, 540, 720, "Dein längstes", 112, WH, 400, "middle", "Anton", .2)
        o += show(t, END + .15, 540, 850, "30-Minuten-Meeting?", 104, "#FFF3A6", 400, "middle", "Anton", .2)
        o += show(t, END + .6, 540, 1010, "Schick das deinem Meeting-Buddy.", 50, WH, 700, "middle", "Inter Display", .2)
        hc = WH
    o += txt(540, 1525, "@gleis.wechsel", 36, hc, 600, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, MINT)
    os.makedirs(out, exist_ok=True); shutil.move(f"{NAME}_stumm.mp4", f"{out}/{NAME}.mp4")
