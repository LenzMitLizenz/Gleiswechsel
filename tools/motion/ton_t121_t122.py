"""Ton für t121 und t122. Aufruf: python3 ton_t121_t122.py t121|t122 (im Ordner mit music5.py, sf/ und <tNN>/stumm.mp4). Baut Hauptdatei (Klangbank, Glättungskette) und _sfx (nur Effekte, -24 LUFS)."""
import sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
K=sys.argv[1]; SR=44100; DUR={'t121':14.5,'t122':14.5}[K]; N=int(SR*(DUR+3)); rng=np.random.default_rng(int(K[1:]))
CFG={'t121':('t121_zu_viele_halte','pluck','1.85,3.1,4.6,5.55,6.8,7.95,8.85,9.75,11.9','6.75'),'t122':('t122_vorher_gefragt','puls','0.72,2.1,4.1,6.65,7.35,8.0,9.1,11.9','7.4')}
name,sty,hits,turn=CFG[K]; V={'t121':(0,.6),'t122':(0,1.5)}[K]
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
if K=='t121':
    for k in range(26): put(click(300+(k%2)*60),.1+k*.245,.16)
    for h in (1.85,3.1,4.6): put(ping(620,.35),h,.1); put(thump(130),h,.3)
    put(thump(85),5.55,1.0); put(click(500),5.58,.4); put(swish(.55,1500,.6),6.65,.9); put(thump(75),7.3,.9)
    for k,h in enumerate((7.95,8.85,9.75)): put(ping((523,659,784)[k]),h,.15); put(thump(120),h,.4)
    put(ping(880),11.9,.08)
else:
    put(swish(.6,1800,.85),.12,.7); put(thump(58),.72,1.2); put(click(260),.74,.7); put(ping(980,.3),.98,.08)
    for k in range(16): put(thump(150-(k%2)*25),2.2+4.1*((k+1)/16)**.77,.22)
    put(ping(740,.4),6.65,.12); put(swish(.8,700,.6),7.3,.8); put(thump(80),8.02,.7)
    for k,f in enumerate((523,659,784)): put(ping(f),7.75+k*.12,.13)
    for k in range(5): put(thump(140),8.05+k*.22,.15)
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
