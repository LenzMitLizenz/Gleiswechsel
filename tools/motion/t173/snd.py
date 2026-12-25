"""Ton für t173 (eigene Musik, FluidR3_GM, CC BY 3.0): Bluesshuffle mit Stahlgitarre, Klavier und Mundharmonika verliert mit jedem Giessen ein Instrument und wird langsamer; allein eine Mundharmonika; die Orgel wächst mit dem Wasser; ab Grün Gospel mit Klavier, Orgel, Chor und Klatschen. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.2;N=int(SR*(D+3));rng=np.random.default_rng(167);SF=os.environ.get('SF','../sf')
T=lambda d:np.arange(int(SR*d))/SR;flt=lambda x,c,k='low':sosfilt(butter(2,c,k,fs=SR,output='sos'),x);f=lambda m:440*2**((m-69)/12)
NN={0:'C',3:'Eb',6:'Gb',9:'A'}
@functools.lru_cache(None)
def raw(i,n):
    p=f'{SF}/{i}-{NN[n%12]}{n//12-1}.mp3';x=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {p} -ac 1 -ar {SR} -f f32le -',shell=True,capture_output=True,check=True).stdout,np.float32)
    k=np.argmax(np.abs(x)>.02*np.abs(x).max());return x[max(0,k-60):]/np.abs(x).max()
def nt(i,m,d,rel=.09,att=.008):
    b=min((q for q in range(36,96) if q%12 in NN),key=lambda q:abs(q-m));x=raw(i,b);r=2**((m-b)/12);n=min(int(SR*(d+rel)),int(len(x)/r)-2);y=np.interp(np.arange(n)*r,np.arange(len(x)),x)
    t=np.arange(n)/SR;return y*np.minimum(1,t/att)*np.clip((n/SR-t)/rel,0,1)
B={'m':[np.zeros(N),np.zeros(N)],'e':[np.zeros(N),np.zeros(N)]}
def put(b,s,t,g=1,p=0):
    i=int(max(0,t)*SR);n=min(len(s),N-i)
    if n>0:B[b][0][i:i+n]+=s[:n]*g*np.cos((p+1)*np.pi/4)*1.414;B[b][1][i:i+n]+=s[:n]*g*np.sin((p+1)*np.pi/4)*1.414
nz=lambda d,a,b,dec:flt(rng.normal(0,1,int(SR*d)),[a,b],'band')*np.exp(-T(d)*dec)*np.minimum(1,T(d)/.006)
def swish(d,a,b,pk=.6):
    u=np.linspace(0,1,int(SR*d));return flt(rng.normal(0,1,len(u)),[a,b],'band')*np.where(u<pk,(u/pk)**2,((1-u)/(1-pk))**2)
def thump(h=80,d=.4,k=10):t=T(d);return np.sin(2*np.pi*(h*t+3*(1-np.exp(-t*24))))*np.exp(-t*k)*np.minimum(1,t/.008)*np.clip((d-t)/.05,0,1)
def slide(m0,m1,d=.25,vib=.02):t=T(d);h=f(m0+(m1-m0)*t/d)*(1+vib*np.sin(2*np.pi*16*t));ph=2*np.pi*np.cumsum(h)/SR;return (np.sin(ph)+.3*np.sin(2*ph))*np.sin(np.pi*np.minimum(1,t/d))**.7
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
def boing(t,m,g,b='m'):
    u=T(.5);h=f(m)*(1+.35*np.exp(-u*3)*np.sin(2*np.pi*11*u));ph=2*np.pi*np.cumsum(h)/SR;s=(np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph))*np.exp(-u*7)*np.minimum(1,u/.005);put('e',s,t,g,-.3);put('m',s,t,g*.8,-.3)

L1,W1,G1,L2,W2,G2,L3,W3,G3,BURP,DRIP,ASK,REAL,J1,J2,J3,BLOOM,END,THIRST,HELP=.5,.85,1.25,2.0,2.3,2.75,3.5,3.85,4.5,5.15,6.05,7.0,7.45,8.0,8.3,8.65,8.95,10.3,12.85,13.35
# Shuffle in F, pro Hilfe ein Instrument weniger
t=.02;n=0;B0=.38
HM=[(0,72,.8),(1,75,.4),(1.66,77,.6),(3,72,.8)]
while t<L3-.12:
    q=B0*(1+.12*(t>G1)+.28*(t>G2));k=n%4;ch=0
    I('acoustic_bass',(41,45,48,50)[k],q*.8,t,.95,-.1,rel=.06)
    if t+q*.66<L3-.1:I('acoustic_bass',(41,45,48,50)[k],q*.25,t+q*.66,.45,-.1,rel=.05)
    for a in(0,.66):
        if t+a*q<L3-.1:
            for m in(53,(60,60,62,63)[k]):I('acoustic_guitar_steel',m,q*.4,t+a*q,.42 if a==0 else .3,-.35,rel=.05)
            hat(t+a*q,.12 if a else .07)
    if k%2==1:snap(t,.24);
    else:kick(t,.45)
    if t<G2:
        for m in(57,63,65):I('honkytonk_piano',m,q*.3,t+q*.66,.26,.4,rel=.05)
    if t<G1-.1:
        for a,m,d in((0,72,.5),(.66,75,.3)) if k in(0,2) else ((0,77,.6),):I('harmonica',m,q*d,t+a*q,.42,.25,rel=.07,att=.02)
    t+=q;n+=1
# jedes Mal knickt die Blume: fallende Töne
for j,(g,a) in enumerate(((G1,(72,70,68)),(G2,(70,68,65,63)),(G3,(68,65,63,60,56)))):
    for i,m in enumerate(a):I('ocarina',m,.09,g+.1*i,.42,-.3,rel=.1,att=.015)
for t0,ms in((L1,(48,)),(L2,(43,))):
    for m in ms:I('tuba',m,.18,t0,.55,.2,rel=.12)
# dritter Topf: Tuba und Pauke, darüber nur noch Bass
I('timpani',41,.5,L3,.75,0,rel=.4);I('tuba',41,.4,L3,.8,.2,rel=.2);I('honkytonk_piano',47,.35,L3,.4,.3,rel=.2);I('honkytonk_piano',53,.35,L3,.4,.3,rel=.2)
t=W3+.05;j=0
while t<4.72:I('tuba',(41,44,41,47,48,50,51)[j%7],.1,t,.5+.03*j,.25,rel=.06);I('acoustic_guitar_steel',53+j,.08,t+.07,.32,-.3,rel=.05);t+=.14;j+=1
I('bassoon',36,.34,BURP,.7,.2,rel=.12);I('tuba',35,.36,BURP+.02,.7,.1,rel=.12)
# allein
I('harmonica',68,.32,5.75,.42,-.1,rel=.2,att=.06);I('harmonica',65,.42,6.12,.42,-.1,rel=.25,att=.05);I('harmonica',63,.28,6.62,.34,-.1,rel=.2,att=.05)
for i,(m,d) in enumerate(((65,.13),(69,.13),(72,.13),(77,.42))):I('harmonica',m,d,ASK+.02+.15*i,.55,0,rel=.12,att=.02)
# Orgel wächst
for t0,ms,g in((REAL+.05,(53,60),.22),(J1,(53,60,65),.32),(J2,(55,60,64,70),.4),(J3,(48,60,64,70,72),.5)):
    e={REAL+.05:J1,J1:J2,J2:J3,J3:BLOOM}[t0]
    for m in ms:I('drawbar_organ',m,e-t0,t0,g,(m-62)/20,rel=.06,att=.04)
for i in range(14):I('timpani',48,.05,J3-.1+.028*i,.12+.035*i,0,rel=.1)
for i in range(12):I('acoustic_grand_piano',60+[0,4,7,10][i%4]+12*(i//4),.06,BLOOM-.4+.033*i,.2+.02*i,-.4+.07*i,rel=.08)
# Gospel in F
TE=14.15;q=(TE-BLOOM)/12
PR=[(41,(65,69,72)),(45,(65,69,75)),(46,(65,70,74)),(47,(65,68,74)),(48,(65,69,72)),(50,(66,69,72)),(43,(65,71,74)),(48,(64,70,72)),(41,(65,69,72)),(46,(65,70,74)),(41,(65,69,72)),(48,(64,70,74))]
ME=[(0,84,1),(1,81,.66),(1.66,84,.4),(2,86,1.5),(3.66,84,.3),(4,81,.66),(4.66,79,.3),(5,78,1),(6,77,.66),(6.66,79,.3),(7,82,1),(8,81,.66),(8.66,84,.3),(9,86,1),(10,84,.66),(10.66,81,.3),(11,79,1)]
def clap(t,g):
    for d in(0,.011,.024):put('m',nz(.1,900,3800,34),t+d,g,.2)
for b,(ba,c) in enumerate(PR):
    t=BLOOM+b*q;I('acoustic_bass',ba,q*.6,t,1.0,0,rel=.06);I('acoustic_bass',ba+(12 if ba<46 else -5),q*.25,t+.66*q,.6,0,rel=.05);kick(t,.45 if b%2==0 else .2)
    if b%2==1:clap(t,.34)
    for a in(0,.33,.66):
        hat(t+a*q,(.09,.05,.14)[int(a*3+.1)],40)
        for m in c:I('acoustic_grand_piano',m,q*.26,t+a*q,(.36,.2,.3)[int(a*3+.1)],-.35,rel=.05)
    for m in c:I('drawbar_organ',m-12,q*.95,t,.17,.35,rel=.06,att=.02);I('choir_aahs',m,q*.95,t,.3,(m-69)/12,rel=.12,att=.04)
for a,m,d in ME:I('acoustic_grand_piano',m,q*d,BLOOM+a*q,.34,.15,rel=.08);I('choir_aahs',m-12,q*d,BLOOM+a*q,.36,0,rel=.1,att=.04)
for m in(41,53,60,65,69,72,77):I('acoustic_grand_piano',m,.5,TE,.32,(m-60)/40,rel=.35);
for m in(65,69,72,77):I('choir_aahs',m,.5,TE,.32,(m-70)/12,rel=.35,att=.03)
for m in(53,60,65):I('drawbar_organ',m,.45,TE,.2,.3,rel=.3)
clap(TE,.35);kick(TE,.5)
# Effekte
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p,h=520):fx(thump(h,.07,36),t,g,p)
def bub(a,b,k,g):
    for j in range(k):u=rng.uniform();fx(slide(66+22*rng.uniform(),78+14*rng.uniform(),.05,0),a+(b-a)*u,g*rng.uniform(.4,1),rng.uniform(-.6,.6))
def water(a,b,g,p=0):
    n=int(SR*(b-a));u=np.linspace(0,1,n);fx(flt(rng.normal(0,1,n),[700,5200],'band')*np.minimum(1,np.minimum(u,1-u)*(b-a)/.07)*.5,a,g,p);bub(a,b,int((b-a)*26),g*.35)
bump_(.06,.4,110);bump_(L1,.55,95);bump_(1.58,.4,95);bump_(L2,.6,88);bump_(L3,1.15,60);bump_(L3+.38,.5,95)
fx(swish(.45,400,3500,.8),L3-.46,.5,.4)
water(W1+.05,W1+.62,.55,.4);water(W2+.05,W2+.66,.55,-.4);water(W3+.05,4.7,.7,.4)
for g,p in((G1,.4),(G2,-.4),(G3,.4)):fx(slide(55,74,.3,.01),g-.05,.3,p)
for t in(4.72,):tock(t,.9,.3,300)
fx(swish(.6,250,2600,.25),BURP,.8,.1);u=T(.4);fx(np.sign(np.sin(2*np.pi*np.cumsum(62+10*np.sin(2*np.pi*13*u)-30*u)/SR))*np.exp(-u*5)*np.minimum(1,u/.02)*.5,BURP,.45,.1)
fx(slide(84,72,.09,0),DRIP+.42,.55,.3);tock(DRIP+.44,.4,.3,900)
fx(slide(60,72,.12,0),REAL+.02,.3,.3);fx(slide(57,69,.12,0),REAL+.08,.3,-.3)
water(J1,9.55,.4,.4);water(J2,9.6,.4,-.4);water(J3,9.6,.75,.1)
fx(slide(50,79,.4,.01),BLOOM-.08,.45,0)
for i in range(8):fx(slide(70+2*i,77+2*i,.05,0),BLOOM+.05+.05*i,.28,-.3+.08*i)
tock(9.6,.5,.4,240);tock(12.3,.5,0,420);fx(slide(64,70,.1,0),THIRST+.05,.3,.4);water(HELP,HELP+.72,.45,.4)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
