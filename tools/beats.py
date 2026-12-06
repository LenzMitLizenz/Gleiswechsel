"""Treibende, eingängige Beats (original, synthetisch): house, trap, phonk, pop.
Aufruf: python3 beats.py <dauer_s> <out.wav> <stil> [drop_s]
drop_s: ab hier volle Drums (davor Intro mit Filter), Standard 0.5"""
import sys, zlib, numpy as np
from scipy.signal import butter, lfilter
from scipy.io import wavfile
SR=44100; dur=float(sys.argv[1]); out=sys.argv[2]; st=sys.argv[3]; drop=float(sys.argv[4]) if len(sys.argv)>4 else .5
rng=np.random.default_rng(zlib.crc32(out.encode())); N=int(SR*(dur+1)); L=np.zeros(N); R=np.zeros(N)
bpm={'house':124,'trap':140,'phonk':130,'pop':112}[st]; b=60/bpm
tr=int(rng.integers(-3,3)); f=lambda m:440*2**((m-69+tr)/12)
def put(s,at,pan=0,g=1):
    i=int(at*SR); j=min(N,i+len(s))
    if j>i: L[i:j]+=s[:j-i]*g*(1-max(0,pan)); R[i:j]+=s[:j-i]*g*(1+min(0,pan))
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t*d)
def kick(boom=False):
    n=int(SR*(.9 if boom else .35)); t=np.arange(n)/SR
    fr=45+ (120 if not boom else 60)*np.exp(-t*35); ph=2*np.pi*np.cumsum(fr)/SR
    s=np.sin(ph)*np.exp(-t*(1.6 if boom else 9)); s=np.tanh(s*(3 if boom else 2)); return s*.9
def clap():
    n=int(SR*.25); t=np.arange(n)/SR; s=rng.normal(0,1,n)*(np.exp(-t*18)+.6*np.exp(-((t-.012)*300)**2))
    b_,a_=butter(2,[900/(SR/2),5000/(SR/2)],'band'); return lfilter(b_,a_,s)*.7
def hat(o=False):
    n=int(SR*(.18 if o else .04)); s=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*(14 if o else 90))
    b_,a_=butter(2,7000/(SR/2),'high'); return lfilter(b_,a_,s)*.35
def cowbell(m):
    n=int(SR*.22); t=np.arange(n)/SR; s=(np.sign(np.sin(2*np.pi*f(m)*t))+np.sign(np.sin(2*np.pi*f(m)*1.48*t)))*.5*np.exp(-t*12)
    b_,a_=butter(2,[600/(SR/2),3500/(SR/2)],'band'); return lfilter(b_,a_,s)*.5
def saw(fr,n): t=np.arange(n)/SR; return sum(np.sin(2*np.pi*fr*k*t)/k for k in range(1,12))
def lead(m,ln):
    n=int(SR*ln); s=sum(saw(f(m)*(1+d),n) for d in(-.006,.006))/2*env(n,.005,3)
    return s*.18
def bass(m,ln,boom=False):
    n=int(SR*ln); t=np.arange(n)/SR
    if boom: s=np.tanh(np.sin(2*np.pi*f(m)*t)*2.5)*np.exp(-t*1.2)
    else: s=np.tanh((np.sin(2*np.pi*f(m)*t)+.5*np.sign(np.sin(2*np.pi*f(m)*t)))*1.5)*env(n,.005,4)
    return s*.5
def chord(ms,ln):
    n=int(SR*ln); return sum(saw(f(m),n) for m in ms)/len(ms)*env(n,.01,2.2)*.22
prog=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]] if rng.random()<.5 else [[57,60,64],[55,59,62],[53,57,60],[52,55,59]]
hook=[int(x) for x in rng.choice([0,3,5,7,10,12],8)]
t=0.; step=0
while t<dur:
    beat_in=step%16; bar=step//16; ch=prog[bar%4]; full=t>=drop
    if st=='house':
        if beat_in%4==0 and full: put(kick(),t)
        if beat_in%8==4 and full: put(clap(),t,.1)
        if beat_in%4==2: put(hat(True),t,.3,.8 if full else .4)
        if full and beat_in%4==2: put(bass(ch[0]-24,b/2.2),t)
        if beat_in in(0,6,12): put(chord([m+12 for m in ch],b*1.2),t,0,1 if full else .6)
        if full and bar%2==1 and beat_in%2==0: put(lead(ch[0]+12+hook[(beat_in//2)%8],b*.45),t,-.2)
    elif st=='trap':
        if full and beat_in in(0,10): put(kick(True),t); put(bass(ch[0]-24,b*2.5,True),t)
        if full and beat_in in(8,): put(clap(),t)
        roll=4 if (full and beat_in>=12 and bar%2==1) else 2
        if beat_in%(4//2 if roll==2 else 1)==0: put(hat(),t,.3,.9 if full else .5)
        if beat_in in(0,8): put(chord([m+12 for m in ch],b*3.8),t,0,.8)
        if full and beat_in%4==0: put(lead(ch[1]+24+hook[beat_in//4%8],b*.8)*0+np.sin(2*np.pi*f(ch[1]+24+hook[beat_in//4%8])*np.arange(int(SR*b*.8))/SR)*env(int(SR*b*.8),.003,5)*.18,t,-.3)
    elif st=='phonk':
        if full and beat_in in(0,6,10): put(kick(True),t,0,.9); 
        if full and beat_in in(0,10): put(bass(ch[0]-24,b*2,True),t)
        if full and beat_in in(4,12): put(clap(),t)
        if beat_in%2==0: put(hat(),t,.3,.7)
        mel=[ch[0]+24,ch[0]+24,ch[2]+24,ch[1]+24,ch[0]+24,ch[2]+24,ch[1]+24,ch[0]+19]
        put(cowbell(mel[beat_in%8]),t,-.25,1 if full else .7)
    else: # pop
        if full and beat_in in(0,8): put(kick(),t)
        if full and beat_in in(4,12): put(clap(),t,.1)
        if beat_in%2==0: put(hat(),t,.3,.7)
        if beat_in%4==0: put(chord([m+12 for m in ch],b*.9),t)
        if full: put(bass(ch[0]-24,b/2.1),t)
        if full and beat_in%2==0 and bar%2==0: put(lead(ch[0]+12+hook[(beat_in//2)%8],b*.5),t,-.2)
    t+=b/4; step+=1
mix=np.stack([L,R],1)[:int(SR*dur)]
pre=int(SR*drop)
if pre>0:
    bb,aa=butter(2,900/(SR/2),'low'); mix[:pre]=lfilter(bb,aa,mix[:pre],axis=0)*.8
mix=np.tanh(mix*1.4)
fo=int(SR*1.0); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
mix/=np.abs(mix).max()+1e-9; mix*=.9
wavfile.write(out,SR,(mix*32767).astype(np.int16))
