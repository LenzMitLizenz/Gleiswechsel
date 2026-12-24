import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t160 Der Satz in den Backen: Abschied in der Garage, der Satz platzt erst am letzten Tag heraus, der Film läuft zurück, derselbe Satz an einem normalen Tag. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t159, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const PO=1.45,HITB=1.85,DRP=2.3,CUP=4.35,RW=5.85,RW0=6.6,DAY=7.15,PO2=8.25,CU2=9.15,TAKE=10.15,END=11.05;
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.localClippingEnabled=true;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-7,near:1,far:60});key.position.set(-4,9,19);key.target.position.set(0,0,0);scene.add(key,key.target);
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
const WZ=-2.1,WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);
box(M(WH),scene,18,.24,8,0,-.12,1.0);box(WM,scene,18,4.8,.2,0,2.4,WZ-.1,.005);box(M(BL),scene,18,.9,.06,0,.45,WZ+.03,.01);box(M(YE),scene,18,.07,.08,0,.93,WZ+.04,.02);
// Auto
{const g=new THREE.Group();scene.add(g);g.position.set(-1.75,0,-1.2);const b=M(BL),d=M(BD);box(b,g,3.1,.62,1.1,0,.72,0,.2);box(b,g,1.75,.62,1.0,.12,1.25,0,.24);for(const[x,w]of[[-.3,.62],[.5,.68]])box(M(WH),g,w,.36,1.02,x,1.27,0,.08);for(const x of[-.95,.95]){const w=mesh(new THREE.CylinderGeometry(.34,.34,.24,36),M(S1),g);w.rotation.x=Math.PI/2;w.position.set(x,.34,.5);const h=mesh(new THREE.CylinderGeometry(.16,.16,.26,28),M(WH),g);h.rotation.x=Math.PI/2;h.position.set(x,.34,.5)}sph(M(YE),g,[.06,.12,.14],[1.53,.8,.35]);box(M(WH),g,.3,.05,.06,-.75,.86,.56,.02)}
// Werkzeugwand und Uhr
box(M(AP),scene,1.75,.95,.06,-1.75,2.75,WZ+.04,.04);for(let i=0;i<5;i++){const g=new THREE.Group();scene.add(g);g.position.set(-2.4+i*.33,2.75,WZ+.12);box(M([BD,YE,S1,YE,BD][i]),g,.09,.5+.08*(i%2),.05,0,0,0,.03);const r=mesh(new THREE.TorusGeometry(.1,.04,10,22,4.6),M([BD,YE,S1,YE,BD][i]),g);r.position.y=.33;r.rotation.z=-.7}
const CK=new THREE.Group();scene.add(CK);CK.position.set(.25,2.95,WZ+.1);{const c=mesh(new THREE.CylinderGeometry(.44,.44,.09,48),M(BD),CK);c.rotation.x=Math.PI/2;const w=mesh(new THREE.CylinderGeometry(.37,.37,.1,48),M(WH),CK);w.rotation.x=Math.PI/2;w.position.z=.01}const CH1=new THREE.Group(),CH2=new THREE.Group();CK.add(CH1,CH2);box(M(NB),CH1,.05,.24,.03,0,.1,.09,.02);box(M(NB),CH2,.035,.33,.03,0,.14,.1,.015);
// Schrank mit Tür
const CX=2.2,CB=new THREE.Group();scene.add(CB);CB.position.set(CX,0,-1.45);box(M(BD),CB,1.5,3.0,.1,0,1.5,-.45,.02);for(const s of[-1,1])box(M(BD),CB,.1,3.0,1,s*.72,1.5,0,.02);box(M(BD),CB,1.5,.1,1,0,2.97,0,.02);box(M(CM,{emissive:CM,emissiveIntensity:.35}),CB,1.34,2.8,.04,0,1.5,-.38,.01);const DO=new THREE.Group();CB.add(DO);DO.position.set(.72,0,.5);box(M(YE),DO,1.44,2.92,.08,-.72,1.5,.04,.04);box(M(BD),DO,.08,.36,.1,-1.28,1.5,.12,.03);box(M(WH),DO,.62,.4,.03,-.72,2.3,.09,.03);
// Girlande
const GA=new THREE.Group();scene.add(GA);{const c=[YE,BL,WH,AP,BD];for(let i=0;i<15;i++){const u=i/14,x=-3.1+6.4*u,y=3.95-.45*Math.sin(u*Math.PI*2)**2,s=new THREE.Shape();s.moveTo(-.17,0);s.lineTo(.17,0);s.lineTo(0,-.36);s.closePath();const o=mesh(new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),M(c[i%5]),GA);o.position.set(x,y,-1.0);o.rotation.z=.12*Math.cos(u*12)}}
// Leute
const ms=.68,YOU=mkMan({shirt:YE,trim:0xffffff,pants:BD,hair:S1,shoe:0xffffff}),BO=mkMan({shirt:0xffffff,trim:BL,pants:S2,hair:S2,shoe:BD,bun:1}),HE=mkMan({shirt:BL,trim:0xffffff,pants:S2,hair:S1,shoe:YE});for(const p of[YOU,BO,HE])p.g.scale.setScalar(ms);
const SKM=M(AP,{emissive:AP,emissiveIntensity:.12});const CHK=[-1,1].map(s=>sph(SKM,YOU.head,[.3,.3,.3],[s*.42,-.3,.42]));
const coneH=(p,c1,c2)=>{const g=new THREE.Group();p.head.add(g);const c=mesh(new THREE.ConeGeometry(.36,.85,30),M(c1),g);c.position.y=1.15;sph(M(c2),g,[.13,.13,.13],[0,1.6,0]);const r=mesh(new THREE.TorusGeometry(.35,.05,8,30),M(c2),g);r.rotation.x=Math.PI/2;r.position.y=.75;return g};const HY=coneH(YOU,BL,0xffffff),HB=coneH(BO,YE,0xffffff);
// Kiste, Blumen, Reifen, Becher
const KI=new THREE.Group();scene.add(KI);{const m=M(AP);box(m,KI,1.05,.62,.06,0,.31,.36,.02);box(m,KI,1.05,.62,.06,0,.31,-.36,.02);for(const s of[-1,1])box(m,KI,.06,.62,.72,s*.5,.31,0,.02);box(m,KI,1,.06,.7,0,.04,0,.02);box(M(WH),KI,.36,.2,.02,0,.34,.4,.01);const p=mesh(new THREE.CylinderGeometry(.17,.13,.3,24),M(BL),KI);p.position.set(-.22,.6,0);for(let i=0;i<5;i++){const l=sph(M(S3),KI,[.07,.28,.05],[-.22+(i-2)*.1,.95+.06*(i%2),0]);l.rotation.z=-(i-2)*.3}const c=mesh(new THREE.CylinderGeometry(.13,.12,.3,24),M(YE),KI);c.position.set(.24,.68,.05)}
const FL=new THREE.Group();scene.add(FL);{const c=mesh(new THREE.ConeGeometry(.3,.75,28,1,true),M(BL,{side:THREE.DoubleSide}),FL);c.rotation.x=Math.PI;for(const[x,y,z,k]of[[0,.5,.12,YE],[-.2,.44,.05,WH],[.2,.44,.05,AP],[-.1,.62,-.02,WH],[.13,.64,-.02,YE],[0,.42,.25,WH]]){sph(M(k),FL,[.13,.13,.1],[x,y,z]);sph(M(BD),FL,[.05,.05,.05],[x,y,z+.09])}}
const TY=[...Array(4)].map((_,i)=>{const g=new THREE.Group();scene.add(g);const o=mesh(new THREE.TorusGeometry(.36,.155,18,44),M(i%2?S1:S2),g);o.rotation.x=Math.PI/2;const r=mesh(new THREE.CylinderGeometry(.22,.22,.14,30),M(WH),g);return g});
const CU=new THREE.Group();scene.add(CU);{const c=mesh(new THREE.CylinderGeometry(.13,.11,.27,24),M(BD),CU);const h=mesh(new THREE.TorusGeometry(.075,.025,8,20),M(BD),CU);h.position.x=.15}
// Der Satz
const SM=M(YE,{emissive:YE,emissiveIntensity:.18,roughness:.5}),SZ=new THREE.Group();scene.add(SZ);{box(SM,SZ,1.75,1.0,.24,0,0,0,.12);const k=mesh(new THREE.ConeGeometry(.17,.45,4),SM,SZ);k.position.set(-.62,-.6,0);k.rotation.z=Math.PI-.5;for(const[y,w,x]of[[.24,1.2,-.05],[0,1.3,0],[-.24,.75,-.275]])box(INK,SZ,w,.1,.04,x,y,.13,.02)}
// Rücklauf-Zeichen, Konfetti
const RWI=new THREE.Group();scene.add(RWI);for(const x of[-.42,.42]){const s=new THREE.Shape();s.moveTo(-.42,0);s.lineTo(.36,.5);s.lineTo(.36,-.5);s.closePath();const o=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.05,bevelThickness:.04,bevelSegments:3}),M(BD,{emissive:BD,emissiveIntensity:.25}));o.castShadow=true;o.position.x=x;RWI.add(o)}
const KF=[...Array(54)].map((_,i)=>{const o=mesh(new THREE.BoxGeometry(.13,.02,.08),M([YE,BL,AP,WH,BD][i%5]));return o});
const DU=[...Array(24)].map(()=>{const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;return o});
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1;
const YX=-1.15,BX=1.0;
const BASE={sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[0,0,0],lean:0,roll:0,hit:0};
const M3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));
// Abschied (läuft auch rückwärts)
function fareY(t){const pf=1-ss(PO-.02,PO+.05,t)*1,str=ss(.7,1.4,t)*pf,P={...BASE,hl:[-.72,1.55,1.05],hr:[.72,1.55,1.05],head:[-.05,.35,0]};P.head[2]=.05*Math.sin(t*38)*str;P.lean=-.12*str;P.f=t<PO?F({mouth:.0,lx:.3,up:.3+.6*str,brow:-.2+.5*str,big:1+.2*str,blink:t<.7?bl(t,.6):1}):F({oh:t<PO+.3?1.2:0,mouth:-.15,up:.7,lx:.4,blink:bl(t)});
 const j=ss(PO-.02,PO+.08,t)*(1-ss(PO+.1,PO+.5,t));P.lean+=.22*j;P.head[0]-=.2*j;if(t>2.6)P.f=F({mouth:-.45,lx:.45,up:.5,brow:-.25,blink:bl(t)});if(t>CUP+.25)P.f=F({oh:.8,lx:.7,up:1,big:1.22,brow:-.2});return{P,pos:[YX,0,.35],yaw:.45,puff:pf*(1+.18*str+.05*Math.sin(t*30)*str)}}
