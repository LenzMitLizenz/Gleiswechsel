"""Ton für t130 (Ordner t130/ neben music5.py, sf/ und mix.py). Danach: python3 mix.py t130 t130_joghurt"""
import subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
SR=44100;DUR=15.0;N=int(SR*(DUR+3));rng=np.random.default_rng(130)
subprocess.run(f'python3 music5.py lofi {DUR} t130/m.wav 0.55,1.3,6.25,8.2,9.2,12.1 8.2 130',shell=True,check=True)
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(at*SR);E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3);return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d;return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07);return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
put(swish(.45,1100,.7),.1,.7)                                   # Joghurt weg
for k in range(7): put(ping((520,660)[k%2],.3),.65+k*.4,.13)    # Alarm
for k in range(10): put(thump(135),.6+k*.09,.2)
for k in range(5): put(swish(.35,1500,.4),4.15+k*.3,.3)         # Kalenderblätter
for k in range(12): put(thump(130),4.8+k*.11,.22)               # Team rennt vorbei
put(swish(.5,700,.6),5.75,.4);put(thump(80),6.25,.6)            # Antrag fällt
for k in range(6): put(thump(135),6.98+k*.14,.25)
put(click(500),8.2,.6)                                          # Antrag im Kühlschrank
for k in range(8): put(thump(135),8.4+k*.08,.15)
for k,f in enumerate((523,659,784)): put(ping(f),9.15+k*.11,.15)
put(thump(70),11.45,.7);put(thump(100),11.8,.4);put(ping(880),12.1,.08)  # Tür zu, Koffer, Knopf
E=E[:int(SR*DUR)];E[-SR:]*=np.linspace(1,0,SR);wavfile.write('t130/e.wav',SR,(E/np.abs(E).max()*.8*32767).astype(np.int16))
