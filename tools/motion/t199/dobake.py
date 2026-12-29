from stage import *
import sys
W,F,sc,im=build_set();k,f,b=lights();bake(W,F,sc,im,k,f,b,int(sys.argv[1]) if len(sys.argv)>1 else 48)
