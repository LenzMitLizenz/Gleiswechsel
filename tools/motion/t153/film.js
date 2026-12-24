import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t153 Kopf leer: Im Gespräch springen dir die Wörter aus dem Kopf, die Kamera fährt hinein, niemand da. Ein Satz holt sie zurück. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t152, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const J=[-.18,.5,1.0,1.5,2.4],GRAB=2.3,DIVE=3.9,INN=4.35,OUT=7.2,ASK=7.75,TRK=8.1,PL=[9.55,9.83,10.11,10.39,10.67],LID=10.95,END=11.1;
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




const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k)),IX=40;
const WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);const WZ=-2.9;
box(M(WH),scene,16,.24,7.4,0,-.12,-.1);box(WM,scene,16,4.75,.2,0,2.37,WZ-.1,.005);
// Werkstatt: Velo an der Wand, Lochwand mit Werkzeug, Regal
{const g=new THREE.Group();scene.add(g);g.position.set(-1.95,3.35,WZ+.25);g.scale.setScalar(.92);const m=M(BL),r=M(S1),tu=(a,b,mm,q=.045)=>{const d=v(b[0]-a[0],b[1]-a[1]),o=mesh(new THREE.CylinderGeometry(q,q,d.length(),12),mm,g);o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,0);o.rotation.z=Math.atan2(d.y,d.x)-Math.PI/2};for(const x of[-.72,.72]){const w=mesh(new THREE.TorusGeometry(.46,.05,12,44),r,g);w.position.x=x;for(let i=0;i<4;i++){const s=mesh(new THREE.CylinderGeometry(.012,.012,.9,6),M(S3),g);s.position.x=x;s.rotation.z=i*Math.PI/4}}tu([-.72,0],[-.05,-.05],m);tu([-.72,0],[-.28,.55],m);tu([-.05,-.05],[-.32,.68],m);tu([-.05,-.05],[.5,.6],m);tu([-.28,.55],[.48,.55],m);tu([.72,0],[.46,.78],m);tu([.3,.84],[.52,.78],r);sph(r,g,[.2,.06,.08],[-.34,.72,0])}
box(M(WH),scene,1.9,1.5,.08,2.05,3.4,WZ+.1,.05);for(const[x,l]of[[1.4,.8],[1.72,.62],[2.04,.9]]){box(M(BL),scene,.1,l,.06,x,3.9-l/2,WZ+.2,.04);const t=mesh(new THREE.TorusGeometry(.1,.045,10,24,4.6),M(BL));t.position.set(x,3.86-l,WZ+.2);t.rotation.z=-.7}{box(M(YE),scene,.13,.5,.1,2.62,3.35,WZ+.2,.04);box(M(S2),scene,.42,.18,.14,2.62,3.68,WZ+.2,.04)}
// Tisch
{const w=M(AP);box(w,scene,4.5,.14,1.7,0,1.43,.05,.05);box(M(WH),scene,4.1,1.3,.1,0,.7,.55,.04);for(const x of[-2.0,2.0])box(w,scene,.16,1.4,.16,x,.7,.72,.03)}
// Du, mit offenem Kopf
const YOU=mkMan({shirt:BL,trim:0xffffff,pants:BD,hair:S1,shoe:0xffffff});YOU.g.scale.setScalar(1.15);YOU.g.position.set(0,0,-1.15);const HD=YOU.head;[0,4,5,6,7].forEach(i=>HD.children[i].visible=false);
const TH=.92,CY=Math.cos(TH)*.76,LIDG=new THREE.Group();{const SK=M(AP,{emissive:AP,emissiveIntensity:.12});const a=mesh(new THREE.SphereGeometry(1,48,30,0,7,TH,Math.PI-TH),SK,HD);a.scale.set(.74,.76,.72);const b=mesh(new THREE.SphereGeometry(.95,48,30,0,7,TH,Math.PI-TH),new THREE.MeshStandardMaterial({color:CM,side:THREE.BackSide,emissive:CM,emissiveIntensity:.3}),HD);b.scale.set(.74,.76,.72);const d=mesh(new THREE.CircleGeometry(.62,40),new THREE.MeshBasicMaterial({color:CM}),HD);d.rotation.x=-Math.PI/2;d.position.y=.2;d.castShadow=false;d.material=M(AP);d.receiveShadow=false;for(const[x,z]of[[-2.1,-.7],[-1.05,-1.15],[0,-1.3],[.85,-1.15],[2.1,-.7]]){const o=mesh(new THREE.CylinderGeometry(.026,.026,.02,24),M(YE),HD);o.position.set(x*.075,.22,z*.075+.08);o.castShadow=false}const r=mesh(new THREE.TorusGeometry(.565,.035,12,48),SK,HD);r.rotation.x=Math.PI/2;r.position.y=CY;
 const hb=mesh(new THREE.SphereGeometry(1.03,36,20,Math.PI*1.02,Math.PI*.96,TH,.75),M(S1),HD);hb.scale.set(.74,.76,.72);
 LIDG.position.set(0,CY,-.56);HD.add(LIDG);const c=mesh(new THREE.SphereGeometry(1.05,40,16,0,7,0,TH+.03),M(S1),LIDG);c.scale.set(.74,.76,.72);c.position.set(0,-CY,.56);const e0=mesh(new THREE.CircleGeometry(.62,40),new THREE.MeshStandardMaterial({color:S1,side:THREE.DoubleSide}),LIDG);e0.rotation.x=Math.PI/2;e0.position.set(0,.0,.56);const e=mesh(new THREE.CircleGeometry(.47,40),new THREE.MeshStandardMaterial({color:CM,side:THREE.DoubleSide}),LIDG);e.rotation.x=Math.PI/2;e.position.set(0,-.02,.56);for(const[x,z,q]of[[-.2,.75,.2],[.08,.85,.24],[.33,.7,.17]])sph(M(S1),LIDG,[q,q*.75,q],[x,.24,z])}
