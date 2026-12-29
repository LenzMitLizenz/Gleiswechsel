"""Small walking figure, about 1.72 m. Coat, scarf, trousers, shoes. Closed 12 s path, feet stay planted."""
import numpy as np,math
T=12.0;STEPS=24;V0=1.2                       # 24 steps in 12 s = 120 bpm
R_=1.30;L_=(V0*T-2*math.pi*R_)/2;CX,CY=0.05,1.45   # stadium path
S0=.62                                        # start offset on the path (m)
def path(s):
    s=s%(V0*T);h=L_/2
    if s<L_:return np.array([CX+h-s,CY+R_]),np.array([-1.,0.])
    s-=L_;q=math.pi*R_
    if s<q:a=s/R_;return np.array([CX-h-R_*math.sin(a),CY+R_*math.cos(a)]),np.array([-math.cos(a),-math.sin(a)])
    s-=q
    if s<L_:return np.array([CX-h+s,CY-R_]),np.array([1.,0.])
    s-=L_;a=s/R_;return np.array([CX+h+R_*math.sin(a),CY-R_*math.cos(a)]),np.array([math.cos(a),math.sin(a)])
# ---- mesh helpers -> (tris Nx3x3, normals Nx3x3)
def lathe(prof,n=28,sx=1.,sy=1.):
    p=np.array(prof,float);a=np.linspace(0,2*np.pi,n+1);d=np.gradient(p,axis=0)
    P=np.stack([p[:,0,None]*np.cos(a)*sx,p[:,0,None]*np.sin(a)*sy,np.repeat(p[:,1,None],n+1,1)],-1)
    N=np.stack([d[:,1,None]*np.cos(a)/sx,d[:,1,None]*np.sin(a)/sy,np.repeat(-d[:,0,None],n+1,1)],-1);N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9
    return quads(P,N)
def quads(P,N):
    a,b,c,d=P[:-1,:-1],P[:-1,1:],P[1:,1:],P[1:,:-1];na,nb,nc,nd=N[:-1,:-1],N[:-1,1:],N[1:,1:],N[1:,:-1]
    v=np.concatenate([np.stack([a,b,c],-2).reshape(-1,3,3),np.stack([a,c,d],-2).reshape(-1,3,3)]);n=np.concatenate([np.stack([na,nb,nc],-2).reshape(-1,3,3),np.stack([na,nc,nd],-2).reshape(-1,3,3)])
    k=np.linalg.norm(np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]),axis=1)>1e-9;return v[k],n[k]
