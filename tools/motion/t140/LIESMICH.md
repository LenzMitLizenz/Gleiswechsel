# t140 Die Runterzieher: Bauplan und Vorbild
Start: `npm i three@0.160.0`, dann `OUT=st python3 shot.py 0 2.5 7.5` (Standbilder), `python3 snd.py` (Ton), `python3 ren.py` (Film, rund 6 Minuten). ren.py erwartet den fertigen Ton als mixn.wav.
- film.js: Szene als pose(t) und draw3d(t). limb() ist die Gelenk-Kette für Arme und Beine, foot() setzt die Füsse genau auf die Stufen, blob() baut die Figuren, face() Augen, Brauen und Mund.
- Gefühl kommt aus vier Dingen: Blick, Brauen, Mund, Körperhaltung. Aufprall: Figur staucht, Held staucht, Kamera wackelt, Staub.
- snd.py: eigene Musik, die mit jeder Last langsamer und tiefer wird. Ton folgt der Geschichte, nicht umgekehrt.
