import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t177 Der 80-Prozent-Koffer: vier Fächer, fünf Aufgaben. Draufsitzen, draufspringen, Explosion in alle Teile, dann fragt sie, was wegfällt. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t176, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=16.2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1437',WH='#FFFFFF',GR='#35E06A',AP=0xffa566,CM=0xffe3c7,YE=0xffcb3d,BL=0x4f6bff,BD=0x2a4bff,VI=0x7a4bf0,OR=0xff8a4c,PK=0xf25c9e,BG='#067F7A',S1=0x33205e,S2=0x4d5f78,S3=0xa9bcd0;
const PUT=.85,CL1=1.4,J1=1.9,H1=2.35,BO=3.0,L1=3.45,J2=4.2,H2=4.95,EX=6.0,FA=7.05,LD=7.45,HD=7.75,ASK=8.05,COL=8.25,GRN=9.45,HOP=10.0,IN=10.45,SH=10.95,TUP=11.15,END=11.6,BTN=13.0,GAG=13.9;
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
function mkMan(o){const g=new THREE.Group();scene.add(g);g.scale.setScalar(.6);const SK=M(o.skin||AP,{emissive:o.skin||AP,emissiveIntensity:.12}),SH=M(o.shirt),PA=M(o.pants),HA=M(o.hair),SO=M(o.shoe);
 const ll=limb(.27,PA,.25,g),lr=limb(.27,PA,.25,g),al=limb(.2,SH,.18,g),ar=limb(.2,SH,.18,g),sl=sph(SO,g,[.29,.2,.46],[0,0,0]),sr=sph(SO,g,[.29,.2,.46],[0,0,0]),HL=sph(SK,g,[.25,.25,.25],[0,0,0]),HR=sph(SK,g,[.25,.25,.25],[0,0,0]);
 const tor=new THREE.Group();g.add(tor);const b=mesh(new THREE.CapsuleGeometry(.6,.75,10,28),SH,tor);b.position.y=.78;sph(PA,tor,[.64,.46,.63],[0,.24,0]);const apr=new THREE.Group();tor.add(apr);{const a=mesh(new THREE.CylinderGeometry(.63,.74,.75,40),SH,apr);a.position.set(0,.36,0);for(const q of[-.27,.27]){const p=box(M(o.trim),apr,.3,.26,.06,q,.28,.7,.04);p.rotation.x=-.12}box(M(o.trim),apr,.26,.13,.05,.27,1.0,.58,.03);const vn=mesh(new THREE.ConeGeometry(.24,.34,3),SK,apr);vn.scale.z=.25;vn.rotation.set(-.28,0,Math.PI);vn.position.set(0,1.27,.52);
 if(o.steth){const st=M(S1);const r=mesh(new THREE.TorusGeometry(.3,.05,10,30,Math.PI),st,apr);r.position.set(0,1.12,.6);r.rotation.set(-.12,0,Math.PI);sph(M(S3),apr,[.13,.13,.07],[0,.78,.7])}}
 const head=new THREE.Group();g.add(head);sph(SK,head,[.74,.76,.72],[0,0,0]);for(const s of[-1,1])sph(SK,head,[.12,.17,.14],[s*.73,-.05,0]);sph(SK,head,[.12,.11,.13],[0,-.12,.72]);
 {const c=mesh(new THREE.SphereGeometry(.8,36,20,0,7,0,1.2),HA,head);c.rotation.x=-.45;c.position.y=.03;if(o.bun){sph(HA,head,[.3,.28,.3],[0,o.cap?.1:.92,o.cap?-.85:-.3]);sph(HA,head,[.2,.42,.2],[0,-.3,-.72])}else if(!o.cap)for(const[x,r]of[[-.25,.2],[.05,.26],[.32,.18]])sph(HA,head,[r,r*.8,r],[x,.72,.2]);}
 const f=face(head,.63,.26,.17);
 
 const cap=new THREE.Group();head.add(cap);if(o.cap){const cm=M(BL);const c=mesh(new THREE.SphereGeometry(.85,36,18,0,7,0,1.25),cm,cap);c.position.y=.1;c.rotation.x=-.12;const r=sph(cm,cap,[.5,.06,.42],[0,.34,.82]);r.rotation.x=.12}
 return{g,head,HL,HR,cap,ap:apr,legs:[ll.g,lr.g,sl,sr],set(p){const hip=v(0,p.hip-(p.hit||0)*.35,p.hz||0),FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);const kb=v(0,p.sit*1.2,1);
  ll.set(hip.clone().add(v(-.27,.02,0)),FL.clone().add(v(0,.18,-.1)),.84,.8,kb);lr.set(hip.clone().add(v(.27,.02,0)),FR.clone().add(v(0,.18,-.1)),.84,.8,kb);const lean=p.lean||0,roll=p.roll||0;tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,roll);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(roll),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62-(p.hit||0)*.15).add(v(0,0,.06));head.rotation.set(...p.head);const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.78,.78,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.78,.78,v(1,-.7,-.3)));f(p.f)}}}
