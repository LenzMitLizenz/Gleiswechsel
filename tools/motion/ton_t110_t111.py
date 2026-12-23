"""Ton für t110 und t111. Aufruf: python3 ton_t110_t111.py t110|t111 (im Ordner mit music5.py, sf/ und <tNN>/stumm.mp4). Baut Hauptdatei (Klangbank, Glättungskette) und _sfx (nur Effekte, -24 LUFS)."""
import sys, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
K=sys.argv[1]; SR=44100; DUR=14.5; N=int(SR*(DUR+3)); rng=np.random.default_rng(int(K[1:]))
CFG={'t110':('t110_ein_teil_klemmt','puls','3.05,8.05,9.1,11.75','7.7'),'t111':('t111_normalbetrieb','pizz','3.5,5.0,7.75,11.9','7.0')}
name,sty,hits,turn=CFG[K]
V={'t110':(.3,1.7),'t111':(.1,1.4)}[K]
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
if K=='t110':
    for k in range(38): put(thump(rng.uniform(95,135)),.02+k*.075,.28+.2*abs(np.sin(k*.4)))
    for a in(.05,.75,1.5,2.2): put(swish(.9,3500,.2),a,.45)
    for i in range(5): put(click(620+i*90),3.1+i*.06,.5)
    put(swish(1.0,1600,.4),3.0,.8)
    for i in range(5): put(click(1100),3.35+i*.13,.22)
    for k in range(18): put(thump(rng.uniform(130,170)),5.95+k*.075,.28)
    put(swish(.7,1400,.5),7.2,.9); put(swish(.7,1800,.7),7.6,.9); put(thump(110),8.05,.8); put(ping(659),8.07,.14); put(ping(988),8.17,.1)
    for i in range(5): put(thump(120+i*8),8.98+i*.07,.4)
    t=T(1.3); put(flt(flt(rng.normal(0,1,len(t)),2400),500,'high')*(.6+.4*np.sin(t*38))*np.minimum(1,t/.1)*np.minimum(1,(1.3-t)/.2),9.7,.35)
    put(swish(.9,1200,.4),11.0,.5); put(ping(880),11.77,.08)
else:
    for k in range(8): put(thump(100),.1+k*.35,.35)
    for a in(.55,1.0,1.4,1.8,2.2,2.55):
        put(swish(.6,1700,.3),a,.6)
        for k in range(5): put(click(500),a+.08+k*.07,.16)
    put(swish(.7,900,.5),3.25,.8)
    for i in range(9): put(thump(rng.uniform(85,115)),3.75+i*.13+.27,.7)
    for n in range(8): put(swish(.5,1500,.5),7.0+n*.13,.35); put(thump(120),7.0+n*.13+.6,.3)
    for k,f in enumerate((523,659,784)): put(ping(f),7.77+k*.09,.12)
    for k in range(9): put(thump(120),8.95+k*.35,.22)
    put(ping(880),11.92,.08)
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
