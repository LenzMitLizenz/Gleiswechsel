"""One solid, two words. NEIN seen from E1, JA thrown as a shadow by a lamp at E2 (and read from E2).
Solid = cone(E1, NEIN) ∩ cone(E2, JA). Nothing is ever scaled, morphed or swapped."""
import numpy as np, json, sys
import manifold3d as m3
from shapely.geometry import Polygon
from shapely.ops import unary_union, triangulate
import mapbox_earcut as earcut

P=dict(E1=(0.0,-15.0,1.7), wall=4.5, theta=22.0, k=1.0, dist2=13.5,
       n=dict(cx=-0.42,cz=5.85,W=4.5,H=2.25,s=.40,gap=.17),
       j=dict(cx=0.62,cz=3.10,W=4.0,H=2.75,s=.62,gap=.22))

def N(w,h,s,d): return Polygon([(0,0),(s,0),(s,h-d),(w-s,0),(w,0),(w,h),(w-s,h),(w-s,d),(s,h),(0,h)])
def E(w,h,s,t):
    m=h/2; return Polygon([(0,0),(w,0),(w,t),(s,t),(s,m-t/2),(w*.9,m-t/2),(w*.9,m+t/2),(s,m+t/2),(s,h-t),(w,h-t),(w,h),(0,h)])
def I(w,h): return Polygon([(0,0),(w,0),(w,h),(0,h)])
def J(w,h,s,t):
    c=s*.62; return Polygon([(c,0),(w-c,0),(w,c),(w,h),(w-s,h),(w-s,t),(s,t),(s,h*.42),(0,h*.42),(0,c)])
def A(w,h,s,t):
    top=w*.27; o=Polygon([(0,0),(w/2-top,h),(w/2+top,h),(w,0),(w-s,0),(w-s-.10*w*.55,h*.2),(s+.10*w*.55,h*.2),(s,0)])
    # leg slope: x at height z
    sl=(w/2-top)/h
    o=Polygon([(0,0),(w/2-top,h),(w/2+top,h),(w,0),(w-s,0),(w-s-sl*h*.20,h*.20),(s+sl*h*.20,h*.20),(s,0)])
    z0,z1=h*.42,h-t
    a=lambda z:s+sl*z
    hole=Polygon([(a(z0),z0),(w-a(z0),z0),(w-a(z1),z1),(a(z1),z1)])
    return o.difference(hole)
def shift(p,dx,dy):
    from shapely.affinity import translate; return translate(p,dx,dy)
def word_n(q):
    W,H,s,g=q['W'],q['H'],q['s'],q['gap']; i=s*1.08; r=W-3*g-i; nw=r*.36; ew=r*.28
    out=[];x=-W/2
    for ch,w in (('N',nw),('E',ew),('I',i),('N',nw)):
        p={'N':lambda:N(w,H,s,H*.40),'E':lambda:E(w,H,s,s*.98),'I':lambda:I(w,H)}[ch]()
        out.append(shift(p,x,-H/2));x+=w+g
    return out
def word_j(q):
    W,H,s,g=q['W'],q['H'],q['s'],q['gap']; jw=(W-g)*.44; aw=(W-g)*.56
    return [shift(J(jw,H,s,s*.95),-W/2,-H/2),shift(A(aw,H,s,s*.9),-W/2+jw+g,-H/2)]

def setup(P):
    E1=np.array(P['E1']);th=np.radians(P['theta']);k=P['k'];n,j=P['n'],P['j']
    # both words live in the picture plane y=0 of camera 1; JA is projected on to the wall
    d2=np.array([np.sin(th)*k,1,-np.cos(th)*k]);d2/=np.linalg.norm(d2)
    cJ=proj_wall(E1,np.array([[j['cx'],0,j['cz']]]),P['wall'])[0]
    return E1,d2,cJ
def proj_wall(E1,pts,yw):
    t=(yw-E1[1])/(pts[:,1]-E1[1]);return E1+(pts-E1)*t[:,None]
def rays(P):
    E1=np.array(P['E1'],float);n,j=P['n'],P['j']
    # lamp sits on the line through the JA centre on the wall and the sculpture centre
    cn=np.array([n['cx'],P.get('yo',2.0-1.0),n['cz']],float)
    t=(cn[1]-E1[1])/(0-E1[1]);cn=E1+(np.array([n['cx'],0,n['cz']])-E1)*t
    cJ=proj_wall(E1,np.array([[j['cx'],0,j['cz']]],float),P['wall'])[0]
    d=cJ-cn;d/=np.linalg.norm(d);E2=cn-d*P['dist2'];return E1,E2,cn,cJ,d

def cone(apex,ring3,s0,s1):
    """frustum from apex through ring3 (planar polygon in 3D, exterior only) between scales s0,s1"""
    r=np.asarray(ring3);n=len(r)
    a=apex+(r-apex)*s0;b=apex+(r-apex)*s1
    return a,b
