from eng2 import *
BG="#FFF8E7"; K="#1F2937"; R="#E11D48"
pairs=[("Dynamisches Umfeld","Chaos."),("Flache Hierarchien","Der Chef macht alles. Auch dein Zeug."),("Hohe Belastbarkeit","Überstunden. Viele."),("Familiäres Team","Keine Grenzen."),("Attraktiver Lohn","Wir sagen ihn dir nicht.")]
D=1.9
def draw(t):
    o=txt(540,330,"STELLENINSERAT",80,K,400,"middle",1,"Anton",3)+txt(540,410,"ÜBERSETZT",80,R,400,"middle",1,"Anton",3)
    i=int((t-0.6)/D)
    if t>0.6 and i<len(pairs):
        lt=t-0.6-i*D; a,b=pairs[i]
        o+=f'<rect x="90" y="560" width="900" height="300" rx="30" fill="#fff" stroke="{K}" stroke-width="5"/>'+txt(540,670,"STEHT DRIN:",36,"#6B7280",700,"middle")+txt(540,770,"«"+a+"»",54,K,800,"middle",ease(lt/0.2),"Lora")
        if lt>0.7:
            p=ease((lt-0.7)/0.2)
            o+=f'<rect x="90" y="920" width="900" height="300" rx="30" fill="{R}" opacity="{p:.2f}"/>'+txt(540,1030,"HEISST:",36,"#FFE4E6",700,"middle",p)
            words=b.split(); l1=" ".join(words[:4]); l2=" ".join(words[4:])
            o+=txt(540,1120 if not l2 else 1100,l1,56,"#fff",800,"middle",p,"Inter Display")+(txt(540,1170,l2,56,"#fff",800,"middle",p,"Inter Display") if l2 else "")
        o+=txt(540,1420,f"{i+1} / {len(pairs)}",36,"#9CA3AF",700,"middle")
    if t>0.6+len(pairs)*D:
        a=ease((t-0.6-len(pairs)*D)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{a:.2f}"/>'
        o+=txt(540,860,"Welcher Satz",86,K,800,"middle",a,"Inter Display")+txt(540,970,"fehlt noch?",86,R,800,"middle",a,"Inter Display")
        o+=txt(540,1110,"Schick das jemandem, der gerade Inserate liest.",36,"#6B7280",600,"middle",ease((t-0.6-len(pairs)*D-0.6)/0.4))
        o+=txt(540,1520,"@gleis.wechsel",36,"#9CA3AF",600,"middle",a)
    return o
render2("t13_inserat",0.6+len(pairs)*D+3.2,draw,BG)
