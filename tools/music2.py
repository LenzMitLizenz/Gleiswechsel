"""Originale, lizenzfreie Musik mit wechselnden Stilen (keine Samples).
Aufruf: python3 music2.py <dauer_s> <out.wav> [wendepunkt_s|0] [moll|dur|hell] [stil|auto]
Stile: piano, pluck (Gitarre), marimba, synth (Pad + Arpeggio), bells, lofi (Piano + Beat)
'auto' waehlt einen Stil anhand des Dateinamens (immer gleich fuer dieselbe Datei, aber verschieden zwischen Videos).
"""
import sys, zlib, numpy as np
from scipy.signal import butter, lfilter
from scipy.io import wavfile
SR=44100
dur=float(sys.argv[1]); out=sys.argv[2]
hit=float(sys.argv[3]) if len(sys.argv)>3 and float(sys.argv[3])>0 else None
mode=sys.argv[4] if len(sys.argv)>4 else 'moll'
style=sys.argv[5] if len(sys.argv)>5 else 'auto'
seed=zlib.crc32(out.encode())
rng=np.random.default_rng(seed)
STY=['piano','pluck','marimba','synth','bells','lofi','rhodes','kalimba','chip']
if style=='auto': style=STY[seed%len(STY)]
N=int(SR*(dur+1)); mix=np.zeros((N,2))
def midi(m): return 440*2**((m-69)/12)
def env(n,a=0.005,dec=2.0):
    t=np.arange(n)/SR; return np.minimum(1,t/max(a,1e-4))*np.exp(-t*dec)
def piano(f,L,v,dec=1.6):
    t=np.arange(int(SR*L))/SR; s=sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*(dec+k*.9)) for k,a in enumerate([1,.45,.22,.12,.06],1))
    return s*np.minimum(1,t/.008)*v
def pluck(f,L,v,dec=1.6):
    n=int(SR*L); p=max(2,int(SR/f)); buf=rng.uniform(-1,1,p); out=np.zeros(n)
    for i in range(n):
        out[i]=buf[i%p]; buf[i%p]=0.5*(buf[i%p]+buf[(i+1)%p])*0.996
    return out*v*0.8
def marimba(f,L,v,dec=1.6):
    t=np.arange(int(SR*L))/SR; s=np.sin(2*np.pi*f*t)*np.exp(-t*5)+.35*np.sin(2*np.pi*f*4*t)*np.exp(-t*14)
    return s*np.minimum(1,t/.002)*v*1.2
def bells(f,L,v,dec=1.6):
    t=np.arange(int(SR*L))/SR; s=sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*d) for r,a,d in [(1,1,1.2),(2.76,.4,2.5),(5.4,.2,4),(8.9,.1,6)])
    return s*np.minimum(1,t/.002)*v*.7
def pad(f,L,v,dec=1.6):
    t=np.arange(int(SR*L))/SR; s=sum(np.sin(2*np.pi*f*(1+d)*t+np.sin(2*np.pi*.3*t)) for d in (-.004,0,.005))/3
    a=np.minimum(1,t/0.6)*np.minimum(1,(L-t)/0.8).clip(0)
    return s*a*v*.6
def rhodes(f,L,v,dec=1.6):
    t=np.arange(int(SR*L))/SR; mod=np.sin(2*np.pi*f*t)*2.2*np.exp(-t*3)
    s=np.sin(2*np.pi*f*t+mod)*np.exp(-t*1.1)*(1+.25*np.sin(2*np.pi*4.5*t))
    return s*np.minimum(1,t/.004)*v*.9
def kalimba(f,L,v,dec=1.6):
    t=np.arange(int(SR*L))/SR; s=np.sin(2*np.pi*f*t)*np.exp(-t*2.5)+.3*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*20)
    return s*np.minimum(1,t/.001)*v*1.1
def chip(f,L,v,dec=1.6):
    t=np.arange(int(SR*min(L,.5)))/SR; s=np.sign(np.sin(2*np.pi*f*t))*.5
    return s*np.exp(-t*4)*v*.45
