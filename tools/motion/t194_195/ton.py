import sys;sys.path.insert(0,'.')
from au import *
v=sys.argv[1];m=Mix(13.4);P=m.put;fx=lambda x,t,g,p=0:P(x,t,g,p,'fx')
def schluss(t,ch,ins,B=.5):
    # warme Aufloesung, ab 9.5 ruhig unter der kleinen Stimme
    for k,(b,c) in enumerate(ch):
        a=t+k*4*B
        P(S('acoustic_bass',b,3.2*B),a,.6);P(S('acoustic_bass',b+7,.8*B),a+3*B,.35)
        for i,q in enumerate((0,.5,1,1.5,2,2.5,3)):P(S(ins,c[(i*2+k)%len(c)],.9,.5),a+q*B*1.0+.0,.36,(-.35,.3,-.1,.2)[i%4])
        m.pad(c[:3],a,4*B,.2)
    n=[x for x in ch[0][1]]
if v=='2':
    ts=[.35,1.05,1.75,2.45];no=[(62,65,69),(60,63,67),(58,62,65),(55,58,61)]
    P(S('pizzicato_strings',50,.4),0,.6)
    for i,a in enumerate(ts):
        fx(rec('impactPlank_medium_00%d'%i,hi=5000),a+.22,.75,(-.4,-.1,.1,.35)[i])
        for x in no[i]:P(S('pizzicato_strings',x,.5),a+.24,.5)
        P(S('acoustic_bass',no[i][0]-24,.5),a+.24,.8)
    fx(rec('whoosh-1',rev=True,hi=7000)[-int(.75*SR):],3.95,.45)
    for i,x in enumerate((55,58,62,65,69,74)):P(S('marimba',x,.25),3.95+i*.12,.3,-.3+.12*i)
    for i in range(5):fx(rec('clock_tick-1',hi=5000)[:int(.12*SR)],5+i*.72,.3)
    fx(rec('chime-2',hi=8000)[:int(1.2*SR)],8.6,.22,.1)
    schluss(8.62,[(38,[62,66,69,73]),(43,[62,67,71,74]),(38,[62,66,69,74])],'electric_piano_1')
    for i,x in enumerate((74,78,81)):P(S('vibraphone',x,1.2,.4),8.62+i*.14,.35,.2)
else:
    for s in range(0,8):
        fx(rec('clock_tick-%d'%(s%2+1),hi=6500)[:int(.14*SR)],s,.5,.35)
    # rollende Mutter: Kante auf Kante, sechs Kanten pro Umdrehung
    d=7.6*SR;import math
    n=int((780-312)/64/(math.pi/3))
    for k in range(1,n+1):
        a=.1+7.6*k/n;p=-.5+k/n*.95;fx(rec('casing-%d'%(k%3+1),hi=7500)[:int(.16*SR)],a,.34,p)
    x=filt(rng.normal(0,1,int(7.6*SR)),[500,2200],'band');x*=(.55+.45*np.sin(np.arange(len(x))/SR*2*np.pi*n/7.6)**2)*.022;P(x,.1,1,0,'fx')
    for a in(0,4):m.pad([50,57,62],a,3.6,.1)
    fx(rec('impactSoft_medium_001'),7.68,.8,.4)
    schluss(7.9,[(43,[55,59,62,67]),(48,[55,60,64,67]),(43,[55,59,62,67])],'acoustic_guitar_nylon')
    for i,x in enumerate((67,71,74)):P(S('acoustic_guitar_nylon',x,1.2,.4),7.9+i*.07,.5,-.1)
m.env('mus',[(0,1),(7.8,1),(7.9,.5),(13.4,.5)] if v=='3' else [(0,1),(8.5,1),(8.6,.75),(13.4,.75)])
m.out(f'ton{v}.wav',wet=(.12,.1,.05))
