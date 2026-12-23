"""Ton für t104 und t105. Aufruf: python3 ton.py t104|t105 (im Ordner mit music5.py, sf/ und <tNN>/ok.mp4). Baut Hauptdatei (Klangbank, Glättungskette) und _sfx (nur Effekte, -24 LUFS)."""
import sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
K=sys.argv[1]; SR=44100; DUR=15; N=SR*(DUR+2); rng=np.random.default_rng(int(K[1:]))
CFG={'t104':('t104_was_geht_stattdessen','kino','1.5,8.6,9.1,9.6,10.3','9.9'),'t105':('t105_die_maske','lofi','2.1,5.1,9.5,10.8','9.5')}
name,sty,hits,turn=CFG[K]
def run(c): return subprocess.run(c,shell=True,capture_output=True,text=True,check=True)
run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} {K[1:]}')
run(f'ffmpeg -y -i {K}/m.wav -af "acompressor=threshold=-24dB:ratio=2.5:attack=25:release=350:makeup=2,highpass=f=80,equalizer=f=150:t=q:w=1:g=-6,equalizer=f=1200:t=q:w=1.2:g=3,lowpass=f=8500,loudnorm=I=-16:TP=-2:LRA=6" -ar {SR} {K}/mb.wav')
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x); T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N)
def put(x,at,g): i=int(at*SR); E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.4); return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*11)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f): t=T(d); return flt(rng.normal(0,1,len(t)),f)*np.sin(np.pi*t/d)**2
def rumble(d,f=260): t=T(d); return flt(rng.normal(0,1,len(t)),f)*np.minimum(1,np.minimum(t/.5,(d-t)/.5))
def clack(): t=T(.09); return flt(rng.normal(0,1,len(t)),1800)*np.exp(-t*45)*np.minimum(1,t/.004)
if K=='t104':
    put(rumble(1.7),0,1.0); put(swish(.55,900),.95,.5); put(thump(110),1.5,.6); put(thump(140),1.72,.2); put(rumble(3.0),4.0,.7)
    for k in range(6): put(clack(),4.3+k*.42,.5)
    put(swish(1.6,1000),7.1,.45)
    for a in(8.6,9.1,9.6): put(thump(160),a+.12,.35)
    put(clack(),9.9,1.); put(rumble(2.3),10.3,1.0)
    for k in range(6): put(clack(),10.6+k*.3,.6)
    put(ping(660),9.95,.12); put(ping(880),12.55,.08)
else:
    for a,b in((1.3,2.1),(5.8,6.4),(7.5,8.2),(12.0,12.7)): put(swish(b-a,1100),a,.45); put(thump(120),b-.05,.3)
    put(rumble(2.9,200),2.3,.9); put(rumble(3.3,200),8.4,.9)
    put(ping(784),5.1,.13); put(ping(784),11.75,.13); put(ping(988),11.95,.10)
    for a,d in((2.6,.9),(5.05,.5),(8.5,1.0),(9.9,.9)): put(swish(d,1600),a,.3)
    for k in range(4): put(thump(95),6.05+k*.35,.22)
    put(ping(880),12.45,.05)
E=E[:SR*DUR]; E[-SR:]*=np.linspace(1,0,SR); wavfile.write(f'{K}/e.wav',SR,(E/np.abs(E).max()*.8*32767).astype(np.int16))
mux='-map 0:v -map 1:a -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -movflags +faststart'
run(f'ffmpeg -y -i {K}/ok.mp4 -i {K}/mb.wav {mux} {name}.mp4')
run(f'ffmpeg -y -i {K}/ok.mp4 -i {K}/e.wav -af loudnorm=I=-24:TP=-6:LRA=11 {mux} {name}_sfx.mp4')
def lufs(f,pre=''):
    e=run(f'ffmpeg -nostats -i {f} -vn -af "{pre}ebur128=peak=true" -f null -').stderr
    s=e.split('Summary:')[1]; g=lambda k:float(s.split(k)[1].split()[0]); return g('I:'),g('Peak:'),max(float(l.split('M:')[1].split()[0]) for l in e.splitlines() if ' M:' in l)
for f in(name+'.mp4',name+'_sfx.mp4'): print(f,'I/TP/Mmax',lufs(f))
print('Handy-Verlust',round(lufs(name+'.mp4')[0]-lufs(name+'.mp4','highpass=f=350,lowpass=f=9000,')[0],1))
x=np.frombuffer(subprocess.run(f'ffmpeg -v error -i {name}.mp4 -ac 1 -ar {SR} -f f32le -',shell=True,capture_output=True).stdout,np.float32)
w=int(.05*SR); r=x[:len(x)//w*w].reshape(-1,w); d=20*np.log10(np.sqrt((r**2).mean(1))+1e-6)[10:-24]; j=np.abs(np.diff(d)); print('Sprünge>6',(j>6).sum(),'max',j.max().round(1),'Schwankung',(np.percentile(d,95)-np.percentile(d,5)).round(1))
