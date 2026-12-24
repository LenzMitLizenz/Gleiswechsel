"""Ton für t143 (eigene Musik, FluidR3_GM, CC BY 3.0). Der Stempel ist der Takt: alle 0.8 s ein Schlag, E-Piano döst dazu, beim Einschlafen Spieluhr, nach der Wende Swing mit Kontrabass und Vibraphon."""
import re,os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','t141','snd.py')).read()
head,rest=src.split('POT,SACK,TREE',1);exec(head.replace('D=17.0','D=15.0').replace('default_rng(141)','default_rng(143)'))
def fx(s,t,g,p=0):put('e',s,t,g,p);put('m',s,t,g*.5,p)
per=.8;TH=4.55;TU=7.8
# 1 Takt der Arbeit
ch=[((48,),(60,64,71)),((45,),(60,64,67)),((50,),(60,65,69)),((43,),(59,65,69))]
for k in range(6):
    t=.4+k*per
    if t<TH-.1:
        fx(thump(140,.18,20),t,.45,.3);fx(nz(.06,900,4000,50),t,.4,.3)
        b,no=ch[k%4]
        for q in no:put('m',nt('electric_piano_1',q,.75,.3,.012),t-.4+.0,.26,(q%3-1)*.3);put('m',nt('electric_piano_1',q,.3,.2,.012),t+.0,.12,(q%3-1)*.3)
        put('m',nt('acoustic_bass',b[0],.7,.15),t-.4,.62)
for t,q in((.0,76),(.8,74),(1.6,72),(2.9,71),(3.4,74),(3.75,72)):put('m',nt('vibraphone',q,.7,.3),t,.30,-.2)
fx(slide(70,58,.65,.01),1.1,.10,.3);fx(swish(.7,400,1800,.5),1.05,.2,.3)          # Gähnen
fx(thump(180,.25,16),2.3,.8,.3);fx(nz(.1,500,2500,30),2.3,.45,.3);put('m',nt('vibraphone',84,.8),2.32,.35)   # Stempel auf die Stirn
for t in(3.05,3.55):fx(thump(230,.15,24),t,.5,.2);put('m',nt('vibraphone',79 if t<3.3 else 83,.5),t,.28)
for k in range(5):put('m',nt('electric_piano_1',72-3*k,.5,.3),3.95+k*.12,.2)
fx(thump(75),TH,1.1,.2);fx(nz(.25,150,1500,16),TH,.6,.2);put('m',nt('acoustic_bass',36+12,.8,.3),TH,.6);fx(thump(200,.15,22),4.95,.4,-.3);fx(thump(220,.15,22),5.1,.35,.4)
# 2 Schlaf: Spieluhr und Band
t=T(2.5);fx(flt(rng.normal(0,1,len(t)),[120,600],'band')*np.minimum(1,np.minimum(t/.3,(2.5-t)/.3))*(1+.4*np.sin(2*np.pi*4*t)),4.7,.28)
for k,q in enumerate((79,76,72,76,77,74,71)):put('m',nt('vibraphone',q,1.0,.5),4.95+k*.27,.26,-.2);put('m',nt('vibraphone',q+12,.6,.3),4.95+k*.27,.08,.3)
for no,t in(((60,64,67),4.7),((59,62,67),5.8)):
    for q in no:put('m',nt('electric_piano_1',q,1.5,.5,.06),t,.18,(q%3-1)*.3)
fx(slide(67,84,.28,.0),6.98,.14,.2);fx(thump(120,.3,14),7.32,.6,.2);put('m',nt('vibraphone',83,.5),6.78,.35);put('m',nt('vibraphone',86,.8),6.92,.35)
for t,q in((7.42,67),(7.62,71)):put('m',nt('electric_piano_1',q,.4),t,.3)
fx(swish(.5,250,1800,.7),TU-.05,.5)
# 3 Swing, Viertel = 0.4 s
q4=.4;t0=8.2;fx(thump(85),t0,.9);fx(nz(.2,200,2000,16),t0,.4)
wb=[48,52,55,57,53,57,60,57,50,53,57,59,55,53,50,47];cc=[(64,67,71,74),(65,69,72,76),(65,69,72,77),(65,69,71,76)]
mel={0:79,1.67:76,2:79,3:84,4:81,5.67:77,6:81,7.67:84,8:86,9:84,9.67:81,10:77,11:81,12:83,13.67:79,14:83,15:86}
for i in range(16):
    t=t0+i*q4
    if t>13.9:break
    put('m',nt('acoustic_bass',wb[i%16],.36,.08),t,.62);put('m',nz(.09,4000,9000,35),t,.10 if i%2 else .05,.3)
    if i%2:put('m',nz(.05,4000,9000,55),t+q4*.67,.06,.3);put('m',nz(.12,900,5000,26),t,.12)
    if i%4 in(0,2):
        for q in cc[i//4%4]:put('m',nt('electric_piano_1',q,.30,.12,.01),t+(q4*.67 if i%4==2 else 0),.17,(q%3-1)*.35)
    if t<11:fx(thump(140,.15,22),.4+per*round((t-.4)/per),.12,.3) if i%2==0 else None
for i in range(4):
    for q in cc[i]:put('m',nt('electric_piano_1',q-12,1.55,.3,.1),t0+i*4*q4,.10)
for k,q in mel.items():
    if t0+k*q4<13.8:put('m',nt('vibraphone',q,.45,.2),t0+k*q4,.36,-.2);put('m',nt('clarinet',q,.3,.1,.02),t0+k*q4,.12,.2)
for q in(48,60,64,67,71,74):put('m',nt('acoustic_bass' if q<50 else 'electric_piano_1',q,1.1,.5,.02),14.0,.5 if q<50 else .24,(q%3-1)*.3)
for k,q in enumerate((79,83,88)):put('m',nt('vibraphone',q,1.0,.4),14.0+k*.1,.28)
fx(swish(.5,500,3000,.6),8.4,.4,-.3);fx(nz(.06,2000,7000,45),8.9,.5,.2);put('e',nt('vibraphone',88,.6),8.9,.3)
for k in range(3):fx(nz(.05,700,2500,50),9.1+k*.15,.25,.2)
fx(thump(190,.2,18),12.37,.55);fx(nz(.08,900,4000,40),12.37,.4)
i=rest.index('rt=T(1.1)');exec(rest[i:].replace("2.6 if","2.2 if"))
