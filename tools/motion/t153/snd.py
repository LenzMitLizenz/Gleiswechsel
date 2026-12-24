"""Ton für t153 (eigene Musik, FluidR3_GM, CC BY 3.0): Ragtime auf dem Honky-Tonk-Klavier verliert mit jedem Wort eine Stimme, im leeren Kopf nur Okarina, Wind und Grille; nach dem Satz Calypso mit Steel Drums, jedes Wort bringt einen Ton zurück. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(153);SF=os.environ.get('SF','../sf')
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
J=[-.18,.5,1.0,1.5,2.4];DIVE,INN,OUT,ASK,TRK,LID,END=3.9,4.35,7.2,7.75,8.1,10.95,11.1;PL=[9.55,9.83,10.11,10.39,10.67]
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.05,1500,5500,70),t,g,.25)
def kick(t,g):put('m',thump(62,.2,16),t,g)

# Ragtime, 104 bpm in Sechzehnteln: mit jedem Sprung fällt etwas weg
S=60/104/4;n=0;RH=[76,None,79,76,None,79,81,79, 84,None,81,79,None,76,74,None, 77,None,81,77,None,81,83,81, 79,None,77,74,None,71,72,None]
BS=[48,60,43,60,48,60,43,60,41,57,48,57,43,59,48,60]
while n*S<3.0:
    t=n*S;k=sum(t>=j for j in J);m=RH[n%32]
    if m and k<5:
        I('honkytonk_piano',m,S*1.1,t,.42,.25,rel=.1)
        if k<3:I('honkytonk_piano',m-12 if n%4 else m-8,S*1.1,t,.2,.25,rel=.1)
    if n%2==0:
        b=BS[(n//2)%16]
        if b<50 or k<4:I('honkytonk_piano',b,S*1.5,t,.42 if b<50 else .28,-.25,rel=.08)
        if b>=50 and k<4:I('honkytonk_piano',b+4,S*1.5,t,.24,-.25,rel=.08)
        if b<50 and k<5:I('acoustic_bass',b,S*2,t,.4)
    n+=1
for t,m in((3.08,67),(3.32,66),(3.58,65)):I('honkytonk_piano',m,.3,t,.42,0,rel=.35)
# im leeren Kopf
for t,m,d in((4.62,76,.42),(5.12,74,.2),(5.38,71,.62),(6.12,72,.2),(6.38,69,.6)):I('ocarina',m,d,t,.36,.1,rel=.25,att=.05)
for x in(52,59):I('acoustic_guitar_steel',x,1.2,4.62,.26,-.3,rel=.5);I('acoustic_guitar_steel',x-2,1.2,5.9,.26,-.3,rel=.5)
for x in(48,55,60):I('acoustic_guitar_steel',x,1.0,7.0,.24,-.3,rel=.5);I('acoustic_guitar_steel',x,1.0,3.3,.2,-.3,rel=.5)
# der Satz: zwei fragende Töne
for k,(t,m) in enumerate(((7.42,67),(ASK,72),(ASK+.16,76),(ASK+.32,79))):I('steel_drums',m,.3,t,.42,.1,rel=.3)
I('acoustic_bass',48,.5,ASK,.4)
# Calypso, 112 bpm in Achteln
S=60/112/2;t0=TRK+.1;n=0;CH=[(36,(60,64,67)),(41,(60,65,69)),(43,(59,62,67)),(36,(60,64,67))]
ME=[(0,79,1),(1,76,1),(2,79,1),(3,84,2),(5,79,1),(6,76,2),(8,81,1),(9,77,1),(10,81,1),(11,84,2),(13,81,1),(14,77,2),(16,79,1),(17,83,1),(18,86,1),(19,83,2),(21,79,1),(22,77,2),(24,76,1),(25,79,1),(26,84,3),(29,79,1),(30,76,1)]
while t0+n*S<14.3:
    t=t0+n*S;r,ch=CH[(n//8)%4];q=n%8;full=t>=LID-.05
    if q in(0,3,6):I('acoustic_bass',r+(0,0,0,7,0,0,12)[q],S*1.8,t,.62,0)
    if q in(1,2,4,5,7) :
        for j,x in enumerate(ch):I('acoustic_guitar_steel',x,S*.6,t+.006*j,.17 if q in(2,5) else .11,-.4,rel=.06)
    hat(t,.1 if q%2 else .15,42)
    if q in(0,4):kick(t,.4)
    if q in(3,6):snap(t,.4)
    if full or t>PL[0]:
        for a,m,d in ME:
            if a==(n-10)%32 and full:
                I('steel_drums',m,S*d,t,.44,.18,rel=.25);I('steel_drums',m-(3 if m%12 in(7,4,11,2) else 5),S*d,t,.2,-.15,rel=.25)
    n+=1
for k,(t,m) in enumerate(zip(PL,(67,72,76,79,84))):I('steel_drums',m,.35,t,.5,-.3+.15*k,rel=.3)
[I('steel_drums',m,.5,LID,.34,.1*(m-76)/5,rel=.3) for m in(72,79,88)]
t=t0+n*S
for m in(60,64,67,72,76,84):I('steel_drums',m,.8,t,.26,.1*(m-70)/8,rel=.3)
I('acoustic_bass',36,.8,t,.65,rel=.2);kick(t,.45)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
def boing(t,g,a=52,b=64):fx(slide(a,b,.4,.09),t,g,.2)
def tap(a,b,s,g):
    t=a
    while t<b:fx(thump(210,.05,45),t,g,-.3);t+=s
def pop(t,g,h=520,p=0):u=T(.12);fx(np.sin(2*np.pi*(h*u+900*u*u*4))*np.exp(-u*32)*np.minimum(1,u/.004),t,g,p)
def feet(a,b,g,p):
    t=a
    while t<b:fx(thump(420,.04,60),t,g,p);t+=.075
for i,j in enumerate(J):
    p=(-.4,.4,-.5,.1,.4)[i];pop(max(0,j),.55,430+70*i);fx(slide(70+2*i,82+2*i,.3,.03),max(0,j)+.05,.16,p);fx(thump(180,.14,22),j+.46,.55,p);feet(j+.55,j+1.05,.14,p)
fx(thump(105,.2,16),1.5,.7,-.4);boing(1.5,.2);fx(thump(105,.2,16),3.38,.8,.4);boing(3.38,.24)
fx(swish(.3,500,3000,.5),2.25,.3);fx(thump(240,.12,24),2.42,.5)
fx(swish(.55,250,2600,.75),DIVE-.02,.6)
w=flt(rng.normal(0,1,int(SR*2.9)),[300,900],'band');u=np.arange(len(w))/SR;fx(w*(.55+.45*np.sin(u*2.6))*np.minimum(1,u/.3)*np.clip((2.9-u)/.3,0,1),INN-.05,.34)
for t in(4.85,5.0,5.15,6.55,6.7):u=T(.1);fx(np.sin(2*np.pi*3100*u)*np.sin(np.pi*u/.1)*(1+np.sin(2*np.pi*55*u))*.5,t,.12,.4)
for k in range(4):fx(nz(.09,900,3500,30),INN+.34+k*.683,.3,-.5+.33*k)
fx(swish(.5,300,3200,.4),OUT-.2,.55);fx(swish(.42,500,1800,.6),OUT+.15,.22)
for t in(8.29,8.86):fx(thump(230,.1,28),t,.4,-.3 if t<8.5 else .3)
fx(slide(55,84,.75,.01),TRK,.26,.4);fx(swish(.7,500,4000,.7),TRK,.35,.4)
for i,p in enumerate(PL):fx(slide(86,74,.35,.02),p-.38,.12,.2);pop(p,.6,430+80*i);fx(thump(170+18*i,.12,24),p,.6)
fx(thump(90,.25,14),LID,1.0);fx(nz(.05,1200,5000,60),LID,.6)
for k in range(3):fx(slide(80+3*k,83+3*k,.12,0),LID+.75+.4*k,.12,-.4)
fx(thump(170,.2,18),12.4,.45,.1);fx(nz(.08,900,4000,40),12.4,.3,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