const mixP=(a,b,k)=>{const o={};for(const q in a){o[q]=q=='f'?(k<.5?a.f:b.f):Array.isArray(a[q])?a[q].map((x,i)=>mix(x,b[q][i],k)):mix(a[q],b[q],k)}return o};






const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k)),F=o=>({mouth:.8,lx:0,ly:0,up:.3,...o});
const smo=(fn,t,ts=[-.05,-.025,0,.025,.05])=>{const R=ts.map(d=>fn(Math.max(0,t+d))),o={...R[2]},P={...R[2].P};for(const q in P){if(q=='f')continue;P[q]=Array.isArray(P[q])?P[q].map((_,i)=>R.reduce((s,r)=>s+r.P[q][i],0)/ts.length):R.reduce((s,r)=>s+(r.P[q]||0),0)/ts.length}for(const q of o.avg||[])o[q]=R.reduce((s,r)=>s+r[q],0)/ts.length;o.P=P;return o};
const hash=(i,k)=>Math.abs(Math.sin(i*12.9898+k*78.233)*43758.5453)%1;


const mkG=(p=scene)=>{const g=new THREE.Group();p.add(g);return g};

const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1,to3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k)),arc=(a,b,u,h)=>{const p=a.clone().lerp(b,u);p.y+=hopv(u,h);return p};
const ID=(t,o)=>({sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[-.02,0,0],lean:0,roll:0,hit:0,f:F({mouth:.8,up:.4,lx:0,blink:bl(t,o)})});
const step=(P,t,k,w=22,l=.35,h=.3)=>{const r=Math.sin(t*w),c=Math.cos(t*w);P.FL=[P.FL[0]+l*r*k,P.FL[1]+h*Math.max(0,c)*k,P.FL[2]];P.FR=[P.FR[0]-l*r*k,P.FR[1]+h*Math.max(0,-c)*k,P.FR[2]]};
// Kette aus Zylindern für Stiele
function chain(n,r,m,p){const g=mkG(p),c=[],k=[];for(let i=0;i<n;i++){c.push(mesh(CYL,m,g));k.push(mesh(SPH,m,g))}return{g,set(P,s=1){for(let i=0;i<n;i++){const a=P[i],b=P[i+1],d=b.clone().sub(a),l=d.length()||.001;c[i].position.copy(a).addScaledVector(d,.5);c[i].quaternion.setFromUnitVectors(UP,d.divideScalar(l));c[i].scale.set(r*s,l,r*s);k[i].position.copy(b);k[i].scale.setScalar(r*s)}}}}
const bend=(o,L,A,n,z=0,sway=0)=>{const P=[o.clone()];let p=o.clone(),a=sway;for(let i=0;i<n;i++){a=sway+A*Math.pow((i+1)/n,1.15);p=p.clone().add(v(-Math.sin(a)*L/n,Math.cos(a)*L/n,z*L/n));P.push(p)}return{P,a}};
{const f=M(CM,{roughness:.95});box(f,scene,40,2,15,0,-1.02,4.3,.02)}
const pop=(o,k)=>{o.visible=k>.01;o.scale.setScalar(Math.max(.001,k))};

