import numpy as np,sys,tinysoundfont as T
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;SF='/usr/share/sounds/sf2/TimGM6mb.sf2';rng=np.random.default_rng(7)
flt=lambda x,c,k,o=2:sosfilt(butter(o,c,k,fs=SR,output='sos'),x)
class Song:
    def __init__(s,D): s.D=D;s.ev=[];s.fx=np.zeros((int(SR*(D+1)),2));s.pr={}
    def inst(s,ch,p,bank=0,vol=100,pan=64): s.pr[ch]=(p,bank,vol,pan)
    def n(s,ch,t,k,d=.3,v=90): 
        if t<s.D: s.ev+=[(t,1,ch,k,v),(t+d,0,ch,k,0)]
    def add(s,x,t,g=1,pan=0):
        i=int(t*SR);n=min(len(x),len(s.fx)-i)
        if n>0:s.fx[i:i+n,0]+=x[:n]*g*np.cos((pan+1)*np.pi/4);s.fx[i:i+n,1]+=x[:n]*g*np.sin((pan+1)*np.pi/4)
    def render(s):
        y=T.Synth(samplerate=SR,gain=-6);f=y.sfload(SF)
        for ch,(p,b,v,pan) in s.pr.items(): y.program_select(ch,f,b,p,b==128);y.control_change(ch,7,v);y.control_change(ch,10,pan)
        out=[];pos=0;end=int(SR*(s.D+1))
        for t,on,ch,k,v in sorted(s.ev,key=lambda e:(e[0],e[1])):
            i=min(end,int(t*SR))
            if i>pos: out.append(np.frombuffer(bytes(y.generate(i-pos)),np.float32).reshape(-1,2));pos=i
            y.noteon(ch,k,int(np.clip(v+rng.integers(-5,6),1,127))) if on else y.noteoff(ch,k)
        out.append(np.frombuffer(bytes(y.generate(end-pos)),np.float32).reshape(-1,2));return np.concatenate(out)
tt=lambda d:np.arange(int(SR*d))/SR
def pop(f=520):t=tt(.11);return np.sin(2*np.pi*np.cumsum(f*(1+.9*t/.11))/SR)*np.exp(-t*34)
def whoosh(d=.5,a=400,b=4000,pk=.6):u=np.linspace(0,1,int(SR*d));e=np.where(u<pk,(u/pk)**2,((1-u)/(1-pk))**2);return flt(rng.normal(0,1,len(u)),[a,b],'band')*e
def boom(f=52,d=.6):t=tt(d);return (np.sin(2*np.pi*np.cumsum(f+90*np.exp(-t*28))/SR)+.25*flt(rng.normal(0,1,len(t)),300,'low'))*np.exp(-t*8)
def boing(a=180,b=420,d=.4):t=tt(d);return np.sin(2*np.pi*np.cumsum(a+(b-a)*t/d+30*np.sin(2*np.pi*17*t))/SR)*np.exp(-t*7)
def shutter():
    o=np.zeros(int(SR*.16))
    for k in(0,.055):i=int(k*SR);n=int(.03*SR);o[i:i+n]+=flt(rng.normal(0,1,n),[1800,7000],'band')*np.exp(-np.arange(n)/SR*120)
    return o
