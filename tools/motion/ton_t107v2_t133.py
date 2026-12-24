"""Ton für t107 v2 und t133. Aufruf: python3 ton_t107v2_t133.py t107|t133 (Ordner neben music5.py, sf/, mix.py). Danach: python3 mix.py <tNN> <name>"""
import sys,subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
K=sys.argv[1];SR=44100;DUR=15.0;N=int(SR*(DUR+3));rng=np.random.default_rng(int(K[1:]))
sty,hits,turn={'t107':('puls','1.37,4.31,7.55,9.6,11.35,12.9','7.5'),'t133':('marimba','0.95,2.6,4.9,7.4,8.75,13.6','7.35')}[K]
subprocess.run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} {K[1:]}',shell=True,check=True)
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(at*SR);E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3);return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d;return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07);return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
if K=='t107':
    for k in range(10):                                             # Licht und Ruf je Zimmer
        on=-.35+k*.78-.62-(k%3)*.18
        if on>0: put(click(620),on,.4);put(ping(740,.5),on,.12)
    for k in range(24): put(thump(150),.15+k*.31,.16)               # Schritte
    put(swish(2.2,1300,.6),7.4,.8)                                  # Wege leuchten
    for k,f in enumerate((523,587,659,784,880,1047)): put(ping(f),7.6+k*.36,.12)
    put(swish(.5,1500,.6),11.2,.6);put(thump(95),12.05,.5);put(ping(784),12.9,.12);put(ping(1047),13.02,.12)
else:
    for k in range(3): put(swish(.4,2200,.5),.75+k*.1,.5)           # Vorhänge zu
    for k in range(8): put(swish(.3,1700,.4),1.3+k*.42,.22)         # Umziehen
    for a in (2.45,4.75): put(swish(.35,2400,.4),a,.7);put(thump(115),a+.25,.6)
    for k in range(9): put(thump(130),5.3+k*.21,.12+.05*k)          # dritte Kabine wackelt
    put(swish(.4,2600,.4),7.35,.9)
    for k in range(17): put(click(600+k*35),7.45+k*.075,.28)        # Latten werden grün
    for k,f in enumerate((523,659,784,1047)): put(ping(f),8.7+k*.09,.15)
    put(swish(.5,1500,.6),11.05,.5);put(swish(.6,1900,.5),13.0,.6);put(thump(120),13.6,.6);put(ping(784),13.65,.12)
E=E[:int(SR*DUR)];E[-SR:]*=np.linspace(1,0,SR);wavfile.write(f'{K}/e.wav',SR,(E/np.abs(E).max()*.8*32767).astype(np.int16))
