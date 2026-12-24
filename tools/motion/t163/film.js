import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t163 Der Fehler läuft dir nach: ein kaputter Krug mit Gesicht will nicht versteckt werden (Teppich, Schrank, Kopf). Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t162, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const RUG=1.3,OUT=2.55,GRAB=3.35,SLAM=4.1,POP=4.65,BONK=5.15,ENT=5.45,WAVE=6.45,ASK=7.1,TURN=7.95,GRN=8.7,JMP=9.35,LND=9.95,CLAP=10.6,END=11.15;
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.localClippingEnabled=true;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-7,near:1,far:60});key.position.set(-5,8,19);key.target.position.set(0,0,0);scene.add(key,key.target);
const hemi=new THREE.HemisphereLight(0xffffff,0xdfe8f2,2.0);scene.add(hemi);const rim=new THREE.DirectionalLight(0xffffff,1.1);rim.position.set(8,7,-9);scene.add(rim);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.62,metalness:0,...o});
const SPH=new THREE.SphereGeometry(1,36,26),CYL=new THREE.CylinderGeometry(1,1,1,22,1,true),INK=new THREE.MeshBasicMaterial({color:NB});
const mesh=(g,m,p=scene)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const sph=(m,p,s,q)=>{const o=mesh(SPH,m,p);o.scale.set(...s);o.position.set(...q);return o};
const cyl=(m,p,r1,r2,h,y)=>{const o=mesh(new THREE.CylinderGeometry(r1,r2,h,40),m,p);o.position.y=y;return o};
const floorX=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.ShadowMaterial({color:NB,opacity:.3}));floorX.rotation.x=-Math.PI/2;floorX.receiveShadow=true;floorX.visible=false;scene.add(floorX);
const UP=v(0,1,0);
function limb(r,mat,r2=r,par=scene){const g=new THREE.Group();par.add(g);const a=mesh(SPH,mat,g),b=mesh(SPH,mat,g),k=mesh(SPH,mat,g),c1=mesh(CYL,mat,g),c2=mesh(CYL,mat,g);const put=(c,p,q,rr)=>{const d=q.clone().sub(p),l=d.length()||.001;c.position.copy(p).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(UP,d.divideScalar(l));c.scale.set(rr,l,rr)};
 return{g,set(p,q,l1,l2,bend,sc=1){const d=q.clone().sub(p);let L=d.length();const mx=(l1+l2)*.999;if(L>mx){d.multiplyScalar(mx/L);q=p.clone().add(d);L=mx}const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),u=d.clone().normalize();const bb=bend.clone().addScaledVector(u,-bend.dot(u)).normalize();const j=p.clone().addScaledVector(u,x).addScaledVector(bb,h);
  a.position.copy(p);a.scale.setScalar(r*sc);k.position.copy(j);k.scale.setScalar(r*sc);b.position.copy(q);b.scale.setScalar(r2*sc);put(c1,p,j,r*sc);put(c2,j,q,(r+r2)/2*sc);return q}}}
function face(par,r,sp,sz,ey=.05){const E=[],B=[];for(const s of[-1,1]){const w=mesh(SPH,new THREE.MeshBasicMaterial({color:0xffffff}),par);w.scale.set(sz,sz*1.12,sz*.45);w.position.set(s*sp,ey,r);const p=mesh(SPH,INK,par);p.scale.set(sz*.5,sz*.56,sz*.3);p.position.set(s*sp,ey,r+sz*.32);E.push([w,p]);const b=mesh(new THREE.CapsuleGeometry(sz*.17,sz*1.3,4,10),INK,par);b.position.set(s*sp,ey+sz*1.7,r+sz*.2);b.rotation.z=Math.PI/2;B.push(b);[w,p,b].forEach(o=>{o.castShadow=o.receiveShadow=false})}
 const mo=mesh(new THREE.TorusGeometry(sz*.8,sz*.15,8,20,Math.PI),INK,par);mo.castShadow=false;mo.position.set(0,-sz*1.75,r+sz*.38);const oh=mesh(SPH,INK,par);oh.castShadow=false;oh.position.set(0,ey-sz*1.9,r+sz*.1);
 return o=>{E.forEach(([w,p],i)=>{const s=i?1:-1,bl=o.blink??1,bg=o.big??1;w.scale.set(sz*bg,sz*1.12*bl*bg,sz*.45);p.scale.y=sz*.56*bl;p.position.x=s*sp+(o.lx||0)*sz*.42;p.position.y=ey+(o.ly||0)*sz*.45});B.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=Math.PI/2+s*(o.brow||0);b.position.y=ey+sz*(1.7+(o.up||0))});const m=o.mouth??-1;mo.rotation.z=m>0?Math.PI:0;mo.scale.set(1,Math.max(.12,Math.abs(m)),1);mo.position.y=ey-sz*(m>0?1.45:2);mo.visible=!o.oh;oh.visible=!!o.oh;oh.scale.set(sz*.42,sz*.55*(o.oh||1),sz*.3)}}


