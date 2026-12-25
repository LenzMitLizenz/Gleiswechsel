"""Ton für t175 (eigene Musik, FluidR3_GM, CC BY 3.0): schüchterner Slap-Bass bekommt mit jedem Benefit mehr Band bis zur Disco mit Streichern und Bläsern; bei der Frage bricht alles ab, E-Piano allein; das Dach wird mit gezupften Streichern durchwühlt; ab Grün warmer Soul mit Vibraphon. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(175);SF=os.environ.get('SF','../sf')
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
BOW,B1,B2,BONK,B3,ASK,SR_,GRN,DOWN,END,TOCK=.35,1.9,3.5,4.02,5.0,7.1,8.35,9.5,9.95,10.7,13.1
def shot(t,ms,g,ins='brass_section',d=.16):
    for m in ms:I(ins,m,d,t,g,(m-66)/30,rel=.09)
# Teil 1: e-Moll, Schlag .4, die Treffer fallen auf den Schlag
q=.4;t=-.1+.0;R1=[(40,0,.5),(40,.75,.2),(43,1.5,.3),(45,2,.4),(46,2.5,.2),(47,3,.5),(38,3.5,.3)]
t0=B1-4*q
while t0>-1:t0-=4*q
bar=t0
while bar<B2:
    for m,o,d in R1:
        s=bar+o*q
        if -.01<=s<B2-.25:I('slap_bass_1',m,d*q,s,.85,-.1,rel=.05)
    for k in range(8):
        s=bar+k*q/2
        if 0<=s<B2-.2:
            hat(s,.05+.05*(k%2))
            if s>B1:I('electric_guitar_muted',(64,67,71,67,69,67,64,62)[k],.1,s,.42,.4,rel=.04)
        if 0<=s<B2-.2 and k in(2,6):snap(s,.28)
        if s>B1 and s<B2-.2 and k in(0,4):kick(s,.5)
    bar+=4*q
shot(B1,(52,59,64,67),.42,'electric_piano_1',.3);I('timpani',40,.3,B1,.35)
shot(B2,(40,52,59,64,68),.5);I('timpani',40,.5,B2,.7,rel=.3)
# Teil 2: Groove mit E-Piano bis zur Kugel
q=.375;t=B2+q
for k in range(1,4):
    s=B2+k*q;I('slap_bass_1',(40,43,45,47)[k],.2,s,.9,-.1,rel=.05);kick(s,.5);hat(s+q/2,.14,30)
    if k!=2:shot(s+q/2,(62,67,71),.32,'electric_piano_1',.12)
    for a in(0,.5):I('electric_guitar_muted',(64,67,71,74)[k],.08,s+a*q,.4,.4,rel=.04)
for i in range(12):I('string_ensemble_1',64+i,.06,B3-.42+.035*i,.12+.025*i,.2,rel=.08)
# Teil 3: Disco, Schlag .24*2=.48
q=.48;H=[(40,(64,67,71,74)),(45,(64,67,69,73)),(38,(62,66,69,73)),(43,(62,66,67,71))];ML=[(0,83,.5),(.5,81,.25),(.75,79,.25),(1,81,1),(2,78,.5),(2.5,79,.5),(3,74,.7),(3.75,76,.25),(4,76,.35)]
for b in range(5):
    s=B3+b*q
    if s>ASK-.1:break
    ba,c=H[min(b,3)] if b<4 else (40,(64,67,71,76))
    if s<ASK-.05:
        kick(s,.7);hat(s+q/2,.3,18)
        for a in range(4):
            if s+a*q/4<ASK-.03:hat(s+a*q/4,.09)
        for a in(0,.5):I('slap_bass_1',ba+(12 if a else 0),q*.36,s+a*q,1.0,-.1,rel=.04)
        if b%2==1:snap(s,.5);put('m',nz(.1,900,3800,30),s,.3,.2)
        for a in(.25,.75):shot(s+a*q,c,.26,'electric_guitar_muted',.07)
        for m in c:I('string_ensemble_1',m,min(q*.92,ASK-.04-s),s,.22,(m-68)/10,rel=.05,att=.03)
for a,m,d in ML:
    s=B3+a*q
    if s<ASK-.05:
        for o in(0,-12):I('string_ensemble_1',m+o,min(q*d,ASK-.03-s),s,.4,.15,rel=.05,att=.015)
        I('glockenspiel',m,.2,s,.2,-.3)
for s in(B3+1.5*q,B3+3.5*q):shot(s,(64,67,71,76),.4,d=.12)
# Frage: alles weg, E-Piano allein
for i,(m,d) in enumerate(((64,.14),(67,.14),(71,.14),(69,.16),(74,.55))):I('electric_piano_1',m,d,ASK+.05+.17*i,.6,0,rel=.2)
I('electric_piano_1',50,.6,ASK+.75,.32,-.2,rel=.3)
# Wühlen
for i in range(9):I('pizzicato_strings',(57,60,64,60,58,61,65,61,59)[i],.08,SR_+.03+.118*i,.6+.02*i,(-.4,.4)[i%2],rel=.08);hat(SR_+.03+.118*i,.12)
for i in range(10):I('string_ensemble_1',59+2*i,.05,GRN-.36+.036*i,.12+.03*i,0,rel=.07)
# Teil 4: Soul in G, Schlag .46
q=(14.56-DOWN)/10;P4=[(43,(62,66,67,71)),(43,(62,67,71,74)),(48,(64,67,71,74)),(48,(64,67,72,76)),(47,(62,66,69,74)),(40,(62,67,71,76)),(45,(60,64,67,72)),(50,(60,66,69,74)),(43,(62,66,67,71)),(50,(60,66,69,74))]
shot(GRN,(67,71,74,79),.45,'brass_section',.34);I('vibraphone',83,.8,GRN,.45,.2,rel=.3);I('timpani',43,.4,GRN,.4)
M4=[(0,79,.6),(.66,83,.4),(1,86,1),(2,84,.6),(2.66,83,.4),(3,79,1),(4,81,.6),(4.66,83,.4),(5,79,1),(6,76,.6),(6.66,79,.4),(7,81,1),(8,83,.6),(8.66,86,.4),(9,84,1)]
for b,(ba,c) in enumerate(P4):
    s=DOWN+b*q;I('acoustic_bass',ba,q*.6,s,1.0,0,rel=.06);I('acoustic_bass',ba+7 if ba<45 else ba-5,q*.25,s+.66*q,.6,0,rel=.05)
    kick(s,.5 if b%2==0 else .25);hat(s,.1);hat(s+.66*q,.12)
    if b%2:snap(s,.32);put('m',nz(.1,900,3800,34),s,.2,.2)
    for m in c:I('electric_piano_1',m,q*.8,s,.27,-.3,rel=.08);I('string_ensemble_1',m,q*.95,s,.16,(m-68)/10,rel=.1,att=.05)
    shot(s+.66*q,c[1:],.16,'electric_guitar_muted',.07)
for a,m,d in M4:I('vibraphone',m,q*d,DOWN+a*q,.55,.2,rel=.15)
for a,ms in((3.66,(67,71,74)),(7.66,(66,69,74))):shot(DOWN+a*q,ms,.3,d=.12)
for m in(43,55,62,67,71,74,79):I('electric_piano_1',m,.5,14.56,.3,(m-62)/30,rel=.35)
I('vibraphone',83,.5,14.56,.4,.2,rel=.35);shot(14.56,(62,67,71),.2,d=.3)
# Effekte
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p,h=520):fx(thump(h,.07,36),t,g,p)
def creak(t,d,a,b,g,p=.4):fx(slide(a,b,d,.05),t,g,p)
creak(BOW+.1,.25,62,70,.3);tock(BOW+.6,.7,.4,300)
fx(swish(.3,400,3000,.8),B1-.32,.4,.3);bump_(B1,.6,110)
fx(swish(.4,250,2600,.9),B2-.4,.6,-.2);bump_(B2,1.1,62);bump_(B2+.4,.4,140)
for tt,g in((B2+.22,.5),(BONK,1.0),(BONK+.72,.45),(BONK+.98,.25)):tock(tt,g,-.2,760)
fx(slide(80,64,.18,.05),BONK+.02,.4,-.3)
fx(swish(.35,900,5000,.85),B3-.32,.45,.5)
for i in range(7):I('glockenspiel',88+(i*5)%9,.2,B3+.02+.04*i,.12,.4)
fx(swish(.5,1500,6500,.2),B3+.05,.35,0)
fx(slide(74,66,.3,.03),7.55,.3,.4)
creak(SR_,.16,58,69,.4)
for tt,p in((SR_+.2,-.4),(SR_+.45,.5),(SR_+.7,-.2)):fx(swish(.25,500,3200,.3),tt,.45,p);tock(tt,.4,p,420)
fx(slide(86,90,.12,.08),SR_+.3,.4,-.5);tock(9.35,.4,.6,330)
for i in range(6):fx(slide(76+2*i,82+2*i,.05,0),GRN+.02+.045*i,.26,-.3+.1*i)
bump_(DOWN,.55,120);fx(swish(.2,900,4800,.4),DOWN+.15,.4,-.3)
tock(12.6,.5,0,420);tock(TOCK,.9,.4,700);creak(TOCK+.02,.14,72,64,.3);tock(TOCK+.75,.35,-.1,760)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
