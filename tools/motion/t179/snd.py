"""Ton für t179 (eigene Musik, FluidR3_GM, CC BY 3.0): gepfiffenes Wanderlied, jeder Fahrgast ist ein Instrument (Panflöte Buch, Glockenspiel Münze, Tuba und Fagott Herz, Okarina Tasse). Wer aussteigt, fehlt in der Band; am Schluss läuft das Glockenspiel wie die Münze einen Schritt hinterher. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.0;N=int(SR*(D+3));rng=np.random.default_rng(179);SF=os.environ.get('SF','../sf')
T=lambda d:np.arange(int(SR*d))/SR;flt=lambda x,c,k='low':sosfilt(butter(2,c,k,fs=SR,output='sos'),x);f=lambda m:440*2**((m-69)/12)
NN={0:'C',3:'Eb',6:'Gb',9:'A'}
@functools.lru_cache(None)
def raw(i,n):
    p=f'{SF}/{i}-{NN[n%12]}{n//12-1}.mp3';x=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {p} -ac 1 -ar {SR} -f f32le -',shell=True,capture_output=True,check=True).stdout,np.float32)
    k=np.argmax(np.abs(x)>.02*np.abs(x).max());return x[max(0,k-60):]/np.abs(x).max()
@functools.lru_cache(None)
def ok(i,n):
    p=f'{SF}/{i}-{NN[n%12]}{n//12-1}.mp3';x=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {p} -ac 1 -ar {SR} -f f32le -',shell=True,capture_output=True).stdout,np.float32);return len(x)>0 and np.abs(x).max()>.001
def nt(i,m,d,rel=.09,att=.008):
    b=min((q for q in range(36,96) if q%12 in NN and ok(i,q)),key=lambda q:abs(q-m));x=raw(i,b);r=2**((m-b)/12);n=min(int(SR*(d+rel)),int(len(x)/r)-2);y=np.interp(np.arange(n)*r,np.arange(len(x)),x)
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


T1,T2,STK,T3,STOP,SLD,ASK,GRN,BK,HT,GO,BTN,CO=1.4,2.45,3.45,4.4,5.2,5.45,8.1,8.85,9.85,10.8,11.55,12.3,12.6
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p=0,h=520):fx(thump(h,.07,36),t,g,p)

# Wanderlied: der Fahrer pfeift, jeder Fahrgast ist ein Instrument. Panflöte = Buch, Glockenspiel = Münze, Tuba und Fagott = Herz, Okarina = Tasse
CH=[(48,(64,67,72)),(48,(64,67,72)),(43,(62,67,71)),(48,(64,67,72)),(41,(65,69,72)),(48,(64,67,72)),(43,(62,65,71)),(48,(64,67,72))]
MEL=[(0,79,.9),(1,76,.45),(1.5,79,.45),(2,84,.9),(3,83,.45),(3.5,81,.45),(4,79,.9),(5,77,.45),(5.5,74,.45),(6,76,1.6),(8,81,.9),(9,81,.45),(9.5,83,.45),(10,84,.9),(11,79,.9),(12,77,.45),(12.5,79,.45),(13,77,.45),(13.5,74,.45),(14,72,1.6)]
def band(s0,s1,q,k0,on,g=1,late=0):
    k=0
    while s0+k*q<s1-.04:
        t=s0+k*q;K=k0+k;b,c=CH[(K//2)%8]
        if 'tuba' in on:I('tuba',b-12 if K%2==0 else b-5,q*.5,t,.75*g,-.1,rel=.07);I('bassoon',b if K%2==0 else b+7,q*.4,t,.35*g,-.2,rel=.06)
        I('acoustic_bass',b if K%2==0 else b-5,q*.8,t,.5*g,0,rel=.1)
        if t+q*.5<s1-.03:
            for m in c:I('dulcimer',m,q*.35,t+q*.5,.26*g,-.3,rel=.08);I('banjo',m,q*.3,t+q*.5,.16*g,.35,rel=.05)
        hat(t+q*.5,.07*g);
        if K%2==0:kick(t,.3*g)
        else:snap(t,.16*g)
        if 'pan' in on:
            for a,n in((0,c[1]),(.5,c[2])):
                if t+a*q<s1-.05:I('pan_flute',n+(12 if n<72 else 0),q*.42,t+a*q,.33*g,.45,rel=.06)
        if 'glock' in on:
            for a,n in((0,c[2]),(.5,c[0]+12)):
                if t+(a+late)*q<s1-.05:I('glockenspiel',n+12 if n<76 else n,q*.4,t+(a+late)*q,.3*g,.6,rel=.2)
        k+=1
    for a,m,d in MEL:
        t=s0+(a-k0%16)*q
        if s0-.01<=t<s1-.05:I('whistle',m+0,min(q*d,s1-t),t,.62*g,.1,rel=.07,att=.02)
q=.35
band(0,T1,q,0,('tuba','pan','glock'))
for i in range(8):I('pan_flute',72+[0,2,4,5,7,9,11,12][i],.09,T1+.02+.055*i,.45,.1-.12*i,rel=.06)
band(T1,T2,q,4,('tuba','glock'))
for i in range(6):I('glockenspiel',96-[0,3,5,8,10,12][i],.1,T2+.02+.06*i,.45,-.1*i,rel=.2)
band(T2,STK,q,7,('tuba',))
# das Herz klemmt: Tuba zieht sich hoch
for i in range(9):I('tuba',36+i,.09,STK+.03+.1*i,.4+.05*i,-.3,rel=.03);I('bassoon',48+i,.07,STK+.03+.1*i,.25+.03*i,-.3,rel=.03)
for i in range(4):I('whistle',79+i%2,.1,STK+.1+.22*i,.3,.2,rel=.06,att=.02)
for m in(36,43,48):I('tuba',m,.45,T3,.75,-.3,rel=.3)
for i in range(7):I('dulcimer',84-3*i,.1,T3+.04+.06*i,.4,-.4+.1*i,rel=.15)
# Stille: Pfeifen verliert den Faden, die Tasse ist gut gelaunt
for a,m,d in((4.95,79,.28),(5.28,76,.28),(5.62,74,.55)):I('whistle',m,d,a,.5,.25,rel=.2,att=.03);I('acoustic_bass',m-36,d,a,.35,0,rel=.2)
for a,m,d in((6.3,72,.13),(6.47,76,.13),(6.64,79,.13),(6.81,84,.3)):I('ocarina',m,d,a,.62,-.2,rel=.08)
for m in(48,55,60,63):I('dulcimer',m,.9,7.1,.3,(m-55)/20,rel=.4)
I('acoustic_bass',36,.7,7.1,.5,0,rel=.3)
for a,m,d in((7.5,72,.12),(7.66,72,.2)):I('ocarina',m,d,a,.4,-.2,rel=.08)
# Frage
for m in(48,55,59,62):I('dulcimer',m,.4,7.66,.34,(m-55)/20,rel=.4)
I('acoustic_bass',43,.4,7.7,.4,0,rel=.3);I('clarinet',65,.2,7.86,.35,.15,rel=.12,att=.03)
for a,m,d in((0,67,.22),(.24,72,.22),(.48,74,.3)):I('clarinet',m,d,ASK+a,.6,.15,rel=.1,att=.02)
for m in(43,55,62,65):I('dulcimer',m,.6,ASK,.3,(m-55)/20,rel=.3)
I('acoustic_bass',43,.6,ASK,.4,0,rel=.2)
for i,m in enumerate((60,64,67,72,76)):I('dulcimer',m,.4,GRN+.03*i,.5,-.4+.2*i,rel=.4)
I('acoustic_bass',36,.4,GRN,.8,0,rel=.2);I('clarinet',76,.45,GRN,.5,.1,rel=.15)
for i in range(10):I('pan_flute',67+[0,2,4,5,7,9,10,12,14,17][i],.07,9.22+.063*i,.3+.02*i,-.6+.08*i,rel=.05)
q2=(GO-BK)/5
band(BK,GO,q2,3,('pan',),.95);
for i in range(3):I('tuba',43-i*0+[0,2,5][i],.12,9.95+.2*i,.6,-.5+.1*i,rel=.06)
for m in(36,43,48,52):I('tuba' if m<50 else 'bassoon',m,.4,HT,.6,-.3,rel=.25)
band(HT+.02,GO,q2,6,('tuba',),.5)
q3=(14.62-GO)/9
band(GO,CO-.02,q3,7,('tuba','pan'),1)
kx=int(round((CO-GO)/q3));band(GO+kx*q3,14.6,q3,7+kx,('tuba','pan','glock'),1,late=.25)
for m in(48,60,64,67,72,79):I('dulcimer',m,.3,14.62,.4,(m-64)/20,rel=.3)
I('tuba',36,.3,14.62,.8,0,rel=.2);I('whistle',84,.25,14.62,.5,.1,rel=.15);kick(14.62,.4)
# Effekte
for i in range(9):fx(swish(.05,900,3500,.5),T1+.05+.105*i,.3,-.1*i)
fx(slide(70,88,.3,.01),T1-.02,.3);tock(T1+.05,.4,.1,700)
fx(slide(80,92,.12,0),T2,.25);bump_(T2+.36,.6,150);fx(nt('glockenspiel',96,.4,.1),T2+.36,.6,-.2);tock(T2+.05,.4,.1,620)
for i in range(6):fx(nz(.05,500,2600,40),T2+.75+.09*i,.2-.02*i,-.5-.05*i)
for i in range(6):fx(slide(50+2*i,53+2*i,.09,.06),STK+.12+.13*i,.28,-.4)
fx(slide(55,86,.22,0),T3-.02,.6,-.3);bump_(T3,1.0,70);tock(T3+.02,.4,.1,540)
bump_(T3+.42,1.0,62);fx(slide(66,82,.2,.02),T3+.6,.2,-.6);bump_(T3+.6,.5,95)
fx(slide(84,76,.45,.03),4.62,.13,.3)
fx(swish(.6,500,2600,.5),SLD+.05,.4,0);tock(SLD+.75,.6,.2,980)
for i in range(4):tock(SLD+.85+.09*i,.25-.05*i,.2,1000)
tock(6.6,.18,.2,1500);tock(6.84,.18,.2,1500)
bump_(GRN,.6,140);fx(swish(.3,500,3000,.6),GRN,.45,-.3);tock(GRN+.3,.6,-.4,400);tock(GRN+.02,.6,-.3,1200)
for i in range(9):fx(swish(.05,900,3500,.5),9.0+.09*i,.28,-.8+.08*i)
bump_(BK,.5,150);tock(BK+.02,.4,.1,760)
for a in(9.92,10.08,10.24,10.4):bump_(a,.28,120)
fx(slide(62,78,.25,.01),HT-.38,.3,-.4);bump_(HT,1.0,66);tock(HT+.02,.4,.1,840)
fx(slide(40,52,.6,.05),GO-.05,.3);fx(swish(.5,300,2200,.5),GO,.5,.2)
tock(BTN,.5,0,420)
k=np.arange(6)*np.pi/7.5
for a in k:
    if CO+a<14.8 and a>.1:bump_(CO+a,.32,170);fx(nt('glockenspiel',91,.2,.1),CO+a,.25,-.7)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