const FIN=mesh(new THREE.CapsuleGeometry(.075,.26,6,14),M(AP,{emissive:AP,emissiveIntensity:.12}),YOU.g);
const SWT=sph(new THREE.MeshBasicMaterial({color:0xffffff}),HD,[.07,.11,.05],[.6,.1,.42]);
// Zwei gegenüber, von hinten
const mkFan=(sh,ha,bun)=>{const g=new THREE.Group();scene.add(g);const SK=M(AP,{emissive:AP,emissiveIntensity:.12});const b=mesh(new THREE.CapsuleGeometry(.5,.9,8,28),M(sh),g);b.position.y=-1.2;b.scale.x=1.15;const h=new THREE.Group();g.add(h);sph(SK,h,[.5,.51,.49],[0,0,0]);for(const s of[-1,1])sph(SK,h,[.08,.12,.1],[s*.5,-.02,0]);const c=mesh(new THREE.SphereGeometry(.545,34,22,0,7,0,1.5),M(ha),h);c.rotation.x=-.62;c.position.y=.02;if(bun)sph(M(ha),h,[.24,.24,.24],[0,.5,-.36]);const f=face(h,.43,.18,.12,.03);return{g,h,f}};
const AA=mkFan(0xffffff,S1,1),BB=mkFan(YE,S2,0);AA.g.scale.setScalar(1.12);BB.g.scale.setScalar(1.12);
// Wörter
const mkW=i=>{const g=new THREE.Group();scene.add(g);const m=M(YE,{emissive:YE,emissiveIntensity:.16});const b=new THREE.Group();g.add(b);box(m,b,.56,.42,.3,0,.36,0,.13);const c=mesh(new THREE.ConeGeometry(.1,.24,4),m,b);c.position.set(-.17,.12,0);c.rotation.z=Math.PI+.35;const fg=new THREE.Group();b.add(fg);fg.position.set(0,.36,0);const f=face(fg,.145,.11,.075,.03);const l=[-1,1].map(s=>{const o=mesh(new THREE.CapsuleGeometry(.035,.12,4,8),INK,g);o.position.set(s*.12,.09,0);return o});const ar=[-1,1].map(s=>{const o=mesh(new THREE.CapsuleGeometry(.03,.16,4,8),INK,b);o.position.set(s*.32,.36,0);return o});return{g,b,f,l,ar}};
const WO=[0,1,2,3,4].map(mkW);
// Grünes Gleis zurück in den Kopf
const CU=new THREE.CatmullRomCurve3([v(4.3,.9,-.4),v(3.1,2.1,-.7),v(2.35,3.7,-.95),v(1.5,4.7,-1.1),v(.6,4.86,-1.15),v(.02,4.5,-1.15)]);const gm=M(GR,{emissive:GR,emissiveIntensity:.16});const TR=new THREE.Group();scene.add(TR);const RL=[-.17,.17].map(o=>{class C2 extends THREE.Curve{getPoint(u,q=new V()){return q.copy(CU.getPointAt(u)).add(v(0,0,o))}}const m=mesh(new THREE.TubeGeometry(new C2(),90,.045,10,false),gm,TR);m.userData.n=m.geometry.index.count;return m});const SL=[];for(let i=0;i<17;i++){const u=(i+.5)/17,o=box(gm,TR,.1,.05,.5,0,0,0,.02);o.position.copy(CU.getPointAt(u));const d=CU.getTangentAt(u);o.rotation.z=Math.atan2(d.y,d.x);o.userData.u=u;SL.push(o)}
// Sprechblase am Schluss
const SB=new THREE.Group();scene.add(SB);{const m=M(BL);box(m,SB,1.5,.95,.16,0,0,0,.22);const c=mesh(new THREE.ConeGeometry(.17,.42,4),m,SB);c.position.set(.52,-.56,0);c.rotation.z=Math.PI+.6}const LN=[[.95,.22],[1.05,0],[.6,-.22]].map(([w,y])=>{const o=box(new THREE.MeshBasicMaterial({color:0xffffff}),SB,w,.09,.05,0,y,.1,.04);o.userData.w=w;return o});
// Im Kopf
const HI=new THREE.Group();scene.add(HI);HI.position.x=IX;let TW,BU,FL;{const fl=M(AP);const f=mesh(new THREE.CylinderGeometry(6,6,.24,80),fl,HI);f.position.y=-.12;const w=mesh(new THREE.CylinderGeometry(4.1,4.1,4.75,80,1,true),new THREE.MeshStandardMaterial({color:CM,side:THREE.BackSide,roughness:.95}),HI);w.position.y=2.37;w.scale.z=.75;w.castShadow=false;
 for(const s of[-1,1]){const g=new THREE.Group();HI.add(g);g.position.set(s*1.42,3.0,-2.35);const d=mesh(new THREE.CircleGeometry(1.0,48),M(0xffffff,{emissive:0xffffff,emissiveIntensity:.2}),g);d.position.z=.0;const r=mesh(new THREE.TorusGeometry(1.0,.1,14,60),M(BL),g);r.position.z=.06}
 // fünf leere Hocker, einer umgekippt
 [[-2.1,-.7],[-1.05,-1.15],[0,-1.3],[1.05,-1.15],[2.1,-.7]].forEach(([x,z],i)=>{const g=new THREE.Group();HI.add(g);g.position.set(x,0,z);const s=mesh(new THREE.CylinderGeometry(.34,.34,.1,30),M(YE),g);s.position.y=.66;for(const a of[.5,2.6,4.7]){const l=mesh(new THREE.CylinderGeometry(.035,.045,.66,10),M(YE),g);l.position.set(Math.cos(a)*.22,.33,Math.sin(a)*.22)}if(i==3){g.rotation.z=-1.5;g.position.y=.33;g.position.x-=.2}if(i==1){g.rotation.y=1}});
 TW=new THREE.Group();HI.add(TW);const tm=M(S2);for(let i=0;i<9;i++){const o=mesh(new THREE.TorusGeometry(.3+.03*(i%3),.02,6,28),tm,TW);o.rotation.set(i*1.1,i*2.3,i*.7);o.position.set(.05*Math.sin(i),.05*Math.cos(i*2),.04*Math.sin(i*3))}
 BU=new THREE.Group();HI.add(BU);BU.position.set(0,4.75,-1.2);const c=mesh(new THREE.CylinderGeometry(.02,.02,.9,6),M(S1),BU);c.position.y=-.45;const b=sph(new THREE.MeshBasicMaterial({color:YE}),BU,[.17,.2,.17],[0,-1.06,0]);BU.userData.b=b;const k=mesh(new THREE.CylinderGeometry(.09,.09,.14,16),M(S1),BU);k.position.y=-.9;
 FL=new THREE.Group();HI.add(FL);sph(INK,FL,[.06,.05,.05],[0,0,0]);for(const s of[-1,1])sph(new THREE.MeshBasicMaterial({color:0xffffff}),FL,[.03,.075,.04],[s*.05,.06,0])}