const SX=.28,NT=[PK,0xffffff,BL,VI];
const txt=(s,w,h,col,px)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.fillStyle=col;q.font=`800 ${px}px Inter`;q.letterSpacing=-px*.03+'px';q.textAlign='center';q.textBaseline='middle';q.fillText(s,w/2,h*.54);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.7})};
// Gepäckband im Hintergrund, steht im stillen Moment still
{box(M(BL),scene,40,.62,.9,0,.31,-2.7,.03);box(M(WH),scene,40,.1,1.0,0,.68,-2.7,.03);for(let i=-8;i<8;i++)sph(M(WH),scene,[.09,.09,.04],[i*.8+.3,.36,-2.24])}
const bt=t=>{const f=u=>u;return t<EX?f(t):t<ASK+1.4?EX+.12*(1-Math.exp(-(t-EX)*9)):EX+.12+(t-ASK-1.4)-.25*(1-Math.exp(-(t-ASK-1.4)*4))};
const BAG=[[YE,1.0,.75],[PK,.7,1.0],[0xffffff,1.1,.7],[VI,.75,.95],[OR,.95,.7],[YE,.65,.9],[BL,1.0,.8]].map(([c,w,h],i)=>{const g=mkG();box(M(c),g,w,h,.5,0,h/2,0,.1);box(M(i%2?YE:WH),g,.1,h+.02,.52,-w*.25,h/2,0,.02);box(M(i%2?YE:WH),g,.1,h+.02,.52,w*.25,h/2,0,.02);const r=mesh(new THREE.TorusGeometry(.13,.035,8,20,Math.PI),M(S1),g);r.position.y=h;return g});
// Koffer
const OM=M(OR),SC=mkG(),TR=mkG(SC),LG=mkG(SC),W2=1.13;
box(OM,TR,2.26,.1,.8,0,.05,0,.04);box(OM,TR,2.26,.46,.07,0,.23,-.37,.03);box(OM,TR,2.26,.3,.07,0,.15,.37,.03);for(const s of[-1,1])box(OM,TR,.07,.42,.8,s*1.1,.21,0,.03);{const l=mesh(new THREE.PlaneGeometry(2.1,.66),M(CM),TR);l.rotation.x=-Math.PI/2;l.position.y=.105;for(const q of[-1,0,1])box(M(WH),TR,.035,.24,.68,q*.53,.2,0,.01)}
box(OM,LG,2.26,.1,.8,0,.35,.4,.05);box(OM,LG,2.26,.36,.07,0,.17,.035,.03);box(OM,LG,2.26,.46,.07,0,.12,.775,.03);for(const s of[-1,1])box(OM,LG,.07,.36,.8,s*1.1,.17,.4,.03);
{const i=mesh(new THREE.PlaneGeometry(2.1,.66),M(CM),LG);i.rotation.x=Math.PI/2;i.position.set(0,.298,.4);const p=mesh(new THREE.PlaneGeometry(1.5,.62),txt('80 %',600,248,NB,220),LG);p.castShadow=false;p.rotation.x=Math.PI/2;p.position.set(0,.29,.4);
 const o=mesh(new THREE.PlaneGeometry(.8,.333),txt('80 %',480,200,WH,190),LG);o.castShadow=false;const m=new THREE.Matrix4().makeBasis(v(0,0,1),v(1,0,0),v(0,1,0));o.quaternion.setFromRotationMatrix(m);o.position.set(.35,.405,.4);for(const q of[-.55,-.7])box(M(WH),LG,.05,.02,.8,q,.4,.4,.005)}
const LA=[-.6,.6].map(x=>{const g=mkG(SC);box(M(YE),g,.2,.2,.06,0,0,0,.03);return[g,x]}),HAN=mkG(SC);{const h=mesh(new THREE.TorusGeometry(.17,.05,10,24,Math.PI),M(S1),HAN);h.rotation.z=-Math.PI/2}
const WL=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([a,b])=>{const g=mkG(SC);const c=mesh(new THREE.CylinderGeometry(.09,.09,.07,22),M(S1),g);c.rotation.x=Math.PI/2;return[g,a,b]});
// Aufgaben mit Gesicht
const mkC=(c,s=.49)=>{const g=mkG(),b=mkG(g);box(M(c,{emissive:c,emissiveIntensity:.08}),b,s,s,s,0,s/2,0,.09);const f=mkG(b);f.position.set(0,s*.56,0);return{g,b,f:face(f,s/2-.01,.105,.078,.03)}};
const CU=NT.map(c=>mkC(c)),C5=mkC(YE,.56);
const SUNG=mkG(C5.b);{const m=M(S1,{roughness:.15});for(const s of[-1,1])box(m,SUNG,.2,.15,.05,s*.125,.33,.33,.05);box(m,SUNG,.5,.035,.05,0,.385,.33,.015)}
const c5h=[limb(.035,M(YE),.045),limb(.035,M(YE),.045)];
// Wagen (grün, erst ab der Wendung)
const TROL=mkG(),GM=M(GR,{emissive:GR,emissiveIntensity:.25});box(GM,TROL,1.15,.13,.8,0,.27,0,.05);box(GM,TROL,.09,1.15,.09,.52,.85,-.3,.03);box(GM,TROL,.09,1.15,.09,.52,.85,.3,.03);box(GM,TROL,.1,.1,.72,.52,1.42,0,.04);for(const a of[-.4,.4])for(const b of[-.28,.28]){const c=mesh(new THREE.CylinderGeometry(.11,.11,.08,22),M(WH),TROL);c.rotation.x=Math.PI/2;c.position.set(a,.11,b)}
// Figuren
const PS=.66,A=mkMan({shirt:PK,trim:PK,pants:S1,hair:S1,shoe:0xffffff,bun:1}),B=mkMan({shirt:0xffffff,trim:BL,pants:BL,hair:OR,shoe:YE,skin:0xb06a42});A.g.scale.setScalar(PS);B.g.scale.setScalar(.66);A.g.rotation.order='ZYX';
{const y=M(YE);const b=box(y,B.ap,.5,.3,.05,0,.72,.72,.03);b.rotation.x=-.1}
const DS=[...Array(46)].map(()=>{const o=mesh(SPH,M(WH,{transparent:true,opacity:.95}));o.castShadow=false;return o});
const STR=[...Array(5)].map((_,i)=>{const o=mesh(new THREE.OctahedronGeometry(.09),M(YE,{emissive:YE,emissiveIntensity:.4}));o.castShadow=false;return o});

