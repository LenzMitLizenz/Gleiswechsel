"""Ton für t178 (eigene Musik, FluidR3_GM, CC BY 3.0): Reggae mit Orgel, E-Bass und Mundharmonika; mit jedem Tier wird er tiefer und schwerer, unter dem Haufen bleibt nur ein müder Bass; rechts zur selben Zeit derselbe Groove, leicht und ruhig; ab Grün mit Posaune, Trompete und Kalimba. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.8;N=int(SR*(D+3));rng=np.random.default_rng(178);SF=os.environ.get('SF','../sf')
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

B1,B2,B3,TJ,PAN,ASK,GRN,INB,GO,END,FNG,OFF,STD,BTN,GAG=1.05,2.1,3.25,5.75,6.45,7.0,8.6,9.35,9.6,10.85,11.35,11.75,12.5,12.9,13.55
PIL=[4.15,4.33,4.5,4.67,4.84,5.0]
def bump_(t,g,h=75):fx(thump(h,.35,11),t,g);fx(nz(.12,300,2600,30),t,g*.7)
def tock(t,g,p=0,h=520):fx(thump(h,.07,36),t,g,p)
CH=[(48,(64,67,72)),(45,(64,69,72)),(41,(65,69,72)),(43,(62,67,71))]
def reggae(s0,s1,q,ch,mel,g=1,tr=0,full=False,lead='harmonica'):
    # q = Viertel; Orgel und Gitarre auf 2 und 4 (Nachschlag), Bass singt
    t=s0;k=0
    while t<s1-.05:
        b,c=ch[(k//2)%len(ch)]
        for a,o,d in(((0,0,.55),(.75,7,.2)) if k%2==0 else ((.0,12,.3),(.5,7,.3))):
            if t+a*q<s1-.05:I('electric_bass_finger',b+tr+(o if b+o<56 else o-12),q*d,t+a*q,.85*g,-.05,rel=.08)
        for m in c:
            if t+.5*q<s1-.05:I('drawbar_organ',m+tr,q*.22,t+.5*q,.3*g,-.35,rel=.04);I('electric_guitar_muted',m+tr,q*.15,t+.5*q,.3*g,.4,rel=.04)
        if k%2==1:kick(t,.4*g);snap(t,.26*g)
        for a in((0,.5) if not full else(0,.25,.5,.75)):hat(t+a*q,.08*g)
        t+=q;k+=1
    for a,m,d in mel:
        if s0+a*q<s1-.04:
            I(lead,m+tr,min(q*d,s1-s0-a*q),s0+a*q,.5*g,.2,rel=.08)
            if full:I('kalimba',m+12+tr,q*.5,s0+a*q,.5*g,.4,rel=.15)
MEL=[(0,76,.5),(.5,79,.5),(1,84,.8),(2,81,.5),(2.5,79,.45),(3,76,.8),(4,77,.5),(4.5,79,.45),(5,81,.8),(6,79,.5),(6.5,77,.45),(7,74,.8)]
reggae(0,B2-.04,.42,CH,MEL)
reggae(B2+.05,B3-.12,.46,[(43,(62,65,71)),(41,(60,65,69))],[(0,74,.5),(.5,71,.4),(1,74,.5),(1.5,71,.4)],.95,tr=-2)
for t0,m in((B1,72),(B2,69),(B3+.3,62)):
    for i,d in enumerate((0,4,7)):I('kalimba',m+d,.2,t0+.03*i,.6,.3,rel=.3)
I('tuba',34,.7,B3,1,0,rel=.4);I('trombone',46,.4,B3,.5,.3,rel=.2);I('trombone',40,.4,B3,.5,-.3,rel=.2);I('timpani',36,.6,B3,.8,0,rel=.4)
for i,p in enumerate(PIL):
    I('xylophone',84-3*i,.1,p,.5,-.5+.2*i,rel=.1);I('tuba',43-i,.13,p,.6,0,rel=.05)
    for m in(60,63,66):I('drawbar_organ',m-i,.12,p,.24,.1,rel=.05)
for i,(m,d) in enumerate(((43,.3),(41,.3),(39,.5))):I('electric_bass_finger',m,d,5.22+.24*i,.7,0,rel=.2)
I('harmonica',62,.18,5.24,.35,.2,rel=.1);I('harmonica',61,.4,5.46,.35,.2,rel=.15)
I('kalimba',79,.2,TJ,.6,.4,rel=.3);I('kalimba',78,.3,TJ+.14,.5,.4,rel=.3)
for i in range(8):I('electric_guitar_muted',60+[0,4,7,12,16,19,24,28][i],.07,PAN+.02+.06*i,.4,-.5+.14*i,rel=.06)
# rechts: ruhig und leicht
reggae(ASK,GRN-.04,.4,CH,[(0,79,.5),(.5,81,.4),(1,84,.8),(2,83,.4),(2.5,81,.4),(3,79,.9)],.9,lead='flute')
q=(END-GRN-.02)/6
reggae(GRN,END,q,CH,[(0,84,.45),(.5,83,.4),(1,84,.8),(2,88,.45),(2.5,86,.4),(3,84,.8),(4,81,.45),(4.5,84,.4),(5,86,.9)],1,full=True)
for a,ms in((1.5,(64,67)),(1.75,(64,67)),(3.5,(65,69)),(5.5,(65,71))):
    for m in ms:I('trombone',m-5,.09,GRN+a*q,.38,.3,rel=.05);I('trumpet',m+5,.09,GRN+a*q,.3,-.3,rel=.05)
# links: Moment, alles bleibt stehen
for m in(60,64,67,71):I('drawbar_organ',m,.36,END+.05,.24,-.1,rel=.12)
I('electric_bass_finger',43,.35,END+.05,.7,0,rel=.1)
for i,m in enumerate((67,72,76)):I('kalimba',m,.2,FNG+.07*i,.8,-.3,rel=.3)
for i in range(8):I('xylophone',72+[0,2,4,5,7,9,11,12][i],.06,OFF+.05+.045*i,.45,-.6+.06*i,rel=.06)
q=(15.05-12.17)/8
reggae(12.17,15.03,q,CH,MEL,1,full=True)
for a,ms in((1.5,(64,67)),(1.75,(64,67)),(3.5,(64,69)),(5.5,(65,69)),(5.75,(65,69)),(7.5,(62,67))):
    for m in ms:I('trombone',m-5,.09,12.17+a*q,.38,.3,rel=.05);I('trumpet',m+5,.09,12.17+a*q,.3,-.3,rel=.05)
for m in(60,64,67,72):I('drawbar_organ',m,.3,15.05,.3,(m-66)/20,rel=.15)
I('electric_bass_finger',36,.4,15.05,.9,0,rel=.2);I('kalimba',84,.3,15.05,.6,.2,rel=.4);kick(15.05,.5)
# Effekte
def quak(t,g,p=0,m=70):fx(slide(m,m+4,.07,.08),t,g,p);fx(slide(m+3,m-2,.09,.08),t+.08,g,p)
fx(slide(62,76,.22,.01),B1-.28,.35,-.4);bump_(B1,.4,130);quak(B1+.25,.22,-.1)
fx(slide(62,79,.24,.01),B2-.32,.35,.4);bump_(B2,.5,110);quak(B2+.3,.22,.1,73)
fx(slide(88,58,.4,0),B3-.42,.45);bump_(B3,1.35,48);fx(nz(.5,400,3800,8),B3,.8)
fx(slide(46,41,.35,.06),B3+.45,.5,-.2)
for i,p in enumerate(PIL):fx(slide(80,66,.2,.02),p-.24,.2,(-1)**i*.6);bump_(p,.4,140-8*i)
fx(slide(90,74,.3,0),5.22,.2);tock(5.62,.5,0,700);tock(5.87,.3,0,760)
fx(swish(.6,300,2600,.5),PAN,.7,.2)
for i in range(4):quak(ASK+.1+.2*i,.12,.5-.3*i,68+2*i)
fx(swish(.25,500,3000,.7),GRN-.12,.5,.3);bump_(GRN+.22,.45,150);tock(GRN+.24,.5,.2,1150)
fx(slide(66,82,.28,.01),INB-.35,.35,.3);bump_(INB,.4,160);quak(INB+.15,.25,.3,74)
for i in range(9):tock(GO+.1+.11*i,.22,.2+.08*i,600+90*(i%2))
fx(slide(46,43,.25,.06),GO+.15,.35,.5)
for i in range(7):fx(slide(80-2*i,68-2*i,.18,.01),OFF+.05+.045*i,.18,-.3);tock(OFF+.47+.045*i,.35,-.4,480+50*(i%3))
bump_(OFF+.42,.9,60)
for i in range(8):tock(12.3+.09*i,.2,-.6-.04*i,600+90*(i%2))
tock(BTN,.5,0,420)
fx(slide(92,76,.35,0),GAG,.3,-.3)
for i in range(6):fx(swish(.07,600,2500,.5),GAG+.42+.1*i,.35,-.3)
quak(GAG+.6,.25,-.3,76);fx(slide(74,94,.45,0),GAG+1.02,.28,-.3)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
