import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t164 Das Gerücht: ein Küken wird beim Weitersagen zum Drachen, eine Frage nimmt ihn auseinander. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t163, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const IN1=.95,OUT1=1.6,L1=1.95,IN2=2.5,OUT2=3.15,L2=3.55,IN3=4.2,OUT3=5.0,SLAM=5.45,ASK=6.75,OPEN=7.15,H1=7.65,H2=8.0,H3=8.35,BRK=8.75,DROP=9.1,GRN=9.25,JMP=9.75,LND=10.3,END=10.9;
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

// Backstube
{const wm=M(CM,{roughness:.95});wm.color.multiplyScalar(.86);box(wm,scene,14,4.05,.2,0,2.025,-1.35,.005);box(M(WH),scene,14,.35,2.8,0,-.175,.1,.02);box(M(AP),scene,14,.14,.05,0,.07,-1.22,.01)}
const loaf=(p,k=1)=>{const g=mkG(p),m=M(AP),n=M(0xffe3c7);sph(m,g,[.27*k,.15*k,.16*k],[0,.13*k,0]);for(const q of[-.11,0,.11]){const c=box(n,g,.035*k,.03*k,.17*k,q*k,.265*k,.03*k,.01);c.rotation.y=.5}return g};
// Brotregal links
const SF=mkG();SF.position.set(-1.45,3.12,-1.0);box(M(BL),SF,1.75,.09,.5,0,0,0,.02);const SL=[-.6,0,.6].map(x=>{const l=loaf(SF);l.position.set(x,.045,0);return l});
// Luke rechts oben
const WX=1.72,WY=3.27;{box(M(WH),scene,1.42,1.12,.06,WX,WY,-1.23,.03);box(M(S1),scene,1.22,.94,.06,WX,WY,-1.21,.02);box(M(WH),scene,1.5,.12,.62,WX,WY-.56,-.98,.03)}
const mkSh=s=>{const g=mkG();g.position.set(WX+s*.61,WY+.0,-1.14);box(M(BL),g,.6,.92,.06,-s*.3,0,0,.02);box(M(0x7a94ff),g,.42,.3,.03,-s*.3,.2,.03,.02);box(M(0x7a94ff),g,.42,.3,.03,-s*.3,-.2,.03,.02);sph(M(YE),g,[.05,.05,.05],[-s*.52,0,.06]);return g};const SHL=mkSh(-1),SHR=mkSh(1);
// Tisch
const TB=mkG();box(M(BL),TB,6.6,.13,1.0,0,.985,.75,.04).castShadow=false;box(M(BD),TB,6.4,.93,.75,0,.465,.72,.03);for(let i=0;i<6;i++)box(M(BL),TB,1.08,.62,.04,-3.1+i*1.24,.46,1.1,.03);
const TY=1.05,LV=[[-2.3,.8,.3],[2.28,.75,-.3],[2.05,1.02,.2]].map(([x,z,r])=>{const l=loaf(scene,.95);l.position.set(x,TY,z);l.rotation.y=r;return l});
const hash1=(i)=>hash(i,9);
// Das Gerücht: Küken bis Drache
function mkRum(){const g=mkG(),m=M(YE,{roughness:.45}),wm=M(WH),hm=M(BL),bd=mkG(g);sph(m,bd,[.5,.5,.47],[0,0,0]);const f=face(bd,.44,.165,.115,.08);
 const bk=mesh(new THREE.ConeGeometry(.075,.15,20),M(WH),bd);bk.rotation.x=Math.PI/2;bk.position.set(0,-.02,.53);const tuft=[-1,0,1].map(i=>{const o=mesh(new THREE.ConeGeometry(.045,.2,12),m,bd);o.position.set(i*.07,.55,0);o.rotation.z=-i*.5;return o});
 const nb=[-1,1].map(s=>sph(m,bd,[.09,.2,.17],[s*.5,-.02,.02]));const FT=[-1,1].map(s=>sph(hm,g,[.13,.07,.18],[s*.2,.07,.08])),LG=[-1,1].map(s=>{const o=mesh(CYL,hm,g);o.scale.set(.05,.2,.05);o.position.set(s*.2,.15,0);return o});
 const HO=[-1,1].map(s=>{const h=mkG(bd);h.position.set(s*.27,.4,.05);for(let i=0;i<4;i++){const c=mesh(new THREE.CylinderGeometry(.095-.024*i-.02,.095-.024*i,.12,18),i%2?M(WH):hm,h);c.position.set(s*.035*i*i*.55,.05+.1*i,0);c.rotation.z=-s*.17*i}return h});
 const TE=mkG(bd);TE.position.set(0,-.17,.45);for(let i=0;i<5;i++){const c=mesh(new THREE.ConeGeometry(.045,i%2?.12:.17,4),wm,TE);c.rotation.x=Math.PI;c.position.set((i-2)*.1,-.07,-.018*(i-2)*(i-2))}box(hm,TE,.52,.05,.07,0,.02,-.01,.02);
 const WG=[-1,1].map(s=>{const w=mkG(bd);w.position.set(s*.4,.1,-.2);const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(s*.35,.55);sh.quadraticCurveTo(s*.62,.42,s*.8,.5);sh.quadraticCurveTo(s*.6,.25,s*.66,.02);sh.quadraticCurveTo(s*.46,.08,s*.42,-.14);sh.quadraticCurveTo(s*.25,-.02,0,-.12);const o=mesh(new THREE.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),M(BL,{side:THREE.DoubleSide}),w);return w});
 const SP=[...Array(4)].map((_,i)=>{const o=mesh(new THREE.ConeGeometry(.08,.2,4),hm,bd);const a=.15-i*.42;o.position.set(0,.5*Math.cos(a),-.47*Math.sin(-a)-.0);o.rotation.x=a;return o});
 return{g,m,bd,HO,TE,WG,f,set(p){const q=p.sq||0;g.scale.setScalar(p.s);bd.position.set(0,.62-.12*q+(p.up||0),0);bd.scale.set(1+.22*q,1-.3*q,1+.2*q);bd.rotation.set(p.pitch||0,p.look||0,p.roll||0);HO.forEach(h=>h.scale.setScalar(p.ho+.001));TE.scale.setScalar(p.te+.001);bk.scale.setScalar(Math.max(.001,1-p.te));tuft.forEach(o=>o.scale.setScalar(Math.max(.001,1-p.ho)));WG.forEach((w,i)=>{w.scale.setScalar(p.wi+.001);w.rotation.y=(i?-1:1)*(p.fl||0)+(i?1:-1)*(p.fo||0);w.rotation.z=(i?-1:1)*(p.fo||0)*.35});nb.forEach((n,i)=>{n.scale.set(.09*(1-p.wi)+.001,.2*(1-p.wi)+.001,.17*(1-p.wi)+.001);n.rotation.z=(i?1:-1)*(.3+(p.fl||0))});SP.forEach(o=>o.scale.setScalar(p.wi+.001));FT.forEach((o,i)=>{const h=p.st?Math.max(0,Math.sin(p.st*30+i*Math.PI))*.12:0;o.position.y=.07+h-(p.air||0)*.05});f(p.f)}}}
