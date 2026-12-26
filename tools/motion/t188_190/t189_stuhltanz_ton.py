import sys;sys.path.insert(0,'/home/claude/au')
from au import *
ST1,GO2,ST2,CUT,D=4.0,7.6,13.3,15.1,20.8;B=60/132
q=T(.05);chk=filt(rng.normal(0,1,len(q)),[1800,6000],'band')*np.exp(-q*90)
def band(D,mel):
    m=Mix(D);CH=[[45,57,60,64,66],[50,57,60,62,65],[40,56,59,62,64],[45,57,60,64,69]]
    for i in range(int(D/(4*B))+1):
        ch=CH[i%4];t=i*4*B
        for bt in range(4):
            if bt%2==0:m.put(S('acoustic_bass',ch[0]-(5 if bt==2 else 0) if ch[0]>42 else ch[0]+(7 if bt==2 else 0),.36),t+bt*B,1.0)
            else:m.put(chk,t+bt*B,.35)
            for n in ch[1:]:m.put(S('acoustic_guitar_nylon',n,.3 if bt%2==0 else .11,.05),t+bt*B,.5 if bt%2 else .3)
            for n in ch[2:]:m.put(S('acoustic_guitar_nylon',n,.06,.04),t+(bt+.62)*B,.22)
    for bt,n,d in mel:m.put(S('clarinet',n,d*B*.9,.08),bt*B,.62)
    return m.b['mus'].sum(1)
M1=[(0,76,.6),(.62,77,.4),(1,76,.9),(2,72,.6),(2.62,69,.9),(4,74,.6),(4.62,76,.4),(5,77,.9),(6,74,.6),(6.62,69,.9),(8,71,.6),(8.62,74,.4),(9,76,1.8)]
M2=[(0,81,1.4),(1.62,80,.4),(2,81,.6),(2.62,76,1),(4,77,.6),(4.62,76,.4),(5,74,1.4),(6.62,69,.9),(8,71,.6),(8.62,74,.4),(9,76,.6),(9.62,80,.9),(11,83,.9),(12,81,.6),(12.62,76,.4),(13,72,.9),(14,76,.6),(14.62,72,.9)]
def platte(x,L):# spielt L Sekunden und bleibt dann stehen
    n=int(L*SR);k=int(.42*SR);sp=np.concatenate([np.ones(n-int(.1*SR)),np.linspace(1,0,k)**1.3]);pos=np.cumsum(sp);y=np.interp(pos,np.arange(len(x)),x);y[-2000:]*=np.linspace(1,0,2000);return filt(y,[260,4200],'band')
m=Mix(D);P=m.put;fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
a=platte(band(5,M1),ST1);b=platte(band(7,M2),ST2-GO2)
t=GO2+np.arange(len(b))/SR;w=np.interp(t,[10.0,11.6],[0,1]);b=b*(1-w)+filt(b,900,'low')*w*.75# nebenan klingt es dumpfer
P(a,0,1.25,-.15);P(b,GO2,1.25,-.1)
def knister(L):
    x=np.zeros(int(L*SR));i=rng.integers(0,len(x),int(L*22));x[i]=rng.normal(0,.5,len(i));return filt(x,[900,6000],'band')
P(knister(ST1),0,.5,-.2,'amb');P(knister(ST2-GO2),GO2,.4,-.2,'amb')
# Stopp: Kratzer, Rennen, Plumps, Stille
for s,n in((ST1,7),(ST2,6)):
    fx(rec('scratch_001'),s-.04,.7,-.3)
    for i in range(16):fx(rec('footstep_wood_00'+str(i%5),rate=1+.05*(i%4)),s+.12+i*.034,.33,(-.6,.6,-.2,.3)[i%4])
    for i in range(n):fx(rec('impactWood_medium_00'+str(i%5),rate=.8+.05*i),s+.6+.045*((i*3)%n),.55,(-.5,.5,0)[i%3]);fx(rec('impactSoft_medium_00'+str(i%5)),s+.61+.045*((i*3)%n),.5,(-.5,.5,0)[i%3])
fx(rec('creak1',rate=1.1)[:int(.8*SR)],5.45,.32,.4)
fx(rec('2-123896-A-24',0,1.15),6.2,.42,-.5)
fx(rec('scratch_003',rate=1.2),GO2-.22,.4,-.3)
for i in range(18):
    tt=GO2+1.75+i*.365
    if tt<11.5:fx(rec(('footstep_wood_00' if tt<11 else 'footstep_carpet_00')+str(i%5)),tt,.36,min(.4,-.2+i*.06))
fx(rec('creak2',rate=1.4)[:int(.45*SR)],11.7,.42,-.2);fx(rec('creak3',rate=1.6)[:int(.3*SR)],11.98,.32,-.2)
fx(rec('cloth1'),13.42,.0+.35,.3)
# Schluss: eigene Musik, voll und nah
fx(rec('impactGlass_light_000',rate=.75,hi=5000),15.35,.28,.3);fx(rec('cloth2'),15.2,.3,.2)
B2=60/92;t0=15.15
for i,(ba,ch) in enumerate((([41],[60,64,67,69]),([43],[59,62,65,69]),([48],[59,62,64,67]))):
    t=t0+i*3*B2*1.0
    P(S('acoustic_bass',ba[0],1.4),t,.85);P(S('acoustic_bass',ba[0]+7,.6),t+2*B2,.55)
    for j,n in enumerate(ch):P(S('electric_piano_1',n,1.7),t+j*.012,.36,-.2);P(S('acoustic_guitar_nylon',n,1.2),t+B2+j*.05,.3,.3)
    m.pad(ch[:3],t,3*B2,.2)
for bt,n in((.5,76),(1.5,79),(2.5,81),(3.5,79),(4.5,77),(5.5,74),(6.2,76),(7,79),(7.8,83)):P(S('vibraphone',n,1.1),t0+bt*B2,.45,.1)
fx(rec('1-37226-A-29',1.5,2.3),16.35,.4,.2)
fx(rec('pop-1'),17.02,.32)
m.out('ton.wav',wet=(.07,.13,.05))
