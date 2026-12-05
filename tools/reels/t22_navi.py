from scene import *
BG="#1E293B"; W_="#F9FAFB"; G="#94A3B8"; GR="#22C55E"; B="#3B82F6"
def draw(t):
    o=""
    for i in range(-2,14):  # Strassenraster
        x=i*110-((t*40)%110); o+=f'<line x1="{x}" y1="250" x2="{x}" y2="1600" stroke="#334155" stroke-width="10"/>'
    for j in range(0,14):
        y=250+j*110+((t*120)%110); o+=f'<line x1="0" y1="{y}" x2="1080" y2="{y}" stroke="#334155" stroke-width="6"/>'
    o+=f'<rect x="510" y="250" width="60" height="1350" fill="{B}" opacity=".9"/>'
    if t>3.6:
        p=ease((t-3.6)/.6); o+=f'<path d="M540 1000 L540 900 Q540 820 620 820 L{620+380*p:.0f} 820" stroke="{GR}" stroke-width="40" fill="none" stroke-linecap="round" stroke-dasharray="12 0"/>'
    o+=f'<circle cx="540" cy="1150" r="34" fill="#fff"/><circle cx="540" cy="1150" r="22" fill="{B}"/>'
    o+=f'<rect x="60" y="270" width="960" height="250" rx="30" fill="#0F172A" opacity=".96"/>'
    if t<6:
        o+=txt(110,380,"↑  Geradeaus",72,W_,800,"start",1,"Inter Display")+txt(110,460,"seit 4 Jahren · 1'461 Tage",40,G,600)
    else:
        o+=show(t,6,110,380,"↱  Route wird neu",64,GR,800,"start","Inter Display")+show(t,6,110,460,"berechnet …",40,G,600)
    o+=show(t,3.8,720,780,"Ausfahrt in 20 Min.",36,GR,800,"middle")
    if t>8.4:
        o+=cover(t,8.4,"#0F172A")
        o+=show(t,8.5,540,700,"Du bist nicht falsch",76,W_,800,"middle","Inter Display")
        o+=show(t,8.7,540,800,"abgebogen.",76,W_,800,"middle","Inter Display")
        o+=show(t,10.3,540,920,"Du bist nur nie abgebogen.",56,GR,800,"middle")
        o+=show(t,12.2,540,1080,"Eine Ausfahrt. 20 Minuten. Heute.",44,W_,700,"middle")
        o+=show(t,14.0,540,1260,"Wer fährt auch noch geradeaus?",40,G,600,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,G,600,"middle")
    return o
render2("t22_navi",17.5,draw,BG)
