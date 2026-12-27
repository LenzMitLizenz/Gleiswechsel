from b import *
import sys
SP=int(sys.argv[1]);K=float(sys.argv[2]);which=sys.argv[3:]
def studio(cl,to,sc):
    s=reset();world((1,1,1),.28);cam(cl,to,sc);area((-9,-8,12),(0,0,2),5,1500);area((10,-3,7),(0,0,2),1.5,900,sy=9);area((2,10,9),(0,0,3),4,700);return s
def coinprof(r,h):return [(0,0),(r-.12,0),(r,.08),(r,h-.08),(r-.12,h),(r-.3,h),(r-.38,h-.05),(0,h-.05)]
if 'mega' in which:
    studio((0,-30,4),(0,0,0),11);w=mat(.8,.28,coat=.6);d=mat(.03,.35);g=mat(.6,.2,1)
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.rotation_euler=(0,R(62),R(-32))
    pr=[(.62,-2.6),(.68,-1.2),(.8,0),(1.1,1.4),(1.7,2.6),(2.55,3.5),(3.1,3.9)]
    lathe(pr+[(3.0,3.82),(2.45,3.38),(1.6,2.45),(1.0,1.2),(.7,0),(0,-.2)],w,par=e);lathe([(3.05,3.8),(3.2,3.82),(3.26,3.95),(3.2,4.06),(3.06,4.05),(3.0,3.95),(3.05,3.8)],d,par=e)
    lathe([(0,-3.5),(.95,-3.5),(1.02,-3.4),(1.02,-2.5),(.9,-2.3),(.6,-2.25)],d,par=e);lathe([(0,.3),(.3,.5),(.5,1),(.55,1.6),(.2,1.9),(0,1.95)],g,par=e)
    tube([(.6,0,-2.4),(2.6,0,-2.6),(2.9,0,-1.6),(2.5,0,-.4),(.8,0,-.2)],.2,d,par=e)
    rend('r/mega.png',int(1100*K),int(1100*K),SP)
if 'stamp' in which:
    studio((3,-30,7),(0,0,2.9),8.6);wd=mat((.5,.5,.5),.3,coat=.5,noise=(1,1,.12));d=mat(.03,.4);g=mat(.75,.18,1)
    box((5.2,2.6,.9),wd,(0,0,.95),bev=.16);box((5,2.4,.4),d,(0,0,.3),bev=.05);box((5.3,2.7,.12),g,(0,0,.56),bev=.03)
    P=[(1.0,1.35),(.98,1.5),(.7,1.75),(.5,2.2),(.48,2.9),(.7,3.7),(1.1,4.5),(1.28,5.2),(1.15,5.9),(.72,6.35),(.02,6.5)]
    from scipy.interpolate import PchipInterpolator as Pc
    import numpy as np
    u=[0]
    for a,b in zip(P,P[1:]):u.append(u[-1]+math.dist(a,b))
    from scipy.interpolate import CubicSpline as Cs
    q=np.linspace(0,u[-1],60);fr=Cs(u,[p[0] for p in P]);fz=Cs(u,[p[1] for p in P]);lathe([(0,1.3)]+[(max(0,float(fr(k))),float(fz(k))) for k in q],wd);lathe([(.52,2.35),(.62,2.4),(.62,2.65),(.52,2.7)],g)
    rend('r/stamp.png',int(1000*K),int(1000*K),SP)