const box=(m,p,w,h,d,x,y,z,r=.05)=>{const o=mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)),m,p);o.position.set(x,y,z);return o};
// Person
function mkMan(o){const g=new THREE.Group();scene.add(g);g.scale.setScalar(.6);const SK=M(AP,{emissive:AP,emissiveIntensity:.12}),SH=M(o.shirt),PA=M(o.pants),HA=M(o.hair),SO=M(o.shoe);
 const ll=limb(.27,PA,.25,g),lr=limb(.27,PA,.25,g),al=limb(.2,SH,.18,g),ar=limb(.2,SH,.18,g),sl=sph(SO,g,[.29,.2,.46],[0,0,0]),sr=sph(SO,g,[.29,.2,.46],[0,0,0]),HL=sph(SK,g,[.25,.25,.25],[0,0,0]),HR=sph(SK,g,[.25,.25,.25],[0,0,0]);
 const tor=new THREE.Group();g.add(tor);const b=mesh(new THREE.CapsuleGeometry(.6,.75,10,28),SH,tor);b.position.y=.78;sph(PA,tor,[.64,.46,.63],[0,.24,0]);const apr=new THREE.Group();tor.add(apr);{const a=mesh(new THREE.CylinderGeometry(.63,.74,.75,40),SH,apr);a.position.set(0,.36,0);for(const q of[-.27,.27]){const p=box(M(o.trim),apr,.3,.26,.06,q,.28,.7,.04);p.rotation.x=-.12}box(M(o.trim),apr,.26,.13,.05,.27,1.0,.58,.03);const vn=mesh(new THREE.ConeGeometry(.24,.34,3),SK,apr);vn.scale.z=.25;vn.rotation.set(-.28,0,Math.PI);vn.position.set(0,1.27,.52);
 if(o.steth){const st=M(S1);const r=mesh(new THREE.TorusGeometry(.3,.05,10,30,Math.PI),st,apr);r.position.set(0,1.12,.6);r.rotation.set(-.12,0,Math.PI);sph(M(S3),apr,[.13,.13,.07],[0,.78,.7])}}
 const head=new THREE.Group();g.add(head);sph(SK,head,[.74,.76,.72],[0,0,0]);for(const s of[-1,1])sph(SK,head,[.12,.17,.14],[s*.73,-.05,0]);sph(SK,head,[.12,.11,.13],[0,-.12,.72]);
 {const c=mesh(new THREE.SphereGeometry(.8,36,20,0,7,0,1.2),HA,head);c.rotation.x=-.45;c.position.y=.03;if(o.bun){sph(HA,head,[.3,.28,.3],[0,o.cap?.1:.92,o.cap?-.85:-.3]);sph(HA,head,[.2,.42,.2],[0,-.3,-.72])}else if(!o.cap)for(const[x,r]of[[-.25,.2],[.05,.26],[.32,.18]])sph(HA,head,[r,r*.8,r],[x,.72,.2]);}
 const f=face(head,.63,.26,.17);
 
 const cap=new THREE.Group();head.add(cap);if(o.cap){const cm=M(BL);const c=mesh(new THREE.SphereGeometry(.85,36,18,0,7,0,1.25),cm,cap);c.position.y=.1;c.rotation.x=-.12;const r=sph(cm,cap,[.5,.06,.42],[0,.34,.82]);r.rotation.x=.12}
 return{g,head,HL,HR,cap,ap:apr,set(p){const hip=v(0,p.hip-(p.hit||0)*.35,p.hz||0),FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);const kb=v(0,p.sit*1.2,1);
  ll.set(hip.clone().add(v(-.27,.02,0)),FL.clone().add(v(0,.18,-.1)),.84,.8,kb);lr.set(hip.clone().add(v(.27,.02,0)),FR.clone().add(v(0,.18,-.1)),.84,.8,kb);const lean=p.lean||0,roll=p.roll||0;tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,roll);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(roll),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62-(p.hit||0)*.15).add(v(0,0,.06));head.rotation.set(...p.head);const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.78,.78,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.78,.78,v(1,-.7,-.3)));f(p.f)}}}
const mixP=(a,b,k)=>{const o={};for(const q in a){o[q]=q=='f'?(k<.5?a.f:b.f):Array.isArray(a[q])?a[q].map((x,i)=>mix(x,b[q][i],k)):mix(a[q],b[q],k)}return o};






const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k)),F=o=>({mouth:.8,lx:0,ly:0,up:.3,...o});
const smo=(fn,t,ts=[-.05,-.025,0,.025,.05])=>{const R=ts.map(d=>fn(Math.max(0,t+d))),o={...R[2]},P={...R[2].P};for(const q in P){if(q=='f')continue;P[q]=Array.isArray(P[q])?P[q].map((_,i)=>R.reduce((s,r)=>s+r.P[q][i],0)/ts.length):R.reduce((s,r)=>s+(r.P[q]||0),0)/ts.length}for(const q of o.avg||[])o[q]=R.reduce((s,r)=>s+r[q],0)/ts.length;o.P=P;return o};
const hash=(i,k)=>Math.abs(Math.sin(i*12.9898+k*78.233)*43758.5453)%1;


