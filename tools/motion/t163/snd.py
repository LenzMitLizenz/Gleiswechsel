"""Ton für t163 (eigene Musik, FluidR3_GM, CC BY 3.0): Krimi-Jazz auf Zehenspitzen mit gestopfter Trompete, Kontrabass und Fingerschnippen, das Xylophon ist der Krug, der immer wieder auftaucht; in der Stille ein einzelnes Vibraphon; nach dem Satz Cha-Cha-Cha mit Klavier-Montuno, Querflöte, Congas und Trompeten. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(163);SF=os.environ.get('SF','../sf')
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
RUG,OUT,GRAB,SLAM,POP,BONK,ENT,WAVE,ASK,TURN,GRN,JMP,LND,CLAP,END=1.3,2.55,3.35,4.1,4.65,5.15,5.45,6.45,7.1,7.95,8.7,9.35,9.95,10.6,11.15
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)



def snare(t,g,d=38):put('m',nz(.1,900,5200,d),t,g,.1)


# Krimi-Jazz auf Zehenspitzen
BL=[38,None,41,None,44,43,41,None,36,None,39,None,42,41,39,None]
def krimi(t0,t1,k,S,g=1,m0=0):
    n=0
    while t0+n*S<t1-.02:
        t=t0+n*S+(S*.2 if n%2 else 0);b=BL[(n+m0)%16]
        if b:I('acoustic_bass',b+k,S*1.2,t,.85*g,0,rel=.06);I('electric_guitar_jazz',b+k+24,S*.8,t,.3*g,.3,rel=.05)
        if n%4==2:snap(t,.3*g);
        hat(t,.07*g if n%2 else .11*g)
        if n%8==6:
            for x in(65,68,72,74):I('vibraphone',x+k,.12,t,.15*g,-.35,rel=.12)
        n+=1
krimi(.02,GRAB,0,.17);krimi(GRAB,SLAM-.05,3,.115,1.05,2);krimi(4.3,BONK-.05,1,.14,.8,4)
for t,m,d in((.1,74,.16),(.3,77,.16),(.5,80,.3),(.86,79,.1)):I('muted_trumpet',m,d,t,.5,.2,rel=.06,att=.012)
for j in range(6):I('muted_trumpet',70+j,.06,1.0+.055*j,.4,.2,rel=.04)
# sie pfeift unschuldig, der Krug (Xylophon) kommt wieder
for t,m,d in((1.72,86,.16),(1.92,89,.16),(2.1,92,.3),(2.45,91,.12)):I('whistle',m,d,t,.4,-.25,rel=.07,att=.02)
for j,m in enumerate((74,72,74,77)):I('xylophone',m,.12,OUT-.35+.1*j,.55,.2,rel=.08)
for t in(2.95,3.1,3.25):I('xylophone',89,.08,t,.45,.2,rel=.06)
I('muted_trumpet',80,.28,2.97,.5,.2,rel=.07,att=.012)
for x in(50,56,59,65):I('acoustic_grand_piano',x,.35,SLAM,.5,-.2,rel=.2)
for j,m in enumerate((74,77,80,83,86)):I('xylophone',m,.08,POP+.055*j,.55,-.2+.1*j,rel=.06)
for x in(65,71,77):I('xylophone',x,.2,BONK,.6,0,rel=.12);I('muted_trumpet',x+3,.3,BONK+.02,.32,.2,rel=.1)
# Schritte des Kollegen, dann Stille
for j in range(4):I('acoustic_bass',(43,43,42,41)[j],.14,ENT+.05+.17*j,.75,.2,rel=.06)
I('acoustic_bass',36,.5,6.1,.6,.1,rel=.3)
for t,m,g in((6.12,65,.4),(6.3,71,.34),(6.8,77,.34)):I('vibraphone',m,.7,t,g,0,rel=.45)
for t in(WAVE+.05,WAVE+.2,WAVE+.35):I('xylophone',89,.08,t,.42,0,rel=.06)
# der Satz: Flöte allein, Klavier legt Akkorde
for t,m,d in((ASK+.05,69,.2),(7.35,72,.2),(7.6,76,.3)):I('flute',m,d,t,.45,.1,rel=.1,att=.03)
for t,c in((ASK+.05,(53,57,60)),(7.6,(55,59,62))):
    for x in c:I('acoustic_grand_piano',x,.45,t,.3,-.2,rel=.25)
# Cha-Cha-Cha: leise ab dem Drehregal, voll ab der grünen Glasur
S=60/132/2;n=0;t0=TURN
CH=[(48,(64,67,72)),(48,(64,67,72)),(53,(65,69,72)),(55,(65,67,71))]
MT=[0,2,1,2,0,2,1,1]
def conga(t,h,g):u=T(.14);put('m',np.sin(2*np.pi*(h*u+2*(1-np.exp(-u*40))))*np.exp(-u*26)*np.minimum(1,u/.004),t,g,-.2)
LE=[(0,79,1),(1,81,1),(2,84,2),(4,83,1),(5,84,1),(6,79,2),(8,81,1),(9,84,1),(10,86,3),(14,84,1),(15,83,1),(16,84,1),(17,81,1),(18,77,2),(20,79,1),(21,81,1),(22,84,2),(24,83,1),(25,81,1),(26,79,2),(28,83,1),(29,86,1),(30,83,2)]
while t0+n*S<14.3:
    t=t0+n*S;r,ch=CH[(n//8)%4];q=n%8;full=t>GRN-.05;g=1 if full else .6
    if q in(0,3,6):I('acoustic_bass',r-12+(7 if q==3 else 0),S*1.6,t,.8*g,0,rel=.07)
    x=ch[MT[q]];I('acoustic_grand_piano',x,S*.7,t,.34*g,-.3,rel=.05);I('acoustic_grand_piano',x+12,S*.7,t,.24*g,-.3,rel=.05)
    put('m',nz(.1 if q%4==0 else .05,2500,7000,22 if q%4==0 else 45),t,.13*g,.4)
    if q in(6,7,0):snap(t,.14*g)
    if q in(2,6,7):conga(t,190 if q==2 else 260,.35*g)
    if q in(0,4):fx_=thump(560,.05,55);put('m',fx_,t,.12*g,.3)
    if full:
        for a,m,d in LE:
            if a==(n-4)%32:
                I('flute',m,S*d*.9,t,.42,.2,rel=.06,att=.015)
                if t>LND-.05:I('trumpet',m-12,S*d*.75,t,.22,-.15,rel=.06,att=.015)
    n+=1
t=t0+n*S
for j,d in enumerate((0,.11,.22)):
    for x in(60,64,67,72):I('acoustic_grand_piano',x,.1 if j<2 else .6,t+d,.32,-.2,rel=.1 if j<2 else .4)
    I('trumpet',72,.1 if j<2 else .5,t+d,.3,.1,rel=.1 if j<2 else .3);I('acoustic_bass',36,.1 if j<2 else .6,t+d,.7,rel=.1 if j<2 else .3)
for j,m in enumerate((72,76,79,84,88)):I('xylophone',m,.12,GRN+.03*j,.45,.1,rel=.1)
for x in(64,67,72):I('trumpet',x,.2,CLAP,.28,0,rel=.1)
# Effekte
def boing(t,g,d=.35):fx(slide(50,74,d,.05),t,g,-.4);fx(nz(.05,700,3500,50),t,g*1.2,-.4)
def bump_(t,g):fx(thump(75,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def steps(t0,t1,dt,g,p0,p1):
    n=int((t1-t0)/dt)
    for j in range(n):fx(thump(210+30*(j%2),.06,42),t0+j*dt,g,p0+(p1-p0)*j/max(1,n))
def wupp(t,m,g,p=0,d=.12):fx(slide(m,m+9,d,.01),t,g,p)
fx(thump(700,.05,60),.08,.4,.2);fx(nz(.05,2500,7000,50),.1,.3,.2)
fx(swish(.3,300,2500,.6),1.0,.35,.3);fx(swish(.22,300,2500,.8),RUG-.08,.35,.4);fx(thump(120,.16,18),1.44,.6,.5);fx(nz(.12,300,2200,28),1.44,.45,.5)
for j in range(7):wupp(1.55+.085*j,52+(j%3)*3,.22,.5-.05*j,.08)
wupp(OUT+.02,64,.4,.3,.16)
steps(OUT,2.9,.075,.3,.3,.2);wupp(2.97,70,.25)
steps(3.45,3.8,.09,.45,0,-.4);fx(nz(.2,700,2200,12),GRAB+.25,.18,-.5)
fx(swish(.17,400,3000,.8),SLAM-.17,.4,-.5);bump_(SLAM,1.1);fx(nz(.1,300,2500,28),SLAM,.8,-.5)
for j in range(6):fx(thump(230,.05,45),4.32+.055*j,.3,-.5)
boing(POP,.55);fx(swish(.4,400,3000,.7),POP+.05,.3,-.3);fx(thump(380,.14,20),BONK,1.0,-.2);fx(thump(760,.1,30),BONK,.4,-.2)
steps(ENT,ENT+.7,.17,.5,.9,.4)
for j in range(4):wupp(WAVE+.05+.13*j,82,.12,-.1,.07)
fx(swish(.25,400,2600,.6),ASK+.12,.3,-.1)
fx(thump(300,.06,40),TURN-.02,.5,.2);fx(nz(.55,300,1800,3)*np.sin(np.pi*np.linspace(0,1,int(SR*.55))),TURN,.45,.1);bump_(TURN+.58,.5)
for j in range(3):wupp(TURN+.62+.09*j,72+4*j,.2,.1*j,.09)
fx(nz(.08,900,4500,40),GRN,.6);fx(thump(260,.1,25),GRN,.6)
for j in range(5):fx(slide(91+j*2,91+j*2,.12,0),GRN+.05+.05*j,.08,.1)
fx(slide(60,84,.45,.02),JMP,.25);bump_(LND,.6);fx(thump(620,.07,40),LND,.35,.2)
for j in range(3):fx(thump(540+60*j,.06,45),LND+.08+.06*j,.25,.1*j)
fx(nz(.08,900,5200,38),CLAP,1.0);fx(nz(.05,1200,5200,55),CLAP+.012,.6)
fx(thump(420,.07,40),12.4,.45);wupp(13.0,74,.3,.5,.14);wupp(13.2,78,.2,.5,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
