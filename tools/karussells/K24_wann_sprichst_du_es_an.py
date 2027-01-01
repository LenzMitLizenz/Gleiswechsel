"""Karussell «Wann sprichst du es an?», 5 Folien 1080 x 1350. Aufruf: GW_BRANDING=<Branding-Paket vom 30.12.2026> python3 K24_wann_sprichst_du_es_an.py <ausgabeordner>"""
import os, sys, calendar, pathlib, subprocess
B=os.environ["GW_BRANDING"].rstrip("/")+"/"
M="JAN FEB MÄR APR MAI JUN JUL AUG SEP OKT NOV DEZ".split()
N,W,G,E,NB="#0b1437","#ffffff","#35e06a","#2a4bff","#cdd7ff"
def t(x,y,s,size,f="Inter",w=600,c=W,a="start",o=1,ls=None):
    ls = ls if ls is not None else ("-.035em" if f=="Parkinsans" else "0")
    return f'<text x="{x}" y="{y}" font-family="{f}" font-weight="{w}" font-size="{size}" fill="{c}" text-anchor="{a}" opacity="{o}" letter-spacing="{ls}">{s}</text>'
def h(x,y,ls,size,a="start"): return "".join(t(x,y+i*size*1.06,l,size,"Parkinsans",800,a=a) for i,l in enumerate(ls))
def s1():
    y0,d,x=245,80,110; o=""
    for i,m in enumerate(M):
        y=y0+i*d; op=1-.52*i/11
        if i<11: o+=f'<line x1="{x}" y1="{y+(26 if i==0 else 13)}" x2="{x}" y2="{y+d-13}" stroke="{NB}" stroke-width="4" opacity="{op*.6}"/>'
        o+= f'<circle cx="{x}" cy="{y}" r="20" fill="{G}"/>' if i==0 else f'<circle cx="{x}" cy="{y}" r="11" fill="none" stroke="{NB}" stroke-width="4" opacity="{op}"/>'
        o+=t(x+52,y+16,m,46,w=600,c=W if i==0 else NB,o=op,ls=".04em")
    return o+h(400,285,["Wann","sprichst","du es an?"],124)
def s2():
    y,x0,p=730,110,78; o=f'<line x1="{x0}" y1="{y}" x2="{x0+11*p}" y2="{y}" stroke="{NB}" stroke-width="4" opacity=".5"/>'
    for i,m in enumerate(M):
        x=x0+i*p; hit=i in(2,8,11)
        o+=f'<circle cx="{x}" cy="{y}" r="{14 if hit else 9}" fill="{W if hit else N}" stroke="{W if hit else NB}" stroke-width="4"/>'
        o+=t(x,y+58,m,27,c=W if hit else NB,a="middle",o=1 if hit else .7)
    for i,q,yy,a in((2,"«Nach Ostern.»",560,"start"),(8,"«Nach dem Sommer.»",430,"end"),(11,"«Nicht vor Weihnachten.»",300,"end")):
        x=x0+i*p; dx=22 if a=="start" else -22
        o+=f'<line x1="{x}" y1="{yy-32}" x2="{x}" y2="{y-14}" stroke="{W}" stroke-width="3"/>'+t(x+dx,yy,q,46,w=400,a=a)
    return o+h(90,1010,["Und schon ist","wieder Januar."],104)
def s3():
    o=h(90,215,["365 Tage.","Das Gespräch","braucht einen."],104)
    for m in range(12):
        y=590+m*52; o+=t(90,y+9,M[m],26,c=NB)
        for d in range(calendar.monthrange(2027,m+1)[1]):
            x=186+d*26.6
            o+= f'<circle cx="{x}" cy="{y}" r="14" fill="{G}"/>' if (m,d)==(0,13) else f'<circle cx="{x}" cy="{y}" r="7.5" fill="none" stroke="{NB}" stroke-width="2.5" opacity=".75"/>'
    x=186+13*26.6
    return o+f'<line x1="{x}" y1="572" x2="{x}" y2="546" stroke="{G}" stroke-width="3"/>'+t(x,532,"dein Termin",34,c=G,a="middle")
def s4():
    o=""
    for i,(s,on) in enumerate((("Ein Thema",1),("Ein Satz",1),("Ein Datum",1),("Der perfekte Moment",0))):
        y=390+i*190
        o+=t(90,y+21,s,62,"Parkinsans",800,c=W if on else NB,o=1 if on else .6)
        o+=f'<rect x="846" y="{y-42}" width="144" height="84" rx="42" fill="{E if on else N}" stroke="{E if on else NB}" stroke-width="4" opacity="{1 if on else .6}"/><circle cx="{948 if on else 888}" cy="{y}" r="30" fill="{W if on else NB}" opacity="{1 if on else .6}"/>'
    return o
def s5():
    o=t(90,330,"Schreib heute diesen Satz:",46,w=400,c=NB)
    o+=h(90,460,["«Hast du nächste","Woche 20 Minuten?","Ich möchte über","meine Arbeit reden.»"],82)
    o+=f'<rect x="90" y="930" width="452" height="118" rx="59" fill="{G}"/>'+t(316,1005,"Link in der Bio",46,"Parkinsans",700,c=N,a="middle",ls="-.015em")
    return o+t(90,1240,"@gleis.wechsel",40,w=400,c=NB)
css="".join(f"@font-face{{font-family:{f};font-weight:{w};src:url(file://{B}schriften/{n}.ttf)}}" for f,w,n in(("Parkinsans",800,"Parkinsans-ExtraBold"),("Parkinsans",700,"Parkinsans-Bold"),("Inter",400,"Inter-Regular"),("Inter",600,"Inter-SemiBold")))
out=pathlib.Path(sys.argv[1]); out.mkdir(exist_ok=True,parents=True)
tmp=pathlib.Path("/tmp/kar/f.html"); tmp.parent.mkdir(exist_ok=True)
def shot(body,name,w,hh):
    tmp.write_text(f'<!doctype html><meta charset="utf-8"><style>{css}*{{margin:0}}body{{background:{N};overflow:hidden}}svg{{display:block}}</style>{body}')
    subprocess.run(["/opt/pw-browsers/chromium","--headless","--no-sandbox","--hide-scrollbars","--allow-file-access-from-files","--virtual-time-budget=3000",f"--window-size={w},{hh}",f"--screenshot={out/name}",f"file://{tmp}"],check=True,capture_output=True)
sl=[f() for f in(s1,s2,s3,s4,s5)]
for i,s in enumerate(sl,1): shot(f'<svg width="1080" height="1350">{s}</svg>',f"gleiswechsel_karussell_wann_sprichst_du_es_an_{i}.png",1080,1350)
shot('<div style="display:flex;gap:20px;background:#fff;padding:20px">'+"".join(f'<svg style="background:{N};flex:none" width="540" height="675" viewBox="0 0 1080 1350">{s}</svg>' for s in sl)+"</div>","uebersicht.png",2820,715)