const R=mkRum(),D=mkRum();
// lose Teile des Drachen
const PT=[];const addPart=(o,t0,to,spin,keep)=>PT.push({o,t0,to,spin,keep});
const HF=[-1,1].map(s=>{const g=mkG(),m=M(YE,{roughness:.45,side:THREE.DoubleSide}),q=mesh(new THREE.SphereGeometry(.5,36,26,s>0?Math.PI/2:-Math.PI/2,Math.PI),m,g);const i=mesh(new THREE.SphereGeometry(.45,30,20,s>0?Math.PI/2:-Math.PI/2,Math.PI),M(WH,{side:THREE.DoubleSide}),g);return g});
// Leute
const ms=.6,GL=M(WH,{emissive:0xffffff,emissiveIntensity:.1});
const A=mkMan({shirt:BL,trim:0xffffff,pants:0xffffff,hair:S1,shoe:BD}),B=mkMan({shirt:0xffffff,trim:YE,pants:BD,hair:S1,shoe:BL,bun:1}),C=mkMan({shirt:YE,trim:0xffffff,pants:0xffffff,hair:S2,shoe:BL}),K=mkMan({shirt:0xffffff,trim:BL,pants:BD,hair:S3,shoe:BL});
for(const p of[A,B,C,K]){p.HL.material=p.HR.material=GL}
{const m=M(S3);sph(m,K.head,[.2,.09,.08],[-.14,-.27,.7]);sph(m,K.head,[.2,.09,.08],[.14,-.27,.7])}
const toq=p=>{const g=mkG(p.head),m=M(WH);cyl(m,g,.6,.62,.42,.72);for(let i=0;i<6;i++)sph(m,g,[.36,.32,.36],[.38*Math.cos(i*1.047),1.08,.38*Math.sin(i*1.047)]);sph(m,g,[.5,.36,.5],[0,1.14,0]);g.rotation.x=-.1;return g};const TQ=toq(A);toq(K).scale.set(.9,.72,.9);
K.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.clippingPlanes=[new THREE.Plane(v(0,1,0),-(WY-.5))];o.castShadow=false}});
for(const p of[A,B,C])p.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.clippingPlanes=[new THREE.Plane(v(0,1,0),-.02)]}});
const DR=[...Array(90)].map(()=>{const o=mesh(SPH,M(WH));o.castShadow=false;o.visible=false;return o});
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1,to3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k)),W2=(m,x,y,z)=>m.g.localToWorld(v(x,y,z)),arc=(a,b,u,h)=>{const p=a.clone().lerp(b,u);p.y+=hopv(u,h);return p};
const step=(P,t,k,w=22,l=.45,h=.3)=>{const r=Math.sin(t*w),c=Math.cos(t*w);P.FL=[P.FL[0],P.FL[1]+h*Math.max(0,c)*k,P.FL[2]+l*r*k];P.FR=[P.FR[0],P.FR[1]+h*Math.max(0,-c)*k,P.FR[2]-l*r*k]};
const ID=(t,o)=>({sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[-.02,0,0],lean:0,roll:0,hit:0,f:F({mouth:.8,up:.4,lx:0,blink:bl(t,o)})});

