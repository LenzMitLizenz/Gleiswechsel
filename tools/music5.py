"""Gleiswechsel Klangbank (ab 17.12.2026): mehrere Genres statt immer Klavier.
Aufruf: python3 music4.py <stil> <dauer_s> <out.wav> <treffer_s,treffer_s,...> [wende_s] [seed]
Stile: marimba (verspielt, Pop), lofi (Rhodes, Vinyl, gemütlich), pizz (Pizzicato-Streicher, Komik),
       pluck (Akustikgitarre, Folk), puls (Synth-Arpeggio, modern), kino (Streicherfläche, gross)
treffer: Sekunden, an denen im Film etwas passiert (Aufprall, Schnitt) -> Akzent. wende: ab hier hebt sich die Musik."""
import sys, zlib, subprocess, os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 44100
sty, dur, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
hits = [float(x) for x in sys.argv[4].split(',') if x] if len(sys.argv) > 4 else []
turn = float(sys.argv[5]) if len(sys.argv) > 5 else dur * .6
rng = np.random.default_rng(int(sys.argv[6]) if len(sys.argv) > 6 else zlib.crc32(out.encode()))
N = int(SR * (dur + 2)); L = np.zeros(N); R = np.zeros(N)
m2f = lambda m: 440 * 2 ** ((m - 69) / 12)
lp = lambda x, f: sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
hp = lambda x, f: sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
T = lambda d: np.arange(int(SR * d)) / SR
def put(s, at, pan=0., g=1.):
    s = s.copy(); rl = min(len(s)//3, int(.06*SR))
    if rl > 8: s[-rl:] *= np.linspace(1, 0, rl) ** 2
    i = max(0, int(at * SR)); j = min(N, i + len(s))
    if j > i: L[i:j] += s[:j - i] * g * np.cos((pan + 1) * np.pi / 4); R[i:j] += s[:j - i] * g * np.sin((pan + 1) * np.pi / 4)
# --- instruments
def marimba(f, d=1.):
    t = T(d); return (np.sin(2*np.pi*f*t)*np.exp(-t*5) + .35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22) + .15*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*40)) * np.minimum(1, t/.002)
def ks(f, d=1.6, damp=.996, bright=.5):          # Karplus-Strong: Gitarre, Pizzicato
    n = int(SR / f); buf = rng.uniform(-1, 1, n); buf = lp(buf, 2000 + 6000*bright); o = np.zeros(int(SR*d))
    for i in range(len(o)):
        o[i] = buf[i % n]; buf[i % n] = damp * .5 * (buf[i % n] + buf[(i+1) % n])
    return o * np.minimum(1, T(d)/.003)
def rhodes(f, d=1.8):
    t = T(d); mod = np.sin(2*np.pi*f*14*t) * 1.2*np.exp(-t*6); return np.sin(2*np.pi*f*t + mod) * np.exp(-t*1.6) * np.minimum(1, t/.004)
def saw(f, d, cut=1800):
    t = T(d); s = sum(np.sin(2*np.pi*f*k*t)/k for k in range(1, 18) if f*k < 9000); return lp(s, cut)
def pad(f, d, cut=1500):
    s = sum(saw(f*(1+dt), d, cut) for dt in (-.004, 0, .005)) / 3; t = T(d); return s * np.minimum(1, t/.6) * np.clip((d-t)/.8, 0, 1)
def sub(f, d):
    t = T(d); return np.sin(2*np.pi*f*t) * np.minimum(1, t/.02) * np.clip((d-t)/.15, 0, 1)
def kick(v=1.):
    t = T(.35); return np.sin(2*np.pi*np.cumsum(45+90*np.exp(-t*30))/SR) * np.exp(-t*9) * v
def snare(v=1., brush=False):
    t = T(.25); n = rng.normal(0, 1, len(t)); s = bp(n, 1200, 7000 if not brush else 4000) * np.exp(-t*(18 if not brush else 9)); return (s + .4*np.sin(2*np.pi*190*t)*np.exp(-t*30)) * v
def hat(v=1.):
    t = T(.06); return hp(rng.normal(0, 1, len(t)), 7000) * np.exp(-t*70) * v
def boom(v=1.):
    t = T(1.4); return lp(np.sin(2*np.pi*np.cumsum(38+40*np.exp(-t*5))/SR) * np.exp(-t*2.5) + .3*rng.normal(0,1,len(t))*np.exp(-t*12), 900) * v
def riser(d):
    t = T(d); return hp(rng.normal(0, 1, len(t)), 3000) * (t/d)**2 * .25
def crackle(d):
    n = np.zeros(int(SR*d)); idx = rng.integers(0, len(n), int(d*30)); n[idx] = rng.uniform(-1, 1, len(idx)); return lp(n, 4000)*.5 + lp(rng.normal(0,1,len(n)), 900)*.02

