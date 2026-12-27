import sys;sys.path.insert(0,'.')
from au import *
B=60/126;TS=[b*B for b in(0,4,8,12,16,27,36)];D=TS[6];m=Mix(D);P=m.put;fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
def kick():t=T(.25);return np.sin(2*np.pi*(50*t+42*(1-np.exp(-t*30))/30*4))*np.exp(-t*13)*.5
def sn():t=T(.18);return (filt(rng.normal(0,1,len(t)),[1200,7000],'band')*np.exp(-t*26)*.28+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.2)
def hat(d=70,g=1):t=T(.1);return filt(rng.normal(0,1,len(t)),[7000,11500],'band')*np.exp(-t*d)*.24*g
CH=[(40,[62,66,67,71]),(45,[61,64,67,71]),(38,[61,64,66,69]),(43,[59,62,66,69])]
BL=[(0,0,.4),(.75,0,.15),(1,12,.15),(1.5,7,.2),(2,0,.3),(2.75,10,.15),(3,12,.2),(3.5,7,.2)]
def takt(i,t,g=1,d=1):
    b,c=CH[i%4]
    for k,n,l in BL:P(S('electric_bass_finger',b+n,l,.05),t+k*B,.8*g)
    if d:
        for k in(0,1.5,2.25):P(kick(),t+k*B,.85*g)
        for k in(1,3):P(sn(),t+k*B,.85*g,.05)
        for k in range(8):P(hat(35 if k==7 else 75,1 if k%2 else .6),t+k*B/2,.8*g,.3)
    for k in(.25,.75,1.75,2.5,3.25):
        for n in c[1:]:P(S('clavinet',n,.08,.04),t+k*B,.2*g,-.4)
    for n in c:P(S('electric_piano_1',n,.9),t,.2*g,.35)
M=[[(1,78,.4),(1.5,79,.3),(2,83,.8)],[(1,81,.3),(1.5,79,.3),(2,76,.8)],[(1,78,.3),(1.5,81,.3),(2,85,.8)],[(.5,83,.3),(1,81,.3),(1.5,79,.3),(2,78,.9)]]
for i in range(4):
    takt(i,TS[i],.8 if i==0 else 1)
    for k,n,l in M[i]:P(S('muted_trumpet',n,l*B),TS[i]+k*B,.3,.15)
# Wende: nur Bass, Finger und je Frage ein Akkord hoeher
t=TS[4]
for j in range(11):
    P(hat(90,.7),t+(j+.5)*B,.6,.3)
    if j%2:P(sn()*.35,t+j*B,.8)
    P(S('electric_bass_finger',[45,45,43,43,42,42,40,40,45,47,47][j],.35,.08),t+j*B,.6)
for i,c in enumerate(([61,64,69],[62,67,71],[61,66,69],[64,67,71])):
    q=t+(2+i*2)*B
    for n in c:P(S('electric_piano_1',n+(12 if i==3 else 0),.9),q,.38,(-.2,0,.2)[c.index(n)])
    P(S('vibraphone',[81,83,85,88][i],.7,.3),q,.42,.2);fx(rec('pop-1',rate=1+.06*i),q-.01,.5);fx(rec(f'card-slide-{i+1}',hi=8000),q-.05,.22,-.2)
P(filt(rng.normal(0,1,int(B*2*SR)),[700,5000],'band')*np.linspace(0,1,int(B*2*SR))**2.5*.14,TS[5]-2*B,1)
t=TS[5];CH=[(38,[61,64,66,69]),(43,[59,62,66,71])];takt(0,t);takt(1,t+4*B)
for k,n,l in((0,81,.5),(1,85,.3),(1.5,88,.3),(2,90,1.2),(4.5,86,.3),(5,88,.3),(5.5,90,.3),(6,93,1.5)):P(S('muted_trumpet',n-12 if n>88 else n,l*B),t+k*B,.3,.15);P(S('vibraphone',n,.5,.3),t+k*B,.22,-.1)
q=t+8*B
for i,n in enumerate((62,66,69,73,78)):P(S('electric_piano_1',n,.6,.4),q,.35,(-.3,-.1,0,.1,.3)[i])
P(S('electric_bass_finger',38,.6,.3),q,.9);P(kick(),q,.9)
# Geraeusche
for i in range(1,4):fx(rec(f'card-slide-{i+3}',hi=8000),TS[i]-.17,.4,-.2);x=T(.26);fx(np.sin(2*np.pi*(700*x+1500*x**2))*np.sin(np.pi*x/.26)*.12,TS[i]-.05,.5)
fx(rec('spring-1')[:int(.9*SR)],.05,.42);fx(rec('spring-2')[:int(.8*SR)],2*B,.3)
fx(rec('ground_slam-2',hi=3500)[:int(.7*SR)],TS[1]+B-.02,.9);fx(rec('impactMetal_heavy_001',hi=5000),TS[1]+B-.01,.4)
fx(rec('creak2',rate=1.5)[:int(.3*SR)],TS[2]+1.4*B,.3);fx(rec('whoosh-3')[:int(.6*SR)],TS[2]+2.3*B,.4,.4)
fx(rec('glass_001'),TS[3]+.25,.25);fx(rec('question_001') if 'question_001' in IDX else rec('select_003'),TS[3]+2*B,.4)
fx(rec('whoosh-2')[:int(.5*SR)],TS[4]-.02,.4);fx(rec('whoosh-4')[:int(.5*SR)],TS[5]-.2,.4)
for i in range(7):fx(rec(f'paper-{i%3+1}',lo=1500,hi=7000,rate=1.5+.1*(i%3))[:int(.15*SR)],TS[5]+.9+i*.18,.2,-.4+i*.12)
fx(rec('switch_002'),TS[5]+2.4,.4,.4)
m.out('tonK.wav',wet=(.07,.09,.05),room=.8)
