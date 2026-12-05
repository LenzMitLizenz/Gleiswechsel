from eng2 import *
BG="#FFFFFF"; YEL="#D9A400"; INK="#111"
lines=[(1.6,"Das Team ist nett.",None),(3.2,"Der Lohn ist okay.",5.6),(4.4,"Ist ja nur bis zum Bonus.",6.0),(5.2,"Bewerben kostet zu viel Zeit.",8.2)]
def draw(t):
    o=txt(60,140,"‹ Notizen",44,YEL,600)+txt(1020,140,"Fertig",44,YEL,700,"end")
    o+=txt(60,260,"5. Dezember 2026 um 22:41",32,"#8E8E93",500)
    o+=txt(60,380,typed("Warum ich noch bleibe",t,0.2,22),72,INK,800,"start",1,"Inter Display")
    y=540
    for st,s,strike in lines:
        if t>st:
            shown=typed(s,t,st,30); o+=txt(60,y,"• "+shown,52,"#333" if not strike or t<strike else "#A0A0A0",500)
            if strike and t>strike:
                p=ease((t-strike)/0.3); wlen=len(s)*24+30
                o+=f'<line x1="60" y1="{y-18}" x2="{60+wlen*p}" y2="{y-18}" stroke="{INK}" stroke-width="5"/>'
        y+=110
    if t>8.6: o+=txt(110,y-30,typed("Mit System: 10 Minuten pro Bewerbung.",t,8.6,30),44,YEL,700)
    if t>10.6:
        o+=f'<line x1="60" y1="{y+70}" x2="1020" y2="{y+70}" stroke="#E5E5EA" stroke-width="3"/>'
        o+=txt(60,y+190,typed("Warum ich gehe",t,10.6,14),72,INK,800,"start",1,"Inter Display")
        if int(t*2)%2==0 and t>11.8: o+=f'<rect x="{60+14*40}" y="{y+125}" width="6" height="80" fill="{YEL}"/>'
    if t>12.6:
        a=ease((t-12.6)/0.4)
        o+=f'<rect y="1380" width="1080" height="540" fill="#111" opacity="{0.94*a:.2f}"/>'
        o+=txt(540,1560,"Was steht auf deiner Liste?",60,"#fff",800,"middle",a,"Inter Display")
        o+=txt(540,1660,"Ehrlich. In die Kommentare.",40,"#BBB",500,"middle",a)
        o+=txt(540,1800,"@gleis.wechsel",36,"#888",600,"middle",ease((t-13.2)/0.4))
    return o
render2("t2_notiz",15,draw,BG)
