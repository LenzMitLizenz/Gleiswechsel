from eng2 import *
BG="#F2EBDC"; INK="#2A2520"
L=[(0.4,"Zürich, im Dezember 2026",30,"#7A6E5E"),(2.0,"Liebes Ich von 2027,",44,INK),(3.6,"danke, dass du an diesem",40,INK),(4.6,"einen Abend nicht weiter-",40,INK),(5.6,"gescrollt hast.",40,INK),(7.0,"Du warst müde.",40,INK),(7.9,"Du hattest keine Lust.",40,INK),(9.0,"Du hast trotzdem",40,INK),(9.8,"angefangen.",40,"#B23A2B"),(11.2,"Dein Ich vom Dezember",36,INK)]
def draw(t):
    o=f'<rect x="70" y="160" width="940" height="1480" fill="#FBF7EE" stroke="#D9CDB6" stroke-width="3" transform="rotate(-1.2 540 900)"/>'
    o+='<g transform="rotate(-1.2 540 900)">'
    y=330
    for st,s,fs,c in L:
        if t>st: o+=txt(140,y,typed(s,t,st,22),fs,c,700,"start",1,"Liberation Mono")
        y+= 150 if st in (0.4,2.0,5.6,7.9,9.8) else 85
    o+='</g>'
    if t>13.0:
        a=ease((t-13)/0.5)
        o+=f'<rect width="1080" height="1920" fill="#2A2520" opacity="{0.92*a:.2f}"/>'
        o+=txt(540,880,"Welchen Brief",80,"#FBF7EE",800,"middle",a,"Lora")+txt(540,990,"willst du 2027 lesen?",80,"#FBF7EE",800,"middle",a,"Lora")
        o+=txt(540,1150,"Der Anfang ist ein Abend.",44,"#D9CDB6",500,"middle",ease((t-13.8)/0.4),"Lora")
        o+=txt(540,1780,"@gleis.wechsel",36,"#A89B85",600,"middle",ease((t-14.4)/0.4))
    return o
render2("t4_brief",16,draw,BG)
