"""Ton für t159 (eigene Musik, FluidR3_GM, CC BY 3.0): Balkan-Blaskapelle in Eile, mit jeder Last einen Ton höher und schneller; unter Wasser alles gedämpft, nur Harfe und Bass ohne Bünde; ab dem Rettungsring Reggae mit Orgel, Posaune und Altsax. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(159);SF=os.environ.get('SF','../sf')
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
PAT,JMP,SPL,L1,L2,L3,DING,ASK,BUBP,GRN,LND,RU,KJ,KS=1.0,1.12,1.95,3.5,4.4,5.35,6.7,7.4,8.12,8.5,8.82,8.95,9.75,10.3
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)



def snare(t,g,d=38):put('m',nz(.1,900,5200,d),t,g,.1)


# Küche in Eile: Balkan-Blaskapelle, 7er-Gefühl ausgelassen, Tuba und Akkordeon, Klarinette vorne
MO=[74,75,78,79,81,79,78,75,74,72,74,75,78,75,74,72]
def balk(t0,t1,k,S,g=1,m0=0):
    n=0
    while t0+n*S<t1-.02:
        t=t0+n*S;q=n%4;r,ch=((38,(62,66,69)),(43,(62,67,70)))[(n//8)%2]
        if q%2==0:I('tuba',(r if q==0 else r+7)+k,S*1.3,t,.62*g,rel=.05)
        else:
            for x in ch:I('accordion',x+k,S*.7,t,.2*g,-.3,rel=.05,att=.012)
            snare(t,.16*g)
        m=MO[(n+m0)%16];I('clarinet',m+k,S*.85,t,.42*g,.25,rel=.05,att=.012)
        if g>.95 and k>1:I('trumpet',m+k-12,S*.7,t,.2,-.1,rel=.05,att=.012)
        n+=1
balk(.02,PAT,0,.125,.9)
for j in range(8):I('clarinet',74+2*j if j<5 else 92-j,.09,JMP+.1*j,.36,.2,rel=.05)
for x in(38,45):I('tuba',x,.4,SPL,.7,rel=.2)
for j in range(9):I('orchestral_harp',62+(0,4,7,9,12,16,19,21,24)[j],.4,2.0+.055*j,.4,.4-.1*j,rel=.4)
balk(2.66,L1+.24,0,.12);balk(L1+.42,L2+.24,2,.108,1.0,4);balk(L2+.42,L3+.24,4,.097,1.05,8)
for a0,k in((L1,0),(L2,2),(L3,4)):
    for x in(50,53,56):I('trombone',x+k,.14,a0+.28,.4,.1,rel=.08)
    I('timpani',40+k,.3,a0+.28,.5+.08*k,rel=.2)
for j in range(8):I('clarinet',78-2*j,.1,L3+.45+.075*j,.36*(1-j*.06),.2,rel=.06)
# unter Wasser: Harfe und Bass ohne Bünde, ganz langsam
for t,m,d in((6.0,43,.8),(6.75,38,.75)):I('fretless_bass',m,d,t,.75,rel=.3,att=.03)
for t,m in((6.15,74),(6.4,70),(6.95,67),(7.2,70),(7.55,74),(7.72,77),(7.89,81)):I('orchestral_harp',m,.6,t,.62,.2,rel=.5)
I('glockenspiel',91,.4,DING,.5,.2,rel=.4)
for x in(70,74,79):I('orchestral_harp',x,.4,BUBP,.45,0,rel=.3)
# Hilfe kommt: Reggae mit Orgel auf den Nachschlag, Posaune und Altsax singen
S=60/84/4;t0=LND+.02;n=0
CH=[(43,(62,67,71)),(43,(62,67,71)),(48,(64,67,72)),(50,(62,66,69))]
BA={0:0,3:0,6:7,8:0,11:4,14:7}
LE=[(0,79,2),(3,78,1),(4,76,2),(6,74,4),(12,71,2),(14,74,2),(16,76,3),(19,79,1),(20,83,4),(26,81,2),(28,79,2),(30,78,2),(32,79,5)]
while t0+n*S<14.25:
    t=t0+n*S;r,ch=CH[(n//8)%4];q=n%8;full=t>KS-.05
    if n%16 in BA:I('electric_bass_finger',r+BA[n%16]-(12 if r>47 else 0),S*2,t,.75 if full else .55,0,rel=.06)
    if q in(2,6):
        for x in ch:I('electric_guitar_clean',x,S*.55,t,.34,-.35,rel=.04);I('rock_organ',x,S*.5,t,.13,.35,rel=.04,att=.01)
    if q in(3,7) and full:
        for x in ch:I('rock_organ',x+12,S*.45,t,.08,.35,rel=.04,att=.01)
    if q==4:kick(t,.4 if full else .22);snare(t,.2 if full else .1)
    if n%2==0:hat(t,.1 if full else .06)
    for a,m,d in LE:
        if a==n%40:
            I('trombone',m-12,S*d*.9,t,.42,.1,rel=.08,att=.02)
            if full:I('alto_sax',m,S*d*.9,t,.3,-.15,rel=.08,att=.02)
    n+=1
t=t0+n*S
for x in(62,67,71,74):I('rock_organ',x,.8,t,.15,.2,rel=.4);I('electric_guitar_clean',x,.8,t,.28,-.2,rel=.5)
I('electric_bass_finger',43,.9,t,.7,rel=.3);kick(t,.4)
# Effekte
def splash(t,g,d=.7):fx(nz(d,350,5500,6)*np.minimum(1,T(d)/.02),t,g);fx(thump(70,.3,12),t,g*1.1)
def plop(t,h0,h1,d,g,p=0):
    u=T(d);h=h0+(h1-h0)*(u/d)**.6;fx(np.sin(2*np.pi*np.cumsum(h)/SR)*np.exp(-u*9/d*.5)*np.minimum(1,u/.004)*np.clip((d-u)/.02,0,1),t,g,p)
for j in range(6):fx(thump(240,.06,45),.1+.13*j,.3,-.5)
fx(nz(.07,700,3500,45),PAT,.6,-.2);fx(thump(170,.12,22),PAT,.7,-.2)
fx(slide(48,60,.7,.25),JMP,.4,-.1);fx(slide(72,86,.4,.02),JMP,.2)
splash(SPL,1.0)
for a0,g in((L1,.25),(L2,.35),(L3,.5)):fx(swish(.26,500,3500,.6),a0,.3,-.3);splash(a0+.28,g,.35);fx(nz(.09,2500,7000,38),a0+.29,.35)
r9=np.random.default_rng(9)
for j in range(26):
    t=(5.8+j*.115) if j<20 else 2.02+(j-20)*.09;h=r9.uniform(350,900);plop(t,h,h*1.7,.05,.2,r9.uniform(-.3,.3))
fx(slide(103,103,.25,0),DING,.16,.2);fx(thump(500,.05,60),DING,.35)
plop(BUBP,300,1500,.09,.9,-.3);fx(swish(.3,500,3500,.6),GRN,.35,-.2);splash(LND,.35,.4);splash(RU+.05,.6,.6)
fx(slide(55,84,.3,.02),RU,.3,.2);fx(swish(.5,400,3000,.8),KJ,.35,-.2);splash(KS,1.1,.8)
for j,t in enumerate((KS+.42,KS+.44)):fx(nz(.08,2500,7000,40),t,.35,.4-.8*j)
splash(11.66,.2,.3);splash(12.29,.25,.3);plop(12.4,500,800,.08,.4)
tt=np.arange(N)/SR
wet=np.clip((tt-SPL)/.04,0,1)*np.clip((2.42-tt)/.2,0,1)+np.clip((tt-6.05)/.4,0,1)*np.clip((RU-tt)/.1,0,1)*.75
B['m']=[x*(1-wet)+flt(flt(x,1100),1100)*wet*1.35 for x in B['m']]
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
