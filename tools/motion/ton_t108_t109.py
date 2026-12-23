"""Ton für t108 und t109. Aufruf: python3 ton_t108_t109.py t108|t109 (im Ordner mit music5.py, sf/ und <tNN>/stumm.mp4). Baut Hauptdatei (Klangbank, Glättungskette) und _sfx (nur Effekte, -24 LUFS)."""
import sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
K=sys.argv[1]; SR=44100; DUR={'t108':15,'t109':14.4}[K]; N=int(SR*(DUR+3)); rng=np.random.default_rng(int(K[1:]))
CFG={'t108':('t108_papierflieger','marimba','2.35,4.2,4.8,5.4,9.0','6.3'),'t109':('t109_freier_stuhl','lofi','2.25,6.8,9.0,11.4','6.8')}
name,sty,hits,turn=CFG[K]
V={'t108':(.3,-1),'t109':(.2,.7)}[K]
def run(c): return subprocess.run(c,shell=True,capture_output=True,text=True,check=True)
run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} {K[1:]}')
run(f'ffmpeg -y -i {K}/m.wav -af "{'acompressor=threshold=-26dB:ratio=3:attack=3:release=140,' if K=='t108' else ''}acompressor=threshold=-24dB:ratio=2.5:attack=25:release=350:makeup=2,highpass=f=80,equalizer=f=150:t=q:w=1:g=-6,equalizer=f=1200:t=q:w=1.2:g=3,lowpass=f=8500,loudnorm=I=-16:TP=-2:LRA=6" -ar {SR} {K}/mb.wav')
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x); T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(at*SR); E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3); return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d; return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07); return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
if K=='t108':
    put(swish(1.6,1100,.35),0,.5); put(swish(1.1,1500,.8),1.25,.6); put(thump(120),2.35,.7); put(click(700),2.37,.5)
    for k,a in enumerate((2.6,2.72,2.86)): put(click(900+k*120),a,.3)
    for a in(4.2,4.8,5.4): put(click(1500),a,.5); put(swish(.7,1900,.3),a,.5)
    put(swish(2.8,1700,.45),6.25,.9); put(ping(784),9.0,.12); put(thump(150),9.0,.35); put(ping(988),9.25,.09); put(ping(880),12.2,.06)
else:
    t=T(2.3); m=sum(flt(flt(rng.normal(0,1,len(t)),c+250),c,'high')*np.clip(np.sin(t*w+p),0,1)**2 for c,w,p in((380,17,0),(560,21,2),(760,19,4))); put(m*np.minimum(1,(2.3-t)/.5),.05,.5)
    put(thump(110),.12,.3)
    for a in(.44,.87,1.3): put(thump(140),a,.3)
    for a in(1.94,2.25,2.56): put(click(1100),a,.45)
    put(thump(90),3.4,.5)
    for k in range(6): put(click(1700),3.7+k*.5,.16)
    put(swish(.8,700,.4),6.8,.8); put(thump(130),7.55,.35); put(ping(659),6.85,.1)
    for a in(7.85,8.15,8.45): put(thump(140),a,.3)
    put(thump(100),9.0,.4)
    for k,a in enumerate((9.3,9.65,10.0,10.4)): put(ping((523,659,784,988)[k],.7),a,.08)
    put(ping(880),11.45,.06)
E=E[:int(SR*DUR)]; E[-SR:]*=np.linspace(1,0,SR); wavfile.write(f'{K}/e.wav',SR,(E/np.abs(E).max()*.8*32767).astype(np.int16))
mux='-map 0:v -map 1:a -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -movflags +faststart'
run(f'ffmpeg -y -i {K}/stumm.mp4 -i {K}/mb.wav -af volume={V[0]}dB {mux} {name}.mp4')
run(f'ffmpeg -y -i {K}/stumm.mp4 -i {K}/e.wav -af loudnorm=I=-24:TP=-6:LRA=11,volume={V[1]}dB {mux} {name}_sfx.mp4')
def lufs(f,pre=''):
    e=run(f'ffmpeg -nostats -i {f} -vn -af "{pre}ebur128=peak=true" -f null -').stderr
    s=e.split('Summary:')[1]; g=lambda k:float(s.split(k)[1].split()[0]); return g('I:'),g('Peak:'),max(float(l.split('M:')[1].split()[0]) for l in e.splitlines() if ' M:' in l)
for f in(name+'.mp4',name+'_sfx.mp4'): print(f,'I/TP/Mmax',lufs(f))
print('Handy-Verlust',round(lufs(name+'.mp4')[0]-lufs(name+'.mp4','highpass=f=350,lowpass=f=9000,')[0],1))
x=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {name}.mp4 -ac 1 -ar {SR} -f f32le -',shell=True,capture_output=True).stdout,np.float32)
w=int(.05*SR); r=x[:len(x)//w*w].reshape(-1,w); d=20*np.log10(np.sqrt((r**2).mean(1))+1e-6)[10:-24]; j=np.abs(np.diff(d)); print('Sprünge>6',(j>6).sum(),'max',j.max().round(1),'Schwankung',(np.percentile(d,95)-np.percentile(d,5)).round(1))
