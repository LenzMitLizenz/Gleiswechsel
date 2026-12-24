"""python3 strip.py <von>: nur die Textzeilen neu (y 240 bis 480), als strip.mp4"""
import sys,base64,subprocess,time
from playwright.sync_api import sync_playwright
from shot import page
a=int(sys.argv[1]);b=int(sys.argv[2]);s=subprocess.Popen([sys.executable,'-m','http.server','8177'],stdout=-3,stderr=-3);time.sleep(.7)
ff=subprocess.Popen('ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -crf 8 -preset veryfast -pix_fmt yuv420p -vf crop=1080:240:0:240,scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 strip.mp4'.split(),stdin=subprocess.PIPE)
with sync_playwright() as pw:
    br,p=page(pw,8177)
    for i in range(a,b):ff.stdin.write(base64.b64decode(p.evaluate('t=>{txt(t);return jpg(.97)}',i/30).split(',')[1]))
    br.close()
ff.stdin.close();ff.wait();s.kill()
