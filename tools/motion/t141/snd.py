import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;D=17.0;N=int(SR*(D+2));L=np.zeros(N);R=np.zeros(N);rng=np.random.default_rng(8)
f=lambda m:440*2**((m-69)/12);T=lambda d:np.arange(int(SR*d))/SR
flt=lambda x,c,k:sosfilt(butter(2,c,k,fs=SR,output='sos'),x)
def put(s,t,g=1,p=0):
    i=int(max(0,t)*SR);n=min(len(s),N-i)
    if n>0:L[i:i+n]+=s[:n]*g*np.cos((p+1)*np.pi/4);R[i:i+n]+=s[:n]*g*np.sin((p+1)*np.pi/4)
def tone(m,d,h,c,a=.01,r=.08,dt=(0,)):
    t=T(d);o=sum(sum(np.sin(2*np.pi*f(m)*(1+x)*k*t+k*7*x)/k**h for k in range(1,16) if f(m)*k<9000) for x in dt)/len(dt);return flt(o,c,'low')*np.minimum(1,t/a)*np.clip((d-t)/r,0,1)
brass=lambda m,d=.45,c=1800:tone(m,d,1,c,.025,.12,(-.004,0,.004))
vib=lambda m,d=.8:(lambda t:(np.sin(2*np.pi*f(m)*t)+.3*np.sin(2*np.pi*f(m)*4*t)*np.exp(-t*9))*np.exp(-t*4)*np.minimum(1,t/.002)*np.clip((d-t)/.05,0,1)*(1+.12*np.sin(2*np.pi*5.5*t)))(T(d))
pizz=lambda m,d=.3:(lambda t:flt(sum(np.sin(2*np.pi*f(m)*k*t)*np.exp(-t*(13+4*k))/k for k in range(1,7)),3000,'low')*np.minimum(1,t/.002))(T(d))
bass=lambda m,d=.35:(lambda t:flt(sum(np.sin(2*np.pi*f(m)*k*t)*np.exp(-t*(5+2*k))/k for k in range(1,6)),900,'low')*np.minimum(1,t/.004)*np.clip((d-t)/.04,0,1))(T(d))
def kick(lo=46):t=T(.45);return np.sin(2*np.pi*np.cumsum(lo+130*np.exp(-t*30))/SR)*np.exp(-t*7)*np.clip((.45-t)/.05,0,1)
def nz(d,a,b,dec):t=T(d);return flt(rng.normal(0,1,len(t)),[a,b],'band')*np.exp(-t*dec)*np.minimum(1,t/.002)
def wh(d,a,b,pk):u=np.linspace(0,1,int(SR*d));e=np.where(u<pk,(u/pk)**2.5,((1-u)/(1-pk))**2);return flt(rng.normal(0,1,len(u)),[a,b],'band')*e
def slide(a,b,d,vibr=6):t=T(d);ph=2*np.pi*np.cumsum(f(a+(b-a)*(t/d))*(1+.012*np.sin(2*np.pi*vibr*t)))/SR;return (np.sin(ph)+.15*np.sin(2*ph))*np.minimum(1,t/.02)*np.clip((d-t)/.05,0,1)
def babble(m,d,rate=15):t=T(d);g=np.abs(np.sin(np.pi*rate/2*t))**.7;ph=2*np.pi*np.cumsum(f(m)*(1+.09*np.sin(2*np.pi*3.1*t)+.05*np.sin(2*np.pi*7.3*t)))/SR;o=sum(np.sin(ph*k)/k for k in range(1,14));return (flt(o,[350,900],'band')+.7*flt(o,[1300,2300],'band'))*g*np.clip((d-t)/.08,0,1)*np.minimum(1,t/.02)
Q=[2.05,3.75,5.45];SL=[2.3,4.0,5.7]
# sneaky interrogation, D minor, clock ticking underneath
b=.3;seq=[50,None,57,53,None,56,57,None]
for i in range(int(6.6/b)):
    t=i*b;k=seq[i%8];up=sum(t>q for q in Q)
    if k:put(pizz(k+up,.35),t,.5,-.2);put(pizz(k+12+up,.25),t,.22,.3)
    put(nz(.03,2500+600*(i%2),9000,130),t,.13,.45*(1 if i%2 else -1))
for i,(q,s) in enumerate(zip(Q,SL)):
    put(babble([50,38,45][i],1.05),q,.34,[-.45,0,.45][i])
    put(wh(.34,150,1500,.9),s-.31,.45);put(kick(50-5*i),s,[.9,1.05,1.3][i]);put(nz(.3,90,700,13),s,.55+.15*i)
    for m in([38,50,57,60],[39,51,58,61],[40,52,58,64])[i]:put(brass(m+[0,1,2][i]*0,.55,1100+400*i),s,.13+.02*i)
    put(slide(88-3*i,74-6*i,.42),s+.14,.13+.02*i,.15)
