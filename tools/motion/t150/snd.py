"""Ton für t150 (eigene Musik, FluidR3_GM, CC BY 3.0): Xylophon hüpft mit der Person, Baritonsax und Pauke sind der Dino; still: Oboe über leisen Streichern; Fahrt: Surf-Rock mit Gitarre, Bass und Orgel. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(150);SF=os.environ.get('SF','../sf')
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
ST1,OUT1,IN2,SIT,UP2,OUT2,IN3,TAIL,HIT,BONK,QU,LOOK,ASK,POP,BOXT,LANE,FOOT,RIDE,STOP=1.05,1.7,2.75,3.3,4.15,4.0,5.0,5.45,5.66,6.35,6.65,7.65,7.95,8.4,8.75,8.6,9.45,9.9,12.1
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snare(t,g):put('m',nz(.13,600,6000,24),t,g,.1)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def tom(t,h,g):put('m',thump(h,.22,14),t,g,.1)
RUN=[72,76,79,76,81,79,76,79,84,79,76,79]
def huepf(a,b,s,tr,g=.36):
    t=a;c=0
    while t<b-.03:
        I('xylophone',RUN[c%12]+tr,.12,t,g,-.35,rel=.1)
        if c%2==0:I('electric_bass_pick',(48,43)[c//2%2]+tr,s*1.5,t,.4)
        else:hat(t,.08)
        t+=s;c+=1
def dino(t,lo,g=.55,n=2):
    I('timpani',lo+12 if lo<38 else lo,.7,t,g*1.1,0,rel=.3)
    for k,q in enumerate((0,-1,-3)[:n]):I('baritone_sax',lo+12+q,.2 if k<n-1 else .42,t+.14+.2*k,g*.75,.25,rel=.12,att=.02)
huepf(0,ST1-.02,.13,0);dino(ST1+.02,38)
I('baritone_sax',45,.12,1.72,.25,.25);I('baritone_sax',45,.12,1.9,.25,.25)
huepf(IN2-.62,2.75,.125,2);[I('baritone_sax',50+k*2,.08,2.78+k*.065,.32,.25,rel=.04) for k in range(7)]
dino(SIT+.02,36,.7,3)
huepf(IN3-.62,TAIL,.115,4);[I('xylophone',76+k,.06,TAIL-.02+k*.03,.25,-.2) for k in range(7)]
dino(HIT+.02,38,.6,1);[I('xylophone',96-k*2,.08,5.9+k*.045,.2,-.3) for k in range(9)]
I('xylophone',84,.3,BONK,.6,-.3,rel=.3);I('xylophone',79,.3,BONK+.32,.3,-.3,rel=.3)
# still: Oboe
for x in(57,60,64):I('tremolo_strings',x,1.75,QU+.05,.12,.2*(x-60)/4,rel=.3,att=.25)
for t,m,d in((QU+.12,76,.32),(QU+.46,74,.2),(QU+.68,72,.5),(QU+1.05,71,.16),(QU+1.2,69,.36)):I('oboe',m,d,t,.4,.1,rel=.15,att=.04)
for k,mm in enumerate((72,76)):I('xylophone',mm,.2,ASK+.05+k*.16,.42,-.3,rel=.2)
for x in(55,59,62):I('tremolo_strings',x,1.4,POP,.11,0,rel=.2,att=.3)
for k,mm in enumerate((67,71,74,79)):I('xylophone',mm,.1,POP+k*.05,.35,-.3)
# Anlauf: Toms und schnell gezupfte Gitarre
t=BOXT;k=0
while t<RIDE-.02:
    I('electric_guitar_clean',43+int(k*.75),.07,t,.2+.012*k,-.2,rel=.03)
    if k%2==0:tom(t,(110,130,150,175)[min(3,k//4)],.22+.02*k)
    t+=.0893;k+=1
# Surf, 168 bpm in Achteln
S=60/168/2;CH=((43,(59,62,67)),(43,(59,62,67)),(48,(60,64,67)),(50,(62,66,69)))
MEL=[79,79,None,76,79,None,74,None, 79,79,None,81,83,None,79,None, 84,84,None,83,81,None,79,None, 81,None,83,None,81,79,78,None]
t=RIDE;c=0
while t<14.35:
    r,ch=CH[(c//8)%4];q=c%8
    I('electric_bass_pick',r-(12 if r>=48 else 0)+(0,0,7,7,12,12,7,4)[q],S*.9,t,.46)
    if q in(0,3,4):kick(t,.5)
    if q in(2,6):snare(t,.36)
    if q==7 and c%16==15:snare(t,.2);snare(t+S/2,.22)
    hat(t,.12 if q%2==0 else .07,45)
    if q in(2,6):[I('electric_guitar_clean',x,.09,t,.2,.35,rel=.03) for x in ch]
    if q==0:[I('rock_organ',x,S*7.6,t,.075,.3*j-.3,rel=.1,att=.04) for j,x in enumerate(ch)]
    m=MEL[c%32]
    if m:
        for z in(0,1):I('electric_guitar_clean',m-12,S*.55,t+z*S/2,.34,-.2,rel=.05)
        if c>=32:I('xylophone',m,.1,t,.16,-.4)
    t+=S;c+=1
for x in(43,55,59,62,67,71):I('electric_bass_pick' if x<50 else 'electric_guitar_clean',x,.7,t,.45 if x<50 else .2,rel=.25)
kick(t,.6);snare(t,.35)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
def rattle(a,b,g,p):
    t=a
    while t<b:fx(thump(190+40*np.sin(t*60),.05,50),t,g,p);t+=.075
def klirr(t,g):
    for k in range(4):u=T(.12);fx(np.sin(2*np.pi*(900+330*k)*u)*np.exp(-u*35)*np.minimum(1,u/.003),t+k*.05,g*.4,-.3)
rattle(.05,.7,.2,-.4);fx(thump(62,.5,9),ST1,1.0);fx(nz(.25,250,3500,16),ST1,.5);klirr(ST1+.05,.5)
rattle(IN2-.6,IN2,.2,-.4);fx(swish(.45,250,1800,.5),2.78,.35,.2);fx(thump(52,.7,7),SIT,1.2);fx(nz(.35,220,3000,11),SIT,.6);klirr(SIT+.05,.6);fx(thump(190,.1,30),SIT+.5,.4,-.4)
rattle(IN3-.6,IN3,.2,-.4);fx(swish(.4,350,3000,.45),TAIL,.6);fx(thump(120,.25,14),HIT,1.0);fx(nz(.2,400,4500,18),HIT,.5);fx(slide(66,96,.55,.02),HIT+.04,.16,-.3)
fx(thump(150,.2,20),TAIL+.8,.45,.2);fx(slide(100,72,.35,0),BONK-.36,.12,-.3);fx(thump(420,.16,26),BONK,.9,-.3);fx(thump(210,.12,28),BONK+.45,.4,-.4)
for k in range(3):fx(slide(52,55,.16,.05),QU+.25+k*.57*.5,.16,.2)
fx(thump(230,.08,32),LOOK-.05,.35,.2)
fx(slide(56,80,.22,0),POP-.02,.4,-.1);fx(thump(170,.16,24),POP+.28,.5);fx(swish(.3,500,3000,.4),BOXT,.25,.1);fx(thump(180,.12,28),BOXT+.32,.6)
fx(swish(1.1,250,2200,.6),LANE,.22,.3);fx(thump(140,.15,22),FOOT+.12,.5,.2);fx(thump(85,.35,12),RIDE-.02,.8)
rattle(RIDE+.05,STOP,.14,0)
for k in range(3):fx(swish(.35,500,3000,.4),RIDE+.55+k*.42,.2,.3);fx(thump(200-15*k,.12,28),RIDE+.97+k*.42,.6,.3)
fx(swish(.3,900,4500,.5),RIDE+1.1,.2);fx(thump(110,.2,18),STOP,.5);fx(thump(170,.2,18),12.35,.45,.1);fx(nz(.08,900,4000,40),12.35,.3,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
