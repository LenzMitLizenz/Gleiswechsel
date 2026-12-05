from eng import *
thoughts=[("3 Stunden Folien formatiert.",4.0),("Niemand hat gefragt,",5.4),("was ich eigentlich kann.",6.2),("In der Pause Stellen angeschaut.",7.4),("Wieder nicht beworben.",8.9),("Morgen wieder.",10.2)]
def draw(t):
    o=""
    # incoming bubble with typing dots
    if t<1.2:
        for k in range(3):
            a=0.4+0.6*abs(math.sin((t*6)+k))
            o+=f'<circle cx="{150+k*40}" cy="560" r="12" fill="#9AA6B8" opacity="{a:.2f}"/>'
        o+='<rect x="100" y="510" width="180" height="100" rx="40" fill="none" stroke="#2A3442" stroke-width="3"/>'
    else:
        o+='<rect x="100" y="500" width="560" height="120" rx="44" fill="#262E3A"/>'+txt(140,578,"Wie war dein Tag?",50,"#fff",500)
        o+=txt(100,480,"Mama",34,"#6B7A8F",600)
    if t>2.0:
        s=ease((t-2.0)/0.3)
        o+=f'<g opacity="{s:.2f}"><rect x="{800-0}" y="680" width="180" height="120" rx="44" fill="#2F6FED"/>'+txt(890,758,"Gut.",54,"#fff",700,"middle")+'</g>'
    if t>3.0:
        a=ease((t-3.0)/0.4)
        o+=f'<rect width="1080" height="1920" fill="#0B0F14" opacity="{0.85*a:.2f}"/>'
        o+=txt(90,980,"Was du wirklich denkst:",44,"#9AA6B8",600,"start",a)
        y=1060
        for s,st in thoughts:
            if t>st: o+=txt(90,y,typed(s,t,st,40),56,"#FFFFFF",800);
            y+=96
    if t>12.0:
        a=ease((t-12.0)/0.5)
        o+=f'<rect width="1080" height="1920" fill="#0B0F14" opacity="{a:.2f}"/>'
        o+=txt(540,900,"Wie lange sagst du",76,"#fff",800,"middle",a,"Inter Display")+txt(540,1000,"schon „gut“?",76,"#F2C94C",800,"middle",a,"Inter Display")
        o+=handle(t,12.6)
    return o
render("reel_wie_war_dein_tag",15.5,draw)
