import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t149 Dreissigmal derselbe Schlüssel. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t148, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.6;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const SP1=1.0,KY2=1.75,SP2=2.5,GRAB=2.75,STUFF=3.2,SNZ=3.75,PAN=4.35,LOOK1=5.05,FIL1=5.9,PUT1=7.45,CK1=7.95,OP1=8.3,BACK=9.35,LOOK2=9.95,FIL2=10.45,CK2=11.25,OP2=11.5;
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.localClippingEnabled=true;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:1,far:60});key.position.set(-4,9,19);key.target.position.set(0,0,0);scene.add(key,key.target);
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
 
 const cap=new THREE.Group();head.add(cap);if(o.cap){const cm=M(YE);const c=mesh(new THREE.SphereGeometry(.85,36,18,0,7,0,1.25),cm,cap);c.position.y=.1;c.rotation.x=-.12;const r=sph(cm,cap,[.5,.06,.42],[0,.34,.82]);r.rotation.x=.12}
 return{g,head,HL,HR,cap,ap:apr,set(p){const hip=v(0,p.hip-(p.hit||0)*.35,p.hz||0),FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);const kb=v(0,p.sit*1.2,1);
  ll.set(hip.clone().add(v(-.27,.02,0)),FL.clone().add(v(0,.18,-.1)),.84,.8,kb);lr.set(hip.clone().add(v(.27,.02,0)),FR.clone().add(v(0,.18,-.1)),.84,.8,kb);const lean=p.lean||0,roll=p.roll||0;tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,roll);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(roll),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62-(p.hit||0)*.15).add(v(0,0,.06));head.rotation.set(...p.head);const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.78,.78,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.78,.78,v(1,-.7,-.3)));f(p.f)}}}
