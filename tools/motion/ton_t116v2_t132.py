"""Ton für t116 v2 und t132. Aufruf: python3 ton_t116v2_t132.py t116|t132 (Ordner neben music5.py, sf/, mix.py). Danach: python3 mix.py <tNN> <name>"""
import sys,subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
K=sys.argv[1];SR=44100;DUR=15.0;N=int(SR*(DUR+3));rng=np.random.default_rng(int(K[1:]))
sty,hits,turn={'t116':('pluck','1.0,3.6,7.85,12.4','7.75'),'t132':('pizz','0.72,2.1,3.35,5.45,8.95,12.2','7.55')}[K]
subprocess.run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} {K[1:]}',shell=True,check=True)
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(at*SR);E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3);return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d;return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07);return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
if K=='t116':
    put(swish(.8,1500,.5),.7,.6)
    for k in range(6): put(click(700+k*60),1.0+k*.13,.35)
    put(swish(.8,1200,.5),2.9,.8)
    for k in range(3): put(thump(105),3.5+k*.08,.6)
    put(swish(.9,500,.6),5.2,.5);put(thump(80),5.9,.4)
    put(swish(.4,1700,.8),7.45,.8);put(thump(75),7.85,1.0)
    for k,f in enumerate((523,659,784,1047)): put(ping(f),7.95+k*.14,.12)
    put(swish(1.1,1000,.5),11.05,.7);put(thump(90),12.15,.6);put(ping(880),12.45,.08)
else:
    for k,a in enumerate((.72,2.1,3.35,5.45)): put(swish(.5,1500,.8),a-.5,.6);put(thump(110-k*12),a,.7+.1*k);put(click(420-k*40),a,.5)
    put(swish(1.0,400,.5),6.0,.5)                                   # versinkt
    for k,a in enumerate((7.77,7.9,8.03,8.16,8.29,8.42)): put(swish(.52,1300+k*120,.5),a,.35);put(thump(125),a+.52,.4);put(click(700+k*70),a+.52,.35)
    for k,f in enumerate((523,659,784)): put(ping(f),8.97+k*.11,.15) # eigener Hut wird grün
    put(swish(.6,900,.5),11.05,.5);put(thump(120),12.18,.35);put(ping(880),12.2,.08)
E=E[:int(SR*DUR)];E[-SR:]*=np.linspace(1,0,SR);wavfile.write(f'{K}/e.wav',SR,(E/np.abs(E).max()*.8*32767).astype(np.int16))
