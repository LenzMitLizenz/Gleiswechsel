"""Serie «Würdest du nie akzeptieren»: 3 Folien (Privat, Im Job, Was du tun kannst). Corporate Design Variante B (gw_design.py daneben legen).
Aufruf: python3 serie_wuerdest_du_nie.py <ausgabeordner>"""
import sys, os, html
from playwright.sync_api import sync_playwright
from gw_design import *
OUT = sys.argv[1]
def person(x, f, dash=False, fill='none'):
    d = 'stroke-dasharray="14 12"' if dash else ''
    return f'<g fill="{fill}" stroke="{f}" stroke-width="9" {d}><circle cx="{x}" cy="62" r="38"/><path d="M{x-70} 210 v-22 a70 66 0 0 1 140 0 v22 z"/></g>'
def plate(x, f, dash=False):
    d = 'stroke-dasharray="14 12"' if dash else ''
    return f'<g fill="none" stroke="{f}" stroke-width="9" {d}><circle cx="{x}" cy="115" r="92"/><circle cx="{x}" cy="115" r="54"/></g>'
def dots(f, a, sq):
    s = ''
    for i in range(12):
        x, c = 28 + i*72, (a if i == 11 else 'none')
        st = a if i == 11 else f
        s += (f'<rect x="{x-24}" y="91" width="48" height="48" rx="6" fill="{c}" stroke="{st}" stroke-width="8"/>' if sq
              else f'<circle cx="{x}" cy="115" r="24" fill="{c}" stroke="{st}" stroke-width="8"/>')
    return s
def bubbles(f, a):
    s = ''
    for i in range(3):
        s += f'<rect x="{i*190}" y="60" width="160" height="96" rx="26" fill="{f}"/><path d="M{i*190+112} 150 h36 v36 z" fill="{f}"/>'
    return s + f'<rect x="604" y="64" width="160" height="88" rx="26" fill="none" stroke="{a}" stroke-width="8" stroke-dasharray="14 12"/>'
def tally(f, a, n=5):
    s = ''.join(f'<path d="M{20+i*56} 30 V200" stroke="{f}" stroke-width="14" stroke-linecap="round"/>' for i in range(min(n, 4)))
    return s + (f'<path d="M-10 176 L228 54" stroke="{a}" stroke-width="14" stroke-linecap="round"/>' if n > 4 else '')
def bars(f, a):  # Jahr um Jahr durchgestrichen, das nächste wieder offen
    o = ''
    for i, y in enumerate((2024, 2025, 2026, 2027)):
        x = i*212; last = i == 3
        o += f'<rect x="{x+4}" y="50" width="190" height="130" rx="10" fill="none" stroke="{a if last else f}" stroke-width="8" {'stroke-dasharray="14 12"' if last else ''}/><text x="{x+99}" y="136" text-anchor="middle" font-size="60" font-weight="800" fill="{a if last else f}">{y}</text>'
        if not last: o += f'<path d="M{x+22} 160 L{x+176} 70" stroke="{a}" stroke-width="9"/>'
    return o
def tag(f, a, t):
    return f'<path d="M0 115 L70 40 H470 V190 H70 Z" fill="none" stroke="{f}" stroke-width="9" stroke-linejoin="round"/><circle cx="82" cy="115" r="14" fill="{f}"/><text x="125" y="140" font-size="72" font-weight="800" fill="{f}">{t}</text>'
def stack(f, a):
    return ''.join(f'<rect x="{i*20}" y="{170-i*48}" width="300" height="38" rx="6" fill="{f if i<3 else a}"/>' for i in range(4)) + f'<path d="M420 208 H860" stroke="{f}" stroke-width="9"/><text x="420" y="180" font-size="72" font-weight="800" fill="{f}">+ 0 Franken</text>'
def road(f, a):
    return f'<path d="M0 190 H820" stroke="{f}" stroke-width="9"/><g fill="none" stroke="{f}" stroke-width="9"><circle cx="120" cy="130" r="55"/><circle cx="330" cy="130" r="55"/><path d="M120 130 L185 50 H290 L330 130 M185 50 L225 130 H120 M225 130 L290 50 M275 28 h40"/></g><path d="M470 130 H770 M720 90 L770 130 L720 170" fill="none" stroke="{a}" stroke-width="12"/>'
def names(f, a):
    return f'<rect x="4" y="20" width="300" height="190" rx="8" fill="none" stroke="{f}" stroke-width="9"/><path d="M44 70 H264 M44 110 H264" stroke="{f}" stroke-width="12"/><path d="M44 165 H190" stroke="{a}" stroke-width="12" stroke-dasharray="14 12"/>'

