"""Ton für t148 (eigene Musik, FluidR3_GM, CC BY 3.0): Harfe und Tusch versprechen dreimal dasselbe, die Tuba plumpst dreimal gleich, Stille mit Kalimba, dann Ska mit Bläsern und Orgel. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.2;N=int(SR*(D+3));rng=np.random.default_rng(148);SF=os.environ.get('SF','../sf')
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
LID,HOP,JOB,M1,M2,M3,LAND,BLOW,ASK,DROP,OPEN,LEAP,JOIN,EAT=.45,1.9,3.55,4.25,5.15,6.05,6.8,7.25,7.8,8.4,8.9,10.15,10.7,11.6
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
BR=('trumpet','tenor_sax','trombone')
def brass(ch,d,t,g):[I(i,x,d,t,g,p,rel=.07,att=.012) for i,x,p in zip(BR,ch,(.3,0,-.3))]
def hat(t,g):put('m',nz(.05,3000,7500,60),t,g,.4)
def snare(t,g):put('m',nz(.12,700,6000,28),t,g,.1)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def skank(ch,t,g,d=.09):[I('drawbar_organ',x,d,t,g,-.3,rel=.03) for x in ch]
# Vorfreude: Harfe rollt hoch, Deckel auf, Tusch, dann zu dünn: nur Kalimba und Bass
for k,m in enumerate((55,60,64,67,72,76)):I('orchestral_harp',m,.5,.02+k*.07,.3+.03*k,-.3+.12*k,rel=.3)
brass((76,67,60),.2,LID,.32);I('electric_bass_finger',36,.35,LID,.6)
t=.98;c=0;q=.21;KL=[72,None,76,None,79,None,76,74,None,None,71,None]
while t<JOB-.5:
    if c%4==0:I('electric_bass_finger',(36,43,41,43)[(c//4)%4],q*1.6,t,.55)
    if c%2==1:skank((64,67) if c<8 else (62,65),t,.12);hat(t,.05)
    m=KL[c%12]
    if m:I('kalimba',m,.5,t,.5,.25,rel=.3)
    t+=q;c+=1
# Schachtel schütteln: Kalimba fällt
for k,m in enumerate((76,72,69,64)):I('kalimba',m,.4,2.95+k*.1,.42,.2,rel=.3)
# Im Job: dreimal derselbe Tusch, dreimal derselbe müde Plumps, jedes Mal tiefer
for k,(a,o,z) in enumerate(((JOB,M1,M2-.38),(M2-.36,M2,M3-.38),(M3-.36,M3,M3+.3))):
    tr=-k*2
    n=5 if k==0 else 4
    for j in range(n):I('orchestral_harp',60+tr+(0,4,7,12,16)[j],.4,a+.12+j*(o-a-.16)/n,.34,-.2+.1*j,rel=.3)
    if k==0:brass((72,64,60),.12,a+.05,.26);kick(a+.05,.4)
    brass((79+tr,72+tr,64+tr),.13,o,.36);kick(o,.45);snare(o,.2)
    if k<2:
        I('trombone',55+tr,.17,o+.27,.34,-.2);I('trombone',54+tr,.17,o+.43,.34,-.2);I('tuba',41+tr,.3,o+.59,.7,-.1,rel=.12)
put('m',slide(94,58,LAND-M3-.12,.012)*np.linspace(.4,1,int(SR*(LAND-M3-.12))),M3+.1,.13,.1)
for x in(29+12,48,53):I('tuba' if x<48 else 'trombone',x,.35,LAND,.5)
kick(LAND,.8);snare(LAND,.45)
# Stille: Kalimba allein
for m,t,g in((72,LAND+.62,.34),(71,LAND+.86,.26)):I('kalimba',m,.6,t,g,.25,rel=.3)
# Frage: Saxofon fragt, Bass läuft
for k,m in enumerate((60,62,64,67,69,71)):I('tenor_sax',m,.13,ASK+.03+k*.155,.36,0,rel=.05)
for k,m in enumerate((43,45,47,48,50,52,53,55)):I('electric_bass_finger',m-12 if m>50 else m,.12,ASK+k*.1375,.5);k%2 and hat(ASK+k*.1375,.08)
# Ska in C ab dem Aufklappen
s8=(JOIN-OPEN)/10/1.0;CH=((36,(64,67,72)),(33+12,(64,69,72)),(41,(65,69,72)),(43,(65,67,71)))
RF=[(0,79),(1,79),(3,76),(5,79),(6,81),(8,81),(9,79),(11,76),(13,72),(14,74),(16,77),(17,77),(19,74),(21,77),(22,79),(24,79),(25,81),(27,83),(29,79),(30,83)]
i=0
while OPEN+i*s8<14.3:
    t=OPEN+i*s8;b,ch=CH[(i//8)%4]
    I('electric_bass_finger',(b,b+7,b+12,b+7,b,b+4,b+7,b+4)[i%8] if i%2==0 or i%8==7 else b,s8*.9,t,.5 if i%2==0 else .22)
    if i%2:skank(ch,t,.17);hat(t,.1)
    if i%4==0:kick(t,.5)
    if i%4==2:snare(t,.26)
    for a,m in RF:
        if a==i%32:brass((m,m-(3 if m not in(79,74)else 5),m-12),s8*(1.5 if a%8 in(6,3)else .8),t,.24)
    i+=1
brass((84,76,67),.5,OPEN+i*s8,.3);I('electric_bass_finger',36,.6,OPEN+i*s8,.6);skank((64,67,72),OPEN+i*s8,.2,.5);kick(OPEN+i*s8,.6);snare(OPEN+i*s8,.25)
brass((88,79,72),.16,JOIN,.2)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
def wood(t,h,g,p=0):fx(thump(h,.12,30),t,g,p)
for k in range(5):fx(nz(.07,900,3500,40),.03+k*.08,.14)
fx(swish(.35,600,4000,.3),LID,.4);fx(slide(66,84,.2,0),LID+.1,.22,-.2);fx(thump(120,.2,18),1.2,.5,.4)
for k in range(2):fx(slide(86,90,.1,0),.95+k*.28,.12,-.2)
fx(swish(.25,500,2500,.5),HOP,.18,-.4);fx(thump(190,.15,22),HOP+.32,.5,-.5)
for k in range(9):fx(nz(.06,500,3500,45),2.2+k*.1,.26,.1)
wood(2.8,420,.35);wood(3.32,150,.4)
for a in(JOB+.1,M2-.13,M3-.13):fx(thump(95,.3,14),a,.75);fx(nz(.08,500,3000,40),a,.25)
for a in(M1,M2,M3):fx(swish(.4,500,4500,.2),a,.4);fx(slide(50,74,.25,.06),a,.22)
for a in(M2-.2,M3-.2):fx(swish(.3,400,2500,.5),a,.18);wood(a+.32,240,.4)
fx(thump(70,.5,9),LAND,1.0);fx(nz(.4,400,3500,10),LAND,.4)
fx(swish(.3,800,5000,.3),BLOW,.4)
fx(swish(.45,500,4000,.3),ASK,.3,-.5);fx(thump(80,.35,12),DROP,.85);fx(nz(.08,500,3000,40),DROP,.3)
fx(swish(.4,500,5000,.3),OPEN,.45)
for k in range(4):fx(thump(170+k*30,.14,24),OPEN+.33+k*.04,.4,-.3+.2*k);fx(slide(72+k*3,79+k*3,.12,0),OPEN+.15+k*.09,.13,.2)
fx(swish(.5,500,3500,.6),LEAP,.3,-.2);fx(thump(85,.4,12),JOIN,.9);fx(nz(.15,700,4500,22),JOIN,.4)
for a in(12.75,13.2):fx(nz(.07,900,4500,38),a,.3,-.3)
fx(thump(170,.2,18),12.2,.45,.1);fx(nz(.08,900,4000,40),12.2,.3,.1)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