const cub=(k,a,b)=>a.map((x,i)=>mix(x,b[i],k));
// Winkel des Deckels (0 zu, -1.75 offen)
function lid(t){const O=-1.72;if(t<CL1)return mix(O,-.72,Math.pow(cl((t-CL1+.4)/.4),2));
 if(t<H1)return -.72-.22*bump(t,CL1,.4);if(t<BO){const w=t-H1;return -.27-.06*bump(t,H1,.4)-.05*Math.abs(Math.sin(w*16))*ss(.25,.4,w)}
 if(t<H2)return -.72-.5*bump(t,BO,.4);if(t<EX)return 0;if(t<LD)return -.55*eo((t-EX)/.4);
 if(t<SH-.35)return mix(-.55,O,eo((t-LD)/.18))+.18*bump(t,LD,.4);const u=cl((t-SH+.35)/.35);let a=O*(1-u*u);return a}
// quetschen der fünften Aufgabe
const q5=t=>t<CL1?1:t<H1?1-.12*ss(CL1,CL1+.04,t)-.25*Math.max(0,bump(t,CL1,.4)):t<BO?.5-.12*Math.max(0,bump(t,H1,.3)):t<H2?.88+.2*bump(t,BO,.4):t<EX?.16:1;
// Schwebe: Kraft der Explosion
const ek=t=>t<EX?0:t<FA?eo((t-EX)/.38)*(1+.05*(t-EX)):t<LD?1.05*(1-Math.pow((t-FA)/(LD-FA),2)):0;
function c5pos(t){const s=v(SX-.32,.62,.02);const A0=v(SX-.62,1.62,.3);if(t<PUT)return A0.lerp(s,eio((t-.12)/(PUT-.12)));if(t<EX)return s;
 const top=v(SX-.1,3.72,.2);if(t<FA)return s.clone().lerp(top,eo((t-EX)/.38)).add(v(0,.08*(t-EX),0));
 const hd=A.head.localToWorld(v(0,.7,.05));if(t<HD){const u=(t-FA)/(HD-FA);const p=top.clone().add(v(0,.08,0)).lerp(hd,u);p.y+=hopv(u,.35);return p}
 if(t<HOP)return hd;const e=v(1.46,.335,1.0);if(t<IN)return arc(hd,e,cl((t-HOP)/(IN-HOP)),1.0);return e.add(v(0,.0,0))}
