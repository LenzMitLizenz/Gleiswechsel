"""t85 Der freie Tag (Experiment «Schärfer», Format A Zeitschleife, branchenoffen: Pflege, Detailhandel, Gastro, Logistik).
Dienstplan-Blatt: Samstag FREI -> Sonntag FREI -> Mittwoch FREI -> Freitag FREI, jedes Mal eine Nachricht
«Kannst du kurz einspringen?» usw. -> zurück zu Samstag mit Stempel «WOCHE 6». Letztes Bild = erstes Bild ohne
Stempel, darum nahtloser Loop. Kopfzeile «POV: Du hast frei.» ab Frame 1 (Hook-Befund 11.12.: t72 ohne Kopfzeile verlor 70 %).
Kein Büro, keine App-Marke. Ton: _sfx (nur Effekte, Erinnerung) und Version mit music2.py (piano, moll).
Aufruf: python3 t85_freier_tag.py [zielordner]"""
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scene import *
import mix, numpy as np
from scipy.io import wavfile
from t72_kuendigungskalender import audio, punch
NAME = "t85_freier_tag"; DUR = 9.9
BGC = "#14233F"; GN = "#2BB673"; RD = "#E5484D"; WH = "#FFFFFF"; BK = "#141414"; GY = "#6B7A90"
AB, ID = "Archivo Black", "Inter Display"
X0, X1, YB, YP, YE = 110, 970, 520, 650, 1330
T = [0, 1.75, 3.5, 5.25, 7.0]
PAGES = [("SAMSTAG", "«Kannst du kurz", "einspringen?»"),
         ("SONNTAG", "«Nur bis Mittag,", "okay?»"),
         ("MITTWOCH", "«Wir sind halt", "so knapp.»"),
         ("FREITAG", "«Du bist die Einzige,", "die kann.»"),
         ("SAMSTAG", "«Kannst du kurz", "einspringen?»")]
STAMP = 7.35


def header():
    return txt(540, 330, "POV: Du hast frei.", 76, WH, 800, "middle", 1, ID)


def band(label):
    o = f'<rect x="{X0}" y="{YB}" width="{X1-X0}" height="{YP-YB}" rx="16" fill="{GN}"/>'
    o += f'<rect x="{X0}" y="{YP-20}" width="{X1-X0}" height="20" fill="{GN}"/>'
    o += txt(330, YB + 90, label, 60, WH, 400, "middle", 1, AB)
    o += f'<rect x="640" y="{YB+28}" width="270" height="76" rx="38" fill="{WH}"/>'
    o += txt(775, YB + 84, "FREI", 50, GN, 400, "middle", 1, AB)
    return o


def sheet(l1, l2):
    o = f'<rect x="{X0}" y="{YP}" width="{X1-X0}" height="{YE-YP}" fill="{WH}"/>'
    # Dienstplan-Raster als Andeutung oben
    for k in range(7):
        x = X0 + 40 + k * 112
        o += f'<rect x="{x}" y="{YP+40}" width="90" height="56" rx="8" fill="{"#DFF3E8" if k in (5, 6) else "#EEF1F5"}"/>'
    # Nachricht (Sprechblase, kein App-Design)
    o += f'<rect x="{X0+50}" y="{YP+150}" width="{X1-X0-100}" height="330" rx="40" fill="#EEF1F5"/>'
    o += f'<path d="M {X0+110} {YP+478} L {X0+90} {YP+540} L {X0+170} {YP+478} Z" fill="#EEF1F5"/>'
    o += txt(540, YP + 290, l1, 66, BK, 800, "middle", 1, ID)
    o += txt(540, YP + 380, l2, 66, BK, 800, "middle", 1, ID)
    return o


def torn(t, st, pg):
    p = (t - st) / .38
    if p >= 1 or p < 0: return ""
    e = p * p
    return (f'<g opacity="{1-e:.2f}" transform="translate({-160*e:.0f} {700*e:.0f}) rotate({-28*e:.1f} {X0} {YP})">'
            + sheet(pg[1], pg[2]) + '</g>')


def draw(t):
    idx = max(i for i, s in enumerate(T) if t >= s)
    lab, l1, l2 = PAGES[idx]
    o = header() + band(lab)
    sc = punch(t, T[idx]) if idx else 1
    o += f'<g transform="translate(540 990) scale({sc:.3f}) translate(-540 -990)">' + sheet(l1, l2) + '</g>'
    if idx: o += torn(t, T[idx], PAGES[idx - 1])
    if t >= STAMP:   # Stempel WOCHE 6
        p = ease((t - STAMP) / .18); s = 1.6 - .6 * p
        o += (f'<g opacity="{p:.2f}" transform="translate(540 1255) rotate(-7) scale({s:.3f})">'
              f'<rect x="-270" y="-92" width="540" height="150" rx="18" fill="{WH}" stroke="{RD}" stroke-width="12"/>'
              + txt(0, 22, "WOCHE 6", 100, RD, 400, "middle", 1, AB) + '</g>')
    return o


if __name__ == "__main__":
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
    render2(NAME, DUR, draw, BGC)
    sfx = [(0.05, mix.noise(.08, .12, 40), .8)]
    for st in T[1:]:
        sfx += [(st - .05, mix.whoosh(.35, .4, False), 1), (st, mix.noise(.18, .22, 18), 1)]
    sfx += [(STAMP, mix.boom(.7, .7), 1), (STAMP + .02, mix.noise(.12, .5, 30), 1)]
    for suffix, mus in (("_sfx", None), ("", "musik")):
        wav = None
        if mus:
            wav = f"{NAME}_musik.wav"
            subprocess.run(["python3", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "music2.py"),
                            str(DUR), wav, str(STAMP), "moll", "piano"], check=True)
        m = audio(sfx, DUR, wav)
        wavfile.write(f"{NAME}_mix.wav", mix.SR, (m * 32767).astype(np.int16))
        af = ["-af", "loudnorm=I=-14:TP=-1.5"] if mus else []
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{NAME}_stumm.mp4", "-i", f"{NAME}_mix.wav",
                        "-map", "0:v", "-map", "1:a", "-c:v", "copy", *af, "-c:a", "aac", "-b:a", "192k",
                        "-ar", "44100", "-shortest", f"{out}/{NAME}{suffix}.mp4"], check=True)
        os.remove(f"{NAME}_mix.wav")
        if wav: os.remove(wav)
    os.remove(f"{NAME}_stumm.mp4")
    print("ok", out)