const mkG=(p=scene)=>{const g=new THREE.Group();p.add(g);return g};
// Werkstatt
{const wm=M(CM,{roughness:.95});wm.color.multiplyScalar(.86);box(wm,scene,14,3.75,.2,0,1.875,-1.35,.005);box(M(WH),scene,14,.35,2.8,0,-.175,.1,.02);box(M(AP),scene,14,.14,.05,0,.07,-1.22,.01)}
// Fenster links
{box(M(WH),scene,1.25,.95,.06,-1.85,2.98,-1.22,.03);box(M(0xa9c0ff),scene,1.07,.77,.07,-1.85,2.98,-1.2,.02);box(M(WH),scene,.06,.8,.08,-1.85,2.98,-1.19,.01);sph(M(YE),scene,[.17,.17,.03],[-1.55,3.12,-1.16])}
// Teppich
const RG=mkG();RG.position.set(2.2,.02,.45);{box(M(BL),RG,1.6,.05,1.35,-.8,.02,0,.02);box(M(WH),RG,1.3,.055,1.05,-.8,.022,0,.02);box(M(BL),RG,1.06,.06,.82,-.8,.024,0,.02);for(let i=0;i<9;i++)box(M(YE),RG,.09,.03,.05,-1.63,.015,-.56+i*.14,.01)}
const BMP=sph(M(BL),scene,[.4,.3,.42],[1.4,0,.45]);
// Schrank mit Tür und Deckel
const CB=mkG();CB.position.set(-1.92,0,-.35);box(M(BD),CB,1.12,1.95,.95,0,1.07,0,.05);box(M(S1),CB,.92,1.72,.03,0,1.07,.47,.01);box(M(AP),CB,.92,.05,.06,0,1.15,.49,.01);for(const x of[-.42,.42])box(M(YE),CB,.12,.14,.7,x,.07,0,.02);
const DO=mkG(CB);DO.position.set(-.53,1.07,.5);box(M(BL),DO,1.06,1.82,.08,.53,0,0,.03);box(M(0x7a94ff),DO,.76,.62,.03,.53,.42,.045,.02);box(M(0x7a94ff),DO,.76,.62,.03,.53,-.42,.045,.02);sph(M(YE),DO,[.06,.06,.06],[.93,0,.09]);
const LI=mkG(CB);LI.position.set(-.58,2.05,0);box(M(YE),LI,1.18,.09,1.0,.58,.045,0,.03);
// Krug
const LPT=[[0,0],[.2,0],[.29,.1],[.33,.26],[.29,.42],[.19,.54],[.17,.62],[.23,.7],[.2,.7],[.14,.62]].map(p=>new THREE.Vector2(...p));
const LG0=new THREE.LatheGeometry(new THREE.SplineCurve(LPT).getPoints(40),44);
const hnd=(m,p)=>{const o=mesh(new THREE.TorusGeometry(.15,.045,12,26,Math.PI*1.15),m,p);o.scale.y=1.15;return o};
const plast=(p,x,y,z,ry,rz,c=WH)=>{const g=mkG(p);g.position.set(x,y,z);g.rotation.set(0,ry,rz);for(const a of[.78,-.78]){const o=box(M(c),g,.2,.065,.02,0,0,0,.01);o.rotation.z=a}return g};
function mkJug(col,k=1){const g=mkG(),m=M(col,{roughness:.4,side:THREE.DoubleSide}),bd=mkG(g);mesh(LG0,m,bd);const inn=mesh(new THREE.CylinderGeometry(.165,.165,.01,30),M(S1),bd);inn.position.y=.655;const fc=mkG(bd);fc.position.set(0,.33,0);const f=face(fc,.285,.115,.075,.02);
 const LM=M(BD),ll=limb(.045,LM,.045,g),lr=limb(.045,LM,.045,g),al=limb(.04,m,.04,g),ar=limb(.04,m,.04,g),SO=M(WH),sl=sph(SO,g,[.085,.05,.12],[0,0,0]),sr=sph(SO,g,[.085,.05,.12],[0,0,0]),HL=sph(SO,g,[.065,.065,.065],[0,0,0]),HR=sph(SO,g,[.065,.065,.065],[0,0,0]);
 // Sprung
 const cr=mkG(bd);{const q=[[.1,.67],[.16,.6],[.08,.55],[.17,.47]];for(let i=0;i<3;i++){const A=q[i],B=q[i+1],r=y=>.02+(y>.6?.19:y>.53?.2:.25),p=v(A[0],A[1],Math.sqrt(Math.max(.001,r(A[1])**2-A[0]**2))),n=v(B[0],B[1],Math.sqrt(Math.max(.001,r(B[1])**2-B[0]**2)));const o=mesh(CYL,INK,cr),d=n.clone().sub(p),l=d.length();o.position.copy(p).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP,d.divideScalar(l));o.scale.set(.014,l*1.1,.014);o.castShadow=false}}
 return{g,m,bd,cr,HL,HR,set(p){bd.position.set(0,p.hip,0);bd.scale.set(1+.2*(p.sq||0),1-.28*(p.sq||0),1+.2*(p.sq||0));bd.rotation.set(0,0,p.roll||0);const FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);ll.set(v(-.13,p.hip+.03,0),FL.clone().add(v(0,.04,-.02)),.1,.1,v(-.3,0,1));lr.set(v(.13,p.hip+.03,0),FR.clone().add(v(0,.04,-.02)),.1,.1,v(.3,0,1));
  HL.position.copy(al.set(v(-.3,p.hip+.33,.05),v(...p.hl),.2,.2,v(-1,-.5,.1)));HR.position.copy(ar.set(v(.3,p.hip+.33,.05),v(...p.hr),.2,.2,v(1,-.5,.1)));f(p.f)}}}