const sit=(P,k,hip,fz,fy)=>{P.hip=mix(P.hip,hip,k);P.FL=to3(P.FL,[-.36,fy,fz],k);P.FR=to3(P.FR,[.36,fy,fz],k);P.sit=k};
const LT=.86;// Höhe der Sitzfläche
function aP(t){const P=ID(t,.4);let pos=[-1.32,0,.1],ry=.4,rz=0;P.f=F({mouth:.5,lx:.7,ly:.4,up:.5,blink:bl(t,.3)});
 P.hl=[-.9,1.75,.6];P.hr=[.9,1.75,.6];
 if(t<PUT+.25)P.f=F({mouth:.5,lx:.8,ly:t<PUT?-.0:.5,up:.9,big:1.05});
 const dk=ss(PUT+.15,CL1-.3,t)*(1-ss(CL1+.05,CL1+.3,t));P.hr=to3(P.hr,[1.5,2.3,-.1],dk);if(t>CL1&&t<J1)P.f=t<CL1+.25?F({mouth:-.2,lx:.8,ly:.5,up:1.1,big:1.2}):F({mouth:.3,lx:.8,ly:.3,up:-.1,brow:-.35});
 const lt=[SX-.05,LT,-.02];
 if(t>J1-.25&&t<J1)P.hip-=.35*ss(J1-.25,J1-.05,t);
 if(t>=J1&&t<BO){const u=cl((t-J1)/(H1-J1));pos=[mix(-1.32,lt[0],u),mix(0,LT-.42*PS,u)+hopv(u,1.0),mix(.1,lt[2],u)];ry=mix(.4,0,u);sit(P,ss(.4,1,u),.55,.95,-.55);
  if(t<H1){P.hl=[-1.2,3.1,.3];P.hr=[1.2,3.1,.3];P.f=F({mouth:1,ly:.6,up:.9,big:1.1})}else{const w=t-H1,wg=Math.sin(w*16)*ss(.25,.4,w);P.hl=[-1.0,.55+.1*wg,.1];P.hr=[1.0,.55-.1*wg,.1];P.hit=.9*Math.max(0,bump(t,H1,.4));P.roll=.1*wg;pos[1]-=.03;P.f=w<.25?F({blink:.12,mouth:.3,up:.2}):F({mouth:.15,lx:.4*Math.sin(w*9),ly:.7,up:.3,brow:-.35})}}
 if(t>=BO&&t<J2){const u=cl((t-BO)/(L1-BO));pos=[mix(lt[0],-1.45,u),mix(LT-.42*PS,0,u)+hopv(u,1.5),mix(lt[2],.15,u)];ry=mix(0,.4,u);sit(P,1-ss(.3,.9,u),.55,.95,-.4);rz=6.283*eio(u);
  if(t<L1){P.hl=[-1.5,2.9,.2];P.hr=[1.5,2.9,.2];P.f=F({oh:1.1,up:1.2,big:1.35})}else{rz=0;P.hit=.9*Math.max(0,bump(t,L1,.4));P.f=t<L1+.2?F({blink:.12,mouth:-.4}):F({mouth:-.55,lx:.85,ly:.3,up:-.3,brow:-.55,big:.95});const r=ss(L1+.2,L1+.35,t);P.hl=to3(P.hl,[-.45,1.95,1.0],r);P.hr=to3(P.hr,[.45+.12*Math.sin(t*24),1.95,1.0],r);P.hip-=.45*ss(J2-.25,J2-.04,t)}}
 if(t>=J2&&t<EX){const u=cl((t-J2)/(H2-J2));pos=[mix(-1.45,lt[0],u),mix(0,LT-.02,u)+hopv(u,1.4),mix(.15,0,u)];ry=mix(.4,0,u);const tk=Math.sin(Math.PI*cl(u*1.05));P.FL[1]+=.5*tk;P.FR[1]+=.5*tk;
  if(t<H2){P.hl=[-1.1,3.5,.2];P.hr=[1.1,3.5,.2];P.f=F({mouth:u<.5?1:-.3,ly:.8,up:.6,brow:-.45,big:1.1})}else{P.hit=Math.max(0,bump(t,H2,.5));const k=ss(H2+.3,H2+.45,t)*(1-ss(EX-.42,EX-.3,t));P.hl=to3(P.hl,[-1.15,3.4,.4],k);P.hr=to3(P.hr,[1.15,3.4,.4],k);pos[1]+=.18*ss(EX-.6,EX,t)*(1+.12*Math.sin(t*60));P.f=t<H2+.28?F({blink:.12,mouth:-.2}):t<EX-.42?F({mouth:1,ly:0,up:.9,blink:.15}):F({mouth:-.2,ly:1,lx:.1,up:1.2,big:1.25});if(t>EX-.42){P.hl=[-1.3,2.0,.5];P.hr=[1.3,2.0,.5]}}}
 const gd=[-1.5,-.27*PS,.45];
 if(t>=EX&&t<ASK+20){const hv=[-.6,2.3,.35];sit(P,ss(EX,EX+.3,t),.45,1.35,.2);ry=.35;
  if(t<FA){const k=eo((t-EX)/.38);pos=[mix(lt[0],hv[0],k),mix(LT+.16,hv[1],k)+.1*(t-EX),.35*k];rz=1.0*k+.16*(t-EX);P.hl=[-1.5,2.0+.1*Math.sin(t*4),.5];P.hr=[1.5,2.0-.1*Math.sin(t*4),.5];P.f=t<EX+.35?F({oh:1.1,big:1.35,up:1.2}):F({mouth:-.1,lx:.7,ly:0,up:.9,big:1.15,blink:t>6.6&&t<6.72?.1:1})}
  else if(t<LD){const u=(t-FA)/(LD-FA);pos=[mix(hv[0],gd[0],u),mix(hv[1]+.1,gd[1],u*u),mix(.35,gd[2],u)];rz=1.17*(1-u);P.hl=[-1.3,3.0,.3];P.hr=[1.3,3.0,.3];P.f=F({oh:1,big:1.3,up:1.2,ly:.8})}
  else{pos=[...gd];const st=ss(IN+.05,IN+.5,t);P.hit=.8*Math.max(0,bump(t,LD,.4))+.6*Math.max(0,bump(t,HD,.35));P.hl=[-.95,.45,.35];P.hr=[.95,.45,.35];P.head=[0,.15,0];
   P.f=t<HD?F({blink:.12,mouth:-.3}):t<HD+.22?F({blink:.12,mouth:-.5}):F({mouth:-.12,lx:0,ly:t<ASK?-.9:0,up:.1,brow:.1,blink:.8});
   if(t>=ASK){P.f=F({oh:t<ASK+1.1&&Math.sin(t*21)>-.35?.6:0,mouth:.25,lx:.85,ly:-.15,up:.7,blink:bl(t,.2)});P.head=[-.08,.4,0];P.hr=to3(P.hr,[1.0,2.25+.07*Math.sin(t*8),1.0],ss(ASK,ASK+.2,t)*(1-ss(GRN,GRN+.2,t)))}
   if(t>=GRN)P.f=F({mouth:.9,lx:.8,ly:.1,up:.9,big:1.12,blink:bl(t,.2)});if(t>HOP)P.f=F({mouth:1,lx:.85,ly:t<IN?-.3:.2,up:.8,blink:bl(t,.2)});
   if(st>0){const Q=ID(t,.4);P.hip=mix(P.hip,1.6,st);P.FL=to3(P.FL,Q.FL,st);P.FR=to3(P.FR,Q.FR,st);P.sit=1-st;pos=[mix(gd[0],-1.5,st),mix(gd[1],0,st),mix(gd[2],.2,st)];
    P.hl=to3(P.hl,[-.95,1.75,.6],st);P.hr=to3(P.hr,[.95,1.75,.6],st);const p=ss(SH-.4,SH-.2,t)*(1-ss(SH+.05,SH+.2,t));P.hr=to3(P.hr,[1.7,2.1,.0],p);
    const h=ss(TUP+.3,TUP+.55,t);P.hr=to3(P.hr,[1.05,2.75,.1],h);const w=ss(BTN-.6,BTN-.4,t)*(1-ss(GAG-.3,GAG-.1,t));P.hl=to3(P.hl,[-1.05+.0,3.2+.0,.5],w);P.hl[0]+=.28*Math.sin(t*13)*w;
    if(t>END)P.f=F({mouth:1,lx:t<GAG-.1?.8:.85,ly:.1,up:.7,blink:bl(t,.2)})}}}
 return{P,pos,ry,rz,avg:['ry','rz']}}
