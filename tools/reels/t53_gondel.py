"""t53 Gondel steckt fest: Schock-Hook (A), Look V2 Comic-Szene (Abendrosa / Lila-Berge / Signalrot / Schwarz).
Erster Frame: eine Comic-Gondel ruckt am Seil und bleibt mitten in der Luft hängen, «GONDEL STECKT FEST!».
Danach: seit drei Jahren gleiche Höhe, der Lautsprecher am Mast wiederholt jedes Jahr «Weiterfahrt in Kürze.».
Wende (Drop): Warte nicht auf die Durchsage. Auflösung: eine Strickleiter «PLAN» fällt aus der Gondel,
die Figur klettert Sprosse für Sprosse (Abend 1 bis 4) sicher nach unten. Niemand wird verletzt, keine Kündigungsaufforderung.
Metapher: Stillstand im Job, Fortschritt wird angekündigt, kommt aber nicht. Zielperson zum Weiterschicken: wer auch festhängt.
Trend-Check 6.12. 21 Uhr nicht möglich (vidIQ-Guthaben leer), Muster aus früheren Läufen: absurder Kontrast im ersten Frame.
Beat: trap aus tools/beats.py, Drop auf der Wende (7.4 s), davor eigene Comic-Effekte.
Aufruf: python3 t53_gondel.py [zielordner]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix
NAME = "t53_gondel"; DUR = 16.0
SK1 = "#FF7FA8"; SK2 = "#FFC9DA"; LI = "#9C8CFF"; LI2 = "#7A68E8"; SN = "#FFFFFF"; RD = "#E8322B"; RD2 = "#B8231E"
K = "#1A1530"; YE = "#FFE14D"; WH = "#FFFFFF"; GL = "#BFE9FF"
P1 = 2.4; P2 = 4.6; WENDE = 7.4; P4 = 9.8; END = 12.4
CX, CY = 540, 470  # Aufhängepunkt am Seil


def comic(x, y, s, fs, c=WH, fam="Anton", op=1, sw=None, rot=0):
    sw = sw or max(6, fs // 9)
    g = f'<g transform="rotate({rot} {x} {y})" opacity="{op:.2f}">'
    g += f'<text x="{x}" y="{y}" text-anchor="middle" font-family="{fam}" font-size="{fs}" fill="{c}" stroke="{K}" stroke-width="{sw}" stroke-linejoin="round" paint-order="stroke">{esc(s)}</text>'
    return g + '</g>'


def burst(cx, cy, r1, r2, n, col, rot=0):
    pts = []
    for i in range(2 * n):
        a = math.pi * i / n + rot
        r = r1 if i % 2 == 0 else r2
        pts.append(f"{cx + r * math.cos(a):.0f},{cy + r * math.sin(a) * .6:.0f}")
    return f'<polygon points="{" ".join(pts)}" fill="{col}" stroke="{K}" stroke-width="8" stroke-linejoin="round"/>'


JOLTS = [0.0, P2, P2 + 1.0, WENDE]


def swing(t):
    a = 0
    for j in JOLTS:
        if t >= j:
            d = t - j
            a += (16 if j == 0 else 7) * math.exp(-d * 1.6) * math.sin(d * 7)
    return a


def shake(t):
    for j in JOLTS:
        d = t - j
        if 0 <= d < .25:
            k = (1 - d / .25) * (22 if j in (0, WENDE) else 10)
            return k * math.sin(t * 95), k * math.cos(t * 81)
    return 0, 0


def scenery(t):
    o = f'<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{SK1}"/><stop offset="1" stop-color="{SK2}"/></linearGradient></defs>'
    o += '<rect width="1080" height="1920" fill="url(#sky)"/>'
    o += f'<circle cx="860" cy="760" r="110" fill="{YE}" opacity=".9"/>'
    # Berge
    o += f'<polygon points="-50,1250 220,820 420,1050 640,760 900,1080 1130,880 1130,1250" fill="{LI}" stroke="{K}" stroke-width="7" stroke-linejoin="round"/>'
    o += f'<polygon points="220,820 170,900 230,880 270,920 300,880" fill="{SN}" stroke="{K}" stroke-width="5" stroke-linejoin="round"/>'
    o += f'<polygon points="640,760 580,860 640,830 690,880 720,850" fill="{SN}" stroke="{K}" stroke-width="5" stroke-linejoin="round"/>'
    o += f'<polygon points="-50,1250 300,1080 560,1180 820,1060 1130,1180 1130,1920 -50,1920" fill="{SN}" stroke="{K}" stroke-width="7" stroke-linejoin="round"/>'
    for x, y in [(160, 1230), (930, 1210), (420, 1300)]:  # Tannen
        o += f'<polygon points="{x},{y - 90} {x - 40},{y} {x + 40},{y}" fill="#2F8F6B" stroke="{K}" stroke-width="5" stroke-linejoin="round"/>'
    # Mast links
    o += f'<polygon points="70,1260 110,380 130,380 170,1260" fill="#8A8FA8" stroke="{K}" stroke-width="7" stroke-linejoin="round"/>'
    for y in range(460, 1240, 110):
        o += f'<line x1="{120 - (y - 380) * .055:.0f}" y1="{y}" x2="{120 + (y - 380) * .055:.0f}" y2="{y + 80}" stroke="{K}" stroke-width="4"/>'
    o += f'<rect x="60" y="370" width="120" height="26" rx="6" fill="#5C6180" stroke="{K}" stroke-width="6"/>'
    # Lautsprecher
    o += f'<polygon points="150,420 200,395 200,465 150,440" fill="{YE}" stroke="{K}" stroke-width="6" stroke-linejoin="round"/>'
    # Seil
    o += f'<line x1="120" y1="{CY + 420 * .19:.0f}" x2="1080" y2="{CY - 540 * .19:.0f}" stroke="{K}" stroke-width="7"/>'
    return o


def figure(x, y, s=1, wave=0):
    o = f'<g transform="translate({x} {y}) scale({s})">'
    o += f'<rect x="-34" y="20" width="68" height="90" rx="26" fill="#3B5BDB" stroke="{K}" stroke-width="6"/>'
    o += f'<circle cx="0" cy="-10" r="40" fill="#FFD7B5" stroke="{K}" stroke-width="6"/>'
    o += f'<circle cx="-14" cy="-14" r="5" fill="{K}"/><circle cx="14" cy="-14" r="5" fill="{K}"/>'
    o += f'<path d="M-12,8 Q0,{24 if wave else 14} 12,8" stroke="{K}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    return o + '</g>'


def gondola(t, climb):
    a = swing(t)
    o = f'<g transform="rotate({a:.2f} {CX} {CY})">'
    o += f'<circle cx="{CX}" cy="{CY}" r="20" fill="#5C6180" stroke="{K}" stroke-width="6"/>'
    o += f'<rect x="{CX - 10}" y="{CY}" width="20" height="130" fill="#5C6180" stroke="{K}" stroke-width="6"/>'
    o += f'<rect x="{CX - 190}" y="{CY + 120}" width="380" height="340" rx="40" fill="{RD}" stroke="{K}" stroke-width="9"/>'
    o += f'<rect x="{CX - 190}" y="{CY + 380}" width="380" height="80" rx="30" fill="{RD2}" stroke="{K}" stroke-width="9"/>'
    o += f'<rect x="{CX - 150}" y="{CY + 160}" width="300" height="170" rx="22" fill="{GL}" stroke="{K}" stroke-width="7"/>'
    if climb < 0:  # Figur im Fenster
        o += f'<g clip-path="none">{figure(CX - 40, CY + 260, 1.0)}</g>'
        o += f'<rect x="{CX - 150}" y="{CY + 300}" width="300" height="30" fill="{GL}" stroke="none"/>'
        o += f'<line x1="{CX - 150}" y1="{CY + 330}" x2="{CX + 150}" y2="{CY + 330}" stroke="{K}" stroke-width="7"/>'
    o += f'<line x1="{CX - 110}" y1="{CY + 170}" x2="{CX - 60}" y2="{CY + 220}" stroke="{WH}" stroke-width="10" stroke-linecap="round" opacity=".8"/>'
    o += '</g>'
    return o


def ladder(t):
    p = ease((t - P4) / .5)
    top = CY + 460; bot = top + 270 * p
    o = f'<line x1="{CX - 50}" y1="{top}" x2="{CX - 50}" y2="{bot:.0f}" stroke="{YE}" stroke-width="12"/>'
    o += f'<line x1="{CX + 50}" y1="{top}" x2="{CX + 50}" y2="{bot:.0f}" stroke="{YE}" stroke-width="12"/>'
    o += f'<line x1="{CX - 50}" y1="{top}" x2="{CX - 50}" y2="{bot:.0f}" stroke="{K}" stroke-width="3"/>'
    o += f'<line x1="{CX + 50}" y1="{top}" x2="{CX + 50}" y2="{bot:.0f}" stroke="{K}" stroke-width="3"/>'
    for i in range(4):
        y = top + 55 + i * 60
        if y < bot:
            o += f'<rect x="{CX - 56}" y="{y - 8}" width="112" height="16" rx="6" fill="{YE}" stroke="{K}" stroke-width="5"/>'
            o += comic(CX + 140, y + 12, f"ABEND {i + 1}", 42, WH, "Anton", 1, 6)
    o += f'<rect x="{CX - 95}" y="{top - 60}" width="190" height="64" rx="14" fill="{YE}" stroke="{K}" stroke-width="7"/>'
    o += txt(CX, top - 12, "PLAN", 48, K, 400, "middle", 1, "Anton")
    # Figur klettert
    q = ease((t - P4 - .6) / 1.8)
    fy = top + 20 + q * 170
    o += figure(CX, fy, .9, 1)
    return o


def capbox(lines, fs=62, col=WH):
    h = 70 + len(lines) * (fs + 22)
    y0 = 1230
    o = f'<rect x="80" y="{y0}" width="920" height="{h}" rx="34" fill="{K}"/>'
    y = y0 + 40 + fs * .82
    for s, c in lines:
        o += txt(540, y, s, fs, c or col, 800, "middle", 1, "Inter Display")
        y += fs + 22
    return o


def draw(t):
    sx, sy = shake(t)
    o = f'<g transform="translate({sx:.1f} {sy:.1f})">' + scenery(t)
    o += gondola(t, 1 if t >= P4 else -1)
    if t >= P4 and t < END + .4:
        o += ladder(t)
    # oberer Bereich
    if t < P1:
        sc = 1 + .2 * max(0, 1 - t / .2)
        o += f'<g transform="translate(540 370) scale({sc:.3f}) translate(-540 -370)">'
        o += comic(540, 370, "GONDEL STECKT FEST!", 108, YE, "Anton", 1, 14, -2) + '</g>'
        if t < 1.0:
            o += burst(830, 600, 150, 95, 10, YE, t * 2)
            o += comic(830, 630, "RUCK!", 84, RD, "Anton", 1, 10, 8)
    elif t < P2:
        k = min(2, int((t - P1 - .3) / .55)) if t > P1 + .3 else 0
        yr = ["2024", "2025", "2026"][k]
        o += comic(540, 390, yr, 150, WH, "Anton", 1, 16)
        o += capbox([("Seit drei Jahren.", None), ("Gleiche Höhe.", YE)])
    elif t < WENDE:
        p = ease((t - P2) / .25)
        o += f'<g transform="translate(220 330) scale({p:.3f}) translate(-220 -330)">'
        o += f'<path d="M230,250 L980,250 Q1010,250 1010,280 L1010,380 Q1010,410 980,410 L300,410 L215,445 L250,410 L230,410 Q200,410 200,380 L200,280 Q200,250 230,250 Z" fill="{WH}" stroke="{K}" stroke-width="8" stroke-linejoin="round"/>'
        o += txt(605, 352, "«Weiterfahrt in Kürze.»", 56, K, 800, "middle", 1, "Inter Display") + '</g>'
        n = 1 + sum(1 for x in (P2 + .6, P2 + 1.2) if t >= x)
        o += comic(860, 520, f"{n}x", 90, YE, "Anton", 1, 12, 10) if t >= P2 + .2 else ""
        o += capbox([("Jedes Jahr dieselbe", None), ("Durchsage.", YE)])
    elif t < P4:
        d = t - WENDE
        sc = 1 + .25 * max(0, 1 - d / .15)
        o += f'<g transform="translate(540 330) scale({sc:.3f}) translate(-540 -330)">'
        o += comic(540, 345, "WARTE NICHT AUF", 96, WH, "Anton", 1, 14, -2)
        o += comic(540, 452, "DIE DURCHSAGE.", 104, YE, "Anton", 1, 14, -2) + '</g>'
        if d < .08:
            o += f'<rect width="1080" height="1920" fill="{WH}" opacity=".85"/>'
    elif t < END:
        o += capbox([("Bau dir den Ausstieg.", None), ("Abend für Abend.", YE)])
    o += '</g>'
    if t >= END:
        p = ease((t - END) / .3)
        o += f'<rect width="1080" height="1920" fill="{K}" opacity="{.88 * p:.2f}"/>'
        sc = .8 + .2 * p
        o += f'<g transform="translate(540 700) scale({sc:.3f}) translate(-540 -700)" opacity="{p:.2f}">'
        o += comic(540, 560, "WER HÄNGT", 170, WH, "Anton", 1, 0)
        o += comic(540, 760, "AUCH FEST?", 170, YE, "Anton", 1, 0) + '</g>'
        o += show(t, END + .4, 540, 930, "Schick es weiter.", 64, WH, 800, "middle", "Inter Display", .25)
        o += show(t, END + .7, 540, 1040, "FAHRKARTE = Warteliste", 58, SK2, 700, "middle", "Inter Display", .25)
        hc = WH
    else:
        hc = K
    o += txt(540, 1520, "@gleis.wechsel", 38, hc, 700, "middle")
    return o


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    render2(NAME, DUR, draw, SK1)
    sfx = [(0, mix.boom(.9, .8), 1), (0, mix.noise(.5, .45, 8), 1), (.05, mix.square(220, 120, .4, .22), 1),
           (.3, mix.square(1400, 900, .5, .12), .8)]  # Quietschen
    for i in range(3): sfx.append((P1 + .3 + i * .55, mix.blip(660 + i * 110, .07, .25), 1))
    sfx += [(P2, mix.buzz(.3, .25), 1), (P2 + .05, mix.arp([523, 659, 784], .12, .2), 1),
            (P2 + 1.0, mix.square(300, 200, .2, .15), 1), (P2 + 1.6, mix.arp([523, 659, 784], .12, .2), 1)]
    sfx += [(WENDE - .8, mix.riser(.8, .3), 1), (WENDE, mix.boom(.9, .75), 1), (WENDE, mix.whoosh(.3, .3), 1)]
    sfx += [(P4, mix.whoosh(.5, .35, False), 1)]
    for i in range(4): sfx.append((P4 + .8 + i * .42, mix.blip(440 + i * 120, .06, .22), 1))
    sfx += [(END, mix.boom(.8, .6), 1), (END + .7, mix.ping(1320, .35, .25), 1)]
    mix.finish(NAME, DUR, "trap", WENDE, sfx, out)
