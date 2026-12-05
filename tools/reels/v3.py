from eng import *
def draw(t):
    o='<rect x="60" y="360" width="960" height="1100" rx="28" fill="#161B22" stroke="#2A3442" stroke-width="3"/>'
    # tabs
    tabs=[("Posteingang (214)",False),("Teams",False),("Projektleiter/in 100 %",True),("Wetter Zürich",False)]
    x=80
    for s,act in tabs:
        wdt=230
        o+=f'<rect x="{x}" y="380" width="{wdt}" height="70" rx="14" fill="{"#2A3442" if act else "#1D232C"}"/>'+txt(x+18,425,s[:15]+("…" if len(s)>15 else ""),26,"#fff" if act else "#7D8796",600)
        x+=wdt+6
    o+=txt(100,560,"Projektleiter/in 100 %",56,"#fff",800)
    o+=txt(100,620,"Ausgeschrieben vor 94 Tagen",34,"#7D8796",500)
    o+='<rect x="100" y="680" width="880" height="16" rx="8" fill="#232A34"/><rect x="100" y="720" width="700" height="16" rx="8" fill="#232A34"/><rect x="100" y="760" width="780" height="16" rx="8" fill="#232A34"/>'
    # file
    o+='<rect x="100" y="860" width="880" height="150" rx="20" fill="#1D232C"/><rect x="130" y="890" width="70" height="90" rx="8" fill="#2F6FED"/>'
    o+=txt(230,930,"Motivationsschreiben_final_final2.docx",34,"#fff",700)+txt(230,980,"Zuletzt geändert: vor 3 Monaten",28,"#7D8796",500)
    o+=txt(540,300,"23:47",64,"#9AA6B8",700,"middle")
    # cursor moves toward tab close
    if t>2.0:
        p=ease((t-2.0)/1.2); cx=200+p*(80+2*236+215-200); cy=1300-p*(1300-415)
        if t>3.6 and t<5.4: o+=f'<rect x="{80+2*236+60}" y="465" width="340" height="120" rx="16" fill="#232A34" stroke="#3A4452"/>'+txt(80+2*236+80,515,"Tab schliessen?",30,"#fff",700)+txt(80+2*236+80,560,"Abbrechen     Schliessen",28,"#7D8796",600)
        o+=f'<path d="M{cx} {cy} l0 52 l14 -14 l12 26 l10 -5 l-12 -25 l20 0 z" fill="#fff" stroke="#000" stroke-width="2"/>'
    if t>5.4: o+=txt(540,1250,"Morgen.",80,"#F2C94C",800,"middle",ease((t-5.4)/0.3),"Inter Display")
    if t>6.8:
        a=ease((t-6.8)/0.4)
        o+=f'<rect width="1080" height="1920" fill="#0B0F14" opacity="{0.9*a:.2f}"/>'
        o+=txt(540,820,"Kennst du",84,"#fff",800,"middle",a,"Inter Display")+txt(540,930,"diesen Tab?",84,"#fff",800,"middle",a,"Inter Display")
    if t>8.6:
        a=ease((t-8.6)/0.4)
        o+=txt(540,1080,"Seit wann ist deiner offen?",50,"#9AA6B8",600,"middle",a)
        o+=txt(540,1160,"Schreib es in die Kommentare.",40,"#6B7A8F",500,"middle",ease((t-9.4)/0.4))
        o+=handle(t,9.8)
    return o
render("reel_der_tab",12.5,draw)
