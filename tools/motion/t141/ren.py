import sys,base64,time,subprocess,os
from playwright.sync_api import sync_playwright
from shot import page
s=subprocess.Popen([sys.executable,'-m','http.server','8127'],stdout=-3,stderr=-3); time.sleep(.7)
ff=subprocess.Popen('ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -i mixn.wav -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p -vf scale=out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart tmp_out.mp4'.split(),stdin=subprocess.PIPE)
a=time.time()
with sync_playwright() as pw:
    b,p=page(pw,8127)
    for i in range(510):
        t=i/30; fast=any(l-.27<t<l-.02 for l in(2.3,4.0,5.7)) or 6.8<t<7.5 or 9.78<t<10.66
        ff.stdin.write(base64.b64decode(p.evaluate('([t,s])=>{frame(t,s);return jpg(.95)}',[t,4 if fast else 1]).split(',')[1]))
    b.close()
ff.stdin.close(); assert ff.wait()==0; s.kill(); os.rename('tmp_out.mp4','film.mp4'); print(round(time.time()-a))
