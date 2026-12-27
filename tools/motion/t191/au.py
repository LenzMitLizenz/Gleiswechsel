import numpy as np,subprocess,os,glob
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=44100;H=os.path.dirname(os.path.abspath(__file__));LIB='/home/claude/z';rng=np.random.default_rng(4)
filt=lambda x,f,k:sosfilt(butter(2,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(SR*d))/SR
IDX={}
for f in glob.glob(LIB+'/**/*',recursive=True):
    if f.endswith(('.mp3','.wav')):IDX.setdefault(os.path.basename(f)[:-4],f)
def dec(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,'<f4').astype(float)
_r={}
def rec(n,a=0,b=None,rate=1,lo=None,hi=None,fi=.004,fo=.03,rev=False):
    """echte Aufnahme, auf gleiche Lautheit gebracht"""
    if n not in _r:_r[n]=dec(IDX[n])
    x=_r[n][int(a*SR):int(b*SR) if b else None].copy()
    if rate!=1:x=np.interp(np.arange(0,len(x)-1,rate),np.arange(len(x)),x)
    if rev:x=x[::-1].copy()
    if lo:x=filt(x,lo,'high')
    if hi:x=filt(x,hi,'low')
    k=int(.05*SR);e=np.sqrt(np.convolve(x**2,np.ones(k)/k,'same')).max();x*=.25/(e+1e-9);i,o=min(int(fi*SR),len(x)),min(int(fo*SR),len(x));x[:i]*=np.linspace(0,1,i);x[-o:]*=np.linspace(1,0,o);return x
C={}
def S(ins,m,d,rel=.25):
    if ins not in C:
        C[ins]={}
        for o in range(2,7):
            for n,k in dict(C=0,Eb=3,Gb=6,A=9).items():
                fn=f'{H}/sf/{ins}/{n}{o}.mp3'
                if os.path.exists(fn):
                    a=dec(fn)
                    if len(a)>1000:i=np.argmax(np.abs(a)>.01*np.abs(a).max());a=a[max(0,i-60):];C[ins][12*(o+1)+k]=a/np.sqrt((a[:SR]**2).mean()+1e-9)*.1
    b=min(C[ins],key=lambda k:abs(k-m));a=C[ins][b];r=2**((m-b)/12);n=min(int(SR*(d+rel)),int(len(a)/r)-2);s=np.interp(np.arange(n)*r,np.arange(len(a)),a);q=min(int(rel*SR),n);s[-q:]*=np.linspace(1,0,q)**1.5;s[:120]*=np.linspace(0,1,120);return s
class Mix:
    def __init__(s,D):s.D=D;s.N=int(SR*(D+3));s.b={k:np.zeros((s.N,2)) for k in('mus','fx','amb')}
    def put(s,x,t,g=1,pan=0,bus='mus'):
        i=int(t*SR)
        if i<0:x=x[-i:];i=0
        j=min(s.N,i+len(x))
        if j>i:p=np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)]);s.b[bus][i:j]+=(x[:j-i]*g)[:,None]*p
    def pad(s,ch,t,d,g=.3,ins='string_ensemble_1',a=.35):
        for k,m in enumerate(ch):x=S(ins,m,d,.7);q=min(int(a*SR),len(x));x[:q]*=np.linspace(0,1,q);s.put(x,t,g,(-.5,0,.5)[k%3])
    def env(s,bus,pts):
        t=np.arange(s.N)/SR;s.b[bus]*=np.interp(t,[p[0] for p in pts],[p[1] for p in pts])[:,None]
    def out(s,fn,wet=(.14,.2,.1),loop=False,room=1.2):
        ir=[np.random.default_rng(k).normal(0,1,int(room*SR))*np.exp(-T(room)*4.8/room) for k in(1,2)];ir=[filt(h,[250,5200],'band') for h in ir];ir=[h/np.sqrt((h**2).sum()) for h in ir];o=np.zeros((s.N,2))
        for (k,x),w in zip(s.b.items(),wet):
            o+=x
            for c in(0,1):o[:,c]+=w*fftconvolve(x[:,c],ir[c])[:s.N]
        n=int(s.D*SR)
        if loop:o[:s.N-n]+=o[n:];o=o[:n]
        else:o=o[:n];e=int(.5*SR);o[-e:]*=np.linspace(1,0,e)[:,None]
        o/=np.abs(o).max()/.8;wavfile.write('raw.wav',SR,(o*32767).astype('<i2'))
        eq='acompressor=threshold=-16dB:ratio=1.6:attack=12:release=200:makeup=1,highpass=f=65,equalizer=f=150:t=q:w=1:g=-3,equalizer=f=1800:t=q:w=1.2:g=1.5,lowpass=f=12500'
        subprocess.run(['ffmpeg','-v','error','-y','-i','raw.wav','-af',eq,'-ar','44100','eq.wav'],check=True);q=subprocess.run(['ffmpeg','-hide_banner','-i','eq.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;I=float(q.split('I:')[-1].split('LUFS')[0])
        subprocess.run(['ffmpeg','-v','error','-y','-i','eq.wav','-af',f'volume={-15-I}dB,alimiter=limit=0.76:attack=4:release=60:level=0','-ar','44100',fn],check=True)
        r=subprocess.run(['ffmpeg','-hide_banner','-i',fn,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr[-900:];print(fn,[l.strip() for l in r.splitlines()[-9:] if ':' in l and ('LU' in l or 'dB' in l)])
