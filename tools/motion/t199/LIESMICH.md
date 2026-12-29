# t199: Nein / Ja (29.12.2026)
Ein fester Körper, zwei Wörter. Von vorne liest er sich als NEIN, sein Schatten ist JA, und vom Platz der Lampe aus ist er selbst ein JA. Kein Schnitt, keine Verwandlung: Nur Kamera und Figur bewegen sich.

**Der Trick (geo.py):** Der Körper ist die Schnittmenge aus zwei Kegeln: NEIN von der Kamera aus, JA von der Lampe aus. Masse in best.json. Weiss sind die Flächen, die man von vorne sieht, grün die vom Platz der Lampe.

**Rendern**
1. `pip install bpy manifold3d shapely mapbox_earcut scipy pillow`, dazu die Schrift Inter Display (Pfad in main.py).
2. `g++ -O3 -march=native -ffast-math -shared -fPIC -std=c++17 -pthread rt.cpp -o librt.so`
3. `python3 dobake.py 64` rechnet das weiche Licht einmal vor (rund 3 Minuten). `python3 export.py` nur, wenn sich best.json ändert.
4. Ordner stills/, frames/ und audio/sf/ anlegen. Standbilder: `python3 main.py stills/x.jpg 0,4.6,5.8,9`
5. Bilder ohne Text: `python3 final.py 0 2` und `python3 final.py 1 2` gleichzeitig, zusammen rund eine Stunde auf 2 Kernen.
6. Ton: `npm pack game-sound-effects` in audio/ entpacken, dann `python3 ton.py`. Zum Schluss `python3 finish.py` (Texte, Ton, MP4).

Texte und Zeiten stehen in main.py unter LINES. Eine Textänderung braucht nur Schritt 6, wenn die Bilder noch da sind.

**Zeiten:** NEIN 0 bis 2 s, Kamera los 2.05 s, Wendung um 5.5 s, JA rastet bei 8.0 s ein, zurück ab 10.05 s, nahtlose Schleife bei 12 s.

**Ton:** Gospel, 120 Schläge. Fünf Töne (E D C A C), zuerst über a-Moll, dann dieselben über C und F. Schritte liegen auf dem Schlag. Instrumente FluidR3 GM (CC BY 3.0, Nennung auf der Webseite), Geräusche echte Aufnahmen (CC0).
