from scene import *
BG="#F3F4F6"; K="#111827"; G="#6B7280"; R="#DC2626"; B="#2563EB"
rows=[(1.0,"12.03.2023"),(1.9,"08.09.2023"),(2.8,"15.01.2024"),(3.7,"02.06.2024"),(4.6,"21.11.2025"),(5.5,"Heute, 23:14")]
def draw(t):
    o='<rect x="60" y="270" width="960" height="1220" rx="28" fill="#fff" stroke="#D1D5DB" stroke-width="3"/>'
    o+=txt(110,380,"Entwürfe (14)",72,K,800,"start",1,"Inter Display")+txt(110,440,"Mail · nie gesendet",32,G,500)
    y=560
    for st,d in rows:
        if t>st:
            p=ease((t-st)/.3)
            o+=f'<line x1="110" x2="970" y1="{y+50}" y2="{y+50}" stroke="#E5E7EB" stroke-width="2"/>'
            o+=txt(110,y,"Betreff: Kündigung",40,K,700,"start",p)+txt(970,y,d,32,R if "Heute" in d else G,600,"end",p)
        y+=125
    if t>7.4:
        o+=cover(t,7.4,BG)
        o+=show(t,7.5,540,640,"14 Entwürfe.",96,K,800,"middle","Inter Display")
        o+=show(t,9.0,540,760,"0 gesendet.",96,R,800,"middle","Inter Display")
        o+=show(t,10.8,540,960,"Du musst nicht kündigen.",50,K,700,"middle")
        o+=show(t,12.4,540,1040,"Nur anfangen zu suchen.",50,B,800,"middle")
        o+=show(t,14.4,540,1250,"Wie viele Entwürfe hast du?",44,G,700,"middle")
        o+=show(t,15.4,540,1320,"Ehrlich. In die Kommentare.",36,G,500,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,"#9CA3AF",600,"middle")
    return o
render2("t20_entwuerfe",18.5,draw,BG)
