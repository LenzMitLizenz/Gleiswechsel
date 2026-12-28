import subprocess,sys,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
SR=44100;rng=np.random.default_rng(5)
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(SR*d))/SR
def thump(f=70,d=.45):t=T(d);return np.sin(2*np.pi*(f*t+5*(1-np.exp(-t*22))))*np.exp(-t*9)*np.minimum(1,t/.004)
def crash(d=.8,f=1800):t=T(d);return flt(rng.normal(0,1,len(t)),f)*np.exp(-t*7)*np.minimum(1,t/.004)
def swish(d,f,p=.5):t=T(d)/d;return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def ping(f,d=.9):t=T(d);return(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.01)
def pop(f):t=T(.12);return np.sin(2*np.pi*(f*t+f*.6*t*t*4))*np.exp(-t*30)*np.minimum(1,t/.004)
def rewind(d):t=T(d);ph=2*np.pi*np.cumsum(300+1500*(t/d)**1.5)/SR;return flt(np.sin(ph)*(.5+.5*np.sign(np.sin(2*np.pi*22*t))),2600)*np.sin(np.pi*t/d)**.5*.5+swish(d,2500,.7)*.8
C={'a':(12.6,'puls','0.3,4.85,7.15,8.25','7.5',11,2.25,2.95,8.25,10.75),'b':(13.2,'pizz','0.28,5.42,6.88,8.95','7.7',12,2.5,3.15,8.95,10.9),'c':(13.6,'marimba','3.4,8.95,11.35','5.95',13,2.65,3.35,8.95,11.35)}
NAME={'a':'climax_1_normalbetrieb','b':'climax_2_sieben_huete','c':'climax_3_tag_1_deiner_ferien'}
for k,(D,sty,h,tu,sd,r0,r1,gr,bt) in C.items():
    subprocess.run(f'ffmpeg -v error -y -i mn_{k}.wav -af "acompressor=threshold=-22dB:ratio=2.5:attack=12:release=200:makeup=2,highpass=f=70,equalizer=f=150:t=q:w=1:g=-4,equalizer=f=1500:t=q:w=1.2:g=2,lowpass=f=10000,loudnorm=I=-17:TP=-3:LRA=7" -ar {SR} mb_{k}.wav',shell=True,check=True)
    m=wavfile.read(f'mb_{k}.wav')[1].astype(float)/32768;N=int(SR*D);m=np.pad(m,((0,max(0,N-len(m))),(0,0)))[:N]
    E=np.zeros(N+SR*3)
    def put(x,a,g):i=int(max(0,a)*SR);E[i:i+len(x)]+=x*g
    big=[]
    if k=='a':
        big=[.295,7.15];
        for a in big:put(thump(62,.6),a,.9);put(crash(.5,1400),a,.35)
        for i in range(6):put(pop(760-i*70),4.85+i*.22,.35);put(swish(.3,1500),4.85+i*.22,.25)
        for i in range(8):put(thump(130,.15),7.95+i*.05,.25)
    if k=='b':
        big=[.28,6.88]
        for a in big:put(thump(75,.5),a,.85);put(crash(.35,1600),a,.25)
        for i,a in enumerate((5.42,5.72,6.0,6.26,6.5)):put(swish(.28,1800,.8),a-.28,.3);put(thump(150-i*10,.25),a,.5);put(pop(420+i*60),a,.35)
        for i in range(6):put(pop(500+i*80),8.45+i*.1,.28)
    if k=='c':
        big=[.2]
        put(thump(52,.9),.2,1.0);put(crash(1.1,1700),.2,.6);put(thump(80,.4),.52,.5);put(crash(.4,1300),.52,.25);put(pop(300),.8,.3);put(pop(360),.95,.2)
        put(thump(110,.25),6.98,.3);put(thump(120,.25),7.1,.3)
    put(rewind(r1-r0),r0,.35);put(swish(.5,1200),float(tu)-.2,.4)
    for i,f in enumerate((523,659,784,1047)):put(ping(f),gr+i*.08,.13)
    put(ping(880),bt,.07);E=E[:N]
    # Musik weicht dem Aufprall und dem Zurückspulen
    g=np.ones(N);t=np.arange(N)/SR
    for a in big:g*=1-.65*np.exp(-np.clip(t-a,0,9)*3.5)*(t>=a)
    g*=1-.75*np.clip(np.minimum((t-r0)/.05,(r1+.15-t)/.15),0,1)
    out=m*g[:,None]+(E*.34)[:,None];out[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]
    wavfile.write(f'x_{k}.wav',SR,(np.clip(out,-1,1)*32767).astype(np.int16))
    print(k,'ok')
