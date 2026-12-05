from eng2 import *
ev=[(0.3,"07:00","Wecker",100),(1.6,"08:15","Zug, Stehplatz",86),(2.9,"10:00","Meeting über das Meeting",64),(4.2,"12:30","Zmittag am Pult",47),(5.5,"15:30","«Kurze Frage»",23),(6.8,"18:40","Endlich daheim",4)]
def col(p): return "#3DFF7A" if p>50 else ("#FFC83D" if p>20 else "#FF3B3B")
def draw(t):
    cur=ev[0]
    for e in ev:
        if t>=e[0]: cur=e
    i=ev.index(cur); prev=ev[i-1][3] if i>0 else 100
    pct=int(prev+(cur[3]-prev)*ease((t-cur[0])/0.6))
    o=txt(540,340,cur[1],110,"#fff",800,"middle",1,"Inter Display",-2)
    bx,by,bw,bh=320,410,440,780
    o+=f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="60" fill="none" stroke="#fff" stroke-width="16"/><rect x="{bx+145}" y="{by-50}" width="150" height="50" rx="14" fill="#fff"/>'
    fh=(bh-60)*pct/100; c=col(pct)
    blink= 1 if pct>5 or int(t*3)%2 else 0.25
    o+=f'<rect x="{bx+30}" y="{by+bh-30-fh}" width="{bw-60}" height="{fh}" rx="34" fill="{c}" opacity="{blink}"/>'
    o+=txt(540,by+bh/2+60,f"{pct}%",170,"#0B0F14" if pct>30 else "#fff",800,"middle",1,"Inter Display",-4)
    o+=txt(540,1290,cur[2],60,c,700,"middle",ease((t-cur[0])/0.3))
    if t>8.0: o+=txt(540,1420,"Und jetzt noch",64,"#fff",800,"middle",ease((t-8)/0.3),"Inter Display")+txt(540,1510,"Bewerbungen schreiben?",64,"#fff",800,"middle",ease((t-8.3)/0.3),"Inter Display")
    if t>10.2:
        a=ease((t-10.2)/0.4)
        o+=f'<rect width="1080" height="1920" fill="#0B0F14" opacity="{a:.2f}"/>'
        o+=txt(540,820,"Nicht 3 Stunden.",80,"#FF3B3B",800,"middle",a,"Inter Display")
        o+=txt(540,940,"10 Minuten.",110,"#3DFF7A",800,"middle",ease((t-10.8)/0.3),"Inter Display")
        o+=txt(540,1060,"Mehr Akku hat abends niemand.",46,"#C9D1DC",600,"middle",ease((t-11.4)/0.4))
        o+=txt(540,1250,"Bei wie viel % bist du gerade?",48,"#fff",700,"middle",ease((t-12)/0.4))
        o+=handle(t,12.4)
    return o
render2("t3_akku",14,draw,"#0B0F14")
