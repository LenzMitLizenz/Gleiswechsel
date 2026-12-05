from eng2 import *
import math
BG="#F6F1E7"; INK="#1B1B1B"; RED="#E4002B"
cells=["Kurze|Frage","Lass uns das|offline nehmen","Wir sind wie|eine Familie","Das haben wir|immer so|gemacht","Können wir|kurz callen?","Bitte alle|in CC","Mehr|Synergien","Schaffst du|das bis heute?","Das ist nicht|mein Job"]
marks=[(2.6,1,"09:04"),(3.5,4,"10:30"),(4.3,6,"11:15"),(5.1,0,"14:02"),(5.9,8,"16:47")]
X0,Y0,S=90,560,300
def cell(i): r,c=divmod(i,3); return X0+c*S, Y0+r*S
def draw(t):
    o=txt(540,300,"BÜRO-BINGO",150,INK,400,"middle",ease(t/0.4),"Anton",2)
    o+=txt(540,400,"Montag. Erste Runde.",44,"#6B6255",600,"middle",ease((t-0.4)/0.4))
    for i,cname in enumerate(cells):
        a=ease((t-0.6-i*0.06)/0.3)
        x,y=cell(i)
        o+=f'<rect x="{x}" y="{y}" width="{S}" height="{S}" fill="#FFFDF8" stroke="{INK}" stroke-width="4" opacity="{a:.2f}"/>'
        ls=cname.split("|"); yy=y+S/2-(len(ls)-1)*22+12
        for k,l in enumerate(ls): o+=txt(x+S/2,yy+k*44,l,36,INK,700,"middle",a)
    for st,i,clock in marks:
        if t>st:
            p=ease((t-st)/0.18); x,y=cell(i); cx,cy=x+S/2,y+S/2; r=110*(1.6-0.6*p)
            o+=f'<g opacity="{0.85*p:.2f}" stroke="{RED}" stroke-width="22" stroke-linecap="round"><line x1="{cx-r}" y1="{cy-r}" x2="{cx+r}" y2="{cy+r}"/><line x1="{cx+r}" y1="{cy-r}" x2="{cx-r}" y2="{cy+r}"/></g>'
            o+=txt(x+S-14,y+40,clock,28,RED,800,"end",p)
    if t>6.6:
        p=ease((t-6.6)/0.25); x0,y0=cell(0); x8,y8=cell(8)
        o+=f'<line x1="{x0+40}" y1="{y0+40}" x2="{x0+40+(x8+S-80-x0)*p}" y2="{y0+40+(y8+S-80-y0)*p}" stroke="{RED}" stroke-width="14" stroke-linecap="round"/>'
    if t>7.1:
        s=1+0.5*max(0,1-(t-7.1)/0.2); a=ease((t-7.1)/0.15)
        o+=f'<g transform="translate(540 1100) rotate(-12) scale({s:.2f})" opacity="{a:.2f}"><rect x="-330" y="-110" width="660" height="220" fill="none" stroke="{RED}" stroke-width="14" rx="20"/>{txt(0,70,"BINGO",190,RED,400,"middle",1,"Anton",8)}</g>'
    if t>8.8: o+=txt(540,1600,"Und es ist erst Montag.",58,INK,800,"middle",ease((t-8.8)/0.3))
    if t>10.6:
        a=ease((t-10.6)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{a:.2f}"/>'
        o+=txt(540,860,"Wie viele Felder",84,INK,800,"middle",a,"Inter Display")+txt(540,965,"hattest du",84,INK,800,"middle",a,"Inter Display")+txt(540,1070,"diese Woche?",84,RED,800,"middle",a,"Inter Display")
        o+=txt(540,1230,"Schick das deiner Bürokollegin.",40,"#6B6255",600,"middle",ease((t-11.4)/0.4))
        o+=txt(540,1780,"@gleis.wechsel",40,"#9A8F7E",600,"middle",ease((t-12)/0.5))
    return o
render2("t1_bingo",14,draw,BG)
