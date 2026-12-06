from eng2 import *
import json, math
T=json.load(open("timing.json")); L=T["lines"]; DUR=T["total"]
BG="#122018"; GRID="#1C3126"; CARD="#F4F1EA"; MINT="#4EFA8B"; INK="#0E1A13"; MUTED="#6B7F72"; RED="#F2545B"
def ease(x): x=max(0,min(1,x)); return 1-(1-x)**3
def pop(t,st,d=.25): 
    if t<st: return 0
    p=min(1,(t-st)/d); return 1+0.08*math.sin(p*math.pi)*(1-p) if p<1 else 1
def card(x,y,w,h,inner,t,st,fill=CARD):
    if t<st: return ""
    p=ease((t-st)/.3); s=.85+.15*p
    return f'<g opacity="{p:.2f}" transform="translate({x+w/2},{y+h/2}) scale({s:.3f}) translate({-w/2},{-h/2})"><rect width="{w}" height="{h}" rx="34" fill="{fill}"/>{inner}</g>'
def badge(x,y,s,fill=MINT,col=INK,fs=28):
    w=len(s)*fs*.62+40
    return f'<rect x="{x}" y="{y-fs-8}" width="{w}" height="{fs+24}" rx="{(fs+24)/2}" fill="{fill}"/>'+txt(x+20,y+4,s,fs,col,700,"start",1,"Liberation Mono")
def mascot(x,y,t):
    b=6*math.sin(t*4); o=f'<g transform="translate({x},{y+b:.1f})">'
    px=[(0,0,8,5,MINT),(1,1,2,1,INK),(5,1,2,1,INK),(2,3,4,1,INK),(0,5,8,1,"#2E7D4F")]
    for a,b2,w,h,c in px: o+=f'<rect x="{a*12}" y="{b2*12}" width="{w*12}" height="{h*12}" fill="{c}"/>'
    return o+'</g>'
def cv(t,hl=None,lift=0):
    hl=hl or {}
    rows=[("Max Muster","name"),("Aktuelle Stelle","a"),("Letzte Firma","b"),("Ausbildung","c"),("Projekte, Weiterbildung, ...","x"),("Hobbys","x")]
    o=txt(60,90,"Lebenslauf",44,INK,800,"start",1,"Inter Display")
    y=170
    for i,(s,k) in enumerate(rows):
        if k in hl:
            st=hl[k]
            if t>st: o+=f'<rect x="40" y="{y-44}" width="{560*ease((t-st)/.3):.0f}" height="62" rx="12" fill="{MINT}"/>'
        o+=txt(60,y,s,34,INK if k!="x" else MUTED,600 if k!="x" else 500)
        o+=f'<rect x="60" y="{y+22}" width="{420-60*(i%3)}" height="10" rx="5" fill="#D9D4C8"/>'
        y+=105
    return o
