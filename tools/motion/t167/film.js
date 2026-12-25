import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t167 Genickt und nichts verstanden: der Kopf wird beim Nicken zum Wackelkopf auf einer Feder, die Waschmaschine schäumt über, eine Nachfrage setzt den Kopf wieder fest. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t166, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const HT=[.45,1.15,1.85,2.5],BYE=3.15,P1=4.3,P2=4.85,P3=5.4,BACK=6.4,ASK=7.0,SNAP=7.35,LAUGH=7.75,FLAP=8.15,PRESS=8.75,SUCK=8.9,POPS=9.85,LAND=10.2,END=10.4,TB=12.85,TH=13.15,PUSH=13.6;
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
// Wäscherei
{const wm=M(CM,{roughness:.95});wm.color.multiplyScalar(.88);box(wm,scene,16,4.05,.2,0,2.025,-1.55,.005);box(M(WH),scene,16,.35,3.4,0,-.175,.15,.02);box(M(AP),scene,16,.16,.05,0,.08,-1.42,.01)}
// Wäscheleine
const LN=[];{const ln=mesh(CYL,M(S2),scene);ln.scale.set(.015,7,.015);ln.rotation.z=Math.PI/2;ln.position.set(0,3.8,-1.2);const cs=[YE,BL,AP,WH,YE,BL,AP];cs.forEach((c,i)=>{const g=mkG();g.position.set(-2.35+i*.78,3.8,-1.2);const m=M(c);if(i%3==1){for(const q of[-.09,.09])box(m,g,.15,.56,.05,q,-.34,0,.05);box(m,g,.34,.14,.05,0,-.08,0,.04)}else{box(m,g,.4,.5,.05,0,-.3,0,.05);for(const q of[-1,1]){const s=box(m,g,.24,.16,.05,q*.25,-.16,0,.04);s.rotation.z=q*-.5}}for(const q of[-.13,.13])box(M(BD),g,.035,.12,.07,q,0,.02,.01);LN.push(g)})}
// Korb links hinten
{const g=mkG();g.position.set(-2.25,0,-.95);cyl(M(AP),g,.42,.34,.6,.3);const c=[WH,YE,BL,WH];c.forEach((q,i)=>sph(M(q),g,[.22,.15,.2],[(i%2-.5)*.36,.62+.07*(i>1),(i>1?-.1:.14)]))}
// Maschine
const MX=.32,MZ=-.78,MA=mkG(),MB=mkG(MA),MM=M(BL,{roughness:.45}),MD=M(BD);MA.position.set(MX,0,MZ);
box(MM,MB,1.75,2.05,1.1,0,1.06,0,.14);box(M(WH),MB,1.55,.36,.06,0,1.84,.55,.07);const DOOR=mkG(MB);DOOR.position.set(0,.68,.56);{const r=mesh(new THREE.TorusGeometry(.44,.085,14,44),M(WH),DOOR);const gl=mesh(new THREE.SphereGeometry(.42,30,20),M(0x9fb2ff,{roughness:.2}),DOOR);gl.scale.z=.3;sph(M(WH),DOOR,[.07,.13,.03],[-.18,.17,.11]).rotation.z=-.6}
for(const q of[-.6,.6])box(MD,MB,.3,.1,.8,q,.05,0,.03);
const BT=[];{const y=M(YE);for(let i=0;i<8;i++){const o=cyl(y,MB,.055,.055,.09,0);o.rotation.x=Math.PI/2;o.position.set(-.18+.24*(i%4),1.915-.15*Math.floor(i/4),.6);BT.push(o)}}
const BGM=M(YE),BIG=cyl(BGM,MB,.13,.13,.12,0);BIG.rotation.x=Math.PI/2;BIG.position.set(-.56,1.84,.61);
const FLP=mkG(MB);FLP.position.set(.18,2.05,.63);box(MD,FLP,1.02,.36,.05,0,-.2,0,.05);
const mfg=mkG(MB);mfg.position.set(0,1.3,.42);const mf0=face(mfg,.13,.27,.13,.06),mfMouth=mfg.children.slice(-2);
// Zeichen und Blasen
function icon(k,m,p){const g=mkG(p);if(k==0){const c=mesh(new THREE.TorusGeometry(.13,.055,10,26),m,g);for(let i=0;i<8;i++){const b=box(m,g,.075,.09,.09,.2*Math.cos(i*.785),.2*Math.sin(i*.785),0,.01);b.rotation.z=i*.785-Math.PI/2}}
 else if(k==1){const s=new THREE.Shape();[[.05,.24],[-.14,-.03],[-.01,-.03],[-.06,-.25],[.15,.05],[.02,.05]].forEach(([a,b],i)=>i?s.lineTo(a,b):s.moveTo(a,b));const o=mesh(new THREE.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.02,bevelThickness:.01}),m,g);o.position.z=-.035}
 else if(k==2){const o=mesh(new THREE.TorusGeometry(.15,.045,10,30,4.7),m,g);const c=mesh(new THREE.ConeGeometry(.1,.16,3),m,g);c.position.set(.02,-.15,0);c.rotation.z=-1.57;c.scale.z=.5}
 else{for(let i=0;i<3;i++)box(m,g,.36-.08*i,.065,.07,-.04*i,.12-.12*i,0,.02)}return g}
