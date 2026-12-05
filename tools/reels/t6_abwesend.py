from eng2 import *
BG="#EEF1F5"; BLUE="#1F5FBF"; INK="#1C2430"
body=["Vielen Dank für Ihre Nachricht.","","Ich bin bis auf Weiteres","innerlich abwesend.","","In dringenden Fällen wenden Sie sich","an meinen Körper. Der sitzt am Platz.","","Rückkehr meiner Motivation: unbekannt."]
def draw(t):
    o=f'<rect x="0" y="0" width="1080" height="150" fill="{BLUE}"/>'+txt(60,100,"Posteingang",46,"#fff",700)
    o+=f'<rect x="50" y="210" width="980" height="1260" rx="24" fill="#fff" stroke="#D5DBE3" stroke-width="3"/>'
    o+=txt(100,300,"Automatische Antwort",50,INK,800)
    o+=f'<rect x="100" y="335" width="330" height="54" rx="27" fill="#E7F0FD"/>'+txt(265,373,"Abwesenheit: aktiv",30,BLUE,700,"middle")
    o+=txt(100,460,"Von: Ich",34,"#5B6676",500)+txt(100,510,"Gültig: seit ca. Februar",34,"#5B6676",500)
    o+=f'<line x1="100" y1="560" x2="980" y2="560" stroke="#E3E7EE" stroke-width="3"/>'
    y=650; st=0.6
    for l in body:
        if l:
            if t>st: o+=txt(100,y,typed(l,t,st,34),42,INK,600 if "abwesend" not in l and "unbekannt" not in l else 800)
            st+=len(l)/34+0.25
        y+=70 if l else 40
    if t>8.6:
        a=ease((t-8.6)/0.4)
        o+=f'<rect width="1080" height="1920" fill="{BG}" opacity="{0.95*a:.2f}"/>'
        o+=txt(540,880,"Seit wann ist",86,INK,800,"middle",a,"Inter Display")+txt(540,990,"deine aktiv?",86,BLUE,800,"middle",a,"Inter Display")
        o+=txt(540,1140,"Schick das jemandem, der heute auch nur körperlich da war.",34,"#5B6676",600,"middle",ease((t-9.3)/0.4))
        o+=txt(540,1780,"@gleis.wechsel",36,"#8A94A3",600,"middle",ease((t-9.8)/0.4))
    return o
render2("t6_abwesend",11.5,draw,BG)
