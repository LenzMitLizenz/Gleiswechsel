from eng2 import *
# Trend "I feel like I haven't done much this year" (Dez 2026), umgedreht aufs Umfeld:
# Jeder Monat zeigt, was die Firma mit deinem Jahr gemacht hat.
months=[
 ("JANUAR",["Neue Ziele.","Vom Chef."],"#1D2671","#3A5BD9"),
 ("FEBRUAR",["Reorganisation","angekündigt."],"#2C3E50","#4CA1AF"),
 ("MÄRZ",["Reorganisation","verschoben."],"#2C3E50","#4CA1AF"),
 ("APRIL",["Neuer Chef.","Neue Ziele."],"#134E5E","#2E9E6B"),
 ("MAI",["Neues System","eingeführt."],"#0F9B8E","#3DD6B5"),
 ("JUNI",["Altes System","ist zurück."],"#11998E","#2F7A5B"),
 ("JULI",["Ferien.","Doch eingesprungen."],"#F7971E","#E8B800"),
 ("AUGUST",["Kollegin kündigt.","Du übernimmst."],"#E52D27","#B31217"),
 ("SEPTEMBER",["Stelle nicht","nachbesetzt."],"#8E2DE2","#4A00E0"),
 ("OKTOBER",["Lohnrunde:","Null Komma irgendwas."],"#B24592","#F15F79"),
 ("NOVEMBER",["Budget","gestrichen."],"#414345","#232526"),
 ("DEZEMBER",["Weihnachtsfeier:","«Was für ein Jahr!»"],"#7A1F2B","#C33764"),
]
HOOK=1.3; D=0.7; END=3.0
T_M=HOOK+len(months)*D
DUR=T_M+END
def bars(i):
    o=""
    w=(920-11*8)/12
    for j in range(12):
        o+=f'<rect x="{80+j*(w+8):.1f}" y="150" width="{w:.1f}" height="8" rx="4" fill="#fff" opacity="{0.9 if j<=i else 0.25}"/>'
    return o+txt(80,230,"Rückblick 2026",40,"#C9D1DC",600)
def draw(t):
    if t<HOOK:
        dots="."*min(3,int(t/0.25)) if t>0.45 else ""
        o=txt(540,860,"Ich hab das Gefühl,",76,"#fff",800,"middle",ease(t/0.15),"Inter Display")
        o+=txt(540,960,"ich hab dieses Jahr",76,"#fff",800,"middle",ease(t/0.15),"Inter Display")
        o+=txt(540,1060,"nicht viel gemacht"+dots,76,"#fff",800,"middle",ease(t/0.15),"Inter Display")
        return o
    if t<T_M:
        i=int((t-HOOK)/D); lt=t-HOOK-i*D
        m,lines,c1,c2=months[i]
        sc=1.06-0.06*ease(lt/0.25)
        rot=(-2.2 if i%2 else 2.0)*(1-ease(lt/0.25))
        g=f'<defs><linearGradient id="g{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs>'
        o=g+bars(i)
        o+=f'<g transform="translate(540 1000) rotate({rot:.2f}) scale({sc:.3f}) translate(-540 -1000)">'
        o+='<rect x="96" y="356" width="888" height="1128" rx="40" fill="#000" opacity="0.35"/>'
        o+=f'<rect x="80" y="340" width="920" height="1120" rx="40" fill="url(#g{i})"/>'
        o+=txt(940,1420,m[:3],300,"#fff",900,"end",0.10,"Inter Display",-8)
        o+=txt(130,450,m,48,"#fff",800,"start",0.9,"Inter",4)
        fs=88 if max(len(l) for l in lines)<15 else 74
        for k,l in enumerate(lines):
            o+=txt(130,860+k*(fs+18),l,fs,"#fff",900,"start",ease((lt-0.05)/0.12),"Inter Display",-2)
        o+='</g>'
        return o
    lt=t-T_M
    o=txt(540,840,"Du hast viel gemacht.",84,"#fff",900,"middle",ease(lt/0.25),"Inter Display")
    o+=txt(540,960,"Nur nicht für dich.",84,"#3DFF7A",900,"middle",ease((lt-0.6)/0.25),"Inter Display")
    o+=txt(540,1110,"Und 2027?",56,"#C9D1DC",700,"middle",ease((lt-1.4)/0.3))
    o+=handle(t,T_M+1.9)
    return o
if __name__=="__main__":
    render2("t83_nichtvielgemacht",DUR,draw,"#0B0F14")
