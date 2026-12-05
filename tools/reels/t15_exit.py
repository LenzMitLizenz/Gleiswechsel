from eng2 import *
BG="#F3F4F6"; K="#111827"; B="#2563EB"
items=[(1.8,"Ich wurde nie gefragt, was ich kann."),(2.9,"«Nächstes Jahr dann bestimmt.»"),(4.0,"Zu viele Meetings, zu wenig Sinn."),(5.1,"Ich habe aufgehört, Fragen zu stellen.")]
def draw(t):
    o=f'<rect x="70" y="290" width="940" height="1180" rx="26" fill="#fff" stroke="#D1D5DB" stroke-width="3"/>'
    o+=txt(120,400,"Austrittsgespräch",60,K,800,"start",1,"Inter Display")+txt(120,460,"Formular HR-07 · bitte ankreuzen",32,"#6B7280",500)
    o+=txt(120,580,"Warum verlassen Sie uns?",46,K,700)
    y=690
    for st,s in items:
        o+=f'<rect x="120" y="{y-46}" width="60" height="60" rx="10" fill="none" stroke="{K}" stroke-width="4"/>'
        if t>st:
            p=ease((t-st)/0.2); o+=f'<path d="M132 {y-16} l14 16 l26 -34" stroke="{B}" stroke-width="9" fill="none" opacity="{p:.2f}" stroke-linecap="round"/>'
        o+=txt(210,y,s,36,K,600)
        y+=120
    if t>6.2: o+=txt(120,1240,"Anmerkung HR:",36,"#6B7280",700)+txt(120,1300,typed("«Das hätten wir gern früher gewusst.»",t,6.4,26),40,"#DC2626",800,"start",1,"Lora")
    if t>8.8:
        a=ease((t-8.8)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{0.96*a:.2f}"/>'
        o+=txt(540,840,"Was würdest du",84,K,800,"middle",a,"Inter Display")+txt(540,950,"ankreuzen?",84,B,800,"middle",a,"Inter Display")
        o+=txt(540,1090,"Ehrlich. In die Kommentare.",44,"#6B7280",600,"middle",ease((t-9.5)/0.4))
        o+=txt(540,1520,"@gleis.wechsel",36,"#9CA3AF",600,"middle",a)
    return o
render2("t15_exit",12,draw,BG)