P = {  # name: (Privat, Frage, Im Job, Nachsatz, Titel Lösung, Satz, Zusatz, Symbol privat, Symbol job)
'naechstes_jahr': ('Ein Freund schuldet dir 200 Franken. Seit drei Jahren sagt er: «Nächstes Jahr.»', 'Würdest du ihm nochmals glauben?',
  'Lohnerhöhung? «Nächstes Jahr.»', 'Zum dritten Mal.', 'Frag nicht ob. Frag, was genau und bis wann.',
  '«Welche zwei Ziele muss ich bis März erreichen, damit die Erhöhung kommt?»', 'Lass dir die Antwort schriftlich geben.', bars, bars),
'langsamer': ('Du sagst: «Meine Bremsen gehen nicht.» Die Antwort: «Fahr halt langsamer.»', 'Würdest du so weiterfahren?',
  'Zwei Leute fehlen, seit Monaten. Die Antwort: «Arbeitet halt effizienter.»', 'Gleiche Logik. Nur hupt niemand.', 'Gib das Problem zurück.',
  '«Diese Woche fehlten an drei Tagen zwei Leute. Was lassen wir weg?»', 'Schriftlich, jede Woche, mit Zahl.', road, lambda f, a: person(80, f, fill=f) + person(270, f, fill=f) + person(460, a, True) + person(650, a, True)),
'miete': ('Ein Vermieter zeigt dir die Wohnung. Die Miete nennt er dir nach dem Einzug.', 'Würdest du unterschreiben?',
  'Drei Gespräche, ein Probetag. Und der Lohn? «Darüber reden wir am Schluss.»', 'Viel Zeit investiert. Ohne Preis.', 'Frag früh. Freundlich und klar.',
  '«Damit wir beide keine Zeit verlieren: Welches Lohnband ist für die Stelle vorgesehen?»', 'Am besten schon vor dem ersten Gespräch.', lambda f, a: tag(f, a, 'Miete: ?'), lambda f, a: tag(f, a, 'Lohn: ?')),
'kueche': ('Der Vermieter sagt: «Renovier die Küche doch selbst.» Die Miete bleibt gleich.', 'Holst du den Pinsel?',
  'Neue Aufgaben, mehr Verantwortung. Gleicher Lohn, gleicher Titel.', 'Das heisst dann «Entwicklung».', 'Neue Aufgabe? Neue Bedingungen.',
  '«Das übernehme ich gern. Was heisst das für Lohn und Rolle?»', 'Vor dem Ja fragen. Nicht danach.', stack, stack),
'zwei_menues': ('Im Restaurant zahlst du zwei Menüs. Serviert wird eins.', 'Würdest du einfach essen?',
  'Du machst die Arbeit von zwei Leuten. Bezahlt wirst du für eine Person.', 'Die zweite Stelle ist «in Ausschreibung».', 'Verlang ein Datum.',
  '«Ich decke seit August zwei Stellen ab. Bis wann ist die zweite besetzt, und was gilt bis dahin?»', 'Kommt kein Datum, ist das auch eine Antwort.',
  lambda f, a: plate(100, f) + plate(330, a, True), lambda f, a: person(80, f, fill=f) + person(290, a, True)),
'einmal_im_jahr': ('Dein Partner redet einmal im Jahr mit dir über die Beziehung. Mit Formular.', 'Wie lange ginge das gut?',
  'Das Mitarbeitergespräch.', 'Eine Stunde für zwölf Monate.', 'Warte nicht bis zum nächsten Termin.',
  '«Können wir alle drei Monate 15 Minuten reden? Ich bringe die Themen mit.»', 'Heute schicken, nicht erst im Dezember.', lambda f, a: dots(f, a, False), lambda f, a: dots(f, a, True)),
'funkstille': ('Drei Dates. Du hast sogar gekocht. Dann hörst du nie wieder etwas.', 'Würdest du sagen: «Ist halt so»?',
  'Drei Gespräche. Ein Probetag. Dann Funkstille.', '«Wir melden uns.»', 'Geh nie ohne Datum raus.',
  '«Bis wann höre ich von Ihnen, und bei wem darf ich nachfragen?»', 'Datum aufschreiben. Am Tag danach anrufen.', bubbles, bubbles),
'heizung': ('Deine Heizung ist kalt. Die Verwaltung notiert es. Zum fünften Mal.', 'Würdest du noch einen Pullover kaufen?',
  'Du meldest dasselbe Problem zum fünften Mal. «Danke, nehmen wir auf.»', 'Notiert ist nicht gelöst.', 'Frag, wer entscheidet.',
  '«Das ist seit Oktober offen. Wer entscheidet das, und bis wann?»', 'Per Mail. Mit dem Datum der ersten Meldung.', tally, tally),
'applaus': ('Du stehst vier Stunden in der Küche. Dein Schwager trägt auf und nimmt den Applaus.', 'Würdest du mitklatschen?',
  'Du hast es gemacht. Präsentiert hat es jemand anders.', 'Dein Name kam nicht vor.', 'Sprich es vorher an.',
  '«Soll ich meinen Teil gleich selbst vorstellen? Ich kenne die Details.»', 'Ein Satz vor der Sitzung reicht.', lambda f, a: person(80, a, True) + person(290, f, fill=f), names),
}