function fareB(t){const P={...BASE,hl:[-.3,2.0,1.25],hr:[.3,1.9,1.25],head:[-.03,0,0],f:F({mouth:1,lx:-.4,up:.4,blink:bl(t,1)})};const h=bump(t,HITB,.4);P.lean=-.16*Math.max(0,h);if(t>HITB)P.f=F({mouth:-.2,oh:.7,lx:-.5,ly:.35,up:1,big:1.25});if(t>DRP-.1){const k=ss(DRP-.1,DRP+.1,t);P.hl=M3(P.hl,[-.8,1.8,.7],k);P.hr=M3(P.hr,[.8,1.8,.7],k)}
 const g=ss(3.35,3.65,t);if(g>0){P.hl=M3(P.hl,[-1.15,2.9+.15*Math.sin(t*12),.8],g);P.hr=M3(P.hr,[1.15,2.9-.15*Math.sin(t*12),.8],g);P.head[2]=.08*Math.sin(t*6)*g;P.f=F({oh:Math.sin(t*15)>-.2?.7:.2,lx:-.4,up:.9,brow:-.4,big:1.1})}
 const o=ss(CUP-.35,CUP-.08,t);if(o>0){P.hr=M3(P.hr,[1.35,2.4,-.35],o);P.hl=M3(P.hl,[-.95,2.2,.7],o);P.head=M3(P.head,[0,.35*(1-ss(4.9,5.1,t)),0],o);P.f=F({mouth:-.5,lx:t<4.9?.7:-.5,up:.7,brow:-.4,blink:bl(t,1)})}return{P,pos:[BX,0,.3],yaw:-.4}}
