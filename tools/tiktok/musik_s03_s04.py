"""Musik zu s03 (Bossa nova, der Anruf stört) und s04 (Spaghettiwestern, Duell mit einer Frage).
Eigene Kompositionen, Instrumente FluidR3_GM (CC BY 3.0) in tools/sf/. Aufruf: python3 musik_s03_s04.py s03|s04 out.wav"""
import os,sys
Q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','musik6.py')
G={'__file__':os.path.abspath(Q),'__name__':'musik6'}
exec(open(Q,encoding='utf-8').read().rsplit("{'a':a",1)[0],G)
Song=G['Song'];NY='acoustic_guitar_nylon';BA='acoustic_bass'
def teppich(s,D,akk,g):                                # warme Streicher unter allem, keine Löcher
    t=0;i=0
    while t<D:s.ch('string_ensemble_1',akk[i%len(akk)],t,1.5,g);t+=1.2;i+=1
def s03(f):
    s=Song(10.4);b=.3;teppich(s,10.4,[[50,57,65,69],[50,59,65,67],[48,59,64,67],[49,57,64,67]],1.5)
    def bossa(t0,n,g=1,mel=()):
        C=[(50,[60,65,69,72]),(43,[59,65,69,74]),(48,[59,64,67,74]),(45,[61,64,67,70])]
        for i in range(n):
            r,cd=C[i%4];t=t0+i*8*b/2
            for k in(0,3,4,7):s.n(BA,r-(0 if k<4 else 5),t+k*b/2,.28,1.25*g)
            for k in(0,3,6):s.ch(NY,cd,t+k*b/2,.22,1.1*g,-.3)
            for k in range(8):s.shk(t+k*b/2,(.05 if k%2 else .08)*g)
        for m,o,d in mel:s.n('flute',m,t0+o*b/2,d,.75*g,.3)
    bossa(0,3,1,[(81,0,.5),(79,3,.3),(77,5,.6),(76,8,.4),(77,11,.3),(74,13,.8),(76,17,.3),(79,19,.7)])
    for t in(3.9,4.25,4.95,5.3):                       # das Telefon klingelt in die Ruhe
        for k in range(4):s.n('vibraphone',88 if k%2 else 84,t+k*.06,.1,.5,.2)
    for t,r in((3.9,45),(5.0,44)):s.n(BA,r,t,.6,1.2);s.ch(NY,[61,64,67,70],t,.7,.9,-.3)
    t=6.1                                              # Schuhe suchen: gleiche Musik, doppelt so eilig
    for i in range(4):
        r,cd=[(50,[60,65,69]),(43,[59,65,69]),(48,[59,64,67]),(45,[61,64,67])][i];u=t+i*.88
        for k in range(4):s.n(BA,r if k%2==0 else r+7,u+k*.22,.16,1.2);s.ch(NY,cd,u+k*.22+.11,.09,1.0,-.3);s.shk(u+k*.22+.11,.09);s.n('woodblock',76 if k%2 else 81,u+k*.22,.07,.35,.4)
        for k,m in enumerate([[77,81,84,81],[79,83,86,83],[79,76,72,76],[73,76,79,81]][i]):s.n('flute',m,u+k*.22,.16,.6,.3)
    s.n(BA,38+12,9.64,.6,1.4);s.ch(NY,[60,65,69,74],9.64,.7,1.2,-.2);s.n('flute',86,9.64,.5,.5,.3);s.out(f)
def s04(f):
    s=Song(12.0);GT='acoustic_guitar_steel';teppich(s,12.0,[[45,57,60,64]],1.7)
    def ritt(t0,n,b=.36,g=1):                          # Galopp auf der Gitarre
        for i in range(n):
            r,cd=[(45,[57,60,64]),(45,[57,60,64]),(41,[57,60,65]),(43,[55,59,62])][i%4];t=t0+i*2*b
            s.n(BA,r,t,.3,1.2*g)
            for k,o in enumerate((0,.5,.75,1,1.5,1.75)):s.ch(GT,cd,t+o*b,.12,(.95 if k%3==0 else .6)*g,-.3)
    ritt(0,6)
    for m,t,d in((69,.0,.16),(76,.18,.16),(69,.36,.16),(76,.54,.7),(72,1.44,.35),(74,1.8,.35),(69,2.16,1.1),(76,3.24,.3),(74,3.6,.6)):s.n('whistle',m,t,d,.8,.25)
    s.n('tubular_bells',57,4.7,1.6,1.0);s.ch(GT,[45,52,57,60,64],4.7,1.2,1.3,-.2);s.n(BA,45,4.7,1.0,1.3)   # die Antwort: Glocke, Stille
    for t in(5.45,5.9,6.35,6.8):s.n(GT,57 if t<6 else 56,t,.3,.8,-.2);s.n('woodblock',72,t,.08,.45,.4)
    ritt(7.3,5)
    for m,t,d in((69,7.30,.16),(76,7.48,.16),(69,7.66,.16),(76,7.84,.6),(77,8.74,.35),(76,9.10,.35),(74,9.46,.3),(72,9.82,.3),(71,10.18,.5)):s.n('whistle',m,t,d,.8,.25)
    s.n('tubular_bells',57,10.9,1.0,.7);s.ch(GT,[45,52,57,60,64],10.9,1.0,1.3,-.2);s.n(BA,45,10.9,.9,1.4);s.n('whistle',69,10.9,.7,.6,.25);s.out(f)
{'s03':s03,'s04':s04}[sys.argv[1]](sys.argv[2])
