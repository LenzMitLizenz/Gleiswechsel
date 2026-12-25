import sys,numpy as np
src=open('../t170_172/music.py').read();exec(src[:src.index('def navi()')])
def clunk(f=190):t=tt(.22);return (np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*3.2*t)*np.exp(-t*20))*np.exp(-t*20)
def quack():t=tt(.16);return flt(np.sign(np.sin(2*np.pi*np.cumsum(420-900*t)/SR)),[500,2600],'band')*np.sin(np.pi*t/.16)*.6
def splash(d=.6):n=int(SR*d);return flt(rng.normal(0,1,n),[500,5200],'band')*np.exp(-np.arange(n)/SR*7)
def drip():t=tt(.12);return np.sin(2*np.pi*np.cumsum(700+5200*t)/SR)*np.exp(-t*32)
def squeak():t=tt(.3);return flt(np.sin(2*np.pi*np.cumsum(900+240*np.sin(2*np.pi*7*t))/SR),[600,4000],'band')*np.sin(np.pi*t/.3)
def drums(s,t0,t1,b,lv=1):
    for i,t in enumerate(np.arange(t0,t1-.01,b)):
        s.n(9,t,K,.1,int(92*lv));s.n(9,t+b/2,OH,.08,int(58*lv))
        if i%2:s.n(9,t,SN,.1,int(86*lv));s.n(9,t,CP,.1,int(66*lv))
        for q in range(4):s.n(9,t+q*b/4,HH,.04,int(46*lv))
