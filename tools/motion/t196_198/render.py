import base64,os,subprocess,sys
from playwright.sync_api import sync_playwright
f=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--allow-file-access-from-files"])
    pg=b.new_page();pg.goto("file://"+os.path.abspath(f"r_{f}.html"));D=pg.evaluate("ready")
    ff=subprocess.Popen(f"ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -crf 15 -preset veryfast -pix_fmt yuv420p stumm_{f}.mp4".split(),stdin=subprocess.PIPE)
    for i in range(round(30*D)):ff.stdin.write(base64.b64decode(pg.evaluate(f"shot({i/30},.93)")))
ff.stdin.close();ff.wait();print(f,'done',D)
