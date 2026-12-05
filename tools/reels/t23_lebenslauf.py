from scene import *
BG="#EDE9E3"; K="#111827"; G="#6B7280"; B="#2563EB"; GR="#16A34A"
items=[(6.6,"Team durch die Umstellung geführt"),(8.0,"Ablauf gebaut, den heute alle nutzen"),(9.4,"Neue Leute eingearbeitet"),(10.8,"Ruhig geblieben, als es brannte")]
def draw(t):
    o='<rect x="80" y="270" width="920" height="1220" rx="10" fill="#fff"/>'
    o+=txt(140,390,"Lebenslauf",70,K,800,"start",1,"Lora")+f'<line x1="140" y1="430" x2="940" y2="430" stroke="{K}" stroke-width="3"/>'
    o+=txt(140,520,"2019 bis heute",34,G,600)+txt(140,580,"Gleiche Stelle. 7 Jahre.",44,K,700)
    o+=txt(140,690,"Erfolge:",44,K,800)
    if t<6.4:
        cur="|" if int(t*2)%2==0 else ""
        o+=txt(330,690,cur,44,B,400)
        o+=show(t,2.4,140,800,"…",44,G,600)
        o+=show(t,3.6,140,880,"Hm.",44,G,600,"start","Lora")
        o+=show(t,4.8,140,960,"Eigentlich nichts Besonderes.",40,G,600,"start","Lora")
    y=800
    for st,s in items:
        if t>st:
            p=ease((t-st)/.3); o+=txt(140,y,"✓",44,GR,800,"start",p,"DejaVu Sans")+txt(200,y,s,38,K,600,"start",p)
        y+=90
    if t>12.6:
        o+=cover(t,12.6,BG)
        o+=show(t,12.7,540,700,"Du hast nicht",84,K,800,"middle","Inter Display")
        o+=show(t,12.9,540,800,"nichts gemacht.",84,K,800,"middle","Inter Display")
        o+=show(t,14.4,540,930,"Du hast es nur nie aufgeschrieben.",46,B,800,"middle")
        o+=show(t,16.2,540,1120,"Was steht bei dir unter «Erfolge»?",40,G,600,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,"#9CA3AF",600,"middle")
    return o
render2("t23_lebenslauf",20,draw,BG)