const BU=[0,1,2,3,2].map(k=>{const g=mkG();box(M(BD),g,.68,.58,.12,0,0,0,.15);const t=mesh(new THREE.ConeGeometry(.1,.24,3),M(BD),g);t.position.set(.18,-.33,0);t.rotation.z=Math.PI+.35;t.scale.z=.4;icon(k,M(WH,{emissive:0xffffff,emissiveIntensity:.25}),g).position.z=.09;return g});
const OR=[0,1,2,3].map(k=>{const g=icon(k,M(YE),scene);return g});
// Socken
const mkSock=c=>{const g=mkG(),m=M(c);const a=mesh(new THREE.CapsuleGeometry(.11,.3,8,16),m,g);a.position.y=.12;const b=mesh(new THREE.CapsuleGeometry(.11,.18,8,16),m,g);b.rotation.z=Math.PI/2;b.position.set(.1,-.08,0);const r=mesh(new THREE.TorusGeometry(.105,.035,8,20),M(WH),g);r.rotation.x=Math.PI/2;r.position.y=.33;return g};const SK=[YE,BL,BL].map(mkSock);SK[0].scale.setScalar(1.25);
// Schaum
const FMAT=M(0xf4f8ff,{roughness:.35,emissive:0xffffff,emissiveIntensity:.08}),FG=new THREE.SphereGeometry(1,20,14);
const DP=v(MX,.68,-.1),FO=[...Array(150)].map((_,i)=>{const x=-2.75+5.5*hash(i,1),z=-.05+1.35*hash(i,2),top=1.22-.12*Math.abs(x)+.18*Math.sin(x*3.1),y=hash(i,3)*Math.max(.1,top-.35*z)*.97+.05,r=.2+.24*hash(i,4);const o=mesh(FG,FMAT);o.castShadow=false;return{o,p:v(x,y,z),r,d:Math.hypot(x-MX,(y-.68)*1.4,z)+.5*hash(i,6)}}).sort((a,b)=>a.d-b.d);
FO.forEach((f,i)=>{const n=i/FO.length;f.t0=n<.14?P1+.12+n*2:n<.4?P2+.1+(n-.14)*1.6:P3+.08+(n-.4)*.75});
// Stapel saubere Wäsche
const ST=mkG();[[WH,0],[YE,.12],[WH,.24]].forEach(([c,y])=>box(M(c),ST,.62,.11,.42,0,y,0,.05));
// Leute
const A=mkMan({shirt:0xffffff,trim:BL,pants:BD,hair:S1,shoe:YE}),C=mkMan({shirt:YE,trim:0xffffff,pants:0xffffff,hair:S2,shoe:BL,bun:1});
const GL=M(WH,{emissive:0xffffff,emissiveIntensity:.1});for(const p of[A,C])p.HL.material=p.HR.material=GL;
// Feder unter dem Kopf
const COIL=mkG(A.g);{class Hx extends THREE.Curve{getPoint(u){const a=u*Math.PI*2*4.5;return v(.24*Math.cos(a),u,.24*Math.sin(a))}}mesh(new THREE.TubeGeometry(new Hx(),140,.05,8),M(BD),COIL)}
const POOL=[WH,BL,YE].map(c=>[...Array(46)].map(()=>{const o=mesh(SPH,M(c));o.castShadow=false;o.visible=false;return o}));
const nn=(t,t0,d=.5)=>{const u=(t-t0)/d;return u<0||u>1?0:Math.sin(u*Math.PI)*Math.sin((t-t0)*30)};
const EA=[.12,.42,.78,1.12];
function spr(t){let e=0,th=0,nd=0;HT.forEach((h,i)=>{const u=t-h;if(u<0)return;const d=EA[i]-(i?EA[i-1]:0);e+=d*(1-Math.exp(-7*u)*Math.cos(19*u));th+=[.12,.25,.42,.55][i]*Math.exp(-.9*u)*Math.sin(9.5*u);nd+=[.4,.5,.55,.6][i]*Math.exp(-1.9*u)*Math.sin(15*u)});
 for(const[h,a]of[[P1,.18],[P2,.25],[P3,.5]]){const u=t-h;if(u>0){th+=a*Math.exp(-1.1*u)*Math.sin(9.5*u);e+=.12*Math.exp(-3*u)*Math.sin(16*u)}}
 if(t>3)th+=.07*Math.sin(t*4.2);let k=1-back((t-SNAP+.12)/.16)*(t>SNAP-.12?1:0);e*=k;th*=Math.max(0,k);nd*=Math.max(0,k);if(t>TH){const u=t-TH,q=1-ss(PUSH-.08,PUSH+.02,t);e+=.5*(1-Math.exp(-7*u)*Math.cos(19*u))*q;th+=.3*Math.exp(-1.5*u)*Math.sin(9.5*u)*q}
 return{e:Math.max(0,e),th,nd}}
