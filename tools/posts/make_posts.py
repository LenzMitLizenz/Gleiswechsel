import subprocess, html, os
W,H=1080,1440
def e(s): return html.escape(s)
def T(x,y,s,fs,c="#111",w=800,a="start",fam="Inter Display",op=1,ls=0):
    return f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}" opacity="{op}" letter-spacing="{ls}">{e(s)}</text>'
def lines(x,y,arr,fs,c,w=700,gap=1.25,a="start",fam="Inter"):
    return "".join(T(x,y+i*fs*gap,l,fs,c,w,a,fam) for i,l in enumerate(arr))
def save(name,i,body,bg):
    os.makedirs(name,exist_ok=True)
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{bg}"/>{body}</svg>'
    open(f"{name}/s{i}.svg","w").write(svg)
    subprocess.run(["rsvg-convert","-w",str(W),"-h",str(H),f"{name}/s{i}.svg","-o",f"{name}/{name}_{i}.png"],check=True)
    os.remove(f"{name}/s{i}.svg")
def foot(c="#888",swipe=True):
    o=T(80,1300,"@gleis.wechsel",32,c,600,"start","Inter")
    if swipe: o+=T(1000,1300,"Wischen →",32,c,700,"end","Inter")
    return o
def cta(name,i,bg,fg,acc,q):
    b=lines(80,420,q,64,fg,800,1.2,"start","Inter Display")
    b+=T(80,820,"Speichern für später.",44,fg,600,"start","Inter")
    b+=lines(80,960,["Kommentiere FAHRKARTE,","dann bekommst du den Link","zur Warteliste per DM."],48,acc,800,1.3,"start","Inter")
    b+=foot(fg,False); save(name,i,b,bg)

# P1 Nicht so / Sondern so
n="p1_nichtso"; BG="#F4F1EA"; R="#D7263D"; G="#1B998B"; K="#14213D"
save(n,1,T(80,380,"50 BEWERBUNGEN",104,K,400,"start","Anton")+T(960,380,"✗",130,R,800,"end")+T(80,520,"VS",70,"#999",400,"start","Anton")+T(80,700,"5 GUTE",160,G,400,"start","Anton")+T(80,860,"✓",130,G,800)+lines(80,1020,["Was wirklich zu Einladungen führt."],44,K,600)+foot(),BG)
pairs=[("Gleicher Brief an alle.","3 Sätze, die nur zu dieser","Firma passen."),("«Hiermit bewerbe ich mich…»","Mit ihrem Problem starten,","nicht mit dir."),("Jede Stelle, die halbwegs passt.","Nur Stellen, die deine","Muss-Kriterien erfüllen.")]
for k,(a,b1,b2) in enumerate(pairs):
    b=T(80,260,"NICHT",110,R,400,"start","Anton")+f'<rect x="80" y="320" width="920" height="240" rx="28" fill="#fff" stroke="{R}" stroke-width="5"/>'+T(120,460,a,46,K,700,"start","Inter")
    b+=f'<line x1="80" y1="680" x2="1000" y2="680" stroke="#ccc" stroke-width="3"/>'
    b+=T(80,860,"SONDERN",110,G,400,"start","Anton")+f'<rect x="80" y="920" width="920" height="270" rx="28" fill="#fff" stroke="{G}" stroke-width="5"/>'+lines(120,1035,[b1,b2],46,K,700)
    b+=foot(); save(n,k+2,b,BG)
cta(n,5,BG,K,G,["Weniger Bewerbungen.","Bessere."])

# P2 Arbeitszeugnis-Übersetzer
n="p2_zeugnis"; BG="#FFFDF7"; K="#222"; A="#B8860B"
save(n,1,T(80,290,"ARBEITSZEUGNIS",96,K,400,"start","Anton")+T(80,470,"ÜBERSETZER",140,A,400,"start","Anton")+lines(80,640,["Was der Satz sagt.","Was er wirklich meint."],52,K,600)+T(80,880,"(mit einem Augenzwinkern)",38,"#888",500,"start","Inter")+foot(),BG)
rows=[("«Er war stets bemüht.»","Bemüht ja. Geschafft nein."),("«Sie war ein geselliges Mitglied des Teams.»","Viel geredet. Wenig erledigt."),("«Er hat alle Aufgaben in seinem Interesse erledigt.»","Vor allem in seinem Interesse."),]
for k,(a,b2) in enumerate(rows):
    b=T(80,240,"STEHT DRIN:",48,"#888",700,"start","Inter")
    b+=f'<rect x="80" y="290" width="920" height="400" rx="20" fill="#F3EEE2"/>'
    words=a.split(); L=[];cur=""
    for w in words:
        if len(cur+" "+w)>26: L.append(cur); cur=w
        else: cur=(cur+" "+w).strip()
    L.append(cur)
    b+=lines(120,400,L,54,K,600,1.3,"start","Lora")
    b+=T(80,840,"HEISST:",48,A,800,"start","Inter")+lines(80,960,[b2],60,K,800,1.2,"start","Inter Display")
    b+=foot(); save(n,k+2,b,BG)
cta(n,5,BG,K,A,["Welcher Zeugnis-Satz","hat dich schon mal","stutzig gemacht?"])

# P3 Kalender
n="p3_kalender"; BG="#0F1720"; F="#E6EDF3"; M="#3B82F6"; Rr="#EF4444"
def cal(slots,title,sub):
    b=T(80,230,title,64,F,800)+T(80,300,sub,38,"#8B98A5",500,"start","Inter")
    y=380
    for t,lab,c in slots:
        b+=T(80,y+60,t,34,"#8B98A5",600,"start","Inter")+f'<rect x="230" y="{y}" width="770" height="110" rx="16" fill="{c}"/>'+T(260,y+68,lab,40,"#fff",700,"start","Inter"); y+=135
    return b
