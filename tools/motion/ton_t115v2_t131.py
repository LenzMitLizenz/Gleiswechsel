"""Ton für t115 v2 und t131 (Ordner <tNN>/ neben music5.py, sf/ und mix.py). Aufruf: python3 ton_t115v2_t131.py t115|t131, danach python3 mix.py <tNN> <name>"""
import sys,subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
K=sys.argv[1];SR=44100;DUR=15.0;N=int(SR*(DUR+3));rng=np.random.default_rng(int(K[1:]))
CFG={'t115':('pizz','0.82,5.15,6.18,7.21,7.73,11.25,12.2','7.45'),'t131':('kino','1.3,2.6,3.2,6.3,7.6,12.2','7.55')}
sty,hits,turn=CFG[K]
subprocess.run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} {K[1:]}',shell=True,check=True)
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(at*SR);E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3);return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d;return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07);return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
if K=='t115':
    for k in(0,.07,.14): put(click(1100-k*2000),.5+k,.5)
    put(thump(85),.78,.7);put(swish(2.8,700,.6),.87,.9)
    for k in range(9): put(thump(130),1.2+k*.26,.3)
    put(swish(.6,1200,.5),3.8,.5)
    for h in(4.72,5.75,6.78):
        put(swish(.42,1800,.6),h,.7);put(thump(100),h+.43,.9);put(click(800),h+.43,.5)
        for k in range(3): put(thump(135),h+.36+k*.17,.25)
    put(swish(.35,1500,.7),7.37,.6);put(thump(75),7.73,1.0);put(click(500),7.73,.7)
    for k,f in enumerate((523,659,784)): put(ping(f),7.9+k*.12,.13)
    for k in range(6): put(thump(130),9.6+k*.26,.2)
    put(swish(1.7,800,.3),11.25,.9);put(ping(880),12.2,.08)
if K=='t131':
    put(swish(2.9,900,.7),.35,.8)                                    # Gleis schiesst los
    for k,h in enumerate((1.33,2.03,2.63,3.23)): put(thump(110-k*10),h,.6+.1*k);put(click(700),h,.3)
    put(swish(1.4,1300,.4),4.15,.8)                                  # zieht sich zurück
    for k in range(3): put(thump(130),5.5+k*.2,.2)
    for h in(6.28,6.88): put(click(260),h,1.0);put(thump(170),h,.6)  # Klopfen
    put(swish(.5,900,.4),7.5,.6);put(thump(80),7.95,.5)              # Tür auf
    for k,f in enumerate((523,659,784)): put(ping(f),7.85+k*.14,.15)
    for k in range(6): put(thump(130),8.65+k*.24,.22)
    put(swish(.6,900,.5),11.0,.4);put(ping(880),12.2,.08)
E=E[:int(SR*DUR)];E[-SR:]*=np.linspace(1,0,SR);wavfile.write(f'{K}/e.wav',SR,(E/np.abs(E).max()*.8*32767).astype(np.int16))