def ell(r,n=20,cut=None):
    t=np.linspace(-np.pi/2 if cut is None else cut,np.pi/2,n//2+1);prof=[(max(np.cos(a),1e-4),np.sin(a)) for a in t];v,_=lathe(prof,n);nr=v/np.linalg.norm(v,axis=-1,keepdims=True)
    r=np.array(r,float);w=nr/r;return v*r,w/np.linalg.norm(w,axis=-1,keepdims=True)
def limb(a,b,ra,rb,n=14):
    """tapered capsule from a to b"""
    a,b=np.array(a,float),np.array(b,float);L=np.linalg.norm(b-a);z=(b-a)/L;x=np.cross([0,1,0] if abs(z[1])<.9 else [1,0,0],z);x/=np.linalg.norm(x);y=np.cross(z,x)
    t=np.linspace(np.pi/2,0,5);pr=[(ra*math.cos(q)+1e-5,-ra*math.sin(q)) for q in t]+[(rb*math.cos(q)+1e-5,L+rb*math.sin(q)) for q in t[::-1]]
    v,nn=lathe(pr,n);M=np.stack([x,y,z],0);return v@M+a,nn@M
def rot(ax,a):
    c,s=math.cos(a),math.sin(a);return {'x':np.array([[1,0,0],[0,c,-s],[0,s,c]]),'y':np.array([[c,0,s],[0,1,0],[-s,0,c]]),'z':np.array([[c,-s,0],[s,c,0],[0,0,1]])}[ax]
def mv(m,M=np.eye(3),o=(0,0,0)):return m[0]@M.T+np.array(o),m[1]@M.T
sm=lambda x:(lambda x:x*x*(3-2*x))(min(max(x,0.),1.))
# material ids
COAT,TROU,SHOE,SKIN,HAIR,SCARF=4,5,6,7,8,9
COATM=lathe([(1e-4,1.455),(.05,1.452),(.115,1.42),(.165,1.36),(.183,1.26),(.178,1.10),(.186,.95),(.218,.78),(.262,.60),(.268,.585),(.255,.58),(.20,.62),(1e-4,.66)],32,1.05,.86)
HEAD=ell((.118,.112,.135),24);HAIRM=ell((.134,.131,.142),24,-.15);BUN=ell((.062,.062,.058),14);SCF=lathe([(.05,-.05),(.102,-.045),(.118,-.01),(.112,.035),(.07,.05)],22);SHOEM=ell((.125,.050,.052),14,-.5)
def pose(t,look=None):
    """triangles, normals, materials at time t"""
    s=S0+V0*t;ph=(t*STEPS/T/2)%1.0;step=V0*T/STEPS;stride=2*step
    (px,py),d=path(s);hd=math.atan2(d[1],d[0]);RZ=rot('z',hd)   # local x = forward, y = left
    bob=.018*math.cos(4*math.pi*ph)-.012;hip=.845+bob;lean=.055
    out=[];add=lambda m,k:out.append((m[0],m[1],np.full(len(m[0]),k,np.int32)))
    duty=.58
    for side,off in((1,0.),(-1,.5)):
        q=(ph+off)%1.0
        # planted foot is fixed on the ground: solve it on the path itself, so it never slides
        if q<duty:
            sc=s+(duty/2-q)*stride;h=0.;pit=-.30*(1-sm(q/.10)) + .75*sm((q-duty*.72)/(duty*.28));lift=.085*sm((q-duty*.72)/(duty*.28))
        else:
            u=(q-duty)/(1-duty);a=-duty/2*stride;b=duty/2*stride;e=sm(u);sc=s+a+(b-a)*e;h=.11*math.sin(math.pi*u)**1.2;pit=.75*(1-sm(u*1.5))-.30*sm((u-.55)/.45);lift=.085*(1-sm(u*1.4))
        (fx,fy),fd=path(sc);nn=np.array([-fd[1],fd[0]]);foot=np.array([fx+nn[0]*side*.082,fy+nn[1]*side*.082,.075+h+lift]);fh=math.atan2(fd[1],fd[0])
        hipP=np.array([px,py,hip])+RZ@np.array([0,side*.078,0]);dv=foot-hipP;D=np.linalg.norm(dv);l1,l2=.415,.405;D=min(D,l1+l2-.002);foot2=hipP+dv/np.linalg.norm(dv)*D
        ca=(l1*l1+D*D-l2*l2)/(2*l1*D);aa=math.acos(max(-1,min(1,ca)));z=dv/np.linalg.norm(dv);fw=RZ@np.array([1.,0,0]);pr=fw-z*np.dot(fw,z);pr/=np.linalg.norm(pr);knee=hipP+z*l1*math.cos(aa)+pr*l1*math.sin(aa)
        add(limb(hipP,knee,.078,.062),TROU);add(limb(knee,foot2,.062,.050),TROU)
        Rf=rot('z',fh)@rot('y',pit);add(mv(SHOEM,Rf,foot2+Rf@np.array([.055,0,-.028])),SHOE)
        # opposite arm
        sw=-math.cos(2*math.pi*(ph+off-.02))*-.46;sh=np.array([.0,side*.178,1.335+bob]);up=rot('y',-sw*.8+.05)@np.array([0,side*.035,-.27]);el=sh+up;fo=rot('y',-sw*1.0-.42)@np.array([0,-side*.004,-.245]);ha=el+fo
        W=lambda p:np.array([px,py,0])+RZ@p
        add(limb(W(sh),W(el),.062,.053),COAT);add(limb(W(el),W(ha),.053,.044),COAT);add(mv(ell((.040,.034,.046),12),RZ,W(ha+(ha-el)*.14)),SKIN)
    base=np.array([px,py,bob]);tw=.07*math.sin(2*math.pi*ph)
    add(mv(COATM,RZ@rot('z',tw)@rot('y',lean),base),COAT)
    neck=np.array([lean*1.42,0,1.445]);HB=np.array([px,py,0])+RZ@(neck+np.array([.01,0,.165+bob]))
    if look is None:look=np.array([-.2,1.4,5.2])
    v=np.array(look)-HB;yaw=math.atan2(v[1],v[0])-hd;yaw=(yaw+math.pi)%(2*math.pi)-math.pi;w=math.exp(-(abs(yaw)/2.2)**4);yaw=max(-1.0,min(1.0,yaw))*w;pit=max(.0,min(.62,math.atan2(v[2],math.hypot(v[0],v[1]))*.62))*(.45+.55*w)
    Rh=RZ@rot('z',yaw)@rot('y',-pit)
    add(mv(limb((0,0,0),(0,0,.09),.05,.05),np.eye(3),np.array([px,py,bob])+RZ@(neck-np.array([0,0,.02]))),SKIN)
    add(mv(HEAD,Rh,HB),SKIN);add(mv(HAIRM,Rh@rot('y',-.55),HB+Rh@np.array([-.012,0,.014])),HAIR);add(mv(BUN,Rh,HB+Rh@np.array([-.125,0,.085])),HAIR);add(mv(ell((.020,.018,.022),10),Rh,HB+Rh@np.array([.118,0,-.012])),SKIN)
    add(mv(SCF,RZ@rot('y',lean),np.array([px,py,bob])+RZ@(neck+np.array([.0,0,.03]))),SCARF)
    fl=.045*math.sin(2*math.pi*ph+.6)+.05;Q=lambda p:np.array([px,py,bob])+RZ@np.array(p)
    pts=[(-.06,-.10,1.47),(-.155,-.115,1.40),(-.20-fl*.4,-.12,1.28),(-.215-fl,-.125,1.14),(-.20-fl*1.7,-.13,1.02)]
    for i in range(4):add(limb(Q(pts[i]),Q(pts[i+1]),.040-.002*i,.039-.002*i,10),SCARF)
    return np.concatenate([o[0] for o in out]),np.concatenate([o[1] for o in out]),np.concatenate([o[2] for o in out])
