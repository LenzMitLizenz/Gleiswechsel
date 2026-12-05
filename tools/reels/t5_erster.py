from eng2 import *
seq=[("ERSTER JOB.","#FFB3C7"),("NICHT DEIN","#C9B6FF"),("TRAUMJOB?","#C9B6FF"),("NORMAL.","#A8F0D1"),("WIRKLICH.","#A8F0D1"),("NIEMAND","#FFD6A5"),("HAT MIT 25","#FFD6A5"),("ALLES","#FFF1A8"),("GEKLÄRT.","#FFF1A8")]
D=0.62
def draw(t):
    i=int(t/D)
    if i<len(seq):
        w,c=seq[i]; lt=t-i*D; s=1.25-0.25*ease(lt/0.12)
        o=f'<rect width="1080" height="1920" fill="{c}"/>'
        o+=f'<g transform="translate(540 1000) scale({s:.3f})">{txt(0,0,w,170 if len(w)<11 else 140,"#1A1033",400,"middle",1,"Anton",2)}</g>'
        o+=txt(540,1780,"@gleis.wechsel",36,"#1A1033",600,"middle",0.5)
        return o
    lt=t-len(seq)*D
    o='<rect width="1080" height="1920" fill="#1A1033"/>'
    o+=txt(540,760,"Wechseln ist",90,"#fff",400,"middle",ease(lt/0.3),"Anton",2)
    o+=txt(540,880,"kein Versagen.",90,"#FFB3C7",400,"middle",ease((lt-0.4)/0.3),"Anton",2)
    o+=txt(540,1060,"Es ist ein Update.",90,"#A8F0D1",400,"middle",ease((lt-1.4)/0.3),"Anton",2)
    o+=txt(540,1260,"Schick das jemandem in seinem ersten Job.",38,"#C9B6FF",600,"middle",ease((lt-2.4)/0.4))
    o+=txt(540,1780,"@gleis.wechsel",36,"#8C7FB0",600,"middle",ease((lt-2.8)/0.4))
    return o
render2("t5_erster",len(seq)*D+5.0,draw,"#1A1033")
