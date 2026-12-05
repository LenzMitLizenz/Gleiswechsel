"""Motivations-Sound (original, synthetisch): ruhiger Anfang, ab Wendepunkt Build mit Drums, Claps und steigendem Arpeggio.
Aufruf: python3 motiv.py <dauer_s> <out.wav> <wendepunkt_s>"""
import sys, zlib, numpy as np
from scipy.signal import butter, lfilter
from scipy.io import wavfile
SR=44100; dur=float(sys.argv[1]); out=sys.argv[2]; hit=float(sys.argv[3])
rng=np.random.default_rng(zlib.crc32(out.encode())); N=int(SR*(dur+1)); mix=np.zeros((N,2))
tr=int(rng.integers(-2,3)); bpm=112+int(rng.integers(-4,6)); beat=60/bpm
def m(x): return 440*2**((x-69+tr)/12)
def put(s,at,pan=0):
    i=max(0,int(at*SR)); j=min(N,i+len(s))
    if j>i: mix[i:j,0]+=s[:j-i]*np.cos((pan+1)*np.pi/4); mix[i:j,1]+=s[:j-i]*np.sin((pan+1)*np.pi/4)
def tone(f,L,v,dec=1.5,h=(1,.5,.25,.12)):
    t=np.arange(int(SR*L))/SR; return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*(dec+k)) for k,a in enumerate(h,1))*np.minimum(1,t/.006)*v
def pad(f,L,v):
    t=np.arange(int(SR*L))/SR; s=sum(np.sign(np.sin(2*np.pi*f*(1+d)*t))*.3+np.sin(2*np.pi*f*(1+d)*t) for d in(-.006,0,.006))/4
    return s*np.minimum(1,t/.4)*np.clip((L-t)/.4,0,1)*v
prog=[[48,52,55,60],[43,50,55,59],[45,52,57,60],[41,48,53,57]]  # C G Am F
bar=4*beat; t=0.; ci=0
while t<dur:
    ch=prog[ci%4]; built=t>=hit
    for x in ch: put(tone(m(x),bar*1.1,.16 if built else .2,1.2),t,(x-55)/25)
    put(tone(m(ch[0]-12),bar,.3,1.0,(1,.3)),t)
    if built:
        for x in ch: put(pad(m(x+12),bar,.05),t,.2)
        # steigendes 8tel-Arpeggio
        arp=ch+[ch[1]+12,ch[2]+12,ch[3]+12,ch[0]+24]
        for k in range(8): put(tone(m(arp[k]+12),.35,.09,6,(1,.2)),t+k*beat/2,.4*(-1)**k)
    else:
        for k in (0,1.5,2.5): put(tone(m(ch[int(k*2)%4]+12),1.2,.1,3),t+k*beat,.3)
    t+=bar; ci+=1
# Drums ab Wendepunkt, kurzer Riser davor
rl=min(1.6,hit); rt=np.arange(int(SR*rl))/SR
put(rng.normal(0,1,len(rt))*(rt/rl)**2*.12,hit-rl)
tb=hit
while tb<dur-0.2:
    k=np.arange(int(SR*.3))/SR; put(np.sin(2*np.pi*(50+90*np.exp(-k*35))*k)*np.exp(-k*8)*.5,tb)
    if int(round((tb-hit)/beat))%2==1:
        c=int(SR*.15); put(rng.normal(0,1,c)*np.exp(-np.arange(c)/SR*30)*.14,tb,-.1)
    h=int(SR*.04); put(rng.normal(0,1,h)*np.exp(-np.arange(h)/SR*90)*.05,tb+beat/2,.35)
    tb+=beat
b,a=butter(2,9000/(SR/2),'low'); mix=lfilter(b,a,mix,axis=0)[:int(SR*dur)]
f=int(SR*1.2); mix[-f:]*=np.linspace(1,0,f)[:,None]
mix/=np.max(np.abs(mix))+1e-9; mix*=.82
wavfile.write(out,SR,(mix*32767).astype(np.int16))
