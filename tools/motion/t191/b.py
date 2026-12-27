import bpy,math,sys,json
from mathutils import Vector,Matrix
R=math.radians
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.use_denoising=True;s.cycles.max_bounces=6;s.view_settings.view_transform='Standard'
    s.world=bpy.data.worlds.new('w');s.world.use_nodes=True;return s
def world(c,k):
    n=bpy.context.scene.world.node_tree.nodes['Background'];n.inputs[0].default_value=(*c,1);n.inputs[1].default_value=k
def mat(c,rough=.4,metal=0,em=None,ek=1,coat=0,noise=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    c=(c,c,c) if not isinstance(c,tuple) else c
    b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat
    if em:b.inputs['Emission Color'].default_value=(*em,1);b.inputs['Emission Strength'].default_value=ek
    if noise:
        t=m.node_tree;w=t.nodes.new('ShaderNodeTexNoise');w.inputs['Scale'].default_value=3;w.inputs['Detail'].default_value=8
        mp=t.nodes.new('ShaderNodeMapping');tc=t.nodes.new('ShaderNodeTexCoord');mp.inputs['Scale'].default_value=noise if isinstance(noise,tuple) else (1,1,1)
        r=t.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].position=.7;r.color_ramp.elements[0].color=(*[x*.45 for x in c],1);r.color_ramp.elements[1].color=(*[min(1,x*1.3) for x in c],1)
        t.links.new(tc.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],w.inputs[0]);t.links.new(w.outputs[0],r.inputs[0]);t.links.new(r.outputs[0],b.inputs['Base Color'])
    return m
def add(me,m,loc=(0,0,0),rot=(0,0,0),par=None,smooth=True):
    o=bpy.data.objects.new('o',me);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=[R(a) for a in rot];o.parent=par
    if m:me.materials.append(m)
    if smooth:
        for p in me.polygons:p.use_smooth=True
    return o
def box(sz,m,loc=(0,0,0),rot=(0,0,0),bev=.1,par=None,seg=3):
    x,y,z=[a/2 for a in sz];v=[(a*x,b*y,c*z) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)];me=bpy.data.meshes.new('b');me.from_pydata(v,[],f);o=add(me,m,loc,rot,par,False)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg
        for p in me.polygons:p.use_smooth=True
        o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def lathe(pr,m,loc=(0,0,0),rot=(0,0,0),par=None,n=96,scale=(1,1,1)):
    v=[];f=[];k=len(pr)
    for i in range(n):
        a=2*math.pi*i/n;v+=[(r*math.cos(a),r*math.sin(a),z) for r,z in pr]
    for i in range(n):
        for j in range(k-1):a=i*k+j;b=((i+1)%n)*k+j;f.append((a,b,b+1,a+1))
    me=bpy.data.meshes.new('l');me.from_pydata(v,[],f);me.validate();o=add(me,m,loc,rot,par);o.scale=scale
    e=o.modifiers.new('e','EDGE_SPLIT');e.split_angle=R(40);return o
def tube(pts,r,m,par=None,loc=(0,0,0),rot=(0,0,0),bez=True):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.use_fill_caps=True;s=c.splines.new('NURBS' if bez else 'POLY');s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts):p.co=(*q,1)
    if bez:s.use_endpoint_u=True;s.order_u=4;s.resolution_u=8
    o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);c.materials.append(m);o.parent=par;o.location=loc;o.rotation_euler=[R(a) for a in rot];return o
def area(loc,to,size,e,c=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA');l.size=size;l.energy=e;l.color=c
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('a',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def cam(loc,to,ortho=None,lens=50):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o;c.lens=lens
    if ortho:c.type='ORTHO';c.ortho_scale=ortho
    return o
def rend(fn,w,h,sp,transp=True):
    s=bpy.context.scene;s.render.film_transparent=transp;s.render.resolution_x=w;s.render.resolution_y=h;s.cycles.samples=sp;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA' if transp else 'RGB';s.render.filepath=fn;bpy.ops.render.render(write_still=True)
def text(t,sz,m,loc,rot,par=None,al='LEFT',ex=.02):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.size=sz;c.extrude=ex;c.align_x=al;c.align_y='CENTER';c.font=bpy.data.fonts.load('/usr/share/fonts/opentype/inter/Inter-Bold.otf',check_existing=True);o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);c.materials.append(m);o.location=loc;o.rotation_euler=[R(a) for a in rot];o.parent=par;return o
