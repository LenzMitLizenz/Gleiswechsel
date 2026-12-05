from eng2 import *
import math
BG="#111418"; CARD="#1E242C"
def card(x,y,s,c="#E9EDF2",a=1,bg=CARD,done=False):
    o=f'<g opacity="{a:.2f}"><rect x="{x}" y="{y}" width="420" height="100" rx="16" fill="{bg}" stroke="#2E3641" stroke-width="2"/>'
    o+=txt(x+30,y+62,s,34,"#6B7686" if done else c,600)
    if done: o+=f'<line x1="{x+30}" y1="{y+51}" x2="{x+30+len(s)*17}" y2="{y+51}" stroke="#6B7686" stroke-width="4"/>'
    return o+'</g>'
mine=["Bericht","Präsentation","Kunde anrufen","Budget prüfen","Neuer Prozess","Einarbeitung Neue","Projekt retten","Wochenende?"]
def draw(t):
    o=txt(540,170,"Gute Arbeit gemacht?",72,"#fff",800,"middle",ease(t/0.3),"Inter Display")
    o+=txt(540,250,"Hier ist deine Belohnung:",46,"#9AA6B8",600,"middle",ease((t-0.5)/0.3))
    o+=txt(310,370,"DU",44,"#3DFF7A",800,"middle")+txt(770,370,"KOLLEGE",44,"#FFC83D",800,"middle")
    o+=card(560,410,"Kaffee holen")
    n=min(len(mine),max(0,int((t-1.0)/0.75)*2+1)) if t>1.0 else 0
    done=max(0,int((t-1.4)/0.75)) if t>1.4 else 0
    for i in range(n):
        y=410+i*115
        drop=ease((t-1.0-(i//2)*0.75)/0.25)
        o+=card(100,y-60*(1-drop),mine[i],a=drop,done=i<done and i<n-2)
    if t>7.6:
        a=ease((t-7.6)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{0.93*a:.2f}"/>'
        o+=txt(540,760,"Wer liefert,",88,"#fff",800,"middle",a,"Inter Display")+txt(540,870,"kriegt mehr.",88,"#FF3B3B",800,"middle",a,"Inter Display")
        o+=txt(540,1040,"Gute Leute gehen nicht wegen der Arbeit.",44,"#C9D1DC",600,"middle",ease((t-8.6)/0.4))
        o+=txt(540,1110,"Sondern wegen dem hier.",44,"#C9D1DC",600,"middle",ease((t-9.2)/0.4))
        o+=txt(540,1280,"Markier den Menschen, der alles abfängt.",40,"#3DFF7A",700,"middle",ease((t-10)/0.4))
        o+=handle(t,10.4)
    return o
render2("t7_belohnung",13,draw,BG)
