"""Ton für t174 (eigene Musik, FluidR3_GM, CC BY 3.0): Rock and Roll mit Klavier, Bass, Gitarre und Saxofon fährt die Achterbahn mit, jeder Stempel stoppt die Band und hebt die Tonart; im weiten Bild nur ein einsames Pfeifen; ab Grün die ganze Band. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(167);SF=os.environ.get('SF','../sf')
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

GO,JMP,ARR,LOOK,ASK,YES,GREEN,SL0,SL1,ON,COL,END,HAT=.85,5.12,5.55,6.35,8.2,8.85,9.2,9.55,10.0,10.05,10.35,11.2,13.0;ST=[1.75,2.95,4.15]
q=60/178
def drums(t,n,g=1):
    if n%2==0:kick(t,.5*g)
    else:snap(t,.42*g)
    hat(t,.13*g);hat(t+q*.62,.09*g)
BO=[0,4,7,9,10,9,7,4]
def bar(t,n,root,g=1,gt=1):
    I('acoustic_bass',root+BO[n%8],q*.85,t,1.0*g,-.05,rel=.05)
    for a in(0,.62):
        for m in((root+12,root+19) if n%2==0 else (root+12,root+21)):I('honkytonk_piano',m,q*.35,t+a*q,.3*g,-.4,rel=.04)
    if gt and n%2==1:
        for m in(root+24,root+28,root+34):I('electric_guitar_clean',m,.09,t,.26*g,.45,rel=.05)
# Vorspiel: er zeigt das Loch
for i,(t,m) in enumerate(((.03,55),(.2,58),(.37,59),(.54,62),(.68,65))):I('electric_guitar_clean',m,.12,t,.5,.2,rel=.06);I('acoustic_bass',m-12,.12,t,.7,0,rel=.05)
SX=[(0,67,.6),(.62,70,.35),(1,72,.6),(1.62,70,.35),(2,67,.9),(3,65,.5),(3.62,67,.35)]
n=0
for k,(a,b) in enumerate(((GO,ST[0]-.1),(ST[0]+.3,ST[1]-.1),(ST[1]+.3,ST[2]-.1),(ST[2]+.36,JMP+.1))):
    r=43+2*k;t=a;j=0
    while t<b:
        drums(t,j,.9);bar(t,j,r)
        for x,m,d in SX:
            if int(x)==j%4 and t+(x%1)*q<b:I('tenor_sax',m+2*k,q*d,t+(x%1)*q,.46,.2,rel=.05,att=.012)
        t+=q;j+=1
for k,(t,w) in enumerate(zip(ST,(.75,.9,1.1))):
    for m in(45+2*k,52+2*k,57+2*k,61+2*k):I('trombone' if m<56 else 'trumpet',m,.13,t,.38*w,(m-52)/30,rel=.07)
    I('honkytonk_piano',33+2*k+12,.2,t,.5*w,0,rel=.1);I('timpani',41-k,.4,t,.7*w,0,rel=.3)
    for i in range(3):I('glockenspiel',88-5*i+k,.05,t+.12+.06*i,.22,.3-.2*i,rel=.12)
for i in range(9):I('honkytonk_piano',86-3*i,.05,JMP-.02+.048*i,.36,.4-.09*i,rel=.05)
I('baritone_sax',38,.22,ARR,.75,0,rel=.12);I('timpani',38,.4,ARR,.7,0,rel=.3)
# weites Bild: einsames Pfeifen, Wind
for t,m,d in((5.95,79,.2),(6.17,84,.62),(6.95,82,.18),(7.15,79,.7)):I('whistle',m,d,t,.42,.1,rel=.2,att=.04)
put('m',swish(2.2,350,1300,.45)*.5,5.9,.16,-.2)
for t in(6.4,7.0,7.6):I('acoustic_bass',43,.3,t,.4,0,rel=.25)
# Frage und Antwort
for i,(m,d) in enumerate(((67,.13),(67,.13),(70,.13),(74,.4))):I('tenor_sax',m,d,ASK+.02+.15*i,.5,-.35,rel=.08,att=.015)
for m in(59,62,67):I('electric_guitar_clean',m,.16,YES,.42,.4,rel=.08)
for m in(59,65,67):I('electric_guitar_clean',m,.16,YES+.17,.42,.4,rel=.08)
# Grün: ganze Band in G
RT=[43]*4+[48]*2+[43]*2+[50,48,43,43]+[43]*4
t=GREEN;j=0;TE=14.15;q=(TE-GREEN)/15
ME=[(0,79,.6),(.62,77,.3),(1,79,.6),(1.62,82,.3),(2,83,1),(3,79,.5),(3.62,77,.3),(4,76,.6),(4.62,79,.3),(5,82,.9),(6,83,.6),(6.62,79,.3),(7,74,.8),(8,78,.6),(8.62,81,.3),(9,76,.6),(9.62,79,.3),(10,83,.9),(11,79,.6),(11.62,82,.3),(12,83,.6),(12.62,86,.3),(13,88,.6),(13.62,86,.3),(14,83,.6),(14.62,81,.3)]
while j<15:
    drums(t,j,1.1);bar(t,j,RT[j],1);
    for m in((59,65) if RT[j]==43 else (58,64) if RT[j]==48 else (60,66)):I('trombone',m-(0),.1,t+q*.62,.24,-.2,rel=.05)
    t+=q;j+=1
for a,m,d in ME:I('tenor_sax',m-12,q*d,GREEN+a*q,.5,.15,rel=.05,att=.012);I('trumpet',m,q*d*.8,GREEN+a*q,.2,.35,rel=.05,att=.012)
for m in(43,55,59,62,65,69):I('honkytonk_piano',m,.4,TE,.32,(m-58)/30,rel=.3);
for m in(59,62,67,71):I('tenor_sax' if m<66 else 'trumpet',m,.32,TE,.26,(m-64)/14,rel=.2)
I('acoustic_bass',43,.5,TE,.9,0,rel=.3);kick(TE,.5)
# Effekte
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p,h=520):fx(thump(h,.07,36),t,g,p)
def bub(a,b,k,g):
    for j in range(k):u=rng.uniform();fx(slide(66+22*rng.uniform(),78+14*rng.uniform(),.05,0),a+(b-a)*u,g*rng.uniform(.4,1),rng.uniform(-.6,.6))
def water(a,b,g,p=0):
    n=int(SR*(b-a));u=np.linspace(0,1,n);fx(flt(rng.normal(0,1,n),[700,5200],'band')*np.minimum(1,np.minimum(u,1-u)*(b-a)/.07)*.5,a,g,p);bub(a,b,int((b-a)*26),g*.35)

tock(.42,.5,-.2,360);tock(.8,.6,-.3,300)
def ride(a,b,g):
    u=np.linspace(0,1,int(SR*(b-a)));w=np.minimum(1,np.minimum(u,1-u)*(b-a)/.1);fx(flt(rng.normal(0,1,len(u)),[250,2200],'band')*w*(.6+.4*np.sin(2*np.pi*17*u*(b-a))),a,g)
ride(GO,ST[0]-.18,.42);ride(ST[0]+.3,ST[1]-.18,.46);ride(ST[1]+.3,ST[2]-.18,.5);ride(ST[2]+.36,JMP,.6)
fx(slide(62,86,.5,.01),2.15,.2,.2);fx(slide(88,60,.45,.02),JMP-.45,.3)
for t,h,g in zip(ST,(90,74,56),(.8,1.0,1.3)):bump_(t,g,h);tock(t,.8*g,0,420);fx(swish(.18,500,3500,.9),t-.18,.4*g)
bump_(ARR,.9,80);fx(slide(70,55,.14,.02),ARR+.03,.4)
tock(7.12,.3,-.3,900);tock(7.34,.3,.3,900)
for i in range(11):fx(slide(66+2*i,72+2*i,.045,0),GREEN+.022*i,.22,.4-.08*i)
fx(slide(60,75,.16,0),GREEN+.1,.35,.3);fx(swish(.4,500,3500,.6),SL0,.5,0);tock(ON,1.0,-.4,520);tock(ON+.02,.7,-.4,260)
for i in range(46):
    t=COL+.35*rng.uniform()+rng.uniform(.4,1.15);tock(t,rng.uniform(.15,.42),rng.uniform(-.8,.8),rng.uniform(320,1100))
for t,g,p in((COL+.98,.9,-.6),(COL+1.75,.9,.6),(COL+2.0,1.1,0)):bump_(t,g*.8,66)
fx(slide(88,70,.38,.01),HAT-.4,.2);tock(HAT,.9,0,640);tock(HAT+.09,.4,0,560);tock(12.35,.5,0,420)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
