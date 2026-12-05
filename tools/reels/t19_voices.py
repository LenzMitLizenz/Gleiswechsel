from scene import *
BG="#0B0F14"; W_="#F9FAFB"; G="#9CA3AF"; B="#2563EB"
msgs=[(1.6,"You're too tired."),(3.3,"Next month. After the holidays."),(5.0,"Who would hire you anyway?")]
def bubble(t,st,y,s,right=False):
    if t<st: return ""
    p=ease((t-st)/.3); w=len(s)*23+80; x=990-w if right else 90; c=B if right else "#374151"
    return f'<rect x="{x}" y="{y-60}" width="{w}" height="100" rx="40" fill="{c}" opacity="{p:.2f}"/>'+txt(x+40,y+6,s,40,W_,600,"start",p)
def draw(t):
    o=txt(540,380,"9 pm. The voices start.",70,W_,800,"middle",1,"Inter Display")
    y=600
    for st,s in msgs: o+=bubble(t,st,y,s); y+=150
    if t<8.4: o+=show(t,6.8,90,y-20,"typing …",34,G,500)
    o+=bubble(t,8.4,y,"One email. That's it.",True)
    o+=show(t,10.2,540,y+200,"The tired voice is loud.",50,W_,700,"middle")
    o+=show(t,11.8,540,y+280,"It's not always right.",50,B,800,"middle")
    if t>13.8:
        o+=cover(t,13.8,BG)
        o+=show(t,13.9,540,820,"Which voice wins",84,W_,800,"middle","Inter Display")
        o+=show(t,14.1,540,930,"tonight?",84,B,800,"middle","Inter Display")
        o+=show(t,15.4,540,1080,"Tell me below.",44,G,600,"middle")
    o+=txt(540,1520,"@gleis.wechsel",36,"#6B7280",600,"middle")
    return o
render2("t19_voices",18.5,draw,BG)
