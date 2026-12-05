from scene import *
BG="#0B0F14"; W_="#F9FAFB"; G="#9CA3AF"; R="#EF4444"; B="#60A5FA"
apps=[(1.2,"Social Media","9 Std. 40 Min.",.97,"#A78BFA"),(2.7,"Videos","6 Std. 12 Min.",.62,"#60A5FA"),(4.2,"Serien","5 Std. 30 Min.",.55,"#34D399"),(5.7,"Jobportale","0 Min.",0,R)]
def draw(t):
    o=txt(540,370,"Bildschirmzeit",84,W_,800,"middle",1,"Inter Display")+txt(540,440,"Diese Woche · 21 Std. 22 Min.",36,G,500,"middle")
    y=580
    for st,a,v,f,c in apps:
        if t>st:
            p=ease((t-st)/.6)
            o+=txt(110,y,a,42,W_,700,"start",min(1,p*2))+txt(970,y,v,38,c if f==0 else G,700,"end",min(1,p*2))
            o+=f'<rect x="110" y="{y+25}" width="860" height="22" rx="11" fill="#1F2937"/>'
            if f>0: o+=f'<rect x="110" y="{y+25}" width="{860*f*p:.0f}" height="22" rx="11" fill="{c}"/>'
        y+=150
    o+=show(t,7.3,540,1250,"«Ich hab keine Zeit für Bewerbungen.»",38,W_,600,"middle","Lora")
    if t>9.2:
        o+=cover(t,9.2,BG)
        o+=show(t,9.3,540,700,"Du hast Zeit.",92,W_,800,"middle","Inter Display")
        o+=show(t,10.9,540,820,"Sie ist nur woanders.",68,B,800,"middle","Inter Display")
        o+=show(t,12.7,540,1000,"20 Minuten davon reichen.",50,W_,700,"middle")
        o+=show(t,14.4,540,1200,"Schick das jemandem,",40,G,600,"middle")
        o+=show(t,14.6,540,1260,"der auch «keine Zeit» hat.",40,G,600,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,"#6B7280",600,"middle")
    return o
render2("t21_bildschirmzeit",18.5,draw,BG)