put(flt(rng.normal(0,1,int(SR*.6)),[200,900],'band')*np.linspace(0,1,int(SR*.6))**2,6.25,.3)
# alone on the CV: heartbeat, one breath
for t in(6.95,7.18):put(kick(42),t,.4)
put(wh(.45,500,2600,.6),7.15,.20);put(wh(.35,300,1500,.25),7.6,.13)
put(vib(74,1.2),7.45,.22);put(vib(81,1.4),7.68,.24)
# the question
for k,m in enumerate((74,78,81,86)):put(vib(m,1.0),8.25+k*.04,.20,(k-1.5)*.3)
put(babble(62,.95,17),8.27,.26,.1)
# awkward silence: two eye clicks, one cough, a cricket
for t in(8.95,9.2):put(pizz(81,.15),t,.18,.4 if t<9 else -.4)
c=T(.1);put(flt(rng.normal(0,1,len(c)),[300,1600],'band')*np.sin(np.pi*c/.1),9.33,.35);put(flt(rng.normal(0,1,len(c)),[300,1400],'band')*np.sin(np.pi*c/.1),9.47,.28)
# balloons
for i,d in enumerate((9.75,9.95,10.15)):
    t=T(.8);u=t/.8;fr=f([74,67,79][i])*(1-.55*u)*(1+.10*np.sin(2*np.pi*(27-9*u)*t));ph=2*np.pi*np.cumsum(fr)/SR;o=sum(np.sin(ph*k)/k for k in range(1,10));put(flt(o,[300,3800],'band')*(.6+.4*np.sin(2*np.pi*(27-9*u)*t))*np.clip((.8-t)/.12,0,1)*np.minimum(1,t/.02),d,.17,[-.5,0,.5][i]);put(nz(.7,1500,7000,4),d,.10,[-.5,0,.5][i])
put(slide(62,86,.7,4),9.95,.12);put(kick(60),10.7,.9);put(nz(.2,150,1200,20),10.7,.5)
# relaxed cha-cha in D
b=60/122;t0=10.98;ch=[(38,[62,66,69,73]),(43,[62,66,67,71]),(40,[62,64,67,71]),(45,[61,64,67,71])];mel=[(0,81),(.75,78),(1.5,81),(2,83),(3,81),(3.5,78),(4,79),(4.75,76),(5.5,79),(6,81),(7,86)]
for br in range(3):
    t=t0+br*4*b;c0,no=ch[(br*2)%4];c1,n1=ch[(br*2+1)%4]
    for h,(ro,nn) in enumerate(((c0,no),(c1,n1))):
        th=t+h*2*b
        if th>16.3:break
        put(bass(ro,.4),th,.75);put(bass(ro+7,.3),th+.75*b,.5);put(bass(ro+12,.3),th+1.5*b,.55);put(kick(),th,.6);put(kick(),th+1.5*b,.3)
        for s in(.5,1.0,1.75):
            for j,m in enumerate(nn):put(tone(m,.16,1.6,2600,.004,.06),th+s*b,.085,(j-1.5)*.25)
        for k in range(8):put(nz(.05,6500,13000,70),th+k*b/4,.07+(k%2==0)*.05,.4)
        put(nz(.12,1500,5000,32),th+1*b,.22,-.2)
for br in range(2):
    for q,m in mel:
        tt=t0+(br*8+q)*b
        if tt<15.6:put(vib(m,.9),tt,.24,-.1)
put(wh(.5,300,3500,.7),13.2,.4);put(kick(55),13.77,.6)
for m in(38,50,57,62,66,69,73,76):put(tone(m,1.5,1.3,2200,.02,1.2,(-.004,.004)),15.55,.09,.3*((m%3)-1))
for k,m in enumerate((81,83,86)):put(vib(m,1.3),15.6+k*.16,.26)
rt=T(1.1)
for cc,s in((L,1),(R,2)):
    ir=np.random.default_rng(s).normal(0,1,len(rt))*np.exp(-rt/.2);ir=flt(ir,[300,6000],'band');ir/=np.sqrt((ir**2).sum());cc[:]=cc+.18*fftconvolve(cc,ir)[:N]
m=np.stack([L,R],1)[:int(SR*D)];m=np.tanh(m/np.abs(m).max()*2.2);m[-int(.3*SR):]*=np.linspace(1,0,int(.3*SR))[:,None]
wavfile.write('mix.wav',SR,(m/np.abs(m).max()*.85*32767).astype(np.int16))