function bP(t){const P=ID(t,1.7);const e=eo((t-COL)/.4),wk=(1-e)*(t>COL?1:0);step(P,t,wk);let x=mix(3.6,1.8,e);P.head=[0,-.4,0];P.f=F({mouth:.4,lx:-.8,ly:.1,up:.9,big:1.1,blink:bl(t,1.7)});if(t>COL+.55)P.f=t<9.05?F({mouth:0,lx:-.7,ly:-.2,up:1.1,big:1.1}):F({mouth:.8,lx:-.7,up:.8});
 P.head[0]+=.22*Math.max(0,Math.sin(cl((t-8.95)/.4)*Math.PI*2));
 const c=ss(9.1,9.25,t)*(1-ss(GRN+.1,GRN+.35,t));P.hr=to3(P.hr,[1.0,3.2,.5],c);
 const g=ss(IN+.1,IN+.35,t);P.hl=to3(P.hl,[-.05,2.05,1.35],g);P.hr=to3(P.hr,[.35,2.05,1.35],g);if(t>GRN)P.f=F({mouth:1,lx:t<IN?-.8:-.5,ly:t<IN?0:.4,up:.8,blink:bl(t,1.7)});if(t>END+.3)P.f=F({mouth:1,lx:-.8,up:.7,blink:bl(t,1.7)});
 return{P,pos:[x,0,-.05*1-.25],ry:-.25}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);return o};
