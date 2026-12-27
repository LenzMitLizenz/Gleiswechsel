import sys;sys.path.insert(0,'.')
from au import *
B=.5;TS=[b*B for b in(0,4,8,12,16,22,27,35)];D=TS[7];m=Mix(D);P=m.put;fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
def shk(g=1):t=T(.07);return filt(rng.normal(0,1,len(t)),[5000,10500],'band')*np.sin(np.pi*t/.07)**2*.2*g
def kick():t=T(.22);return np.sin(2*np.pi*(58*t+30*(1-np.exp(-t*35))/35*4))*np.exp(-t*15)*.42
snap=lambda:filt(rng.normal(0,1,int(.12*SR)),[1500,4200],'band')*np.exp(-T(.12)[:int(.12*SR)]*55)*.3
CH=[(43,[59,62,66,69]),(40,[59,62,67,71]),(45,[60,64,67,71]),(38,[60,62,66,69])]
MEL=[[(0,83),(.5,86),(1.5,81),(2,83),(3,78),(3.5,81)],[(0,83),(.5,86),(1.5,88),(2,86),(3,83)],[(0,84),(.5,88),(1.5,83),(2,84),(3,79),(3.5,83)],[(0,81),(.5,84),(1,86),(1.5,90),(2,88),(2.5,86),(3,84),(3.5,81)]]
def takt(i,t,g=1,mel=1):
    b,c=CH[i%4]
    for k in(0,1.5,2,3.5):P(S('acoustic_bass',b if k<2 else b+7 if k==2 else b+12,.35),t+k*B,.75*g)
    for k in range(4):
        if k%2==0:P(kick(),t+k*B,.8*g)
        else:P(snap(),t+k*B,.7*g,.1)
        for q in(0,.5):P(shk(1 if q else .5),t+(k+q)*B,.8*g,.3)
    for k in(.5,1,1.5,2.5,3,3.5):
        for n in c[1:]:P(S('pizzicato_strings',n,.2),t+k*B,.24*g,-.35)
    if mel:
        for k,n in MEL[i%4]:P(S('marimba',n,.45),t+k*B,.55*g,.2);P(S('marimba',n-12,.45),t+k*B,.3*g,.1)
    m.pad(c[:3],t,4*B,.09*g)
for i in range(4):takt(i,TS[i],.75 if i==0 else 1,1)
t=TS[4];m.pad([57,60,64],t,3*B,.28);m.pad([57,60,66],t+3*B,3*B,.3)
for k in range(2,6):P(S('pizzicato_strings',[62,66,69,72][k-2],.3),t+k*B,.5,-.1)
P(filt(rng.normal(0,1,int(B*2*SR)),[700,5000],'band')*np.linspace(0,1,int(B*2*SR))**2.5*.14,TS[5]-2*B,1)
takt(0,TS[5],1.05);P(S('acoustic_bass',38,.4),TS[5]+4*B,.8);
for n in(66,69,72,74):P(S('pizzicato_strings',n,.3),TS[5]+4*B,.35)
takt(0,TS[6],.8,0);takt(2,TS[6]+4*B,.7,0) if 0 else None
for k,n in((0,83),(1,86),(2,90),(3,88)):P(S('marimba',n,.6),TS[6]+k*B,.5,.2)
t=TS[6]+4*B;m.pad([55,59,62,66],t,4.4*B,.24);P(S('acoustic_bass',43,2),t,.8);P(kick(),t,.8)
for i,n in enumerate((67,71,74,78,83)):P(S('marimba',n,1.2),t+i*.05,.45,(-.4,-.2,0,.2,.4)[i]);
P(S('vibraphone',90,1.4,.5),t+2*B,.3,.2)
al=rec('impactBell_heavy_000',lo=500);
for k in range(0,4,2):
    for i in range(11):fx(S('vibraphone',98+(i%2)*3,.05,.04),k*B+i*.057,.3,-.25)
fx(rec('confirmation_001'),.05,.0+.2,.4)
for i in range(1,4):fx(rec(f'whoosh-{i}',hi=6000)[:int(.45*SR)],TS[i]-.14,.2,-.3);fx(rec('drop_002'),TS[i]+.12,.4,.4)
def pfiff(t,d):x=T(d);w=np.sin(2*np.pi*(2350*x+38*np.sin(2*np.pi*27*x)/27*4))*np.minimum(1,np.minimum(x/.02,(d-x)/.05))+.25*filt(rng.normal(0,1,len(x)),[2000,5000],'band');fx(w*.16,t,.5,-.3)
pfiff(TS[1]+.02,.16);pfiff(TS[1]+.25,.34);pfiff(TS[1]+2*B,.3)
fx(rec('impactSoft_medium_001'),TS[2]+1.5*B,.7,-.2);fx(rec('impactPlank_medium_002',hi=5000),TS[2]+1.5*B,.45,-.2)
tt=.1
for i in range(15):
    fx(rec('ding-1' if i%2 else 'ding-2',rate=1+.004*i,lo=700)[:int(.4*SR)]*np.exp(-T(.4)*6)[:len(rec('ding-1' if i%2 else 'ding-2',rate=1+.004*i,lo=700)[:int(.4*SR)])],TS[3]+tt,.3,-.3);tt+=max(.06,.2-.014*i)
t=TS[4];fx(rec('mouseclick1'),t+.55,.75);fx(rec('back_001'),t+.9,.35)
for i in range(10):fx(rec(f'click_00{i%5+1}')[:int(.09*SR)],t+1.05+i*.075,.32,.1)
fx(rec('confirmation_002'),t+1.9,.4);fx(rec('mouseclick1'),TS[5]-.5,.8);fx(rec('mouserelease1'),TS[5]-.36,.5);fx(rec('whoosh-4')[:int(.6*SR)],TS[5]-.46,.45);fx(rec('pop-1'),TS[5]+.0,.7)
fx(rec('select_001'),TS[6]+.8,.3);fx(rec('select_002'),TS[6]+1.15,.3);fx(rec('confirmation_001'),TS[6]+1.95,.45)
m.out('tonA.wav',wet=(.09,.09,.05),room=.9)