const AX=-1.62,BX=-.12,CX=1.38;
const duck=(t)=>ss(SLAM-.12,SLAM+.1,t)*(1-ss(ASK+2.35,ASK+2.7,t));
const headBig=(t,a,b,k)=>t<a||t>b+.6?1:t<b?1+k*ss(a,a+.18,t)*(.85+.15*Math.sin((t-a)*34)+.35*ss(a+.2,b,t)):1+k*.9*Math.exp(-(t-b)*13)*Math.cos((t-b)*22);
const whis=(P,k,side,t)=>{P.lean=mix(P.lean,.05,k);P.roll=mix(P.roll,-side*.3,k);P.head=to3(P.head,[0,side*.95,-side*.12],k);const h=side>0?'hr':'hl',o=[side*1.15,3.45,.95];P[h]=to3(P[h],o,k);if(k>.5)P.f=F({oh:Math.sin(t*26)>-.2?.75:.35,lx:side*.9,up:.95,brow:-.25,big:1.1})};
const calm=(P,t,sx)=>{const w=Math.sin(t*7.5);P.roll=.04*w;P.head=[-.04,0,.06*w];P.f=F({mouth:1,lx:sx,up:.55,blink:bl(t,sx*2)})};
function aP(t){const P=ID(t,0);let x=AX,yaw=.1,y=0,hs=1;P.hl=[-.75,2.0,.95];P.hr=[.75,2.0,.95];
 if(t<OUT1+.4){P.f=F({mouth:1,ly:-.5,lx:.2,up:.8,big:1.15});P.head=[.12,.15,0];const k=ss(.35,.6,t)*(1-ss(1.15,1.4,t));whis(P,k,1,t);x+=.16*k;P.hip=1.6+.04*Math.abs(Math.sin(t*12))*(1-k)}
 else if(t<OUT2)P.f=F({mouth:1,lx:.8,up:.6,blink:bl(t,0)}),P.head=[0,.4,0];
 else if(t<IN3){P.f=F({oh:.7,lx:.9,ly:.1,up:.95,big:1.25});P.head=[-.05,.45,0];const k=ss(3.7,4.0,t);P.hl=to3(P.hl,[-.95,2.7,.8],k);P.hr=to3(P.hr,[.95,2.7,.8],k)}
 if(t>=IN3-.02&&t<OUT3+.35){hs=headBig(t,IN3,OUT3,.62);const w=Math.sin(t*36);P.f=t<OUT3?F({mouth:-.7,up:1.2,big:1.35,lx:.6*Math.sin(t*22),ly:.6*Math.cos(t*22)}):F({oh:1.3,up:1,big:1.2,ly:.9});P.head=[t<OUT3?-.05:-.25,0,.1*w*(t<OUT3?1:0)];P.hl=[-1.15,2.9+.1*w,.5];P.hr=[1.15,2.9-.1*w,.5]}
 if(t>=OUT3+.35){P.f=F({oh:1,up:1.1,big:1.35,lx:.8,ly:.6})}
 const d=duck(t);if(d>0){y=-1.0*d;x=mix(AX,-1.98,d);P.hl=to3(P.hl,[-.62,3.62,.95],d);P.hr=to3(P.hr,[.62,3.62,.95],d);P.head=[.12*d,.35*d,.05*Math.sin(t*38)*d*(t<ASK?1:0)];if(d>.5)P.f=t<ASK?F({mouth:-.5,lx:.9,ly:.7,up:1.05,brow:-.35,big:1.25,blink:Math.abs(t-6.3)<.05?.1:1}):F({oh:t>H1&&t<BRK+.4?.8:0,mouth:.4,lx:.9,ly:.6,up:.95,big:1.2});P.hit=.7*Math.max(0,bump(t,LOAF,.4))}
 if(t>ASK+2.65)calm(P,t,.5);
 if(t>END){const w=Math.sin(t*7.5);P.hl=to3(P.hl,[-1.15,3.3+.25*w,.5],ss(END+.1,END+.4,t)*(1-ss(12.5,12.8,t)));const k=ss(12.95,13.25,t)*(1-ss(13.95,14.15,t));whis(P,k*.8,1,t);x+=.1*k;if(t>13.95){P.f=F({mouth:.9,lx:.9,ly:0,up:1,brow:-.3,blink:bl(t,0)});P.head=[0,.3,-.1]}}
 return{P,pos:[x,y,-.12],rot:0,yaw,hs}}
