import sys;sys.path.insert(0,'/home/claude/au')
from au import *
m=Mix(25.8);P=m.put
fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
io=lambda k:k*k*(3-2*k)
# Wind am Berg, dann Weite
w=np.concatenate([rec('wind-1',fi=.4,fo=1.2)])
m.put(w,0,.95,-.3,'amb');m.put(rec('wind-1',.8,6,rate=.8,fi=.6,fo=1),1.2,.7,.4,'amb')
m.env('amb',[(0,.8),(3,1),(5.4,1),(7.6,.25),(9,.0),(26,0)])
for t0 in(8.3,12.9,17.6,21.5):P(rec('4-223127-A-14',2.0,4.6,lo=900,fi=.5,fo=.8),t0,.2,.4,'fx')
for i in range(5):fx(rec('impactPlank_medium_000',rate=1.5-.1*i),1.68+i*.93,.3,.4);fx(rec('footstep05',rate=1.3),1.8+i*.93,.2,.5)
fx(rec('creak1',rate=.6),2.0,.12,.5)
for t in(3.35,3.62,3.88):fx(rec('footstep_grass_001'),t,.6,-.3)
fx(rec('cloth1'),.55,.25,-.3);fx(rec('cloth3'),3.95,.3,-.3)
# Zoom heraus
z=rec('whoosh-3',rate=.8,hi=5000,fi=.7,fo=1.0);fx(z,5.3,.5);fx(rec('wind-3',rate=.6,fi=.3,fo=.8),5.6,.5)
fx(rec('pop-1'),7.33,.35)
fx(z,10.2,.55);n=46
for i in range(n):
    q=(i/n);t=10.45+2.45*(1-(1-q)**1.7);fx(rec('clock_tick-1' if i%2 else 'clock_tick-2',rate=1+.5*q),t,.32*(1-.45*q),(-.4,.4)[i%2])
fx(rec('pop-2'),12.83,.4,-.3)
# 28 Jahre: ein Ton pro Jahr
sc=[0,2,4,7,9]
for i in range(1,29):
    lo,hi=0,1
    for _ in range(30):
        k=(lo+hi)/2
        if 28*io(k)<i-.5:lo=k
        else:hi=k
    t=14.05+2.5*k;n_=60+12*((i-1)//5)//1+sc[(i-1)%5]-(12 if i>20 else 0);n_=53+int(round(i*1.25));n_=min((q*12+5+s for q in range(3,9) for s in sc),key=lambda v:abs(v-n_))
    P(S('marimba',n_,.6),t,.75,-.4+.8*i/28);P(S('celesta',n_+12,.5),t,.2,-.4+.8*i/28)
P(S('vibraphone',89,2),16.6,.9,.3);P(S('vibraphone',84,2),16.6,.7,.1)
fx(rec('whoosh-3',rate=1.2,rev=True,fi=.5,fo=.15),17.3,.5)
# Schritte
t=19.4;k=0
while t<25.4:
    if not 20.17<t<21.4:fx(rec('footstep_grass_00'+str(k%4)),t,.5 if t<21.6 else .32,(-.12,.12)[k%2])
    t+=.178;k+=1
fx(rec('cloth1',rate=1.2),20.15,.5);fx(rec('whoosh-1',rate=1.3)[:int(.6*SR)],20.25,.25);fx(rec('footstep_concrete_000',rate=.8),21.44,1.0);fx(rec('footstep_grass_000',rate=.8),21.45,.9)
fx(rec('pop-1'),22.92,.3)
# Musik
def ce(n,t,d,g):
    x=S('cello',n,d,.8);q=min(int(.5*SR),len(x));x[:q]*=np.linspace(0,1,q);P(x,t,g,-.2)
ce(38,0,2.9,.9);ce(45,0,2.9,.5);ce(38,2.9,2.7,.9);ce(46,2.9,2.7,.55);m.pad([50,57,62],0,2.9,.2);m.pad([50,58,62],2.9,2.6,.24)
for t,n in((.7,69),(1.6,68),(3.4,69),(4.3,70)):P(S('electric_piano_1',n,1.6),t,.35,.2)
def bar(ch,t,d,g=1,arp=True):
    m.pad(ch[1:],t,d,.26*g);P(S('acoustic_bass',ch[0],d*.6),t,.8*g)
    if arp:
        s=d/8
        for i in range(8):P(S('acoustic_guitar_nylon',ch[1+[0,1,2,1][i%4]]+12,.8),t+i*s,.5*g,-.3)
F,Bb,Dm,Cc,Am=[41,57,60,65],[46,58,62,65],[38,57,62,65],[48,55,60,64],[45,57,60,64]
bar(F,5.6,2.35,.9);bar(Bb,7.95,2.35,.95);bar(Dm,10.3,1.8,1);bar(Cc,12.1,1.8,1);bar(F,13.9,1.35,.8,False);bar(Bb,15.25,1.35,.9,False);bar(Cc,16.6,.75,.8,False);m.pad([55,60,65],17.35,1.95,.24)
b=.712
for i,ch in enumerate((F,Bb,Dm,Cc,F,Bb,F)):
    t=19.4+i*2*b
    if t>24.6:break
    bar(ch,t,2*b,.95)
for q,n in((0,72),(1,77),(1.5,76),(2,74),(3,77),(4,81),(5,79),(6,77),(6.5,79),(7,81)):P(S('flute',n,.6),19.4+q*b,.42,.2)
m.b['mus']*=.85
m.out('ton.wav',wet=(.16,.14,.05),room=1.5)
