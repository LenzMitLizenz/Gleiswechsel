import base64,subprocess,numpy as np
from scipy.io import wavfile
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page();g.on('pageerror',lambda e:print(e));g.goto('file://'+__import__('os').path.abspath('outro.html')+'');g.evaluate('go()')
    ff=subprocess.Popen('ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -crf 12 -preset veryfast -pix_fmt yuv420p -vf scale=out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 outro.mp4'.split(),stdin=subprocess.PIPE)
    for i in range(39):
        d=base64.b64decode(g.evaluate('t=>sh(t)',i/30)); ff.stdin.write(d)
        if i in(3,8,14,36): open(f'ou_{i:02d}.jpg','wb').write(d)
    ff.stdin.close();ff.wait();b.close()
# two warm notes: the switch flips, then lands
SR=44100;n=int(1.3*SR);t=np.arange(n)/SR;y=np.zeros(n)
def note(f,at,v,dec):
    u=np.clip(t-at,0,None);e=(t>=at)*np.minimum(1,u/.006)*np.exp(-u/dec);return v*e*(np.sin(2*np.pi*f*u)+.35*np.sin(4*np.pi*f*u)*np.exp(-u*9)+.12*np.sin(6*np.pi*f*u)*np.exp(-u*16))
y+=note(392,.0,.22,.35)+note(587.33,.14,.24,.5)+note(783.99,.14,.12,.45)+note(196,.14,.16,.5)
y*=np.minimum(1,(1.3-t)/.25)
wavfile.write('outro.wav',SR,(np.stack([y,y],1)*32767*.8).astype(np.int16))
