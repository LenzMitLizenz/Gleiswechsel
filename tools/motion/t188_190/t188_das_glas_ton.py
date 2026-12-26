import sys;sys.path.insert(0,'/home/claude/au')
from au import *
m=Mix(22.4);P=m.put;fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
# im Glas: gedämpftes Wasser
P(np.resize(rec('swim-1',hi=900,fi=.2,fo=.2),int(6.6*SR)),0,.3,0,'amb')
for i in range(8):fx(rec('bubbles-'+str(1+i%5),hi=3500),.3+i*1.45,.16,(-.3,.3)[i%2])
for t in(1.5,4.75):fx(rec('card-slide-3'),t-.08,.35);fx(rec('impactSoft_medium_000',rate=1.3),t+.06,.8)
for t,g in((4.4,1),(5.55,1.15)):fx(rec('impactGlass_medium_001',rate=.8,hi=6000),t,.7*g,.3);fx(rec('impactGlass_light_002',rate=.7),t+.02,.45*g,.3);fx(rec('water_flow-1',hi=2500,fi=.02,fo=.3)[:int(.5*SR)],t+.05,.3)
fx(rec('whoosh-3',rate=.9,hi=2500,fi=.6,fo=.8),6.2,.22)
fx(rec('swim-1',rate=1.3,hi=2500,fi=.05,fo=.2)[:int(.6*SR)],11.95,.4)
fx(rec('splash-1',rate=1.15),12.56,.95);fx(rec('whoosh-1',rate=.8)[:int(.7*SR)],12.6,.35)
for t in(13.35,13.5):fx(rec('card-slide-3',rate=1.2),t,.14)
fx(rec('splash-3',rate=.8),14.0,1.5);fx(rec('impactSoft_medium_000',rate=.6),14.02,1.3)
u=rec('water_flow-2',hi=700,fi=.3,fo=.4);P(np.resize(u,int(3.6*SR)),14.2,.45,0,'amb')
for i in range(10):fx(rec('bubbles-'+str(1+i%5),hi=2600,rate=.8+.06*i),14.2+i*.36,.38*(1-i*.05),(-.5,.5)[i%2])
b=rec('4-223127-A-14',2.0,4.6,lo=800,fi=.4,fo=.6)
for t in(17.9,20.2):P(b,t,.24,.4,'amb')
fx(rec('pop-1'),19.62,.3)
for t in(19.55,21.65):fx(rec('splash-2',rate=1.1,hi=4000),t,.32,.3)
# Musik: Bossa, klein im Glas, gross im See
q=T(.07);sh=filt(rng.normal(0,1,len(q)),[4000,9000],'band')*np.minimum(1,q/.015)*np.exp(-q*55)
B=.46
def bossa(ch,t,g=1,full=1,n=4):
    for bt,k in((0,0),(1.5,0),(2,1),(3.5,1)):
        if bt<n:P(S('acoustic_bass',ch[0]+(7 if k and ch[0]<44 else -5 if k else 0),.5),t+bt*B,.75*g)
    for bt in(0,.75,1.5,2.5,3.25):
        if bt<n:
            for j,no in enumerate(ch[1:]):P(S('acoustic_guitar_nylon',no,.32),t+bt*B+j*.006,.42*g,-.25)
    if full:
        for i in range(n*2):P(sh,t+i*B/2,(.09 if i%2 else .045)*g,.35)
Dm,G,Cm,A=[38,57,60,64,65],[43,55,59,64,65],[48,55,59,64,67],[45,55,61,64,67]
F,E=[41,57,60,64,67],[40,56,62,64,67]
for i,ch in enumerate((Dm,G,Cm,A,Dm,G)):bossa(ch,i*4*B,.7 if i<3 else .9,i>=3)
mel=[(0,81),(1.5,79),(2,77),(3,76),(4,77),(6,74),(8,76),(9.5,74),(10,72),(11,71),(12,69)]
for bt,n in mel:P(S('vibraphone',n,.9),bt*B,.62,.2);
for bt,n in((14.3,81),(15.5,83),(16.5,84),(18.5,83),(19.5,81),(20.5,79),(22,77)):P(S('flute',n,.55),bt*B,.38,.15)
m.pad([57,60,64],11.04,1.55,.2);P(S('celesta',88,2),12.7,.5,.2);P(S('celesta',91,2),13.05,.4,-.2);P(S('celesta',95,2),13.4,.35,.2)
t0=14.0
for i,(ch,tr) in enumerate(((F,0),(G,0),(Cm,0),(A,0))):
    t=t0+i*4*B;bossa(ch,t,1);m.pad([n for n in ch[1:4]],t,4*B,.34)
for bt,n in((0,84),(1,88),(2,86),(3.5,84),(4,83),(5,86),(6.5,83),(8,79),(9,83),(10,84),(12,81),(13,79),(14,76)):P(S('flute',n,.7),t0+bt*B,.42,.15);P(S('vibraphone',n-12,.8),t0+bt*B,.4,-.2)
te=t0+16*B;P(S('acoustic_bass',36+12,1.2),te,.9);m.pad([55,59,64],te,1.0,.3);P(S('vibraphone',83,1.2),te,.5)
m.b['mus']*=.9
m.out('ton.wav',wet=(.12,.14,.05))