save(n,1,T(80,420,"MEIN",150,F,400,"start","Anton")+T(80,590,"KALENDER",150,F,400,"start","Anton")+T(80,760,"DIESE WOCHE",150,M,400,"start","Anton")+T(80,920,"Spoiler: Er gehört nicht mir.",46,"#8B98A5",600,"start","Inter")+foot("#8B98A5"),BG)
save(n,2,cal([("08:00","Weekly",M),("09:00","Sync zum Weekly",M),("10:00","Kurze Frage (60 Min.)",Rr),("11:00","Fokuszeit",  "#334155"),("11:05","…Fokuszeit abgesagt",Rr),("12:00","Zmittag am Pult","#334155")],"Montag","Alles wichtig. Nichts erledigt.")+foot("#8B98A5"),BG)
save(n,3,cal([("13:00","Alignment",M),("14:00","Pre-Alignment fürs Alignment",M),("15:00","Abstimmung",M),("16:00","Meeting-Nachbesprechung",M),("17:00","Endlich arbeiten",Rr),("19:30","Immer noch arbeiten",Rr)],"Dienstag bis Freitag","Copy, paste, wiederholen.")+foot("#8B98A5"),BG)
save(n,4,cal([("19:00","Für dich",  "#16A34A"),("19:10","Eine Bewerbung, die passt","#16A34A"),("19:20","Feierabend","#16A34A")],"Ein Abend pro Woche","So viel braucht ein Wechsel.")+T(80,1050,"10 Minuten. Kein Wochenende geopfert.",42,"#86EFAC",700,"start","Inter")+foot("#8B98A5"),BG)
cta(n,5,BG,F,"#86EFAC",["Wie viele Stunden","gehören diese Woche","wirklich dir?"])

# P4 Stimmungswetter
n="p4_wetter"; BG="#DCEBFA"; K="#0B2545"
save(n,1,T(80,330,"STIMMUNGS",130,K,400,"start","Anton")+T(80,540,"WETTER",190,"#1D4ED8",400,"start","Anton")+T(80,660,"für deine Arbeitswoche",48,K,600,"start","Inter")+T(800,1050,"☁",300,"#1D4ED8",400,"middle","DejaVu Sans")+foot("#355070"),BG)
days=[("Montag","☁","Dichter Nebel","Sichtweite: bis zur Kaffeemaschine"),("Dienstag","⚡","Gewitter","Meeting-Front zieht durch"),("Mittwoch","☂","Dauerregen","«Kurze Frage» alle 20 Minuten"),("Donnerstag","❄","Hagel","Deadline von morgen ist heute"),("Freitag","☀","Aufhellung","ab 16:59 kurz Sonne")]
for k in range(3):
    b=T(80,230,"PROGNOSE",60,"#355070",400,"start","Anton"); y=330
    for d in days[k*2:k*2+2] if k<2 else days[4:5]:
        b+=f'<rect x="80" y="{y}" width="920" height="400" rx="30" fill="#fff"/>'+T(140,y+110,d[0],56,K,800)+T(880,y+170,d[1],150,"#1D4ED8",400,"middle","DejaVu Sans")+T(140,y+210,d[2],60,"#1D4ED8",800)+T(140,y+290,d[3],38,"#355070",600,"start","Inter"); y+=450
    b+=foot("#355070"); save(n,k+2,b,BG)
cta(n,5,BG,K,"#1D4ED8",["Und dein Ausblick","für 2027?","Aufklarend, wenn du willst."])

# P5 Packliste 2027
n="p5_packliste"; BG="#F7F3EE"; K="#1F1A17"; G="#2F7D4F"; R="#B23A2B"
save(n,1,T(80,360,"PACKLISTE",150,K,400,"start","Anton")+T(80,560,"FÜR 2027",150,G,400,"start","Anton")+lines(80,720,["Was du mitnimmst.","Was du am Gleis stehen lässt."],48,K,600)+foot(),BG)
def check(items,title,col,mark):
    b=T(80,240,title,80,col,400,"start","Anton"); y=380
    for it in items:
        b+=f'<rect x="80" y="{y-60}" width="80" height="80" rx="14" fill="none" stroke="{col}" stroke-width="6"/>'+T(120,y+5,mark,64,col,900,"middle")+T(200,y,it,48,K,700,"start","Inter"); y+=150
    return b
save(n,2,check(["Mut für einen Abend pro Woche","3 Firmen, die wirklich passen","Deine Muss-Kriterien","Ein Lebenslauf, der dich zeigt"],"EINPACKEN",G,"✓")+foot(),BG)
save(n,3,check(["50 Bewerbungen ins Blaue","«Morgen fange ich an»","Das schlechte Gewissen","«Ist ja nicht so schlimm»"],"DALASSEN",R,"✗")+foot(),BG)
save(n,4,T(80,400,"GEWICHT DEINES",90,K,400,"start","Anton")+T(80,520,"KOFFERS:",90,K,400,"start","Anton")+T(80,760,"LEICHT.",200,G,400,"start","Anton")+lines(80,900,["Ein Wechsel braucht kein Gepäck.","Nur einen Anfang."],48,K,600)+foot(),BG)
cta(n,5,BG,K,G,["Was lässt du 2027","am Gleis stehen?"])
