"""Emotionaler, cineastischer Sound: sparsames Piano mit Sustain, Streicher-Pad, Hall (Faltung), langsamer Swell.
Aufruf: python3 cinematic.py <dauer_s> <out.wav> [moll|dur]"""
import sys, zlib, numpy as np
from scipy.signal import butter, lfilter, fftconvolve
from scipy.io import wavfile
SR=44100; dur=float(sys.argv[1]); out=sys.argv[2]; mode=sys.argv[3] if len(sys.argv)>3 else 'moll'
rng=np.random.default_rng(zlib.crc32(out.encode())); N=int(SR*(dur+4)); dry=np.zeros((N,2))
tr=int(rng.integers(-3,3))
P={'moll':[[45,57,60,64],[41,53,57,60],[36,55,60,64],[43,55,59,62]],   # Am F C G
   'dur':[[36,55,60,64],[43,55,59,62],[45,57,60,64],[41,53,57,60]]}[mode] # C G Am F
def f(m): return 440*2**((m-69+tr)/12)
def put(s,at,pan=0):
    i=int(at*SR); j=min(N,i+len(s)); 
    if j>i: dry[i:j,0]+=s[:j-i]*np.cos((pan+1)*np.pi/4); dry[i:j,1]+=s[:j-i]*np.sin((pan+1)*np.pi/4)
def piano(fr,L,v):
    t=np.arange(int(SR*L))/SR; inh=1.0005
    s=sum(a*np.sin(2*np.pi*fr*k*inh**k*t)*np.exp(-t*(.55+k*.5)) for k,a in enumerate([1,.6,.3,.18,.1,.05],1))
    ham=np.exp(-t*60)*np.sin(2*np.pi*fr*7*t)*.05
    return (s+ham)*np.minimum(1,t/.004)*v
def strings(fr,L,v):
    t=np.arange(int(SR*L))/SR; s=np.zeros_like(t)
    for d in(-.007,-.002,.003,.008):
        ph=2*np.pi*fr*(1+d)*t+.4*np.sin(2*np.pi*5.2*t)*.02
        s+=sum(np.sin(k*ph)/k for k in range(1,9))
    env=np.minimum(1,t/1.8)*np.clip((L-t)/1.5,0,1)
    return s/4*env*v
bar=60/68*4 if mode=='moll' else 60/74*4
t=0.; ci=0; sw=lambda x: min(1,.35+x/dur)
while t<dur:
    ch=P[ci%4]
    put(strings(f(ch[1]),bar+1.5,.05*sw(t)),t,-.4); put(strings(f(ch[2]+12),bar+1.5,.035*sw(t)),t,.4)
    put(strings(f(ch[0]-12),bar+1.5,.05*sw(t)),t)
    put(piano(f(ch[0]),bar*1.6,.28),t,-.1)
    # sparsame Melodie: gebrochener Akkord, mal mit Vorhalt
    pat=[ch[1]+12,ch[2]+12,ch[3]+12,ch[2]+12] if rng.random()<.5 else [ch[3]+12,ch[2]+12,ch[1]+12+2,ch[1]+12]
    for k,m in enumerate(pat):
        if k==0 or rng.random()<.8: put(piano(f(m),3.5,.15+.03*k),t+k*bar/4+rng.uniform(0,.03),.15)
    t+=bar; ci+=1
ir_t=np.arange(int(SR*3.2))/SR
ir=np.stack([rng.normal(0,1,len(ir_t))*np.exp(-ir_t*2.1) for _ in range(2)],1); ir[:int(SR*.02)]=0
wet=np.stack([fftconvolve(dry[:,c],ir[:,c])[:N] for c in range(2)],1)
mix=dry*.75+wet/np.max(np.abs(wet))*np.max(np.abs(dry))*.55
b,a=butter(2,6500/(SR/2),'low'); mix=lfilter(b,a,mix,axis=0)[:int(SR*dur)]
fi=int(SR*.6); mix[:fi]*=np.linspace(0,1,fi)[:,None]; fo=int(SR*1.5); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix/=np.max(np.abs(mix))+1e-9; mix*=.85
wavfile.write(out,SR,(mix*32767).astype(np.int16))
