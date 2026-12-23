"""Ton für t112 und t113. Aufruf: python3 ton_t112_t113.py t112|t113 (im Ordner mit music5.py, sf/ und <tNN>/stumm.mp4). Baut Hauptdatei (Klangbank, Glättungskette) und _sfx (nur Effekte, -24 LUFS)."""
import sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
K=sys.argv[1]; SR=44100; DUR=15.0; N=int(SR*(DUR+3)); rng=np.random.default_rng(int(K[1:]))
CFG={'t112':('t112_sechs_von_zehn','marimba','5.75,8.13,8.68,9.23,9.78,12.2','7.2'),'t113':('t113_eine_woche_ohne_dich','pluck','2.5,5.75,8.0,8.85,12.2','7.9')}
name,sty,hits,turn=CFG[K]; V={'t112':(.4,-.5),'t113':(.8,1.9)}[K]
if len(sys.argv)>3: V=(float(sys.argv[2]),float(sys.argv[3]))
def run(c): return subprocess.run(c,shell=True,capture_output=True,text=True,check=True)
run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} {K[1:]}')
run(f'ffmpeg -y -i {K}/m.wav -af "{'acompressor=threshold=-26dB:ratio=3:attack=3:release=140,' if K else ''}acompressor=threshold=-24dB:ratio=2.5:attack=25:release=350:makeup=2,highpass=f=80,equalizer=f=150:t=q:w=1:g=-6,equalizer=f=1200:t=q:w=1.2:g=3,lowpass=f=8500,loudnorm=I=-16:TP=-2:LRA=6" -ar {SR} {K}/mb.wav')
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x); T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(at*SR); E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3); return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d; return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07); return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
if K=='t112':
    for i in range(2,6):
        for k in(0,.08): put(thump(105+i*6),-.2+i*.24+.3+k,.55)
    for k in range(20): put(click(900),4.1+k*.14,.16)
    put(swish(1.3,1200,.4),5.7,.7)
    for k in range(34): put(thump(120),6.0+k*.155,.16)
    for i,(h,f) in enumerate(zip((7.63,8.18,8.73,9.28),(523,587,659,784))): put(swish(.5,1700,.5),h,.5); put(thump(120),h+.5,.6); put(ping(f),h+.5,.12)
    put(swish(1.2,1000,.5),9.0,.6); put(swish(.8,900,.4),10.7,.6); put(thump(80),11.3,.6); put(ping(880),12.22,.08)
else:
    for k in range(5): put(click(420),.2+k*.35,.3)
    put(swish(1.1,900,.7),1.5,.9); put(thump(80),2.45,.9); put(swish(.5,1500,.5),2.25,.6); put(thump(110),3.1,.6)
    put(swish(1.1,900,.7),4.5,.9); put(thump(80),5.75,.9); put(swish(.5,1500,.5),5.4,.6); put(thump(110),6.4,.6)
    for k in range(6): put(thump(130),7.0+k*.17,.25)
    put(thump(115),7.85,.6); put(thump(125),8.0,.6)
    for k,f in enumerate((523,659,784)): put(ping(f),8.82+k*.09,.12)
    for k in range(9): put(thump(130),8.9+k*.17,.22); put(click(700),9.6+k*.1,.1)
    put(ping(880),12.22,.08)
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
