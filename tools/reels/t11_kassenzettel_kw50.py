from eng2 import *
# Kassenzettel "Was mich mein Job diese Woche gekostet hat"
BG="#15171C"; PAPER="#FBFAF6"; INK="#22252B"; GREY="#7A7F88"; RED="#C8372D"
MONO="Liberation Mono"
rows=[("Montagsmotivation","-100 %"),("Zmittag am Pult","5x"),("Überstunden","6 h"),
      ("Znacht verpasst","2x"),("Training abgesagt","3x"),("«Kurz noch» nach 18 Uhr","4x"),
      ("Schlaf","-7 h"),("Geduld","alles")]
L,R=170,910
def dash(y): return f'<line x1="{L}" y1="{y}" x2="{R}" y2="{y}" stroke="{GREY}" stroke-width="3" stroke-dasharray="10 9"/>'
def zig(y):
    pts=" ".join(f"{120+i*30},{y+(18 if i%2 else 0)}" for i in range(29))
    return f'<polygon points="120,{y-2} {pts} 960,{y-2}" fill="{PAPER}"/>'
T0=0.6; STEP=0.55
def draw(t):
    o=txt(540,120,"Was mich mein Job",52,"#E6E8EC",800,"middle",ease(t/0.4),"Inter Display")+txt(540,185,"diese Woche gekostet hat:",52,"#E6E8EC",800,"middle",ease(t/0.4),"Inter Display")
    o+='<g transform="translate(540 0) scale(1.06) translate(-540 0)">'
    # sichtbare Zeilen bestimmen
    items=[]  # (start, svg, bottom_y)
    s=T0
    items.append((s,txt(540,330,"QUITTUNG",52,INK,700,"middle",1,MONO,4),350)); s+=0.3
    items.append((s,txt(540,390,"Woche 50 · Mo bis Fr",30,GREY,400,"middle",1,MONO)+dash(430),440)); s+=0.4
    y=500
    for a,b in rows:
        items.append((s,txt(L,y,a,34,INK,400,"start",1,MONO)+txt(R,y,b,34,INK,700,"end",1,MONO),y+20)); s+=STEP; y+=62
    items.append((s,dash(y-20),y)); s+=0.25
    items.append((s,txt(L,y+50,"TOTAL",40,INK,700,"start",1,MONO,3),y+70)); s+=0.35
    tot=s
    items.append((s,txt(540,y+150,"1 Woche Leben",86,INK,700,"middle",1,MONO),y+175)); s+=0.6
    items.append((s,txt(L,y+230,"Rückgeld",34,INK,400,"start",1,MONO)+txt(R,y+230,"0.00",34,INK,700,"end",1,MONO)+dash(y+275),y+290)); s+=0.45
    items.append((s,txt(540,y+345,"Danke für Ihren Einkauf.",32,GREY,400,"middle",1,MONO)+txt(540,y+395,"Bis Montag.",32,GREY,400,"middle",1,MONO),y+420)); s+=0.4
    vis=[it for it in items if t>=it[0]]
    bottom=max([300]+[it[2] for it in vis])+50
    o+=f'<rect x="120" y="230" width="840" height="{bottom-230}" fill="{PAPER}"/>'+zig(bottom)
    for st,svg,_ in vis:
        a=ease((t-st)/0.18)
        o+=f'<g opacity="{a:.2f}">{svg}</g>'
    # Stempel (im skalierten Bereich)
    ss=s+0.1
    if t>ss:
        k=ease((t-ss)/0.2); sc=1.2-0.48*k
        o+=(f'<g transform="translate(790 {y+36}) rotate(-6) scale({sc:.3f})" opacity="{0.9*k:.2f}">'
            f'<rect x="-170" y="-58" width="340" height="104" rx="10" fill="none" stroke="{RED}" stroke-width="8"/>'
            +txt(0,22,"BEZAHLT",64,RED,800,"middle",1,"Archivo Black",4)+'</g>')
    o+='</g>'
    END=ss+3.0
    if t>END:
        a=ease((t-END)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{0.96*a:.2f}"/>'
        o+=txt(540,860,"Was steht auf",84,"#fff",800,"middle",a,"Inter Display")
        o+=txt(540,970,"deinem Kassenzettel?",84,"#F2C14E",800,"middle",a,"Inter Display")
        b=ease((t-END-0.6)/0.4)
        o+=txt(540,1110,"Schick das jemandem, der diese Woche",36,"#AEB4BD",600,"middle",b)
        o+=txt(540,1160,"auch draufgezahlt hat.",36,"#AEB4BD",600,"middle",b)
        o+=txt(540,1780,"@gleis.wechsel",36,"#6B7A8F",600,"middle",ease((t-END-1)/0.4))
    return o
if __name__=="__main__":
    import sys
    render2("t11_kassenzettel_kw50",15.5,draw,BG)