function bP(t){const P=ID(t,1);let x=BX,yaw=0,y=0,hs=1;P.hl=[-.75,2.0,.95];P.hr=[.75,2.0,.95];
 if(t<IN1){P.f=F({mouth:.5,lx:-.9,ly:-.1,up:.85,big:1.1});P.head=[0,-.35,-.12*ss(.3,.6,t)]}
 else if(t<OUT1+.3){hs=headBig(t,IN1,OUT1,.32);const w=Math.sin(t*36);P.f=t<OUT1?F({mouth:.1,up:1.1,big:1.3,lx:.5*w,ly:.5}):F({mouth:1,lx:.8,up:.9,big:1.2});P.head=[0,.1,.08*w];P.hl=[-1.05,2.5,.5];P.hr=[1.05,2.5,.5]}
 else if(t<OUT2){P.f=F({mouth:1,lx:.8,ly:-.3,up:.85,big:1.15});P.head=[.05,.35,0];const k=ss(L1,2.2,t)*(1-ss(2.75,2.95,t));whis(P,k,1,t);x+=.14*k}
 else if(t<SLAM){P.f=F({mouth:t<OUT3?.7:-.3,lx:t<3.9?.8:-.8,ly:t>OUT3?1:0,up:1,big:1.2});P.head=[t>OUT3?-.3:0,t<3.9?.35:-.35,0]}
 const d=duck(t),u=ss(ASK-.15,ASK+.15,t);if(d>0){const e=d*(1-.93*u);y=-1.0*e;x=mix(BX,-1.0,d);P.hl=to3(P.hl,[-.62,3.62,.95],e);P.hr=to3(P.hr,[.62,3.62,.95],e);P.head=[.12*e,.3,.05*Math.sin(t*36+1)*e];if(d>.5)P.f=F({mouth:-.4,lx:t>6.2&&t<6.45?-.8:.7,ly:.7,up:1,brow:-.35,big:1.2,blink:Math.abs(t-6.1)<.05?.1:1});
  if(u>0){P.hr=to3(P.hr,[1.0,4.35+.1*Math.sin(t*14)*(t<H1?1:0),.4],u*(1-ss(H1,H1+.3,t)));P.head=to3(P.head,[-.22,.6,0],u);if(u>.4)P.f=F({oh:t<OPEN+.25&&Math.sin(t*17)>-.3?.8:0,mouth:.6,lx:.8,ly:.7,up:.9,brow:-.2,big:1.1,blink:bl(t,.4)})}}
 if(t>ASK+2.55){calm(P,t,.3);if(t<GRN+.9)P.f=F({mouth:1,lx:.7,ly:-.7,up:.8});x=mix(-1.0,BX,ss(ASK+2.5,ASK+2.95,t));}
 if(t>JMP){const l=t<LND;P.f=F({mouth:1,lx:.1,ly:.9*(1-ss(END+.3,END+.4,t)),up:.9});P.head=[-.12*(1-ss(END,END+.3,t)),0,0];P.hit=.5*Math.max(0,bump(t,LND,.4));if(!l){const w=Math.sin(t*7.5);P.roll=.03*w}if(t>END+.5)P.f=F({mouth:1,lx:0,up:.5,blink:bl(t,.8)})}
 if(t>13.3){const k=ss(13.35,13.55,t);P.f=F({mouth:.6,lx:-.9,ly:0,up:.6,brow:.12,big:1.05,blink:bl(t,.5)});P.head=[0,-.4*k,0];P.hr=to3(P.hr,[1.3,3.5+.12*Math.sin(t*12),.4],k)}
 return{P,pos:[x,y,-.12],rot:0,yaw,hs}}