const PE=[mkFan(0xffffff,S1,1),mkFan(YE,S2,0)];PE.forEach((p,i)=>{HI.add(p.g);p.g.scale.set(1.12,1.12,.3);p.g.position.set((i?1:-1)*1.42,2.86,-2.22);p.g.children[0].visible=false});
const DU=[];for(let i=0;i<70;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const HO=v(0,4.35,-1.15),TT=1.5;
// Fluchtwege: [Zeitpunkt nach dem Absprung, x, y, z, Bogenhöhe]
const WAY=[[[.45,-1.05,TT,.35,.9],[.75,-1.75,TT,.35,.18],[1.0,-2.3,TT,.3,.18],[1.4,-3.8,0,.3,.5]],[[.45,1.0,TT,.35,1.0],[.75,1.7,TT,.35,.18],[1.0,2.3,TT,.3,.18],[1.4,3.9,0,.3,.5]],[[.5,-1.72,2.72,1.65,1.1],[.75,-1.72,2.72,1.65,.12],[1.25,-3.9,1.2,1.7,.9]],[[.45,.1,TT,.5,.9],[.65,-.35,TT,.5,.16],[.85,.3,TT,.55,.16],[1.15,.5,0,1.25,.6],[1.35,1.1,0,1.4,.14],[1.75,3.9,0,1.5,.2]],[[.42,.0,TT,.45,.75],[.62,.55,TT,.6,.2],[.98,1.72,2.72,1.65,.75],[1.4,4.0,1.4,1.7,.9]]];
function word(i,t){const w=WO[i],e=t-J[i],W=WAY[i];let p=HO.clone(),vis=true,sq=0,dir=0,air=0,f={mouth:.9,up:.5,lx:0,ly:0},rot=0;
 if(t<DIVE+.45){if(e<0){const q=i==4?ss(1.55,1.85,t):ss(-.45,-.2,e);p.y+=-.55+.47*q;p.x+=(i==4?0:0);vis=q>.02;f={mouth:i==4?1:.6,oh:0,lx:i==4?.4*Math.sin(t*7):0,ly:.2,up:.6};if(i==4)rot=.12*Math.sin(t*10)}
  else{let a=[0,p.x,p.y,p.z,0],k=0;for(const b of W){if(e<b[0]){k=(e-a[0])/(b[0]-a[0]);p.set(mix(a[1],b[1],k),mix(a[2],b[2],k)+hopv(k,b[4]),mix(a[3],b[3],k));dir=b[1]-a[1];air=1;sq=-.25*Math.sin(Math.PI*k)+.35*Math.max(0,1-k*6)*(a[0]?1:0);break}a=b}if(!air)vis=false;f={mouth:1,oh:e<.45?.8:0,lx:Math.sign(dir)*.7*(Math.abs(dir)>.2),ly:0,up:.6};rot=-.2*Math.sign(dir)*Math.sin(Math.PI*k)*(Math.abs(dir)>.2)}}
 else{const o=PL[i],k=(t-o+1.15)/1.0;if(k<0||t>o+.12){vis=false;if(i==4&&t>LID+1.0&&t<99){}}else if(k<1){const u=eio(k)*.999;p.copy(CU.getPointAt(u));p.y+=.04;const d=CU.getTangentAt(u);rot=cl(-Math.atan2(d.y,-d.x),-.55,.55);f={mouth:1,lx:-.5,ly:u>.8?-.6:.1,up:.6};sq=-.06*Math.sin(t*30)}else{const q=cl((t-o+.15)/.27);p.set(.02,mix(4.5,3.7,q*q),-1.15);f={mouth:1,ly:-.6,up:.6};sq=-.2}}
 w.g.visible=vis;w.g.position.copy(p);w.g.scale.set(1.22*(1+sq*.3),1.22*(1-sq*.5),1.22);w.g.rotation.set(0,cl(dir,-1,1)*.35,rot);w.f(f);const ru=air||t>TRK?1:0;w.l.forEach((l,s)=>l.rotation.z=(s?1:-1)*.5*Math.sin(t*28)*ru);w.ar.forEach((l,s)=>{l.rotation.z=(s?1:-1)*(ru?2.3+.4*Math.sin(t*26+s):i==4&&t>1.7&&s?2.3+.6*Math.sin(t*14):.5)})}
function pose(t){const inn=t>=INN&&t<OUT;const bl=Math.abs((t%2.9)-1.45)<.06,bl2=Math.abs((t%2.4)-.9)<.06;
 HI.visible=inn;YOU.g.visible=AA.g.visible=BB.g.visible=!inn;WO.forEach((_,i)=>word(i,t));
 // Lider, Kopf
 const cls=cl((t-LID+.16)/.16),op=1-cls*cls;LIDG.rotation.x=-(1.95+.1*Math.exp(-Math.max(0,t)*3)*Math.cos(t*18))*op-(t>LID?.1*Math.abs(bump(t,LID,.3)):0);
 const hits=J.reduce((s,j)=>s+Math.max(0,bump(t,j,.2))*.35,0)+PL.reduce((s,j)=>s+bump(t,j,.25)*.6,0)+bump(t,LID,.3)*.7;HD.scale.set(1+hits*.06,1-hits*.12,1+hits*.06);
 let P={sit:.4,hip:1.05+.015*Math.sin(t*3),FL:[-.4,.2,.5],FR:[.4,.2,.5],hl:[-.85,1.5,1.0],hr:[.85,1.5,1.0],head:[0,0,0],lean:.03,roll:0,hit:0,f:{mouth:-.2,lx:0,ly:.8,up:.25,blink:bl?.1:1}};
 if(t<GRAB){const i=t<.3?0:t<.85?1:t<1.35?2:t<1.7?3:4,sd=[-1,1,-1,.3,0][i];P.f={mouth:0,oh:i==4?0:.75,lx:sd*.9,ly:i==4?.85:t<J[i]+.2?.7:-.1,up:.3,big:1.06};if(i==4)P.f.mouth=.5;P.head=[0,sd*.22,-sd*.05];const w=Math.sin(t*11)*.5;P.hl=[-1.15,1.75+.2*w,.95];P.hr=[1.15,1.75-.2*w,.95]}
 else if(t<3.05){const k=ss(GRAB-.05,GRAB+.12,t)*(1-ss(2.75,3.0,t));P.hl=[mix(-.9,-.62,k),mix(1.5,3.62,k),mix(1,.35,k)];P.hr=[mix(.9,.62,k),mix(1.5,3.62,k),mix(1,.35,k)];P.f=t<2.62?{mouth:-.3,lx:0,ly:.8,up:-.1,brow:.3}:{mouth:-.5,lx:.75,ly:t<2.9?-.2:.3,up:.3,brow:-.25}}
 else if(t<OUT){const s=Math.sin(t*3.6);P.f={mouth:.55,lx:.75*Math.sign(s)*ss(0,.3,Math.abs(s)),ly:-.25,up:.4,brow:-.28,blink:tw(t,3.3,3.38)?.1:1};P.head=[.0,.1*s,.05];P.hl=[-.35,1.5,1.05];P.hr=[.35,1.5,1.05]}
 else{const br=ss(OUT+.15,OUT+.45,t),k=ss(ASK-.15,ASK+.08,t),d=1-ss(8.75,9.0,t);P.f={mouth:.7,lx:0,ly:-.05,up:.35,blink:t<ASK-.12?.1:bl?.1:1};P.hip+=.07*br*(1-ss(ASK,ASK+.4,t));P.hr=[mix(.85,1.12,k*d),mix(1.5,3.0,k*d),mix(1,.95,k*d)];if(t>ASK&&t<8.6)P.f.oh=Math.max(.0,Math.sin((t-ASK)*15))*.7>.25?.6:0;
  if(t>8.75){P.f={mouth:1,lx:.55*(1-ss(LID-.1,LID,t)),ly:.75*(1-ss(LID-.1,LID,t)),up:.3,blink:PL.some(p=>t>p&&t<p+.09)?.1:1};P.hl=[-1.0,1.7,1.0];P.hr=[1.0,1.7,1.0]}
  if(t>LID+.1){const w=ss(LID+.1,LID+.4,t);P.f={mouth:1,oh:Math.sin(t*13)>.1&&Math.sin(t*2.1)>-.75?.65:0,lx:.5*Math.sin(t*1.7),ly:-.15,up:.4,blink:bl?.1:1};P.hl=[-1.15-.12*Math.sin(t*5)*w,mix(1.7,2.15+.25*Math.sin(t*5),w),1.05];P.hr=[1.15+.12*Math.sin(t*5+1.5)*w,mix(1.7,2.15+.25*Math.sin(t*5+1.5),w),1.05];P.head=[.03*Math.sin(t*5),.14*Math.sin(t*1.7),.04*Math.sin(t*2.5)]}
  FIN.visible=k*d>.3;FIN.position.set(P.hr[0],P.hr[1]+.3,P.hr[2])}
 if(t<OUT)FIN.visible=false;SWT.visible=t>2.9&&t<INN;SWT.position.y=.3-.5*((t*1.3)%1);
 YOU.set(P);
 // Gegenüber
 [AA,BB].forEach((p,i)=>{const s=i?1:-1;let ry=0,rx=.0,rz=0,f={mouth:-.05,lx:0,ly:0,up:.2,blink:bl2?.1:1};const hb=i?bump(t,J[4]+.98,.25):bump(t,J[2]+.5,.25);
  if(tw(t,3.0,DIVE+.5))rz=s*.16*ss(3.0,3.25,t);if(t>=OUT){const n=ss(8.15,8.3,t)*(1-ss(9.0,9.2,t));rx=.22*Math.max(0,Math.sin((t-8.15)*11))*n;if(t>9.2)rx=-.12*(1-ss(LID-.3,LID,t))*ss(9.2,9.4,t);const q=ss(11.6,12.0,t);ry=s*1.9*q;rx+=.13*Math.max(0,Math.sin((t-12)*7))*tw(t,12.0,13.4);f={mouth:1,lx:s*.2,ly:0,up:.45,blink:bl2?.1:1}}
  p.g.position.set(s*1.78,1.98-.12*Math.max(0,hb),1.65);p.g.rotation.y=Math.PI;p.h.rotation.set(rx,ry,rz);p.h.scale.y=1-.14*hb;p.f(f)});
 // Gleis
 const tk=eio((t-TRK)/.75);TR.visible=!inn&&tk>0;RL.forEach(m=>m.geometry.setDrawRange(0,Math.floor(m.userData.n*tk/3)*3));SL.forEach(o=>{const k=back((tk-o.userData.u)*7);o.visible=tk>o.userData.u;o.scale.setScalar(Math.max(.01,k))});
 // Sprechblase
 const sb=back((t-LID-.35)/.35);SB.visible=t>LID+.35;SB.position.set(-1.85,4.12+.04*Math.sin(t*3),-.9);SB.scale.setScalar(Math.max(.01,sb));LN.forEach((l,i)=>{const k=eo((t-LID-.75-i*.4)/.4);l.scale.x=Math.max(.01,k);l.position.x=-.52+l.userData.w/2*k});
 // Innen
 if(inn){const q=t-INN;TW.position.set(mix(-4.2,4.0,cl((q-.25)/2.3)),.36+Math.abs(Math.sin(q*4.6))*.42*(q<2.6),.55);TW.rotation.z=-q*6;BU.rotation.z=.22*Math.sin(q*2.6);BU.userData.b.material.color.set((q>.9&&q<1.0)||(q>1.12&&q<1.2)||(q>2.0&&q<2.08)?0xa9bcd0:YE);FL.position.set(.9*Math.sin(q*2.2)+.25*Math.sin(q*9),2.3+.5*Math.sin(q*3.1)+.12*Math.cos(q*11),.2);
  PE.forEach((p,i)=>{const s=i?1:-1,c=Math.floor(q*1.35)%3;p.h.rotation.set(0,0,s*.12*Math.sin(q*2));p.f({mouth:-.05,oh:c==1?.4:0,lx:[-.7,0,.7][c],ly:-.45,up:.7,brow:-.15,blink:tw(q,1.45,1.53)||tw(q,1.62,1.7)?.1:1})})}}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,176,0,1532],[GRAB,176,0,1532],[3.2,184,0,1548],[DIVE,186,0,1552]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[.25,.05],[1.5,.06],[3.38,.05],...PL.map(p=>[p,.05]),[LID,.1]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let a,b;
 if(t<INN||t>=OUT){let r;if(t<DIVE+.6){let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0]));r=[1,2,3].map(j=>mix(x0[j],x1[j],k))}else{const k=eio((t-END+.3)/.8);r=[mix(176,158,k),0,mix(1532,1296,k)]}
  [a,b]=P0(...r,.17,yw);const k=t<INN?ss(DIVE,INN,t):1-eo((t-OUT)/.5);if(k>0&&k<=1){const q=k<.6?eio(k/.6):1,z=cl((k-.6)/.4);const m=v(0,8.4,.9),e=v(0,4.75,-1.12);a.lerp(m,q).lerp(e,z*z);b.lerp(v(0,3.6,-1.2),q)}}
 else{[a,b]=P0(176,IX,1532,.13,yw);const k=1-eo((t-INN)/.42)+ss(OUT-.17,OUT,t);a.lerp(v(IX,10,-.85),cl(k));b.lerp(v(IX,0,-1.0),cl(k))}
 cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld();return t>=INN&&t<OUT?IX:0}
function draw3d(t){pose(t);const cx=camSet(t);key.position.x=cx-4;key.target.position.x=cx;key.target.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,ZZ,n,s,up=0,dur=.5)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),ZZ+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.13*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(J[0]+.45,-1.05,TT,.4,7,.5);puff(J[1]+.45,1.0,TT,.4,7,.5);puff(J[2]+.5,-1.72,2.6,1.7,7,.6);puff(J[3]+.45,.1,TT,.5,7,.5);puff(J[4]+.42,0,TT,.5,7,.5);puff(J[4]+.98,1.72,2.6,1.7,7,.6);puff(LID,0,4.3,-1.0,12,1.2,1);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.98,['Kopf leer. Alle','schauen dich an.'],108],[4.53,7.08,['Niemand','zu Hause.'],124],[7.65,11.0,['Sag: «Darf ich','kurz überlegen?»'],112],[11.1,99,['Üb den Satz heute','einmal laut.'],104]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?364:346)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