const J=mkJug(YE),HN=mkG();const HM=J.m;hnd(HM,HN);const PL=plast(J.bd,.13,.56,.215,.4,.2);const PL2=plast(J.bd,.31,.5,.1,1.2,.1);
// Drehregal: vorne perfekt, hinten geflickt
const SH=mkG();SH.position.set(.42,3.02,-.72);box(M(BL),SH,2.3,1.06,.07,0,.02,0,.04);for(const s of[1,-1]){box(M(WH),SH,2.3,.07,.42,0,-.46,s*.22,.02);}
for(let i=0;i<4;i++){const c=[WH,0xa9c0ff,WH,0xa9c0ff][i],o=mesh(LG0,M(c,{roughness:.35,side:THREE.DoubleSide}),SH);o.scale.setScalar(1.05);o.position.set(-.84+i*.56,-.43,.23);if(i%2){o.scale.set(.85,1.15,.85)}}
const PJ=[];for(const[i,c]of[[0,WH],[1,0x8fa6ff],[2,WH]]){const g=mkG(SH);g.position.set(.84-[0,.52,1.68][i],-.43,-.23);g.rotation.y=Math.PI;const m=M(c,{roughness:.4,side:THREE.DoubleSide});mesh(LG0,m,g);const h=hnd(m,g);h.position.set(.31,.38,0);h.rotation.z=-Math.PI/2-.2;const fc=mkG(g);fc.position.set(0,.3,0);const f=face(fc,.285,.115,.075,.02);plast(g,.12,.56,.2,.3,.2,i==0?BL:WH);plast(g,-.2,.17,.24,-.6,.4,i==0?YE:WH);if(i==2)plast(g,.24,.2,.22,.7,0,WH);PJ.push([g,f])}
// Leute mit hellen Handschuhen
const ms=.6,Y=mkMan({shirt:BL,trim:0xffffff,pants:0xffffff,hair:S1,shoe:YE,bun:1}),K=mkMan({shirt:0xffffff,trim:YE,pants:BD,hair:S3,shoe:BL});for(const p of[Y,K]){p.g.scale.setScalar(ms);p.HL.material=p.HR.material=M(WH,{emissive:0xffffff,emissiveIntensity:.1})}
{const m=M(S3);sph(m,K.head,[.2,.09,.08],[-.14,-.27,.7]);sph(m,K.head,[.2,.09,.08],[.14,-.27,.7])}
// kleiner Krug hinter dem Kollegen
const TJ=mkJug(0xa9c0ff);TJ.cr.visible=true;const TH=mkG();hnd(TJ.m,TH);
const DR=[...Array(80)].map(()=>{const o=mesh(SPH,M(WH));o.castShadow=false;o.visible=false;return o}),NO=[...Array(3)].map(()=>{const g=mkG(),m=M(BD);sph(m,g,[.075,.06,.05],[0,0,0]);box(m,g,.025,.26,.025,.06,.13,0,.01);box(m,g,.1,.05,.025,.1,.24,0,.01);return g});
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1,to3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k)),W2=(m,x,y,z)=>m.g.localToWorld(v(x,y,z)),arc=(a,b,u,h)=>{const p=a.clone().lerp(b,u);p.y+=hopv(u,h);return p};
const step=(P,t,k,w=22,l=.45,h=.3)=>{const r=Math.sin(t*w),c=Math.cos(t*w);P.FL=[P.FL[0],P.FL[1]+h*Math.max(0,c)*k,P.FL[2]+l*r*k];P.FR=[P.FR[0],P.FR[1]+h*Math.max(0,-c)*k,P.FR[2]-l*r*k]};
const ID=(t,o)=>({sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[-.02,0,0],lean:0,roll:0,hit:0,f:F({mouth:.8,up:.4,lx:0,blink:bl(t,o)})});
const X1=-.25,X2=-.78,KX=1.12;
function yP(t){const P=ID(t,0);let x=X1,yaw=0,y=0;
 if(t<.95){const l=Math.sin(t*9);P.head=[-.05,.5*l,0];P.f=F({mouth:-.6,lx:.9*l,ly:t<.18?.8:0,up:.95,brow:-.3,big:1.2});P.hl=[-.45,2.95,1.0];P.hr=[.45,2.95,1.0]}
 else if(t<1.65){const k=ss(.95,1.12,t),o=ss(1.38,1.6,t);yaw=mix(0,.8,k)*(1-o);x=X1+.3*k*(1-o);P.FR=to3(P.FR,[.36,.55,1.35],ss(1.05,RUG-.05,t)*(1-ss(RUG+.05,1.5,t)));P.lean=-.12*k*(1-o);P.f=F({mouth:.1,lx:.4,ly:.7,up:.3,brow:.25});P.hl=[-1.1,2.2,.3];P.hr=[1.1,2.2,.3]}
 else if(t<2.95){const w=Math.sin(t*8);yaw=-.25;P.hl=[-.42,1.45,-.75];P.hr=[.42,1.45,-.75];P.head=[-.18,-.25+.1*w,.06*w];P.f=F({oh:.5,up:.75,lx:-.7,ly:-.7,blink:bl(t,.4)});P.hip=1.6+.03*Math.abs(w)}
 if(t>=2.95){P.f=F({oh:1,up:1.1,big:1.35,lx:.5,ly:.9});P.head=[.2,.35,0];y=hopv(cl((t-2.95)/.22),.14);P.hl=[-1.05,2.5,.5];P.hr=[1.05,2.5,.5]}
 if(t>=GRAB-.1){const g=ss(GRAB-.1,GRAB+.05,t),c=ss(GRAB+.05,GRAB+.2,t),m=ss(GRAB+.1,3.78,t);P.hip=mix(1.6,1.1,g*(1-c));P.lean=.35*g*(1-c);yaw=mix(.2,-.75,m);x=mix(X1,X2,m);step(P,t,m>0&&m<1?1:0,24,.45,.25);P.hl=to3([-1.05,2.5,.5],[-.4,mix(1.2,2.1,c),1.05],g);P.hr=to3([1.05,2.5,.5],[.4,mix(1.2,2.1,c),1.05],g);P.head=[.1,0,0];P.f=F({mouth:-.3,up:.5,lx:-.4,ly:.3,brow:.2})}
 if(t>=3.78){const r=ss(3.78,3.9,t),q=ss(3.95,SLAM,t),d=ss(4.2,4.45,t);P.hl=to3([-.4,2.1,1.05],[-.7,2.2,1.4],r);P.hr=to3([.4,2.1,1.05],[-.1,2.2,1.45],r);P.hr=to3(P.hr,[-.5,2.3,1.35],q);P.hl=to3(P.hl,[-1.0,2.2,1.1],q);yaw=mix(-.75,.1,d);P.head=[0,0,0];P.hl=to3(P.hl,[-1.35,2.35,-.1],d);P.hr=to3(P.hr,[.95,1.75,-.1],d);P.roll=.09*d;P.f=t<4.25?F({mouth:.1,brow:.35,lx:-.5,up:.2}):F({mouth:1,up:.45,lx:.2,blink:t<4.6?.12:1});}
 if(t>POP-.02){P.f=F({mouth:.1,lx:-.5,ly:-.8,up:.9,big:1.15});P.head=[-.15,-.2,0]}
 if(t>BONK){P.hit=.9*Math.max(0,bump(t,BONK,.4));P.head=[0,.1,0];P.roll=0;P.hl=[-.95,1.9,.5];P.hr=[.95,1.9,.5];yaw=.12;P.f=t<BONK+.35?F({mouth:-.8,up:0,brow:.4,blink:.12}):t<ENT+.35?F({mouth:-.25,lx:0,ly:-.95,up:.9,big:1.1}):F({mouth:1,lx:.75,ly:0,up:.9,brow:-.25,big:1.2,blink:bl(t,.35)});const s=ss(ENT+.3,ENT+.6,t);yaw=mix(.12,.45,s);P.hl=to3(P.hl,[-.95,1.6,-.4],s);P.hr=to3(P.hr,[.75,2.9+.12*Math.sin(t*14)*(1-ss(6.2,6.4,t)),.8],s);P.hr=to3(P.hr,[.95,1.6,.3],ss(6.3,6.6,t));if(t>WAVE-.05&&t<ASK)P.f=F({mouth:t<6.7?.6:-.3,lx:.2,ly:-.9,up:.95,brow:-.35,big:1.15})}
 if(t>ASK){const u=ss(ASK,ASK+.22,t),d=ss(ASK+.25,ASK+.6,t);yaw=.45;P.hl=to3([-.95,1.6,-.4],[-.38,4.5,.35],u);P.hr=to3([.95,1.6,.3],[.38,4.5,.35],u);P.hl=to3(P.hl,[-.38,2.15,1.15],d);P.hr=to3(P.hr,[.38,2.15,1.15],d);P.head=[.05*d,0,0];const sp=t>ASK+.35&&t<7.95;P.f=F({mouth:-.15,oh:sp&&Math.sin(t*17)>-.2?.6:0,lx:.7,ly:-.1,up:.75,brow:-.35,blink:bl(t,.2)})}
 if(t>TURN+.15){P.head=[-.3,.1,0];P.f=F({oh:t<8.55?.9:0,mouth:1,lx:.4,ly:-.8,up:1,big:1.3})}
 if(t>8.5){P.head=[0,.1,0];P.f=F({mouth:.9,lx:.5,ly:.7,up:.7,blink:bl(t,.2)})}
 if(t>JMP-.05){const r=ss(JMP-.05,JMP+.12,t),d=ss(JMP+.3,JMP+.6,t);P.hl=to3([-.38,2.15,1.15],[-.6,3.4,1.0],r);P.hr=to3([.38,2.15,1.15],[.6,3.4,1.0],r);P.hl=to3(P.hl,[-.95,1.9,.5],d);P.hr=to3(P.hr,[.95,2.0,.6],d);P.head=[-.3*(1-ss(10.2,10.4,t)),.1,0];P.f=F({mouth:1,lx:.4,ly:-.6*(1-ss(10.2,10.4,t)),up:.7,blink:bl(t,.2)});
  const c=ss(CLAP-.35,CLAP-.05,t)*(1-ss(CLAP+.2,CLAP+.45,t));x=mix(X2,-.28,ss(10.15,CLAP-.05,t));P.hr=to3(P.hr,[1.0,3.75,.55],c)}
 if(t>END){const w=Math.sin(t*7.5);yaw=mix(.45,.15,ss(END,END+.3,t));P.roll=.05*w;P.head=[-.04,.1,.07*w];P.hl=to3([-.95,1.9,.5],[-1.2,3.2+.25*w,.5],ss(END+.2,END+.5,t)*(1-ss(12.6,12.9,t)));P.f=F({mouth:1,lx:.1,up:.5,blink:bl(t,.2)});if(t>12.95){P.f=F({mouth:1,lx:.9,ly:-.4,up:.8,blink:bl(t,.2)});P.head=[-.04,.4,0]}}
 return{P,pos:[x,y,.35],rot:0,yaw}}
