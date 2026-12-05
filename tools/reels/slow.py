import sys, importlib, types, eng2
S=float(sys.argv[2]); mod=sys.argv[1]
calls={}
def fake(name,dur,draw,bg="#0B0F14",defs=""):
    calls['a']=(name,dur,draw,bg,defs)
eng2.render2=fake
src=open(mod+".py").read().replace("from eng2 import *","from eng2 import *\nimport eng2 as _e\nrender2=_e.render2")
exec(compile(src,mod,"exec"),{"__name__":"x"})
name,dur,draw,bg,defs=calls['a']
import eng2 as e2
importlib.reload(e2)
e2.render2(name,dur*S,lambda t: draw(t/S),bg,defs)
