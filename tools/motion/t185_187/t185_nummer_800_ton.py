import sys;sys.path.insert(0,'/home/claude/au')
from au import *
m=Mix(25.4);P=m.put;B=.62;t0=.0
fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
# --- Raum: viele Leute, wächst mit der Kamera, stirbt mit dem Rollladen
c=rec('crowd-1',hi=3500,fi=.5,fo=.5);n=int(13*SR);c=np.resize(c,n);m.put(c,0,.55,0,'amb')
m.env('amb',[(0,.16),(3,.2),(6.2,.95),(7.5,.6),(10.9,.55),(11.9,.12),(12.9,.0),(26,0)])
fx(rec('paper-3'),.05,.7,.3);fx(rec('whoosh-3',.4,2.6,hi=3000,fi=.3,fo=.7),3.0,.3)
for k in range(5):
    t=7.5+.31+k*B;fx(rec('impactWood_medium_000',rate=.8),t,1.7);fx(rec('footstep_wood_000'),t+.01,1.5);fx(rec('card-slide-3'),t+.2,.28,.4)
fx(rec('clock_tick-1'),10.55,.4,-.4)
fx(rec('chain-2',rate=.9),11.0,.42);fx(rec('creak1',rate=.8),11.1,.35);fx(rec('impactMetal_heavy_001',rate=.7),11.88,.75);fx(rec('doorClose_4',rate=.75),11.88,.8)
fx(rec('clock_tick-2'),12.35,.35,-.4)
# Zurückspulen: dieselben Geräusche rückwärts und schneller
r=rec('crowd-1',rate=2.6,rev=True,lo=300,fi=.1,fo=.3)[:int(2*SR)];r=np.resize(r,int(2.0*SR))*np.linspace(1,.12,int(2.0*SR));fx(r,13.05,.6)
fx(rec('whoosh-3',rate=1.3,rev=True,fi=.2,fo=.2),13.0,.35)
for k in range(26):
    q=k/26;fx(rec('footstep_concrete_00'+str(k%5),rate=1.6),13.1+1.75*q**.8,.3*(1-q*.6),rng.uniform(-.7,.7))
fx(rec('paper-2'),15.5,.8,.3);fx(rec('pop-1'),15.72,.35,.3)
t=17.32;k=0
while t<19.15:fx(rec('footstep_concrete_00'+str(k%5),rate=1.25),t,.42,(-.15,.15)[k%2]);t+=.121;k+=1
for d,mm in((0,79),(.16,84)):fx(S('vibraphone',mm,1.4),19.75+d,1.5,.1)
fx(rec('cloth1'),19.8,.35);fx(rec('impactWood_medium_000',rate=1.1),20.48,.55,-.2);fx(rec('pop-2'),22.42,.3)
# --- Musik: Amtsstube, trocken
pz=lambda mm,t,g=.7,p=0:P(S('pizzicato_strings',mm,.35),t,g,p)
ba=lambda mm,t,g=.8,d=.45:P(S('acoustic_bass',mm,d),t,g)
Dm,Gm,A7,F,Bb,Cc=[50,57,62,65],[43,58,62,67],[45,57,61,64],[41,57,60,65],[46,58,62,65],[48,55,60,64]
def step(ch,t,g=1,full=True):
    ba(ch[0],t,.8*g);pz(ch[1],t+B/2,.55*g,-.3);pz(ch[2],t+B/2,.5*g,.3);ba(ch[0]+7 if ch[0]<45 else ch[0]-5,t+B,.65*g);pz(ch[1],t+1.5*B,.5*g,-.3);pz(ch[3],t+1.5*B,.5*g,.3)
for i,ch in enumerate((Dm,Dm)):step(ch,.62+i*2*B-.62,.8)
for i,ch in enumerate((Dm,Gm,A7)):step(ch,2.48+i*2*B,1);m.pad(ch[1:],2.48+i*2*B,2*B,.1+.07*i)
for bt,mm in((0,74),(1,77),(1.5,76),(2,74),(4,79),(5,77),(5.5,76),(6,73)):P(S('clarinet',mm,.3),2.48+bt*B,.55,.2)
m.pad(A7[1:],6.2,1.3,.3)
for i,ch in enumerate((Dm,Gm)):step(ch,7.5+i*2*B,.75)
P(S('clarinet',69,.5),10.35,.5,.2);P(S('clarinet',65,.5),10.85,.5,.2);P(S('clarinet',62,.9),11.35,.5,.2)
t0=15.5
prog=[F,Bb,Cc,F,Bb,Cc,F]
def sh(t,g):
    q=T(.08);P(filt(rng.normal(0,1,len(q)),[3500,8000],'band')*np.minimum(1,q/.015)*np.exp(-q*50),t,g,.25)
for i,ch in enumerate(prog):
    tt=t0+i*2*B
    if tt>23:break
    step(ch,tt,1);m.pad(ch[1:],tt,2*B,.2)
    for k in range(4):P(S('acoustic_guitar_nylon',ch[1+k%3]+12,.6),tt+k*B/2,.42,-.35);sh(tt+k*B/2,.09 if k%2 else .05)
for bt,mm in((0,77),(1,81),(1.5,79),(2,77),(3,82),(4,84),(5,82),(5.5,81),(6,79),(8,77),(8.5,81),(9,84),(10,86),(11,84)):P(S('clarinet',mm,.32),t0+bt*B,.5,.2);P(S('marimba',mm,.6),t0+bt*B,.5,-.1)
te=t0+7*2*B
ba(41,te,.9,1.2);m.pad([57,60,65],te,1.0,.28);P(S('marimba',89,.8),te,.4)
m.out('ton.wav',wet=(.12,.16,.3))
