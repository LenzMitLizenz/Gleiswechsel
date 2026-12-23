import base64, os, subprocess, sys
V = sys.argv[1] if len(sys.argv) > 1 else ''   # b2 = Grund Nachtblau
from playwright.sync_api import sync_playwright
FPS, DUR = 30, 14.4
ff = subprocess.Popen((f"ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate {FPS} -i - -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p stumm"+V+".mp4").split(), stdin=subprocess.PIPE)
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--allow-file-access-from-files"])
    pg = b.new_page(); pg.goto("file://"+os.path.abspath("r.html")+("?"+V if V else "")); pg.evaluate("ready")
    for i in range(int(FPS*DUR)): ff.stdin.write(base64.b64decode(pg.evaluate(f"shot({i/FPS},.92)")))
ff.stdin.close(); ff.wait()
