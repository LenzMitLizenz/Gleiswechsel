"""Ton für t141 (eigene Musik, echte Instrumente FluidR3_GM, CC BY 3.0). Schleichendes Fagott, wird mit jeder Last langsamer und tiefer, Stille, dann Akkordeon-Tanz.
Aufruf: python3 snd.py -> m.wav (Musik), e.wav (Effekte). Danach tools/motion/mix.py"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=17.0;N=int(SR*(D+3));rng=np.random.default_rng(141);SF=os.environ.get('SF','../sf')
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
POT,SACK,TREE,GNOME,JUMP,CATCH=.55,2.0,3.85,5.6,8.72,9.42
# 1 schleichen: g-Moll, Fagott + Pizzicato, jede Last langsamer und tiefer
seg=[(0,SACK-.05,.235,0),(SACK+.33,TREE-.1,.30,-2),(TREE+.6,GNOME-.15,.40,-5)]
fag=[55,None,58,57,55,None,62,None,61,None,60,58,57,None,50,None];c=0
for a,b,st,tr in seg:
    t=a
    while t<b-.06:
        m=fag[c%16]
        if m:put('m',nt('bassoon',m+tr,st*.62),t,.62,-.15);put('m',nt('bassoon',m+tr+12,st*.5),t,.16,.1)
        if c%2:
            for q in(58,62,67):put('m',nt('pizzicato_strings',q+tr+(0 if c%4==1 else -1),.4),t,.24,.35)
        elif c%4==0:put('m',nt('pizzicato_strings',[43,50][c//4%2]+tr+12,.5),t,.5,-.3)
        t+=st;c+=1
# leiser Teppich, damit zwischen den Tupfern nichts abreisst
for t,d,no in((0,2.0,(55,62,70)),(2.05,1.85,(53,60,68)),(3.95,1.7,(50,57,65)),(5.7,1.25,(46,53,62)),(6.8,1.0,(55,58,62)),(7.7,1.1,(55,60,63)),(8.6,.9,(54,57,62))):
    for q in no:put('m',nt('accordion',q,d,.35,.18),t,.085,(q%3-1)*.4)
# Lasten
for t,l in((POT,(55,62)),(SACK,(48,55)),(TREE,(43,50,46))):
    for q in l:put('m',nt('tuba',q,.5 if t<3 else 1.0,.25,.02),t,.42);put('m',nt('pizzicato_strings',q+12,.6),t,.4)
put('m',nt('glockenspiel',91,1.2),GNOME,.42,.2)
for k,(q,d) in enumerate(((50,.32),(49,.32),(48,.36),(46,1.0))):put('m',nt('bassoon',q,d,.15,.02),GNOME+.28+k*.33,.55)
# 2 still: eine Klarinette fragt, dann nickt die Person
for t,q,d in((7.0,67,.35),(7.36,70,.35),(7.72,74,.9)):put('m',nt('clarinet',q,d,.25,.04),t,.34,.15)
for t,q in((7.05,55),(7.75,58),(8.3,62)):put('m',nt('acoustic_guitar_nylon',q,1.4,.4),t,.36,-.2)
for k in range(9):put('m',nt('pizzicato_strings',55+k*2,.2),JUMP-.02+k*.072,.24+.03*k,-.4+k*.1)
# 3 Wende: G-Dur, Akkordeon, Tuba, 132 bpm
b=60/132;ch=[(43,(59,62,67)),(48,(60,64,67)),(50,(60,66,69)),(43,(59,62,67))]
mel=[79,None,83,81,79,74,76,None,84,None,83,81,78,None,81,None,79,81,83,86,84,83,81,None,78,79,81,83,79,None,79,None]
for k,q in enumerate((67,71,74,79,83)):put('m',nt('accordion',q-(12 if k>2 else 0),.75,.2,.015),CATCH,.17,(k-2)*.3);put('m',nt('glockenspiel',q+(12 if q<80 else 0),1.2),CATCH+k*.04,.16,(k-2)*.3)
put('m',nt('tuba',43,.7,.2,.015),CATCH,.5)
t0=CATCH+2*b
for i in range(32):
    t=t0+i*b/2
    if t>15.35:break
    r,no=ch[i//8%4] if t<14.6 else ch[0]
    if i%2==0 and i%4==0:put('m',nt('tuba',r+(0 if i%8==0 else 7 if r<48 else -5),b*.7,.1,.012),t,.42)
    if i%4==2:
        for q in no:put('m',nt('accordion',q,b*.38,.06,.01),t,.15,.25)
        put('m',nz(.12,1500,7000,28),t,.10)
    if i%4==0:put('m',thump(58,.3,13),t,.5)
    put('m',nz(.05,5000,9000,60),t,.05,.4)
    if mel[i]:put('m',nt('clarinet',mel[i],b*.42,.09,.01),t,.30,-.2);put('m',nt('pizzicato_strings',mel[i],.4),t,.24,-.1)
for i in range(4):
    for q in ch[i][1] if i<3 else ch[0][1]:put('m',nt('accordion',q,4*b+.1,.3,.12),t0+i*4*b,.10,(q%3-1)*.4)
for q in(43,55,59,62,67,71):put('m',nt('accordion' if q>50 else 'tuba',q,1.3,.5,.03),15.45,.16 if q>50 else .4,(q%3-1)*.3)
for k,q in enumerate((79,83,86,91)):put('m',nt('glockenspiel',q,1.4),15.5+k*.11,.22)
# Effekte, leise auch unter der Musik
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
for t,g,h in((POT,.5,130),(SACK,.8,85),(TREE,1.1,62)):fx(swish(.4,300,2200,.85),t-.38,.3*g,.4);fx(thump(h),t,g,.2);fx(nz(.2,150,1400,18),t,.5*g,.2)
fx(slide(76,84,.18),POT+.02,.10,-.5)
for k in range(3):fx(nz(.05,700,2500,50),1.2+k*.14,.25,-.4)
fx(slide(72,90,.3,.03),SACK+.03,.16,-.4)
for k in range(5):fx(nz(.05,700,2500,50),2.36+k*.1,.25,-.4)
fx(slide(70,96,.45,.03),TREE+.06,.16,-.5);fx(thump(150,.25),4.55,.6,-.7);fx(nz(.2,300,2000,20),4.55,.3,-.7)
t=T(.9);fx(flt(np.sign(np.sin(2*np.pi*np.cumsum(38-14*t)/SR))*np.exp(-((t-.45)/.3)**2),[300,1500],'band'),GNOME+.15,.28,.2)   # Knarren
fx(slide(79,77,.12),7.5,.07,-.5);fx(slide(76,81,.16),8.0,.08,-.5)
fx(swish(.75,300,2600,.8),JUMP,.55);fx(thump(95),CATCH,1.0,.4);fx(nz(.25,200,2500,14),CATCH,.5,.4);fx(slide(60,79,.25,.0),CATCH+.02,.14,.4)
for t,h,p in((10.7,300,.5),(10.94,110,-.6),(11.12,90,.2),(11.7,100,.7)):fx(swish(.4,400,2400,.7),t-.42,.25,p);fx(thump(h,.3,14),t,.55,p)
fx(thump(170,.2,18),12.98,.6,.1);fx(nz(.08,900,4000,40),12.98,.4,.1);put('e',nt('glockenspiel',86,.8),12.98,.2);fx(nz(.05,1200,4500,60),13.2,.3)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
