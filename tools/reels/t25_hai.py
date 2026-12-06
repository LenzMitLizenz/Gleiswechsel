from scene import *
import math
BG="#0E4A6B"; W_="#F9FAFB"; G="#BAE6FD"; R="#EF4444"
labels=[(2.2,"«Hast du kurz Zeit?»"),(4.0,"«Neue Prioritäten»"),(5.8,"«Wir müssen reden»")]
def draw(t):
    o=""
    for i in range(9):  # Wellen
        y=300+i*150+10*math.sin(t*2+i); o+=f'<path d="M0 {y} Q270 {y-18} 540 {y} T1080 {y}" stroke="#1D6A92" stroke-width="5" fill="none"/>'
    cx,cy=540,980
    o+=f'<circle cx="{cx}" cy="{cy+20}" r="120" fill="#0A3A55"/><rect x="{cx-70}" y="{cy-90}" width="140" height="110" rx="20" fill="#111827"/><rect x="{cx-80}" y="{cy+10}" width="160" height="40" rx="12" fill="#1F2937"/>'
    o+=txt(cx,cy-20,"DU",44,W_,900,"middle",1,"Anton")
    r=max(230,420-t*25); a=t*1.6
    fx,fy=cx+r*math.cos(a),cy+r*.75*math.sin(a)
    o+=f'<path d="M{fx-100:.0f} {fy+20:.0f} Q{fx-10:.0f} {fy-300:.0f} {fx+120:.0f} {fy+20:.0f} Z" fill="#334155"/><path d="M{fx-170:.0f} {fy+26:.0f} Q{fx:.0f} {fy+60:.0f} {fx+190:.0f} {fy+26:.0f}" stroke="#7DD3FC" stroke-width="6" fill="none"/>'
    cur=[s for st,s in labels if t>st]
    if cur and t<7.6: o+=txt(min(800,max(280,fx)),fy-320,cur[-1],42,"#fff",800,"middle")
    o+=txt(540,370,"Er kreist seit Monaten.",72,W_,900,"middle",1,"Inter Display")
    if t>7.6:
        o+=cover(t,7.6,"#0A2E45")
        o+=show(t,7.7,540,600,"Du kannst weiter",70,W_,800,"middle","Inter Display")
        o+=show(t,7.9,540,690,"auf dem Stuhl sitzen.",70,W_,800,"middle","Inter Display")
        o+=show(t,9.5,540,820,"Und hoffen.",56,G,700,"middle")
        o+=show(t,11.0,540,980,"Oder schwimmen lernen.",62,"#FACC15",900,"middle","Inter Display")
        o+=show(t,12.6,540,1080,"Es gibt andere Ufer.",48,W_,700,"middle")
        o+=show(t,14.2,540,1260,"Wer sitzt auch auf diesem Stuhl?",40,G,600,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,G,600,"middle")
    return o
render2("t25_hai",17.5,draw,BG)
