from eng2 import *
def show(t,st,x,y,s,fs,c,w=700,a="start",fam="Inter",d=.35):
    if t<st: return ""
    p=ease((t-st)/d); return txt(x,y+int(24*(1-p)),s,fs,c,w,a,p,fam)
def cover(t,st,bg):
    if t<st: return ""
    return f'<rect width="1080" height="1920" fill="{bg}" opacity="{ease((t-st)/.35):.2f}"/>'