function cP(t){const P=ID(t,2);let x=CX,yaw=-.1,y=0,hs=1;P.hl=[-.75,2.0,.95];P.hr=[.75,2.0,.95];
 if(t<IN2){P.f=F({mouth:t<OUT1?.2:-.2,oh:t>OUT1&&t<L1+.3?.6:0,lx:-.9,ly:t>OUT1?-.3:0,up:.9,big:1.12});P.head=[0,-.4,.1*ss(L1,2.3,t)]}
 else if(t<OUT2+.35){hs=headBig(t,IN2,OUT2,.46);const w=Math.sin(t*36);P.f=t<OUT2?F({mouth:-.4,up:1.15,big:1.35,lx:.5*w,ly:.5*Math.cos(t*30)}):F({mouth:1,lx:-.7,up:1,big:1.25});P.head=[0,0,.09*w*(t<OUT2?1:0)];P.hl=[-1.1,2.7,.5];P.hr=[1.1,2.7,.5]}
 else if(t<SLAM){P.f=F({mouth:t<OUT3?1:.0,oh:t>OUT3?.8:0,lx:-.9,ly:t>OUT3?1:0,up:.95,big:1.2});P.head=[t>OUT3?-.25:0,-.5,0]}
 const d=duck(t);if(d>0){y=-1.0*d;x=mix(CX,1.72,d);P.hl=to3(P.hl,[-.62,3.62,.95],d);P.hr=to3(P.hr,[.62,3.62,.95],d);P.head=[.12*d,-.35*d,.05*Math.sin(t*37+2)*d*(t<ASK?1:0)];if(d>.5)P.f=F({mouth:-.5,oh:t>H1&&t<BRK+.4?.7:0,lx:-.9,ly:.7,up:1.05,brow:-.35,big:1.25,blink:Math.abs(t-6.45)<.05?.1:1});P.hit=.6*Math.max(0,bump(t,HL_,.4))}
 if(t>ASK+2.6){calm(P,t,-.5);if(t<END)P.f=F({mouth:.8,lx:-.3,ly:t<10?.95:-.1,up:.9,big:1.1,blink:bl(t,1)})}
 if(t>END){const w=Math.sin(t*7.5+.4);P.hr=to3(P.hr,[1.15,3.1-.25*w,.5],ss(END+.15,END+.45,t)*(1-ss(12.5,12.8,t)));if(t>13.2){P.f=F({mouth:1,lx:-.8,up:.7,blink:bl(t,1)});P.head=[0,-.35,0]}}
 return{P,pos:[x,y,-.12],rot:0,yaw,hs}}
function kP(t){const P=ID(t,3);const o=ss(OPEN+.05,OPEN+.3,t);let y=mix(-1.2,0,back((t-OPEN-.05)/.3)*(t>OPEN+.05?1:0));P.hl=[-.8,1.3,.6];P.hr=[.8,1.3,.6];P.f=F({mouth:.05,lx:-.7,ly:-.7,up:.95,big:1.15,blink:bl(t,0)});P.head=[.1,-.4,0];
 if(t>H1-.15&&t<BRK+.1){let q=0;for(const h of[H1,H2,H3])q+=Math.exp(-Math.pow((t-h)/.1,2))*Math.sin((t-h)*30+1.2);P.head=[.05,-.25+.75*q,0];P.f=F({mouth:-.15,lx:-.6,ly:-.5,up:.4,brow:.12,blink:.55})}
 if(t>BRK+.1){const n=t>GRN-.2&&t<GRN+.6?Math.sin((t-GRN+.2)*19):0;P.head=[.12+.22*n,-.35,0];P.f=F({mouth:1,lx:-.6,ly:-.6,up:.6,blink:bl(t,0)})}
 if(t>END){const w=Math.sin(t*7.5+1);P.f=F({mouth:1,lx:-.3,ly:-.3,up:.55,blink:bl(t,.4)});P.head=[.05,-.2,.06*w];P.hl=to3(P.hl,[-1.12,3.75+.2*w,.5],ss(END+.1,END+.4,t)*(1-ss(12.5,12.8,t)))}
 return{P,pos:[WX,WY-2.4+y,-.72],rot:0,yaw:-.1,hs:1}}
