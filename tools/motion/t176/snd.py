"""Ton für t176 (eigene Musik, FluidR3_GM, CC BY 3.0): Calypso mit Steel Drums, der bei jedem Drehen des Rads stockt; Regen macht ihn langsam und Moll, der Wind wirbelt die Marimba hinunter, im Schnee zittert nur eine Spieldose; auf die Frage eine Nylongitarre; mit der Sonne die ganze Calypso-Band mit Trompete und Posaune. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(176);SF=os.environ.get('SF','../sf')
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
import math
P1,L1,SW,P2,L2,P3,L3,ASK,TURN,SUN,END,DUK=.35,1.6,3.1,3.72,4.5,5.2,6.0,7.1,8.45,9.25,10.7,12.0
def shaker(t,g):put('m',nz(.05,3500,8000,45),t,g,.45)
def wood(t,h,g,p=.3):put('m',thump(h,.06,45),t,g,p)
def fxw(s,t,g,p=0):fx(s,t,g,p)
def calypso(s0,s1,q,ch,mel,g=1,lead='steel_drums',full=False,tr=0):
    t=s0;k=0
    while t<s1-.06:
        ba,c=ch[(k//2)%len(ch)]
        for a,o in((0,0),(.75,7)) if k%2==0 else ((.5,0),):
            if t+a*q<s1-.05:I('acoustic_bass',ba+tr+(o if ba<45 else -5*(o>0)),q*.45,t+a*q,.95*g,-.1,rel=.06)
        for a in(.5,):
            if t+a*q<s1-.05:
                for m in c:I('acoustic_guitar_nylon',m+tr,q*.3,t+a*q,.42*g,-.4,rel=.05)
        for a in(0,.25,.5,.75):
            if t+a*q<s1-.03:shaker(t+a*q,(.09,.05,.15,.05)[int(a*4)]*g)
        if full:
            kick(t,.5);
            if k%2:snap(t,.35)
            for a,h in((0,760),(.75,760),(.5,560)) if k%2==0 else ((.25,560),(.5,760)):
                if t+a*q<s1-.03:wood(t+a*q,h,.35)
        t+=q;k+=1
    for a,m,d in mel:
        if s0+a*q<s1-.04:I(lead,m+tr,min(q*d,s1-s0-a*q),s0+a*q,.62*g,.2,rel=.12)
CH=[(48,(64,67,72)),(41,(65,69,72)),(43,(62,65,71)),(48,(64,67,72))]
MEL=[(0,79,.4),(.5,76,.4),(1,79,.4),(1.5,81,.4),(2,84,.8),(2.75,81,.25),(3,79,.5),(3.5,77,.4),(4,74,.4),(4.5,77,.4),(5,79,.5),(5.5,83,.4),(6,84,.9),(7,79,.5),(7.5,76,.4)]
# WG: fröhlich bis zum Rad, das Ticken übernimmt
calypso(0,L1-.32,.32,CH,MEL)
I('steel_drums',68,.4,L1,.6,.2,rel=.3);I('acoustic_guitar_nylon',56,.4,L1,.5,-.3,rel=.3)
# Regen: dieselbe Melodie langsam in Moll
for i,(m,d) in enumerate(((72,.2),(68,.2),(65,.2),(63,.34))):I('steel_drums',m,d,L1+.33+.27*i,.5,.2,rel=.2)
for i,m in enumerate((41,36)):I('acoustic_bass',m,.4,L1+.33+.54*i,.8,-.1)
# Umbau
for i in range(8):I('marimba',60+[0,4,7,12,16,19,24,28][i],.08,SW+.03+.055*i,.35+.03*i,-.4+.1*i,rel=.08)
I('timpani',48,.3,SW+.5,.45,0,rel=.3)
calypso(SW+.5,L2-.06,.26,CH,[(0,79,.4),(.5,76,.4),(1,79,.4),(1.5,81,.4),(2,84,.8),(2.75,81,.25)],.95,tr=2)
# Wind: Marimba wirbelt hinunter
for i in range(18):I('marimba',84-2*i+(i%2)*3,.06,L2+.02+.037*i,.5,-.5+.055*i,rel=.06)
I('trombone',45,.5,L2,.45,.3,rel=.15)
# drittes Drehen: Trommelwirbel, höher und höher
u=P3
while u<L3-.3:I('timpani',43+int((u-P3)*6),.05,u,.16+.35*(u-P3),0,rel=.08);I('acoustic_guitar_nylon',62+int((u-P3)*14),.05,u,.3,-.3,rel=.04);u+=.075
I('timpani',36,.6,L3,.85,0,rel=.5);I('trombone',36,.5,L3,.6,.2,rel=.2);I('trombone',42,.5,L3,.45,.2,rel=.2)
# Schnee: Spieldose zittert
for i,m in enumerate((84,83,84,83,80,79)):
    for j in(0,.045):I('music_box',m,.09,L3+.42+.105*i+j,.45,.1,rel=.12)
# Frage
for i,(m,d) in enumerate(((60,.15),(64,.15),(67,.15),(65,.15),(71,.5))):I('acoustic_guitar_nylon',m,d,ASK+.04+.17*i,.8,0,rel=.2)
for i,m in enumerate((55,62,67)):I('acoustic_guitar_nylon',m,.5,7.95+.03*i,.5,-.1,rel=.3)
# selbst drehen: Schritt für Schritt hinauf
for i in range(8):I('marimba',60+[0,2,4,5,7,9,11,12][i],.08,TURN-.1+.11*i,.4+.05*i,-.3+.08*i,rel=.08);I('acoustic_bass',43,.08,TURN-.1+.11*i,.35,0,rel=.05)
# Sonne: ganze Band in C
q=(14.6-SUN)/14
calypso(SUN,14.58,q,CH,MEL+[(8+a,m,d) for a,m,d in MEL if a<5.9],1,full=True)
for a,ms in((1.5,(72,76)),(1.75,(72,76)),(3.5,(71,77)),(5.5,(71,74)),(5.75,(71,74)),(7.5,(72,76)),(9.5,(72,76)),(9.75,(72,76)),(11.5,(72,77)),(13.5,(71,74)),(13.75,(71,74))):
    for m in ms:I('trumpet',m,.09,SUN+a*q,.36,.35,rel=.05)
    I('trombone',ms[0]-12,.1,SUN+a*q,.36,-.35,rel=.05)
for m in(60,64,67,72,76):I('steel_drums',m+12,.4,14.6,.3,(m-68)/20,rel=.4)
I('acoustic_bass',48,.4,14.6,.9,0,rel=.2);I('trumpet',76,.2,14.6,.35,.3,rel=.1);kick(14.6,.5)
# Effekte
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p,h=520):fx(thump(h,.07,36),t,g,p)
def ticks(p,l,n0,n1,e,g):
    n=n1-n0;last=-1
    for k in range(1,n+1):
        u=1-(1-(k-.5)/n)**(1/e);tt=p+u*(l-p)
        if tt-last>.032:tock(tt,g*(.5+.5*u),.1,880);last=tt
ticks(P1,L1,0,9,2.6,.75);ticks(P2,L2,9,21,2.6,.75);ticks(P3,L3-.18,21,39,2.2,.8)
for p in(P1,P2,P3):fx(swish(.22,500,3600,.5),p-.1,.45,.3)
fx(slide(68,63,.2,.02),L1+.02,.35,-.3)
n=int(SR*1.35);u_=np.linspace(0,1,n);fx(flt(rng.normal(0,1,n),[1400,6000],'band')*np.minimum(1,np.minimum(u_,1-u_)*8)*.4,L1+.15,.6,-.3)
for i in range(26):fx(slide(80+10*rng.uniform(),70,.03,0),L1+.2+1.2*rng.uniform(),.14*rng.uniform(.5,1),-.5+.5*rng.uniform())
fx(swish(.4,300,2600,.6),SW-.02,.6,.4);fx(swish(.35,300,2600,.8),SW+.18,.6,-.5);bump_(SW+.5,.6,90)
n=int(SR*.95);u_=np.linspace(0,1,n);w=flt(rng.normal(0,1,n),[350,1600],'band')*np.sin(np.pi*u_)**.6*(1+.4*np.sin(u_*31));fx(w,L2-.04,1.1,0);fx(slide(62,74,.5,.03),L2+.12,.25,-.6)
fx(slide(86,60,.27,0),L3-.29,.4,-.3);bump_(L3,1.15,56);fx(nz(.5,500,4000,9),L3,.6,-.2)
for i in range(4):tock(TURN+.03+.17*i,.6,.1,880)
tock(SUN,1.0,.1,1050)
for i in range(7):fx(slide(72+3*i,77+3*i,.05,0),SUN+.02+.045*i,.26,-.3+.09*i)
fx(slide(52,74,.45,.02),SUN+.25,.4,-.4);fx(swish(.6,500,3500,.4),SUN+.1,.5,0)
fx(slide(64,79,.12,0),9.98,.25,-.3);boing(DUK,60,.6,'e');fx(slide(79,74,.07,0),DUK+.22,.4,.5);fx(slide(79,74,.07,0),DUK+.34,.4,.5);tock(12.5,.5,0,420)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
