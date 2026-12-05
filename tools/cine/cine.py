"""Atmosphaerische Motivations-Reels: generierter Hintergrund (Zugfenster bei Nacht, Regen, Gleise im Morgenlicht, Seeufer)
+ ein starker Satz, ab Frame 1 sichtbar, ruhig, loopbar.
Aufruf: python3 cine.py <name> <bg> <dauer> <textdatei>"""
import sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
name,bg,dur,tf=sys.argv[1],sys.argv[2],float(sys.argv[3]),sys.argv[4]
W,H,FPS=1080,1920,30; n=int(dur*FPS)
rng=np.random.default_rng(abs(hash(name))%2**32)
lw,lh=270,480
def grad(top,bot):
    t=np.linspace(0,1,lh)[:,None,None]; return np.array(top)*(1-t)+np.array(bot)*t*np.ones((lh,lw,3))
# Bokeh-Lichter
L=[dict(x=rng.uniform(-50,lw+50),y=rng.uniform(lh*.25,lh*.85),r=rng.uniform(6,22),c=rng.choice([[255,190,120],[255,230,180],[160,200,255],[255,140,90]]),s=rng.uniform(.5,1.6),a=rng.uniform(.25,.7)) for _ in range(38)]
drops=[dict(x=rng.uniform(0,lw),y=rng.uniform(0,lh),v=rng.uniform(.0,1.6),r=rng.uniform(1,2.6)) for _ in range(120)]
yy,xx=np.mgrid[0:lh,0:lw]
def frame(i):
    t=i/FPS; ph=t/dur
    if bg in("zug","regen"):
        img=grad([8,10,22],[20,16,30]) if bg=="zug" else grad([14,18,26],[30,32,40])
        for l in L:
            x=(l['x']-(t*40*l['s'] if bg=="zug" else t*3*l['s']))%(lw+100)-50
            d=np.exp(-(((xx-x)**2+(yy-l['y'])**2)/(l['r']**2))*1.2)*l['a']
            img+=d[...,None]*np.array(l['c'])*.9
        img=np.clip(img,0,255)
        im=Image.fromarray(img.astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))
        if bg=="regen":
            dr=ImageDraw.Draw(im)
            for d in drops:
                y=(d['y']+t*d['v']*25)%lh
                dr.ellipse([d['x']-d['r'],y-d['r']*1.3,d['x']+d['r'],y+d['r']*1.3],fill=(200,210,230))
            im=im.filter(ImageFilter.GaussianBlur(.6))
    elif bg=="gleis":
        img=grad([40,50,90],[250,170,110]); hz=int(lh*.62)
        img+=(np.exp(-((xx-lw/2)**2+(yy-hz)**2)/(2*40**2))[...,None]*np.array([255,210,150])*.9)
        g=yy>hz; img[g]=img[g]*.0+np.array([42,36,40])
        im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)); dr=ImageDraw.Draw(im)
        for k in range(14):  # Schwellen, fahren auf Betrachter zu
            z=((k+t*1.2)%14)/14; y=hz+(lh-hz)*z**2.2; w=lw*.08+lw*1.1*z**2.2
            dr.rectangle([lw/2-w/2,y,lw/2+w/2,y+1+6*z**2.2],fill=(70,58,52))
        for s in(-1,1):
            dr.line([(lw/2+s*4,hz),(lw/2+s*lw*.42,lh)],fill=(200,170,150),width=2)
        im=im.filter(ImageFilter.GaussianBlur(.8))
    else: # see: Morgendaemmerung ueber Wasser, langsame Wellen-Glitzer
        img=grad([30,40,80],[230,150,120]); hz=int(lh*.64)
        img+=(np.exp(-((xx-lw*.6)**2+(yy-hz)**2)/(2*30**2))[...,None]*np.array([255,220,170]))
        w=yy>hz; img[w]=img[w]*.45+np.array([10,20,40])
        sp=(np.sin(xx*.35+np.sin(yy*.9)*3+t*1.5)*np.sin(yy*.6-t*.8))>.92
        img[w&sp]+=np.array([120,100,80])*np.exp(-np.abs(xx-lw*.6)/30)[w&sp][:,None]
        im=Image.fromarray(np.clip(img,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1))
    im=im.resize((W,H),Image.BICUBIC)
    a=np.asarray(im).astype(float)
    a+=rng.normal(0,5,(H//4,W//4,1)).repeat(4,0).repeat(4,1)  # Filmkorn
    vig=1-0.55*(((np.mgrid[0:H,0:W][0]/H-.5)**2+(np.mgrid[0:H,0:W][1]/W-.5)**2*.6))*2.2 if False else VIG
    return np.clip(a*vig[...,None]*.82,0,255).astype(np.uint8)
Y,X=np.mgrid[0:H,0:W]; VIG=np.clip(1-1.3*((Y/H-.5)**2+.5*(X/W-.5)**2),0,1)
lines=open(tf).read().strip().split("\n")
fb=ImageFont.truetype("/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf",66)
fs=ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-SemiBold.otf",34)
txt=Image.new("RGBA",(W,H)); d=ImageDraw.Draw(txt)
y0=(540 if bg in ("gleis","see") else 760)-len(lines)*42
for k,l in enumerate(lines):
    hi=l.startswith("*"); l=l.lstrip("*")
    w=d.textlength(l,font=fb); y=y0+k*86
    d.text(((W-w)/2+3,y+4),l,font=fb,fill=(0,0,0,150))
    d.text(((W-w)/2,y),l,font=fb,fill=(255,214,120,255) if hi else (255,255,255,255))
h="@gleis.wechsel"; d.text(((W-d.textlength(h,font=fs))/2,1500),h,font=fs,fill=(255,255,255,150))
p=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-preset","veryfast","-crf","20","-pix_fmt","yuv420p",f"{name}_stumm.mp4"],stdin=subprocess.PIPE)
for i in range(n):
    f=Image.fromarray(frame(i)).convert("RGBA"); f.alpha_composite(txt); p.stdin.write(f.convert("RGB").tobytes())
p.stdin.close(); p.wait()
