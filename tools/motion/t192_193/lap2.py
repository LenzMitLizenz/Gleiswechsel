from b import *
import sys
from bpy_extras.object_utils import world_to_camera_view as wv
SP=int(sys.argv[1]);K=float(sys.argv[2]);W0,H0=1080,1920
SW,SH=30.4,19.0;TH=17
def scene(mode):
    s=reset();s.cycles.max_bounces=5
    amb=mode=='amb'
    world((.62,.8,.95),.55 if amb else 0)
    al=mat((.32,.34,.38),.38,.9);blk=mat(.012,.45);key=mat(.02,.5);wood=mat((.62,.42,.26),.45,coat=.1,noise=(.05,.6,1))
    box((160,70,2),wood,(0,8,-1.02),bev=.05)
    box((32,22,1.1),al,(0,0,.55),bev=.35);box((28.4,10.6,.1),blk,(0,3.6,1.09),bev=.04)
    rows=[(14,1.55),(14,1.9),(14,1.9),(13,1.9),(12,1.9)];y=8.0
    for n,hh in rows:
        w=28/n
        for i in range(n):box((w-.22,hh-.22 if hh>1.6 else hh-.3,.22),key,(-14+w*(i+.5),y-hh/2,1.22),bev=.07,seg=2)
        y-=hh
    x=-14
    for w in(2,2,2.6,10.4,2.6,2,2,4.4):box((w-.22,1.7,.22),key,(x+w/2,y-.95,1.22),bev=.07,seg=2);x+=w
    box((11,6.4,.03),mat((.28,.3,.34),.3,.9),(0,-6.6,1.11),bev=.01)
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);e.location=(0,10.6,1.0);e.rotation_euler=(R(-TH),0,0)
    box((32,.55,21),al,(0,.3,10.7),bev=.26,par=e);box((31.6,.06,20.6),mat(.006,.25,coat=.5),(0,-.0,10.7),bev=.02,par=e)
    zc=10.8;sx0,sx1,sz0,sz1=-SW/2,SW/2,zc-SH/2,zc+SH/2
    def plane(u0,u1,v0,v1,on):
        X0,X1=sx0+u0*SW,sx0+u1*SW;Z0,Z1=sz1-v1*SH,sz1-v0*SH
        me=bpy.data.meshes.new('s');me.from_pydata([(X0,-.06,Z0),(X1,-.06,Z0),(X1,-.06,Z1),(X0,-.06,Z1)],[],[(0,1,2,3)]);add(me,mat((0,0,0),1,em=(1,1,1),ek=on),par=e)
    plane(.028,.345,.06,.98,5 if mode=='stage' else 0);plane(.36,.98,.06,.98,1.2 if mode=='ui' else 0)
    if amb:
        area((30,30,60),(0,0,0),40,26000,(.75,.88,1))
        su=bpy.data.lights.new('s','SUN');su.energy=3.6;su.color=(1,.86,.66);su.angle=.012;so=bpy.data.objects.new('s',su);bpy.context.collection.objects.link(so);so.rotation_euler=Vector((.62,.52,-.6)).to_track_quat('-Z','Y').to_euler()
        box((260,.6,120),mat((.012,.21,.2),.85),(0,60,50),bev=0)
        for i in range(9):box((140,.4,2.6),mat(.8,.6),(-62,-45,38+i*6.4),(38,0,-50),bev=0)
        mg=mat((.95,.58,.06),.22,coat=.6);lathe([(0,0),(2.6,0),(2.8,.3),(2.8,6.4),(2.6,6.4),(2.55,.5),(0,.5)],mg,(-23.5,4,0));tube([(2.7,0,5.2),(4.6,0,5),(4.6,0,1.8),(2.7,0,1.5)],.33,mg,loc=(-23.5,4,0),rot=(0,0,215))
        pt=mat((.9,.32,.1),.6);lathe([(0,0),(4.2,0),(5.6,8),(5.9,8),(5.9,9),(5.2,9),(5.2,8),(0,8)],pt,(21,40,0));gr=mat((.05,.3,.08),.45,coat=.3)
        import random;random.seed(5)
        for i in range(24):
            a=random.uniform(0,6.28);k=random.uniform(.25,1);h=random.uniform(16,30);X=[(21,40,8),(21+math.cos(a)*5*k,40+math.sin(a)*5*k,8+h*.6),(21+math.cos(a)*15*k,40+math.sin(a)*13*k,8+h)];tube(X,.22,gr)
            q_=X[2];me=bpy.data.meshes.new('b');me.from_pydata([(0,0,0),(2.4,0,.7),(0,8,0),(-2.4,0,.7),(0,-3,-.3)],[],[(4,1,2,0),(4,0,2,3)]);o_=add(me,gr,q_,(random.uniform(-40,50),random.uniform(-30,30),math.degrees(a)-90));ss=o_.modifiers.new('s','SUBSURF');ss.render_levels=2
    c=cam((-15.0,-25,16.0),(-7.2,8,9.3),lens=32);c.data.sensor_fit='VERTICAL';c.data.sensor_height=36;c.data.dof.use_dof=True;c.data.dof.focus_distance=36;c.data.dof.aperture_fstop=.045
    s.render.resolution_x,s.render.resolution_y=W0,H0;bpy.context.view_layer.update()
    q=[]
    for x,z in((sx0,sz1),(sx1,sz1),(sx1,sz0),(sx0,sz0)):
        p=wv(s,c,e.matrix_world@Vector((x,-.06,z)));q.append((p.x*W0,(1-p.y)*H0))
    json.dump(q,open('quad2.json','w'));print('QUAD',q)
for m in sys.argv[3:]:scene(m);rend(f'r/tag_{m}.png',int(W0*K),int(H0*K),SP,False)
