"""K22 Verdiene ich genug? Tweet-Stil (Lohngespräch vorbereiten: Lohn mit Salarium des BFS vergleichen), Corporate Design Variante B. Aufruf: python3 K22_verdiene_ich_genug.py <ausgabeordner>
Fakten geprüft 24.12.2026: statistik.admin.ch/de/news/2026-0492 (Salarium 2024, BFS, Daten der Lohnstrukturerhebung 2024, Kriterien Branche, Region, Berufsgruppe, Ausbildung, Alter)."""
import sys
from gw_design import *
SLIDES = [
    '«Verdiene ich eigentlich *genug*?»\n\nFolie 2 zeigt dir, wo du heute nachschauen kannst.',
    'Das Bundesamt für Statistik hat einen Lohnrechner. Er heisst Salarium.',
    'Du wählst Branche, Region, Berufsgruppe, Ausbildung und Alter. Dann siehst du, was in ähnlichen Stellen bezahlt wird.',
    'Leg deinen Lohn daneben.\n\nDarunter, ungefähr gleich oder darüber?',
    'Darunter ist kein Urteil über dich. Es ist ein Grund für ein Gespräch:\n\n«Ich habe meinen Lohn verglichen. Können wir im Januar darüber reden?»',
    'Mach heute einen Screenshot.\n\nDu bleibst? Er gehört ins Lohngespräch. Du wechselst? In die Bewerbung.',
]
QUELLE = {2: 'Quelle: Bundesamt für Statistik, Salarium 2024, Daten der Lohnstrukturerhebung 2024, Schweiz', 3: 'Statistische Werte, keine Lohnberatung'}

def tweet(t, i):
    dark = i in (1, 6); c = WHITE if dark else NIGHT; sub = MUTED if dark else INK2
    kopf = f'<div style="display:flex;align-items:center;gap:34px;margin-top:{150 if i == 1 else 110}px">{LOGO.format(s=170)}<div><b style="font-size:58px">Gleiswechsel</b><br><span style="font-size:46px;color:{sub}">@gleis.wechsel</span></div></div>'
    absatz = "".join(f'<p style="font-size:80px;font-weight:500;line-height:1.22;letter-spacing:-.02em;text-wrap:pretty;margin-top:{64 if n == 0 else 50}px">{mark(x)}</p>' for n, x in enumerate(t.split("\n\n")))
    q = f'<p style="position:absolute;left:96px;right:96px;bottom:110px;font-size:32px;line-height:1.35;color:{sub}">{QUELLE[i]}</p>' if i in QUELLE else ""
    knopf = q + f'<div style="position:absolute;left:96px;right:96px;bottom:110px;display:flex;justify-content:space-between;align-items:center;background:{GREEN};color:{NIGHT};padding:34px 40px;border-radius:18px;font-size:36px;font-weight:800">Link in der Bio<svg width="64" height="40" viewBox="0 0 64 40"><path d="M0 20H56M40 4L58 20L40 36" fill="none" stroke="{NIGHT}" stroke-width="7"/></svg></div>' if i == 6 else ""
    knopf = knopf if i == 6 else q
    return page("karussell", f'<span style="position:absolute;right:96px;top:88px;font-size:28px;font-weight:500;color:{sub}">{i} / 6</span>' + kopf + absatz + knopf, dark=dark)
render({f"gleiswechsel_karussell_verdiene_ich_genug_{i}": ("karussell", tweet(t, i)) for i, t in enumerate(SLIDES, 1)}, sys.argv[1])
