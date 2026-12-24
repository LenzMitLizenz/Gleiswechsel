"""Ton für t156 (eigene Musik, FluidR3_GM, CC BY 3.0): Tango mit Bandoneon, jede Puppe einen Ton höher, voller und schneller; Krach auf dem Brett, Geige allein an der Lampe, nach dem Satz Highlife mit Gitarre und Bläsern. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(156);SF=os.environ.get('SF','../sf')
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
LND,P1,P2,P3,SLAM,GRAB,BUK,ASK,OPN,FEET,HOP=.3,1.8,3.6,5.35,5.6,6.12,6.45,7.6,8.55,9.55,9.95
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)


# Tango: Marcato in vier, Bandoneon, ab Puppe 2 Geige dazu, ab Puppe 3 Klavier
def tango(t0,t1,k,S,lv):
    ME=[(0,69,1),(1,72,1),(2,76,1.5),(4,75,.7),(5,76,1),(6,72,1),(7,69,1),(8,68,1),(9,71,1),(10,74,1.5),(12,72,.7),(13,71,1),(14,68,1),(15,64,1)];n=0
    while t0+n*S<t1-.05:
        t=t0+n*S;r,ch=((45,(57,60,64)),(40,(56,59,62)))[(n//8)%2]
        if n%2==0:
            I('acoustic_bass',r+k+(7 if n%8==4 else 0),S*1.1,t,.62,-.1)
            for x in ch:I('tango_accordion',x+k,S*.7,t,.17,-.35,rel=.05)
            if lv>2:I('acoustic_grand_piano',r+k-12+12,S,t,.4,-.3);I('acoustic_grand_piano',ch[2]+k,S*.6,t,.3,-.3)
        if n%8==7:put('m',nz(.09,900,4500,34),t,.2+.06*lv,.1)
        for a,m,d in ME:
            if a==n%16:
                I('tango_accordion',m+k,S*d*.85,t,.52,.2,rel=.05)
                if lv>1:I('violin',m+k+(12 if lv>2 else 0),S*d*.8,t,.2 if lv>2 else .3,.45,rel=.06,att=.02)
        n+=1
tango(.02,P1-.05,0,.150,1);tango(P1+.32,P2-.05,2,.141,2);tango(P2+.32,P3-.02,4,.130,3)
for t0,k in((P1,2),(P2,4),(P3,6)):
    for x in(45,57,60,64,69):I('tango_accordion',x+k,.26,t0,.3,.1*(x-57)/6,rel=.08)
    I('acoustic_grand_piano',45+k-12,.4,t0,.5)
for x in(34,41,46,47):I('acoustic_grand_piano',x,.9,SLAM,.5,rel=.5)
I('tuba',34,.6,SLAM,.8,rel=.2)
for j in range(6):I('violin',74+2*j,.09,SLAM+.03+.08*j,.34,-.3,rel=.06,att=.01)
I('violin',88,.35,GRAB,.3,-.3,rel=.2,att=.02)
# an der Lampe: Geige zupft und fragt allein
for t,m in((6.62,69),(6.95,64)):I('pizzicato_strings',m,.3,t,.7,-.2,rel=.3)
for t,m,d in((6.78,72,.3),(7.12,71,.42)):I('violin',m,d,t,.42,.1,rel=.2,att=.06)
# der Satz
for j,m in enumerate((67,71,74,79)):I('electric_guitar_clean',m,.4,ASK+.13*j,.5,.1,rel=.3)
I('acoustic_bass',43,.8,ASK,.5)
for j,m in enumerate((74,73,72,71)):I('bassoon',m-19,.13,8.05+.11*j,.5,.3,rel=.06)
# Highlife, 118 bpm
S=60/118/2;t0=OPN+.03;n=0;CH=[(43,(59,62,67)),(48,(60,64,67)),(50,(62,66,69)),(43,(59,62,67))]
G1=[79,None,83,79,86,None,83,79, 84,None,88,84,79,None,76,79, 81,None,86,81,78,None,81,86, 83,None,79,83,86,83,79,None]
BR=[(0,74,1),(1,79,1.6),(4,79,.8),(5,81,.8),(6,83,1.8),(12,84,.8),(13,83,.8),(14,81,1.8),(20,78,.8),(21,79,.8),(22,81,1.8),(28,83,.8),(29,81,.8),(30,79,1.6)]
while t0+n*S<14.25:
    t=t0+n*S;r,ch=CH[(n//8)%4];q=n%8
    if q in(0,3,4,6):I('electric_bass_finger',r+(0,0,0,7,12,0,7,0)[q],S*1.2,t,.6,0,rel=.06)
    if q%2==0:kick(t,.32 if q%4==0 else .2)
    if q in(2,6):snap(t,.24)
    hat(t,.1,55);put('m',nz(.05,5000,8500,60),t+S/2,.06,-.4)
    if q in(1,3,6):I('conga' if False else 'pizzicato_strings',ch[0]-12,.1,t,.22,-.5)
    m=G1[n%32]
    if m:I('electric_guitar_clean',m,S*1.3,t,.42,-.35,rel=.12)
    if q in(1,3,5,7):
        for x in ch:I('acoustic_guitar_nylon',x,S*.7,t,.16,.4,rel=.06)
    if t>FEET-.05:
        for a,mm,d in BR:
            if a==(n-4)%32:
                for x,g in((mm,.3),(mm-5 if mm in(79,84) else mm-3,.14)):I('brass_section',x-0,S*d*.85,t,g,.25,rel=.07,att=.015)
    n+=1
t=t0+n*S
for m in(55,59,62,67,71):I('electric_guitar_clean',m,.8,t+.02*(m-55)/4,.32,0,rel=.5)
I('electric_bass_finger',43,.8,t,.6,rel=.3);kick(t,.4)
for x in(67,71,74):I('brass_section',x,.3,t,.2,.2,rel=.15)

def pop(t,g,h):fx(slide(h,h+17,.13,0),t-.02,g*.55,.4);fx(thump(170,.16,20),t,g*.8,.4);fx(nz(.07,900,5000,42),t,g*.45,.4)
def rattle(t0,t1):
    k=0
    while t0+k*.042<t1:fx(thump(420+40*(k%3),.05,60),t0+k*.042,.1+.18*k*.042/(t1-t0),.4);k+=1
def wood(t,g,h=190):fx(thump(h,.14,24),t,g,.2);fx(nz(.05,700,3200,55),t,g*.5,.2)
def creak(t,d,m0,m1,g):u=T(d);fx(slide(m0,m1,d,.03)*(.5+.5*np.sign(np.sin(2*np.pi*38*u)))*.6,t,g,-.1)
wood(LND,.7);rattle(P1-.4,P1);pop(P1,.9,62);wood(P1+.12,.6,150);creak(P1+.15,.35,58,54,.16)
rattle(P2-.4,P2);pop(P2,1.1,57);wood(P2+.12,.8,125);creak(P2+.15,.45,55,49,.2)
rattle(P3-.36,P3);pop(P3,1.3,52)
for t0,d in((P1,.62),(P2,.62)):wood(t0+d,.45,260);wood(t0+d+.12,.25,300)
fx(thump(58,.55,8),SLAM,1.6,.4);fx(nz(.3,150,2400,12),SLAM,.9,.3);wood(SLAM+.02,1.0,110)
fx(swish(.5,400,3000,.4),SLAM,.4,-.3);fx(slide(60,84,.45,0),SLAM+.03,.24,-.3)
fx(slide(98,96,.3,.02),GRAB,.1,-.4);fx(nz(.05,2500,7000,60),GRAB,.4,-.4)
for t in(BUK,BUK+.1):fx(slide(86,86,.22,0),t,.16,.5);fx(nz(.04,2500,7500,70),t,.35,.5)
for t in(6.75,7.5,8.25):creak(t,.22,88,86,.05)
fx(slide(74,60,.22,.03),ASK+.18,.2,.4)
rattle(OPN-.36,OPN);pop(OPN,1.4,64);fx(swish(.5,300,2600,.35),OPN,.5,.5)
for t in(9.4,):fx(slide(80,80,.2,0),t,.12,0);wood(t,.5,240)
wood(FEET,1.0,140);fx(swish(.3,400,2600,.6),FEET-.32,.3,-.3);fx(slide(66,82,.25,0),FEET+.03,.2,.3);wood(HOP,.8,180)
for j in range(5):fx(nz(.09,700,3000,30),9.95+.13*j,.18,.6)
for j in range(5):fx(swish(.34,900,4200,.5),11.0+.48*j,.12,-.4)
for j in range(6):fx(swish(.3,900,4200,.5),10.72+.33*j,.1,.5)
wood(12.45,.4,300)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
