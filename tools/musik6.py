"""Gleiswechsel Musik, zweite Generation (28.12.2026): die Musik erzählt den Witz mit.
Eigene Kompositionen, Instrumente FluidR3_GM (CC BY 3.0). Aufruf: python3 musik6.py a|b|c -> mn_<x>.wav"""
import sys,os,glob,subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;SF=os.path.join(os.path.dirname(os.path.abspath(__file__)),'sf');NM={'C':0,'Eb':3,'Gb':6,'A':9};_c={};rng=np.random.default_rng(7)
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(SR*d))/SR
def load(i):
    if i not in _c:
        d={}
        for p in glob.glob(f'{SF}/{i}/*.mp3'):
            b=os.path.basename(p)[:-4];x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
            pk=np.abs(x).max() if len(x) else 0
            if pk>.004:nz=np.nonzero(np.abs(x)>.02*pk)[0];y=x[nz[0]:];d[12*(int(b[-1])+1)+NM[b[:-1]]]=y/np.sqrt((y[:SR//3]**2).mean()+1e-9)*.12
        _c[i]=d
    return _c[i]
class Song:
    def __init__(s,D):s.D=D;s.N=int(SR*(D+3));s.L=np.zeros(s.N);s.R=np.zeros(s.N)
    def put(s,x,at,g=1,pan=0):
        i=int(max(0,at)*SR);j=min(s.N,i+len(x))
        if j>i:s.L[i:j]+=x[:j-i]*g*np.cos((pan+1)*np.pi/4);s.R[i:j]+=x[:j-i]*g*np.sin((pan+1)*np.pi/4)
    def n(s,ins,m,at,d=.4,g=1,pan=0,rel=.12):
        b=load(ins);k=min(b,key=lambda q:abs(q-m));x=b[k];n=int(SR*(d+rel));o=np.interp(np.arange(n)*2**((m-k)/12),np.arange(len(x)),x,right=0.)
        a=int(.006*SR);o[:a]*=np.linspace(0,1,a);r=int(rel*SR);o[-r:]*=np.linspace(1,0,r)**2;s.put(o,at+rng.normal(0,.004),g*rng.uniform(.9,1.05),pan)
    def ch(s,ins,ms,at,d=.2,g=1,pan=0):
        for m in ms:s.n(ins,m,at,d,g/len(ms)**.6,pan)
    def shk(s,at,g=.1,d=.07):t=T(d);s.put(flt(flt(rng.normal(0,1,len(t)),3500,'high'),9000)*np.exp(-t*45)*np.minimum(1,t/.012),at,g,.3)
    def kick(s,at,g=.4):t=T(.28);s.put(np.sin(2*np.pi*np.cumsum(52+70*np.exp(-t*30))/SR)*np.exp(-t*12)*np.minimum(1,t/.004),at,g)
    def snr(s,at,g=.12):t=T(.18);s.put((flt(flt(rng.normal(0,1,len(t)),900,'high'),6000)+.5*np.sin(2*np.pi*195*t))*np.exp(-t*22)*np.minimum(1,t/.003),at,g,-.1)
    def out(s,f,wet=.22):
        t=T(1.0)
        for c,sd in((s.L,1),(s.R,2)):
            ir=flt(np.random.default_rng(sd).normal(0,1,len(t))*np.exp(-t/.2),5000);ir/=np.sqrt((ir**2).sum());c[:]=c+wet*fftconvolve(c,ir)[:len(c)]
        m=np.stack([s.L,s.R],1)[:int(SR*s.D)];m/=np.abs(m).max()*1.1;wavfile.write(f,SR,(m*32767).astype(np.int16))
def c():# Ferienmusik über den Trümmern, dann echte Ferien
    s=Song(13.6);b=.25
    def cal(t0,bars,g=1,mel=True,stop=99):
        Q=[(48,[64,67,72],[76,0,79,0,76,79,0,84]),(53,[65,69,72],[81,0,84,0,81,77,0,81]),(43,[62,67,71],[83,0,86,0,83,79,0,83]),(48,[64,67,72],[84,0,79,76,84,0,0,0])]
        for i in range(bars):
            r,cd,me=Q[i%4];t=t0+i*8*b
            for k,(o,d) in enumerate(((0,.3),(3,.3),(4,.4),(6,.25))):
                if t+o*b<stop:s.n('acoustic_bass',r-(0 if k!=2 else 5),t+o*b,d,1.5*g)
            for k in(1,3,5,7):
                if t+k*b<stop:s.ch('acoustic_guitar_nylon',cd,t+k*b,.12,.95*g,-.4)
            for k,m in enumerate(me):
                if m and mel and t+k*b<stop:s.n('steel_drums',m,t+k*b,.35,1.15*g,.25);s.n('steel_drums',m-(3 if k%2==0 else 5) if False else m-12,t+k*b,.25,.35*g,-.2)
            for k in range(8):
                if t+k*b<stop:s.shk(t+k*b,.16*g if k%2 else .1*g)
            for k in(0,4):
                if t+k*b<stop:s.kick(t+k*b,.3*g)
            for k in(3,6):
                if t+k*b<stop:s.n('agogo',84,t+k*b,.1,.22*g,.6)
    # fröhlich weiter, als wäre nichts passiert
    for k,(m,d) in enumerate([(76,1),(79,1),(84,2),(79,1),(76,1),(79,2)]):pass
    cal(.62,1,.95)
    # nur eine Person hält alles: Ticken und Wackeln
    for i in range(10):
        t=3.45+i*b
        s.n('woodblock',76 if i%2 else 81,t,.08,.8,.3 if i%2 else -.3)
        s.n('acoustic_guitar_nylon',[57,60,64,60,57,60,65,60,56,59][i],t,.2,1.0,-.2)
        if i%4==0:s.n('acoustic_bass',[45,45,40][i//4],t,.5,1.3)
    cal(6.0,3,1.0);t=12.0
    for k,m in enumerate([84,79,76]):s.n('steel_drums',m,t+k*b,.25,1.1,.25);s.shk(t+k*b,.14)
    s.n('acoustic_bass',48,t,.4,1.5);s.n('acoustic_bass',43,t+.5,.3,1.4)
    for m in(72,76,79,84):s.n('steel_drums',m,12.9,.6,.75,.2)
    s.n('acoustic_bass',48,12.9,.6,1.6);s.ch('acoustic_guitar_nylon',[60,64,67,72],12.9,.6,1.2,-.3);s.out('mn_c.wav')
def a():# Blaskapelle: schwer, leicht, immer weniger, wieder leicht
    s=Song(12.6)
    def pol(t0,n,b,ins=('tuba','accordion','trumpet','snr'),g=1,off=0):
        Q=[(43,[59,62,67]),(38,[60,62,66]),(38,[60,62,66]),(43,[59,62,67])];M=[[74,71,74,79],[78,76,74,72],[72,74,78,81],[79,74,79,0]]
        for i in range(n):
            j=(i//2+off)%4;r,cd=Q[j];t=t0+i*b
            if 'tuba' in ins:s.n('tuba',r if i%2==0 else (r+7 if r==38 else r-5),t,b*.42,1.25*g)
            if 'accordion' in ins:s.ch('accordion',cd,t+b/2,b*.22,1.0*g,-.35)
            if 'trombone' in ins:s.ch('trombone',[cd[0]-12,cd[1]-12],t+b/2,b*.2,.7*g,.3)
            if 'trumpet' in ins:
                for k in(0,1):
                    m=M[j][(i%2)*2+k]
                    if m:s.n('trumpet',m,t+k*b/2,b*.36,.62*g,.35)
            if 'snr' in ins:s.kick(t,.3*g);s.snr(t+b/2,.13*g)
    # Climax: viel zu schwer
    for i,(m,t) in enumerate([(31,.32),(38,.95),(30,1.4),(37,1.85)]):s.n('tuba',m+12,t,.36,1.6);s.n('trombone',m+24,t,.34,.8,-.2);s.ch('trombone',[m+27,m+31],t+.24,.12,.5,.3)
    pol(3.0,4,.42)                                   # zu acht: beschwingt
    t=4.68;bs=[.42,.46,.52,.6,.70]                     # mit jeder Person fehlt ein Instrument
    for i,(b,ins) in enumerate(zip(bs,[('tuba','accordion','trumpet','snr'),('tuba','accordion','snr'),('tuba','accordion'),('tuba',),('tuba',)])):pol(t,1,b,ins,1,2);t+=b
    pol(7.62,11,.42,g=1.02)
    te=12.05;s.n('tuba',43,te,.35,1.4);s.ch('accordion',[59,62,67,71],te,.35,1.2,-.3);s.n('trumpet',79,te,.35,.7,.3);s.snr(te,.14);s.kick(te,.3);s.out('mn_a.wav')
def bb():# Ragtime: Chaos, ein Hut, mit jedem Hut ein Ton höher, dann Swing
    s=Song(13.2)
    def rag(t0,bars,b,g=1,cl=True):
        Q=[(41,[60,65,69],[77,0,81,84,0,81,77,79]),(38,[60,66,69],[78,81,0,84,86,0,84,81]),(43,[59,65,67],[83,0,79,83,86,0,83,79]),(48,[58,64,67],[84,82,79,76,72,0,76,79])]
        for i in range(bars):
            r,cd,me=Q[i%4];t=t0+i*4*b
            for k in range(4):
                sw=0
                if k%2==0:s.n('acoustic_bass',r if k==0 else r+(7 if r<43 else -5),t+k*b,b*.8,1.5*g)
                else:s.ch('honkytonk_piano',cd,t+k*b,b*.4,1.15*g,-.35)
                s.shk(t+k*b,.1*g);s.shk(t+(k+.62)*b,.08*g)
                if k%2:s.snr(t+k*b,.06*g)
            if cl:
                for k,m in enumerate(me):
                    if m:s.n('clarinet',m,t+(k//2+(.62 if k%2 else 0))*b,b*.42,.8*g,.3)
    for i in range(11):                               # Turm wankt: chromatisch
        t=.34+i*.19;s.n('honkytonk_piano',[84,83,82,81,80,79,80,81,82,83,84][i],t,.12,.9,.2);s.n('honkytonk_piano',[72,71,70,69,68,67,68,69,70,71,72][i],t+.095,.1,.6,-.2)
        if i%3==0:s.n('acoustic_bass',[41,40,39,38][i//3],t,.35,1.4)
    for k,(m,t) in enumerate([(77,3.2),(81,3.5),(84,3.8),(81,4.1),(79,4.4),(77,4.7)]):s.n('clarinet',m,t,.24,.85,.2)
    for t,r in((3.2,41),(3.8,48),(4.4,43)):s.n('acoustic_bass',r,t,.4,1.3);s.ch('honkytonk_piano',[60,65,69],t+.3,.15,.8,-.3)
    for i,(t,m) in enumerate(zip((5.42,5.72,6.0,6.26,6.5,6.88),(65,68,71,74,77,83))):
        s.ch('honkytonk_piano',[m-12,m-9,m-6,m],t,.2,1.0+.1*i,-.2);s.n('clarinet',m,t,.16,.7,.3);s.n('acoustic_bass',41+i,t,.2,1.4)
        if i>2:s.n('muted_trumpet',m+3,t,.16,.6,.4)
    for k in range(3):s.n('muted_trumpet',[82,81,79][k],7.12+k*.13,.1,.6,.3)
    rag(7.75,3,.4);te=12.55;rag(7.75+4.8*1,0,.4)
    s.n('acoustic_bass',41,te,.35,1.6);s.ch('honkytonk_piano',[65,69,72,77],te,.35,1.3,-.2);s.n('clarinet',89,te,.3,.6,.3);s.out('mn_b.wav')
{'a':a,'b':bb,'c':c}[sys.argv[1]]()
