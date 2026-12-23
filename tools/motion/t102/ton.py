"""Ton für t102: Gitarre (Stil pluck der Klangbank, gleiche Samples in sf/), Treffer auf Landungen, ab der Wende dichter. Plus Effektspur."""
import subprocess, glob, os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; DUR=15.0; HITS=[3.40,7.2,10.45]; TURN=8.95; N=int(SR*(DUR+2)); rng=np.random.default_rng(102)
lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
NM={'C':0,'Eb':3,'Gb':6,'A':9}; C={}
def bank(i):
    if i not in C:
        d={}
        for p in glob.glob(f'sf/{i}/*.mp3'):
            b=os.path.basename(p)[:-4]; x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
            nz=np.nonzero(np.abs(x)>1e-3)[0]
            if len(nz): d[12*(int(b[-1])+1)+NM[b[:-1]]]=x[nz[0]:]/np.abs(x).max()
        C[i]=d
    return C[i]
def s(i,m,d,a=.008,rel=.25):
    B=bank(i); k=min(B,key=lambda q:abs(q-m)); n=int(SR*d); o=np.interp(np.arange(n)*2**((m-k)/12),np.arange(len(B[k])),B[k],right=0.)
    q=int(a*SR); o[:q]*=np.linspace(0,1,q)**2; q=min(n//2,int(rel*SR)); o[-q:]*=np.linspace(1,0,q)**2; return o
def track(): return np.zeros((N,2))
def put(T,x,at,g=1.,pan=0.):
    i=int(at*SR); j=min(N,i+len(x)); x=x[:j-i]; T[i:j,0]+=x*g*np.cos((pan+1)*np.pi/4); T[i:j,1]+=x*g*np.sin((pan+1)*np.pi/4)
M=track(); beat=60/92; bar=4*beat
prog=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]]
t=0.; c=0
while t<DUR:
    ch=prog[c%4]; up=t>=TURN-bar/2
    for k,q in enumerate([0,2,1,3,2,1,3,2]):
        put(M,lp(s('acoustic_guitar_nylon',ch[q]+(12 if up and k in(3,6) else 0),1.7),4500),t+k*beat/2+rng.normal(0,.005),.30*rng.uniform(.85,1),(k%3-1)*.3)
    put(M,s('acoustic_bass',ch[0]-12 if ch[0]>45 else ch[0],bar*.9,rel=.4),t,.16)
    for n in ch[1:]: put(M,lp(s('string_ensemble_1',n+(12 if up else 0),bar+1,a=.6,rel=.9),2200),t,.055)
    t+=bar; c+=1
for h in HITS:
    for n,g in((62,.22),(69,.16),(74,.14)): put(M,lp(s('acoustic_guitar_nylon',n,1.8,a=.02),3500),h,g)
    put(M,s('marimba',50,1.,a=.02),h,.14)
E=track(); T=lambda d:np.arange(int(SR*d))/SR
def thump(): t=T(.4); return np.sin(2*np.pi*(70*t+2*(1-np.exp(-t*20))))*np.exp(-t*11)*np.minimum(1,t/.01)
def ping(f): t=T(.7); return np.sin(2*np.pi*f*t)*np.exp(-t*6)*np.minimum(1,t/.012)
def swish(d,f): t=T(d); return lp(rng.normal(0,1,len(t)),f)*np.sin(np.pi*t/d)**2
for a,b in((1.9,3.4),(8.95,10.45)): put(E,swish(b-a,700),a,.5); put(E,thump(),b,.5)
put(E,ping(330),3.42,.10); put(E,swish(1.1,1200),6.25,.35); put(E,ping(660),10.47,.12); put(E,ping(880),12.55,.08)
for X in(M,):
    t=np.arange(int(SR*1.4))/SR
    for ch in(0,1): ir=lp(np.random.default_rng(ch).normal(0,1,len(t))*np.exp(-t/.35),4500); ir/=np.sqrt((ir**2).sum()); X[:,ch]+=.35*fftconvolve(X[:,ch],ir)[:N]
def save(X,f):
    X=X[:int(SR*DUR)].copy(); a=int(.15*SR); b=int(1.1*SR); X[:a]*=np.linspace(0,1,a)[:,None]; X[-b:]*=np.linspace(1,0,b)[:,None]; wavfile.write(f,SR,(X/np.abs(X).max()*.8*32767).astype(np.int16))
save(M,'m.wav'); save(E,'e.wav')
