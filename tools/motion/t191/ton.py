import sys;sys.path.insert(0,'.')
from au import *
B=60/122;TS=[b*B for b in(0,4,8,12,16,24,28,36)];D=TS[7]
m=Mix(D);P=m.put;fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
def kick():
    t=T(.28);return np.sin(2*np.pi*(52*t+38*(1-np.exp(-t*32))/32*4))*np.exp(-t*13)*.5
def hat(d=60,g=1):t=T(.09);return filt(rng.normal(0,1,len(t)),[6500,11000],'band')*np.exp(-t*d)*.28*g
def clp():
    t=T(.22);e=sum(np.where(t>=a,np.exp(-(t-a)*k),0) for a,k in((0,190),(.011,190),(.022,24)));return filt(rng.normal(0,1,len(t)),[900,5200],'band')*e*.2
# Fm9  Bbm9  Dbmaj7  Eb7 : eigene Folge
CH=[(41,[56,60,63,67]),(46,[56,61,65,68]),(49,[56,60,61,65]),(51,[55,58,61,65])]
def takt(i,t0,full=1,br=1):
    b,c=CH[i%4]
    for k in range(4):
        if full:P(kick(),t0+k*B,.95)
        if k%2 and full:P(clp(),t0+k*B,.8,.05)
        if full:P(hat(),t0+(k+.5)*B,.8,.25);P(hat(110,.5),t0+(k+.25)*B,.6,-.25);P(hat(110,.5),t0+(k+.75)*B,.6,-.25)
        if full:P(S('synth_bass_1',b-12+12,.2,.06),t0+k*B,.55);P(S('acoustic_bass',b,.3,.08),t0+k*B,.5);P(S('synth_bass_1',b+12,.14,.05),t0+(k+.5)*B,.5)
    for bt,d in((0,.35),(.75,.2),(1.5,.35),(2.5,.2),(3.25,.3)):
        for j,n in enumerate(c):P(S('bright_acoustic_piano',n+12,d,.15),t0+bt*B,.33*br,(-.3,-.1,.1,.3)[j])
    for bt in(.5,1.25,2,2.75,3.5):
        for n in c[1:]:P(S('electric_guitar_clean',n+12,.08,.05),t0+bt*B,.22*br,.45)
    m.pad([n for n in c[:3]],t0,4*B,.16*br)
mel=[[(0,72,.7),(1,75,.4),(1.5,79,.9),(3,77,.8)],[(0,77,.7),(1,80,.4),(1.5,82,.9),(3,80,.8)],[(0,80,.7),(1,84,.4),(1.5,87,.9),(3,84,.8)],[(0,82,.6),(1,85,.4),(1.5,82,.5),(2.5,79,1.2)]]
for i in range(4):
    takt(i,TS[i])
    if i:
        for bt,n,d in mel[i]:P(S('vibraphone',n,d*B,.25),TS[i]+bt*B,.42,.15)
# Wende: Band faellt weg, nur Flaeche und Ticken
t=TS[4];m.pad([53,60,63],t,4*B,.34);m.pad([53,60,65],t+4*B,4*B,.38)
for k in range(4,8):
    for q in((0,.5) if k<6 else (0,.25,.5,.75)):P(hat(80,.8),t+(k+q)*B,.35+.07*(k-4))
for k in range(4):P(S('electric_piano_1',[60,63,67,72][k],.7),t+(4+k)*B,.4,-.1)
x=filt(rng.normal(0,1,int(2*B*SR)),[600,5000],'band')*np.linspace(0,1,int(2*B*SR))**2.5*.16;P(x,TS[5]-2*B,1)
# Dur: alles auf
CH=[(49,[56,60,61,65]),(51,[55,58,63,67]),(44,[56,60,63,67]),(44,[56,60,63,67])]
takt(0,TS[5],1,1.25);takt(1,TS[6],1,1.0)
for i,n in enumerate((68,72,75,80)):P(S('brass_section',n-(3 if i==1 else 0)*0,.5,.2),TS[5],.2,(-.4,-.1,.1,.4)[i])
for bt,n in((0,80),(1,84),(1.5,87),(2.5,89),(3,87)):P(S('vibraphone',n,.6,.3),TS[5]+bt*B,.5,.1)
t=TS[6]+4*B;m.pad([56,60,63],t,4.2*B,.32);P(S('acoustic_bass',44,2),t,.8);P(kick(),t,.9)
for i,n in enumerate((68,72,75,79,80)):P(S('bright_acoustic_piano',n,2.2,.5),t+i*.03,.36,(-.4,-.2,0,.2,.4)[i])
# Geraeusche genau auf dem Bild
cp=lambda t:np.interp(t,[0,TS[1],TS[2],TS[3],7.5],[.75,2.4,6.4,9.4,12])
tt=np.linspace(0,7.5,3000);
for i in range(1,12):fx(rec(f'card-slide-{i%8+1}',hi=7000),float(tt[np.argmax(cp(tt)>=i+.1)]),.22,-.45)
for k in(1,2,3):fx(rec(f'whoosh-{k}',hi=6000)[:int(.5*SR)],TS[k]-.12,.2,.2)
fx(rec('ground_slam-1',hi=3000)[:int(.5*SR)],TS[1]+B,.55,.2);fx(rec('impactPlank_medium_001'),TS[1]+B-.005,.75,.2)
r=rec('phone_ring-1',lo=300,hi=6500);n=int(1.2*B*SR)
for k in(0,2):y=r[:n].copy();y[-900:]*=np.linspace(1,0,900);fx(y,TS[2]+k*B+.03,.42,.2)
for i in range(2):fx(rec(f'chip-lay-{i+1}'),TS[3]+.14+i*.08,.5,-.1)
for i in range(8):fx(rec(f'chips-stack-{i%6+1}',rate=1+.035*i),TS[3]+.32+i*.125,.55,.35)
t4=TS[4];fx(rec('switch_001'),t4,.35);fx(rec('mouseclick1'),t4+.55,.7);fx(rec('paper-2',hi=8000)[:int(.7*SR)],t4+.68,.4,-.1)
fx(rec('mouserelease1'),t4+4*B,.6);fx(rec('whoosh-4')[:int(.6*SR)],t4+4*B+.05,.45);fx(rec('impactSoft_medium_001'),t4+4*B+.62,.45)
fx(rec('mouseclick1'),TS[5]-.5,.8);fx(rec('mouserelease1'),TS[5]-.38,.5);fx(rec('whoosh-1')[:int(.6*SR)],TS[5]-.45,.5)
fx(rec('impactPlank_medium_000',rate=1.15),TS[5]-.012,1.25);fx(rec('impactWood_medium_000',rate=1.3),TS[5]-.012,.8)
P(S('vibraphone',87,1.5,.5),TS[6]+6*B,.35,.1)
for i in range(12):fx(rec(f'click_00{i%5+1}')[:int(.08*SR)],TS[6]+.75+i*.08,.13,.1)
m.out('ton.wav',wet=(.08,.09,.05),room=1.0)
