"""Ton für t158 (eigene Musik, FluidR3_GM, CC BY 3.0): Gavotte auf dem Cembalo reisst bei jeder geplatzten Blase ab und beginnt höher; Glasläufe wachsen mit der Blase; Spieluhr allein in der Stille; nach «Danke.» Gospel mit Klavier, Orgel, Chor und Klatschen. SF=<Samples> python3 snd.py -> m.wav, e.wav"""
import numpy as np,subprocess,os,functools
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=15.4;N=int(SR*(D+3));rng=np.random.default_rng(158);SF=os.environ.get('SF','../sf')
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
P1,P2,D1,D2,BANG,SIT,TINY,ASK,GRN,UPT=.62,2.75,4.72,5.12,5.72,6.05,6.35,7.45,8.35,8.75
HP=(10.3,10.95);LD=(10.8,11.45)
I=lambda i,m,d,t,g,p=0,**k:put('m',nt(i,m,d,**k),t,g,p)
def hat(t,g,d=60):put('m',nz(.06,3000,7500,d),t,g,.4)
def snap(t,g):put('m',nz(.11,900,4500,32),t,g,.15)
def kick(t,g):put('m',thump(62,.2,16),t,g)
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)



def snare(t,g,d=38):put('m',nz(.1,900,5200,d),t,g,.1)

