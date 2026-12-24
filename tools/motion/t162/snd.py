"""Ton für t162 (eigene Musik, FluidR3_GM, CC BY 3.0): Dixieland auf Banjo und Klarinette spaziert nach Hause, mit jedem Stück ein Halbton höher und hektischer; das Klavier landet mit einem echten Cluster, danach klemmt nur noch eine Taste; nach dem Satz Swing mit Laufbass, Vibraphon, Tenorsax und Trompete. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(162);SF=os.environ.get('SF','../sf')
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
P1,L1,BT,BL1,P2,L2,P3,L3,RUN,PLK,ASK,THR,GRN,SHUT,PEEK,BACK,HUG,ROOF,END=.72,1.1,2.35,2.7,3.45,3.85,5.35,5.8,6.05,6.95,7.65,8.4,8.45,9.2,9.0,9.6,10.15,10.7,11.15
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)



def snare(t,g,d=38):put('m',nz(.1,900,5200,d),t,g,.1)


# Dixieland: Banjo auf den Nachschlag, Tuba, Klarinette vorne, Klavier füllt
MO=[74,71,67,71,74,None,76,74,72,69,66,69,72,None,74,72,71,67,71,74,79,None,78,76,74,72,69,66,67,None,67,None]
def dixi(t0,t1,k,S,g=1,m0=0,v=0):
    n=0
    while t0+n*S<t1-.02:
        t=t0+n*S+(S*.16 if n%2 else 0);q=n%4;r,ch=((43,(62,67,71)),(38,(62,66,72)),(43,(62,67,71)),(38,(60,66,69)))[((n+m0)//8)%4]
        if q==0:I('tuba',(r if (n//4)%2==0 else r+7 if r<40 else r-5)+k,S*1.7,t,.6*g,rel=.06)
        if q==2:
            for x in ch:I('banjo',x+k,S*1.1,t,.24*g,-.35,rel=.05)
            snare(t,.13*g)
        if q%2==1:
            I('banjo',ch[n%3]+k,S*.8,t,.15*g,-.35,rel=.05)
        x=MO[(n+m0)%32]
        if x:
            I('clarinet',x+k,S*.9,t,.42*g,.25,rel=.05,att=.012)
            if v:I('honkytonk_piano',x+k+(12 if v>1 else 0),S*.7,t,.28,-.1,rel=.05)
        n+=1
dixi(.02,P1,0,.135,.95)
dixi(1.62,P2,0,.135,.95,4)
dixi(L2+.42,P3-.3,2,.112,1.0,16,1)
for j in range(5):I('banjo',74+j,.07,P3-.32+.06*j,.35,-.2,rel=.04)
def tusch(t,k,g):
    for x in(50,54,57):I('trombone',x+k,.16,t,.42*g,.1,rel=.09)
    I('tuba',38+k,.25,t,.6*g,rel=.12);snare(t,.25*g,25)
tusch(L1,0,.8);tusch(L2,2,1.0)
for j,x in enumerate((74,73,72)):I('clarinet',x,.11,L1+.17+.12*j,.34,.3,rel=.05)
for j,x in enumerate((76,75,74,73)):I('clarinet',x,.1,L2+.1+.09*j,.34,.3,rel=.05)
# das Klavier landet
for x in(33,36,39,45,48,49,51,54,57,58,60,63,66,67):I('acoustic_grand_piano',x,1.0,L3+.004*(x%5),.4,(x-50)/40,rel=.5)
I('timpani',36,.5,L3,.7,rel=.3);I('tuba',31,.4,L3,.6,rel=.2)
for j in range(9):I('clarinet',79+2*(j%2)-j//2,.055,RUN+.075*j,.3*(1-j*.07),.1+.09*j,rel=.04)
# still: eine klemmende Taste, dann fragt das Klavier leise
for t,m,g in((PLK,79,.6),(7.22,79,.4),(7.45,78,.4),(7.72,74,.42),(7.95,76,.42),(8.16,78,.45)):I('honkytonk_piano',m,.35,t,g,0,rel=.35)
for x in(55,59):I('vibraphone',x,.9,6.5,.3,.2,rel=.5)
for t,x in((7.65,57),(7.65,62)):I('vibraphone',x,.6,t,.3,.2,rel=.4)
# Swing: Laufbass, Vibraphon, Tenorsax singt, Trompete ab dem Sprung
S=60/176;t0=GRN;n=0
WB=[43,47,50,52,53,52,50,47,48,52,55,57,58,57,55,52,43,47,50,47,45,48,50,54]
CC=[(59,64,69),(59,64,69),(58,64,69),(58,64,69),(59,65,69),(59,65,69)]
LE=[(0,74,1.6),(2,76,.6),(2.66,79,1.2),(4,83,1.5),(6,81,.6),(6.66,79,1.2),(8.66,76,.9),(10,79,1.2),(11.66,81,.4),(12,82,1.4),(14,79,1.4),(16,74,.6),(16.66,76,.9),(18,79,1.4),(20,78,.6),(20.66,81,.8),(22,79,1.8)]
while t0+n*S<14.3:
    t=t0+n*S;full=t>HUG-.05;h=t+S*2/3
    I('acoustic_bass',WB[n%24],S*.95,t,.85 if full else .6,0,rel=.07)
    put('m',nz(.09,3500,7500,26),t,.11 if full else .06,.4)
    if n%2:put('m',nz(.05,3500,7500,45),h,.09 if full else .05,.4);snap(t,.2 if full else .11)
    if n%4 in(0,3) or not full and n%4==1:
        for x in CC[(n//4)%6]:I('vibraphone',x,S*.6,h if n%4 else t,.17,-.35,rel=.2)
    if full and n%2:
        for x in CC[(n//4)%6]:I('acoustic_guitar_steel',x-5,S*.35,t,.13,.35,rel=.04)
    for a,m,d in LE:
        if int(a)==n%24:
            z=t+(a-int(a))*S;I('tenor_sax',m-12,S*d*.9,z,.44,.12,rel=.08,att=.02)
            if full:I('trumpet',m,S*d*.8,z,.24,-.2,rel=.07,att=.02)
    n+=1
t=t0+n*S
for x in(55,59,64,69,74):I('vibraphone',x,.8,t,.2,-.2,rel=.5)
I('acoustic_bass',43,.9,t,.7,rel=.3);I('tenor_sax',67,.7,t,.3,.1,rel=.3,att=.02);I('trumpet',74,.7,t,.2,-.1,rel=.3,att=.02)
for x in(52,55,59):I('trombone',x,.2,HUG,.3,.1,rel=.1)
for x in(55,59,62,67):I('trumpet' if x>58 else 'trombone',x,.3,ROOF,.32,0,rel=.12)
# Effekte
def boing(t,g,d=.35):fx(slide(50,74,d,.05),t,g,-.4);fx(nz(.05,700,3500,50),t,g*1.2,-.4)
def bump_(t,g):fx(thump(75,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def steps(t0,t1,dt,g,p0,p1):
    n=int((t1-t0)/dt)
    for j in range(n):fx(thump(210+30*(j%2),.06,42),t0+j*dt,g,p0+(p1-p0)*j/max(1,n))
steps(.05,.6,.17,.35,-.4,-.2)
for t,g in((P1,.4),(P2,.45),(P3,.55)):boing(t,g);fx(swish(.4,400,3200,.8),t,.3,-.2)
bump_(L1,.55);bump_(L2,.8);bump_(L3,1.3);fx(nz(.6,200,2200,7),L3,.6);fx(thump(48,.7,5),L3,1.0)
steps(L1+.1,L1+.55,.1,.35,.2,.4);steps(L2+.1,L2+.55,.1,.35,.3,.5);steps(RUN,RUN+.75,.075,.5,.4,1)
for j in range(9):fx(thump(300,.05,50),2.05+.17*j,.2,.4)
fx(swish(.35,400,3000,.7),BT,.35,-.3);fx(nz(.09,400,2600,32),BL1,.7,-.4);fx(thump(120,.15,20),BL1,.7,-.4)
for j in range(6):fx(nz(.05,500,2500,45),4.98+.055*j,.2+.04*j,-.4)
fx(slide(84,86,.12,0),4.27,.12,.2)
for t,g in((THR,.45),(8.55,.35),(8.72,.3)):fx(swish(.42,400,3200,.75),t,g,-.2)
for t,g in((8.82,.8),(8.97,.5),(9.08,.35)):bump_(t,g)
fx(nz(.1,400,2600,30),SHUT,.7,-.4);fx(thump(110,.18,18),SHUT,.8,-.4)
fx(swish(.65,600,5000,.8),GRN,.4,.3);fx(slide(72,79,.18,.01),PEEK+.25,.2,.6)
steps(BACK,HUG,.075,.5,.8,0);bump_(HUG,.5);fx(slide(58,82,.4,.02),HUG+.08,.25);bump_(ROOF,.7)
fx(slide(62,68,.2,.02),12.75,.2,-.5);fx(thump(130,.14,20),13.53,.5,-.5);fx(nz(.07,400,2600,38),13.53,.4,-.5)
fx(thump(420,.07,40),12.4,.45)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