const LOAF=6.0,HL_=H1+.5;
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);if(R[0].pos){o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.rot=R.reduce((s,r)=>s+r.rot,0)/5;o.yaw=R.reduce((s,r)=>s+r.yaw,0)/5}return o};

const cY=new THREE.Color(YE),cG=new THREE.Color(GR),ear=(m,s)=>m.head.localToWorld(v(s*.72,-.05,.1)),DP=v(.38,TY,.72),DS=1.72;
const Qd=(t0,u)=>cl(u);
function part(o,from,t,t0,vel,spin,sc=1){const u=Math.max(0,t-t0);o.position.set(from.x+vel[0]*u,from.y+vel[1]*u-4.6*u*u,from.z+vel[2]*u);o.rotation.set(spin[0]*u,spin[1]*u,spin[2]*u);o.scale.setScalar(sc)}
let dragM=null;
function pose(t){
 for(const[m,fn]of[[A,aP],[B,bP],[C,cP],[K,kP]]){const o=sm(fn,t);const hs=fn(t).hs;if(m==K)m.g.visible=t>OPEN;m.g.position.set(...o.pos);m.g.rotation.set(0,o.yaw,o.rot);m.set(o.P);m.head.scale.set(hs,hs,hs);m.head.position.y+=(hs-1)*.55;m.g.updateWorldMatrix(true,true)}
 TQ.position.y=.35*Math.max(0,bump(t,OUT3,.4));TQ.visible=true;
 // Luke
 {const k=back((t-OPEN)/.25)*(t>OPEN?1:0);SHL.rotation.y=-1.9*k;SHR.rotation.y=1.9*k}
 const sh=Math.max(0,bump(t,SLAM,.4));TB.scale.y=1-.06*sh;
 LV.forEach((l,i)=>{l.position.y=TY+.35*hopv((t-SLAM)/.38,1)+.1*hopv((t-L2)/.25,1);l.rotation.z=.5*Math.sin(cl((t-SLAM)/.38)*6.28)});
 SL.forEach((l,i)=>{l.position.set([-.6,0,.6][i],.045+.1*hopv((t-SLAM-.03*i)/.25,1),0);l.rotation.z=0});
 // Brot fällt auf A
 {const l=SL[0],hp=SF.worldToLocal(A.head.localToWorld(v(0,1.42,0))),u=cl((t-5.72)/(LOAF-5.72));if(t>5.6){const s=ss(5.6,5.72,t),p=v(-.6,.045,.0).lerp(v(-.62,.045,.45),s);if(u>0){p.lerp(hp,u*u)}l.position.copy(p);l.rotation.z=u>=1?.12*Math.sin(t*9)*Math.exp(-(t-LOAF)*2)+A.head.rotation.z:.3*u}}
 // kleines Gerücht (Stufen 1 bis 3 und das Küken am Schluss)
 {const p={s:.62,ho:0,te:0,wi:0,fl:.25*Math.sin(t*20),f:F({mouth:.8,up:.4,blink:bl(t,.6)}),look:0};let pos=v(-1.0,TY,.72),vis=true;const S=[.62,.86,1.12];
  if(t<IN1){const b=t*3.2%1;pos.y+=.16*hopv(b,1)*(t<.6?1:0);p.sq=.25*Math.max(0,Math.cos(b*6.28))*(t<.6?1:0);p.look=-.3;p.f=F({oh:Math.sin(t*22)>0?.7:0,mouth:.8,up:.6,ly:.5,lx:-.3});if(t>.62){const u=cl((t-.62)/(IN1-.62));pos=arc(pos,ear(B,-1),u,.35);p.s*=1-.72*u*u;p.roll=-3*u}}
  else if(t<OUT1)vis=false;
  else if(t<IN2){const u=cl((t-OUT1)/(L1-OUT1)),e=ear(B,1);const g0=v(.62,TY,.72);pos=arc(e,g0,u,.4);p.s=mix(.25,S[1],eo(u*1.6));p.ho=1;p.roll=6.28*eio(u)*-1;p.sq=.8*Math.max(0,bump(t,L1,.4));p.f=F({mouth:1,up:.2,brow:.3,lx:.2});p.look=.2;if(t>L1+.1)pos.y+=.12*hopv((t*3)%1,1);if(t>2.18){const q=cl((t-2.18)/(IN2-2.18));pos=arc(pos,ear(C,-1),q,.35);p.s*=1-.78*q*q;p.roll=-4*q}}
  else if(t<OUT2)vis=false;
  else if(t<IN3){const u=cl((t-OUT2)/(L2-OUT2)),e=ear(C,-1),g0=v(.62,TY,.76);pos=arc(e,g0,u,.75);p.s=mix(.3,S[2],eo(u*1.6));p.ho=p.te=p.wi=1;p.fl=.5*Math.sin(t*24);p.roll=6.28*eio(u);p.sq=.9*Math.max(0,bump(t,L2,.4));p.look=-.3;p.f=F({mouth:.1,up:.1,brow:.4,lx:-.5,big:1.1});if(t>3.75){const q=cl((t-3.75)/(IN3-3.75));pos=arc(g0,ear(A,1),q,.5);p.s*=1-.8*Math.pow(q,3);p.look=-.7;p.roll=.25;p.fl=.8*Math.sin(t*40)}}
  else if(t<BRK)vis=false;
  else{const c=DP.clone().add(v(0,.62*DS-.3,0)),u=cl((t-BRK-.12)/(DROP-BRK-.12));pos=c.lerp(DP,u*u);p.s=.68;p.look=0;p.sq=.7*Math.max(0,bump(t,DROP,.4));p.f=t<GRN?F({mouth:.15,up:1,brow:-.3,big:1.25,ly:.4,blink:Math.abs(t-9.12)<.05?.1:1}):F({mouth:1,up:.6,blink:bl(t,.6)});p.fl=t<GRN?0:.45*Math.sin(t*22);if(t>GRN)pos.y+=.16*hopv(((t-GRN)*3)%1,1)*(t<JMP?1:0);const top=B.head.localToWorld(v(0,1.02,-.02));if(t>JMP){const q=cl((t-JMP)/(LND-JMP));pos=arc(DP,top,q,.45);p.roll=6.28*eio(q);p.sq=.8*Math.max(0,bump(t,LND,.4))+.12*Math.max(0,Math.sin(t*7.5))*(q>=1?1:0);p.fl=.45*Math.sin(t*(q<1?40:7.5));p.s=mix(.68,.74,q);if(t>13.3)p.f=F({mouth:.9,lx:-.9,ly:-.3,up:.8,blink:bl(t,.6)}),p.look=-.3}}
  R.g.visible=vis;R.g.position.copy(pos);R.set(p);const g=ss(GRN-.03,GRN+.07,t);R.m.color.copy(cY).lerp(cG,g);R.m.emissive.set(GR);R.m.emissiveIntensity=.12*g;if(t>GRN)R.g.scale.multiplyScalar(1+.35*Math.max(0,bump(t,GRN,.4)))}
 // Drache
 {const vis=t>=OUT3&&t<BRK;D.g.visible=vis;const u=cl((t-OUT3)/(SLAM-OUT3)),e=A.head.localToWorld(v(0,.8,.2));const T=Math.min(t,BRK);const p={s:mix(.35,DS,eo(u*1.5)),ho:1,te:1,wi:u<1?mix(.45,1,ss(.6,1,u)):1,fl:u<1?.7*Math.sin(t*40):.16*Math.sin(t*5),sq:1.0*Math.max(0,bump(t,SLAM,.5))+(t>SLAM+.6?.05*Math.sin(t*5):0),roll:u<1?-6.28*eio(u):0,look:-.12+(t>5.9&&t<ASK?.45*Math.sin((t-5.9)*4.4):0),f:t<5.85?F({mouth:.1,up:.05,brow:.45,big:1.1}):t<ASK?F({mouth:.1,up:.7,lx:.7*Math.sin((t-5.9)*4.4),brow:-.1,big:1.15,blink:Math.abs(t-6.4)<.05?.1:1}):F({mouth:-.6,up:1.05,brow:-.4,big:1.25,lx:.8,ly:.6})};
  p.fo=1.15*ss(ASK-.15,ASK+.12,t);if(t>ASK)p.look=.35*ss(ASK,ASK+.2,t);for(const h of[H1,H2,H3])p.roll+=.1*bump(t,h,.4);if(t>H3+.12){p.sq+=-.25*ss(H3+.15,BRK,t);p.roll+=.05*Math.sin(t*60)}
  if(t>=H1)p.ho=0;if(t>=H2)p.te=0;if(t>=H3)p.wi=0;
  D.g.position.copy(arc(e,DP,u,.02));D.set(p);D.g.updateWorldMatrix(true,true)}
 // Teile
 const W0=v(DP.x,DP.y+.62*DS,DP.z);
 HP.forEach((h,i)=>{const s=i?1:-1;h.visible=t>=H1;if(t<H1)return;const from=v(W0.x+s*.46+.1,W0.y+.72,W0.z);if(i==0){const top=C.head.localToWorld(v(0,.72,.1)),u=cl((t-H1)/(HL_-H1));h.position.copy(arc(from,top,u,.35));h.scale.setScalar(mix(DS,.64,u));h.rotation.set(0,0,u<1?-9*u:-9+9*1+C.head.rotation.z)}else part(h,from,t,H1,[-1.6*2,3.0,.5],[3,2,9],DS)});
 TP.visible=t>=H2;if(t>=H2){const u=t-H2,q=cl(u/.42),x=mix(W0.x+.2,-.5,q);TP.position.set(x-.35*eo((u-.42)/.4),mix(W0.y-.3,TY+.16,q)+.45*hopv(q,1)+.12*hopv((u-.42)/.3,1),mix(W0.z+.75,1.05,q));TP.rotation.set(0,0,-6.28*q);TP.scale.setScalar(DS*.75*(1-.0*q)*(1-ss(JMP,JMP+.25,t))+.001)}
 WP.forEach((w,i)=>{const s=i?1:-1;w.visible=t>=H3&&t<H3+1.3;if(w.visible)part(w,v(W0.x+s*.7,W0.y+.17,W0.z-.35),t,H3,[s*2.3,3.6,.4],[2*s,3*s,-5*s],DS*(1-.6*cl((t-H3)/1.2)))});
 HF.forEach((h,i)=>{const s=i?1:-1;h.visible=t>=BRK&&t<BRK+.8;if(h.visible)part(h,v(W0.x+s*.04,W0.y,W0.z),t,BRK,[s*4.6,3.6,-1.2],[.5,s*1.4,-s*5],DS*(1-.75*cl((t-BRK)/.7)))});
 let q=0;DR.forEach(o=>o.visible=false);const du=(t0,X,Yy,n,s,Z=.4)=>{const u=(t-t0)/.65;if(u<0||u>1){q+=n;return}for(let i=0;i<n;i++){const o=DR[q++],d=i%2?1:-1;o.visible=true;o.position.set(X+d*(.15+s*eo(u)*(.4+hash(i,t0))),Yy+.05+.35*s*hash(i,3)*eo(u),Z+(hash(i,5)-.4)*.5);o.scale.setScalar((.04+.08*hash(i,7))*(1-u*u)*Math.min(1.4,s+.4))}};
 du(L1,.62,TY,8,.4,.9);du(L2,.62,TY,10,.6,.9);du(SLAM,DP.x,TY,22,1.3,1.0);du(LOAF,-1.98,2.6,8,.4,.5);du(H1,W0.x,W0.y+.7,8,.6,.9);du(H2,W0.x,W0.y-.3,8,.5,1.4);du(H3,W0.x,W0.y,10,1,.6);du(BRK,W0.x,W0.y,14,1.1,1.1)}
const HP=[-1,1].map(s=>{const h=mkG(),src=D.HO[s<0?0:1];src.children.forEach(c=>h.add(c.clone()));if(s<0){const o=mkG(h);D.HO[1].children.forEach(c=>{const k=c.clone();k.position.x+=.44;h.add(k)});h.children.forEach(c=>c.position.x-=.22)}return h}),TP=mkG(),WP=[0,1].map(i=>{const w=mkG();D.WG[i].children.forEach(c=>w.add(c.clone()));return w});D.TE.children.forEach(c=>TP.add(c.clone()));
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,206,0,1340],[4.9,206,0,1340],[5.5,199,0,1330],[7.0,199,0,1330],[7.6,206,.05,1340],[10.6,206,0,1340],[END+.5,196,0,1275],[99,196,0,1275]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[L2,.035],[SLAM,.13],[BRK,.05],[LND,.02]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.05,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.25,['Hast du es','schon gehört?'],116],[3.3,6.68,['Jedes Mal','wird es grösser.'],112],[6.75,10.85,['«Was stimmt','davon?»'],116],[END,99,['Frag heute die Person,','die es weiss.'],88]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:322)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
