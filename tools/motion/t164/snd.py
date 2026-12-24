"""Ton für t164 (eigene Musik, FluidR3_GM, CC BY 3.0): ein Fugenthema in Moll wird weitergesagt: erst Pizzicato und Celesta, dann Fagott, dann Trompeten mit Pauken, zuletzt Kirchenorgel mit Chor; nach der Frage Gitarre und Blockflöte allein, mit der grünen Wahrheit Calypso mit Steeldrum. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(164);SF=os.environ.get('SF','../sf')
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
IN1,OUT1,L1,IN2,OUT2,L2,IN3,OUT3,SLAM,LOAF,ASK,OPEN,H1,H2,H3,BRK,DROP,GRN,JMP,LND,END=.95,1.6,1.95,2.5,3.15,3.55,4.2,5.0,5.45,6.0,6.75,7.15,7.65,8.0,8.35,8.75,9.1,9.25,9.75,10.3,10.9
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)




TH=[(0,67,1),(1,69,1),(2,70,1),(3,74,1),(4,73,2),(6,74,2),(8,70,1),(9,69,1),(10,67,2)]
def theme(t0,S,ins,k,g,p=0,upto=12,rel=.07):
    for a,m,d in TH:
        if a<upto:
            for i,q,gg in ins:I(i,m+k+q,S*d*.9,t0+a*S,g*gg,p,rel=rel)
# 1: Pizzicato und Celesta, ganz klein
theme(.03,.085,[('pizzicato_strings',12,1),('celesta',24,.45)],0,.55,.1,11)
for t in(.03,.37,.7):I('pizzicato_strings',43 if t!=.37 else 50,.12,t,.6,-.2)
# Kopf schwillt: Wirbel steigt
def swell(a,b,k,g,ins='marimba'):
    n=int((b-a)/.055)
    for j in range(n):I(ins,k+int(j*12/n)+(j%2)*3,.05,a+.055*j,g*(.4+.6*j/n),(-.3,.3)[j%2],rel=.05)
swell(IN1+.02,OUT1-.05,62,.5)
# 2: Fagott
theme(OUT1,.08,[('bassoon',-12,1),('pizzicato_strings',0,.7)],2,.6,.1,11)
for j in range(4):I('contrabass',(45,52,45,40)[j],.16,OUT1+.22*j,.7,-.1)
swell(IN2+.02,OUT2-.05,55,.55);
for j in range(7):I('timpani',45,.07,IN2+.08*j+.05,.2+.05*j,0,rel=.1)
# 3: Trompeten, Pauken
theme(OUT2,.09,[('trumpet',0,1),('bassoon',-12,.8),('trumpet',-5,.5)],3,.5,.1,12)
for j in range(6):I('timpani',(46,53)[j%2],.16,OUT2+.18*j,.8,0,rel=.2);I('contrabass',(34,41)[j%2]+12,.15,OUT2+.18*j,.6,-.1);snap(OUT2+.09+.18*j,.12)
swell(IN3+.02,OUT3-.03,50,.55);swell(IN3+.05,OUT3-.03,38,.5,'bassoon')
for j in range(11):I('timpani',43,.06,IN3+.07*j,.15+.055*j,0,rel=.1)
# 4: Orgel und Chor
for j,m in enumerate((74,73,70,69,67,66)):I('church_organ',m,.07,OUT3+.03+.065*j,.5,0,rel=.05);I('church_organ',m-12,.07,OUT3+.03+.065*j,.4,0,rel=.05)
for x,g in((31,.7),(43,.7),(55,.5),(62,.45),(67,.45),(70,.45),(74,.4)):I('church_organ',x+(12 if x<36 else 0),.62,SLAM,g*.75,0,rel=.35)
for x in(55,62,67,70):I('choir_aahs',x,.7,SLAM,.45,(x-62)/20,rel=.4)
I('timpani',43,.8,SLAM,1.0,0,rel=.4)
# Stille: Herzklopfen und ein Pizzicato
for t in(6.12,6.24,6.5,6.62):I('timpani',43,.08,t,.28,0,rel=.12)
for t,m in((6.05,79),(6.3,78),(6.55,79)):I('pizzicato_strings',m,.1,t,.42,.1)
# Frage
for t,m,d in((ASK+.02,67,.16),(ASK+.18,69,.16),(ASK+.34,71,.16),(ASK+.5,74,.42)):I('recorder',m+12,d,t,.42,.1,rel=.12,att=.025)
for t,c in((ASK+.02,(43,55,59,62)),(ASK+.5,(50,57,62,66))):
    for j,x in enumerate(c):I('acoustic_guitar_nylon',x,.5,t+.018*j,.5,-.2,rel=.25)
# Kopfschütteln: drei Schläge steigen
for t,c in((H1,(50,62,66)),(H2,(52,64,67)),(H3,(54,66,69))):
    for x in c:I('steel_drums',x+12,.16,t,.5,.1,rel=.12);I('acoustic_guitar_nylon',x,.14,t,.6,-.2)
    I('acoustic_bass',c[0]-12,.2,t,.8);conga_=0
    hat(t+.17,.12);
for j in range(8):I('steel_drums',69+j,.05,BRK-.0+.04*j,.32,-.3+.08*j,rel=.05)
for x in(62,66,69,72):I('acoustic_guitar_nylon',x,.3,BRK,.5,-.2,rel=.2)
# Calypso in G
S=60/126/4;t0=GRN;n=0
CH=[(43,(59,62,67)),(48,(60,64,67)),(50,(57,62,66)),(43,(59,62,67))]
LE=[(0,79,2),(2,83,1),(3,86,3),(6,83,2),(8,84,2),(10,88,1),(11,84,3),(14,81,2),(16,78,2),(18,81,1),(19,84,3),(22,81,2),(24,83,2),(26,86,1),(27,83,2),(29,79,3),(32,79,1),(33,81,1),(34,83,1),(35,86,3),(38,91,2),(40,88,2),(42,84,1),(43,88,3),(46,86,2),(48,84,1),(49,81,2),(51,78,3),(54,81,2),(56,79,3),(59,83,2),(61,79,3)]
def conga(t,h,g):u=T(.14);put('m',np.sin(2*np.pi*(h*u+2*(1-np.exp(-u*40))))*np.exp(-u*26)*np.minimum(1,u/.004),t,g,-.2)
while t0+n*S<14.25:
    t=t0+n*S;r,c=CH[(n//16)%4] if False else CH[(n//8)%4];q=n%16
    if q%8 in(0,3,6):I('acoustic_bass',r+(0 if q%8==0 else 7 if q%8==3 else 12),S*2.4,t,.85,0,rel=.07)
    if q%8 in(2,5,7,4):
        for j,x in enumerate(c):I('acoustic_guitar_nylon',x+(0),S*1.1,t+.006*j,.32,-.35,rel=.05)
    put('m',nz(.05,3000,7500,55 if q%2 else 35),t,.07 if q%2 else .13,.4)
    if q in(3,6,10,12):put('m',thump(1050,.05,55),t,.14,.35)
    if q in(4,12):conga(t,200,.35)
    if q in(6,7,14):conga(t,275,.28)
    for a,m,d in LE:
        if a==n%64:
            I('steel_drums',m,S*d,t,.46,.15,rel=.12)
            if t>LND-.03:I('steel_drums',m-(4 if m%12 in(11,6) else 3),S*d,t,.24,.3,rel=.12)
    if t>END-.1 and q in(0,3,6):
        for x in c:I('trumpet',x+12,S*1.2,t,.13,-.3,rel=.06)
    n+=1
for x in(55,59,62,67):I('acoustic_guitar_nylon',x,.6,14.3,.45,-.2,rel=.4);I('steel_drums',x+12,.5,14.3,.28,.15,rel=.4)
I('acoustic_bass',43,.6,14.3,.8,rel=.3)
# Effekte
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def wupp(t,m,g,p=0,d=.12):fx(slide(m,m+9,d,.01),t,g,p)
def psst(t0,t1,p):
    t=t0
    while t<t1:fx(swish(.09,2500,7000,.4),t,.28,p);t+=.115
psst(.45,1.0,-.4);psst(2.1,2.55,0);psst(13.0,13.9,-.3)
for t in(.03,.34,.62):wupp(t,79,.14,-.4,.07)
for a,b,k,p in((IN1,OUT1,50,0),(IN2,OUT2,45,.4),(IN3,OUT3,38,-.5)):
    fx(thump(420,.07,35),a,.5,p);fx(slide(k,k+16,b-a,.05),a,.16,p);fx(thump(500,.09,30),b,.9,p);fx(swish(.3,400,3000,.6),b,.35,p)
bump_(L1,.45,120);bump_(L2,.75,95)
fx(swish(.45,300,2600,.4),3.75,.3,-.1);fx(swish(.4,250,2500,.85),SLAM-.4,.5);bump_(SLAM,1.4,58);fx(nz(.5,200,1500,8),SLAM,.6)
for j in range(5):fx(thump(300+40*j,.06,40),SLAM+.36+.05*j,.25,.8-.35*j)
fx(slide(70,58,.25,.0),5.74,.12,-.5);fx(thump(230,.12,24),LOAF,.8,-.5)
fx(thump(520,.05,50),ASK+.05,.3,-.2)
fx(nz(.08,700,3500,40),OPEN,.7,.5);fx(thump(330,.08,35),OPEN+.02,.7,.5)
for t in(H1,H2,H3):fx(thump(640,.07,38),t,.9,.1);fx(swish(.35,500,3500,.3),t+.02,.4,.1)
for j in range(6):fx(thump(900,.03,80),H2+.42+.05*j,.2,-.2)
wupp(H1+.5,66,.25,.5)
fx(nz(.16,600,4500,22),BRK,1.0);fx(thump(420,.12,24),BRK,.9);bump_(DROP,.4,170)
for j in range(5):fx(slide(91+j*2,91+j*2,.12,0),GRN+.04*j,.08,.1)
fx(slide(62,86,.4,.02),JMP,.2);fx(thump(300,.1,28),LND,.7);wupp(LND+.05,82,.2,0,.08)
fx(thump(420,.07,40),12.4,.45);wupp(13.4,74,.2,0,.1);wupp(14.0,79,.2,0,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