// normaler Tag
function dayY(t){const w=.05*Math.sin(t*8),P={...BASE,hl:[-.55,1.35,1.1],hr:[.55,1.35,1.1],head:[-.05,.35*ss(7.5,7.8,t),w*.6],lean:-.16,roll:w,hip:1.55};const str=ss(7.7,8.2,t)*(1-ss(PO2,PO2+.05,t));P.head[2]+=.05*Math.sin(t*38)*str;P.f=t<PO2?F({mouth:0,lx:t<7.55?0:.5,ly:t<7.5?-.5:0,up:.3+.6*str,brow:-.3+.6*str,big:1+.2*str}):F({oh:t<PO2+.35?1.1:0,mouth:.2,lx:.45,up:.6,blink:bl(t)});const j=ss(PO2-.02,PO2+.08,t)*(1-ss(PO2+.1,PO2+.5,t));P.lean+=.2*j;P.head[0]-=.15*j;const e=ss(TAKE+.1,TAKE+.45,t);P.roll*=1-e;P.lean*=1-.8*e;P.hip+=.05*e;if(t>9.4)P.f=F({mouth:.8,lx:.6,up:.55,blink:bl(t)});if(t>TAKE+.35)P.f=F({mouth:1,lx:t<11.6?.5:0,ly:t<11.6?0:0,up:.5,blink:t>12.3&&t<12.95?.2:bl(t)});return{P,pos:[YX,.13*Math.abs(Math.sin((t-TAKE-.5)*5.5))*tw(t,TAKE+.5,12.2),.35],yaw:.3,puff:(1-ss(PO2-.02,PO2+.05,t))*(1+.18*str+.05*Math.sin(t*30)*str)}}
function dayB(t){const u=ss(7.0,7.85,t),mv=1-ss(7.75,7.9,t),r=Math.sin(t*15);const P={...BASE,FL:[-.34,.16+.25*Math.max(0,r)*mv,.1+.4*r*mv],FR:[.34,.16+.25*Math.max(0,-r)*mv,.1-.4*r*mv],hl:[-.55,2.35,1.15],hr:[.85,1.7,.5],head:[0,0,0],f:F({mouth:.6,lx:-.4,up:.35,blink:bl(t,1)})};if(t>PO2+.3)P.f=F({mouth:.1,lx:-.5,ly:.2,up:.8,big:1.12,blink:bl(t,1)});if(t>8.75){const n=tw(t,8.75,9.05);P.head[0]=.16*Math.max(0,Math.sin((t-8.75)*20))*n;P.f=F({mouth:.8,lx:-.4,up:.5})}const o=ss(CU2-.3,CU2-.05,t)*(1-ss(9.7,9.95,t));P.hr=M3(P.hr,[1.35,2.4,-.35],o);if(o>.3)P.f=F({mouth:.9,lx:.6,up:.5});if(t>10)P.f=F({mouth:1,lx:-.5,up:.5,blink:bl(t,1)});if(t>TAKE+.4){const k=ss(TAKE+.4,TAKE+.7,t);P.hr=M3(P.hr,[.95,2.65+.1*Math.sin(t*8)*(t<12?1:0),.95],k)}return{P,pos:[mix(3.6,1.45,u),0,.3+.25*ss(9.4,9.9,t)*0],yaw:mix(-1.2,-.4,u)}}
function heP(t,day){const P={...BASE,hl:[-.6,1.7,.75],hr:[.6,1.7,.75],head:[0,-.2,0],f:F({mouth:.6,lx:-.5,up:.4,blink:bl(t,.4)})};let pos=[CX,.06,-1.45],yaw=-.1;if(!day){const w=ss(CUP+.2,CUP+.4,t);P.hl=M3(P.hl,[-.75,3.3,.8],w);P.hl[0]+=.22*Math.sin(t*15)*w;P.f=F({mouth:1,lx:-.5,up:.6,blink:bl(t,.4)})}
 else{const u=eio((t-CU2-.2)/.75),mv=tw(t,CU2+.22,CU2+.9),r=Math.sin(t*17);P.FL=[-.34,.16+.3*Math.max(0,r)*mv,.1+.4*r*mv];P.FR=[.34,.16+.3*Math.max(0,-r)*mv,.1-.4*r*mv];pos=[mix(CX,.22,u),mix(.06,0,u),mix(-1.45,.55,u)];yaw=mix(-.1,-.75,ss(.1,.6,u))+.55*ss(TAKE+.4,TAKE+.8,t);const g=ss(9.85,TAKE,t);P.hl=M3(P.hl,[-.55,1.35,1.1],g);P.hr=M3(P.hr,[.55,1.35,1.1],g);P.f=F({mouth:1,lx:-.4,up:.5,blink:t>12.3&&t<12.95?.2:bl(t,.4)});pos[1]+=.13*Math.abs(Math.sin((t-TAKE-.5)*5.5+.6))*tw(t,TAKE+.5,12.2)}return{P,pos,yaw}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.yaw=R.reduce((s,r)=>s+r.yaw,0)/5;return o};