def hahn():
    s=Song(19.5);b=.5
    for a in[(0,28,0,88,44),(1,36,0,112,64),(2,4,0,84,80),(3,61,0,84,50),(4,16,0,84,64),(5,13,0,92,30)]:s.inst(*a)
    s.inst(9,0,128,vol=90);ch=[(40,[59,62,67]),(45,[61,64,67]),(40,[59,62,66]),(43,[59,62,67])]
    def funk(t0,t1,d=1,brass=0):
        drums(s,t0,t1,b,d)
        for i,t in enumerate(np.arange(t0,t1-.01,b)):
            ba,no=ch[int(t//2)%4];s.n(1,t,ba,.18,104);s.n(1,t+.25,ba+12,.08,84);s.n(1,t+.375,ba+7 if i%2 else ba+10,.1,88)
            for q in(.125,.25,.4375):
                for m in no:s.n(0,t+q,m+12,.05,72)
            for m in no:s.n(4,t+(.25 if i%2 else 0),m,.2,62)
            if brass and i%4==3:
                for m in no:s.n(3,t+.25,m+12,.12,92);s.n(3,t+.375,m+14,.1,84)
    funk(0,5,.95,1)
    for i,t in enumerate(np.arange(5,8.99,.5)):
        ba,no=ch[int(t//2)%4];s.n(1,t,ba,.4,80)
        for j,m in enumerate(no):s.n(2,t+j*.125,m+12,.5,74)
        s.n(9,t,HH,.05,46)
    funk(9,11.5,1.1,1)
    for i in range(20):s.n(5,9+i*.125,76+(i%4)*2+i//5,.08,92)
    for i,m in enumerate([67,71,74,79,83]):s.n(2,11.75+i*.07,m,1.2,96)
    funk(12,15,.75)
    for t,m in[(12,79),(12.25,81),(12.5,83),(13,86),(13.5,83),(13.75,81),(14,79),(14.5,74)]:s.n(5,t,m,.3,94)
    funk(15,18.5,1,1)
    for t,m in[(15,83),(15.5,83),(15.75,86),(16.5,83),(17,79),(17.25,81),(17.5,83),(18,86)]:s.n(5,t,m,.3,92);s.n(3,t,m-12,.2,72)
    for m in(43,55,59,62,67,71,79):s.n(2,18.5,m,1,92)
    s.n(9,18.5,49,1,74);s.n(9,18.5,K,.1,100)
    n=int(SR*19.5);w=flt(rng.normal(0,1,n),[700,4200],'band');t=np.arange(n)/SR
    e=np.interp(t,[0,4.8,5.1,7.1,8.4,8.8,9,11.5,11.9,14.9,15.2,17.3,18.9],[.03,.03,.05,.05,0,0,.09,.09,.01,.01,.035,.035,0]);s.fx[:n]+=(w*e)[:,None]
    for t in np.arange(.1,2.5,.52):s.add(whoosh(.2,900,4000,.5),t,.09)
    for t in np.arange(9.1,11.2,.26):s.add(splash(.2),t,.12,-.2)
    for t in(7.15,7.6,8.05,17.35,17.8,18.3):s.add(squeak(),t,.07,-.4)
    for t in(9.6,11.0,16.2):s.add(quack(),t,.16,.3)
    for t in(8.9,10.15,11.4,12.65,13.9):s.add(drip(),t,.13,.3)
    for t in(2.7,5.0,9.9,12.2,17.5):s.add(pop(),t,.15)
    for t in(4.6,8.55,11.55,14.6):s.add(whoosh(.45,300,4000,.6),t,.13)
    for i,m in enumerate((79,83,86)):s.add(noteB(m),8.45+i*.06,.1)
    for t in np.arange(12.4,13.8,.24):s.add(clunk(150),t,.05,.4)
    return s
def ballon():
    s=Song(20.0);b=.4
    for a in[(0,46,0,96,44),(1,32,0,104,64),(2,9,0,86,84),(3,73,0,88,50),(4,48,0,74,64),(5,45,0,96,34),(6,11,0,90,72)]:s.inst(*a)
    s.inst(9,0,128,vol=78);pr=[(48,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67])]
    def walz(t0,t1,v=80,k=0,st=0):
        i=0
        for t in np.arange(t0,t1-.01,3*b):
            ba,no=pr[i%4];s.n(1,t,ba,.5,92)
            for q in(1,2):
                for m in no:s.n(5,t+q*b,m+12*0,.15,v)
            if st:
                for m in no:s.n(4,t,m,3*b,58+st*8)
            if k:s.n(9,t,K,.1,70);s.n(9,t+b,HH,.05,50);s.n(9,t+2*b,HH,.05,50)
            i+=1
    walz(0,2.4,80);
    for t,m in[(0,76),(.8,79),(1.2,84),(1.8,79),(2.0,76)]:s.n(3,t,m,.35,88)
    walz(2.4,9.6,84,1,1)
    TB=[2.7,3.9,5.1,6.2,6.65,7.1,7.5,7.85,8.2,8.5,8.8,9.1]
    for i,t in enumerate(TB):
        m=[60,62,64,65,67,69,71,72,74,76,77,79][i]+12
        for j,d in enumerate((0,4,7)):s.n(6,t+j*.05,m+d,.9,98-j*12)
        s.n(2,t,m+12,.6,80);s.add(pop(420+i*40),t,.2,.2);s.add(whoosh(.5,500,3500,.4),t+.1,.07,-.6)
        s.add(flt(rng.normal(0,1,int(SR*.22)),[2500,7000],'band')*np.abs(np.sin(2*np.pi*13*tt(.22)))[:int(SR*.22)],t+.05,.05,.6)
    s.add(boom(80,.5),9.62,.2)
    for m in(48,55,59,62):s.n(4,9.7,m,2,70)
    for t in(10.0,10.5,11,11.5):s.n(1,t,43,.2,84)
    for t in np.arange(12.1,13.4,.42):s.n(5,t,55,.1,60);s.n(9,t,37,.05,54)
    s.n(3,12.3,67,.25,80);s.n(3,12.6,66,.6,80)
    for i in range(12):s.n(6,14+i*.045,72+[0,2,4,5,7,9,11,12,14,16,17,19][i],.8,90);s.add(pop(600+i*50),14+i*.045,.06,.3)
    walz(13.7,18.5,92,1,3)
    for t,m in[(14.9,84),(15.3,86),(15.7,88),(16.1,91),(16.9,88),(17.3,86),(17.7,84),(18.1,83)]:s.n(3,t,m,.4,94);s.n(2,t,m,.4,80)
    for m in(36,48,60,64,67,72,84):s.n(0,18.5,m,1.4,92);s.n(4,18.5,m,1.1,70)
    s.n(9,18.5,49,1,56)
    for t in(3.15,4.55,9.95,12.2,14.2,18):s.add(pop(),t,.14)
    s.add(whoosh(1.2,300,3000,.7),13.8,.13,.3);s.add(boing(400,900,.3),17.55,.1,-.4)
    return s
def turm():
    s=Song(20.0);b=.46875
    for a in[(0,24,0,92,44),(1,32,0,110,64),(2,114,0,100,80),(3,12,0,92,34),(4,16,0,70,64),(5,58,0,90,60),(6,48,0,72,64)]:s.inst(*a)
    s.inst(9,0,128,vol=88);pr=[(43,[59,62,67]),(48,[60,64,67]),(50,[57,62,66]),(43,[59,62,67])]
    def cal(t0,t1,lv=1,mel=1):
        for i,t in enumerate(np.arange(t0,t1-.01,b*2)):
            ba,no=pr[i%4]
            for q,m in((0,ba),(1.5,ba+7),(2.5,ba+4),(3,ba)):s.n(1,t+q*b/2,m,.2,int(100*lv))
            for q in(1,2,3):
                for m in no:s.n(0,t+q*b/2,m,.1,int(80*lv))
            for q in range(8):s.n(9,t+q*b/4,82 if q%2 else 70,.05,int((66 if q%4==2 else 48)*lv))
            for q in(0,3,6):s.n(9,t+q*b/4,64 if q else 63,.1,int(84*lv))
            s.n(9,t,K,.1,int(84*lv));s.n(9,t+b,K,.1,int(80*lv))
            if mel:
                for q,m in[((0,79),(1.5,83),(3,86),(4,83),(6,79)),((0,84),(1.5,83),(3,81),(4,79),(6,76)),((0,78),(1.5,81),(3,86),(4,84),(6,81)),((0,83),(1.5,79),(3,74),(4,79),(6,83))][i%4]:s.n(2,t+q*b/4,m-7*0,.3,int(98*lv))
    cal(0,2.8)
    # oben: es wird eng
    for i,t in enumerate(np.arange(3,6.8,.235)):s.n(3,t,67+[0,1,0,-1][i%4]+i//4,.08,62+i*2);s.n(1,t,43,.1,70+i)
    for m in(55,58,61):s.n(6,3,m,3.7,60)
    cal(7.05,10.2,.85)
    for i,t in enumerate(np.arange(10.4,12.7,.117)):s.n(3,t,70+[0,1,0,-1][i%4]+i//3,.07,min(112,72+i*2));s.n(1,t,43 if i%2 else 44,.08,90)
    for m in(55,58,61,64):s.n(6,10.4,m,2.3,82)
    s.n(5,12.3,43,.5,90)
    cal(12.9,18.4,1.05)
    for m in(43,55,59,62,67,71,79):s.n(0,18.55,m,1.2,96);s.n(2,18.55,m+12,1.2,78) if m>60 else 0
    s.n(9,18.55,49,1,60);s.n(9,18.55,K,.1,96)
    for t in(3.1,4.0,4.9,5.7):s.add(pop(700),t,.2)
    for t in(2.55,6.75,10.05,12.6,15.05):s.add(whoosh(.5,300,4000,.6),t,.13)
    s.add(splash(.4),7.65,.16,.3);s.add(boing(700,1300,.2),7.7,.1);s.add(splash(.3),8.4,.1,.3);s.add(splash(1.0),12.95,.3,.1)
    for t in(8.7,18.0):s.add(pop(),t,.15)
    r=int(SR*1.7);s.add(flt(rng.normal(0,1,r),[800,7000],'band')*np.sin(np.pi*np.arange(r)/r),11.0,.07);s.add(boom(44,1.2),11.15,.35)
    for i,m in enumerate((79,83,86)):s.add(noteB(m),8.45+i*.06,.09)
    for t in(13.6,16.6):s.add(quack(),t,.15,-.2)
    for t in np.arange(16.1,18.5,.3):s.add(clunk(260),t,.035,-.5)
    return s
for n in sys.argv[1:]:
    s=globals()[n]();m=s.render()[:int(SR*s.D)];fx=s.fx[:len(m)];m=m/np.sqrt((m**2).mean())*.1;y=np.tanh((m+fx*.8)*1.2)/1.2;y[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
    wavfile.write(n+'_mix.wav',SR,(np.clip(y,-1,1)*32000).astype(np.int16));print(n,[round(20*np.log10(np.sqrt((y[i*SR:(i+2)*SR]**2).mean())),1) for i in range(0,int(s.D)-1,2)],'fx',round(20*np.log10(np.sqrt((fx**2).mean())*.8/.1),1))