if 'phone' in which:
    for part in('body','hand'):
        studio((5,-30,13),(0,0,2.2),9.6);d=mat(.035,.16,coat=.8);g=mat(.8,.15,1);w=mat(.85,.35)
        if part=='body':
            v=[];rows=[(0,3.6,2.9,0),(.5,3.7,3.0,0),(1.6,3.1,2.5,.25),(2.7,2.2,1.6,.8),(3.2,1.9,1.2,.95)]
            n=64;F=[]
            for z,a,b,y in rows:
                for i in range(n):
                    t=2*math.pi*i/n;c,s_=math.cos(t),math.sin(t);p=.42;v.append((a*math.copysign(abs(c)**p,c),y+b*math.copysign(abs(s_)**p,s_),z))
            for j in range(len(rows)-1):
                for i in range(n):F.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
            F.append(tuple(range((len(rows)-1)*n,len(rows)*n)));me=bpy.data.meshes.new('p');me.from_pydata(v,[],F);o=add(me,d);sb=o.modifiers.new('s','SUBSURF');sb.levels=sb.render_levels=2
            e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=(0,-1.95,1.95);e.rotation_euler=(R(52),0,0)
            lathe([(0,.1),(1.55,.1),(1.62,.05),(1.62,-.3)],w,par=e);lathe([(1.55,.05),(1.7,.16),(1.8,.05),(1.8,-.4)],g,par=e)
            lathe([(0,.36),(.6,.36),(.68,.3),(.68,.1)],w,par=e)
            for i in range(10):
                a=R(60+i*29);lathe([(0,.13),(.25,.13)],d,(1.12*math.cos(a),1.12*math.sin(a),.02),par=e,n=32);lathe([(.24,.12),(.27,.22),(.32,.22),(.34,.12)],g,(1.12*math.cos(a),1.12*math.sin(a),.0),par=e,n=32)
            for x in(-1.7,1.7):
                box((.5,1.5,1.1),d,(x,1,3.5),bev=.2);box((.35,.4,.7),d,(x*1.25,.4,3.9),bev=.12);box((.35,.4,.7),d,(x*1.25,1.6,3.9),bev=.12)
        else:
            e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=(0,.9,4.35)
            tube([(-3.1,0,-.1),(-2.6,0,.5),(-1.4,0,.62),(0,0,.66),(1.4,0,.62),(2.6,0,.5),(3.1,0,-.1)],.42,d,par=e)
            for x in(-1,1):lathe([(0,-.75),(.85,-.75),(1.0,-.6),(.98,-.25),(.75,.05),(.45,.3),(0,.4)],d,(x*3.0,0,.0),(0,x*-12,0),par=e);lathe([(1.0,-.55),(1.05,-.5),(1.05,-.4),(1.0,-.35)],g,(x*3.0,0,0),(0,x*-12,0),par=e)
        rend(f'r/ph_{part}.png',int(1100*K),int(1100*K),SP)
if 'coin' in which:
    for i,rz in enumerate((0,40)):
        studio((0,-30,11),(0,0,.2),5.2);g=mat(.72,.2,1)
        o=lathe(coinprof(2.2,.42),g)
        for k in range(90):a=2*math.pi*(k+i*.4)/90;box((.05,.09,.34),g,(2.2*math.cos(a),2.2*math.sin(a),.21),(0,0,math.degrees(a)),bev=0)
        text('5',2.4,g,(0,-.05,.4),(0,0,[4,-28][i]),al='CENTER',ex=.05)
        rend(f'r/coin{i}.png',int(900*K),int(500*K),SP)
if 'clap' in which:
    for part in('board','stick'):
        studio((-4,-30,5),(0,0,3.2),10.6);d=mat(.035,.45);w=mat(.85,.4);g=mat(.7,.2,1)
        def bar(par=None):
            box((9,.35,1.05),d,(4.5,0,0),bev=.05,par=par)
            for i in range(5):
                x=.7+i*1.85;me=bpy.data.meshes.new('q');me.from_pydata([(x,-.19,-.5),(x+.9,-.19,-.5),(x+1.45,-.19,.5),(x+.55,-.19,.5)],[],[(0,1,2,3)]);add(me,w,par=par)
        e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e)
        if part=='board':
            e.location=(-4.5,0,5.1);bar(e);box((9,.35,5.4),d,(0,0,1.85),bev=.08)
            for z in(3.3,2.05):box((8.4,.02,.05),w,(0,-.19,z),bev=0)
            for x in(-1.4,1.4):box((.05,.02,1.25),w,(x,-.19,2.67),bev=0)
            text('GLEISWECHSEL',.62,w,(-4.1,-.19,3.95),(90,0,0));text('SZENE',.34,w,(-4.1,-.19,3.02),(90,0,0));text('KLAPPE',.34,w,(-1.25,-.19,3.02),(90,0,0));text('JAHR',.34,w,(1.55,-.19,3.02),(90,0,0))
            text('neu',.62,w,(-4.1,-.19,2.45),(90,0,0));text('1',.62,w,(-1.25,-.19,2.45),(90,0,0));text('2027',.62,w,(1.55,-.19,2.45),(90,0,0));text('Regie: du',.95,w,(-4.1,-.19,.95),(90,0,0))
        else:
            e.location=(-4.5,-.02,6.2);bar(e);lathe([(0,.1),(.3,.1),(.35,0),(.35,-.2)],g,(.45,-.2,0),(90,0,0),par=e)
        rend(f'r/cl_{part}.png',int(1200*K),int(1200*K),SP)
