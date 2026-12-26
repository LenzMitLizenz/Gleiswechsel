import sys;sys.path.insert(0,'/home/claude/au')
from au import *
m=Mix(12.6);P=m.put;CY=4.2
def fx(x,t,g,p=0):P(x,t%12.6 if t<0 else t,g,p,'fx')
co=lambda i:rec('footstep_concrete_00'+str(i%5))
b=rec('4-223127-A-14',2.0,4.6,lo=700,fi=.4,fo=.4)
for i in range(6):P(b,i*2.1,.17,(-.5,.5)[i%2],'amb')
A='3-159445-A-45';Bx='3-159445-B-45'
for k in range(3):
    c=k*CY;nk=(k+1)%3
    # Einfahrt: echte Durchfahrt eines Bahnhofs, dann echte Bremse
    a=rec(A,.35,2.35,fi=.5,fo=.55);fx(a,c+2.98,.75,-.25)
    fx(rec('5-197118-A-45',0,1.75,lo=1400,fi=.12,fo=.5),c+3.38,.34,.1)
    fx(rec('5-197118-A-45',1.4,2.6,hi=900,fi=.1,fo=.4),c+4.05,.35,0)
    # Türen
    fx(rec('hiss-2',fi=.01,fo=.15)[:int(.45*SR)],c+.02,.17);fx(rec('doorOpen_1',rate=.9),c+.03,.5)
    for d,n in((0,76),(.17,72)):fx(S('vibraphone',n,.9),c+4.2+.06+d,.85,.15)
    for d in(0,.14,.28):fx(S('celesta',86,.1,.05),c+1.86+d,.3,.1)
    fx(rec('hiss-2',rate=1.1,fi=.01,fo=.15)[:int(.35*SR)],c+2.2,.14);fx(rec('doorClose_4',rate=.85),c+2.4,.85);fx(rec('doorClose_1',rate=.8),c+2.44,.4)
    # Abfahrt
    fx(rec('5-197121-B-45',2.65,4.2,fi=.15,fo=.6),c+2.52,.6,.1);fx(rec(Bx,0,1.5,rate=1.1,fi=.45,fo=.6),c+2.6,.8,.3);fx(rec('wind-3',fi=.2,fo=.4),c+2.8,.35)
    # oben: zögern
    for i in range(4):fx(co(i+k),c+.27+i*.13,.6,-.35)
    for i in range(5):fx(co(i+k+2),c+2.2+i*.16,.5,-.35)
    fx(rec('cloth1'),c+2.0,.4,-.35)
    if k==0:
        for t,g in((1.0,.5),(1.56,.35),(2.02,.3)):fx(rec('impactMetal_light_001',rate=.8),t,g,-.2);fx(rec('footstep05'),t,.4,-.2)
        fx(rec('creak2',rate=1.1),1.15,.2,-.2);fx(rec('wing_flap-1',lo=150),2.75,.7,-.5)
    if k==1:
        for t in(.95,1.3,1.62):fx(rec('impactMetal_light_001',rate=1.15),c+t,.28,-.2)
        fx(rec('cloth3'),c+.8,.35,-.3);fx(rec('metalClick'),c+3.0,.0)
    if k==2:
        for t in(1.0,1.42):fx(rec('cloth3'),c+t,.45,-.3);fx(rec('footstep_concrete_000',rate=.75),c+t+.34,1.0,-.3);fx(rec('footstep00',rate=.9),c+t+.345,.5,-.3)
        fx(rec('wing_flap-1',lo=150),c+.8,.7,-.4);fx(rec('wing_flap-2'),c+1.62,.3,-.3)
        for i in range(5):fx(rec('wing_flap-2',rate=1+i*.03),c+3.36+i*.15,.4*(1-i*.13),-.4-i*.1)
    # unten: machen
    if k==0:
        for i in range(4):fx(co(i+3),.24+i*.13,.6,.35)
        fx(rec('cloth1',rate=1.2),.72,.5,.3);fx(rec('footstep_wood_000'),1.05,1.1,.3);fx(rec('footstep_wood_002'),1.12,.6,.3)
    if k==1:
        fx(rec('cloth1',rate=1.2),c+.4,.5,.3);fx(rec('footstep_concrete_000',rate=.85),c+.72,1.0,.3)
        fx(rec('cooking-1',fi=.1,fo=.2)[:int(.95*SR)],c+.74,.22,.3);fx(rec('whoosh-1',rate=1.6)[:int(.4*SR)],c+.92,.25,.3);fx(rec('impactMetal_light_001',rate=.9),c+.9,.25,.3);fx(rec('impactSoft_medium_000'),c+1.48,.9,.3);fx(rec('metalPot1'),c+1.49,.35,.3)
        fx(rec('cloth3',rate=1.1),c+1.62,.45,.3);fx(rec('footstep_wood_000'),c+1.95,1.0,.3)
    if k==2:
        fx(rec('cloth1',rate=1.2),c+.4,.5,.3);fx(rec('footstep_concrete_000',rate=.85),c+.72,1.0,.3)
        fx(rec('cloth3'),c+.95,.4,.3);fx(rec('footstep_concrete_001',rate=.85),c+1.31,.9,.3)
        fx(rec('whoosh-1',rate=1.7)[:int(.4*SR)],c+1.48,.3,.3);fx(rec('impactPlank_medium_000',rate=1.2),c+1.93,.5,.3)
        for i in range(4):fx(co(i+1),c+2.25+i*.16,.5,.35)
# Musik: warme E-Piano-Akkorde, leise unter den Geräuschen
ch=[[41,57,60,64,67],[45,55,60,64,67],[38,57,60,65,69],[46,57,62,65,69],[41,57,60,64,72],[48,55,60,62,67]]
for i,q in enumerate(ch):
    t=i*2.1
    for j,n in enumerate(q[1:]):P(S('electric_piano_1',n,1.9,.5),t+j*.028,.62,(-.3,.1,-.1,.3)[j])
    P(S('acoustic_bass',q[0],1.3,.4),t,.75);P(S('acoustic_bass',q[0]+(7 if q[0]<44 else -5),.4),t+1.575,.45)
    m.pad(q[1:4],t,2.1,.1,a=.5)
for t,n in((.0,79),(1.05,76),(2.1,74),(3.15,72),(4.2,77),(4.725,76),(5.25,72),(6.3,74),(7.35,77),(8.4,76),(9.45,79),(10.5,74),(11.55,76)):P(S('electric_piano_1',n,.9,.5),t+.525,.34,.25)
m.b['mus']*=.62
m.out('ton.wav',wet=(.12,.1,.05),loop=True,room=1.0)
