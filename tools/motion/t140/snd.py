import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=19.0;N=int(SR*(D+2));L=np.zeros(N);R=np.zeros(N);rng=np.random.default_rng(4)
f=lambda m:440*2**((m-69)/12);T=lambda d:np.arange(int(SR*d))/SR
flt=lambda x,c,k:sosfilt(butter(2,c,k,fs=SR,output='sos'),x)
def put(s,t,g=1,p=0):
    i=int(max(0,t)*SR);n=min(len(s),N-i)
    if n>0:L[i:i+n]+=s[:n]*g*np.cos((p+1)*np.pi/4);R[i:i+n]+=s[:n]*g*np.sin((p+1)*np.pi/4)
def pl(m,d=.5,dec=6,b=2600):t=T(d);return flt(sum(np.sin(2*np.pi*f(m)*k*t)*np.exp(-t*(dec+2.5*k))/k for k in range(1,7)),b,'low')*np.minimum(1,t/.003)*np.clip((d-t)/.03,0,1)
def tuba(m0,m1,d,b=700):t=T(d);h=f(m0+(m1-m0)*np.minimum(1,t/d*1.3));ph=2*np.pi*np.cumsum(h)/SR;return flt(sum(np.sin(ph*k)/k for k in range(1,9)),b,'low')*np.minimum(1,t/.02)*np.clip((d-t)/.12,0,1)
def pad(m,d,c=1500,a=.05,r=.3):
    t=T(d);o=0
    for x in(-.005,0,.005):o=o+sum(np.sin(2*np.pi*f(m)*(1+x)*k*t+k)/k for k in range(1,14) if f(m)*k<8000)
    return flt(o/3,c,'low')*np.minimum(1,t/a)*np.clip((d-t)/r,0,1)
def kick(v=1,lo=46):t=T(.42);return np.sin(2*np.pi*np.cumsum(lo+120*np.exp(-t*32))/SR)*np.exp(-t*7.5)*np.clip((.42-t)/.05,0,1)*v
def nz(d,a,b,dec):t=T(d);return flt(rng.normal(0,1,len(t)),[a,b],'band')*np.exp(-t*dec)*np.minimum(1,t/.002)
def wh(d,a,b,pk):u=np.linspace(0,1,int(SR*d));e=np.where(u<pk,(u/pk)**2.5,((1-u)/(1-pk))**2);return flt(rng.normal(0,1,len(u)),[a,b],'band')*e
def squeak(m0,m1,d=.22):t=T(d);ph=2*np.pi*np.cumsum(f(m0+(m1-m0)*t/d)*(1+.03*np.sin(2*np.pi*22*t)))/SR;return (np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph))*np.sin(np.pi*np.minimum(1,t/d))**.6
LAND=[1.0,3.6,5.3,7.0];OFF=[10.92,11.18,11.42,11.7]
# walking theme in A minor: sinks and slows with every load
seg=[(0,1.0,.24,0),(1.25,3.55,.30,-1),(3.95,5.25,.40,-3),(5.75,6.95,.56,-6)]
wal=[45,52,57,52,43,52,55,52];mel=[69,None,72,71,69,None,64,None];c=0
for a,b,st,tr in seg:
    t=a
    while t<b-.05:
        put(pl(wal[c%8]+tr,.45,6,1300),t,.5);
        if c%2:
            for m in(57,60,64):put(pl(m+tr,.2,15,2400),t,.10,.35)
        if mel[c%8]:put(pl(mel[c%8]+tr,.4,7,3200),t,.20,-.3)
        put(nz(.05,3500,8000,60),t+st/2,.035,.4);t+=st;c+=1
for i,l in enumerate(LAND):
    put(wh(.55,250,2200,.85),l-.52,.4,[-.6,.6,-.6,0][i]);put(squeak([79,84,72,52][i],[72,88,69,45][i],[.24,.2,.34,.5][i]),l-.03,[.13,.11,.12,.22][i],[-.4,.4,-.3,0][i])
    put(kick(1,46-3*i),l,[.6,.7,.8,1.25][i]);put(nz(.25,120,900,16),l,[.3,.3,.35,.7][i]);put(tuba([40,38,36,33][i],[38,35,32,21][i],[.4,.45,.55,1.3][i]),l+.03,[.22,.25,.28,.42][i])
