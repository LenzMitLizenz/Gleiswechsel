from eng2 import *
BG="#0A0E1A"
notes=[(1.6,"Kalender","Morgen 08:00 · Weekly"),(2.6,"Erinnerung","Bericht bis Montag 09:00"),(3.6,"Teams","3 neue Nachrichten"),(4.6,"Wetter","Montag: grau, 4°")]
def draw(t):
    o=txt(540,470,"21:47",230,"#fff",300,"middle",1,"Inter Display",-4)+txt(540,560,"Sonntag, 6. Dezember",44,"#AAB4C8",500,"middle")
    y=680
    for st,app,msg in notes:
        if t>st:
            a=ease((t-st)/0.25); dy=30*(1-a)
            o+=f'<g opacity="{a:.2f}" transform="translate(0 {dy:.0f})"><rect x="90" y="{y}" width="900" height="150" rx="34" fill="#1E2638"/>'+txt(140,y+60,app,32,"#AAB4C8",600)+txt(140,y+112,msg,42,"#fff",700)+'</g>'
        y+=170
    if t>6.2:
        a=ease((t-6.2)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{0.94*a:.2f}"/>'
        o+=txt(540,760,"Dein Wochenende",76,"#fff",800,"middle",a,"Inter Display")+txt(540,860,"ist schon vorbei.",76,"#fff",800,"middle",a,"Inter Display")
        o+=txt(540,980,"Dein Kopf ist schon im Büro.",48,"#AAB4C8",600,"middle",ease((t-7.0)/0.4))
    if t>8.6:
        a=ease((t-8.6)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{a:.2f}"/>'
        o+=txt(540,820,"Was, wenn der",80,"#fff",800,"middle",a,"Inter Display")+txt(540,925,"Sonntagabend",80,"#7DD3FC",800,"middle",a,"Inter Display")+txt(540,1030,"wieder dir gehört?",80,"#fff",800,"middle",a,"Inter Display")
        o+=txt(540,1180,"Schick das jemandem, der gerade auf sein Handy starrt.",34,"#AAB4C8",600,"middle",ease((t-9.4)/0.4))
        o+=handle(t,9.8)
    return o
render2("t12_sonntag",12,draw,BG)
