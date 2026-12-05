from eng2 import *
BG="#05130D"; G="#22C55E"
steps=[(1.4,"Abend 1","Was willst du wirklich?",25),(3.0,"Abend 2","Dein Profil, einmal sauber.",50),(4.6,"Abend 3","3 Firmen, die passen.",75),(6.2,"Abend 4","Erste Bewerbung. 10 Minuten.",100)]
def draw(t):
    o=txt(540,420,"Neuer Job",96,"#fff",800,"middle",1,"Inter Display")+txt(540,520,"wird geladen …",64,"#86EFAC",600,"middle",1,"Inter Display")
    pct=0; lab=""; sub=""
    for st,l,s,p in steps:
        if t>st: pct=p; lab=l; sub=s
    prev=0
    for st,l,s,p in steps:
        if t>st: cur=prev+(p-prev)*ease((t-st)/0.6); prev=p
    shown=prev if t<=steps[0][0] else cur
    o+=f'<rect x="120" y="700" width="840" height="90" rx="45" fill="#0F2A1C" stroke="{G}" stroke-width="5"/><rect x="132" y="712" width="{max(0,816*shown/100):.0f}" height="66" rx="33" fill="{G}"/>'
    o+=txt(540,900,f"{int(shown)} %",120,"#fff",800,"middle",1,"Inter Display")
    if lab: o+=txt(540,1050,lab,58,G,800,"middle")+txt(540,1130,sub,48,"#D1FAE5",600,"middle")
    if t>7.8:
        a=ease((t-7.8)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{0.95*a:.2f}"/>'
        o+=txt(540,800,"4 Wochen.",110,"#fff",400,"middle",a,"Anton",2)+txt(540,930,"4 Abende.",110,G,400,"middle",a,"Anton",2)
        o+=txt(540,1060,"Kein Wochenende geopfert.",50,"#D1FAE5",700,"middle",ease((t-8.5)/0.4))
        o+=txt(540,1200,"Start am 1. Januar. Bist du dabei?",44,"#fff",700,"middle",ease((t-9.1)/0.4))
        o+=handle(t,9.5)
    return o
render2("t14_laden",12,draw,BG)