function kP(t){const P=ID(t,1);let x=mix(3.6,KX,eio((t-ENT)/.75)),yaw=-.75,y=0;const mv=ss(ENT,ENT+.05,t)*(1-ss(ENT+.62,ENT+.75,t));step(P,t,mv,17,.5,.28);P.f=F({mouth:.8,lx:-.6,up:.4,blink:bl(t,1)});
 if(t<ENT+.8){P.hl=[-.85,2.9+.2*Math.sin(t*16),.8]}else{const s=ss(ENT+.8,ENT+1,t);P.hl=to3([-.85,2.9,.8],[-.85,1.7,.6],s);P.f=F({mouth:.05,lx:-.5,ly:t<6.45?-.35:-.5,up:.75,big:1.1,blink:Math.abs(t-6.38)<.05||Math.abs(t-6.92)<.05?.1:1});P.head=[-.05,0,.12*ss(6.5,6.75,t)*(1-ss(7.6,7.8,t))]}
 if(t>7.5)P.f=F({mouth:.5,lx:-.6,ly:.2,up:.5,blink:bl(t,1)});
 if(t>TURN-.3){const a=ss(TURN-.25,TURN-.02,t),b=ss(TURN,TURN+.25,t),d=ss(8.3,8.5,t);P.hr=to3(P.hr,[1.0,4.35,-.1],a*(1-d));P.hr=to3(P.hr,[-.1,4.35,.2],b*(1-d));P.f=F({mouth:1,lx:-.6,ly:-.1,up:.6,blink:bl(t,1)});yaw=mix(-.75,-.35,a*(1-d))}
 if(t>8.45){const a=ss(8.45,GRN-.03,t)*(1-ss(GRN+.15,GRN+.45,t));P.hl=to3([-.85,1.7,.6],[-.55,2.35,1.75],a);P.hr=to3([.85,1.7,.6],[-.1,2.4,1.8],a);P.lean=.15*a;x=KX-.28*a;P.f=F({mouth:1,lx:-.6,ly:t<9.2?.3:-.5,up:.5,blink:bl(t,1)});if(t>JMP){P.head=[-.3*(1-ss(10.2,10.4,t)),.2,0]}}
 if(t>10.1){const c=ss(CLAP-.35,CLAP-.05,t)*(1-ss(CLAP+.2,CLAP+.45,t));x=mix(KX,.98,ss(10.15,CLAP-.05,t));P.hl=to3([-.85,1.7,.6],[-1.0,3.75,.55],c);P.f=F({mouth:1,lx:-.5,up:.5,blink:bl(t,1)})}
 if(t>END){const w=Math.sin(t*7.5+.4);yaw=mix(-.75,-.12,ss(END,END+.3,t));P.roll=.05*w;P.head=[-.04,0,.07*w];P.hr=to3([.85,1.7,.6],[1.2,3.2-.25*w,.5],ss(END+.2,END+.5,t)*(1-ss(12.6,12.9,t)));P.f=F({mouth:1,lx:-.1,up:.5,blink:bl(t,1)});if(t>13.3){const s=ss(13.3,13.5,t);P.f=F({mouth:.7,lx:-.8,ly:-.1,up:.9,big:1.05,blink:bl(t,1)});P.hl=to3(P.hl,[-1.25,2.3,.8],s);P.hr=to3(P.hr,[1.25,2.3,.8],s);P.head=[0,0,.12*s]}}
 return{P,pos:[x,y,.35],rot:0,yaw}}
