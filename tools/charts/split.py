import subprocess, html
W,H=1080,1350; HH=H//2
WALL="#E9DCC8"; FLOOR="#B79A7A"; NIGHT="#1F2A44"; CITY="#2E3B5C"; LIGHT="#F5C76B"
SKIN="#C98E6A"; SHIRT="#3B3B3B"; PANTS="#5A4636"; HAIR="#2A2220"
def T(x,y,s,fs,c="#fff",w=800,a="middle"): return f'<text x="{x}" y="{y}" font-family="Lora" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}" stroke="#000" stroke-opacity=".35" stroke-width="2" paint-order="stroke">{html.escape(s)}</text>'
def room(y0,sun=False):
    o=f'<rect x="0" y="{y0}" width="{W}" height="{HH}" fill="{WALL}"/><rect x="0" y="{y0+HH-150}" width="{W}" height="150" fill="{FLOOR}"/>'
    sky="#F2A65A" if sun else NIGHT
    o+=f'<rect x="120" y="{y0+50}" width="840" height="330" fill="{sky}"/>'
    for i,(x,w,h) in enumerate([(130,90,150),(230,70,210),(310,110,120),(430,60,240),(500,120,170),(630,80,200),(720,100,140),(830,120,230)]):
        o+=f'<rect x="{x}" y="{y0+380-h}" width="{w}" height="{h}" fill="{CITY if not sun else "#8C5A4A"}"/>'
        for k in range(4):
            if (i+k)%3: o+=f'<rect x="{x+12+(k%2)*30}" y="{y0+380-h+20+k*30}" width="10" height="12" fill="{LIGHT}" opacity=".8"/>'
    for x in (120,400,680,960): o+=f'<rect x="{x-6}" y="{y0+50}" width="12" height="330" fill="#6B5A48"/>'
    o+=f'<rect x="114" y="{y0+374}" width="852" height="12" fill="#6B5A48"/>'
    return o
def person_sofa(y0,prop):
    o=f'<rect x="150" y="{y0+420}" width="420" height="140" rx="30" fill="#8C7B6A"/><rect x="150" y="{y0+360}" width="90" height="200" rx="30" fill="#7A6A5A"/>'
    # Körper liegend/sitzend
    o+=f'<rect x="240" y="{y0+350}" width="120" height="110" rx="30" fill="{SHIRT}"/><rect x="330" y="{y0+420}" width="200" height="45" rx="20" fill="{PANTS}"/><rect x="510" y="{y0+420}" width="40" height="110" rx="12" fill="{PANTS}"/><rect x="505" y="{y0+525}" width="60" height="22" rx="8" fill="#3A2A20"/>'
    o+=f'<circle cx="300" cy="{y0+320}" r="45" fill="{SKIN}"/><path d="M255 {y0+312} Q300 {y0+260} 345 {y0+312} L345 {y0+300} Q300 {y0+268} 255 {y0+300} Z" fill="{HAIR}"/>'
    o+=f'<rect x="275" y="{y0+316}" width="22" height="14" rx="4" fill="none" stroke="#111" stroke-width="4"/><rect x="305" y="{y0+316}" width="22" height="14" rx="4" fill="none" stroke="#111" stroke-width="4"/>'
    if prop=="tv":
        o+=f'<rect x="720" y="{y0+190}" width="260" height="150" rx="8" fill="#111"/><rect x="732" y="{y0+202}" width="236" height="126" fill="#3D6FB5" opacity=".9"/><polygon points="835,{y0+240} 835,{y0+290} 875,{y0+265}" fill="#fff"/><rect x="760" y="{y0+430}" width="190" height="70" fill="#7A5A40"/>'
    if prop=="phone": o+=f'<rect x="350" y="{y0+330}" width="30" height="52" rx="6" fill="#111"/><rect x="354" y="{y0+334}" width="22" height="40" fill="#9FD3FF"/><circle cx="365" cy="{y0+355}" r="70" fill="#9FD3FF" opacity=".12"/>'
    if prop=="bed":
        o=f'<rect x="150" y="{y0+400}" width="700" height="160" rx="20" fill="#F4EEE4"/><rect x="130" y="{y0+330}" width="40" height="230" rx="10" fill="#7A5A40"/><rect x="170" y="{y0+380}" width="160" height="70" rx="30" fill="#FFFFFF"/><circle cx="240" cy="{y0+380}" r="42" fill="{SKIN}"/><path d="M200 {y0+372} Q240 {y0+326} 280 {y0+372} Z" fill="{HAIR}"/><rect x="300" y="{y0+400}" width="550" height="120" rx="30" fill="#7D8FA8"/>'+T(240,y0+340,"z z",34,"#555",700)
    if prop=="talk": o+=f'<ellipse cx="450" cy="{y0+260}" rx="120" ry="55" fill="#fff"/>'+T(450,y0+272,"#*&%!",40,"#C0392B",800)+f'<rect x="350" y="{y0+330}" width="30" height="52" rx="6" fill="#111"/>'
    return o
