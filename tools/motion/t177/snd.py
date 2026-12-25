"""Ton für t177 (eigene Musik, FluidR3_GM, CC BY 3.0): Polka mit Akkordeon, Tuba und Klarinette, weil auch das Akkordeon gequetscht wird; bei der Explosion bricht alles ab, nur ein Vibraphon schwebt; die Klarinette fragt allein; ab Grün die ganze Kapelle mit Posaune und Flöte. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=16.2;N=int(SR*(D+3));rng=np.random.default_rng(177);SF=os.environ.get('SF','../sf')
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

PUT,CL1,J1,S1,BO,L1,J2,S2,EX,FA,LD,HD,ASK,COL,GRN,HOP,IN,SH,UP,END,BTN,GAG=.85,1.4,1.9,2.35,3.0,3.45,4.2,4.95,6.0,7.05,7.45,7.75,8.05,8.25,9.45,10.0,10.45,10.95,11.15,11.6,13.0,13.9
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p=0,h=520):fx(thump(h,.07,36),t,g,p)
def polka(s0,s1,q,ch,mel,g=1,full=False,tr=0,lead='clarinet'):
    t=s0;k=0
    while t<s1-.05:
        b,c=ch[(k//2)%len(ch)];I('tuba',(b if k%2==0 else b-5 if b>40 else b+7)+tr,q*.5,t,.85*g,-.1,rel=.06);kick(t,.25*g)
        for m in c:I('accordion',m+tr,q*.28,t+q/2,.36*g,-.35,rel=.05)
        snap(t+q/2,(.3 if full else .16)*g)
        if full:
            for a in(0,.25,.5,.75):hat(t+a*q,.07)
        t+=q;k+=1
    for a,m,d in mel:
        if s0+a*q<s1-.04:
            I(lead,m+tr,min(q*d,s1-s0-a*q),s0+a*q,.55*g,.25,rel=.07)
            if full:I('flute',m+12+tr,min(q*d,s1-s0-a*q),s0+a*q,.3*g,.4,rel=.07);I('accordion',m+tr,min(q*d,s1-s0-a*q),s0+a*q,.3*g,-.2,rel=.07)
CH=[(48,(64,67,72)),(48,(64,67,72)),(43,(62,65,71)),(48,(64,67,72))]
MEL=[(0,79,.45),(.5,76,.25),(.75,77,.25),(1,79,.45),(1.5,84,.45),(2,83,.25),(2.25,84,.25),(2.5,83,.25),(2.75,81,.25),(3,79,.9),(4,77,.45),(4.5,74,.25),(4.75,76,.25),(5,77,.45),(5.5,81,.45),(6,79,.25),(6.25,77,.25),(6.5,76,.25),(6.75,74,.25),(7,72,.8)]
def wheeze(t,d,ms,g,up=0):
    n=max(2,int(d/.07))
    for i in range(n):
        for m in ms:I('accordion',m+up*i,.07,t+i*.07,g*(.6+.4*i/n),.1*(-1)**i,rel=.05)
polka(0,CL1-.05,.29,CH,MEL)
wheeze(CL1,.28,(66,67,71),.4,-1);I('tuba',42,.25,CL1,.8,-.1)
for i in range(3):I('tuba',43+2*i,.08,J1-.36+.12*i,.6,-.1)
for i in range(6):I('clarinet',67+[0,2,4,5,7,11][i],.06,J1+.065*i,.45,.2,rel=.04)
I('tuba',36,.35,S1,.95,0,rel=.2);wheeze(S1+.04,.6,(60,63,66),.34,.9)
for i in range(10):I('clarinet',72+[0,4,7,12,16,14,11,7,4,0][i],.045,BO+.044*i,.5,-.2+.04*i,rel=.04)
I('tuba',36,.25,L1,.8,-.2);I('trombone',49,.16,L1+.18,.45,.2);I('trombone',46,.25,L1+.38,.45,.2)
for i in range(9):I('clarinet',60+2*i,.06,J2+.075*i,.4+.02*i,.1,rel=.04);I('timpani',43+i,.05,J2+.075*i,.25,0,rel=.06)
I('tuba',36,.5,S2,1,0,rel=.3);I('timpani',36,.6,S2,.9,0,rel=.4);I('trombone',48,.3,S2,.5,.2);I('trombone',43,.3,S2,.5,-.2)
polka(S2+.2,S2+.62,.2,CH,[(0,79,.4),(.5,84,.4),(1,83,.4),(1.5,84,.5)],.9)
u=EX-.45;i=0
while u<EX-.05:
    I('timpani',40+i,.05,u,.25+.09*i,0,rel=.05)
    for m in(66,67,70):I('accordion',m+i,.05,u,.2+.05*i,.1,rel=.03)
    u+=.06;i+=1
I('timpani',36,.7,EX,1,0,rel=.5);I('trombone',37,.4,EX,.6,.3,rel=.2);I('trombone',43,.4,EX,.6,-.3,rel=.2)
for i,m in enumerate((76,83,79,86,81,88)):I('vibraphone',m,.5,EX+.3+.13*i,.5,-.4+.16*i,rel=.5)
for i in range(7):I('clarinet',86-3*i,.05,FA+.055*i,.4,.3-.1*i,rel=.04)
I('tuba',36,.3,LD,.85,0,rel=.2);I('accordion',65,.12,HD,.4,0);I('accordion',66,.12,HD,.4,0)
for i,(m,d) in enumerate(((67,.14),(72,.14),(76,.14),(74,.14),(81,.45))):I('clarinet',m,d,ASK+.04+.17*i,.75,0,rel=.15)
for i,m in enumerate((53,60,65,69)):I('accordion',m,.45,9.0+.02*i,.28,-.1,rel=.15)
q=(15.45-GRN)/24
M2=[(8+a,m,d) for a,m,d in MEL]
M3=[(16,84,.45),(16.5,83,.25),(16.75,84,.25),(17,86,.45),(17.5,83,.45),(18,84,.9),(19,79,.45),(19.5,76,.45),(20,77,.25),(20.25,79,.25),(20.5,81,.45),(21,83,.45),(21.5,86,.45),(22,84,.45),(22.5,79,.45),(23,84,.8)]
polka(GRN,15.42,q,CH,MEL+M2+M3,1,full=True)
for a,m in((1.5,67),(3,72),(3.5,67),(5.5,65),(7.5,67),(9.5,67),(11,72),(11.5,67),(13.5,65),(15.5,67),(17.5,65),(19.5,67),(21.5,65),(23,72)):
    for d in(0,-5):I('trombone',m+d-12,.13,GRN+a*q,.4,.3+.05*d,rel=.06)
for m in(60,64,67,72):I('accordion',m,.25,15.45,.4,(m-66)/20,rel=.15)
I('tuba',36,.3,15.45,.9,0,rel=.15);I('glockenspiel',96,.3,15.45,.4,.2,rel=.3);kick(15.45,.5)
# Effekte
bump_(PUT,.35,130);bump_(CL1,.7,95);boing(CL1+.02,62,.35,'e')
fx(swish(.3,400,3000,.6),J1,.5,-.2);bump_(S1,.9,66);fx(slide(72,64,.25,.05),S1+.05,.3)
for i in range(4):fx(slide(58+3*i,61+3*i,.1,.04),S1+.27+.1*i,.22)
boing(BO,55,.8,'e');bump_(L1,.7,80)
for i in range(5):fx(slide(86+2*(i%2),88,.05,0),L1+.12+.1*i,.15,-.4)
fx(swish(.5,300,3200,.7),J2,.6,-.1);bump_(S2,1.2,52);fx(nz(.4,400,3500,9),S2,.6);tock(S2+.03,.6,.2,900);tock(S2+.09,.6,-.2,850)
fx(slide(50,74,.45,.06),EX-.45,.45)
bump_(EX,1.3,48);fx(nz(.8,300,4500,6),EX,.9);fx(swish(.6,400,4000,.2),EX,.7)
for i in range(6):fx(slide(80-3*i,82-3*i,.06,0),EX+.1+.07*i,.15,-.5+.2*i)
fx(swish(.4,400,3000,.9),FA,.5);bump_(LD,1.0,62)
for i in range(4):tock(LD+.02+.045*i,.5,-.3+.2*i,500+60*i)
bump_(HD,.4,150);boing(HD+.02,70,.4,'e')
fx(swish(.45,500,2800,.7),GRN-.25,.6,.5);bump_(GRN+.2,.45,110)
fx(slide(67,82,.25,.01),HOP,.35);fx(slide(82,74,.18,.01),HOP+.26,.3);bump_(IN,.5,120);boing(IN+.02,67,.35,'e')
fx(swish(.35,300,2400,.9),SH-.35,.4);bump_(SH,.45,100);tock(SH+.06,.8,-.2,950);tock(SH+.22,.8,.2,1050)
fx(swish(.4,400,2600,.6),UP,.4);bump_(UP+.4,.4,90)
tock(BTN,.5,0,420);fx(slide(84,72,.35,0),GAG,.25,.3);tock(GAG+.4,.7,.3,1000)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