const mixP=(a,b,k)=>{const o={};for(const q in a){o[q]=q=='f'?(k<.5?a.f:b.f):Array.isArray(a[q])?a[q].map((x,i)=>mix(x,b[q][i],k)):mix(a[q],b[q],k)}return o};
const tw=(t,a,b)=>t>=a&&t<b?1:0,XB=5.4,DX=.74,DW=1.36,DH=2.55,WZ=-.55;
const WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.86);
box(M(WH),scene,11.2,.24,3.0,XB/2,-.12,-.15);
// Wand mit zwei Türöffnungen, dahinter der grüne Raum
for(const[a,b]of[[-2.8,DX-DW/2],[DX+DW/2,XB+DX-DW/2],[XB+DX+DW/2,8.2]])box(WM,scene,b-a,3.25,.2,(a+b)/2,1.62,WZ-.1,.005);
for(const X of[0,XB]){box(WM,scene,DW+.02,3.25-DH,.2,X+DX,(3.25+DH)/2,WZ-.1,.005);for(const s of[-1,1])box(M(WH),scene,.12,DH+.1,.3,X+DX+s*(DW/2+.05),DH/2+.05,WZ-.05,.03);box(M(WH),scene,DW+.34,.14,.34,X+DX,DH+.12,WZ-.05,.03)}
for(const[a,b]of[[-2.8,DX-DW/2-.1],[DX+DW/2+.1,XB+DX-DW/2-.1],[XB+DX+DW/2+.1,8.2]])box(M(AP),scene,b-a,.42,.08,(a+b)/2,.21,WZ+.04,.02);
const BK=[0,XB].map(X=>box(M(BD),scene,DW+.1,DH+.05,.04,X+DX,DH/2,WZ-.16,.005));
for(const x of[-1.95,2.75,XB+2.45]){box(M(WH),scene,.95,1.15,.1,x,1.75,WZ+.02,.04);box(M(YE,{emissive:YE,emissiveIntensity:.2}),scene,.78,.98,.1,x,1.75,WZ+.05,.03);box(M(WH),scene,.06,.98,.12,x,1.75,WZ+.07,.02);box(M(WH),scene,.78,.06,.12,x,1.75,WZ+.07,.02);box(M(BD),scene,1.0,.24,.26,x,1.08,WZ+.14,.05);for(let i=0;i<4;i++)sph(M(i%2?BL:0xffffff),scene,[.13,.13,.12],[x-.34+i*.23,1.28,WZ+.16])}
const gm=M(GR,{emissive:GR,emissiveIntensity:.12});const mkRoom=X=>{const g=new THREE.Group();scene.add(g);g.position.set(X+DX,0,WZ);box(gm,g,DW+.6,DH+.3,.1,0,DH/2,-1.3,.01);box(gm,g,DW+.6,.06,1.4,0,.0,-.7,.01);for(const s of[-1,1])box(gm,g,.1,DH+.3,1.3,s*(DW/2+.25),DH/2,-.8,.01);cyl(M(WH),g,.36,.36,.07,.98);cyl(M(WH),g,.05,.05,.95,.5);cyl(M(WH),g,.24,.26,.06,.06);g.children.slice(-3).forEach(o=>o.position.z=-.8);for(const s of[-1,1]){const c=new THREE.Group();g.add(c);c.position.set(s*.5,0,-.75);box(M(BL),c,.34,.08,.36,0,.55,0,.03);box(M(BL),c,.07,.75,.36,s*.16,.95,0,.03);for(const x of[-.12,.12])for(const z of[-.12,.12])box(M(BD),c,.05,.55,.05,x,.27,z,.01)}box(M(YE),g,.13,.16,.13,.08,1.1,-.75,.04);return g};
// Schlüssel. Bart als Kreis oder Dreieck
const triS=r=>{const s=new THREE.Shape();for(let i=0;i<3;i++){const a=Math.PI/2+i*2.0944;s[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))}s.closePath();return s};
const triG=(r,d,b=.03)=>new THREE.ExtrudeGeometry(triS(r),{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:.02,bevelSegments:3});
const KL=.8;function mkKey(par=scene){const g=new THREE.Group();par.add(g);const y=M(YE);const r=mesh(new THREE.TorusGeometry(.13,.045,12,30),y,g);r.position.x=-KL-.1;const s=mesh(new THREE.CylinderGeometry(.045,.045,KL-.1,14),y,g);s.rotation.z=Math.PI/2;s.position.x=-KL/2;for(const q of[-.5,-.36])box(y,g,.07,.16,.07,q,-.1,0,.02);const o=mesh(new THREE.CylinderGeometry(.21,.21,.1,40),y,g);o.rotation.x=Math.PI/2;const d=mesh(triG(.24,.08),y,g);d.position.z=-.04;d.visible=false;return{g,o,d}}
// Tür mit Gesicht: der Mund ist das Schloss
function mkDoor(X){const h=new THREE.Group();scene.add(h);h.position.set(X+DX+DW/2-.02,0,WZ+.02);const g=new THREE.Group();h.add(g);g.position.set(-DW/2+.02,0,0);const b=new THREE.Group();g.add(b);box(M(BL),b,DW-.04,DH-.02,.12,0,DH/2,0,.05);box(M(BD),b,DW-.3,.5,.05,0,.45,.06,.05);
 const fg=new THREE.Group();b.add(fg);fg.position.set(0,1.98,.07);const f=face(fg,.02,.27,.19,0);fg.children.slice(-2).forEach(o=>o.scale.setScalar(0));const kids=fg.children.slice(-2);
 const mo=new THREE.Group();b.add(mo);mo.position.set(0,1.38,.06);const rm=M(WH);const ring=mesh(triG(.36,.05,.04),rm,mo);const hole=new THREE.Mesh(triG(.25,.02,.01),INK);hole.position.z=.07;mo.add(hole);
 const ck=[-1,1].map(s=>sph(M(BL),b,[.01,.01,.01],[s*.42,1.38,.05]));return{fg,h,g,b,mo,rm,ck,f(o){f(o);kids.forEach(k=>k.visible=false)}}}