# Hotel: steife Gavotte auf dem Cembalo. Bei jedem Platzen reisst sie ab, danach beginnt sie höher
S=.165
GA=[76,79,84,83,81,79,77,None,74,77,83,81,79,77,76,None];GB=[(48,(64,67)),(53,(65,69)),(43,(62,65)),(48,(64,67))]
def gav(t0,t1,k,g=1):
    n=0
    while t0+n*S<t1-.02:
        t=t0+n*S;q=n%4;r,ch=GB[(n//4)%4]
        if q%2==0:I('pizzicato_strings',r+k+(12 if q else 0),.14,t,.5*g,-.1,rel=.1)
        else:
            for x in ch:I('harpsichord',x+k,.1,t,.2*g,-.3,rel=.08)
        m=GA[n%16]
        if m:I('harpsichord',m+k,S*.95,t,.42*g,.25,rel=.1)
        n+=1
gav(0,P1,0);gav(1.18,P2,2);gav(3.12,BANG-.2,4,1.0)
# Blasen: Glasläufe nach oben, je grösser desto länger und tiefer im Start
for j in range(5):I('celesta',84+(0,4,7,12,16)[j],.25,.02+.09*j,.34,.3-.12*j,rel=.3)
for j in range(6):I('celesta',79+(0,4,7,12,16,19)[j],.25,1.45+.085*j,.36,.4-.1*j,rel=.3)
for j in range(11):I('celesta',69+(0,2,4,7,9,12,14,16,19,21,24)[j],.25,3.47+.078*j,.3+.02*j,.4-.05*j,rel=.3)
for j in range(9):I('timpani',43,.12,3.5+.1*j,.12+.035*j,rel=.1)
for t,k in((P1,0),(P2,2)):
    for x in(60,61,66):I('pizzicato_strings',x+k,.1,t,.5,rel=.1)
for t in(D1,D2):I('bassoon',46,.16,t,.6,-.1,rel=.06);I('bassoon',52,.12,t+.13,.45,-.1,rel=.06)
for j in range(6):I('viola',62+j,.08,D2+.22+.055*j,.3+.05*j,.1,rel=.04)
# Knall, dann Stille
for x in(31,38,43):I('tuba',x,.35,BANG,.6,rel=.2)
for x in(50,56,61):I('trombone',x,.25,BANG,.4,.1,rel=.15)
I('timpani',38,.8,BANG,1.0,rel=.4)
I('bassoon',43,.2,SIT,.6,-.4,rel=.08);I('bassoon',38,.3,SIT+.2,.5,-.4,rel=.12)
for j,(t,m) in enumerate(((6.42,88),(6.62,86),(6.82,84),(7.02,81),(7.22,79))):I('music_box',m,.5,t,.62,.2-.08*j,rel=.4)
I('viola',57,1.15,6.55,.26,-.2,rel=.2,att=.2);I('viola',60,.6,7.45,.3,-.2,rel=.2,att=.1)
for j,m in enumerate((67,72,76)):I('music_box',m,.4,7.9+.14*j,.6,0,rel=.4)
# «Danke.»: Gospel mit Klavier, Orgel, Chor und Klatschen, erst Klavier allein, ab dem Aufstehen voll
S=60/126/3;t0=GRN+.02;n=0
CH=[(41,(60,65,69)),(41,(63,65,69)),(46,(62,65,70)),(47,(62,65,68)),(48,(60,65,69)),(48,(60,64,70)),(41,(60,65,69)),(48,(60,64,70))]
LE=[(0,77,2),(2,79,1),(3,81,3),(8,79,1),(9,77,2),(11,74,1),(12,77,3),(15,74,2),(17,72,1),(18,72,2),(20,74,1),(21,77,3),(24,81,2),(26,79,1),(27,77,2),(29,79,1),(30,81,3),(35,84,1),(36,84,3),(39,82,2),(41,79,1),(42,77,5)]
while t0+n*S<14.3:
    t=t0+n*S;r,ch=CH[(n//6)%8];q=n%6;full=t>UPT+.12
    if q in(0,3):I('electric_bass_finger',r if q==0 else r+7 if r<45 else r-5,S*2.6,t,.62 if full else .35,0,rel=.06)
    if q==5:I('electric_bass_finger',r+2,S*.8,t,.35,0,rel=.05)
    for x in ch:I('acoustic_grand_piano',x,S*(1.6 if q%3==0 else .8),t,(.3,.0,.24)[q%3],-.3,rel=.08)
    if q%3==0:kick(t,.36 if full and q==0 else .16)
    if full:
        put('m',nz(.05,5000,9000,55),t,.09 if q%3 else .13,.4)
        if q==3:
            for d,g in((0,.34),(.011,.26),(.024,.2)):put('m',nz(.09,900,3600,42),t+d,g,.2)
            snare(t,.16)
        if q==0:
            for x in ch:I('drawbar_organ',x,S*5.6,t,.11,.35,rel=.1,att=.03);I('choir_aahs',x+12,S*5.4,t,.2,-.15,rel=.15,att=.05)
    for a,m,d in LE:
        if a==n%48:I('acoustic_grand_piano',m,S*d*.95,t,.5,.2,rel=.12)
    n+=1
t=t0+n*S
for x in(53,60,65,69,77):I('acoustic_grand_piano',x,.9,t,.36,0,rel=.5)
for x in(65,69,72):I('choir_aahs',x,.8,t,.24,0,rel=.4,att=.04)
I('electric_bass_finger',41,.9,t,.6,rel=.3);kick(t,.4)
for a in(GRN,)+LD:
    for j,x in enumerate((77,81,84,89)):I('glockenspiel',x,.3,a+.035*j,.32,.1,rel=.3)
# Effekte
def plop(t,h0,h1,d,g,p=0):
    u=T(d);h=h0+(h1-h0)*(u/d)**.6;fx(np.sin(2*np.pi*np.cumsum(h)/SR)*np.exp(-u*9/d*.5)*np.minimum(1,u/.004)*np.clip((d-u)/.02,0,1),t,g,p)
plop(P1,420,1500,.09,.8,-.1);fx(nz(.12,1500,6000,30),P1,.3);plop(P2,300,1200,.11,1.0);fx(nz(.18,1200,5500,22),P2,.45)
for t0,d,g in((1.42,.5,.22),(3.47,.85,.34)):fx(swish(d,300,2200,.7),t0,g,.4);fx(slide(58,74,d,.02),t0,.12,.4)
for t0 in(1.08,3.08):fx(swish(.32,800,4500,.8),t0,.2,.5)
for t0,g in((D1,.8),(D2,1.0)):fx(slide(50,62,.3,.12),t0,.5*g);plop(t0,180,120,.18,.8*g)
fx(swish(.4,300,2500,.9),D2+.2,.35,-.3)
fx(thump(75,.45,9),BANG,1.5);fx(nz(.7,300,5000,7),BANG,.9);plop(BANG,220,900,.16,1.0);fx(swish(.6,600,4500,.2),BANG+.05,.6)
fx(thump(95,.3,13),SIT,1.1,-.5)
for j in range(9):fx(nz(.08,250,1500,35),BANG+.55+.06*j,.2,(-1)**j*.4)
for t0 in(6.55,6.72):plop(t0,900,700,.04,.25)
plop(TINY+.05,1300,1700,.08,.22,.2);fx(slide(90,84,.35,.03),7.15,.09,.1)
plop(GRN,350,900,.14,.9,-.2);fx(thump(190,.2,16),GRN+.02,.8,-.2);fx(slide(60,79,.3,.02),UPT+.1,.35,-.2)
for t0 in HP:fx(swish(.28,400,2500,.5),t0,.22,-.2)
for t0 in LD:fx(thump(130,.22,15),t0,.9,-.1);fx(slide(57,64,.18,.08),t0,.3,-.1)
plop(12.4,500,800,.08,.4)
rt=T(1.1)
for k in 'me':
    for j in(0,1):
        ir=np.random.default_rng(j+3).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,5000],'band');ir/=np.sqrt((ir**2).sum());B[k][j]=B[k][j]+.17*fftconvolve(B[k][j],ir)[:N]
    m=np.stack(B[k],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*(2.6 if k=='m' else 1.2));m[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]**1.5;m[:200]*=np.linspace(0,1,200)[:,None]
    wavfile.write(k+'.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
