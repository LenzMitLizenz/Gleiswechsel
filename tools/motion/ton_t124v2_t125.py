"""Ton für t124 v2 und t125. Aufruf: python3 ton_t124v2_t125.py t124|t125 (im Ordner mit music5.py, sf/ und <tNN>/stumm.mp4). Baut Hauptdatei (Klangbank, Glättungskette) und _sfx (nur Effekte, -24 LUFS)."""
import sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
K=sys.argv[1]; SR=44100; DUR={'t125':15.0,'t124':14.5}[K]; N=int(SR*(DUR+3)); rng=np.random.default_rng(int(K[1:]))
CFG={'t125':('t125_nur_an_der_kasse','kino','0.54,1.54,2.54,4.55,6.25,6.95,7.85,8.75,12.1','6.2'),'t124':('t124_nehmen_wir_mit_v2','pizz','1.75,3.75,4.45,5.5,6.35,7.55,8.85,11.9','8.8')}
name,sty,hits,turn=CFG[K]; V={'t125':(-.5,-1.8),'t124':(0,.2)}[K]
if len(sys.argv)>3: V=(float(sys.argv[2]),float(sys.argv[3]))
def run(c): return subprocess.run(c,shell=True,capture_output=True,text=True,check=True)
run(f'python3 music5.py {sty} {DUR} {K}/m.wav {hits} {turn} {K[1:]}')
run(f'ffmpeg -y -i {K}/m.wav -af "{'acompressor=threshold=-26dB:ratio=3:attack=3:release=140,' if K else ''}acompressor=threshold=-24dB:ratio=2.5:attack=25:release=350:makeup=2,highpass=f=80,equalizer=f=150:t=q:w=1:g=-6,equalizer=f=1200:t=q:w=1.2:g=3,lowpass=f=8500,loudnorm=I=-16:TP=-2:LRA=6" -ar {SR} {K}/mb.wav')
flt=lambda x,f,k='low':sosfilt(butter(2,f,k,fs=SR,output='sos'),x); T=lambda d:np.arange(int(SR*d))/SR
E=np.zeros(N); HIT=[(.95+i*1.75)/1.75 for i in range(5) if (.95+i*1.75)/1.75<3.8]
def put(x,at,g): i=int(at*SR); E[i:i+len(x)]+=x[:N-i]*g
def thump(f=75): t=T(.3); return np.sin(2*np.pi*(f*t+2*(1-np.exp(-t*20))))*np.exp(-t*14)*np.minimum(1,t/.01)
def ping(f,d=.9): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t/.012)
def swish(d,f,p=.5): t=T(d)/d; return flt(rng.normal(0,1,len(t)),f)*np.where(t<p,np.sin(np.pi/2*t/p),np.cos(np.pi/2*(t-p)/(1-p)))**2
def click(f): t=T(.07); return (np.sin(2*np.pi*f*t)*.7+flt(rng.normal(0,1,len(t)),3000)*.4)*np.exp(-t*60)*np.minimum(1,t/.003)
if K=='t125':
    for h in HIT: put(ping(1175,.25),h,.12)
    put(swish(.6,1200,.5),3.95,.5); put(thump(95),4.55,.8); put(swish(.9,1000,.8),4.8,.6)
    for k in range(6): put(click(600),5.5+k*.12,.3)
    put(swish(.6,1600,.3),6.2,.8); put(ping(659),6.25,.14)
    for k,h in enumerate((6.95,7.85,8.75)): put(thump(120),h+.05,.7); put(ping((523,659,784)[k]),h,.15)
    put(ping(880),12.1,.08)
else:
    for k in range(6): put(click(900),.1+k*.16,.14)
    put(flt(rng.normal(0,1,int(SR*3.6)),900)*np.linspace(.35,1,int(SR*3.6))*np.minimum(1,np.arange(int(SR*3.6))[::-1]/4000),0,.35)
    put(thump(100),1.7,.5); put(swish(1.4,900,.35),1.75,.8); put(swish(.3,1500),3.55,.5)
    for h in (4.45,5.0,5.5,5.95,6.35): put(click(520),h,.5); put(thump(140),h,.4)
    put(ping(660,.4),7.2,.12)
    for k in range(4): put(click(1100),8.1+k*.16,.3)
    put(swish(.8,1600,.4),8.8,.9)
    for k,f in enumerate((523,659,784)): put(ping(f),8.85+k*.12,.14)
    for k in range(3): put(thump(170),9.38+k*.13,.35)
    put(ping(880),11.9,.08)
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