const W2=(m,x,y,z)=>m.g.localToWorld(v(x,y,z)),blend=(a,b,k)=>k<=0?a:k>=1?b:{P:mixP(a.P,b.P,k),pos:M3(a.pos,b.pos,k),yaw:mix(a.yaw,b.yaw,k),puff:mix(a.puff||0,b.puff||0,k)};
// Filmzeit: vorwärts, zurück, dann normaler Tag
const tau=t=>t<RW?t:t<RW0?mix(RW,.05,Math.pow(cl((t-RW)/(RW0-RW)),1.35)):.05;
function pose(t){const s=tau(t),D=t>=RW0?eio((t-RW0)/(DAY-RW0)):0,d=Math.max(t,DAY-.2);
 const y=blend(sm(fareY,s),sm(dayY,d),D);let b=sm(fareB,s);const bout=D>0?{...b,pos:[mix(BX,3.7,D),0,.3]}:b;b=t>DAY-.1?sm(dayB,t):bout;const h=t<RW0+.2?sm(q=>heP(q,0),s):sm(q=>heP(q,1),t);
 for(const[m,o]of[[YOU,y],[BO,b],[HE,h]]){m.g.position.set(...o.pos);m.g.rotation.y=o.yaw;m.set(o.P);m.g.updateWorldMatrix(true,true)}
 CHK.forEach(c=>c.scale.setScalar(Math.max(.05,.42*(y.puff||0))));
 const cu=t<RW0?back((s-CUP)/.35):t>CU2-.1?back((t-CU2)/.35):0;DO.rotation.y=1.95*cu;HE.g.visible=cu>.01||t>CU2;
 GA.position.y=3.2*D;GA.visible=D<1;for(const q of[HY,HB]){q.visible=D<1;q.position.y=3.5*D*D}
 // Uhr: dreht zurück
 const ck=t<RW?t*.08:t<DAY?-(t-RW)*9:-(DAY-RW)*9+(t-DAY)*.08;CH2.rotation.z=-ck*2.2;CH1.rotation.z=-ck*.35-1;
 // Kiste
 KI.visible=D<1;KI.position.copy(W2(YOU,0,1.35,1.35));KI.rotation.set(0,YOU.g.rotation.y,0);KI.position.y+=3.4*D*D;const kb=bump(s,PO,.3);KI.position.y+=.05*kb;
 // Blumen fallen
 {const a=W2(BO,0,2.05,1.45),u=(s-DRP)/.42;FL.visible=t<DAY-.1;FL.rotation.set(-.15,BO.g.rotation.y,.1);if(u<0)FL.position.copy(a);else{const k=cl(u);FL.position.set(mix(a.x,.5,k),mix(a.y,.2,k*k),mix(a.z,1.45,k));FL.rotation.set(0,mix(-.4,-1.2,k),mix(.1,1.5,k));FL.position.y+=k>=1?.12*Math.abs(Math.exp(-(u-1)*3)*Math.sin((u-1)*7)):0}if(t>RW0)FL.position.x+=3*D}
 // Reifen
 const st=i=>W2(YOU,0,1.18,1.2).add(v(0,.13+i*.31,0)),sh=i=>W2(HE,0,1.18,1.2).add(v(0,.13+i*.31,0)),fl=i=>v([-2.55,-2.55,.1,-2.0][i],[.16,.47,.16,.16][i],[.95,.95,1.75,1.55][i]);
 TY.forEach((g,i)=>{let p=fl(i);const k=eio((t-RW0-.05*i)/(DAY-RW0));if(t>RW0){p.lerp(st(i),k);p.y+=hopv(k,.9);if(i>1&&t>TAKE-.05*(3-i)){const u=cl((t-TAKE-.09*(3-i))/.4);p=st(i).lerp(sh(i-2),eio(u));p.y+=hopv(u,.75)}}g.position.copy(p);const wb=k>=1&&t<TAKE?.05*Math.sin(t*8-i*.5):0;g.position.x-=wb*i*.6;g.rotation.set(0,0,wb*1.3)});
 // Becher
 CU.visible=t>DAY-.1;CU.position.copy(BO.HL.getWorldPosition(v())).add(v(0,.16,.08));
 // Satz: kommt aus dem Mund
 const say=(q,p0,big,col)=>{const u=q-p0;if(u<0){SZ.visible=false;return}SZ.visible=true;const a=YOU.head.localToWorld(v(0,-.3,1.0)),k=eo(u/.42),c=v(.0,3.62,.6);SZ.position.copy(a.lerp(c,k));SZ.position.y+=.05*Math.sin(q*3)*k+.12*Math.sin(k*Math.PI);SZ.position.x+=.1*bump(q,p0+.4,.4);SZ.scale.setScalar(Math.max(.02,big*back(u/.45)));SZ.rotation.set(0,.0,.05*Math.sin(q*2.3)+.25*(1-k));SM.color.set(col);SM.emissive.set(col)};
 if(t<PO2)say(s,PO,1.0,YE);else say(t,PO2,1.0,GR);if(t>RW0&&t<PO2)SZ.visible=false;
 {const a=ss(RW,RW+.12,t)*(1-ss(DAY-.2,DAY,t));RWI.visible=a>.01;RWI.position.set(.05,1.25,1.9);RWI.scale.setScalar(.95*a*(1+.06*Math.sin(t*20))+.001)}
 KF.forEach((o,i)=>{const T0=PO+.02*hash(i,4),u=s-T0,a=hash(i,1),q=hash(i,2),c=hash(i,3);o.visible=D<1&&(u>0||i%3==0);const X=mix(-2.9,2.9,a),Z=.4+1.7*c;if(i%3==0||u>1.3){o.position.set(X,.02,Z);o.rotation.set(0,a*6,0)}else{const k=cl(u/1.3);o.position.set(mix(-.3,X,eo(k)),mix(2.3,.02,k*k)+hopv(k,1.2+q),mix(1,Z,k));o.rotation.set(k*9*(1-k),a*6,k*11*(1-k))}if(D>0)o.position.y+=4*D*D});
 let q=0;DU.forEach(o=>o.visible=false);const puff=(T,t0,X,Y,Z,n,r)=>{const a=(T-t0)/.45;for(let i=0;i<n;i++){const o=DU[q++];if(a<0||a>1)continue;const an=i/n*6.283;o.visible=true;o.position.set(X+Math.cos(an)*r*eo(a),Y+Math.sin(an)*r*eo(a),Z);o.scale.setScalar(.12*(1-a)+.001)}};const mo=YOU.head.localToWorld(v(0,-.3,1.0));puff(s,PO,mo.x,mo.y,mo.z,12,.8);puff(t,PO2,mo.x,mo.y,mo.z,12,.8);
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,205,-.3,1500],[1.3,212,-.35,1500],[1.8,186,.05,1500],[3.9,186,.1,1500],[4.6,184,.3,1500],[5.7,184,.3,1500],[6.1,180,.1,1500],[DAY,186,.05,1500],[8.1,196,-.1,1500],[8.6,184,.12,1500],[9.8,184,.15,1500],[END-.2,184,.1,1500],[END+.6,160,.1,1310],[99,160,.1,1310]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[PO,.16],[DRP+.42,.04],[PO2,.1],[TAKE+.4,.05]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0)+.035*tw(t,RW,RW0+.3),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.1,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.7,['Was sagst du erst','beim Kündigen?'],110],[3.75,6.95,['«Hättest du das','früher gesagt!»'],112],[7.0,10.95,['Derselbe Satz,','ein normaler Tag.'],110],[END,99,['Welcher Satz wartet?','Sag ihn heute.'],89]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:330)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
