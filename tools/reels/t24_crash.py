from scene import *
import math
BG="#0B0F14"; W_="#F9FAFB"; G="#9CA3AF"; R="#EF4444"; Y="#FACC15"
def car(x,y,s=1):
    return (f'<g transform="translate({x},{y}) scale({s})"><rect x="-150" y="-60" width="300" height="80" rx="20" fill="{R}"/>'
            f'<rect x="-90" y="-110" width="170" height="60" rx="18" fill="{R}"/><rect x="-75" y="-100" width="60" height="40" rx="8" fill="#93C5FD"/>'
            f'<rect x="-5" y="-100" width="70" height="40" rx="8" fill="#93C5FD"/><circle cx="-90" cy="25" r="34" fill="#111"/><circle cx="90" cy="25" r="34" fill="#111"/></g>')
def crack(cx,cy,p):
    o=""
    for k in range(14):
        a=k*2*math.pi/14+.2*math.sin(k*3); L=(300+200*abs(math.sin(k*1.7)))*p
        mx,my=cx+math.cos(a)*L*.5+30*math.sin(k),cy+math.sin(a)*L*.5
        o+=f'<path d="M{cx} {cy} L{mx:.0f} {my:.0f} L{cx+math.cos(a)*L:.0f} {cy+math.sin(a)*L:.0f}" stroke="#E5E7EB" stroke-width="4" fill="none" opacity=".85"/>'
    return o+f'<circle cx="{cx}" cy="{cy}" r="{40*p:.0f}" fill="none" stroke="#E5E7EB" stroke-width="4"/>'
def draw(t):
    o=""
    sh=0
    if 1.0<t<2.0: sh=24*math.sin(t*90)*(2.0-t)
    o+=f'<g transform="translate({sh:.1f},{-sh*.6:.1f})">'
    o+=f'<rect x="720" y="420" width="260" height="900" fill="#374151"/>'+txt(850,880,"MONTAG",64,W_,900,"middle",1,"Anton")
    o+=f'<rect x="0" y="1180" width="1080" height="12" fill="#4B5563"/>'
    x=min(560,120+t*440) if t<1.0 else 560
    o+=car(x,1100,1.0)
    o+=txt(540,380,"Gleich knallt's.",80,Y,900,"middle",1 if t<1.0 else 0,"Inter Display")
    if t>1.0: o+=crack(640,1000,min(1,(t-1.0)/.25))
    o+='</g>'
    if 1.0<t<1.25: o+=f'<rect width="1080" height="1920" fill="#fff" opacity="{1-(t-1.0)/.25:.2f}"/>'
    if t>1.3: o+=show(t,1.3,540,380,"BUMM.",110,W_,900,"middle","Anton")
    if t>2.8:
        o+=cover(t,2.8,BG)
        o+=show(t,2.9,540,560,"Das war kein Unfall.",64,W_,800,"middle","Inter Display")
        o+=show(t,4.4,540,660,"Das war dein Montag.",64,R,800,"middle","Inter Display")
        o+=show(t,6.0,540,820,"Jede Woche. Gleiche Wand.",46,W_,700,"middle")
        o+=show(t,7.5,540,890,"Gleiche Geschwindigkeit.",46,W_,700,"middle")
        o+=show(t,9.2,540,1050,"Vielleicht ist es nicht die Wand.",44,G,600,"middle")
        o+=show(t,10.8,540,1120,"Vielleicht ist es die Strasse.",50,Y,800,"middle")
        o+=show(t,12.6,540,1300,"Bieg ab. 20 Minuten. Heute.",48,W_,800,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,"#6B7280",600,"middle")
    return o
render2("t24_crash",16,draw,BG)
