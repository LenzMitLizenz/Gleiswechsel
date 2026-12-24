"""Ton für t144 (eigene Musik, FluidR3_GM, CC BY 3.0): trottendes Banjo, müde Trompete nach jedem Daumen, Krach, Mundharmonika, dann Hoedown. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.5;N=int(SR*(D+3));rng=np.random.default_rng(144);SF=os.environ.get('SF','../sf')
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
L1,POP,L2,UPL,HOP,L3,FALL,ASK,FING,GREEN,ASM,DONE,SIT2=.35,3.3,4.1,4.95,5.55,6.7,7.3,8.15,8.75,9.3,9.75,10.85,11.4
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
# 1 Werkstatt: Banjo und Kontrabass trotten, wird enger und höher; nach jedem Daumen eine müde Trompete
def trott(a,b,st,tr):
    roll=[55,62,67,71,62,67,59,62];c=0;t=a
    while t<b-.05:
        I('banjo',roll[c%8]+tr,st*1.6,t,.42,-.25)
        if c%4==0:I('acoustic_bass',(43 if c%8==0 else 38)+tr,st*1.8,t,.62)
        if c%4==2:
            for q in(59,62,67):I('banjo',q+tr,.18,t,.16,.35)
            put('m',nz(.06,1800,6000,45),t,.10,.2)
        t+=st;c+=1
trott(0,3.3,.205,0);trott(3.55,L2-.05,.18,0);trott(L2+.28,UPL,.17,1);trott(UPL+.05,L3-.1,.145,3)
for a,b,no in((0,2.0,(55,62)),(1.95,1.5,(55,60)),(3.45,1.6,(56,63)),(4.95,1.75,(58,65))):
    for q in no:I('harmonica',q,b,a,.075,(q%3-1)*.4,rel=.2,att=.12)
for t,k in((L1,0),(L2,1)):
    for m in(31+12,38+12):I('acoustic_bass',m+k,.6,t,.6)
    I('muted_trumpet',65+k,.22,t+.42,.34,.3);I('muted_trumpet',62+k,.22,t+.68,.34,.3);I('muted_trumpet',58+k,.6 if k==0 else .4,t+.94,.36,.3)
for i in range(12):I('fiddle',62+i,.14,HOP-.1+i*.1,.10+.013*i,.4,att=.02)
# Krach, dann still: eine Mundharmonika
for m in(31+12,37+12,44+12):I('acoustic_bass',m,.9,L3,.6)
for m in(56,59,62):I('muted_trumpet',m,.5,L3,.24)
for k in range(9):I('marimba',84-k*3-(k%2)*4,.3,L3+.08+k*.062,.28,(k%3-1)*.6)
I('harmonica',62,.42,7.5,.30,rel=.25,att=.05);I('harmonica',59,.5,7.86,.26,rel=.3,att=.05);I('acoustic_bass',43,.9,7.45,.3)
# Frage steigt, Finger, grün
for k,q in enumerate((62,64,67)):I('harmonica',q,.26,ASK+.02+k*.18,.34,rel=.12,att=.03)
I('acoustic_bass',50,.6,ASK,.45);I('acoustic_bass',48,.5,FING,.5)
for k in range(5):I('banjo',(60,64,67,72,76)[k],.4,FING+.0+k*.07,.4,-.2)
for q in(62,66,69):I('harmonica',q,.55,GREEN,.13,(q%3-1)*.4,att=.03)
for k in range(5):I('banjo',(62,66,69,74,78)[k],.6,GREEN+k*.045,.42,-.2);I('marimba',(74,78,81,86,90)[k],.5,GREEN+k*.045,.26,.3)
I('acoustic_bass',38,.5,GREEN,.6)
for k,q in enumerate((62,64,66,67,69,71,72,74,78)):I('marimba',q,.35,ASM+.3+k*.085,.4,(k-4)*.15);I('banjo',q,.3,ASM+.3+k*.085,.28,-.3)
for k in range(3):I('acoustic_bass',(38,40,42)[k],.3,ASM+k*.36,.45)
# 2 Hoedown in G, 138 bpm
b=60/138;ch=[(43,(59,62,67)),(48,(60,64,67)),(50,(57,62,66)),(43,(59,62,67))]
mel=[79,81,83,79,86,83,79,83,84,83,81,79,76,79,84,None,86,84,83,81,78,81,86,None,83,81,79,78,79,None,79,None]
for q in(43,55,59,62,67):I('banjo' if q>50 else 'acoustic_bass',q,.8,DONE,.4)
for i in range(40):
    t=DONE+i*b/2
    if t>14.55:break
    r,no=ch[i//8%4] if t<13.9 else ch[0]
    if i%4==0:I('acoustic_bass',r if i%8==0 else r-5 if r>45 else r+7,b*.8,t,.62);put('m',thump(58,.3,13),t,.45)
    if i%4==2:
        for q in no:I('banjo',q,.16,t,.2,.3)
        put('m',nz(.10,1500,6500,30),t,.16,.1)
    I('banjo',no[i%3]+(12 if i%8==7 else 0),.25,t+.0,.22,-.4)
    if mel[i%32]:I('fiddle',mel[i%32],b*.46,t,.30,.1,att=.02);
for i in range(3):
    for q in ch[i][1]:I('harmonica',q,4*b,DONE+i*4*b,.085,(q%3-1)*.4,att=.06,rel=.2)
for q in(43,55,59,62,67,71):I('fiddle' if q>60 else 'banjo' if q>50 else 'acoustic_bass',q,.8,14.62,.22 if q>50 else .6,(q%3-1)*.3)
# Effekte
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
for t,g,h in((L1,.7,95),(L2,.95,75),(L3,1.25,55)):
    if t>1:fx(slide(62,80,.3,0),t-.62,.12,.5);fx(swish(.35,300,2200,.85),t-.35,.28*g,.5)
    fx(thump(h),t,g,.5);fx(nz(.2,150,1400,18),t,.5*g,.5)
for k in range(3):fx(nz(.05,900,3500,55),POP+k*.07,.5,.1)
fx(slide(55,79,.35,.0),UPL,.14)
for k in range(5):fx(nz(.04,500,1800,60),1.0+k*.36 if k<3 else 5.1+k*.12,.16)
fx(swish(.4,400,2600,.7),HOP,.3,-.3);fx(thump(160,.25,16),HOP+.45,.6)
for k in range(8):fx(thump(230-15*k,.16,22),L3+.1+k*.07,.5,(k%3-1)*.6);fx(nz(.05,800,3500,50),L3+.1+k*.07,.4,(k%3-1)*.6)
fx(slide(84,60,.5,.03),L3+.08,.12,-.4);fx(thump(85),FALL,.9,-.6);fx(nz(.15,200,1500,20),FALL,.4,-.6)
fx(slide(60,84,.22,0),FING,.16,.3);fx(thump(180,.2,18),FING+.2,.4,.2);put('e',nt('marimba',86,.6),GREEN,.4);fx(slide(67,79,.2,0),GREEN,.12)
for k in range(9):fx(thump(200+12*k,.14,24),ASM+.3+k*.085,.4,(k-4)*.1);fx(nz(.03,1200,4000,70),ASM+.3+k*.085,.35)
fx(thump(100),DONE,.7);fx(swish(.4,400,2600,.7),DONE+.12,.25,-.3);fx(thump(130,.25,15),SIT2,.6);fx(thump(170,.2,18),12.5,.5,.1);fx(nz(.08,900,4000,40),12.5,.35,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
