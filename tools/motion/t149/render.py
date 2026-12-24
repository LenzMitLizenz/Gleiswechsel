"""python3 render.py <von> <bis> <datei> <port>: rendert die Frames [von, bis) stumm"""
import sys,base64,time,subprocess
from playwright.sync_api import sync_playwright
from shot import page
a,b,out,port=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],int(sys.argv[4])
FAST=[(0.05,0.35),(.95,1.7),(1.75,2.05),(2.45,3.25),(3.7,5.1),(6.7,7.0),(7.4,7.8),(8.25,8.8),(9.3,10.1),(10.6,11.1),(11.45,12.5)]
s=subprocess.Popen([sys.executable,'-m','http.server',str(port)],stdout=-3,stderr=-3);time.sleep(.7);n=time.time()
ff=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p -vf scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 {out}'.split(),stdin=subprocess.PIPE)
with sync_playwright() as pw:
    br,p=page(pw,port)
    for i in range(a,b):
        t=i/30;ff.stdin.write(base64.b64decode(p.evaluate('([t,s])=>{frame(t,s);return jpg(.95)}',[t,6 if any(u<t<w for u,w in FAST) else 1]).split(',')[1]))
    br.close()
ff.stdin.close();assert ff.wait()==0;s.kill();print(round(time.time()-n))