// Krug: pos wird in pose gesetzt
const jb=(t,o=0)=>({hip:.17,sq:0,roll:0,FL:[-.13,.05,.04],FR:[.13,.05,.04],hl:[-.42,.3,.12],hr:[.42,.3,.12],f:F({mouth:.7,up:.5,lx:-.3,ly:-.6,blink:bl(t,.8+o)})});
const jstep=(P,t,k,w=30)=>{const c=Math.sin(t*w);P.FL[1]+=.09*Math.max(0,c)*k;P.FR[1]+=.09*Math.max(0,-c)*k;P.roll+=.12*c*k;P.hip+=.03*Math.abs(c)*k};
function jP(t){const P=jb(t);const wv=(a,b)=>ss(a,a+.12,t)*(1-ss(b-.12,b,t)),W=(k,s=16)=>{P.hr=to3(P.hr,[.46,.68+.1*Math.sin(t*s),.15],k)};
 if(t<1.2)W(1-ss(1.05,1.2,t));if(t>1.12&&t<1.5)P.f=F({oh:.8,up:.9,big:1.2,lx:-.4});
 if(t>OUT-.1&&t<GRAB)W(ss(2.8,2.95,t));if(t>OUT-.1&&t<2.9){jstep(P,t,1)}
 if(t>GRAB&&t<3.95)P.f=F({oh:.7,up:.9,big:1.15,lx:.3,ly:-.4});
 if(t>POP&&t<BONK){P.f=F({mouth:1,up:.9,big:1.15,lx:.5,ly:.5});P.hl=[-.45,.72,.1];P.hr=[.45,.72,.1];P.FL=[-.18,.1,.12];P.FR=[.18,.1,.12]}
 if(t>=BONK){P.sq=1.1*Math.max(0,bump(t,BONK,.4));P.hip=.08;P.FL=[-.2,.03,.24];P.FR=[.2,.03,.24];P.f=F({mouth:.8,lx:t>ENT?.8:0,ly:.2,up:.5,blink:bl(t,.8)});W(wv(WAVE,7.05),20);if(t>WAVE)P.f=F({mouth:1,lx:.8,ly:.1,up:.7,blink:bl(t,.8)})}
 if(t>ASK+.1){P.hip=.17;P.FL=[-.13,.02,.06];P.FR=[.13,.02,.06];P.f=F({mouth:t<8?.1:.8,lx:.7,ly:-.3,up:.7,big:1.1,blink:bl(t,.8)})}
 if(t>GRN-.25){P.f=t<GRN?F({mouth:.1,up:.2,blink:.12}):F({mouth:1,lx:t>10?0:.4,ly:t>10?.3:-.5,up:.6,blink:bl(t,.8)});P.sq=.8*Math.max(0,bump(t,GRN,.4))+.7*Math.max(0,bump(t,LND,.4))}
 if(t>JMP&&t<LND){P.hl=[-.45,.72,.1];P.hr=[.45,.72,.1];P.FL=[-.18,.02,.1];P.FR=[.18,.02,.1]}
 if(t>LND){const w=Math.sin(t*7.5);P.hl=[-.45,.45+.2*w,.12];P.hr=[.42,.3,.12];P.roll=.08*w;P.hip=.16+.02*Math.abs(w)}
 return{P}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);if(R[0].pos){o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.rot=R.reduce((s,r)=>s+r.rot,0)/5;o.yaw=R.reduce((s,r)=>s+r.yaw,0)/5}return o};