const QU=new THREE.Quaternion().setFromAxisAngle(v(1,1,1).normalize(),Math.PI*2/3),Q0=new THREE.Quaternion();
function pose(t){const a=sm(aP,t),b=sm(bP,t);if(t>L1-.05&&t<L1+.05)a.rz=0;
 A.g.position.set(...a.pos);A.g.rotation.set(0,a.ry,a.rz);// Drehung um die Hüfte
 {const h=v(0,a.P.hip*PS,0),r=h.clone().applyEuler(new THREE.Euler(0,0,a.rz));A.g.position.add(h).sub(r)}
 A.g.updateMatrixWorld(true);A.set(a.P);A.g.updateMatrixWorld(true);const p5=c5pos(t);
 if(t<PUT+.2){const k=1-ss(PUT,PUT+.2,t),lo=q=>A.g.worldToLocal(q).toArray();a.P.hl=to3(a.P.hl,lo(p5.clone().add(v(-.33,.25,.05))),k);a.P.hr=to3(a.P.hr,lo(p5.clone().add(v(.1,.12,.33))),k);A.set(a.P)}
 B.g.visible=t>COL-.05;B.g.position.set(...b.pos);B.g.rotation.y=b.ry;B.set(b.P);
 BAG.forEach((g,i)=>{const L=8.4;let x=((i*1.2+bt(t)*.75)%L+L)%L-L/2;g.position.set(x,.73+.02*Math.abs(Math.sin(t*14+i))*(t<EX||t>ASK+1.4?1:0),-2.7)});
 // Koffer
 const e=ek(t),bul=t>H2&&t<EX?ss(H2+.35,EX,t):0,land=Math.max(0,bump(t,H2,.4)),shk=bul*.03*Math.sin(t*75);const up=eio((t-TUP)/.4),gg=0;
 SC.quaternion.copy(Q0).slerp(QU,up);SC.position.set(mix(SX,-.42,up)+shk,mix(.18,1.31,up)+hopv(up,.25),mix(0,-.1,up));SC.scale.set(1+.05*bul+.06*land,1+.32*bul-.2*land+.06*bump(t,SH,.3)*(t>SH?1:0),1+.12*bul+.05*land);
 TR.position.set(0,.22*e,0);TR.rotation.set(.12*e,0,.05*e*Math.sin(t*3));
 const la=lid(t)+(gg?-.24*ss(GAG,GAG+.15,t)*(1-ss(GAG+1.15,GAG+1.22,t))-.06*bump(t,GAG+1.22,.3):0);LG.position.set(.75*e,.44+2.45*e,-.4-.1*e);LG.rotation.set(la,0,-.38*e-.06*e*(t-EX));
 const cl_=t<SH-.35?(t>H2&&t<EX?1:0):1;LA.forEach(([g,x],i)=>{const k=t<EX?1:t<LD?0:1;g.position.set(x+[-1.05,.75][i]*e,mix(.3,.42,back((t-SH-.02-.16*i)/.18)*(t>SH+.02+.16*i?1:0))+[.75,1.0][i]*e,.45+.3*e);g.rotation.z=e*(1.2+t)*(i?1:-1)});
 HAN.position.set(1.15+.85*e,.3+.55*e,0);HAN.rotation.z=-1.1*e;WL.forEach(([g,a1,b1])=>{g.position.set(a1*(.95+.75*e),-.09+(.12+.25*(b1>0?0:1.6))*e,b1*.3+.25*e*b1);g.rotation.z=t*2*e});
 scene.updateMatrixWorld(true);
 // vier Aufgaben
 const SP=[[-.3,1.12,.6,.5],[-.12,2.45,.2,-.4],[.55,1.75,.5,.35],[1.4,1.6,.25,-.5]];CU.forEach((c,i)=>{const h=v(-.795+.53*i,.11,0);const cr=ss(CL1-.02,CL1+.05,t)*(t<J1+.3?0:1);let s=1;if(t>H1&&t<BO)s=.86;if(t>H2&&t<EX)s=.9;const w=SC.localToWorld(h.clone()),q=SP[i];
  c.g.position.copy(w).lerp(v(SX+q[0],q[1]+.12*Math.sin(t*3+i),q[2]),cl(e));c.g.quaternion.copy(SC.quaternion);if(e>0)c.g.rotation.set(.2*e*Math.sin(t*2+i),.25*e*q[3],q[3]*e*(1+.4*(t-EX)));const sq=.25*Math.max(0,bump(t,LD+.02*i,.35))+.16*Math.max(0,bump(t,PUT,.3))*(i<2?1:0)+.0;c.b.scale.set(1+.25*sq,s*(1-sq),1+.25*sq);
  c.g.visible=!(t>H2+.02&&t<EX)&&!(t>SH);
  let f=F({mouth:.8,lx:-.2+.25*(1-i),ly:-.8,up:.6,blink:bl(t,i*.6)});if(t>PUT-.05)f=F({mouth:-.3,lx:(.8-i*.55)*.6*-1,ly:-.9,up:.4,brow:-.3,blink:i<2&&t<CL1?.5:1});if(t>=H1&&t<BO)f=F({blink:.14,mouth:-.6,brow:-.3});if(t>=BO&&t<H2)f=F({oh:t>J2?.8:0,mouth:-.4,ly:-1,lx:t>J2?mix(-.8,0,cl((t-J2)/.7)):-.8,up:1,big:1.15});
  if(e>0)f=t<EX+.35||t>FA?F({oh:.9,up:1.1,big:1.3}):F({mouth:.1,lx:i%2?-.6:.6,ly:-.4,up:.8,big:1.1,blink:bl(t,i)});if(t>=LD)f=t<LD+.25?F({blink:.12,mouth:-.4}):F({mouth:t>IN?.9:.1,lx:t<HOP?-.7:.6,ly:-.4,up:.6,blink:bl(t,i*.6)});c.f(f);
  });
 // fünfte Aufgabe
 C5.g.position.copy(p5);C5.g.rotation.set(0,0,0);let s5=q5(t),w5=1;if(t>H1&&t<BO)w5=1.18;if(t>H2&&t<EX)w5=1.3;const s2=.35*Math.max(0,bump(t,PUT,.3))+.4*Math.max(0,bump(t,HD,.35))+.45*Math.max(0,bump(t,IN,.4));C5.b.scale.set(w5*(1+.4*s2),s5*(1-s2),w5*(1+.4*s2));C5.g.visible=!(t>H2+.02&&t<EX);
 if(t>=EX&&t<HD)C5.g.rotation.set(0,.3,mix(0,-.45,eo((t-EX)/.4))*(1-ss(FA+.2,HD,t))+.2*(t-EX)*(1-ss(FA,HD,t)));if(t>=HD&&t<HOP)C5.g.rotation.set(0,.25,.04*Math.sin(t*3));if(t>=HOP&&t<IN)C5.g.rotation.z=-6.283*eio((t-HOP)/(IN-HOP));if(t>=IN)C5.g.position.x+=0;
 {let f=F({mouth:.3,lx:.2,ly:.6,up:1,big:1.15});if(t>PUT)f=F({mouth:-.2,lx:-.6,ly:0,up:.8,blink:bl(t,1)});if(t>CL1)f=F({mouth:-.5,lx:-.5,ly:-.3,up:.2,brow:-.35,big:1.1});if(t>H1)f=F({blink:.14,mouth:-.7,brow:-.4});if(t>BO)f=F({oh:t>J2?1:.0,mouth:-.5,ly:-1,lx:-.3,up:1.1,big:1.25});if(t>=EX)f=t<EX+.35?F({oh:1,big:1.35,up:1.2}):F({mouth:.9,lx:-.4,ly:.4,up:.9,blink:bl(t,1)});if(t>=HD)f=t<HD+.2?F({blink:.12,mouth:-.3}):F({mouth:.0,lx:t<ASK+.3?0:.8,ly:.5*(t<ASK+.3),up:.6,blink:bl(t,1)});if(t>=GRN)f=F({mouth:1,lx:.8,ly:.3,up:1,big:1.2});if(t>=IN)f=F({mouth:1,lx:t<END?-.7:-.55,ly:-.2,up:.8,blink:t<IN+.35?.14:bl(t,1)});if(t>GAG&&t<GAG+.4)f=F({mouth:.6,ly:-1,up:.9});C5.f(f)}
 {const on=t>IN+.3;const pw=C5.g.position,wv=Math.sin(t*14);c5h.forEach((l,i)=>{l.g.visible=on;const s=i?1:-1,o=pw.clone().add(v(s*.27,.26,.1));l.set(o,o.clone().add(i?v(.16,-.12,.12):v(-.2+.08*wv,.3,.1)),.2,.2,v(s,-.3,0))})}
 {const u=cl((t-GAG)/.4);SUNG.visible=t>GAG;SUNG.position.y=t<GAG+.4?1.5*(1-u*u):.05*Math.max(0,bump(t,GAG+.4,.3));SUNG.rotation.z=.5*(1-u)}
 // Wagen
 {const k=1-Math.pow(1-cl((t-GRN+.25)/.45),3);TROL.visible=t>GRN-.25;TROL.position.set(mix(4.2,1.5,k)+.03*bump(t,IN,.4),-.04*Math.max(0,bump(t,IN,.3)),1.0);TROL.rotation.z=.05*bump(t,GRN+.2,.4)}
 // Staub und Sterne
 DS.forEach((q,i)=>{const T0=i<14?H1:i<30?H2:LD,u=(t-T0)/.6;q.visible=u>0&&u<1;if(!q.visible)return;const a2=hash(i,1)*6.283,r=.9+1.1*hash(i,2)*eo(u);const cx=i<30?SX:(i%2?SX:-1.5);q.position.set(cx+Math.cos(a2)*r*1.15,.08+.4*hash(i,3)*u,.3+Math.sin(a2)*r*.5);q.scale.setScalar((.07+.1*hash(i,4))*(1-u))});
 STR.forEach((q,i)=>{const on=t>L1+.05&&t<J2-.1;q.visible=on;const h=A.head.localToWorld(v(0,1.0,0)),an=t*6+i*1.257;q.position.set(h.x+.55*Math.cos(an),h.y+.12,h.z+.4*Math.sin(an));q.rotation.set(t*3,t*4,0);q.scale.setScalar(on?back((t-L1-.05)/.2):.01)});
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,264,-.1,1585],[J1-.1,264,-.1,1585],[H1,252,-.08,1585],[BO,252,-.08,1585],[L1,248,-.08,1585],[J2,248,-.08,1585],[J2+.45,224,.0,1585],[H2,224,.0,1585],[EX-.05,238,.06,1585],[EX+.25,205,.02,1600],[FA,205,.02,1600],[LD+.1,218,.02,1575],[ASK+.3,222,.02,1575],[GRN-.2,214,.1,1560],[END-.2,214,.1,1560],[END+.4,204,.1,1290],[99,204,.1,1290]];
let PP=200;function camSet(t){const yw=.03*Math.sin(t*.6);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));PP=r[0];const sh=[[H1,.06],[L1,.04],[H2,.18],[EX,.14],[LD,.1],[IN,.03]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);const[a,b]=P0(...r,.07,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=BG;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.75,['80 Prozent Pensum,','100 Prozent Arbeit?'],97],[3.85,7.6,['Das geht','so nicht zu.'],118],[ASK-.3,END-.12,['«Was fällt weg, wenn','ich reduziere?»'],90],[END,99,['Frag heute, welche','Aufgabe wegfällt.'],100]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,84,336+j*fs*1.03+(1-k)*30));x.globalAlpha=1});
 const k=t>BTN?back((t-BTN)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,58);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-392,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(320,0);x.lineTo(388,0);x.moveTo(366,-21);x.lineTo(388,0);x.lineTo(366,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