def person_desk(y0,screen):
    o=f'<rect x="300" y="{y0+400}" width="560" height="22" fill="#8A5A3A"/><rect x="320" y="{y0+422}" width="16" height="140" fill="#333"/><rect x="824" y="{y0+422}" width="16" height="140" fill="#333"/>'
    o+=f'<rect x="560" y="{y0+230}" width="250" height="160" rx="10" fill="#222"/><rect x="572" y="{y0+242}" width="226" height="136" fill="#F7F7F7"/><rect x="670" y="{y0+390}" width="30" height="12" fill="#222"/>'
    o+=screen(572,y0+242)
    o+=f'<rect x="230" y="{y0+330}" width="30" height="180" rx="10" fill="#222"/><rect x="230" y="{y0+460}" width="130" height="30" rx="10" fill="#222"/><rect x="290" y="{y0+490}" width="12" height="60" fill="#222"/>'
    o+=f'<rect x="260" y="{y0+330}" width="110" height="130" rx="30" fill="{SHIRT}"/><rect x="340" y="{y0+380}" width="200" height="26" rx="12" fill="{SHIRT}"/><circle cx="545" cy="{y0+393}" r="14" fill="{SKIN}"/>'
    o+=f'<rect x="330" y="{y0+450}" width="130" height="40" rx="16" fill="{PANTS}"/><rect x="430" y="{y0+450}" width="36" height="110" rx="12" fill="{PANTS}"/>'
    o+=f'<circle cx="320" cy="{y0+295}" r="45" fill="{SKIN}"/><path d="M275 {y0+287} Q320 {y0+235} 365 {y0+287} L365 {y0+275} Q320 {y0+243} 275 {y0+275} Z" fill="{HAIR}"/>'
    o+=f'<rect x="333" y="{y0+290}" width="22" height="14" rx="4" fill="none" stroke="#111" stroke-width="4"/><rect x="361" y="{y0+290}" width="16" height="14" rx="4" fill="none" stroke="#111" stroke-width="4"/>'
    o+=f'<rect x="780" y="{y0+368}" width="26" height="32" rx="5" fill="#333"/>'
    return o
def cv(x,y): return f'<rect x="{x+20}" y="{y+14}" width="80" height="10" fill="#2E7D4F"/>'+"".join(f'<rect x="{x+20}" y="{y+36+i*18}" width="{180-i*20}" height="8" fill="#BBB"/>' for i in range(5))
def firms(x,y): return "".join(f'<rect x="{x+16}" y="{y+16+i*40}" width="30" height="30" rx="6" fill="{c}"/><rect x="{x+56}" y="{y+24+i*40}" width="140" height="10" fill="#BBB"/>' for i,c in enumerate(["#4EFA8B","#F2C94C","#8E7CF2"]))
def call(x,y): return f'<rect x="{x+10}" y="{y+10}" width="100" height="116" fill="#3A4A5A"/><rect x="{x+116}" y="{y+10}" width="100" height="116" fill="#4A5A3A"/><circle cx="{x+60}" cy="{y+55}" r="22" fill="#E0B090"/><circle cx="{x+166}" cy="{y+55}" r="22" fill="#C98E6A"/>'
def mail(x,y): return f'<rect x="{x+16}" y="{y+16}" width="194" height="20" fill="#2563EB"/><rect x="{x+16}" y="{y+50}" width="150" height="8" fill="#BBB"/><rect x="{x+16}" y="{y+66}" width="170" height="8" fill="#BBB"/><rect x="{x+140}" y="{y+96}" width="70" height="26" rx="6" fill="#2E7D4F"/>'
def chart(x,y): return "".join(f'<rect x="{x+30+i*40}" y="{y+120-h}" width="26" height="{h}" fill="#2E7D4F"/>' for i,h in enumerate([30,45,60,80,100]))
def label(y,s): return f'<rect x="0" y="{y-90}" width="{W}" height="120" fill="url(#g)"/>'+T(540,y,s,58)
DEFS='<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>'
PAIRS=[("tv","Serie schauen: 45 Min.",cv,"Lebenslauf updaten: 45 Min.",False),
       ("phone","Doomscrolling: 20 Min.",firms,"3 Firmen anschauen: 20 Min.",False),
       ("talk","Über den Chef jammern: 30 Min.",call,"Kaffee-Call mit Ex-Kollegin: 30 Min.",False),
       ("bed","Sonntag verschlafen: 1 Std.",mail,"Eine Bewerbung abschicken: 1 Std.",True),
       ("phone","Jobinserate liken",chart,"Auf eine Stelle antworten",False)]
def save(name,body):
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}">{DEFS}{body}</svg>'
    open(name+".svg","w").write(svg); subprocess.run(["rsvg-convert","-w",str(W),"-h",str(H),name+".svg","-o",name+".png"],check=True)
# Cover
b=room(0)+person_sofa(0,"phone")+room(HH,True)+person_desk(HH,cv)
b+=f'<rect x="0" y="0" width="{W}" height="{H}" fill="#000" opacity=".35"/>'+T(540,560,"Gleicher Abend.",86)+T(540,680,"Anderes Gleis.",86,"#F5C76B")+T(540,800,"Wisch mal durch →",40,"#fff",600)+T(540,1300,"@gleis.wechsel",30,"#fff",600)
save("s0",b)
for i,(p,a,scr,bl,sun) in enumerate(PAIRS,1):
    b=room(0)+person_sofa(0,p)+label(HH-30,a)+room(HH,sun)+person_desk(HH,scr)+label(H-30,bl)+f'<rect x="0" y="{HH-3}" width="{W}" height="6" fill="#111"/>'
    save(f"s{i}",b)
b=room(0)+room(HH,True)+person_desk(HH,cv)+f'<rect x="0" y="0" width="{W}" height="{H}" fill="#000" opacity=".55"/>'
b+=T(540,330,"Alles kostet gleich viel Zeit.",54)+T(540,430,"Nur eine Hälfte bringt dich",54)+T(540,510,"an ein anderes Gleis.",54,"#F5C76B")+T(540,700,"Kommentiere FAHRKARTE",50)+T(540,770,"und hol dir den 20-Minuten-Plan.",44,"#fff",600)+T(540,1300,"@gleis.wechsel",30,"#fff",600)
save("s6",b)
