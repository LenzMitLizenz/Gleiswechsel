from eng2 import *
seq=[(0.0,"Du bist","nicht faul.","#fff"),(1.3,"Du bist","müde.","#9AA6B8"),(2.5,"Von einem Job,","der nicht zu dir passt.","#FFC83D"),(4.3,"Das ist ein","Unterschied.","#3DFF7A")]
def draw(t):
    cur=None
    for s in seq:
        if t>=s[0]: cur=s
    o=""
    if t<6.0:
        lt=t-cur[0]; sc=1.15-0.15*ease(lt/0.15)
        o+=f'<g transform="translate(540 960) scale({sc:.3f})">'+txt(0,-40,cur[1],84,"#fff",400,"middle",ease(lt/0.1),"Anton",1)+txt(0,80,cur[2],104 if len(cur[2])<14 else 74,cur[3],400,"middle",ease((lt-0.15)/0.1),"Anton",1)+'</g>'
    else:
        a=ease((t-6.0)/0.3)
        o+=txt(540,880,"Müdigkeit vergeht",64,"#fff",800,"middle",a,"Inter Display")
        o+=txt(540,970,"nicht mit Schlaf.",64,"#fff",800,"middle",a,"Inter Display")
        o+=txt(540,1080,"Sondern mit dem richtigen Job.",52,"#3DFF7A",800,"middle",ease((t-6.6)/0.3),"Inter Display")
        o+=handle(t,7.2)
    return o
render2("t9_nichtfaul",9,draw,"#0B0F14")
