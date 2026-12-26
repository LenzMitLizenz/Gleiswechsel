import sys;sys.path.insert(0,'/home/claude/au')
from au import *
D=25.0;m=Mix(D);P=m.put;fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
T0,T1,UP=3.2,12.6,16.3;ti=lambda u:T0+u*(T1-T0)
w=rec('wind-1',hi=900,fi=.3,fo=.3);
for a in(0,16.8):
    P(np.resize(w,int((3.6 if a==0 else 8)*SR)),a,.16,0,'amb')
fx(rec('footstep_snow_001'),.5,.3,-.1);fx(rec('footstep_snow_003'),1.5,.25,.1)
for q in(.65,1.3,1.95,2.6):fx(rec('footstep_snow_002',rate=1.9)[:int(.12*SR)],q-.02,.3,.1)
fx(rec('footstep_snow_004',rate=1.5),T0-.02,.75)
# Rollen: Schritte im Schnee werden schneller und tiefer
t=T0+.25;i=0
while t<T1-.15:
    u=(t-T0)/(T1-T0);fx(rec('footstep_snow_00'+str(i%5),rate=1.5-.85*u),t,.16+.34*u,(-.3,.3)[i%2]);t+=.34-.23*min(1,u*1.3);i+=1
n=int((T1-T0)*SR);u=np.linspace(0,1,n);r=filt(rng.normal(0,1,n),[45,160],'band');r2=filt(rng.normal(0,1,n),[160,700],'band');wob=1+.5*np.sin(2*np.pi*np.cumsum(1.5+5*u)/SR);P((r*3+r2*.5)*u**1.9*wob*.16*np.minimum(1,(1-u)*14),T0,1,0,'fx')
# Sachen
H=[(.30,'handleCoins',1,.6),(.38,'bicycle_bell-1',1,.55),(.47,'impactPlank_medium_001',.9,.75),(.55,'impactSoft_medium_001',1.1,.9),(.62,'cloth1',.9,.8),(.75,'whoosh-3',1.3,.4),(.81,'impactPlank_medium_003',1.3,.7),(.87,'impactPlank_medium_002',.8,.8)]
for q,n,ra,g in H:fx(rec(n,rate=ra)[:int(1.1*SR)],ti(q),g,.35);fx(rec('impactSoft_medium_00'+str(int(q*100)%5)),ti(q),.5,.3)
for j,no in enumerate((52,57,62,67)):fx(S('acoustic_guitar_nylon',no,.7),ti(.69)+j*.012,.55,.3)
# Halt vor der Kuh
fx(rec('impactSoft_heavy_001',rate=.7),T1-.1,1.5);fx(rec('footstep_snow_002',rate=.6),T1-.08,1.0);fx(rec('impactBell_heavy_002',rate=1.9)[:int(.5*SR)],T1+.35,.22,.5);fx(rec('impactBell_heavy_002',rate=2.0)[:int(.5*SR)],T1+.62,.16,.5)
fx(rec('1-81269-A-3',.25,1.75,fi=.05,fo=.2),14.1,.5,.5);fx(rec('money-coins-pour')[:int(1.2*SR)],T1+.05,.42,-.1)
# Rückflug
x=rec('whoosh-1',rate=.55,fi=.3,fo=.4);fx(x,UP-.05,.55);fx(rec('footstep_snow_000',rate=.7,rev=True),UP+.9,.4)
for t in(18.1,):fx(rec('pop-2'),t-.08,.35)
fx(rec('pop-1'),21.32,.32);fx(rec('cloth1',rate=1.3),20.55,.3)
# Musik: zuerst zwei einsame Zupftöne, dann rollt sie mit
for t,no in((.25,62),(.85,65),(1.45,62),(2.05,57)):P(S('pizzicato_strings',no,.3),t,.55,-.1)
P(S('clarinet',50,.6),2.55,.3)
A=[62,65,69,65,62,65,69,65, 60,64,67,64,60,64,67,64, 58,62,65,62,57,61,64,69]
t=T0+.1;i=0
while t<T1-.12:
    u=(t-T0)/(T1-T0);d=.40-.255*min(1,u*1.05);b=i//24;up=12*(b>=2);k=i%24;no=A[k]
    P(S('pizzicato_strings',no,.25),t,.55+.25*u,-.25)
    if u>.28:P(S('marimba',no+12,.25),t,.32+.3*u,.3)
    if k%4==0:P(S('acoustic_bass',{0:38,1:36,2:34}[k//8] + (12 if k//8==2 and 0 else 0)+(0 if not(k>=20) else -1),.4),t,.7+.3*u)
    if u>.5 and k%2==0:P(S('cello',no-12,.2,.08),t,.4*u,-.4)
    if u>.62 and k%4==0:
        for v in(0,4,7):P(S('string_ensemble_1',A[k]+12+(0,3,7)[(0,4,7).index(v)]*(1),d*3.2,.2),t,.20*u,(-.5,0,.5)[(0,4,7).index(v)])
    if u>.7:P(S('flute',no+24,.12,.06),t,.26,.2)
    t+=d/ (1 if 1 else 1);i+=1
for no in(50,57,62,66,69,74):P(S('string_ensemble_1',no,.5,.5),T1-.08,.35);P(S('marimba',no,.8),T1-.08,.4)
P(S('acoustic_bass',38,1.2),T1-.08,1.1)
# Nach der Stille warm und klein: D-Dur
b0=17.35;BT=.62
for q,ch in enumerate(([50,57,62,66],[47,54,59,62],[43,50,59,64],[45,52,61,64],[50,57,62,66])):
    t=b0+q*3*BT
    if t>D:break
    P(S('acoustic_bass',ch[0]-(12 if ch[0]>49 else 0),1.3),t,.6)
    for j,no in enumerate((ch[0],ch[2],ch[3],ch[1],ch[2],ch[3])):P(S('acoustic_guitar_nylon',no+12 if j else no,1.0),t+j*BT/2,.42,-.2)
    if q>=1:m.pad([n+12 for n in ch[1:]],t,3*BT,.16+.05*q)
for bt,no in((0,78),(2,81),(3,83),(5,81),(6,79),(7,78),(8,76),(9,81),(11,85),(12,86)):P(S('celesta',no,1.2),b0+bt*BT,.36,.25)
m.out('ton.wav',wet=(.12,.1,.05))