def solid(apex,poly,to3,s0,s1):
    poly=poly.simplify(1e-6);rings=[np.array(poly.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in poly.interiors]
    v2=np.concatenate(rings);ends=np.cumsum([len(r) for r in rings]).astype(np.uint32)
    tri=earcut.triangulate_float64(v2,ends).reshape(-1,3)
    v3=to3(v2);n=len(v2);a=apex+(v3-apex)*s0;b=apex+(v3-apex)*s1
    f=[];area=lambda r:0.5*np.sum(r[:,0]*np.roll(r[:,1],-1)-np.roll(r[:,0],-1)*r[:,1])
    f+= [(t[0],t[1],t[2]) for t in tri]+[(t[2]+n,t[1]+n,t[0]+n) for t in tri]
    # boundary edges from the triangulation keep winding right
    from collections import Counter
    ed=Counter((t[i],t[(i+1)%3]) for t in tri.tolist() for i in range(3))
    for (i,j) in ed:
        if (j,i) not in ed: f+=[(j,i,i+n),(j,i+n,j+n)]
    V=np.concatenate([a,b]).astype(np.float32);F=np.array(f,np.uint32)
    M=m3.Manifold(m3.Mesh(V,F))
    if M.volume()<0 or M.is_empty(): M=m3.Manifold(m3.Mesh(V,F[:,::-1].copy()))
    assert not M.is_empty(),M.status();return M

def build(P,verbose=True):
    E1,E2,cn,cJ,d=rays(P);n,j=P['n'],P['j'];yw=P['wall']
    nein=[shift(p,n['cx'],n['cz']) for p in word_n(n)];ja=[shift(p,j['cx'],j['cz']) for p in word_j(j)]
    to1=lambda v:np.stack([v[:,0],0*v[:,0],v[:,1]],1)
    to2=lambda v:proj_wall(E1,to1(v),yw)
    r1=lambda y:(y-E1[1])/(0-E1[1])
    C1=[solid(E1,p,to1,r1(P.get('ymin',-4.5)),r1(yw-.12)) for p in nein]
    C2=[solid(E2,p,to2,.25,(yw-.12-E2[1])/(yw-E2[1])) for p in ja]
    parts=[]
    for a in C1:
        for b in C2:
            c=a^b
            if not c.is_empty():
                for q in c.decompose():
                    if q.volume()>1e-4: parts.append(q)
    out=[]
    for q in parts:
        m=q.to_mesh();V=np.array(m.vert_properties[:,:3],float);F=np.array(m.tri_verts)
        nr=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);nr/=np.linalg.norm(nr,axis=1)[:,None]+1e-12
        d1=np.abs(((E1-V[F[:,0]])*nr).sum(1))/np.linalg.norm(E1-V[F[:,0]],axis=1)
        dd=np.abs(((E2-V[F[:,0]])*nr).sum(1))/np.linalg.norm(E2-V[F[:,0]],axis=1)
        out.append((V,F,(d1>dd).astype(int)))   # 1: wall of the lamp cone = seen from E1 ; 0: wall of camera cone = seen from E2
    if verbose:
        print('E2',E2.round(2),'d',d.round(3),'angle',np.degrees(np.arccos(d@((cn-E1)/np.linalg.norm(cn-E1)))).round(1),'parts',len(out))
        for V,F,c in out: print('  y %.2f..%.2f z %.2f..%.2f x %.2f..%.2f n%d'%(V[:,1].min(),V[:,1].max(),V[:,2].min(),V[:,2].max(),V[:,0].min(),V[:,0].max(),len(F)))
    return dict(E1=E1,E2=E2,cn=cn,cJ=cJ,d=d,parts=out,nein=nein,ja=ja)

def check(P,g,fn=None):
    """how much of each word is really covered by the solid, rasterised"""
    from PIL import Image,ImageDraw
    E1,E2=g['E1'],g['E2'];S=100
    def img(polys): 
        im=Image.new('L',(620,1000),0);d=ImageDraw.Draw(im)
        for p in polys:
            f=lambda c:[((x+3.1)*S,(10-z)*S-150) for x,z in c]
            d.polygon(f(p.exterior.coords),fill=255)
            for i in p.interiors:d.polygon(f(i.coords),fill=0)
        return np.array(im)>127
    T1,T2=img(g['nein']),img(g['ja'])
    a=Image.new('L',(620,1000),0);b=Image.new('L',(620,1000),0);da,db=ImageDraw.Draw(a),ImageDraw.Draw(b)
    for V,F,c in g['parts']:
        q=E1+(V-E1)*((0-E1[1])/(V[:,1]-E1[1]))[:,None]
        w=E2+(V-E2)*((P['wall']-E2[1])/(V[:,1]-E2[1]))[:,None]; w=E1+(w-E1)*((0-E1[1])/(w[:,1]-E1[1]))[:,None]
        for t in F:
            da.polygon([((x+3.1)*S,(10-z)*S-150) for x,_,z in q[t]],fill=255);db.polygon([((x+3.1)*S,(10-z)*S-150) for x,_,z in w[t]],fill=255)
    A1,B1=np.array(a)>127,np.array(b)>127
    print('NEIN covered %.3f  JA covered %.3f'%((A1&T1).sum()/T1.sum(),(B1&T2).sum()/T2.sum()))
    if fn:
        o=np.zeros((1000,620,3),np.uint8)+40;o[T1|T2]=(200,40,40);o[A1]=(255,255,255);o[B1]=(60,224,106);Image.fromarray(o).save(fn)
    return (A1&T1).sum()/T1.sum(),(B1&T2).sum()/T2.sum()
if __name__=='__main__':
    g=build(P);check(P,g,'stills/geo.png')