# --- echte Instrumente (FluidR3_GM via gleitz/midi-js-soundfonts, CC BY 3.0)
import glob
SF = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sf'); _c = {}
NM = {'C':0,'Eb':3,'Gb':6,'A':9}
def _load(ins):
    if ins in _c: return _c[ins]
    d = {}
    for p in glob.glob(f'{SF}/{ins}/*.mp3'):
        b = os.path.basename(p)[:-4]; m = 12*(int(b[-1])+1) + NM[b[:-1]]
        raw = subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'], capture_output=True).stdout
        x = np.frombuffer(raw, np.float32).astype(float); nz = np.nonzero(np.abs(x) > 1e-3)[0]
        if len(nz): d[m] = x[nz[0]:] / (np.abs(x).max() + 1e-9)
    _c[ins] = d; return d
f2m = lambda f: 69 + 12*np.log2(f/440)
def samp(ins, f, d, vel=1.):
    d = max(d, .05); bank = _load(ins); m = f2m(f); k = min(bank, key=lambda q: abs(q-m)); x = bank[k]
    r = 2 ** ((m - k)/12); n = int(SR*d); idx = np.arange(n) * r
    o = np.interp(idx, np.arange(len(x)), x, right=0.)
    na = min(n, int(.008*SR)); o[:na] *= np.linspace(0, 1, na)
    rl = min(n//3, int(.12*SR)); o[-rl:] *= np.linspace(1, 0, rl) ** 2
    v = vel * rng.uniform(.85, 1.)
    return lp(o, 4000 + 12000*v) * v if v < .8 else o * v
_ks = ks
def marimba(f, d=1.): return samp('marimba', f, d) * 1.3 + (samp('vibraphone', f, d) * .18 if f > 300 else 0)
def rhodes(f, d=1.8): return samp('electric_piano_1', f, d) * .75
def ks(f, d=1.6, damp=.996, bright=.5):
    if f < 110: return samp('acoustic_bass', f, d, .9) * .35
    return samp({'pizz':'pizzicato_strings','pluck':'acoustic_guitar_nylon','marimba':'acoustic_bass'}.get(sty,'acoustic_guitar_nylon'), f, d, .6 + .4*bright)
def sub(f, d): return hp(samp('synth_bass_1' if sty == 'puls' else 'acoustic_bass', f*2, d), 50) * .8
_pad = pad
def pad(f, d, cut=1500):
    t = T(d); env = np.minimum(1, t/.5) * np.clip((d-t)/.8, 0, 1)
    return lp(samp('string_ensemble_1' if sty == 'kino' else 'pad_2_warm', f, d), cut*2) * env
# --- styles: tempo, scale, chords
S = {
 'marimba': dict(bpm=112, prog=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]], tr=0),
 'lofi':    dict(bpm=78,  prog=[[57,60,64,67],[50,53,57,60],[55,59,62,65],[52,55,59,62]], tr=-2),
 'pizz':    dict(bpm=104, prog=[[57,60,64],[52,56,59],[57,60,64],[53,57,60]], tr=0),
 'pluck':   dict(bpm=96,  prog=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]], tr=0),
 'puls':    dict(bpm=120, prog=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]], tr=0),
 'kino':    dict(bpm=70,  prog=[[50,57,62,65],[46,53,58,62],[43,50,55,58],[45,52,57,61]], tr=0),
}[sty]
b = 60/S['bpm']; bar = 4*b; tr = S['tr']; end = dur - .4
t = 0.; ci = 0
if sty == 'lofi': put(lp(crackle(dur), 2500), 0, 0, .2)
while t < end:
    ch = [n + tr for n in S['prog'][ci % 4]]; lift = t >= turn - .05
    if sty == 'marimba':
        pat = [0,2,1,2,0,1,2,1] if not lift else [0,1,2,1,2,1,0,2]
        for k in range(8):
            st = t + k*b/2
            if st < end: put(marimba(m2f(ch[pat[k]] + 12 + (12 if lift and k % 4 == 3 else 0)), .9), st + rng.normal(0,.003), (k%2-.5)*.6, .32)
        put(ks(m2f(ch[0]-12), 1.2, .993, .2), t, 0, .5); put(ks(m2f(ch[0]-12), 1.2, .993, .2), t + 2.5*b, 0, .35)
        if lift:
            for k in range(4): put(kick(.5), t+k*b); put(lp(hat(.06),6000), t+k*b+b/2, .4)
            put(snare(.18), t+b); put(snare(.18), t+3*b)
    elif sty == 'lofi':
        for j, n in enumerate(ch): put(rhodes(m2f(n + 12), bar+.3) * .2, t + .02 + j*.012, (j - 1.5) * .35)
        for j, n in enumerate(ch): put(rhodes(m2f(n + 12), bar/2+.3) * .13, t + 2*b + .05 + j*.012, (j - 1.5) * .35)
        put(sub(m2f(ch[0]-12), bar*.9), t, 0, .16)
        for k in range(4):
            sw = .03 if k % 2 else 0
            if k in (0, 2) or (lift and k == 3): put(hp(kick(.3), 55), t+k*b)
            if k in (1, 3): put(snare(.2, True), t+k*b+sw)
            put(lp(hat(.04),6000), t+k*b+b/2+.04, .3)
        if rng.random() < .8: put(rhodes(m2f(rng.choice(ch)+24), 1.4)*.16, t+2.5*b, .4)
    elif sty == 'pizz':
        for k in range(8):
            st = t + k*b/2
            if st >= end: break
            if k % 2 == 0: put(hp(ks(m2f(ch[0] if k % 4 == 0 else ch[2]), .5, .985, .5), 150), st, -.3, .6); put(lp(ks(m2f(ch[0]-24), .7, .99, .1), 400), st, 0, .28 if k % 4 == 0 else 0)
            else: put(ks(m2f(ch[(k//2) % 3] + 12), .4, .982, .7), st, .3, .55)
        if lift: put(ks(m2f(ch[0]+12), .4, .985, .6), t+3.5*b, .5, .35)
    elif sty == 'pluck':
        for k in range(8):
            st = t + k*b/2
            if st < end: put(ks(m2f(ch[[0,2,1,3,2,1,3,2][k] % len(ch)]), 1.8, .997, .55), st + rng.normal(0,.006), (k%3-1)*.35, .3)
        put(sub(m2f(ch[0]-12), bar*.9), t, 0, .25)
        if lift:
            for k in range(4): put(kick(.35), t+k*b); put(lp(hat(.04),6000), t+k*b+b/2, .3)
    elif sty == 'puls':
        for k in range(16):
            st = t + k*b/4
            if st < end:
                s = saw(m2f(ch[k % 3] + 12), .16, 1200 + (2600 if lift else 0) * min(1, (st-turn+.05)/2 if lift else 0)) * np.exp(-T(.16)*14)
                put(s, st, ((k%2)-.5)*.7, .16)
        put(pad(m2f(ch[0]), bar+.4, 900) * .2, t)
        put(sub(m2f(ch[0]-12), bar*.95), t, 0, .3)
        for k in range(4): put(kick(.55 if lift else .3), t+k*b); put(lp(hat(.05),6000), t+k*b+b/2, .3)
    elif sty == 'kino':
        put(sum(pad(m2f(n), bar+1.2, 1100 + 900*lift) for n in ch) * .09, t, 0)
        put(pad(m2f(ch[0]-12), bar+1.2, 400) * .25, t)
        if lift:
            for k in range(8): put(marimba(m2f(ch[k % len(ch)]+24), .6)*.12, t+k*b/2, (k%2-.5))
    t += bar; ci += 1
# Akzente auf Ereignisse
def soft(x, a=.025):
    n = min(len(x), int(a*SR)); x = x.copy(); x[:n] *= np.linspace(0, 1, n) ** 2; return lp(x, 3500)
for h in hits:
    if sty in ('kino', 'puls'): put(soft(boom(.22), .04), h); put(riser(1.2) * .4, h-1.2, 0)
    elif sty == 'pizz': put(soft(ks(m2f(57), .9, .99, .5)), h, 0, .45)
    else: put(soft(kick(.25)), h); put(soft(marimba(m2f(84), .8)) * .15 if sty == 'marimba' else soft(ks(m2f(76), 1.2, .996, .7)) * .18, h, .2)
# warmer bed under everything: sustained chord so there are no holes
tb = 0.; cb = 0
while tb < dur:
    chb = [n + tr for n in S['prog'][cb % 4]]
    bed = sum(samp('string_ensemble_1' if sty != 'puls' else 'pad_2_warm', m2f(n), bar + 1.0) for n in chb[:3]) / 3
    tt = T(bar + 1.0); bed = lp(bed, 2200) * np.minimum(1, tt/.6) * np.clip((bar + 1.0 - tt)/.9, 0, 1)
    put(bed, tb, 0, .17 if sty not in ('kino',) else .08); tb += bar; cb += 1
from scipy.signal import fftconvolve
_rt = np.arange(int(SR*1.6))/SR
for ch, seed in ((L, 1), (R, 2)):
    ir = np.random.default_rng(seed).normal(0, 1, len(_rt)) * np.exp(-_rt/.38); ir = lp(ir, 4500); ir /= np.sqrt((ir**2).sum())
    ch[:] = ch + .45 * fftconvolve(ch, ir)[:len(ch)]
mix = np.stack([L, R], 1)[:int(SR*dur)]
fi, fo = int(.35*SR), int(1.2*SR); mix[:fi] *= np.linspace(0,1,fi)[:,None]; mix[-fo:] *= np.linspace(1,0,fo)[:,None]
mix /= np.abs(mix).max() + 1e-9; mix *= .8
tmp = out + '.raw.wav'; wavfile.write(tmp, SR, (mix*32767).astype(np.int16))
subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af','loudnorm=I=-16:TP=-2:LRA=7','-ar',str(SR),out], check=True); os.remove(tmp)
