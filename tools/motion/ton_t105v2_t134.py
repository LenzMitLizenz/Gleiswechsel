"""Ton für t105 v2 und t134. Aufruf: python3 ton_t105v2_t134.py t105|t134 (Ordner neben music5.py, sf/, mix.py). Danach: python3 mix.py <tNN> <name>"""
import sys,subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
K=sys.argv[1];SR=44100;DUR=15.0;N=int(SR*(DUR+3));rng=np.random.default_rng(int(K[1:]))
sty,hits,turn={'t105':('lofi','1.4,2.5,5.8,8.2,9.05,10.5,12.2','8.2'),'t134':('pizz','4.6,5.5,7.65,8.5,11.6,12.2','7.6')}[K]
subprocess.run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} {K[1:]}',shell=True,check=True)
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(at*SR);E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3);return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d;return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07);return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
if K=='t105':
    put(swish(.7,1100,.6),.7,.6);put(thump(110),1.38,.7)            # Tür zu
    put(swish(.6,1800,.4),1.75,.5)                                  # Maske runter
    for a,d in ((1.6,3.4),(8.3,3.2)):                               # Fahrt
        t=T(d);put(flt(rng.normal(0,1,len(t)),240)*np.minimum(1,np.minimum(t/.5,(d-t)/.5)),a,.8)
    put(swish(.5,1800,.5),4.95,.5);put(ping(784),5.7,.2);put(swish(.6,1100,.5),5.8,.5)   # Maske hoch, Lift hält
    for k in range(5): put(thump(140),6.0+k*.29,.25)
    put(swish(.7,1100,.6),7.5,.6);put(thump(110),8.18,.7)
    put(swish(.7,1800,.4),8.45,.6);put(ping(659),9.05,.2);put(ping(880),9.17,.2);put(swish(.7,1800,.4),9.6,.6)
    put(ping(784),11.9,.2);put(swish(.6,1100,.5),12.0,.5);put(thump(120),12.2,.4)
else:
    for k in range(26): put(click(520+90*(k%2)),.1+k*.15+.03*np.sin(k*2),.3)   # Uhr rast
    put(swish(1.3,1200,.6),4.05,.7);put(thump(100),5.45,.6)          # oben geht auf
    for k in range(12): put(click(430),5.6+k*.17,.3)
    put(swish(1.1,1400,.6),7.55,.8);put(thump(130),8.5,.6)
    for k,f in enumerate((523,659,784)): put(ping(f),8.55+k*.1,.18)  # zweite Kurbel
    for k in range(4): put(click(640),9.2+k*.42,.25)
    put(swish(.5,1500,.6),10.65,.5);put(thump(130),11.6,.6)
    for k,f in enumerate((523,659,784,1047)): put(ping(f),11.65+k*.1,.16)
    for k in range(5): put(click(640),12.6+k*.42,.2)
E=E[:int(SR*DUR)];E[-SR:]*=np.linspace(1,0,SR);wavfile.write(f'{K}/e.wav',SR,(E/np.abs(E).max()*.8*32767).astype(np.int16))
