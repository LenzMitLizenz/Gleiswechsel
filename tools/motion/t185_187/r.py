import sys,base64,subprocess,threading,http.server,functools,os
from playwright.sync_api import sync_playwright

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=os.path.dirname(os.path.abspath(__file__))));threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto(f'http://127.0.0.1:{sv.server_port}/film.html');pg.evaluate('ready');
    if sys.argv[1]=='shot':
        from PIL import Image;import io
        ts=[float(x) for x in sys.argv[3:]];n=len(ts);w=int(sys.argv[2]);S=Image.new('RGB',(w*min(n,5)+0,int(w*16/9)*((n+4)//5)))
        for k,t in enumerate(ts):
            i=Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'shot({t})'))));i.save(f'f_{t}.jpg',quality=92);S.paste(i.resize((w,int(w*16/9))),((k%5)*w,k//5*int(w*16/9)))
        S.save('shots.jpg',quality=88)
    else:
        a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        ff=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf scale=out_color_matrix=bt709:out_range=tv {o}'.split(),stdin=subprocess.PIPE)
        for i in range(a,z):ff.stdin.write(base64.b64decode(pg.evaluate(f'shot({i/30})')))
        ff.stdin.close();sys.exit(ff.wait())