INST={'rhodes':rhodes,'kalimba':kalimba,'chip':chip,'piano':piano,'lofi':piano,'pluck':pluck,'marimba':marimba,'bells':bells,'synth':pad}
inst=INST[style]
def place(sig,at,pan=0.):
    i=max(0,int(at*SR)); j=min(N,i+len(sig))
    if j<=i: return
    l,r=np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)
    mix[i:j,0]+=sig[:j-i]*l; mix[i:j,1]+=sig[:j-i]*r
PROG={'moll':[[[57,60,64,67],[53,57,60,64],[48,55,59,64],[52,55,59,62]],[[57,60,64],[50,57,60,65],[52,56,59,64],[57,60,64]],[[50,53,57,60],[55,58,62,65],[48,52,55,58],[53,57,60,64]]],
      'dur':[[[48,52,55,59],[43,50,55,59],[45,52,57,60],[41,48,53,57]],[[53,57,60,64],[55,59,62,65],[52,55,59,64],[57,60,64,67]],[[50,54,57,61],[47,50,54,57],[43,47,50,55],[45,49,52,57]]]}
PROG['hell']=PROG['dur']
chords=PROG[mode][rng.integers(len(PROG[mode]))]
trans=int(rng.integers(-3,4))
bpm={'moll':66,'dur':82,'hell':100}[mode]+int(rng.integers(-6,7)); beat=60/bpm
scale=[0,2,3,5,7,8,10] if mode=='moll' else [0,2,4,5,7,9,11]
root=60+trans
def mel_note(): return root+12+scale[int(rng.integers(len(scale)))]
t=0.; ci=0; bar=4*beat*0.5
while t<dur-0.3:
    stop=hit is not None and t>=hit-0.05
    ch=[n+trans for n in chords[ci%4]]
    L=bar*1.05 if style=='synth' else (7 if stop else 4)
    for k,m in enumerate(ch):
        if style in('synth',): place(inst(midi(m),max(L,1.2),.18),t,(m-60)/30)
        elif style=='pluck': place(inst(midi(m),2.5,.22),t+k*0.04,(m-60)/30)
        else: place(inst(midi(m),L,.2 if m>50 else .28,.3 if stop else 1.6),t+k*.015,(m-60)/30)
    if style in ('synth','marimba','bells','kalimba','chip') and not stop:
        lead={'synth':marimba,'marimba':marimba,'bells':bells,'kalimba':kalimba,'chip':chip}[style]
        for b in range(4): place(lead(midi(ch[b%len(ch)]+12),1.0,.12),t+b*beat*0.5,.3)
    elif not stop:
        for b in range(2):
            if rng.random()<.8: place(inst(midi(mel_note()),2.0,.18),t+b*beat,.25)
    if stop: break
    t+=bar; ci+=1
    if hit is not None and t>hit: t=hit
end=hit if hit else dur
if style in('lofi','synth','pluck','rhodes','chip') or mode=='hell':
    tb=0.
    while tb<end-0.1:
        tt=np.arange(int(SR*.35))/SR
        place(np.sin(2*np.pi*(55+60*np.exp(-tt*30))*tt)*np.exp(-tt*9)*.32,tb)
        hn=int(SR*.05); place(rng.normal(0,1,hn)*np.exp(-np.arange(hn)/SR*80)*.03,tb+beat/2,.3)
        if int(round(tb/beat))%2==1:
            sn=int(SR*.18); place(rng.normal(0,1,sn)*np.exp(-np.arange(sn)/SR*22)*.06,tb,-.1)
        tb+=beat
if style in ('lofi','piano'):
    mix+=rng.normal(0,.004,(N,2))+(rng.random((N,2))<.00015)*rng.normal(0,.25,(N,2))
cut={'rhodes':4500,'kalimba':7000,'chip':6000,'piano':3800,'lofi':3500,'pluck':6000,'marimba':7000,'bells':8000,'synth':5000}[style]
b,a=butter(2,cut/(SR/2),'low'); mix=lfilter(b,a,mix,axis=0)[:int(SR*dur)]
f=int(SR*1.2); mix[-f:]*=np.linspace(1,0,f)[:,None]; mix[:int(SR*.3)]*=np.linspace(0,1,int(SR*.3))[:,None]
mix/=np.max(np.abs(mix))+1e-9; mix*=.8
wavfile.write(out,SR,(mix*32767).astype(np.int16)); print(style)