const axv=t=>t<3.95?-1.35:t<PRESS-.55?mix(-1.35,-.98,eio((t-3.85)/.35)):t<LAND?mix(-.98,-1.06,ss(PRESS-.5,PRESS-.3,t)):mix(-1.06,-1.32,eio((t-LAND)/.4));
const btn=(w,ax)=>[(w[0]-ax)/.6,w[1]/.6,(w[2]-.35)/.6];
const WB=[[MX-.18,1.915,.0],[MX+.06,1.765,.0],[MX-.18,1.765,0],[MX-.56,1.84,.02]];
function aP(t){const P=ID(t,1),ax=axv(t);P.hl=[-.72,1.75,.7];P.hr=[.72,1.75,.7];step(P,t,ss(3.88,3.95,t)*(1-ss(4.12,4.2,t)));
 const n=HT.filter(h=>t>=h).length,dz=t>HT[1]&&t<SNAP;P.head=[0,.3,0];
 P.f=F({mouth:1,lx:.8,up:.7,blink:bl(t,.3)});if(n)P.f=F({mouth:n>2?.55:.9,lx:dz?.7*Math.sin(t*(5+n*2)):.7,ly:dz?.7*Math.cos(t*(5+n*2)):0,up:.6+.13*n,big:1+.08*n});
 if(t>BYE&&t<3.85){P.f=F({mouth:.7,lx:.8,up:.95,big:1.2});const k=ss(BYE+.1,BYE+.3,t)*(1-ss(3.7,3.85,t));P.hr=to3(P.hr,[1.2,3.0,.6],k)}
 if(t>=3.85&&t<P3+.1){P.f=F({mouth:-.1,lx:.7,ly:.1,up:1,big:1.25,brow:-.25});for(const[a,i]of[[P1,0],[P2,1],[P3,2]]){const k=ss(a-.28,a-.04,t)*(1-ss(a+.08,a+.28,t));P.hr=to3(P.hr,btn(WB[i],ax),k)}}
 if(t>=P3+.1&&t<ASK-.1){P.f=F({mouth:-.25,lx:t<6.05?.3:t<6.45?-.8:.9,ly:t<5.8?.3:0,up:1.05,big:1.28,brow:-.35,blink:Math.abs(t-6.02)<.05||Math.abs(t-6.5)<.05?.1:1});P.hl=[-1.0,2.7,.5];P.hr=[1.0,2.7,.5]}
 if(t>=ASK-.1&&t<SNAP){P.f=F({oh:Math.sin(t*24)>-.3?.8:.3,lx:.8,up:.9,brow:-.15,big:1.15});P.hr=[1.05,3.1,.7];P.hl=[-1.0,2.4,.5]}
 if(t>=SNAP&&t<LAUGH+.1){P.f=F({oh:t<ASK+.75&&Math.sin(t*24)>-.3?.7:0,mouth:.3,lx:.8,up:.9,big:1.15,blink:Math.abs(t-SNAP-.03)<.05?.1:1});P.hit=.7*Math.max(0,bump(t,SNAP,.4));P.hr=[1.0,2.9,.7]}
 if(t>=LAUGH+.1){P.f=F({mouth:1,lx:.8,ly:.1,up:.7,blink:bl(t,.3)});P.head=[-.02,.45,0]}
 {const k=ss(PRESS-.3,PRESS-.04,t)*(1-ss(PRESS+.25,PRESS+.5,t));P.hr=to3(P.hr,btn([WB[3][0],WB[3][1],.02+.04*(t<PRESS?1:0)],ax),k)}
 if(t>SUCK+.1&&t<POPS+.3){P.f=F({oh:.6,lx:.7,ly:-.3,up:1,big:1.2})}
 if(t>POPS+.3){const w=Math.sin(t*6.8);P.f=F({mouth:1,lx:.6,ly:.1,up:.6,blink:bl(t,.3)});P.roll=.045*w;P.head=[-.05,.3,.05*w];const k=ss(LAND,LAND+.25,t)*(1-ss(11.5,11.8,t));P.hl=to3(P.hl,[-1.1,3.55+.12*w,.5],k);P.hr=to3(P.hr,[1.15,3.55-.12*w,.5],k)}
 if(t>TB){const a=ss(PUSH-.3,PUSH-.1,t)*(1-ss(PUSH+.35,PUSH+.6,t));P.head=[0,.35,0];P.f=t<TH?F({mouth:.5,lx:.9,ly:.4,up:.9}):t<PUSH?F({mouth:.1,lx:.3,ly:-.5,up:1.1,big:1.25}):F({mouth:1,lx:.8,up:.7,brow:-.1,blink:Math.abs(t-PUSH)<.06?.1:bl(t,.3)});const yy=3.62+.5*(1-ss(PUSH-.1,PUSH+.02,t));P.hr=to3(P.hr,[.8,yy,.45],a);P.hl=to3(P.hl,[-.8,yy,.45],a);P.hit=.5*Math.max(0,bump(t,PUSH,.4))}
 return{P,pos:[ax,0,.35]}}