const DA=mkDoor(0),DB=mkDoor(XB),RA=mkRoom(0),RB=mkRoom(XB);
const KA1=mkKey(),KA2=mkKey(),KB=mkKey(),KN=mkKey();
const FL=[];const rnd=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)};for(let i=0;i<12;i++){const k=mkKey();k.g.scale.setScalar(.8);FL.push(k.g)}
const PILE=[];for(let i=0;i<9;i++)PILE.push(mkKey().g);
const NOSE=new THREE.Group();{const y=M(YE);const r=mesh(new THREE.TorusGeometry(.2,.06,12,30),y,NOSE);const s=mesh(new THREE.CylinderGeometry(.05,.05,.8,14),y,NOSE);s.position.y=-.6;const o=mesh(new THREE.CylinderGeometry(.24,.24,.1,40),y,NOSE);o.rotation.x=Math.PI/2;o.position.y=-1.1}
const file=new THREE.Group();scene.add(file);box(M(S3),file,.5,.05,.1,0,0,0,.02);box(M(AP),file,.2,.1,.12,-.34,0,0,.04);
const A=mkMan({shirt:YE,trim:0xffffff,pants:S1,hair:S1,shoe:0xffffff}),B=mkMan({shirt:0xffffff,trim:BL,pants:BD,hair:S2,shoe:YE,bun:1});for(const m of[A,B])m.cap.visible=m.ap.visible=false;A.head.add(NOSE);NOSE.position.set(0,-.16,.92);
const DU=[];for(let i=0;i<70;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const hop=(a,b,k,h)=>{k=cl(k);const p=a.clone().lerp(b,k);p.y+=h*4*k*(1-k);return p};
const hand=(m,p)=>{const q=m.g.worldToLocal(p.clone());return[q.x,q.y,q.z]};
const MZ=WZ+.2,IN=WZ+.06;const setKey=(k,p,rz,tri,s=1)=>{k.g.position.copy(p);k.g.rotation.set(0,0,rz);k.g.scale.setScalar(s);k.o.visible=!tri;k.d.visible=!!tri};
const tail=(p,rz)=>p.clone().add(v(-Math.cos(rz)*(KL+.1),-Math.sin(rz)*(KL+.1),.02));
function door(D,t,click,open,o){const k=t>=open?eo((t-open)/.5):0;D.mo.visible=D.fg.visible=k<.72;D.h.rotation.y=-1.72*k-(t>open+.5?bump(t,open+.5)*-.06:0);D.rm.color.set(WH).lerp(new THREE.Color(GR),ss(click,click+.1,t));D.rm.emissive.set(GR);D.rm.emissiveIntensity=.12*ss(click,click+.1,t);const c=bump(t,click);D.b.scale.set((o.sx||1)*(1-c*.05),(o.sy||1)*(1+c*.06),1);D.b.rotation.z=o.rz||0;D.b.position.x=o.dx||0;D.mo.scale.set(o.mx??1,o.my??1,1);D.ck.forEach((q,i)=>{const s=.01+(o.ck||0)*.36;q.scale.set(s,s*.95,s*.75)});D.f(o.f)}
function pose(t){
 const bl=Math.abs((t%2.9)-1.5)<.06,bl2=Math.abs((t%2.3)-.6)<.06,Mo=v(DX,1.38,MZ),R0=v(.0,1.5,.35);
 // ---- links: immer derselbe Schlüssel
 A.g.position.set(-.78-.22*Math.max(0,Math.min(1,(t-SNZ)/.15))*(1-ss(LOOK2-.4,LOOK2,t)),0,.35);A.g.rotation.y=.62;A.g.updateMatrixWorld();
 let P={sit:0,hip:1.95+.02*Math.sin(t*3),FL:[-.32,.2,.1],FR:[.32,.2,.1],hl:[-.8,1.8,.5],hr:[.9,2.2,.9],head:[0,.25,0],lean:0,roll:0,hit:0,f:{mouth:.6,lx:.7,ly:.0,up:.35,blink:bl?.1:1}};
 let O={f:{lx:-.5,ly:-.2,up:.1,blink:bl2?.1:1}};KA1.g.visible=true;KA2.g.visible=false;
 if(t<SP1){const k=eio(cl(t/.32)),i=ss(.32,.45,t),ch=tw(t,.45,SP1);const p=R0.clone().lerp(Mo,k);p.z=mix(p.z,IN+.12,i);p.x+=ch*.02*Math.sin(t*50);p.y+=ch*.03*Math.sin(t*44);setKey(KA1,p,0,0);P.hr=hand(A,tail(p,0));P.lean=.06*k;O={my:ch?.82+.25*Math.sin(t*44):1.0,mx:ch?1.05-.1*Math.sin(t*44):1,f:{lx:-.2,ly:-.8,up:ch?.4:.1,brow:ch?.3:0,blink:ch?.75:1}}}
 else{A.g.updateMatrixWorld();const fh=v(-.32,2.5,.72),k=(t-SP1)/.17,k2=(t-SP1-.17)/.5;if(k<1)setKey(KA1,Mo.clone().lerp(fh,k),-k*5,0);else setKey(KA1,hop(fh,v(-1.0,.08,1.0),k2,.45),-5-k2*7,0);if(k2>=1){KA1.g.rotation.set(-Math.PI/2,0,.6)}}
 if(tw(t,SP1,SP1+.8)){P.hit=bump(t,SP1+.17)*.5;P.head=[-.25*Math.exp(-Math.max(0,t-SP1-.17)*5),.25,0];P.f={mouth:-.4,oh:t<SP1+.35?.8:0,lx:.2,ly:t<SP1+.35?.9:0,up:.6,blink:tw(t,SP1+.17,SP1+.3)?.1:1};O={my:1+.5*Math.exp(-(t-SP1)*8),mx:1+.3*Math.exp(-(t-SP1)*8),rz:.03*Math.exp(-(t-SP1)*6),f:{lx:-.7,ly:0,up:.3,brow:-.05,blink:bl2?.1:.8}}}
 if(t>=KY2-.1&&t<SP2+.5){KA2.g.visible=true;const k=eio(cl((t-KY2)/.28)),poke=tw(t,KY2+.28,SP2)*Math.max(0,Math.sin((t-KY2-.28)*22));let p=v(-.3,1.3,.6).lerp(Mo,k);p.z-=poke*.08;p.x+=.03*poke;
  if(t<SP2){setKey(KA2,p,0,0);P.hr=hand(A,tail(p,0));P.lean=.08*k;P.f={mouth:.25,lx:.8,ly:-.3,up:-.05,brow:.2,blink:1};const sh=ss(KY2+.1,KY2+.25,t);O={my:mix(1,.35,sh),mx:mix(1,.75,sh),rz:-.02*sh,f:{lx:.85*sh,ly:.6*sh,up:.3,brow:-.15,blink:.7}}}
  else{const q=(t-SP2)/.45;setKey(KA2,hop(Mo,v(-2.4,3.3,.9),q,.5),-q*9,0)}}
 if(tw(t,SP2,GRAB)){const k=ss(SP2,SP2+.1,t)*(1-ss(SP2+.25,SP2+.45,t));P.hip-=.75*k;P.sit=.5*k;P.head=[.15*k,.25,0];P.f={mouth:-.3,oh:k>.3?.9:0,lx:.4,ly:.8,up:.6};O={my:1+.6*Math.exp(-(t-SP2)*7),mx:1+.3*Math.exp(-(t-SP2)*7),f:{lx:-.6,ly:.1,up:.1,brow:.1,blink:.7}}}
 if(t>=GRAB&&t<STUFF){const k=ss(GRAB,GRAB+.2,t),s=ss(STUFF-.2,STUFF,t);const c=v(-.45,.6,.7).lerp(v(-.05,1.75,.55),k).lerp(v(.5,1.45,.05),s);P.hl=hand(A,c.clone().add(v(-.28,-.18,.1)));P.hr=hand(A,c.clone().add(v(.1,-.2,-.05)));P.hip-=.5*(1-k);P.lean=.1*s;P.f={mouth:1,lx:.6,ly:.0,up:.0,brow:.28,blink:1};PILE.c=c;O={my:1+.35*s,mx:1+.25*s,f:{lx:-.5,ly:-.2,up:.9,big:1.1}}}
 PILE.forEach((g,i)=>{g.visible=t>=GRAB&&t<STUFF+.06||t>=SNZ&&t<PAN+.9||t>=LOOK2-1.2;if(t<STUFF+.06&&PILE.c){const s=1-ss(STUFF-.03,STUFF+.06,t);g.scale.setScalar(.72*Math.max(.01,s));g.position.copy(PILE.c).add(v(.18+.2*(rnd(i)-.5),-.1+i*.05,.1*(rnd(i+9)-.5)));g.rotation.set(0,(rnd(i+3)-.5)*.6,(rnd(i+5)-.5)*2.4)}
  else if(t>=SNZ){const d=.45+.25*rnd(i+2),k=cl((t-SNZ)/d),to=v(-2.1+i*.42,.07,.55+.65*rnd(i+7));g.scale.setScalar(.8);g.position.copy(hop(Mo,to,k,.7+.6*rnd(i)));if(k<1)g.rotation.set(k*5,k*4*(rnd(i)-.5),k*9*(rnd(i+1)-.5));else g.rotation.set(-Math.PI/2,0,i*2.1)}});
 if(tw(t,STUFF,SNZ)){const k=ss(STUFF,STUFF+.2,t),j=Math.sin(t*46)*.018*(1+2*cl((t-STUFF)/.6));P.hl=[-.9,1.9,.6];P.hr=[.9,2.0,.8];P.f={mouth:.9,lx:.8,ly:.1,up:.5};O={ck:k*(1+.12*Math.sin(t*20)),mx:.7,my:.3,sx:1+.06*k,dx:j,rz:j*.6,f:{big:1.15,lx:0,ly:.2,up:.9,brow:-.25,blink:t>SNZ-.16?.08:1}};if(t>SNZ-.35)P.f={mouth:-.2,lx:.8,ly:.1,up:.7,brow:-.2}}
 if(tw(t,SNZ,LOOK2)){const k=Math.exp(-(t-SNZ)*3);P.hit=bump(t,SNZ+.05)*.6;P.lean=-.35*k;P.roll=.1*k;P.head=[-.3*k,mix(.25,.75,ss(PAN+.4,PAN+.7,t)),0];P.hl=[-1.0-.3*k,1.9+1.3*k,.6];P.hr=[1.0+.3*k,1.9+1.3*k,.6];P.f={mouth:-.3,lx:t>PAN?.9:.1,ly:t>PAN?0:-.3,up:.2,blink:tw(t,SNZ+.45,SNZ+.52)?.1:.7};if(t>9)P.f={mouth:-.1,oh:.45,lx:.95,ly:.0,up:.7,blink:bl?.1:1};O={my:1+.8*Math.exp(-(t-SNZ)*4),mx:1+.5*Math.exp(-(t-SNZ)*4),sx:1-.04*k,f:{lx:-.3,ly:-.1,up:.2,blink:bl2?.1:.65}}}
 NOSE.visible=t>=SNZ+.18;NOSE.rotation.z=t>SNZ?Math.exp(-(t-SNZ-.18)*2.2)*Math.sin((t-SNZ)*13)*.7+.04*Math.sin(t*3):0;NOSE.scale.setScalar(.62);
 // links lernt dazu
 KN.g.visible=t>=LOOK2-.1&&t<OP2+.02;
 if(t>=LOOK2){const lk=ss(LOOK2,LOOK2+.2,t)*(1-ss(FIL2-.12,FIL2,t));P.hip-=.45*lk;P.sit=.3*lk;P.lean=.2*lk;P.head=[.05*lk,.35,0];P.f={mouth:.2,lx:.9,ly:.0,up:.4,blink:1};O.f={lx:-.7,ly:-.2,up:.4,brow:0,blink:bl2?.1:1};O.my=O.mx=1;
  let p=v(.05,1.4,.55);const ins=eio(cl((t-FIL2-.42)/.28));p.lerp(Mo,ins);p.z=mix(p.z,IN+.06,ss(CK2-.08,CK2,t));const tri=t>=FIL2+.2;setKey(KN,p,0,tri,tri?1+.35*bump(t,FIL2+.2):1);if(t<CK2+.1)P.hr=hand(A,tail(p,0));if(tw(t,FIL2-.1,FIL2+.3)){P.hl=[.5,2.6+.12*Math.sin(t*24),1.35];P.f.mouth=.5;P.f.ly=-.5}
  if(t>=CK2){O={f:{mouth:1,lx:-.5,ly:0,up:.9,big:1.1}};P.f={mouth:1,oh:t<CK2+.4?.8:0,lx:.6,ly:.1,up:.8,blink:bl?.1:1}}
  if(t>=OP2+.2){const u=ss(OP2+.2,OP2+.4,t)*(1-ss(13.3,13.7,t)),w=ss(13.4,13.8,t);P.hl=[mix(-.8,-1.15,u),mix(1.8,3.9+.12*Math.sin(t*11),u),.6];P.hr=[mix(.9,1.15,u),mix(2.0,3.9+.12*Math.sin(t*11+1),u),.7];P.hip+=.09*Math.abs(Math.sin(t*8))*u;P.head=[-.03,mix(.2,-.35,w),.05*Math.sin(t*5)];P.f.lx=mix(.6,0,w);P.f.mouth=1;P.f.up=.5}}
 A.set(P);door(DA,t,CK2,OP2,O);RA.visible=t>=OP2-.02;BK[0].visible=!RA.visible;KN.g.visible=KN.g.visible;
 FL.forEach((g,i)=>{const s=i%2?-1:1;g.position.set(-2.3+i*.36+.2*rnd(i),.05+.02*(i%3),.75+.5*rnd(i+4));g.rotation.set(-Math.PI/2,0,i*1.7)});
 // ---- nebenan: zuerst schauen
 const inn=ss(OP1+.25,OP1+.7,t);B.g.position.set(XB-.78+.25*0,0,.35);B.g.rotation.y=.62;B.g.updateMatrixWorld();
 const lk=ss(LOOK1,LOOK1+.25,t)*(1-ss(FIL1-.25,FIL1-.05,t)),fl=tw(t,FIL1-.1,FIL1+1.05);let Q={sit:.3*lk,hip:1.95+.02*Math.sin(t*3)-.5*lk,FL:[-.32,.2,.1],FR:[.32,.2,.1],hl:[-.85,1.8,.5],hr:[.9,2.1,.9],head:[.02,.35,.12*lk*Math.sin(t*4)],lean:.32*lk,roll:0,hit:0,f:{mouth:.4,lx:.85,ly:-.0,up:.35,blink:bl2?.1:1}};
 let U={f:{lx:-.6,ly:-.35*lk,up:.2+.5*lk,brow:-.1*lk,blink:bl?.1:1},rz:.015*lk,sx:1-.02*lk};
 KB.g.visible=t<OP1+.02;{let p=v(XB-.02,1.5,.5);const ins=eio(cl((t-PUT1)/.35));p.lerp(v(XB+DX,1.38,MZ),ins);p.z=mix(p.z,IN+.06,ss(CK1-.08,CK1,t));if(fl)p.y+=.02*Math.sin(t*30);const tri=t>=FIL1+.9;setKey(KB,p,0,tri,tri?1+.4*bump(t,FIL1+.9):1);if(t<CK1+.15)Q.hr=hand(B,tail(p,0));
  file.visible=!!fl;const st=Math.sin((t-FIL1)*14);file.position.set(p.x-.02+.13*st,p.y+.25,p.z+.02);file.rotation.z=.12;if(fl){Q.hl=hand(B,file.position.clone().add(v(-.4,-.02,.06)));Q.f={mouth:.15,lx:.6,ly:-.7,up:.1,brow:.12};Q.head=[.18,.3,0];U.f={lx:-.5,ly:-.4,up:.6,blink:bl?.1:1}}
  if(tw(t,FIL1+1.05,PUT1)){Q.f={mouth:0,oh:.6,lx:.6,ly:-.5,up:.3};Q.head=[.12,.35,0]}if(t>=PUT1&&t<CK1)U.f={lx:-.3,ly:-.7,up:.8,big:1.08}}
 if(t>=CK1){U={f:{lx:-.4,ly:0,up:.9,big:1.12}};Q.f={mouth:1,lx:.7,ly:0,up:.6,blink:bl2?.1:1};const w=ss(OP1+.55,OP1+.75,t);Q.head=[0,mix(.35,-1.0,w),0];Q.f.lx=mix(.7,-.6,w);Q.hl=[mix(-.85,-1.25,w),mix(1.8,3.3+.2*Math.sin(t*12),w),.8]}
 B.set(Q);door(DB,t,CK1,OP1,U);RB.visible=t>=OP1-.02;BK[1].visible=!RB.visible}
const KA=[[0,300,-.05,1600],[STUFF,306,-.05,1610],[SNZ,316,.0,1625],[PAN,296,-.05,1600],[PAN+.65,300,XB-.03,1600],[FIL1+.6,326,XB+.02,1640],[CK1,322,XB+.05,1636],[OP1+.6,296,XB-.02,1595],[BACK,296,XB-.05,1595],[BACK+.65,300,-.02,1600],[CK2,306,.0,1606],[OP2+.9,217,-.1,1216],[15.6,219,-.1,1219]];
function camAt(t){let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const a=KA[i-1],b=KA[i],k=cl((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>mix(a[j],b[j],eio(k)))}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);key.position.x=cx-4;key.target.position.x=cx;key.target.updateMatrixWorld();const im=[[SP1+.17,.06],[SP2,.04],[SNZ,.14],[CK1,.05],[OP1+.5,.05],[CK2,.05],[OP2+.5,.06]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im,pt=.13,yw=.03*Math.sin(t*.6);
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1);cam.lookAt(cx+sx,cy+sy,.1);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,Z,n,s,up=0,dur=.6)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),Z+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.13*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(SP1,DX-.2,1.4,-.2,6,.5,1);puff(SP1+.17,-.4,2.5,.7,6,.6,1);puff(SP2,DX-.2,1.4,-.2,6,.5,1);puff(SNZ,DX-.4,1.4,0,11,1.4,1);for(let i=0;i<3;i++)puff(FIL1+.1+i*.4,XB+.05,1.45,.5,5,.4,1,.4);puff(FIL1+.9,XB,1.5,.5,7,.6,1);puff(FIL2+.2,.05,1.4,.5,7,.6,1);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,4.2,['30 Bewerbungen.','Immer derselbe Text.'],92],[4.25,8.0,['Nebenan: eine','einzige Bewerbung.'],102],[8.05,11.6,['Zuerst genau','hinschauen.'],116],[11.65,99,['Markier heute drei','Wörter im Inserat.'],102]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,334+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const k=t>12.5?back((t-12.5)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
