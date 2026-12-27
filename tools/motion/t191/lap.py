from b import *
import sys
from bpy_extras.object_utils import world_to_camera_view as wv
SP=int(sys.argv[1]);K=float(sys.argv[2]);W0,H0=1080,1920
SW,SH=30.4,19.0;TH=17
def scene(mode):
    s=reset();s.cycles.max_bounces=5
    amb=mode=='amb'
    world((.012,.022,.06),1.0 if amb else 0)
    al=mat((.32,.34,.38),.38,.9);blk=mat(.012,.45);key=mat(.02,.5);wood=mat((.16,.085,.045),.42,coat=.15,noise=(.05,.6,1))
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
    plane(.655,.972,.06,.98,5 if mode=='stage' else 0);plane(.02,.64,.06,.98,1.2 if mode=='ui' else 0)
    if amb:
        area((-30,34,34),(0,0,4),14,9000,(1,.62,.32));area((24,-10,40),(0,2,0),18,2600,(.35,.5,1))
        bm=lambda c,k:mat((0,0,0),1,em=c,ek=k)
        lathe([(0,-4.2),(5.8,-4.2),(4.2,4.2),(0,4.2)],bm((1,.42,.14),1.5),(-9,46,33));box((.8,.8,24),mat(.02,.4),(-9,46,17),bev=0)
        for (x,z,c,k) in((8,40,(1,.75,.4),4),(17,44,(.5,.7,1),3),(27,37,(1,.6,.3),4),(34,45,(1,.8,.5),3),(2,48,(.5,.65,1),2),(22,54,(1,.7,.4),3)):lathe([(0,0),(.55,0)],bm(c,k*2.4),(x,120,z),(90,0,0),n=24)
        box((90,.5,60),mat((.02,.035,.08),1),(20,125,40),bev=0)
        mg=mat((.75,.3,.12),.25,coat=.6);lathe([(0,0),(2.6,0),(2.8,.3),(2.8,6.4),(2.6,6.4),(2.55,.5),(0,.5)],mg,(22.5,3,0));tube([(2.7,0,5.2),(4.6,0,5),(4.6,0,1.8),(2.7,0,1.5)],.33,mg,loc=(22.5,3,0),rot=(0,0,-40))
    c=cam((15.5,-24,17.0),(7.3,8,9.3),lens=32);c.data.sensor_fit='VERTICAL';c.data.sensor_height=36;c.data.dof.use_dof=True;c.data.dof.focus_distance=36;c.data.dof.aperture_fstop=.045
    s.render.resolution_x,s.render.resolution_y=W0,H0;bpy.context.view_layer.update()
    q=[]
    for x,z in((sx0,sz1),(sx1,sz1),(sx1,sz0),(sx0,sz0)):
        p=wv(s,c,e.matrix_world@Vector((x,-.06,z)));q.append((p.x*W0,(1-p.y)*H0))
    json.dump(q,open('quad.json','w'));print('QUAD',q)
for m in sys.argv[3:]:scene(m);rend(f'r/lap_{m}.png',int(W0*K),int(H0*K),SP,False)