const cxv=t=>t<BYE+.25?1.88:t<5?mix(1.88,3.9,eio((t-BYE-.25)/.55)):mix(3.9,1.95,eo((t-BACK)/.5));
function cP(t){const P=ID(t,2);step(P,t,ss(BYE+.25,BYE+.35,t)*(1-ss(4,4.1,t))+ss(BACK,BACK+.05,t)*(1-ss(BACK+.35,BACK+.45,t)));P.hl=[-.7,1.8,.75];P.hr=[.75,1.75,.7];
 const w=Math.sin(t*15),talk=t<BYE-.1;P.head=[0,-.35,.04*Math.sin(t*9)];P.f=talk?F({oh:Math.sin(t*31)>-.35?.85:.3,lx:-.8,up:.75,blink:bl(t,1)}):F({mouth:1,lx:-.7,up:.6,blink:bl(t,1)});
 if(talk){P.hl=[-1.2,2.75+.45*w,.8];P.hr=[1.0,2.6-.4*w,.8];P.roll=.05*Math.sin(t*7)}
 else if(t<BYE+.5){const k=ss(BYE-.1,BYE+.08,t);P.hr=to3(P.hr,[1.05,3.3,.6],k)}
 if(t>=BACK&&t<LAUGH){P.f=F({oh:t<ASK+.1?1.1:0,mouth:.2,lx:-.8,up:1.2,big:1.35});P.head=[-.05,-.35,0];P.hl=[-1.0,2.9,.6];P.hr=[1.0,2.9,.6]}
 if(t>=LAUGH){const h=t<FLAP?Math.sin(t*24)*.05:0;P.f=F({mouth:1,lx:-.8,ly:0,up:.75,blink:t<FLAP-.1?.35:bl(t,1)});P.head=[-.1+h,-.4,h];P.hip+=h*.8;const cx=cxv(t),k=ss(FLAP-.2,FLAP,t)*(1-ss(FLAP+.3,FLAP+.5,t)),q=ss(FLAP+.32,FLAP+.5,t)*(1-ss(PRESS+.1,PRESS+.4,t));P.hl=to3(P.hl,[(MX+.72-cx)/.6,mix(3.55,2.95,ss(FLAP,FLAP+.22,t)),.2],k);P.hl=to3(P.hl,[-1.9,3.05,.35],q)}
 if(t>SUCK+.1&&t<POPS+.15)P.f=F({oh:.6,lx:-.8,ly:-.4,up:1,big:1.2});
 if(t>POPS){const k=ss(POPS,LAND-.05,t);P.hl=to3(P.hl,[-.5,2.15,1.05],k);P.hr=to3(P.hr,[.5,2.15,1.05],k);P.hit=.4*Math.max(0,bump(t,LAND,.4));if(t>LAND){const w=Math.sin(t*6.8+.5);P.roll=.045*w;P.head=[-.05,-.3,.05*w];P.f=F({mouth:1,lx:-.6,up:.6,blink:bl(t,1)})}}
 if(t>TB-.15){P.roll=0;P.head=[0,-.4,0];P.f=t<TH?F({oh:Math.sin(t*31)>-.35?.85:.3,lx:-.8,up:.75}):t<PUSH+.05?F({mouth:.2,lx:-.8,ly:.3,up:1.1,big:1.25}):F({mouth:1,lx:-.8,up:.7,blink:.35})}
 return{P,pos:[cxv(t),0,.35]}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);return o};
