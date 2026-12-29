"""«Dasselbe Nein»: gospel in 12 seconds. One five-note melody, first over A minor, then the very same notes over F and C."""
import numpy as np,os,subprocess,urllib.request,sys
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000;D=12.0;N=int(SR*D);B=.5;rng=np.random.default_rng(4)
flt=lambda x,f,k='low',o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
NN=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];_c={}
def dec(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def smp(ins,m):
    if (ins,m) not in _c:
        nm=f'{NN[m%12]}{m//12-1}';p=f'audio/sf/{ins}_{nm}.mp3'
        if not os.path.exists(p):urllib.request.urlretrieve(f'https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/{ins}-mp3/{nm}.mp3',p)
        x=dec(p);pk=np.abs(x).max();x=x[np.nonzero(np.abs(x)>.015*pk)[0][0]:];_c[ins,m]=x/np.sqrt((x[:SR//3]**2).mean()+1e-9)*.1
    return _c[ins,m]
def rec(n,rate=1.,lo=None,hi=None):
    import glob
    x=dec(glob.glob(f'audio/package/**/{n}.mp3',recursive=True)[0]);x=np.interp(np.arange(0,len(x)-1,rate),np.arange(len(x)),x);x=x/np.abs(x).max()
    if hi:x=flt(x,hi)
    if lo:x=flt(x,lo,'high')
    return x
BUS={k:np.zeros((N,2)) for k in('dry','hall','fx','fxhall')}
def put(x,t,g=1.,pan=0.,bus='dry',send=0.):
    x=np.asarray(x);i=int(round((t%D)*SR));ix=(i+np.arange(len(x)))%N;p=(np.clip(pan,-1,1)+1)*np.pi/4;s=np.stack([x*np.cos(p),x*np.sin(p)],1)*g
    np.add.at(BUS[bus],ix,s)                           # wraps round the end, so the loop has no gap
    if send:np.add.at(BUS['fxhall' if bus=='fx' else 'hall'],ix,s*send)
def note(ins,m,t,d,g=1.,pan=0.,send=.25,a=.004,r=.12,lp=None,sw=None):
    x=smp(ins,m);n=int(SR*(d+r))
    if len(x)<n:                                       # sustain by looping the steady part
        q=len(x)//3;l=x[q:2*q].copy();f=int(.06*SR);y=x[:2*q].copy()
        while len(y)<n+f:
            y[-f:]=y[-f:]*np.linspace(1,0,f)+l[:f]*np.linspace(0,1,f);y=np.concatenate([y,l[f:]])
        x=y
    x=x[:n].copy();k=int(a*SR);x[:k]*=np.linspace(0,1,k);k=int(r*SR);x[-k:]*=np.linspace(1,0,k)**1.5
    if sw is not None:x*=np.interp(np.arange(n)/SR,*sw)
    if lp:x=flt(x,lp)
    put(x,t+rng.normal(0,.0025),g*rng.uniform(.94,1.04),pan,'dry',send)
def chord(ins,ms,t,d,g,spread=.5,strum=0.,**k):
    for i,m in enumerate(ms):note(ins,m,t+i*strum,d,g/len(ms)**.55,(-1+2*i/max(1,len(ms)-1))*spread,**k)
def clap(t,g,w=.35):
    for i in range(6):put(rec('clap-%d'%(i%3+1),rate=rng.uniform(.88,1.14),lo=350,hi=9000)[:int(.22*SR)],t+rng.uniform(0,.018),g*rng.uniform(.5,1),rng.uniform(-w,w)*2,'dry',.5)
def kick(t,g):
    q=np.arange(int(.32*SR))/SR;put(np.sin(2*np.pi*np.cumsum(48+75*np.exp(-q*32))/SR)*np.exp(-q*10)*np.minimum(1,q/.003),t,g)
def tamb(t,g,pan=.3):
    q=np.arange(int(.14*SR))/SR;x=flt(rng.normal(0,1,len(q)),6500,'high')*np.exp(-q*34)+.5*sum(np.sin(2*np.pi*f*q+rng.uniform(0,6))for f in(7100,8350,9600,11200))*np.exp(-q*26)*.25;put(x,t,g,pan,'dry',.2)
MEL=[(0,76,.7),(1.5,74,.45),(2,72,.9),(3,69,.9),(3.5,72,.45)]              # E D C A C : the same notes both times
# ---- 0 to 4 s : NEIN. A minor, dry, close, almost nothing
for bar,g in((0,1.),(1,1.)):
    t=bar*4*B
    for b,m,d in((0,33,.95),(2,40,.42),(3,33 if bar==0 else 31,.42)):note('acoustic_bass',m+12 if m<34 else m,t+b*B,d,1.55,0,.08)
    for b,m,d in MEL:note('acoustic_grand_piano',m,t+b*B,d*B*1.6,.80*g,-.18,.35,lp=5200);note('acoustic_grand_piano',m-12,t+b*B,d*B*1.3,.30*g,-.1,.3,lp=2600)
    chord('acoustic_grand_piano',[57,60,64],t+1*B,.16,.42,.3,send=.2,lp=2400);chord('acoustic_grand_piano',[57,60,64],t+2.5*B,.12,.34,.3,send=.2,lp=2400)
# ---- the turn: every piece that slips out of the word is a note, thrown to where it goes; they come back one by one
sys.path.insert(0,'.')
def q5(x):x=np.clip(x,0,1);return x*x*x*(x*(6*x-15)+10)
A0,A1,B0,B1=2.05,8.0,10.05,12.45
tt=np.linspace(A0,A1,6000);uu=q5((tt-A0)/(A1-A0));at=lambda u:float(np.interp(u,uu,tt))
out=[(.045,72,-.3),(.085,69,.35),(.13,79,-.6),(.18,67,.55),(.24,76,-.85),(.30,62,.8),(.37,81,-1),(.44,74,1.)]
for k,(u,m,p) in enumerate(out):
    t=round(at(u)/(B/4))*(B/4);note('acoustic_grand_piano',m,t,.7,.55+.05*k,p,.9);put(rec('impactWood_light_00%d'%(k%5),rate=.75+.06*k,lo=250),t,.10,p,'fx',.8)
back=[(.62,64,-.9),(.70,67,.75),(.78,69,-.55),(.85,72,.4),(.905,74,-.25),(.95,76,.12)]
for k,(u,m,p) in enumerate(back):
    t=round(at(u)/(B/4))*(B/4);note('acoustic_grand_piano',m,t,.45,.62+.05*k,p,.7);note('acoustic_grand_piano',m+12,t,.4,.30+.04*k,-p,.8);put(rec('impactWood_light_00%d'%(k%5),rate=1.0+.08*k,lo=300),t,.10,p,'fx',.6)
for t,m,d in((4,38,.9),(5,41,.9),(6,43,1.65)):note('acoustic_bass',m,t,d,1.35,0,.12)
sw=([0,1.9,2.0],[.12,1.,1.])
chord('voice_oohs',[62,65,69,72],4.0,2.0,.50,.7,send=.7,a=.5,r=.3);chord('choir_aahs',[60,65,69,72],5.95,1.72,1.0,.8,send=.7,a=.1,r=.09,sw=([0,1.72],[.18,1.]))
chord('drawbar_organ',[57,60,65,69],5.95,1.74,.80,.5,send=.35,a=.05,r=.05,sw=([0,1.74],[.12,1.]))
for i in range(14):tamb(6+i*B/4,.018+.0042*i,.5*np.sin(i))
for i,b in enumerate((6.5,7.0,7.25,7.5,7.625)):clap(b,.055+.022*i,.3+.05*i)
# ---- 8 s : JA. Same five notes, now over C and F
def hit(t,ch,bass,d,g=1.):
    chord('drawbar_organ',ch,t,d,1.05*g,.55,send=.3,a=.006,r=.10);chord('choir_aahs',[c+12 if c<60 else c for c in ch],t,d,1.05*g,.85,send=.6,a=.03,r=.16);chord('acoustic_grand_piano',[c for c in ch]+[ch[-1]+12],t,d,.95*g,.5,strum=.006,send=.25);note('acoustic_bass',bass,t,d*.9,1.7*g,0,.06)
hit(8.0,[55,60,64,67],36,.70,1.18);hit(8.75,[57,60,65,69],41,.22,.95);hit(9.0,[55,60,64,67],36,.44);hit(9.5,[57,60,65,69],41,.22,.95);hit(9.75,[55,60,64,67],40,.22,.95)
for b,m,d in MEL:
    for ins,g,o in(('acoustic_grand_piano',1.0,0),('acoustic_grand_piano',.6,12),('choir_aahs',.95,0)):note(ins,m+o,8+b*B,d*B*(1.7 if ins[0]=='a' else 1.05),g,.1 if ins[0]=='a' else -.1,.5,a=.004 if ins[0]=='a' else .02)
for b in(1,3):clap(8+b*B,.34,.55)
for b in(0,1.5,2,3.5):kick(8+b*B,.42)
for i in range(8):tamb(8+i*B/2,.10 if i%2 else .05)
# ---- 10 to 12 s : back down the way it came, A minor waits at the front of the loop
hit(10.0,[57,60,65,69],41,.42,.92);hit(10.5,[55,60,64,67],40,.42,.78)
clap(10.5,.24,.5);kick(10.0,.34);[tamb(10+i*B/2,.07-.012*i) for i in range(5)]
chord('drawbar_organ',[57,60,62,65],11.0,.44,.48,.4,send=.5,r=.2);note('acoustic_bass',38,11.0,.42,1.25);chord('voice_oohs',[56,62,64,71],11.5,.44,.55,.6,send=.6,a=.05,r=.1);note('acoustic_bass',40,11.5,.42,1.3)
for t,m in((11.0,77),(11.25,74),(11.5,71),(11.75,68)):note('acoustic_grand_piano',m,t,.3,.5,-.1,.5)
# ---- what moves: steps on the beat (they are planted exactly there), air, the word locking, the signal
for i in range(24):
    t=i*B;u=q5((t-A0)/(A1-A0)) if t<A1 else (1. if t<B0 else 1-q5((t-B0)/(B1-B0)));far=1-.45*np.exp(-((t-4.8)/1.4)**2)*-1-.35*u
    pan=np.interp(t,[0,2.5,4.5,6,8,10.5,12],[.2,-.6,-.35,.3,.5,.6,.2]);x=rec('footstep_concrete_00%d'%(i%5),rate=.96+.05*(i%2),hi=7000)
    put(x,t,.30*far,pan,'fx',.28)
t=np.arange(N)/SR;tf=np.arange(0,D,1/200)
import json
def sp():
    import main as M;p=np.array([M.camera(x)[0][:3] for x in np.append(tf,D)]);return np.linalg.norm(np.diff(p,axis=0),axis=1)*200
v=np.interp(t,tf,sp());v/=v.max();ns=rng.normal(0,1,(N,2));air=np.zeros((N,2))
for c in(0,1):
    for f0,f1,w in((180,420,.0),(420,1000,.25),(1000,2600,.6)):air[:,c]+=flt(flt(ns[:,c],f1),f0,'high')*np.clip((v-w)/(1-w),0,1)**1.4*(1.1 if w==0 else .75)
pan=np.interp(t,[0,2,4.5,6.5,8,10,11,12],[0,0,-.7,.55,0,0,.6,0]);air[:,0]*=np.clip(1-pan,0,1.3);air[:,1]*=np.clip(1+pan,0,1.3);BUS['fx']+=air*.085
put(rec('impactWood_heavy_000',rate=.62,hi=2600),8.0,.42,0,'fx',.5);put(rec('impactMetal_000',rate=.9,lo=500,hi=6000)[:int(.35*SR)],7.985,.15,.1,'fx',.5);put(rec('click_002',rate=.8),7.98,.30,0,'fx',.2)
put(rec('impactWood_medium_001',rate=.7,hi=3000),.45,.13,-.2,'fx',.4)
# ---- hall and mix
def hall(x,rt,pre,lo,seed):
    q=np.arange(int(rt*1.6*SR))/SR;o=np.zeros_like(x)
    for c in(0,1):
        ir=np.random.default_rng(seed+c).normal(0,1,len(q))*np.exp(-6.9*q/rt);ir=flt(flt(ir,lo),160,'high');ir=np.concatenate([np.zeros(int(pre*SR)),ir]);ir/=np.sqrt((ir**2).sum());w=fftconvolve(np.concatenate([x[:,c]]*2),ir)[N:2*N];o[:,c]=w
    return o
mus=BUS['dry']+.42*hall(BUS['hall'],1.7,.018,5200,1);fx=BUS['fx']+.5*hall(BUS['fxhall'],1.2,.01,4800,5)
if __name__=='__main__':
    r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print('music',round(r(mus),1),'effects',round(r(fx),1))
    fx*=2.7;m=mus+fx;m=m/np.sort(np.abs(m).max(1))[-int(.0008*N)]*.92;m=np.tanh(m*1.05)/np.tanh(1.05)*.80
    wavfile.write('audio/mix.wav',SR,(np.clip(m,-1,1)*32767).astype(np.int16))
    for a,b in((0,2),(2,4),(4,6),(6,8),(8,10),(10,12)):print(a,b,'music %.1f  effects %.1f  mix %.1f'%(r(mus[a*SR:b*SR]),r(fx[a*SR:b*SR]),r(m[a*SR:b*SR])))
    print('seam jump',np.abs(m[0]-m[-1]).round(4))