const cY=new THREE.Color(YE),cG=new THREE.Color(GR);
function pose(t){
 for(const[m,fn]of[[Y,yP],[K,kP]]){const o=sm(fn,t);m.g.visible=m==Y||t>ENT;m.g.position.set(...o.pos);m.g.rotation.set(0,o.yaw,o.rot);m.set(o.P);m.g.updateWorldMatrix(true,true)}
 // Teppich, Beule
 RG.rotation.z=-.5*ss(1.0,1.2,t)*(1-ss(1.36,1.48,t));
 {const u=t-1.42,x=t<2.0?1.35+.25*Math.sin(u*7):mix(1.35,.72,eio((t-2.0)/.55)),k=ss(1.36,1.5,t)*(1-ss(OUT-.12,OUT+.08,t));BMP.visible=k>.01;BMP.position.set(x+.02*Math.sin(t*40),.02,.45);BMP.scale.set(.4,.46*k*(1+.12*Math.sin(t*26)),.42)}
 // Schrank
 {const o=ss(GRAB+.2,3.7,t)*(1-ss(3.93,SLAM,t));DO.rotation.y=-1.75*o;LI.rotation.z=1.7*ss(POP-.06,POP+.06,t)*(1-ss(5.3,5.6,t))+(t>4.3&&t<POP?.1*Math.abs(Math.sin(t*30)):0);const sh=.03*bump(t,SLAM,.4)+(t>4.3&&t<POP?.015*Math.sin(t*55):0);CB.position.x=-1.92+sh;CB.scale.y=1-.06*Math.max(0,bump(t,SLAM,.3))+.05*Math.max(0,bump(t,POP,.3))}
 // Regal dreht sich
 {const k=eio((t-TURN)/.6);SH.rotation.y=Math.PI*k+.06*Math.exp(-Math.max(0,t-TURN-.6)*4)*Math.sin(Math.max(0,t-TURN-.6)*14);SH.updateWorldMatrix(true,true);PJ.forEach(([g,f],i)=>{const w=Math.sin(t*7.5+i),j=t>TURN+.6?1:0,b=Math.max(0,bump(t,LND+.03*i,.4));g.rotation.z=(t>LND?.09*w:j*.12*Math.sin(t*12+i*2)*(1-ss(9.0,9.3,t)));g.position.y=-.43+(t>LND?.03*Math.abs(w):0)+.12*b;f(F({mouth:1,lx:t>JMP&&t<END?(i==2?-.6:.6):t<JMP?-.3:0,ly:t<JMP?.7:0,up:.5,blink:bl(t,i*.7)}))})}
 // Krug
 {const o=sm(jP,t);let p=v(.55,0,.55),yaw=-.35,s=1.12,vis=true;const hold=()=>{const a=Y.HL.getWorldPosition(v()),b=Y.HR.getWorldPosition(v());return a.lerp(b,.5).add(v(0,-.4,.06))},top=()=>Y.head.getWorldPosition(v()).add(v(0,.38,0));
  if(t<1.62){const u=ss(RUG-.03,RUG+.14,t);p=v(mix(.55,1.35,u),0,.5);o.P.roll-=.5*u;if(u>0)s*=1-.35*u;vis=t<RUG+.12}
  else if(t<GRAB-.02){vis=t>OUT-.05;const e=ss(OUT-.05,OUT+.15,t);p=v(mix(.66,.42,ss(OUT,2.85,t)),0,.6);s*=mix(.35,1,e);o.P.sq+=.0;yaw=-.5}
  else if(t<3.86){p=v(.42,0,.6).lerp(hold(),ss(GRAB-.02,GRAB+.06,t));yaw=mix(-.5,-.4,ss(GRAB,3.6,t))}
  else if(t<POP){const u=cl((t-3.86)/.12);p=hold().lerp(v(-1.95,.35,-.1),u);s*=mix(1,.8,u);vis=t<SLAM-.02}
  else if(t<BONK){const u=(t-POP)/(BONK-POP);p=arc(v(-1.92,1.6,-.2),top(),u,.72);yaw=.2;o.P.roll-=6.283*eio(u);}
  else if(t<ASK+.16){p=top();yaw=Y.g.rotation.y*.6;o.P.roll+=.04*Math.sin(t*6)}
  else if(t<JMP){p=hold();if(t<ASK+.3)p.lerp(top(),1-ss(ASK+.16,ASK+.3,t));yaw=.25;s=mix(1.12,1.2,ss(GRN,GRN+.15,t));p.y-=.2*ss(GRN-.15,GRN+.05,t)}
  const sl=v(-.28,-.43,-.23);sl.x=.84-1.12;const tg=SH.localToWorld(v(sl.x,-.425,-.24));if(t>=JMP){const u=cl((t-JMP)/(LND-JMP));p=arc(hold(),tg,u,.5);p.x=mix(mix(hold().x,.16,eo(u*3)),tg.x,ss(.5,.95,u));p.z=mix(hold().z,1.1,0)*(1-ss(.72,1,u))+tg.z*ss(.72,1,u);if(u>=1){p=tg;}yaw=mix(.25,0,u);o.P.roll+=u<1?.3*Math.sin(u*12.57):0;s=mix(1.2,1.16,u);if(u<1)p.y=mix(hold().y-.2*(1-ss(0,.5,u)),tg.y,ss(.08,.6,u))+.28*hopv(ss(.2,1,u),1)}
  J.g.visible=vis;J.g.position.copy(p);J.g.rotation.set(0,yaw,0);const pop=1+.35*Math.max(0,bump(t,GRN,.4));J.g.scale.setScalar(s*pop);J.set(o.P);J.g.updateWorldMatrix(true,true);
  const g=ss(GRN-.03,GRN+.07,t);J.m.color.copy(cY).lerp(cG,g);J.m.emissive.set(GR);J.m.emissiveIntensity=.12*g;PL.visible=PL2.visible=t>GRN-.02;PL.scale.setScalar(1.3*back((t-GRN+.02)/.2)+.001);
  // Henkel: in der Hand, ab der Wendung angeklebt
  HN.visible=vis;const h=J.HL.getWorldPosition(v()),fx=J.bd.localToWorld(v(.31,.38,0)),k=ss(GRN-.2,GRN-.03,t);if(k>=1){HN.position.copy(fx);J.bd.getWorldQuaternion(HN.quaternion);HN.rotateZ(-Math.PI/2-.2)}else{HN.position.copy(h.lerp(fx,k)).add(v(-.02*(1-k),-.06*(1-k),.05*(1-k)));HN.rotation.set(0,yaw,mix(.5,-Math.PI/2-.2,k))}HN.scale.setScalar(s*pop)}
 // Kleiner Krug hinter dem Kollegen
 {const k=ss(12.95,13.2,t);TJ.g.visible=TH.visible=t>12.9;const o=sm(tt=>{const P=jb(tt,1);P.hr=[.42,.62+.12*Math.sin(tt*17),.15];P.f=F({mouth:1,lx:-.4,ly:0,up:.6,blink:bl(tt,.3)});return{P}},t);const h=K.head.getWorldPosition(v());TJ.g.position.set(h.x+mix(.1,.62,k),h.y-.62+.1*k,.0);TJ.g.scale.setScalar(.85);TJ.g.rotation.set(0,-.2,-.25*k);TJ.set(o.P);TJ.g.updateWorldMatrix(true,true);TH.position.copy(TJ.HL.getWorldPosition(v()));TH.scale.setScalar(.8)}
 // Pfeifnoten
 NO.forEach((g,i)=>{const u=(t-1.72-i*.33)/.85;g.visible=u>0&&u<1;if(g.visible){const h=Y.head.getWorldPosition(v());g.position.set(h.x-.35-.35*u+.06*Math.sin(u*9),h.y+.05+.55*u,.75);g.scale.setScalar(1.25*Math.sin(Math.PI*Math.min(1,u*1.1+.08))+.001)}});
 let q=0;DR.forEach(o=>o.visible=false);const du=(t0,X,Yy,n,s,Z=.4)=>{const u=(t-t0)/.65;if(u<0||u>1){q+=n;return}for(let i=0;i<n;i++){const o=DR[q++],d=i%2?1:-1;o.visible=true;o.position.set(X+d*(.15+s*eo(u)*(.4+hash(i,t0))),Yy+.05+.35*s*hash(i,3)*eo(u),Z+(hash(i,5)-.4)*.5);o.scale.setScalar((.04+.08*hash(i,7))*(1-u*u)*Math.min(1.4,s+.4))}};
 du(RUG+.05,1.3,.02,12,.7,.9);du(SLAM,-1.7,0,12,.8);du(BONK,-.78,2.75,10,.5,.6);du(LND,.7,2.65,12,.7,-.3);du(CLAP,.35,2.4,10,.4,.7)}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,212,.1,1340],[3.3,206,.05,1340],[3.8,206,-.12,1340],[5.4,206,-.12,1340],[6.0,206,0,1340],[7.0,214,0,1355],[7.9,206,0,1345],[END-.2,206,0,1345],[END+.5,196,.1,1275],[99,196,.1,1275]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[SLAM,.09],[BONK,.09],[LND,.04]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.05,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.35,['Fehler gemacht.','Und jetzt verstecken?'],92],[3.4,7.0,['Er findet dich.','Jedes Mal.'],116],[7.1,11.1,['«Mir ist etwas','passiert.»'],116],[END,99,['Sag es heute','einer Person.'],108]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:322)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