def tweet(b=3200):t=tt(.16);return np.sin(2*np.pi*np.cumsum(b+900*np.sin(2*np.pi*11*t))/SR)*np.sin(np.pi*t/.16)**2
def noteB(m,d=1.2):t=tt(d);f=440*2**((m-69)/12);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)*np.exp(-t*6))*np.exp(-t*4)*np.minimum(1,t/.004)
K=36;SN=38;HH=42;OH=46;CP=39
def navi():
    s=Song(16.4);s.inst(0,24,vol=96,pan=46);s.inst(1,32,vol=110);s.inst(2,78,vol=74,pan=80);s.inst(3,12,vol=92,pan=88);s.inst(4,61,vol=80,pan=40);s.inst(5,11,vol=80,pan=74);s.inst(9,0,128,vol=92)
    ch=[(48,[60,64,67,71]),(45,[60,64,67,69]),(50,[60,62,65,69]),(43,[59,62,65,67])]
    # parked: lazy strum and a whistle, the years race past in double time
    def bar(t,i,b,dr=1,mel=None,v=78):
        ba,no=ch[i%4]
        for k in(0,1.5,2,3.5):s.n(1,t+k*b,ba if k in(0,2) else ba+7,b*.8,92)
        for k in(.5,1,2.5,3):
            for j,m in enumerate(no):s.n(0,t+k*b+j*.008,m,b*.35,v)
        if dr:
            for k in range(8):s.n(9,t+k*b/2,HH,.05,46 if k%2 else 62)
            for k in(0,2):s.n(9,t+k*b,K,.1,84)
            for k in(1,3):s.n(9,t+k*b,37,.1,70)
        if mel:
            for k,m,d in mel:s.n(2,t+k*b,m,d*b*.92,84)
    b=.525;bar(0,0,b,1,[(0,79,1),(1.5,76,.5),(2,74,1),(3,72,1)])
    t=2.1;k=0
    while t<4.45:
        bb=mix=.30-.13*(t-2.1)/2.35;ba,no=ch[(k//4)%4]
        for q in range(2):
            s.n(3,t+q*bb/2,no[(k*2+q)%4]+12+(12 if k%8>3 else 0),.12,88)
        s.n(1,t,ba,bb*.7,90);s.n(9,t,K if k%2==0 else SN,.1,80);s.n(9,t+bb/2,HH,.05,60);t+=bb;k+=1
    for i in range(7):s.add(noteB(84+[0,2,4,5,7,9,11][i],.5),2.1+i*2.35/7,.05,(i-3)*.2)
    b=.55;bar(4.7,1,b,1,[(0,69,2),(2,68,2)],66);bar(6.9,2,b,1,[(1,74,1),(2,77,1),(3,81,1)],74)
    for i in range(7):s.n(9,9.35+i*.257,K,.1,70+i*6);s.n(3,9.35+i*.257,[67,69,71,72,74,76,79][i],.2,84)
    s.add(whoosh(1.1,300,6000,.92),10.1,.13)
    b=.43;t=11.15;m2=[[(0,84,.5),(.5,83,.5),(1,79,1),(2,76,.5),(2.5,79,.5),(3,84,1)],[(0,81,.5),(.5,79,.5),(1,76,1),(2,72,.5),(2.5,76,.5),(3,81,1)],[(0,77,.5),(.5,81,.5),(1,86,1.5),(3,84,1)],[(0,83,.5),(.5,86,.5),(1,91,3)]]
    for i in range(4):
        ba,no=ch[i%4];q=t+i*4*b
        if q>16:break
        for k in range(8):s.n(1,q+k*b/2,ba+(12 if k%2 else 0),b*.4,98);s.n(9,q+k*b/2,HH if k%2==0 else OH,.05,74)
        for k in range(4):s.n(9,q+k*b,K,.1,112)
        for k in(1,3):s.n(9,q+k*b,SN,.1,100);s.n(9,q+k*b,CP,.1,92)
        for k in(0,.75,1.5,2.5,3.25):
            for m in no:s.n(4,q+k*b,m,b*.3,86);s.n(0,q+k*b,m+12,b*.3,72)
        for k,m,d in m2[i]:s.n(3,q+k*b,m,d*b,104);s.n(5,q+k*b,m,d*b,70)
    s.n(9,11.15,49,1.5,96)
    s.add(whoosh(.5,500,5000,.85),0,.2);s.add(boing(300,150,.3),.42,.22)
    for q in(.0,2.15,4.75,6.95,9.3,11.25,13.2,13.3,13.4,13.9):s.add(pop(),q,.13)
    for q in(3.45,3.7,4.2,4.85,5.0,9.5,9.6,9.72):s.add(tweet(2900+rng.integers(0,900)),q,.05,rng.uniform(-.6,.6))
    for i in range(9):s.add(pop(1500),9.5+i*.075,.035)
    t_=tt(.75);s.add(flt(sum(np.sin(2*np.pi*np.cumsum(70*h+90*h*t_)/SR)/h for h in range(1,7)),900,'low')*np.minimum(1,t_/.1)*np.clip((.75-t_)/.1,0,1),9.42,.16)
    return s
def museum():
    s=Song(21.2);s.inst(0,45,vol=112,pan=50);s.inst(1,43,vol=100);s.inst(2,71,vol=86,pan=76);s.inst(3,8,vol=96,pan=88);s.inst(4,46,vol=92,pan=40);s.inst(5,48,vol=84);s.inst(6,9,vol=90,pan=84);s.inst(7,60,vol=84,pan=48);s.inst(9,0,128,vol=80)
    b=.36;ch=[(43,[62,67,71]),(40,[64,67,71]),(45,[60,64,69]),(38,[62,66,72])];mel=[[(0,74),(1,71),(2,67)],[(0,76),(1.5,74),(2,71)],[(0,72),(1,76),(2,81)],[(0,78),(1,74),(2,69)]]
    def w(t,i,lead=2,tr=0,v=84,oc=0):
        ba,no=ch[i%4];s.n(1,t,ba+tr,b*.8,92);s.n(0,t,ba+12+tr,b*.5,v)
        for k in(1,2):
            for m in no:s.n(0,t+k*b,m+tr,b*.4,v-14)
        for k,m in mel[i%4]:s.n(lead,t+k*b,m+tr+oc,b*.85,86)
    t=0;i=0
    while t<10.4:
        lead=2 if t<2.6 else 3 if t<6.3 else 2;w(t,i,lead,0,84);t+=3*b;i+=1
    for i_,q in enumerate(np.arange(11.0,14.2,.4)):s.n(1,q,[36,43,35,42][i_%4],.35,80);s.n(4,q+.2,[63,66,62,65][i_%4],.3,60)
    for i_ in range(12):s.n(9,13.35+i_*.08,SN,.05,30+i_*6)
    for i_,m in enumerate([55,59,62,67,71,74,79,83,86,91]):s.n(4,14.3+i_*.035,m,1.4,100)
    s.n(9,14.32,49,2,104);s.n(9,14.32,K,.2,110)
    t=14.32;i=0
    while t<21:
        w(t,i,2,0,96,12);ba,no=ch[i%4]
        for m in no:s.n(5,t,m,3*b*.98,78)
        for m in(no[0]-12,no[2]-12):s.n(7,t,m,b*2.6,72)
        for k,m in mel[i%4]:s.n(6,t+k*b,m+12,b*.8,84)
        s.n(9,t,K,.1,96)
        for k in(1,2):s.n(9,t+k*b,HH,.05,64);s.n(9,t+k*b,37,.05,56)
        t+=3*b;i+=1
    for q in(.02,3.4,4.7,7.35,9.5,11.4,14.65,16.75,18.6,18.7,18.8,19.3):s.add(pop(),q,.12)
    for f in range(3):
        for q in range(6,20):
            u=(q-f*.37)/1.7
            if 6.7<u<10.9:s.add(shutter(),u,.10,[-.6,.6,.1][f])
    for i_ in range(12):s.add(boom(120,.09),12.25+i_*.17,.12,rng.uniform(-.2,.3))
    s.add(whoosh(.7,300,6000,.8),13.75,.16);s.add(boom(60,.5),14.3,.4);s.add(whoosh(.5,600,5000,.5),16.7,.12)
    for i_,q in enumerate(np.arange(.1,2.8,.27)):s.add(boom(150,.05),q,.07)
    return s
def doku():
    s=Song(21.2);s.inst(0,108,vol=112,pan=44);s.inst(1,32,vol=104);s.inst(2,75,vol=88,pan=80);s.inst(3,12,vol=100,pan=86);s.inst(4,58,vol=118,pan=70);s.inst(5,44,vol=70);s.inst(6,47,vol=112);s.inst(7,48,vol=78);s.inst(8,46,vol=90);s.inst(9,0,128,vol=104)
    b=.2;kal=[69,76,72,76,67,74,71,74,65,72,69,72,64,71,68,71]
    def groove(t0,t1,full=0,v=74):
        k=0;t=t0
        while t<t1-.02:
            q=k%12
            if q in(0,3,7,10):s.n(9,t,64,.1,v+8)
            if q in(2,5,8):s.n(9,t,63,.1,v-4)
            if q in(6,):s.n(9,t,62,.1,v)
            s.n(9,t,82,.05,40 if k%2 else 54)
            s.n(0,t,kal[(k//3*0+k)%16]+(0 if not full else 0),b*1.6,70 if k%3 else 84)
            if q in(0,7):s.n(1,t,[45,43,41,40][(k//12)%4],b*3,92)
            if full:
                if q in(0,6):s.n(9,t,K,.1,104)
                if q in(3,9):s.n(9,t,SN,.1,84);s.n(9,t,CP,.1,80)
                s.n(3,t,[81,84,88,84,79,83,86,83,77,81,84,81][q]+0,b,92)
            t+=b;k+=1
    groove(0,7.9)
    for t,m,d in((2.0,76,.9),(3.0,79,.4),(4.05,84,1.3),(5.6,83,.3),(5.95,86,.3),(6.35,88,.8)):s.n(2,t,m,d,86)
    for i in range(4):
        for m in(52,53,58):s.n(5,7.9+i*.0,m,1.1,84)
        break
    for t in(8.0,8.35,8.7):s.n(6,t,38,.4,118);s.add(boom(44,.7),t,.5);s.n(4,t,33,.3,112)
    s.n(4,9.0,31,1.4,122);s.n(4,9.0,37,1.4,112)
    t_=tt(1.45);ro=flt(np.sign(np.sin(2*np.pi*np.cumsum(88+14*np.sin(2*np.pi*23*t_)-14*t_)/SR))*.5+rng.normal(0,.5,len(t_)),[110,1900],'band')*np.minimum(1,t_/.05)*np.clip((1.45-t_)/.25,0,1);s.add(ro,9.05,.26,.25)
    for t,m in((10.7,64),(11.1,60),(11.55,57)):s.n(0,t,m,1.2,72)
    for k,t in enumerate(np.arange(12.2,15.6,.6)):s.n(0,t,[57,64,60,65,62,69][k%6],.9,66+k*3);s.n(9,t+.3,82,.05,40)
    for m in(57,60,64):s.n(7,12.1,m,3.4,46)
    for i,m in enumerate([69,72,76,81]):s.n(8,16.35+i*.14,m,1.2,84)
    for i,m in enumerate([57,64,69,72,76,81,84,88]):s.n(8,17.35+i*.03,m,1.5,104)
    s.n(9,17.38,49,2,104);groove(17.38,21.1,1,88)
    for t,m,d in((17.4,81,.55),(18.0,84,.35),(18.4,88,.9),(19.4,86,.35),(19.8,84,.35),(20.2,81,.9)):s.n(2,t,m,d,100)
    for i in range(6):s.n(7,17.4+i*.6,[57,55,53,52,57,55][i],.6,70);s.n(7,17.4+i*.6,[64,62,60,59,64,62][i],.6,70)
    for q in(.02,4.0,4.45,8.6,10.62,12.5,15.9,18.35,18.45,19.05):s.add(pop(),q,.13)
    for q in np.arange(.3,7.8,.62):s.add(tweet(2300+rng.integers(0,1900)),q+rng.uniform(0,.2),.032,rng.uniform(-.9,.9))
    c=tt(8);cr=flt(rng.normal(0,1,len(c)),[4200,5200],'band')*(np.sin(2*np.pi*22*c)>0)*(.5+.5*np.sin(2*np.pi*.9*c));s.add(cr,0,.022,-.5);s.add(cr[:int(SR*3.5)],12,.016,.5)
    s.add(boing(500,900,.25),3.65,.10);s.add(boing(420,900,.35),5.55,.13);s.add(whoosh(.5,500,5000,.3),9.18,.2);s.add(boing(420,1000,.4),17.35,.16)
    for i in range(14):s.add(pop(700+i*70),17.5+i*.055,.05,rng.uniform(-.7,.7))
    return s
V={'navi':[.25,2.1,4.75,6.95,9.35,11.3],'museum':[.2,2.55,6.35,11.1,13.75+.65,16.6],'doku':[.2,5.25,7.9,10.6,12.0,15.9]}
def main(n):
    s=globals()[n]();m=s.render()[:int(SR*s.D)];fx=s.fx[:len(m)];vo=np.zeros(len(m))
    for i,t in enumerate(V[n]):
        x=np.load(f'{n}{i}.npy').astype(float);k=int(t*SR);x=x/np.sqrt(np.mean(x[np.abs(x)>.02]**2))*.12;e=min(len(x),len(vo)-k);vo[k:k+e]+=x[:e]
    vo=flt(vo,85,'high')
    if n=='navi':vo=.8*vo+.5*flt(vo,[500,3800],'band')
    env=np.sqrt(np.maximum(0,flt(np.abs(vo)**2,5,'low',1)));g=1-.62*np.clip(env/.045,0,1);g=np.minimum.reduce([g,np.roll(g,-int(.12*SR)),np.roll(g,int(.15*SR))]);g=np.clip(sosfilt(butter(1,4,'low',fs=SR,output='sos'),g),0,1)
    if n in('museum','doku'):
        ir=rng.normal(0,1,int(SR*(.7 if n=='museum' else .5)));ir*=np.exp(-np.arange(len(ir))/SR*(7 if n=='museum' else 10));ir=flt(ir,[300,4500],'band');ir/=np.sqrt((ir**2).sum());w=fftconvolve(vo,ir)[:len(vo)]*(.13 if n=='museum' else .08)
    else:w=0
    r=lambda x:np.sqrt((x**2).mean());m=m/r(m)*.085;y=m*g[:,None]+fx*.62*(.55+.45*g[:,None])+(vo+w)[:,None]*1.0
    y=np.tanh(y*1.25)/1.25;y[-int(.05*SR):]*=np.linspace(1,0,int(.05*SR))[:,None];wavfile.write(f'{n}_mix.wav',SR,(np.clip(y,-1,1)*32000).astype(np.int16))
    q=(m*g[:,None]+fx*.62*(.55+.45*g[:,None]));a=np.abs(vo)>.02;print(n,'voice/music dB',round(20*np.log10(r(vo[a])/r(q[a].mean(1))),1))
for n in sys.argv[1:]:main(n)
