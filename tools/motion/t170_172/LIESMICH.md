# t170 Das Navi, t171 Das Museum der Arbeit, t172 Expedition in die Sitzung
Neuer Look mit Stimme (Thilo 25.12.2026): randlos, kräftige Farbwelten, Toon-Schatten, Wort-Sticker statt Titelzeile auf dunklem Streifen. Schrift Parkinsans 800.
- npm i three@0.160.0, `python3 shot.py navi 0.3 5 12` für Standbilder, `python3 render.py navi 16.4 "[(0,.55)]"` für den Film (Zeitfenster = Bewegungsunschärfe).
- Stimme: navi.mp3 (Susi), museum.mp3 (Lea), doku.mp3 (Otto), erzeugt mit vidIQ (scriptLines, je 14 Credits). cut.py schneidet die Sätze, Startzeiten stehen in music.py unter V.
- Ton: pip install --no-deps tinysoundfont, `python3 music.py navi`, dann mux.sh (−15 LUFS, Logo-Ende).
- Regel: Die Stimme IST die Figur (Navi, Audioguide, Tierfilmer) und liest nie den Text im Bild vor. Im Bild stehen nur Stichworte.
