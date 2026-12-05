from eng2 import *
import math
BG="#5C0F18"; GOLD="#E8C26A"
def draw(t):
    o=""
    for i in range(40):
        x=(i*137)%1080; y=((i*263)+t*90*(1+i%3))%1920
        o+=f'<circle cx="{x}" cy="{y:.0f}" r="{3+i%4}" fill="#fff" opacity="0.5"/>'
    op=ease((t-1.2)/0.8)
    o+=f'<rect x="140" y="330" width="800" height="1000" rx="12" fill="#FBF6EC"/>'
    o+=f'<rect x="170" y="360" width="740" height="940" rx="8" fill="none" stroke="{GOLD}" stroke-width="4"/>'
    o+=txt(540,520,"Frohe Festtage",80,"#8E1B27",700,"middle",1,"Lora")
    o+=txt(540,610,"und herzlichen Dank",40,"#3A2A20",500,"middle",ease((t-0.8)/0.4),"Lora")
    o+=txt(540,670,"für Ihren grossartigen Einsatz 2026!",38,"#3A2A20",500,"middle",ease((t-1.1)/0.4),"Lora")
    o+=txt(540,800,"Als kleines Dankeschön:",40,"#7A6A58",500,"middle",ease((t-2.4)/0.4),"Lora")
    if t>3.6:
        s=1+0.3*max(0,1-(t-3.6)/0.2)
        o+=f'<g transform="translate(540 960) scale({s:.2f})" opacity="{ease((t-3.6)/0.2):.2f}"><rect x="-260" y="-18" width="520" height="36" rx="18" fill="#2B4C9B"/><rect x="200" y="-18" width="60" height="36" rx="10" fill="#C7CED8"/>{txt(-40,12,"FIRMENLOGO",24,"#fff",700,"middle")}</g>'
        o+=txt(540,1060,"1 Kugelschreiber",56,"#8E1B27",800,"middle",ease((t-3.9)/0.3),"Lora")
    if t>5.2: o+=txt(540,1160,"Lohnerhöhung: 0 %",46,"#3A2A20",700,"middle",ease((t-5.2)/0.3),"Lora")
    if t>6.2: o+=txt(540,1230,"«Nächstes Jahr dann bestimmt.»",38,"#7A6A58",500,"middle",ease((t-6.2)/0.3),"Lora")
    if t>8.4:
        a=ease((t-8.4)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{0.95*a:.2f}"/>'
        o+=txt(540,860,"Was hast du",86,"#fff",800,"middle",a,"Inter Display")+txt(540,970,"dieses Jahr bekommen?",72,GOLD,800,"middle",a,"Inter Display")
        o+=txt(540,1120,"Ehrlich. In die Kommentare.",42,"#F2D9DC",600,"middle",ease((t-9.2)/0.4))
        o+=txt(540,1780,"@gleis.wechsel",36,"#C98B93",600,"middle",ease((t-9.6)/0.4))
    return o
render2("t8_weihnachten",12,draw,BG)
