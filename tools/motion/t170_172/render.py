import sys,base64,time,subprocess
from playwright.sync_api import sync_playwright
from shot import page
f,dur=sys.argv[1],float(sys.argv[2]);fast=eval(sys.argv[3]) if len(sys.argv)>3 else [];port=8350+len(f)
s=subprocess.Popen([sys.executable,'-m','http.server',str(port)],stdout=-3,stderr=-3);time.sleep(.7);a=time.time()
ff=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -crf 15 -preset veryfast -pix_fmt yuv420p -vf scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 {f}_v.mp4'.split(),stdin=subprocess.PIPE)
with sync_playwright() as pw:
    b,p=page(pw,port,f)
    for i in range(round(dur*30)):
        t=i/30;ff.stdin.write(base64.b64decode(p.evaluate('([t,s])=>{frame(t,s);return jpg(.95)}',[t,5 if any(u<t<w for u,w in fast) else 1]).split(',')[1]))
    b.close()
ff.stdin.close();assert ff.wait()==0;s.kill();print(f,round(time.time()-a))
