"""Ton für t117 und t118. Aufruf: python3 ton_t117_t118.py t117|t118 (im Ordner mit music5.py, sf/ und <tNN>/stumm.mp4). Baut Hauptdatei (Klangbank, Glättungskette) und _sfx (nur Effekte, -24 LUFS)."""
import sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
K=sys.argv[1]; SR=44100; DUR={'t117':15.0,'t118':15.0}[K]; N=int(SR*(DUR+3)); rng=np.random.default_rng(int(K[1:]))
CFG={'t117':('t117_zweite_wand','puls','1.24,4.6,7.35,9.7,12.35','7.3'),'t118':('t118_mitten_im_spiel_v2','lofi','1.42,5.48,8.35,9.15,12.35','8.3')}
name,sty,hits,turn=CFG[K]; V={'t117':(0,0),'t118':(0,0)}[K]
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
if K=='t117':
    for k in range(11): put(thump(120+k*4),.14+k*.11,.45); put(click(600),.14+k*.11,.25)
    put(swish(.4,700,.4),4.3,.6); put(swish(1.7,600,.4),4.95,.9); put(thump(60),6.5,.8)
    put(click(500),7.35,.6); put(thump(75),7.35,1.0); put(thump(120),8.13,.6)
    put(swish(1.0,600,.4),8.35,.9); put(thump(60),9.3,.8)
    put(swish(.5,1600,.6),9.5,.6)
    for k,f in enumerate((523,659,784)): put(ping(f),9.72+k*.12,.13)
    for k in range(4): put(thump(130),11.3+k*.25,.2)
    put(ping(880),12.35,.08)
else:
    tok=lambda:(np.sin(2*np.pi*1150*T(.06))+.5*np.sin(2*np.pi*2300*T(.06)))*np.exp(-T(.06)*70)*np.minimum(1,T(.06)/.002)
    for R in((.05,.6,1.15,1.7),(4.0,4.45,4.9,5.35,5.8),(8.35,9.15)):
        for k,h in enumerate(R): put(tok(),h,.7); put(tok(),h+(.37 if h<8 else .54),.35)
    put(thump(110),1.42,.8); put(thump(110),5.48,.8)
    for k in range(7): put(thump(135),1.75+k*.3,.25)
    for k in range(4): put(thump(135),5.7+k*.25,.25); 
    put(swish(1.0,900,.5),3.15,.6)
    for k in range(3): put(thump(135),7.6+k*.17,.25)
    for k,f in enumerate((523,659,784)): put(ping(f),8.5+k*.2,.13)
    put(thump(80),9.45,.6); put(ping(880),12.35,.08)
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