put(nz(.5,80,400,7),7.02,.6)
# quiet
for t,m in((8.55,69),(9.0,72),(9.45,76)):put(pl(m,1.6,2.4,2600),t,.22)
put(pad(45,1.9,420,.6,.5),8.4,.10);put(pad(57,1.9,700,.6,.5),8.4,.05)
# one step
for k,m in enumerate((74,78,81,86)):put(pl(m,1.2,3,5000),10.2+k*.045,.22,(k-1.5)*.3)
put(kick(),10.2,.8)
for i,o in enumerate(OFF):
    put(squeak([50,72,86,79][i],[64,60,96,93][i],.28),o,[.2,.12,.10,.12][i],[.6,-.6,.6,-.6][i]);put(wh(.45,400,3500,.2),o,.4,[.6,-.6,.6,-.6][i]);t=T(.12);put(np.sin(2*np.pi*np.cumsum(300+260*i+900*np.exp(-t*50))/SR)*np.exp(-t*30),o,.4)
u=T(.75);put(flt(rng.normal(0,1,len(u)),3000,'high')*(u/.75)**2.5,11.0,.12)
# run: bright groove, D major, 128 bpm until the letter lands
b=60/128;t0=11.75;ch=[(38,[62,66,69]),(43,[62,67,71]),(45,[61,64,69]),(38,[62,66,74])];tm=[78,81,83,81,86,83,81,78,79,83,86,83,81,85,88,85]
def bar(t,ci,n=2,lead=True,base=0):
    ba,no=ch[ci]
    for k in range(n):
        put(kick(),t+k*b,.8);put(nz(.2,1200,6500,18),t+k*b+b/2,.0);put(nz(.06,6000,12000,60),t+k*b+b/2,.10,.3)
        for m in no:put(pad(m,b*.42,3200,.006,.05),t+k*b+b/2,.085,.2*((m%3)-1))
        put(tuba(ba,ba,b*.45,900),t+k*b,.32);put(tuba(ba+12,ba+12,b*.3,900),t+k*b+b/2,.2)
    put(nz(.22,1200,6500,18),t+b,.2)
    if lead:
        for k in range(n*2):put(pl(tm[(base+k)%16],.4,6,5200),t+k*b/2,.25,-.15)
for j in range(3):
    if t0+j*2*b<14.4:bar(t0+j*2*b,j,2,True,j*4)
SL=14.55
put(wh(.4,500,3500,.75),SL-.32,.4);put(kick(1,60),SL,1.0);put(nz(.18,250,1500,25),SL,.6)
for k,m in enumerate((74,78,81,86,90)):put(pl(m,1.3,3,6000),SL+.02+k*.05,.2,(k-2)*.3)
for j in range(5):bar(SL+j*2*b,[0,1,2,0,1][j]if j<4 else 0,2 if j<4 else 1,True,(j*4+4)%16) if SL+j*2*b<17.6 else None
put(wh(.9,200,2600,.8),14.95,.35);e=SL+8*b
for m in(38,50,57,62,66,69,74):put(pad(m,1.2,2200,.02,1.0),min(e,17.75),.10,.3*((m%3)-1))
for k,m in enumerate((81,83,86)):put(pl(m,1.2,3,5000),17.8+k*.14,.24)
rt=T(1.3)
for cc,s in((L,1),(R,2)):
    ir=np.random.default_rng(s).normal(0,1,len(rt))*np.exp(-rt/.26);ir=flt(ir,[300,6000],'band');ir/=np.sqrt((ir**2).sum());cc[:]=cc+.2*fftconvolve(cc,ir)[:N]
m=np.stack([L,R],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*2.2);m[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
wavfile.write('mix.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
