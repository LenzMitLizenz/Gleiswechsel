from eng2 import *
cards=[("Dein Jahr im Job","2026","#7B2FF7","#F107A3"),("Meetings","412","#0F9B8E","#3DD6B5"),("Davon nötig","37","#0F9B8E","#3DD6B5"),("Meistgesagtes Wort","«Passt.»","#F7971E","#FFD200"),("Überstunden","186 h","#E52D27","#B31217"),("Top-Gefühl","Sonntagabend","#1D2671","#C33764"),("Dein Typ","Der Durchhalter","#11998E","#38EF7D")]
D=1.55
def draw(t):
    i=int(t/D)
    if i<len(cards):
        k,v,c1,c2=cards[i]; lt=t-i*D
        g=f'<linearGradient id="g{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>'
        o=f'<defs>{g}</defs><rect width="1080" height="1920" fill="url(#g{i})"/>'
        o+=f'<circle cx="{900-lt*60:.0f}" cy="380" r="260" fill="#fff" opacity="0.08"/><circle cx="{150+lt*50:.0f}" cy="1550" r="320" fill="#000" opacity="0.10"/>'
        o+=txt(80,820,k,64,"#fff",700,"start",ease(lt/0.2),"Inter Display")
        sc=0.85+0.15*ease((lt-0.2)/0.2)
        fs=230 if len(v)<6 else (150 if len(v)<10 else 110)
        o+=f'<g transform="translate(80 1060) scale({sc:.3f})">'+txt(0,0,v,fs,"#fff",900,"start",ease((lt-0.2)/0.15),"Inter Display",-6)+'</g>'
        for j in range(len(cards)):
            o+=f'<rect x="{80+j*132}" y="120" width="116" height="8" rx="4" fill="#fff" opacity="{0.9 if j<=i else 0.3}"/>'
        return o
    lt=t-len(cards)*D
    o='<rect width="1080" height="1920" fill="#0B0F14"/>'
    o+=txt(540,820,"2027 wird",96,"#fff",900,"middle",ease(lt/0.3),"Inter Display")+txt(540,940,"ein anderes Jahr.",96,"#3DFF7A",900,"middle",ease((lt-0.3)/0.3),"Inter Display")
    o+=txt(540,1080,"Wenn du es willst.",56,"#C9D1DC",700,"middle",ease((lt-1.0)/0.3))
    o+=txt(540,1240,"Wie sieht dein Jahr im Job aus?",44,"#fff",600,"middle",ease((lt-1.8)/0.4))
    o+=handle(t,len(cards)*D+2.2)
    return o
render2("t10_wrapped",len(cards)*D+4.5,draw,"#0B0F14")
