from scene import *
BG="#0B0F14"; W_="#F9FAFB"; G="#9CA3AF"; Y="#FACC15"
notes=[(1.6,"17:58","Chef: «Kurzer Sync morgen 7:30?»"),(3.4,"18:21","Tram 11: +9 Min."),(5.2,"18:47","Sofa. Handy. Daumen.")]
def draw(t):
    o=""
    if t<8.6:
        o+=txt(540,380,"Dienstag, 18:47.",86,W_,800,"middle",1,"Inter Display")
        o+=txt(540,460,"Du kennst diesen Abend.",42,G,500,"middle")
        y=640
        for st,h,s in notes:
            if t>st:
                p=ease((t-st)/.35)
                o+=f'<rect x="90" y="{y-70+int(30*(1-p))}" width="900" height="150" rx="34" fill="#1F2937" opacity="{p:.2f}"/>'
                o+=txt(140,y-8+int(30*(1-p)),h,34,G,600,"start",p)+txt(140,y+48+int(30*(1-p)),s,40,W_,700,"start",p)
            y+=190
        o+=show(t,7.0,540,1290,"Und wieder ist ein Abend weg.",44,Y,700,"middle")
    else:
        o+=show(t,8.6,540,700,"Du bist nicht faul.",80,W_,800,"middle","Inter Display")
        o+=show(t,10.1,540,830,"Du bist leer.",80,Y,800,"middle","Inter Display")
        o+=show(t,11.8,540,1040,"Leer heisst nicht fertig.",50,W_,700,"middle")
        o+=show(t,13.4,540,1130,"20 Minuten. Ein Schritt.",50,W_,700,"middle")
        o+=show(t,15.0,540,1220,"Heute. Nicht im Januar.",50,Y,800,"middle")
        o+=show(t,16.8,540,1400,"Schick das jemandem, der das braucht.",36,G,600,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,"#6B7280",600,"middle")
    return o
render2("t17_dienstag",20,draw,BG)