def captions(t):
    cur=None
    for l in L:
        if l["start"]-.05<=t<=l["end"]+.2: cur=l
    if not cur: return ""
    ws=cur["words"]; idx=max(i for i,(w,s) in enumerate(ws) if s<=t+.02) if t>=ws[0][1] else 0
    a=(idx//3)*3; chunk=ws[a:a+3]
    widths=[len(w)*25+26 for w,_ in chunk]; tot=sum(widths)+10*(len(chunk)-1); x=540-tot/2; o=""
    for (w,s),wd in zip(chunk,widths):
        on=(ws.index([w,s])==idx)
        if on: o+=f'<rect x="{x-4}" y="1268" width="{wd+8}" height="74" rx="16" fill="{MINT}"/>'
        o+=txt(x+wd/2,1320,w,44,INK if on else "#FFFFFF",800,"middle",1,"Inter Display")
        x+=wd+10
    return o
def draw(t):
    o=""
    for i in range(0,1080,60): o+=f'<line x1="{i}" y1="0" x2="{i}" y2="1920" stroke="{GRID}" stroke-width="2"/>'
    for j in range(0,1920,60): o+=f'<line x1="0" y1="{j}" x2="1080" y2="{j}" stroke="{GRID}" stroke-width="2"/>'
    o+=badge(70,300,"BEWERBUNG")+badge(330,300,"LEBENSLAUF-CHECK",CARD)
    s=[l["start"] for l in L]
    if t<s[2]-.1:   # 7 Sekunden
        o+=card(240,380,600,700,cv(t),t,0)
        rem=max(0,7-7*(t-.35)/(s[2]-.6)); o+=txt(540,1205,f"{rem:0.1f} s",120 if t<s[1] else 150,MINT if t<s[1] else RED,900,"middle",1,"Anton")
        ey=[230,335,440,230,545][int(t*2.5)%5]; o+=f'<circle cx="{420+((int(t*3)%3)*90)}" cy="{380+ey}" r="26" fill="none" stroke="{RED}" stroke-width="7"/>'
    elif t<s[3]-.1: # Quelle
        inner=txt(60,110,"Eye-Tracking-Studie",54,INK,800,"start",1,"Inter Display")+txt(60,180,"Ladders, 2018",40,MUTED,600)+txt(60,300,"Ø 7.4 Sekunden",72,INK,900,"start",1,"Anton")+txt(60,370,"pro Lebenslauf",38,MUTED,600)
        o+=card(140,520,800,440,inner,t,s[2])+badge(160,1040,"QUELLE BELEGT",MINT)
    elif t<s[4]-.1: # drei Dinge
        w=L[3]["words"]; hl={"a":w[6][1],"b":w[8][1],"c":w[10][1]}
        o+=card(240,380,600,700,cv(t,hl),t,s[3])
    elif t<s[5]-.1: # nach oben
        p=ease((t-s[4]-.8)/.8)
        inner=txt(60,90,"Lebenslauf",44,INK,800,"start",1,"Inter Display")
        ys=[170+105*p*1, 170+105*0]  # placeholder
        y0=170+(470-170)*(1-p)
        inner+=f'<rect x="40" y="{y0-44}" width="560" height="62" rx="12" fill="{MINT}"/>'+txt(60,y0,"Stärkste Leistung",34,INK,800)
        for i,r in enumerate(["Aktuelle Stelle","Letzte Firma","Ausbildung"]):
            yy=170+105*i+105*p; inner+=txt(60,yy,r,34,MUTED,600)
        o+=card(240,380,600,700,inner,t,s[4])+txt(540,1200,"↑ nach oben",64,MINT,900,"middle",ease((t-s[4]-1.2)/.3),"Inter Display")
    elif t<s[9]-.1: # 3 Schritte
        steps=[(s[6],"1","Eine Zeile: was du richtig gut kannst"),(s[7],"2","Eine Zahl pro Stelle"),(s[8],"3","Kürzen, was niemand liest")]
        n=sum(1 for st,_,_ in steps if t>st)
        inner=txt(60,100,"Heute Abend",52,INK,800,"start",1,"Inter Display")+txt(560,100,f"{n}/3",44,MUTED,700,"end",1,"Liberation Mono")
        y=210
        for st,k,lab in steps:
            if t>st:
                sc=pop(t,st); inner+=f'<g transform="translate(60,{y-40}) scale({sc:.3f})"><rect width="64" height="64" rx="16" fill="{MINT}"/>'+txt(32,46,k,40,INK,900,"middle",1,"Anton")+'</g>'+txt(150,y+6,lab,34,INK,700,"start",ease((t-st)/.3))
            y+=120
        o+=card(110,420,860,600,inner,t,s[5])
    else: # CTA
        inner=txt(430,120,"Speichern",70,INK,900,"middle",1,"Anton")+txt(430,200,"& weiterschicken",48,INK,800,"middle",1,"Inter Display")+txt(430,300,"Checkliste? Kommentiere",34,MUTED,600,"middle")+txt(430,350,"FAHRKARTE",44,"#2E7D4F",900,"middle",1,"Liberation Mono")
        o+=card(110,520,860,420,inner,t,s[9])
    o+=captions(t)
    pw=940*min(1,t/DUR); o+=f'<rect x="70" y="1420" width="940" height="12" rx="6" fill="{GRID}"/><rect x="70" y="1420" width="{pw:.0f}" height="12" rx="6" fill="{MINT}"/>'
    o+=mascot(80,1470,t)+txt(220,1505,"@gleis.wechsel",34,"#9FB5A7",700,"start")
    return o
render2("q1_lebenslauf",DUR,draw,BG)
