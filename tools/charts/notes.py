import subprocess, html, random
W,H=1080,1350; INK="#1F3FB5"; random.seed(3)
def paper():
    o=f'<rect width="{W}" height="{H}" fill="#F1ECE0"/>'
    for i in range(900): x=random.randint(0,W); y=random.randint(0,H); o+=f'<circle cx="{x}" cy="{y}" r="{random.choice([1,1,2])}" fill="#CFC6B2" opacity=".35"/>'
    return o
def t(x,y,s,fs,w=600,a="start",c=INK): return f'<text x="{x}" y="{y}" font-family="Caveat" font-size="{fs}" font-weight="{w}" fill="{c}" text-anchor="{a}">{html.escape(s)}</text>'
def line(x1,y,x2): return f'<path d="M{x1} {y} Q{(x1+x2)/2} {y+6} {x2} {y-2}" stroke="{INK}" stroke-width="4" fill="none" stroke-linecap="round"/>'
def star(x,y): return f'<path d="M{x} {y-30} L{x+9} {y-9} L{x+31} {y-9} L{x+13} {y+5} L{x+20} {y+28} L{x} {y+14} L{x-20} {y+28} L{x-13} {y+5} L{x-31} {y-9} L{x-9} {y-9} Z" fill="none" stroke="{INK}" stroke-width="3"/>'
def save(n,b):
    open(n+".svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}">{paper()}{b}</svg>')
    subprocess.run(["rsvg-convert","-w",str(W),"-h",str(H),n+".svg","-o",n+".png"],check=True)
def block(lines,y0,fs=68,gap=88):
    return "".join(t(110,y0+i*gap,l,fs,500) for i,l in enumerate(lines))
foot=t(540,1290,"@gleis.wechsel",40,600,"middle")
save("n0", t(110,260,"4 SÄTZE, DIE ICH EINER KI",86,700)+t(110,360,"GEBE, WENN ICH DEN JOB",86,700)+t(110,460,"WECHSELN WILL.",86,700)+line(110,500,700)
     +t(110,650,"Kopieren. Einfügen.",64)+t(110,740,"Heute Abend ausprobieren.",64)+star(820,700)+t(110,900,"(Speichern lohnt sich.)",54,500)+foot)
S=[("1. WAS KANN ICH EIGENTLICH?",["«Hier ist mein Lebenslauf.","Liste 10 Dinge, die ich gut kann,","auch die, die ich für","selbstverständlich halte.»"]),
   ("2. WOHIN PASSE ICH?",["«Welche 5 Rollen passen zu","diesen Stärken? Auch solche,","an die ich selbst nie","denken würde.»"]),
   ("3. INSERAT ÜBERSETZEN",["«Was sucht diese Firma wirklich?","Welche 3 Probleme soll die neue","Person in den ersten","100 Tagen lösen?»"]),
   ("4. DER ERSTE SATZ",["«Schreib den ersten Satz meines","Anschreibens. Er beginnt mit dem","Problem der Firma. Kein","Hiermit bewerbe ich mich.»"])]
for i,(h,ls) in enumerate(S,1):
    save(f"n{i}", t(110,220,h,72,700)+line(110,255,760)+t(110,380,"Prompt:",60,700)+line(110,400,300)+block(ls,500)+t(110,900,["Du unterschätzt dich. Das hier zeigt es.","Breiter denken als dein Jobtitel.","Inserate lügen nicht, sie übertreiben.","Der erste Satz entscheidet."][i-1],52,500,"start","#555")+foot)
save("n5", t(110,300,"Kommentiere «FAHRKARTE»",80,700)+line(110,335,900)+t(110,460,"und ich schick dir alle Prompts",64)+t(110,540,"plus die Bewerbungs-Checkliste.",64)+star(900,500)
     +t(110,760,"Am 1.1. starten wir:",60,700)+t(110,840,"4 Wochen, 4 Abende,",60)+t(110,920,"dein Jobwechsel.",60)+foot)
