# t184: Der Hebel gibt den Takt. Allein: ein Schlag, eine Gitarre. Zu zweit: Klatschen, Bass, volle Gitarre.
import numpy as np
src=open('../t170_172/music.py').read();exec(src[:src.index('def navi()')])
D=21.5;s=Song(D)
for a in[(0,25,0,108,54),(1,32,0,104,64),(2,78,0,84,76),(3,24,0,98,44),(4,48,0,60,64),(5,105,0,84,84),(6,14,0,76,64)]:s.inst(*a)
s.inst(9,0,128,vol=96)
def clunk(f=170):t=tt(.2);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*3.3*t))*np.exp(-t*24)
def squeak(a=700,d=.32):t=tt(d);return flt(np.sin(2*np.pi*np.cumsum(a+260*np.sin(2*np.pi*3*t))/SR),[500,4000],'band')*np.sin(np.pi*t/d)
CH=[(38,[50,57,62,66]),(43,[55,59,62,67]),(47,[54,59,62,66]),(45,[57,61,64,69])]
def solo(ts,mel):
    for i,t in enumerate(ts):
        s.add(clunk(),t,.16);s.add(squeak(620+60*(i%2)),t+.12,.05,-.2);s.n(9,t,K,.1,74)
        for j,m in enumerate(mel[i%len(mel)]):s.n(3,t+j*.13,m,.9,92-j*6)
def zwei(t0,t1,h=np.pi/9,mel=1):
    k0=int(np.ceil((t0*9-np.pi/2)/np.pi));i=0
    while True:
        t=(np.pi/2+(k0+i)*np.pi)/9
        if t>t1:break
        ba,no=CH[(i//4)%4]
        s.n(9,t,K if i%2==0 else CP,.1,100 if i%2==0 else 112);s.add(clunk(150 if i%2 else 190),t,.05)
        if i%2:s.n(9,t,SN,.1,52)
        for q in(0,.5):s.n(9,t+q*h,82,.05,64 if q else 48)
        s.n(1,t,ba if i%4!=3 else ba+7,.28,104)
        for q,v in((0,92),(.5,70)):
            for j,m in enumerate(no if q==0 else no[::-1]):s.n(0,t+q*h+j*.009,m,.24,v)
        if i%2==0:
            for j,m in enumerate(no[1:]):s.n(5,t+h*(.5+j*.5),m+12,.15,74)
        if mel:
            m=[78,None,81,78,79,None,83,81,78,None,76,74,76,78,81,None][i%16]
            if m:s.n(2,t,m,h*.9,94)
        i+=1
solo([(np.pi/2+k*np.pi)/3.2 for k in range(3)],[[50,57,62],[50,57,61],[47,54,59]])
for i,(t,m) in enumerate([(3.0,59),(3.35,57),(3.7,55),(4.05,54),(4.4,52),(4.75,50),(5.1,49),(5.45,47)]):s.n(3,t,m,.6,96);s.n(3,t+.17,m+12,.3,70)
for m in(47,54,59):s.n(4,2.9,m,2.9,72)
for i in range(13):
    t=2.75+i*.2;s.add(whoosh(.45,700,6000,.5),t+.1,.1,.6-i%3*.5)
    if i%4==1:s.add(clunk(230),t+.63,.13);s.n(9,t+.63,37,.1,92)
for t in np.arange(3.6,5.6,.24):s.add(clunk(320),t,.045)
s.add(squeak(900,.4),5.55,.08)
for t,no in((5.9,[50,57,62,66]),(6.7,[55,59,62,67]),(7.6,[57,61,64,69])):
    for j,m in enumerate(no):s.n(3,t+j*.07,m,1,90)
for t in np.arange(5.05,5.7,.2):s.add(clunk(110),t,.08,-.6)
for t,f in((6.4,520),(7.45,430),(10.7,560),(16.9,520),(17.55,430)):s.add(pop(f),t,.2)
for t in(7.55,17.6):s.add(whoosh(.18,2000,8000,.4),t,.12)
for t0 in(8.5,18.0):
    s.add(boing(220,700,.5),t0+.05,.14);s.add(whoosh(.7,400,5000,.7),t0,.13);s.add(boom(58,.5),t0+.8,.4);s.n(9,t0+.8,49,1.2,78)
    for j,m in enumerate((57,61,64,69,73,76)):s.n(0,t0+.2+j*.1,m,.3,76+j*5)
zwei(9.35,13.15)
for i in range(13):
    t=9.9+i*.21
    if t<12.7:s.add(whoosh(.3,900,6000,.6),t,.07,.5);s.add(pop(300+i*22),t+.47,.09,.3)
s.add(whoosh(.9,300,4000,.8),12.5,.12)
for j,m in enumerate((38,50,57,62,66,69,74)):s.n(0,13.4+j*.02,m,2.2,108);s.n(4,13.4,m,2.2,78) if m>45 else 0
s.n(9,13.4,49,1.5,92);s.n(9,13.4,K,.1,110)
for t in(13.75,14.1,14.8,15.15):s.n(6,t,81,1,96);s.add(noteB(93,.8),t,.05,.4)
for t in np.arange(13.75,15.3,.35):s.n(9,t,CP,.1,96)
for t,m in((13.75,78),(14.1,81),(14.45,86)):s.n(2,t,m,.32,96)
solo([15.95,16.45],[[50,57,62],[47,54,59]])
for t,no in((16.95,[55,59,62,67]),(17.6,[57,61,64,69])):
    for j,m in enumerate(no):s.n(3,t+j*.07,m,.8,90)
zwei(18.85,20.6);s.add(pop(620),19.4,.16)
for j,m in enumerate((38,50,57,62,66,69,74)):s.n(0,20.72+j*.015,m,.9,108)
s.n(9,20.72,K,.1,108);s.n(9,20.72,CP,.1,112);s.n(9,20.72,49,1,72)
m=s.render()[:int(SR*D)];fx=s.fx[:len(m)];m=m/np.sqrt((m**2).mean())*.1;y=np.tanh((m+fx*.8)*1.2)/1.2;y[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
wavfile.write('mix.wav',SR,(np.clip(y,-1,1)*32000).astype(np.int16))
print([round(20*np.log10(np.sqrt((y[i*SR:(i+1)*SR]**2).mean())),1) for i in range(21)],'fx',round(20*np.log10(np.sqrt((fx**2).mean())*.8/.1),1))
