import re,numpy as np
src=open('../t170_172/music.py').read();exec(src[:src.index('def navi()')])
D=19.6;s=Song(D)
# 0 Pizzicato, 1 Kontrabass, 2 Vibraphon, 3 Klarinette, 4 Rhodes, 5 Marimba, 6 Streicher, 9 Schlagzeug
for a in[(0,45,0,104,50),(1,32,0,112,64),(2,11,0,92,84),(3,71,0,84,40),(4,4,0,84,64),(5,12,0,96,30),(6,48,0,60,64)]:s.inst(*a)
s.inst(9,0,128,vol=88)
b=.5;ch=[(41,[60,65,68]),(37,[61,65,68]),(44,[60,63,68]),(39,[58,63,67])]  # f-Moll, schleichend
def sneak(t0,t1,v=80,busy=0):
    k=0
    for t in np.arange(t0,t1-.01,b):
        ba,no=ch[int(t//2)%4];s.n(1,t,ba if k%2==0 else ba+7,.35,92)
        s.n(0,t+b/2,no[k%3],.2,v);s.n(0,t+b/2,no[(k+1)%3]+12,.2,v-12)
        if busy:
            for j in range(4):s.n(5,t+j*b/4,no[(j+k)%3]+12+(12 if j==3 else 0),.1,70+busy*4)
        s.n(9,t,K if k%2==0 else SN if busy else 37,.1,70+busy*6);s.n(9,t+b/2,HH,.05,46+busy*5);k+=1
sneak(0,5,82)
for t,m in[(0,77),(.5,75),(.75,72),(1.5,68),(2,72),(2.5,70),(3.5,68),(4,65),(4.5,67)]:s.n(3,t,m,.3,86)
# sie: ruhig, Dur
for i,(ba,no) in enumerate([(44,[60,63,67,72]),(41,[60,63,68,72])]):
    t=5+i*2;s.n(1,t,ba,1.6,86);s.n(1,t+1.5,ba+7,.4,76)
    for j,m in enumerate(no):s.n(4,t+j*.03,m,1.8,66);s.n(2,t+.5+j*.25,m+12,.8,74)
    for q in range(4):s.n(9,t+q*.5,HH,.05,38)
for t,m in[(7.35,60),(7.95,63),(8.55,68)]:
    for d in(0,12):s.n(2,t+.2,m+d+4*(0),1,96)
s.n(1,9-.0,39,.4,80)
sneak(9,11,92,3)
for i in range(16):s.n(3,9+i*.125,72+[0,1,0,-1,3,1,0,-1][i%8]+i//4,.1,92)
s.n(3,11.05,53,.9,84);s.n(1,11.05,41,.8,92)
# Wendung
for i,m in enumerate([68,72,75,80]):s.n(2,12.35+i*.07,m,1.4,104)
prog=[(44,[60,63,68]),(39,[58,63,67]),(41,[60,65,68]),(37,[61,65,68])]
for i,t in enumerate(np.arange(12.5,19.01,b)):
    ba,no=prog[(i//4)%4] if t<18.4 else prog[0]
    if t>=18.5:break
    s.n(1,t,ba,.4,100);s.n(1,t+.375,ba+12,.12,78)
    for m in no:s.n(4,t+.25,m,.2,78);s.n(0,t+.25,m+12,.15,80)
    s.n(9,t,K,.1,96);s.n(9,t+.25,OH,.1,54)
    if i%2:s.n(9,t,SN,.1,84);s.n(9,t,CP,.1,60)
    for q in(0,.125,.25,.375):s.n(9,t+q,HH,.04,44)
for t,m in[(12.5,80),(13,79),(13.25,80),(13.5,84),(14.25,82),(14.5,84),(15,87),(15.5,84),(16,82),(16.25,80),(16.5,79),(17,80),(17.5,75),(17.75,80),(18,84)]:s.n(2,t,m,.45,94);s.n(3,t,m-12,.3,70)
for m in(44,56,60,63,68,80):s.n(4,18.5,m,1.1,86);s.n(2,18.5,m+12,1.1,74)
s.n(9,18.5,K,.1,100);s.n(9,18.5,49,1,60)
# Geräusche
TP=[(0,0),(1.0,1),(2.3,2),(4.3,5),(5.4,10),(7.4,30),(9.2,62),(11.0,98)];TT=np.interp(range(1,99),[p[1] for p in TP],[p[0] for p in TP])
foc=lambda t:.3 if 5<t<9.2 else 1
for i,t in enumerate(TT):
    k=1 if i<6 else .42;s.add(whoosh(.24,900,6500,.35),t-.05,.15*k*foc(t),-.35);s.add(flt(rng.normal(0,1,1800),[1500,6000],'band')*np.exp(-np.arange(1800)/260),t+.75,.11*k*foc(t),.2)
s.add(whoosh(.24,900,6500,.35),1.1,.12,.2)
for t in(2.95,5.2,9.45,11.0,17.8):s.add(pop(),t,.14)
c=tt(.32)
for t in(2.45,17.25):s.add(np.sin(2*np.pi*1200*c)*(np.sin(2*np.pi*22*c)>0)*np.exp(-c*3),t,.045,.3)
def clunk():t=tt(.22);return (np.sin(2*np.pi*190*t)+.6*np.sin(2*np.pi*613*t)*np.exp(-t*20)+.5*np.sin(2*np.pi*1370*t)*np.exp(-t*30))*np.exp(-t*20)
for t in(7.57,8.17,8.77):s.add(clunk(),t,.24);s.add(whoosh(.3,300,2500,.8),t-.3,.1)
s.add(boom(90,.4),11.15,.2,-.3)
for i,t in enumerate(np.arange(12.95,14.3,.2)):s.add(clunk(),t,.06);s.add(clunk(),t+.07,.05)
for i,m in enumerate((80,84,87)):s.add(noteB(m),14.4+i*.06,.10,.4)
s.add(whoosh(.5,300,4000,.6),4.75,.12);s.add(whoosh(.5,300,4000,.6),8.85,.12);s.add(whoosh(.5,300,4000,.6),11.65,.12);s.add(whoosh(.6,300,3000,.6),14.95,.10)
m=s.render()[:int(SR*D)];fx=s.fx[:len(m)];m=m/np.sqrt((m**2).mean())*.1;y=np.tanh((m+fx*.8)*1.2)/1.2;y[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
wavfile.write('a_mix.wav',SR,(np.clip(y,-1,1)*32000).astype(np.int16));print(round(20*np.log10(np.sqrt((fx**2).mean())*.8/.1),1))
for a,e in((0,5),(5,9),(9,11),(11,12.5),(12.5,19)):print(a,round(20*np.log10(np.sqrt((y[int(a*SR):int(e*SR)]**2).mean())),1))