const cB=new THREE.Color(BL),cG=new THREE.Color(GR),cBD=new THREE.Color(BD),cY=new THREE.Color(YE),cW=new THREE.Color(WH);
function burst(pi,t,t0,X,Y,Z,n,s,up,off){const u=t-t0;if(u<0||u>.9)return;for(let i=0;i<n;i++){const o=POOL[pi][(off+i)%46],a=hash(i,t0)*6.28,w=s*(.5+hash(i,3));o.visible=true;o.position.set(X+Math.cos(a)*w*u*2.2,Math.max(.03,Y+up*(.5+hash(i,5))*u*4-5.5*u*u),Z+Math.sin(a)*w*u*1.1+.2);o.scale.setScalar((.05+.07*hash(i,7))*(1-ss(.5,.9,u)))}}
const ab=v(0,0,0);
[...OR,...BU].forEach(g=>g.traverse(o=>o.castShadow=false));
const mfB=[2,5].map(i=>mfg.children[i]);
function pose(t){POOL.forEach(P=>P.forEach(o=>o.visible=false));LN.forEach((g,i)=>g.rotation.z=.05*Math.sin(t*2.2+i*.8)+.12*bump(t,P3,.5));
 const a=sm(aP,t),c=sm(cP,t),s=spr(t);A.g.position.set(...a.pos);C.g.position.set(...c.pos);A.set(a.P);C.set(c.P);C.g.visible=c.pos[0]<3.7;
 {const b=A.head.position.clone(),d=v(Math.sin(s.th),Math.cos(s.th),0);COIL.visible=s.e>.04;COIL.position.copy(b).add(v(0,-.78,-.05));A.head.position.add(d.clone().multiplyScalar(s.e)).add(v(0,-Math.abs(s.th)*.0,0));A.head.rotation.x+=s.nd;A.head.rotation.z+=-s.th*.9;const q=A.head.position.clone().addScaledVector(v(Math.sin(s.th*.9),Math.cos(s.th*.9),0),-.55).sub(COIL.position),l=q.length();COIL.quaternion.setFromUnitVectors(UP,q.clone().normalize());COIL.scale.set(1,l,1)}
 A.g.updateWorldMatrix(true,true);C.g.updateWorldMatrix(true,true);
 const AH=A.head.localToWorld(v(0,.1,.3)),CM_=C.head.localToWorld(v(-.55,-.1,.7));
 // Blasen fliegen in den Kopf
 [...HT,TH].forEach((h,i)=>{const g=BU[i],d=i==4?.3:i?.5:.6,u=(t-h+d)/d;g.visible=u>0&&u<1;if(u>0&&u<1){const w=cl(u);g.position.copy(arc(CM_.clone().add(v(-.25,.35,.1)),AH,w*w,.45));g.scale.setScalar(back(u/.3)*(1-.55*w*w*w));g.rotation.z=-.3*w}});
 OR.forEach((g,i)=>{const k=back((t-HT[i])/.2)*(t>HT[i]?1:0)*(1-ss(SNAP-.05,SNAP+.1,t));g.visible=k>.01;const an=t*3.2+i*1.571,c0=A.head.localToWorld(v(0,.55,0));g.position.set(c0.x+.72*Math.cos(an),c0.y+.12*Math.sin(an*1.0+1),c0.z+.55*Math.sin(an));g.scale.setScalar(Math.max(.001,k*.95));g.rotation.y=.3*Math.sin(an)});
 [...HT,TH].forEach((h,i)=>burst(2,t,h,-1.05,2.35+.5*(EA[i-1]||0),.6,4,.6,.3,i*5));
 // Maschine
 const rum=(ss(P1,P1+.1,t)*.012+ss(P2,P2+.1,t)*.02+ss(P3-.1,P3,t)*.04)*(1-ss(P3+.35,P3+.7,t));const gul=ss(SUCK,SUCK+.1,t)*(1-ss(9.65,9.8,t));
 const big=Math.max(0,bump(t,P3+.05,.4)),pp=Math.max(0,bump(t,POPS,.4));MB.rotation.z=rum*Math.sin(t*52)+.012*gul*Math.sin(t*40);MB.scale.set(1+.1*big+.07*pp+.05*ss(SUCK+.3,9.6,t)*(1-ss(POPS-.05,POPS+.05,t)),1-.09*big-.06*pp+.03*gul*Math.sin(t*18),1+.04*big);
 DOOR.scale.setScalar(1+.12*gul*(.5+.5*Math.sin(t*22))+.18*big+.18*pp);
 const g=ss(PRESS,PRESS+.1,t);MM.color.copy(cB).lerp(cG,g);MM.emissive.set(GR);MM.emissiveIntensity=.12*g;BGM.color.copy(cY).lerp(cBD,g);
 [[P1,BT[0]],[P2,BT[5]],[P3,BT[4]]].forEach(([p,o])=>o.position.z=.6-.04*ss(p-.03,p,t)*(1-ss(p+.1,p+.2,t)));BIG.position.z=.61-.05*ss(PRESS-.03,PRESS,t)*(1-ss(PRESS+.15,PRESS+.3,t));BIG.scale.setScalar(1+.3*Math.max(0,bump(t,FLAP+.3,.4)));
 FLP.rotation.x=-1.62*(1-back((t-FLAP)/.24)*(t>FLAP?1:0))+.0;
 mf0(t<BYE?F({lx:.7*Math.sin(t*2.2),ly:.3,up:.5,blink:bl(t,.8)}):t<P1?F({lx:-.8,ly:.6,up:.8,big:1.1,blink:bl(t,.8)}):t<P3+.4?F({lx:.5*Math.sin(t*30),ly:.4,up:1.1,big:1.25,brow:-.3}):t<FLAP?F({lx:-.7,ly:.7,up:.9,brow:-.35,blink:Math.abs(t-6.25)<.05?.1:.85}):t<PRESS?F({lx:0,ly:.8,up:.9}):t<9.75?F({blink:.12,up:.4,brow:.25}):F({lx:t>TB?-.6:0,ly:.1,up:.7,blink:t<10.6?.3:bl(t,.8)}));mfMouth.forEach(o=>o.visible=false);mfB.forEach(o=>{o.position.y=Math.min(o.position.y,.27);o.position.z=.2});
 // Schaum
 FO.forEach((f,i)=>{const o=f.o,k=back((t-f.t0)/.28)*(t>f.t0?1:0),q=cl((t-SUCK-.45*(i/FO.length))/.34),e=q*q;o.visible=k>.01&&q<1;if(!o.visible)return;const u=cl((t-f.t0)/.3);const p=DP.clone().lerp(f.p,eo(u));p.y+=.03*Math.sin(t*2.4+i);p.lerp(DP,e);o.position.copy(p);o.scale.setScalar(f.r*k*(1-.75*e))});
 burst(0,t,P1+.05,MX,.7,.2,22,.9,.6,0);burst(0,t,P2+.05,MX,.8,.2,30,1.2,.8,0);burst(0,t,P3+.05,MX,1.0,.3,44,1.7,1.2,0);
 // Socken: gelb auf den Kopf, blau auf die Leine, apricot in den Schaum
 {const top=A.head.localToWorld(v(.05,.86,.05)),u=cl((t-P3-.08)/.6);const sk=SK[0];sk.visible=t>P3+.08&&t<LAND+99;if(t<SNAP+.02||true){sk.position.copy(arc(DP,top,u,.6));sk.rotation.z=u<1?-9.4*u:-9.42+3.14+A.head.rotation.z+3.14}
  const fall=cl((t-SNAP)/.5);if(t>SNAP){const st=v(-.98,2.62,.4);sk.position.copy(arc(top,v(-2.2,.86,-.8),fall,.7));sk.rotation.z=6*fall}
  const s1=SK[1],u1=cl((t-P3-.05)/.55);s1.visible=t>P3+.05;s1.position.copy(arc(DP,v(.38,3.5,-1.12),u1,.2));s1.rotation.z=u1<1?6.28*u1:.25*Math.sin(t*5)*Math.exp(-(t-6)*.8);
  const s2=SK[2],u2=cl((t-P3-.1)/.7);s2.visible=t>P3+.1&&t<SUCK+.5;const q2=ss(SUCK+.1,SUCK+.45,t);s2.position.copy(arc(DP,v(-2.0,1.12,1.15),u2,1.1)).lerp(DP,q2);s2.rotation.z=-7*u2;s2.scale.setScalar(1-.8*q2)}
 // saubere Wäsche
 {const u=cl((t-POPS)/(LAND-POPS)),h=C.HL.getWorldPosition(v(0,0,0)).add(C.HR.getWorldPosition(v(0,0,0))).multiplyScalar(.5).add(v(0,.17,.05));ST.visible=t>POPS;ST.position.copy(arc(DP,h,u,.7));ST.rotation.set(0,u<1?0:C.g.rotation.y,u<1?-6.28*u:0);ST.scale.setScalar(mix(.4,1,eo(u*1.5)))}
 burst(0,t,POPS,MX,.8,.2,12,.8,.6,0);burst(2,t,PRESS,MX-.56,1.8,.0,10,.7,.3,0)}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,206,0,1340],[5.6,206,0,1340],[6.3,216,-.15,1375],[7.0,216,-.15,1375],[7.5,206,0,1340],[END-.1,206,0,1340],[END+.5,196,0,1275],[99,196,0,1275]];
function camSet(t){const yw=.03*Math.sin(t*.6);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const sh=[[P1,.02],[P2,.05],[P3,.13],[SNAP,.05],[POPS,.04]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);const[a,b]=P0(...r,.05,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.35,['Genickt und','nichts verstanden?'],92],[3.42,6.92,['Und jetzt','bist du allein.'],116],[7.0,10.3,['«Zeigst du es mir','nochmals?»'],112],[END,99,['Frag heute bei einer','Sache nach.'],96]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:322)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
