from eng import *
def num(n): return f"{n:,}".replace(",","'")
def draw(t):
    o=""
    steps=[(0.0,"Du bist 30."),(1.4,"Pension mit 65."),(2.8,"35 Jahre × 52 Montage.")]
    y=520
    for st,s in steps:
        if t>st: o+=txt(540,y,s,64,"#C9D1DC",700,"middle",ease((t-st)/0.3)); y+=100
    if t>4.2:
        p=ease((t-4.2)/1.6); n=int(1820*p)
        if t>6.5:
            n=1820-int((t-6.5)*6)
        o+=txt(540,1080,num(n),240,"#FFFFFF",800,"middle",1,"Inter Display",-6)
        o+=txt(540,1180,"Montage",60,"#9AA6B8",600,"middle")
    if t>7.0: o+=txt(540,1360,"Dieser hier zählt auch.",56,"#F25555",700,"middle",ease((t-7.0)/0.4))
    if t>10.0:
        a=ease((t-10.0)/0.5)
        o+=f'<rect width="1080" height="1920" fill="#0B0F14" opacity="{a:.2f}"/>'
        o+=txt(540,880,"Wie viele davon",80,"#fff",800,"middle",a,"Inter Display")+txt(540,985,"willst du so",80,"#fff",800,"middle",a,"Inter Display")+txt(540,1090,"verbringen?",80,"#4ADE80",800,"middle",a,"Inter Display")
        o+=txt(540,1240,"Schick das jemandem, der heute Sonntagabend-Gefühle hat.",34,"#9AA6B8",500,"middle",ease((t-11)/0.5))
        o+=handle(t,11.5)
    return o
render("reel_montags_rechnung",14.5,draw)
