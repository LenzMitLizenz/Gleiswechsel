import base64, os, subprocess, sys
from playwright.sync_api import sync_playwright
FPS, DUR = 30, 15.0
still = sys.argv[1:]  # Sekunden für Standbilder
with sync_playwright() as p:
    b = p.chromium.launch(args=["--allow-file-access-from-files"])
    pg = b.new_page(); pg.goto("file://"+os.path.abspath("r.html")); pg.evaluate("ready")
    if still:
        for s in still: open(f"s_{s}.jpg","wb").write(base64.b64decode(pg.evaluate(f"shot({s},.9)")))
    else:
        ff = subprocess.Popen(f"ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate {FPS} -i - -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p stumm.mp4".split(), stdin=subprocess.PIPE)
        for i in range(int(FPS*DUR)): ff.stdin.write(base64.b64decode(pg.evaluate(f"shot({i/FPS},.92)")))
        ff.stdin.close(); ff.wait()
