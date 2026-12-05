from scene import *
BG="#F5F1EA"; K="#111827"; G="#6B7280"; R="#DC2626"; B="#2563EB"
yrs=[(1.8,"Year 1:","«This is exciting.»"),(3.6,"Year 2:","«It's fine.»"),(5.4,"Year 3:","«Just until next year.»")]
def draw(t):
    o=""
    if t<9.4:
        o+=txt(540,400,"You moved to Zurich",76,K,800,"middle",1,"Inter Display")
        o+=txt(540,490,"for a career.",76,B,800,"middle",1,"Inter Display")
        y=720
        for st,a,b in yrs:
            o+=show(t,st,140,y,a,44,G,700)+show(t,st+.2,360,y,b,46,K,700,"start","Lora")
            y+=130
        o+=show(t,7.4,540,1190,"Now you count the minutes to 17:00.",42,R,800,"middle")
    else:
        o+=show(t,9.4,540,720,"Stuck isn't who you are.",64,K,800,"middle","Inter Display")
        o+=show(t,11.0,540,820,"It's where you're standing.",64,B,800,"middle","Inter Display")
        o+=show(t,12.8,540,1010,"And you can move.",50,K,700,"middle")
        o+=show(t,14.3,540,1100,"Tonight. 20 minutes. One step.",50,K,700,"middle")
        o+=show(t,16.2,540,1290,"Send this to the friend",40,G,600,"middle")
        o+=show(t,16.4,540,1350,"who keeps saying «next year».",40,G,600,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,"#9CA3AF",600,"middle")
    return o
render2("t18_stuck",20,draw,BG)
