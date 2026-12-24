"""Ton für t145 (eigene Musik, FluidR3_GM, CC BY 3.0): Bossa Nova mit Flöte und Nylongitarre, wird mit jeder neuen Person schneller, Posaune bei der Pflanze, Gitarre allein für die Frage, dann Samba. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.0;N=int(SR*(D+3));rng=np.random.default_rng(145);SF=os.environ.get('SF','../sf')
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
SW,CAP,STARE,ASK,G,HOP,LAND,HF=4.2,6.95,7.75,8.25,9.35,9.6,10.1,10.65
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
gt=lambda no,t,d,g:[I('acoustic_guitar_nylon',q,d,t+j*.008,g,-.25+.1*j) for j,q in enumerate(no)]
sh=lambda t,g:put('m',nz(.055,4500,9000,55),t,g,.4)
wb=lambda t,h,g=.3:put('m',thump(h,.12,34),t,g,-.35)
AM,D7,GM,CM=(57,60,64,67),(54,60,64,69),(55,59,62,66),(52,59,62,67)
def bossa(a,b,s8,ch,mel,oc=0,fl=.34):
    t=a;c=0
    while t<b-.04:
        no=ch[(c//8)%len(ch)]
        if c%8 in(0,3,6):gt(no[1:],t,s8*1.5,.30)
        if c%4==0:I('acoustic_bass',no[0]-12 if c%8==0 else no[0]-5,s8*2.6,t,.58)
        if c%8 in(0,3,6):wb(t,620 if c%8 else 480)
        sh(t,.10 if c%2 else .06)
        m=mel[c%len(mel)]
        if m:I('flute',m+oc,s8*1.5,t,fl,.2,rel=.12,att=.03)
        t+=s8;c+=1
M1=[76,None,74,72,None,71,69,None,72,None,71,69,None,66,67,None]
M2=[76,74,72,74,76,79,78,76,74,72,71,72,74,76,72,69]
bossa(0,SW-.05,.215,(AM,D7),M1)
for q in(57,60,64):I('acoustic_guitar_nylon',q,.5,SW,.35)
bossa(SW+.12,5.75,.165,(GM,CM),M2,2)
bossa(5.75,CAP-.1,.128,(AM,D7),M2,5)
# Mütze landet, die Erklärung stolpert weiter, dann still
I('trombone',57,.18,CAP,.5);I('acoustic_bass',45,.4,CAP,.6)
for k,m in enumerate((76,74,76,74,72,74)):I('flute',m-12,.13,CAP+.12+k*.105,.30,.2,rel=.08,att=.02);wb(CAP+.12+k*.105,520,.18)
for k,(m,d) in enumerate(((58,.13),(57,.13),(56,.42))):I('trombone',m-5,d,STARE+.02+k*.15,.40,-.1,rel=.12,att=.03)
# Frage: Gitarre allein, dann warmes G
for k,m in enumerate((55,62,66,69)):I('acoustic_guitar_nylon',m,1.1,ASK+k*.13,.40,-.1)
for k,m in enumerate((74,76,78)):I('flute',m,.24,ASK+.05+k*.2,.26,.2,rel=.15,att=.05)
for k,m in enumerate((57,60,66)):I('acoustic_guitar_nylon',m,.6,ASK+.62+k*.1,.34)
I('acoustic_bass',43,.8,ASK,.4);I('acoustic_bass',38,.5,ASK+.62,.4)
for k,m in enumerate((55,62,67,71,74,79)):I('acoustic_guitar_nylon',m,.9,G+k*.02,.36,(k-2)*.2);I('marimba',m+12,.6,G+k*.03,.24,(2-k)*.2)
I('acoustic_bass',43,.7,G,.6)
for k in range(6):I('marimba',(67,71,74,79,83,86)[k],.3,HOP+k*.08,.32)
# Samba in G
s8=60/126/2;t=LAND;c=0;ch=((55,59,62,67),(52,59,64,67),(57,60,64,67),(50,60,66,69));mel=[83,None,81,79,None,81,83,86,None,83,79,None,76,79,81,None,84,None,83,81,None,79,81,84,None,81,78,None,81,83,81,78]
while t<14.15:
    no=ch[(c//8)%4] if t<13.4 else ch[0]
    if c%8 in(0,3,6) or c%16==10:gt(no[1:],t,s8*1.4,.27)
    if c%4==0:I('acoustic_bass',no[0]-12 if c%8==0 else no[0]-5,s8*2.6,t,.6);put('m',thump(60,.25,14),t,.35)
    if c%8 in(0,3,6):wb(t,620 if c%8 else 480)
    sh(t,.11 if c%2 else .07)
    if mel[c%32]:I('flute',mel[c%32],s8*1.4,t,.30,.15,rel=.12,att=.03);I('marimba',mel[c%32]-12,.3,t,.20,-.3)
    if c%8==0:
        for q in no[1:]:I('trombone',q,s8*7.2,t,.07,.3,rel=.2,att=.08)
    t+=s8;c+=1
for q in(43,55,62,67,71,74,81):I('acoustic_bass' if q<50 else 'acoustic_guitar_nylon',q,.8,14.22,.6 if q<50 else .3)
I('flute',83,.8,14.22,.28,.2,rel=.2)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
for t in(.35,1.95,3.35,5.0,5.65,6.2,7.2):fx(swish(.32,1800,7000,.25),t,.20,.4);fx(nz(.04,900,3000,60),t-.03,.35,.4)
for a,b in((1.1,2.1),(1.05,1.8),(2.5,3.3),(2.55,3.2),(3.75,4.4),(4.35,4.9),(5.1,5.55),(5.3,5.95),(5.75,6.1),(5.85,6.4),(6.3,6.85),(7.95,8.6)):
    for k in range(4):fx(thump(170,.08,40),a+(b-a)*(k+.4)/4,.32,-.5 if a in(1.05,2.55,4.35,5.1,5.75,7.95) else .5)
fx(swish(.35,300,2400,.85),SW-.25,.35);fx(thump(85),SW+.1,.9);fx(nz(.2,300,2500,18),SW+.1,.4)
fx(slide(74,90,.4,.02),CAP-.5,.12,.4);fx(thump(210,.18,20),CAP,.8,.6);fx(slide(80,68,.2,.04),CAP+.02,.10,.6)
fx(thump(120),G,.7);fx(slide(67,79,.22,0),G,.12);fx(swish(.45,300,2600,.75),HOP-.05,.35,-.3);fx(thump(90),LAND,.9,-.3);fx(nz(.2,200,1600,18),LAND,.35,-.3)
fx(nz(.07,900,5000,45),HF,.8);fx(thump(260,.12,28),HF,.4);fx(thump(170,.2,18),12.4,.5,.1);fx(nz(.08,900,4000,40),12.4,.35,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
