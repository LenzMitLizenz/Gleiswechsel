"""Ton für t149 (eigene Musik, FluidR3_GM, CC BY 3.0): sture Clavinet-Figur, das Fagott hupt bei jeder Abfuhr; nebenan Vibraphon und Kontrabass; beim Klick Funk mit Slap-Bass, Flöte und Streichern. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.6;N=int(SR*(D+3));rng=np.random.default_rng(149);SF=os.environ.get('SF','../sf')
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
SP1,KY2,SP2,GRAB,STUFF,SNZ,PAN,LOOK1,FIL1,PUT1,CK1,OP1,BACK,LOOK2,FIL2,CK2,OP2=1.0,1.75,2.5,2.75,3.2,3.75,4.35,5.05,5.9,7.45,7.95,8.3,9.35,9.95,10.45,11.25,11.5
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snare(t,g):put('m',nz(.12,700,6000,28),t,g,.1)
def kick(t,g):put('m',thump(60,.2,16),t,g)
# links: immer dieselbe sture Clavinet-Figur, wird schneller; bei jeder Abfuhr hupt das Fagott
RIFF=[45,None,45,48,None,45,43,45]
def stur(a,b,s,tr=0,g=.4):
    t=a;c=0
    while t<b-.02:
        m=RIFF[c%8]
        if m:I('clavinet',m+12+tr,s*.8,t,g,-.2,rel=.03)
        if c%4==0:I('slap_bass_1',33+tr,s*1.4,t,.55);kick(t,.35)
        if c%2:hat(t,.09)
        t+=s;c+=1
def hup(t,a,b,g=.42):I('bassoon',a,.13,t,g,.25);I('bassoon',b,.3,t+.16,g,.25,rel=.12)
stur(0,SP1-.04,.125);hup(SP1+.12,50,44);stur(KY2-.24,SP2-.04,.115);hup(SP2+.05,49,43)
stur(GRAB,STUFF,.095,2,.42)
for k in range(9):I('clavinet',57+k,.05,STUFF+.02+k*.056,.3+.02*k,-.2,rel=.02)
for x in(33,45,46,51):I('slap_bass_1' if x<40 else 'bassoon',x,.4,SNZ+.02,.45)
kick(SNZ,.8);snare(SNZ,.5)
# nebenan: ruhig, Vibraphon und Kontrabass
for k,(t,b,ch) in enumerate(((PAN+.15,38,(60,65,69)),(PAN+.95,43,(59,65,69)),(PAN+1.75,36,(59,64,67)),(PAN+2.55,45,(60,64,67)))):
    I('acoustic_bass',b,.7,t,.6,rel=.2);I('acoustic_bass',b+7 if b<43 else b-5,.25,t+.55,.35)
    [I('vibraphone',x,.7,t+.02*j,.24,-.3+.3*j,rel=.4) for j,x in enumerate(ch)]
    for j in(.2,.4,.6):hat(t+j,.05)
for t,m in((LOOK1+.1,76),(LOOK1+.3,79),(LOOK1+.5,77),(LOOK1+.7,74),(FIL1+.9,79),(FIL1+1.05,84)):I('flute',m,.17,t,.28,.2,rel=.08,att=.03)
for k,m in enumerate((67,69,71,74)):I('vibraphone',m,.2,PUT1+k*.12,.3,0,rel=.3)
I('glockenspiel',88,.5,CK1,.4,.2,rel=.4);I('glockenspiel',95,.5,CK1+.09,.35,.2,rel=.4)
# Klick: Funk mit Streichern, 116 bpm
S=60/116/4;CH=((41,(60,65,69)),(43,(59,65,69)),(36,(59,64,67)),(45,(60,64,67)))
BL=[0,None,None,0,None,12,None,10,0,None,7,None,None,12,10,7];CV=[None,None,0,None,None,0,None,0,None,None,0,None,0,None,0,None]
ML=[76,None,None,77,None,None,79,None,81,None,79,None,77,None,76,None, 74,None,None,76,None,None,77,None,79,None,77,None,74,None,71,None, 72,None,None,74,None,None,76,None,79,None,76,None,84,None,83,None, 81,None,None,79,None,None,76,None,79,None,81,None,83,None,84,None]
def funk(a,b,full,c0=0):
    t=a;c=c0
    while t<b-.01:
        r,ch=CH[(c//16)%4];q=c%16
        if BL[q] is not None:I('slap_bass_1',r-(12 if r>=45 else 0)+BL[q] if r-(12 if r>=45 else 0)>=33 or BL[q] else r,S*1.6,t,.5)
        if CV[q] is not None:[I('clavinet',x,S*.7,t,.2,-.35,rel=.02) for x in ch]
        if q%4==0:kick(t,.55)
        if q%8==4:snare(t,.3)
        hat(t,.12 if q%4==2 else .05,40 if q%4==2 else 70)
        if full:
            if q==0:[I('string_ensemble_1',x+12,S*13,t,.12,.3*j-.3,rel=.2,att=.05) for j,x in enumerate(ch)]
            m=ML[c%64]
            if m:I('flute',m,S*1.7,t,.27,.2,rel=.05,att=.02);I('string_ensemble_1',m,S*1.7,t,.12,-.2,rel=.08,att=.03)
        t+=S;c+=1
    return t
funk(OP1,BACK+.1,True)
# links schaut hin: nur Bass und Hi-Hat, dann alles
t=BACK+.12;c=0
while t<CK2-.05:
    I('slap_bass_1',(33,36,38,40)[c%4],.16,t,.5);hat(t+.13,.1)
    if t>LOOK2:I('clavinet',57 if c%2 else 60,.08,t+.13,.22,-.2,rel=.02)
    t+=.26;c+=1
I('glockenspiel',88,.5,CK2,.4,.2,rel=.4);I('glockenspiel',95,.5,CK2+.09,.35,.2,rel=.4)
te=funk(OP2,14.45,True)
for x in(41,60,65,69,72,77):I('slap_bass_1' if x<50 else 'string_ensemble_1',x,.45,te,.5 if x<50 else .15,rel=.2)
[I('clavinet',x,.12,te,.25,-.3) for x in(60,65,69)];kick(te,.6);snare(te,.3)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
def klink(t,g,p=0):
    u=T(.18);fx((np.sin(2*np.pi*2350*u)+.6*np.sin(2*np.pi*3710*u))*np.exp(-u*30)*np.minimum(1,u/.003),t,g*.5,p)
def spuck(t,g):fx(nz(.09,500,4500,30),t,g,.3);fx(slide(58,74,.12,0),t,g*.5,.3)
for k in range(4):fx(thump(200,.07,40),.47+k*.13,.4,.3)
spuck(SP1,.8);fx(thump(260,.18,20),SP1+.17,.8,-.2);fx(slide(80,62,.3,.05),SP1+.2,.14,-.2);klink(1.67,.5,-.4)
for k in range(3):fx(thump(230,.08,36),KY2+.35+k*.143,.45,.3)
spuck(SP2,.85);fx(swish(.4,600,4000,.3),SP2,.3,-.2);klink(3.0,.3,-.6)
for k in range(5):klink(GRAB+k*.08,.3,-.1)
fx(nz(.2,300,2500,14),STUFF-.05,.5,.2)
u=T(.5);fx(np.sin(2*np.pi*np.cumsum(90+120*u)/SR)*(.6+.4*np.sin(2*np.pi*22*u))*np.minimum(1,u/.05)*np.clip((.5-u)/.04,0,1),STUFF+.05,.35,.2)
fx(nz(.5,350,5000,9),SNZ,1.0);fx(thump(75,.45,10),SNZ,.9)
for k in range(9):klink(SNZ+.4+k*.055,.35,-.6+.13*k)
fx(swish(.7,300,2500,.5),PAN,.22,.2)
for k in range(5):fx(nz(.14,1800,7000,14),FIL1+.02+k*.2,.3,.1)
fx(slide(70,88,.14,0),FIL1+.9,.25);fx(swish(.25,1200,5000,.3),7.15,.25)
for a,b in((CK1,OP1),(CK2,OP2)):klink(a,.7,.2);fx(thump(180,.12,28),a,.7,.2);fx(swish(.45,300,2200,.4),b,.35,.2);fx(thump(95,.25,15),b+.5,.55,.3)
fx(swish(.7,300,2500,.5),BACK,.2,-.2);fx(nz(.14,1800,7000,14),FIL2-.03,.3);fx(nz(.14,1800,7000,14),FIL2+.1,.3);fx(slide(70,88,.14,0),FIL2+.2,.25)
fx(thump(170,.2,18),12.5,.45,.1);fx(nz(.08,900,4000,40),12.5,.3,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
