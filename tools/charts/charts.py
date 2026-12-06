import numpy as np, subprocess, html
rng=np.random.default_rng(3)
W,H=1080,1440
def T(x,y,s,fs,w=500,c="#111",a="middle",fam="Inter"):
    return f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}">{html.escape(s)}</text>'
def title(y,pre,bold):
    return f'<text x="540" y="{y}" font-family="Inter" font-size="62" fill="#111" text-anchor="middle">{html.escape(pre)} <tspan font-weight="800">{html.escape(bold)}</tspan>…</text>'
def axes(x0,y0,w,h):
    return f'<path d="M{x0} {y0-h} L{x0+rng.uniform(-2,2):.1f} {y0} L{x0+w} {y0+rng.uniform(-3,3):.1f}" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
def line(x0,y0,w,h,f,n=40,j=6,c="#111",sw=6):
    xs=np.linspace(0,1,n); ys=np.array([f(x) for x in xs])
    ys+=rng.normal(0,j,n)/h*np.array([(-1)**i for i in range(n)])*1.0
    pts=" ".join(f"{x0+20+x*(w-40):.1f},{y0-20-y*(h-40):.1f}" for x,y in zip(xs,ys))
    return f'<polyline points="{pts}" stroke="{c}" stroke-width="{sw}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'
def P(x0,y0,w,h,x,y): return x0+20+x*(w-40), y0-20-y*(h-40)
def foot(): return T(540,1390,"@gleis.wechsel",30,700,"#111")
def save(name,body):
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="#fff"/>{body}</svg>'
    open(name+".svg","w").write(svg); subprocess.run(["rsvg-convert","-w",str(W),"-h",str(H),name+".svg","-o",name+".png"],check=True)
RED="#E11D2E"
# 1 Bewerben
b=T(540,90,"BEWERBEN",34,800,RED)+title(170,"Wie es sich","ANFÜHLT")+axes(110,620,860,400)
b+=line(110,620,860,400,lambda x:.55-.5*x+.06*np.sin(x*25))
for i,(x,l) in enumerate([(.25,"Absage"),(.55,"Absage"),(.85,"keine Antwort")]):
    px,py=P(110,620,860,400,x,.55-.5*x); b+=T(px,py-60,l,30,600,RED)
b+=title(800,"Wie es wirklich","IST")+axes(110,1260,860,400)
f=lambda x:.08+.8*x-.12*(np.sin(x*30)>0.6)*0
b+=line(110,1260,860,400,lambda x:.1+.75*x+.05*np.sin(x*22))
px,py=P(110,1260,860,400,.97,.1+.75*.97); b+=f'<circle cx="{px}" cy="{py}" r="18" fill="{RED}"/>'+T(px-30,py-40,"Zusage",36,800,RED,"end")
for x in(.22,.5,.75):
    px,py=P(110,1260,860,400,x,.1+.75*x); b+=f'<rect x="{px-40}" y="{py-40}" width="80" height="80" fill="none" stroke="{RED}" stroke-width="4" stroke-dasharray="10 7"/>'
b+=T(540,1340,"Jede Absage ist ein kleiner Knick, kein Absturz.",30,500,"#444")+foot()
save("g1_bewerben",b)
# 2 Bleiben
b=T(540,90,"IM GLEICHEN JOB BLEIBEN",34,800,RED)+title(170,"Wie es sich","ANFÜHLT")+axes(110,620,860,400)
b+=line(110,620,860,400,lambda x:.55,j=4)+T(540,330,"sicher. stabil. passt schon.",36,600,"#444")
b+=title(800,"Wie es wirklich","IST")+axes(110,1260,860,400)
b+=line(110,1260,860,400,lambda x:.8-.65*x**1.3)
px,py=P(110,1260,860,400,.12,.78); b+=T(px+10,py-40,"Neugier",30,600,"#444","start")
px,py=P(110,1260,860,400,.9,.8-.65*.9**1.3); b+=f'<ellipse cx="{px}" cy="{py}" rx="110" ry="80" fill="none" stroke="{RED}" stroke-width="7"/>'+T(px,py-100,"Jahr 7",34,800,RED)
b+=T(540,1340,"Stillstand fühlt sich nicht wie Abstieg an. Darum merkt man ihn so spät.",26,500,"#444")+foot()
save("g2_bleiben",b)
# 3 Neuanfang
b=T(540,90,"NEUANFANG",34,800,RED)+title(170,"Wie du ihn dir","VORSTELLST")+axes(110,620,860,400)
b+=line(110,620,860,400,lambda x:.8 if x<.45 else .05,n=60,j=3)
px,py=P(110,620,860,400,.47,.4); b+=f'<ellipse cx="{px}" cy="{py}" rx="120" ry="190" fill="none" stroke="{RED}" stroke-width="7"/>'+T(px+150,py,"Absturz",36,800,RED,"start")
b+=title(800,"Wie er wirklich","IST")+axes(110,1260,860,400)
b+=line(110,1260,860,400,lambda x:.45-.15*np.exp(-((x-.3)/.08)**2)+(.5*(x-.35) if x>.35 else 0))
px,py=P(110,1260,860,400,.3,.3); b+=f'<rect x="{px-50}" y="{py-50}" width="100" height="100" fill="none" stroke="{RED}" stroke-width="4" stroke-dasharray="10 7"/>'+T(px,py+100,"kurz wackelig",28,600,RED)
b+=T(540,1340,"Der Knick ist kleiner als die Angst davor.",30,500,"#444")+foot()
save("g3_neuanfang",b)
# 4 Feierabend Balken
b=T(540,90,"DEIN FEIERABEND",34,800,RED)+title(170,"Wie du ihn","PLANST")+axes(110,620,860,400)
for i,(l,v) in enumerate([("Sport",.6),("Kochen",.5),("Bewerbung",.55),("Freunde",.5)]):
    x=180+i*200; hh=v*330; b+=f'<rect x="{x}" y="{600-hh}" width="120" height="{hh}" fill="none" stroke="#111" stroke-width="6"/>'+T(x+60,660,l,28,600)
b+=title(800,"Wie er wirklich","IST")+axes(110,1260,860,400)
for i,(l,v) in enumerate([("Sport",.02),("Kochen",.05),("Bewerbung",0),("Sofa",.95)]):
    x=180+i*200; hh=max(4,v*350); c=RED if l=="Sofa" else "#111"
    b+=f'<rect x="{x}" y="{1240-hh}" width="120" height="{hh}" fill="{c if l=="Sofa" else "none"}" stroke="{c}" stroke-width="6"/>'+T(x+60,1300,l,28,600,c)
b+=T(540,1360,"Kein Vorwurf. Darum reichen 20 Minuten.",30,500,"#444")
b+=T(540,1405,"@gleis.wechsel",26,700,"#111")
save("g4_feierabend",b)
