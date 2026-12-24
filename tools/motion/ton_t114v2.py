"""Ton für t114 v2 (lofi statt kino). Aufruf: python3 ton_t114.py (im Ordner mit music5.py, sf/ und t114/stumm.mp4). Hauptdatei (Klangbank kino, Glättungskette) und _sfx (nur Effekte, -24 LUFS)."""
import subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
K='t114v2'; name='t114_drei_versprechen_v2'; SR=44100; DUR=15.0; N=int(SR*(DUR+3)); rng=np.random.default_rng(114)
sty,hits,turn='lofi','1.35,2.3,3.8,5.0,8.2,10.3','8.2'
def run(c): return subprocess.run(c,shell=True,capture_output=True,text=True,check=True)
run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} 114')
run(f'ffmpeg -y -i {K}/m.wav -af "acompressor=threshold=-24dB:ratio=2.5:attack=25:release=350:makeup=2,highpass=f=80,equalizer=f=150:t=q:w=1:g=-6,equalizer=f=1200:t=q:w=1.2:g=3,lowpass=f=8500,loudnorm=I=-16:TP=-2:LRA=6" -ar {SR} {K}/mb.wav')
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x); T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(max(0,at)*SR); E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3); return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d; return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07); return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
for a in(.25,1.35,2.3): put(swish(.5,1400,.7),a-.4,.4); put(thump(80),a,.8)
for c in(3.35,4.6):
    for i in range(4): put(click(900+i*120),c+i*.07,.3)
for c in(3.8,5.0):
    for k in range(22): put(thump(rng.uniform(140,220))*.6,c+.05+rng.uniform(0,.5),.25)
    put(swish(.6,2200,.2),c,.5)
for a in(4.13,5.33): put(thump(70),a,.7)
put(ping(392),7.4,.12); put(ping(370),7.8,.12); put(ping(784),8.2,.16); put(ping(1046),8.3,.1)
put(swish(.6,1500,.5),8.8,.5); put(thump(90),9.3,.5); put(swish(1.2,900,.5),9.1,.6)
for k in range(5): put(thump(130),9.45+k*.18,.18)
put(ping(880),10.3,.14); put(ping(1318),10.4,.08)
E=E[:int(SR*DUR)]; E[-SR:]*=np.linspace(1,0,SR); wavfile.write(f'{K}/e.wav',SR,(E/np.abs(E).max()*.8*32767).astype(np.int16))
mux='-map 0:v -map 1:a -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -movflags +faststart'
run(f'ffmpeg -y -i {K}/stumm.mp4 -i {K}/mb.wav -af volume=0.4dB {mux} -shortest {name}.mp4')
run(f'ffmpeg -y -i {K}/stumm.mp4 -i {K}/e.wav -af loudnorm=I=-24:TP=-6:LRA=11 {mux} -shortest {name}_sfx.mp4')
def lufs(f,pre=''):
    e=run(f'ffmpeg -nostats -i {f} -vn -af "{pre}ebur128=peak=true" -f null -').stderr
    s=e.split('Summary:')[1]; g=lambda k:float(s.split(k)[1].split()[0]); return g('I:'),g('Peak:'),max(float(l.split('M:')[1].split()[0]) for l in e.splitlines() if ' M:' in l)
for f in(name+'.mp4',name+'_sfx.mp4'): print(f,'I/TP/Mmax',lufs(f))
print('Handy-Verlust',round(lufs(name+'.mp4')[0]-lufs(name+'.mp4','highpass=f=350,lowpass=f=9000,')[0],1))
x=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {name}.mp4 -ac 1 -ar {SR} -f f32le -',shell=True,capture_output=True).stdout,np.float32)
w=int(.05*SR); r=x[:len(x)//w*w].reshape(-1,w); d=20*np.log10(np.sqrt((r**2).mean(1))+1e-6)[10:-24]; j=np.abs(np.diff(d)); print('Sprünge>6',(j>6).sum(),'max',j.max().round(1),'Schwankung',(np.percentile(d,95)-np.percentile(d,5)).round(1))
