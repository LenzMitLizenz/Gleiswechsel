# t184 Tonfassung 2 «Lückenmelodie»: Sie (Fagott) spielt eine Melodie mit Löchern, er (Trompete) spielt genau die fehlenden Töne.
# Am Schluss umgekehrt. Dialog als Töne: eine Note je Silbe. Echte Aufnahmen: VSCO 2 Community Edition (CC0),
# git clone https://github.com/sgossner/VSCO-2-CE, Pfad als erstes Argument.
import sys,re,glob,os,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt,fftconvolve
SR=44100;D=21.5;V=sys.argv[1]+'/';rng=np.random.default_rng(5);out=np.zeros((int(SR*(D+3)),2));send=np.zeros_like(out)
NN={'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11}
def load(p):
    x,r=sf.read(p,always_2d=True);x=x.mean(1)
    if r!=SR:x=resample_poly(x,SR,r) if r!=48000 else resample_poly(x,147,160)
    e=np.abs(x);k=np.argmax(e>e.max()*.12);x=x[max(0,k-90):];x[:60]*=np.linspace(0,1,60);return x/np.abs(x).max()
class I:
    def __init__(s,d,vel=None):
        s.n=d
        s.z={}
        for p in sorted(glob.glob(glob.escape(V+d)+'/*.wav')):
            m=re.search(r'_([A-G]#?)(\d)_(?:v(\d))?',os.path.basename(p))
            if not m:continue
            v=int(m[3] or 1)
            if vel and v not in vel:continue
            s.z.setdefault((int(m[2])+2)*12+NN[m[1]],[]).append(p)
        s.c={};s.i=0;s.o=0
    def get(s,k,i):
        p=s.z[k][i%len(s.z[k])]
        if p not in s.c:  # laden und auf Stimmung bringen
            x=load(p);n=9000;q=x[int(.06*SR):int(.06*SR)+n];q=np.pad(q,(0,n-len(q)))*np.hanning(n);S=np.abs(np.fft.rfft(q,1<<18));c=np.arange(-60,61,2)
            b=(440*2**((k+s.o-69)/12)*2**(c/1200))[:,None]*np.arange(1,7);e=S[np.minimum(len(S)-1,(b*(1<<18)/SR).round().astype(int))].sum(1);w=2**(c[e.argmax()]/1200)
            s.c[p]=np.interp(np.arange(0,len(x)-1,1/w),np.arange(len(x)),x)
        return s.c[p]
    def __call__(s,t,m,g=.3,d=None,pan=0,wet=.18,fall=0):
        k=min(s.z,key=lambda q:abs(q+s.o-m));s.i+=1;x=s.get(k,s.i);r=2**((m-k-s.o)/12)*(1+rng.normal(0,.0012));n=int(len(x)/r)
        L=min(n,int(((d or 9)+.12)*SR));u=np.arange(L)
        ph=u*r if not fall else np.cumsum(r*2**(-fall/12*np.clip(u/L,0,1)**1.6))
        y=np.interp(ph,np.arange(len(x)),x,right=0)
        if d:f=int(.09*SR);q=int(d*SR);y=y[:q+f];h=max(0,len(y)-q);y[len(y)-h:]*=np.linspace(1,0,h)**2 if h else 1
        put(y,t+rng.normal(0,.0025),g,pan,wet)
def put(y,t,g,pan=0,wet=.18):
    i=max(0,int(t*SR));y=y[:len(out)-i];a=(pan+1)*np.pi/4;z=y[:,None]*g*np.array([np.cos(a),np.sin(a)])*1.2;out[i:i+len(y)]+=z;send[i:i+len(y)]+=z*wet
P='Percussion/';P1='VSCO 1 Percussion/';_c={}
def hit(p,t,g=.3,pan=0,wet=.15,r=1,d=None):
    if p not in _c:_c[p]=load(V+p+'.wav')
    y=_c[p]
    if r!=1:y=np.interp(np.arange(0,len(y)-1,r),np.arange(len(y)),y)
    if d:n=int(d*SR);y=y[:n].copy();f=min(len(y),int(.06*SR));y[-f:]*=np.linspace(1,0,f)
    put(y,t,g,pan,wet)
fg=I('Woodwinds/Bassoon/stac',{2});tr=I('Brass/Trumpet/stac',{2,3});trs=I('Brass/Trumpet/stac',{1});tv=I('Brass/Trumpet/susvib',{2});tu=I('Brass/Tuba/stac',{2});ts=I('Brass/Tuba/sus',{3,2});pb=I('Brass/Tenor Trombone/stac',{3});pbs=I('Brass/Tenor Trombone/sus',{3,2})
cl=I('Woodwinds/Clarinet/stac',{3,2});vs=I('Strings/Violin Section/Spic',{2});vt=I('Strings/Violin Section/Trem');vv=I('Strings/Violin Section/susVib');kb=I('Strings/Solo Contrabass/Pizz',{1,3})
BD=P+'BDrumNewhit_v5_rr1_Sum';BB=P+'BDrumNewhit_v7_rr1_Sum';S3=P1+'drums/snare/drum3_marching/snare3_';MT=P1+'varMetal/various/';WD=P1+'varWood/';CR=P1+'varMetal/Cymbals/clash/crash_hit_'
she=lambda t,m,g=.42,d=None:fg(t,m,g,d,-.3,.12)
he=lambda t,m,g=.36,d=None:tr(t,m,g,d,.32,.14)
def quietsch(t,a=620,g=.045):
    n=int(.34*SR);u=np.arange(n)/SR;y=np.sin(2*np.pi*np.cumsum(a+240*np.sin(2*np.pi*2.6*u)+18*rng.normal(0,1,n).cumsum()/60)/SR);put(np.tanh(y*2)*np.sin(np.pi*u/.34)**1.5,t,g,-.1,.3)
def klack(t,g=.3):
    g*=.62;hit(MT+'brake_mf_1',t,g*.5,0,.2,1.0,.35);hit(WD+'wood_click_f',t+.012,g*.6,.1);hit(BD,t,g*.8,0,.1,1,.4)
# Thema in Vierergruppen: zwei Töne sie, zwei Töne er
TH=[[62,66,69,66],[67,66,63,62],[63,66,67,70],[69,67,66,None],[62,66,69,74],[72,70,69,67],[66,67,63,66],[62,62,62,None]]
BA=[(38,45),(43,38),(39,46),(38,45),(38,45),(43,46),(45,39),(38,45)];CHD=[[57,62,66],[58,62,67],[58,63,67],[57,62,66],[57,62,66],[58,62,67],[57,60,63],[57,62,66]]
h=np.pi/9;T0=lambda t:int(np.ceil((t*9-np.pi/2)/np.pi-1e-6))
def solo(ts,who,G,g):
    for i,t in enumerate(ts):
        klack(t,.34);a,b=TH[G[i]][:2]
        who(t,a,g);who(t+.2,b,g);quietsch(t+.47,600+50*i)
def band(t0,t1,first,duo=1,g0=0,lead=0):
    k0=T0(t0);n=0
    while True:
        t=(np.pi/2+(k0+n)*np.pi)/9
        if t>t1:break
        G=(g0+n//2)%8;ba=BA[G];c=CHD[G];odd=n%2
        tu(t,ba[odd],.40,.24,0,.08);kb(t,ba[odd]-0,.22,.3,0,.05)
        hit(BB if not odd else BD,t,.34 if not odd else .2,0,.08,1,.5);hit(MT+'brake_mp',t,.09,.45,.2,1.12,.25)
        u=t+h/2
        for j,m in enumerate(c):pb(u,m,.15,.09,-.5+.12*j,.16);vs(u,m+12,.10,.12,-.55+.1*j,.25)
        hit(S3+('rimshot_f_1' if odd else 'mp_1'),u,.17,.12,.12,1,.25)
        for q in(.25,.75):hit(S3+'p_%d'%(1+int(q*4)%3),t+q*h,.07,.12,.1,1,.15)
        hit(WD+'tambourine_down_%d'%(2+n%3),u,.10,.5,.15,1,.25)
        A,B=(she,he) if first==0 else (he,she);two=B if odd else A
        for q in(0,1):
            m=TH[G][2*odd+q]
            if m is None:
                hit(P+'Cowbell1_Hit_v3_rr1_Sum',t+q*h/2,.10,.4,.2,1,.3);continue
            two(t+q*h/2,m,.36 if two is she else .62,.15)
            if two is she:cl(t+q*h/2,m+12,.26,.15,-.35,.18)
            else:tr(t+q*h/2,m+12 if m<65 else m,.20,.13,.4,.2)
        n+=1
    return (np.pi/2+(k0+n)*np.pi)/9
def frage(t,who,g):
    for q,m in zip((0,.13,.27,.43,.60),(62,62,66,69,72 if who is she else 70)):who(t+q,m,g,.11 if q<.6 else .2)
# 1 allein
hit(MT+'brake_mf_1',.02,.16,0,.3,.8);hit(WD+'ratchet2',.05,.10,-.2,.2,1,.35)
solo([(np.pi/2+k*np.pi)/3.2 for k in range(3)],she,[0,1,3],.24)
for t,m in((.491,38),(1.473,43),(2.454,38)):kb(t,m,.2,.6,0,.12)
# 2 Absagen
for j,m in enumerate((62,66,69,72)):vt(2.75,m,.10,2.8,-.5+.3*j,.35,fall=4)
hit(P1+'drums/bass/bdrum_roll_quieter',2.8,.20,0,.2,1,2.7)
for i in range(13):
    t=2.95+i*.2;hit(WD+('slapstick_quiet%d'%(1+i%2)),t,.13,.55-i*.08,.2,1+.04*(i%3))
    if i%4==1:hit(WD+'slapstick2',t+.43,.36,-.1,.25);hit(BD,t+.43,.34);[pb(t+.45,m-i//4*2,.24,.45,.1,.2,fall=3) for m in(51,57)]
for i,t in enumerate(3.55+2.0*(np.linspace(0,1,15)**.72)):hit(WD+'wood_click_mp',t,.16,-.1,.15,1-.02*i);tu(t,50-i,.24,.1,0,.1) if i%2==0 else she(t,69-i,.24,.09)
# 3 Halt, Stille, Gespräch der Instrumente
hit(BB,5.62,.55,0,.25);hit(MT+'brake_fff_2',5.62,.16,-.2,.35,.7,.8);hit(MT+'flexatone_slap1',5.66,.05,-.3,.3)
for i,t in enumerate((5.05,5.25,5.45)):hit(BD,t,.13,-.6,.1,1.3,.15)
frage(6.42,she,.50);he(7.5,69,.70,.1);he(7.66,74,.78,.26);hit(WD+'wood_click_f2',7.95,.12,.3)
# 4 Sprung und Fahrt
for a,b in((8.45,9.3),(17.98,18.8)):
    for i,t in enumerate(np.linspace(a,b-.05,14)):hit(S3+('p_%d'%(1+i%4)),t,.05+.016*i,.1,.15,1,.12)
    for j,m in enumerate((57,60,63,66,69,72,74)):vs(a+.12+j*.1,m+12,.12+.02*j,.1,-.3,.25)
    hit(MT+'flexatone1',a+.05,.07,.2,.35,1,.7);hit(BB,b,.55,0,.2);hit(CR+'ff_tight',b,.15,.2,.3)
e=band(9.35,12.75,0)
for i in range(13):
    t=10.35+i*.21
    if t<12.7:hit(WD+'slapstick%d'%(1+i%3),t,.10,.5,.2,1.1+.03*i,.2)
for i,m in enumerate((62,63,66,67,69,70,72,73)):q=e+(13.38-e)*i/8;cl(q,m+12,.26,.08,-.3,.2);he(q,m,.28,.08);she(q,m,.3,.08)
for t in np.linspace(12.7,13.33,9):hit(S3+'f_1',t,.05+.02*(t-12.7)/.6*4,.1,.15,1,.1)
# 5 oben
hit(BB,13.4,.6,0,.25);hit(CR+'fff_loose',13.4,.26,.1,.35)
for m,g,p,I_ in((38,.42,0,ts),(45,.2,-.3,pbs),(54,.2,-.2,pbs),(57,.2,.2,pbs),(62,.2,.2,tv),(66,.22,.35,tv),(69,.18,.45,tv),(74,.16,-.5,vv),(78,.14,-.4,vv),(81,.14,-.6,vv)):I_(13.4,m,g,1.75,p,.3)
for t,m in((13.75,69),(13.93,69),(14.1,74),(14.45,78 if 0 else 74),(14.8,69),(15.15,74)):he(t,m,.42,.12);cl(t,m+12,.2,.12,-.4,.2);she(t,m-12,.24,.12)
for t in(13.75,14.1,14.45,14.8):hit(MT+'agogoBell3_f_1',t,.07,.5,.35,1.4);hit(WD+'tambourine_down_4',t,.11,.4)
hit(P+'BellTree_Stroke1_v1_Sum',14.9,.05,.3,.4,1,1.2)
# 6 umgekehrt: er mit Lücken, sie füllt
solo([15.92,16.42],lambda t,m,g:trs(t,m,g,.16,.32,.14),[0,1],.52)
kb(15.92,38,.18,.5);kb(16.42,43,.18,.4)
frage(16.92,lambda t,m,g,d=None:trs(t,m,g,d,.32,.14),.60);she(17.56,69,.5,.1);she(17.70,74 if 0 else 72,.5,.2)
e=band(18.86,20.4,1,g0=4)
for q in(0,h):
    t=e+q
    for f,m,g,p in((tu,38,.5,0),(pb,57,.2,-.3),(pb,62,.2,.1),(tr,66,.45,.3),(tr,69 if not q else 74,.5,.35),(cl,86,.22,-.4),(fg,62,.4,-.3),(vs,78,.2,-.5)):f(t,m,g,.16,p,.3)
    hit(BB,t,.5,0,.2);hit(S3+'rimshot_ff_1',t,.2,.1,.2,1,.3)
hit(CR+'ff_verytight',e+h,.2,.1,.4);print('Schluss',round(e+h,2))
# Raum: kleiner Saal
n=int(1.5*SR);u=np.arange(n)/SR;ir=sosfilt(butter(1,[180,5200],'band',fs=SR,output='sos'),rng.normal(0,1,(n,2)),axis=0)*(np.exp(-u*5.2)*np.minimum(1,u/.012))[:,None];ir/=np.sqrt((ir**2).sum(0))
y=out+np.stack([fftconvolve(send[:,c],ir[:,c])[:len(out)] for c in(0,1)],1)*1.5
y=sosfilt(butter(2,32,'high',fs=SR,output='sos'),y,axis=0)[:int(SR*D)];y*=.13/np.sqrt((y**2).mean());y=np.tanh(y*1.15)/1.15;y[-int(.2*SR):]*=np.linspace(1,0,int(.2*SR))[:,None]
sf.write('mix.wav',y,SR,subtype='PCM_16');L=lambda a:round(20*np.log10(np.sqrt((a**2).mean())+1e-9),1);print('dB je Sekunde',[float(L(y[i*SR:(i+1)*SR])) for i in range(21)],'Spitze',round(float(np.abs(y).max()),2))