esc = html.escape
def lab(t, bg, fg): return f'<div style="display:inline-block;background:{bg};color:{fg};font-size:34px;font-weight:700;padding:12px 24px;border-radius:8px;margin-top:64px">{t}</div>'
def h(t, size=84): return f'<h1 class=m style="font-size:{size}px;margin-top:34px;text-wrap:balance">{esc(t)}</h1>'
def ic(s, box): return f'<svg class="ic" style="position:absolute;left:96px;{box};overflow:visible" preserveAspectRatio="xMinYMax meet" font-family="Inter">{s}</svg>'
def btn(t): return f'<div class=b style="position:absolute;left:96px;right:96px;bottom:96px;display:flex;justify-content:space-between;align-items:center;background:{GREEN};color:{NIGHT};padding:34px 40px;border-radius:18px;font-size:36px;font-weight:800">{t}<svg width="64" height="40" viewBox="0 0 64 40"><path d="M0 20H56M40 4L58 20L40 36" fill="none" stroke="{NIGHT}" stroke-width="7"/></svg></div>'
FIT = """w=>{const s=document.querySelector('.ic');if(!s)return;const b=s.getBBox();s.setAttribute('viewBox',`${b.x-6} ${b.y-6} ${b.width+12} ${b.height+12}`);
 const k=Math.min(w/(b.width+12),+s.dataset.h/(b.height+12),1);s.setAttribute('width',(b.width+12)*k);s.setAttribute('height',(b.height+12)*k)}"""
with sync_playwright() as pw:
    br = pw.chromium.launch(); pg = br.new_page(viewport={'width': 1080, 'height': 1350})
    for name, (a, q, j, js, t, z, zus, i1, i2) in P.items():
        d = f'{OUT}/S_{name}'; os.makedirs(d, exist_ok=True)
        docs = [
          page('karussell', head('1 / 3', logo=True) + lab('Privat', RAIL, WHITE) + h(a) + p(q, 42, MUTED, 'margin-top:30px;text-wrap:balance') + ic(i1(WHITE, MUTED), 'bottom:216px').replace('class="ic"', 'class="ic" data-h="150"') + weiche(150, 600) + p('Und im Job? Wischen →', 32, WHITE, 'position:absolute;left:96px;bottom:84px')),
          page('karussell', head('2 / 3', dark=False) + lab('Im Job', NIGHT, WHITE) + h(j) + p(js, 42, INK2, 'margin-top:30px;text-wrap:balance') + ic(i2(NIGHT, INK2), 'bottom:150px').replace('class="ic"', 'class="ic" data-h="230"') + f'<div style="position:absolute;left:96px;bottom:96px;width:120px;height:9px;background:{GREEN}"></div>', dark=False),
          page('karussell', head('3 / 3') + lab('Was du tun kannst', RAIL, WHITE) + p(t, 46, MUTED, 'margin-top:40px;font-weight:700;text-wrap:balance') + h(z) + p(zus, 42, MUTED, 'margin-top:36px;text-wrap:balance') + btn('Bleiben oder wechseln: Link in der Bio'))]
        for n, doc in enumerate(docs, 1):
            assert not any(c in doc for c in 'ß–—')
            pg.set_content(doc); pg.evaluate('document.fonts.ready'); pg.evaluate(FIT, 420 if n == 1 else 880)
            o = pg.evaluate("""()=>{const r=e=>e.getBoundingClientRect();const t=[...document.querySelectorAll('.m,.m+p')].map(r);const low=Math.max(...t.map(x=>x.bottom));
              const lim=Math.min(...[...document.querySelectorAll('.ic,.b')].map(e=>r(e).top));return [low,lim,document.querySelector('.m').scrollWidth]}""")
            if o[0] > o[1] - 24 or o[2] > 890: print('ENG', name, n, o)
            pg.screenshot(path=f'{d}/gleiswechsel_serie_{name}_{n}.png')
print('ok')
