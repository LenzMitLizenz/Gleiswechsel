import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t154 Wenn deine Pause ein Hund wäre: Er bringt die Leine, das Kissen, dann das ganze Sofa. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t153, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const N1=.95,G1=1.35,OFF1=1.95,IN2=2.35,PL2=2.95,G2=3.3,OFF2=3.75,IN3=4.55,BANG=5.45,LAND=5.95,G3=6.2,STILL=6.6,ASK=7.75,GRN=8.55,JMP=9.45,SIT=9.95,DL=10.55,END=11.35;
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





const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k));
const WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);const WZ=-2.7;
box(M(WH),scene,16,.24,7.4,0,-.12,-.1);box(WM,scene,16,4.75,.2,0,2.37,WZ-.1,.005);
// Pflegestation: Handlauf, Tür, Uhr, Infusionsständer
box(M(AP),scene,16,.16,.14,0,1.55,WZ+.16,.05);box(M(WH),scene,16,.26,.06,0,.13,WZ+.05,.02);
{box(M(WH),scene,1.95,3.7,.08,2.05,1.85,WZ+.04,.05);box(M(BL),scene,1.65,3.5,.12,2.05,1.77,WZ+.08,.05);const w=mesh(new THREE.CylinderGeometry(.34,.34,.05,40),M(CM,{emissive:CM,emissiveIntensity:.3}));w.rotation.x=Math.PI/2;w.position.set(2.05,2.75,WZ+.15);box(M(WH),scene,.12,.42,.1,1.4,1.7,WZ+.2,.04)}
const CLK=new THREE.Group();scene.add(CLK);CLK.position.set(.05,3.72,WZ+.1);{const r=mesh(new THREE.CylinderGeometry(.56,.56,.12,50),M(BD),CLK);r.rotation.x=Math.PI/2;const f=mesh(new THREE.CylinderGeometry(.47,.47,.14,50),M(WH,{emissive:0xffffff,emissiveIntensity:.15}),CLK);f.rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i*Math.PI/6;const o=box(INK,CLK,.03,i%3?.05:.1,.02,Math.sin(a)*.4,Math.cos(a)*.4,.08,.01);o.rotation.z=-a;o.castShadow=false}}
const hand=(l,w)=>{const g=new THREE.Group();CLK.add(g);const o=box(INK,g,w,l,.02,0,l/2-.03,.1,.01);o.castShadow=false;return g},HH=hand(.26,.055),MH=hand(.38,.035);
{const g=new THREE.Group();scene.add(g);g.position.set(-2.75,0,WZ+.75);const m=M(S3);cyl(m,g,.035,.035,3.5,1.75);const b=box(m,g,.6,.05,.05,0,3.5,0,.02);box(M(WH,{emissive:0xffffff,emissiveIntensity:.1}),g,.4,.62,.14,.25,3.1,0,.08);box(M(BL),g,.4,.24,.15,.25,2.93,0,.06);cyl(m,g,.3,.34,.07,.06)}
// Wagen mit Tüchern
const CA=new THREE.Group();scene.add(CA);{const m=M(BL),r=M(S3);box(m,CA,1.3,.1,.95,0,1.3,0,.04);box(m,CA,1.3,.1,.95,0,.55,0,.04);for(const x of[-.58,.58])for(const z of[-.4,.4]){const o=mesh(new THREE.CylinderGeometry(.035,.035,1.3,12),r,CA);o.position.set(x,.75,z);sph(M(S1),CA,[.09,.09,.06],[x,.09,z])}for(let i=0;i<3;i++)box(M(i%2?WH:CM),CA,.95,.16,.7,0,.68+.17*i,0,.07)}
const TO=[];for(let i=0;i<7;i++)TO.push(box(M(i%2?CM:WH),CA,.86,.15,.66,0,1.43+.15*i,0,.07));
const HT=box(M(WH),scene,.8,.13,.5,0,0,0,.06);
const YOU=mkMan({shirt:BL,trim:0xffffff,pants:BD,hair:S1,shoe:0xffffff,bun:1}),CO=mkMan({shirt:0xffffff,trim:BL,pants:S2,hair:S2,shoe:BL}),SC=.84;YOU.g.scale.setScalar(SC);CO.g.scale.setScalar(SC);
const FIN=[YOU,CO].map(p=>mesh(new THREE.CapsuleGeometry(.075,.28,6,14),M(AP,{emissive:AP,emissiveIntensity:.12}),p.g));
// Sofa mit Lampe und Tasse
const SO=new THREE.Group();scene.add(SO);const sm=M(BD),sg=M(GR,{emissive:GR,emissiveIntensity:.12}),SP=[];const sbx=(...a)=>{const o=box(sm,SO,...a);SP.push(o);return o};const CUS=[];
{sbx(3.3,.5,1.35,0,.42,0,.14);sbx(3.3,1.25,.42,0,1.0,-.62,.18);for(const s of[-1,1])sbx(.42,.95,1.45,s*1.62,.62,0,.17);for(const s of[-1,1])CUS.push(sbx(1.38,.26,1.1,s*.7,.76,.1,.11));for(const x of[-1.5,1.5])for(const z of[-.5,.5]){const o=mesh(new THREE.CylinderGeometry(.06,.05,.2,14),M(AP),SO);o.position.set(x,.1,z)}}
const LA=new THREE.Group();SO.add(LA);LA.position.set(1.35,.2,-.98);{const p=mesh(new THREE.CylinderGeometry(.04,.04,2.6,12),M(S1),LA);p.position.y=1.3;const h=mesh(new THREE.CylinderGeometry(.26,.5,.55,36),M(YE,{emissive:YE,emissiveIntensity:.35}),LA);h.position.y=2.75}
const MUG=new THREE.Group();scene.add(MUG);{const m=M(WH);const c=mesh(new THREE.CylinderGeometry(.14,.12,.3,28),m,MUG);const h=mesh(new THREE.TorusGeometry(.09,.03,10,20),m,MUG);h.position.x=-.17;const k=mesh(new THREE.CylinderGeometry(.12,.12,.02,24),M(S1),MUG);k.position.y=.145}
const STE=[0,1,2].map(()=>{const o=sph(new THREE.MeshBasicMaterial({color:WH,transparent:true}),scene,[.05,.05,.05],[0,0,0]);o.castShadow=false;return o});
// Hundekissen
const PI=new THREE.Group();scene.add(PI);{const m=M(AP);const o=sph(m,PI,[.72,.24,.55],[0,0,0]);for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;sph(M(BL),PI,[.1,.08,.1],[Math.cos(a)*.6,0,Math.sin(a)*.44])}sph(M(BL),PI,[.09,.05,.09],[0,.23,0])}
// Hund, schaut nach +z
const DG=new THREE.Group();scene.add(DG);const D={};{const ym=M(YE,{emissive:YE,emissiveIntensity:.1}),cm=M(CM),em=M(0xffb877);const bd=new THREE.Group();DG.add(bd);D.bd=bd;const b=mesh(new THREE.CapsuleGeometry(.36,.62,10,30),ym,bd);b.rotation.x=Math.PI/2;sph(cm,bd,[.29,.3,.3],[0,-.07,.42]);
 const tx=s=>{const c=document.createElement('canvas');c.width=512;c.height=300;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,512,300);q.fillStyle=NB;q.font='800 190px Inter';q.textAlign='center';q.letterSpacing='-8px';q.fillText('Pause',252,212);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};D.tex=[];
 for(const s of[-1,1]){const g=new THREE.PlaneGeometry(.8,.47,14,14),p=g.attributes.position,R=.385;for(let i=0;i<p.count;i++){const a=p.getY(i)/R+.12,z=p.getX(i);p.setXYZ(i,s*R*Math.cos(a),R*Math.sin(a),-s*z)}g.computeVertexNormals();const T=tx(s);D.tex.push(T);const o=mesh(g,new THREE.MeshStandardMaterial({map:T,side:THREE.DoubleSide,roughness:.8,emissive:0xffffff,emissiveMap:T,emissiveIntensity:.25}),bd);o.castShadow=false}
 {const g=new THREE.CylinderGeometry(.38,.38,.8,30,1,true,-.75,1.5);const o=mesh(g,M(WH,{side:THREE.DoubleSide}),bd);o.rotation.set(-Math.PI/2,0,0);o.rotation.z=Math.PI;o.rotation.order='ZXY';o.visible=false}
 D.legs=[[-1,.42],[1,.42],[-1,-.42],[1,-.42]].map(([s,z])=>{const g=new THREE.Group();DG.add(g);g.position.set(s*.2,.52,z);const l=mesh(new THREE.CapsuleGeometry(.105,.3,6,16),ym,g);l.position.y=-.2;sph(cm,g,[.13,.09,.17],[0,-.42,.05]);return g});
 const tl=new THREE.Group();bd.add(tl);tl.position.set(0,.2,-.6);const tc=mesh(new THREE.CapsuleGeometry(.075,.42,6,14),ym,tl);tc.position.set(0,.22,-.1);tc.rotation.x=-.4;sph(cm,tl,[.095,.12,.095],[0,.46,-.2]);D.tail=tl;
 const h=new THREE.Group();DG.add(h);D.h=h;sph(ym,h,[.52,.49,.47],[0,0,0]);sph(cm,h,[.27,.2,.24],[0,-.17,.4]);sph(INK,h,[.105,.08,.08],[0,-.07,.62]);D.f=face(h,.4,.2,.135,.1);
 D.ear=[-1,1].map(s=>{const g=new THREE.Group();h.add(g);g.position.set(s*.4,.32,-.02);sph(em,g,[.12,.34,.2],[s*.06,-.28,0]);return g});D.tng=sph(em,h,[.09,.13,.045],[0,-.4,.5]);const co=mesh(new THREE.TorusGeometry(.33,.05,12,34),M(BL),DG);co.rotation.x=Math.PI/2-.5;D.co=co}
const LE=new THREE.Group();scene.add(LE);const lm=M(BL);const LS=[...Array(14)].map(()=>mesh(SPH,lm,LE)),LC=[...Array(13)].map(()=>mesh(CYL,lm,LE));const LH=mesh(new THREE.TorusGeometry(.2,.05,12,30),lm,LE);
const DU=[];for(let i=0;i<80;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const HX=[...Array(3)].map(()=>{const g=new THREE.Group();scene.add(g);return g});
// Hund setzen: p {x,y,z,yaw,sit,run,ph,hr,hx,ear,wag,sq,roll,f}
function dog(p){DG.position.set(p.x,p.y,p.z);DG.rotation.set(p.pit||0,p.yaw,p.roll||0);const q=p.sq||0;DG.scale.set(1+q*.18,1-q*.28,1+q*.18);DG.scale.multiplyScalar(p.sc||1.12);const s=p.sit||0,r=p.run||0,b=r*.05*Math.sin(p.ph*2);D.bd.position.set(0,.62-.1*s+b,-.12*s);D.bd.rotation.x=-.75*s;
 D.legs.forEach((l,i)=>{const fr=i<2;const sw=r*.95*Math.sin(p.ph+(i==0||i==3?0:Math.PI));l.position.set((i%2?1:-1)*(fr?.2:.2+.1*s),fr?.52+b:mix(.52,.2,s)+b,fr?mix(.42,.26,s):mix(-.42,-.3,s));l.rotation.x=fr?sw:mix(sw,-1.35,s)});
 D.h.position.set(0,1.18+.2*s+b*1.4,mix(.62,.3,s));D.h.rotation.set(p.hx||0,p.hy||0,p.hr||0);D.co.position.set(0,.93+.13*s+b,mix(.42,.2,s));D.tail.rotation.set(p.tx||0,0,(p.wag||0)*Math.sin(p.tw||0));D.ear.forEach((e,i)=>{e.rotation.z=(i?1:-1)*(p.ear||.15)});D.tng.visible=!!p.tng;D.f(p.f);D.f.nb=1}
const F=(o)=>({mouth:.8,lx:0,ly:0,up:.3,...o});
const SX=t=>{if(t<IN3)return 9;const k=(t-IN3)/(BANG-IN3);if(k<1)return mix(6.6,1.38,k);return 1.38+.16*bump(t,BANG,.4)};
// Haltung über 0.1 s gemittelt: keine Sprünge zwischen zwei Posen
const smo=(fn,t,ts=[-.05,-.025,0,.025,.05])=>{const R=ts.map(d=>fn(Math.max(0,t+d))),o={...R[2]},P={...R[2].P};for(const q in P){if(q=='f')continue;P[q]=Array.isArray(P[q])?P[q].map((_,i)=>R.reduce((s,r)=>s+r.P[q][i],0)/ts.length):R.reduce((s,r)=>s+(r.P[q]||0),0)/ts.length}for(const q of o.avg||[])o[q]=R.reduce((s,r)=>s+r[q],0)/ts.length;o.P=P;return o};
function youP(t){const bl=Math.abs((t%2.7)-1.3)<.06,cyc=1.15,wk=t<BANG?1:0,n=Math.min(6,2+Math.floor(Math.min(t,BANG)/cyc)+(t>10.4?1:0)+(t>12.4?1:0));
 // Du
 let yx=-1.12,yy=0,yz=-.1;const w=(t%cyc)/cyc;const f0=F({mouth:-.1,lx:-.7,ly:-.3,up:.15,blink:bl?.1:1});
 const st={sit:0,hip:1.62,hz:0,FL:[-.33,.16,.1],FR:[.33,.16,.1],hl:[-.95,1.9,.8],hr:[.2,1.95,1.0],head:[.12,-.5,0],lean:.06,roll:0,hit:0,f:f0};let P={...st};let tow=null;
 if(t<ASK-.2){const c=w<.55?eio(w/.55):1-eio((w-.55)/.45);const y=mix(2.0,1.85+.05*n,c);P.hl=[mix(-.35,-1.15,c),y+.35*Math.sin(Math.PI*c),.95];P.hr=[mix(.15,-.55,c),y+.35*Math.sin(Math.PI*c),1.0];if(w<.55&&t<BANG)tow=1;P.roll=.05*c;
  const up=(a,b)=>ss(a-.14,a,t)*(1-ss(b,b+.25,t)),g=Math.max(up(G1,OFF1+.1),up(G2,OFF2+.1),up(G3,7.05));
  if(g>0){P.hr=[mix(P.hr[0],1.05,g),mix(P.hr[1],2.95,g)+.0,mix(P.hr[2],.75,g)]}
  const lk=Math.max(tw(t,N1+.05,G1+.1),tw(t,PL2+.03,G2+.05));if(lk){P.f=F({mouth:-.1,lx:.9,ly:-.45,up:.55,blink:1});P.head=[.08,.35,0]}else if(g>.4){P.f=F({mouth:-.35,lx:-.6,ly:-.3,up:.1,brow:.12,blink:t<G3?.75:.6})}
  const nd=bump(t,N1,.4);P.roll+=-.09*nd;P.hip-=.05*Math.max(0,nd);
  if(t>BANG){const b=bump(t,BANG+.02,.5);P.roll+=.16*b;P.f=t<LAND?F({mouth:0,oh:.9,lx:.8,ly:.3,up:.8,big:1.12}):P.f;P.hl=[-1.0,1.85,.85];P.hr=[mix(.9,1.05,g),mix(1.4,2.95,g),mix(.4,.75,g)];P.head=[.1,-.3,0];P.hit=.55*Math.max(0,bump(t,LAND,.3))}
  if(t>STILL+.35){const k=ss(STILL+.35,STILL+.7,t);P.head=[.12*k,mix(-.3,.55,k),0];P.f=F({mouth:t<7.25?-.15:-.5,lx:.8*k,ly:-.4*k,up:.4,brow:-.25*k,blink:tw(t,7.12,7.2)?.1:1})}}
 else{const k=ss(ASK-.2,ASK+.12,t);const dn=ss(8.95,9.15,t);P.head=[.05,mix(.55,-.55,k),0];P.hl=[mix(-1.0,-1.2,k),mix(1.85,2.55,k),.95];P.hr=[.9,1.4,.4];P.f=F({mouth:.7,lx:-.6,ly:0,up:.4,oh:t>ASK&&t<8.65&&Math.sin((t-ASK)*15)>-.1?.6:0,blink:bl?.1:1});if(dn){P.head=[.02,mix(-.55,.4,dn),0];P.f=F({mouth:1,lx:.6,ly:0,up:.55});P.hl=[-.95,1.5,.4]}
  if(t>9.15){const c=ss(9.15,JMP,t)*(1-ss(JMP,JMP+.08,t));P.hit=.9*c;P.hip-=.35*c;P.sit=.4*c;const sd={sit:1,hip:1.16,hz:-.35,FL:[-.33,.42,1.02],FR:[.33,.42,1.02],hl:[-.85,1.3,.75],hr:[1.15,2.0,.35],head:[-.02,.0,0],lean:-.1,roll:0,hit:0,f:F({mouth:1,up:.6,lx:.3})};
   const u=cl((t-JMP)/(SIT-JMP));if(u>0){P=mixP(P,sd,ss(0,1,u));P.f=u<1?F({mouth:1,oh:.9,up:.8,big:1.1}):sd.f;yx=mix(-1.12,.58,u);yy=hopv(u,1.25);yz=mix(-.1,-.42,u);if(u<1){P.hl=[-1.35,3.1,.3];P.hr=[1.35,3.1,.3];P.roll=-.12*Math.sin(Math.PI*u)}
    if(u>=1){const s1=bump(t,SIT,.4);yy=.0;P.hip-=.16*s1;P.hit=.4*Math.max(0,s1);const m=ss(11.2,11.6,t);const br=Math.sin(t*1.9);P.hip+=.015*br;P.hl=[mix(-.95,-.62,m),mix(1.35,1.72,m),mix(.6,.95,m)];if(t<DL+.1)P.hr=[1.2,2.2,.5];if(t>11.75){const z=ss(11.75,12.1,t)*(1-ss(12.9,13.2,t));P.f=F({mouth:1,lx:.45*(1-z),ly:-.1,up:.45,blink:z>.5?.08:bl?.1:1});P.head=[-.08*z,.12,.05]}else P.f=F({mouth:1,lx:t>DL-.3?.6:0,ly:0,up:.55,blink:bl?.1:1})}}}}
 return{P,yx,yy,yz,tow}}
function pose(t){const bl=Math.abs((t%2.7)-1.3)<.06;
 // Uhr: springt bei jedem «Gleich»
 const hr=9+2*eio((t-G1)/.7)+2*eio((t-G2)/.7)+2*eio((t-G3)/.6);HH.rotation.z=-hr*Math.PI/6;MH.rotation.z=-hr*Math.PI*2;CLK.scale.setScalar(1+.08*(bump(t,G1+.6)+bump(t,G2+.6)+bump(t,G3+.5)));
 // Sofa
 const sx=SX(t),sq=bump(t,BANG,.4)*.7+bump(t,SIT,.4)*1.1+bump(t,DL,.3)*.5+bump(t,GRN+.1,.3)*.35;SO.visible=t>IN3-.05;SO.position.set(sx,0,-.75);SO.scale.set(1+.03*sq,1-.09*sq,1);SO.rotation.z=t<BANG?.02*Math.sin(t*30)*tw(t,IN3,BANG):-.09*Math.exp(-(t-BANG)*6)*Math.sin((t-BANG)*14);LA.rotation.z=t<BANG?-.12+.05*Math.sin(t*22):.32*Math.exp(-(t-BANG)*2.4)*Math.cos((t-BANG)*9)+.12*bump(t,SIT,.5);
 SP.forEach((o,i)=>{const k=t>GRN+(o.position.x+1.8)*.09;o.material=k?sg:sm});
 // Wagen und Tücher
 const cb=bump(t,BANG+.04,.5);CA.position.set(-2.25-.1*cb,0,.25);CA.rotation.z=.05*cb;const cyc=1.15,wk=t<BANG?1:0,n=Math.min(6,2+Math.floor(Math.min(t,BANG)/cyc)+(t>10.4?1:0)+(t>12.4?1:0));TO.forEach((o,i)=>{o.visible=i<n;o.position.x=.05*Math.sin(i*2.1)+(i*.055)*bump(t,BANG+.04,.8);o.rotation.y=.12*Math.sin(i*3.7)});const topY=1.43+.15*n;
 const{P,yx,yy,yz,tow}=smo(youP,t);
 YOU.g.position.set(yx,yy,yz);YOU.set(P);const fg=t<ASK?Math.max(ss(G1-.1,G1,t)*(1-ss(OFF1+.1,OFF1+.25,t)),ss(G2-.1,G2,t)*(1-ss(OFF2+.1,OFF2+.25,t)),ss(G3-.1,G3,t)*(1-ss(7.05,7.2,t))):0;FIN[0].visible=fg>.4;FIN[0].position.copy(YOU.HR.position).add(v(0,.32,0));FIN[0].rotation.z=.1*Math.sin(t*22)*fg;
 HT.visible=!!tow;if(tow){HT.position.copy(YOU.HL.position).add(YOU.HR.position).multiplyScalar(.5*SC).add(v(yx,yy+.02,yz+.12));if(fg>.3)HT.position.set(yx+YOU.HL.position.x*SC+.2,YOU.HL.position.y*SC,yz+YOU.HL.position.z*SC)}
 // Hundekissen: auf dem Kopf des Hundes, am Boden, vom Sofa geschoben, auf deinem Kopf, fliegt weg
 const hdw=()=>{const q=v();YOU.head.updateWorldMatrix(true,false);return YOU.head.localToWorld(v(0,.78,0))};
 let pv=t>IN2-.05,pp=v(.55,.24,.55),pr=0,ps=1;if(t<PL2){pp=null}else if(t<BANG){const s=SX(t)-1.95;pp.x=Math.min(.55,s-.55);ps=1-.35*bump(t,PL2,.3)}else if(t<LAND){const u=(t-BANG)/(LAND-BANG),h=hdw();pp=v(mix(-.95,h.x,u),mix(.3,h.y,u)+hopv(u,1.0),mix(.55,h.z,u));pr=u*Math.PI*2}else if(t<JMP+.05){pp=hdw();pr=YOU.head.rotation.z*.5;ps=1-.3*bump(t,LAND,.3)}else{const u=cl((t-JMP-.05)/.65);pp=v(mix(-.9,-.75,u),mix(3.1,.17,u*u)+hopv(u,.5),mix(0,.8,u));pr=u*Math.PI*2;ps=1-.3*bump(t,JMP+.7,.3)}
 // Hund
 let d={x:1.5,y:0,z:.35,yaw:-.95,sit:0,run:0,ph:t*24,ear:.2,wag:.7,tw:t*22,sc:1.12,f:F({mouth:1,lx:-.35,ly:.5,up:.5,blink:bl?.1:1}),hx:-.18},les=0;const runO=(a,b,x0,x1)=>{const k=cl((t-a)/(b-a));d.x=mix(x0,x1,k);d.run=1;d.wag=.2;return k};
 if(t<IN2-.02){les=1;const k=eo((t+.12)/.55);d.x=mix(2.5,1.1,k);d.run=1-ss(.7,1,k);d.y=t>.45&&t<N1?.12*Math.abs(Math.sin((t-.45)*12)):0;const nu=ss(N1-.14,N1,t)*(1-ss(N1+.08,N1+.35,t));d.x-=.42*nu;d.z=.35;d.pit=0;d.sq=.3*bump(t,N1,.3);if(t>G1){const s=ss(G1,G1+.3,t);d.ear=mix(.2,-.05,s);d.wag=.7*(1-s);d.hx=.12*s;d.f=F({mouth:-.7,lx:-.4,ly:.5,up:.4,brow:-.35})}
  if(t>OFF1-.22){d.yaw=mix(-.95,1.35,ss(OFF1-.22,OFF1,t))}if(t>OFF1){runO(OFF1,OFF1+.38,1.1,4.6);d.ear=.9;d.hx=0;d.f=F({brow:.2,mouth:1})}}
 else if(t<IN3-.03){d.x=4;if(t<PL2-.12){const k=cl((t-IN2)/.42);d.x=mix(4.4,1.45,eo(k)*.35+k*.65);d.run=k<1?1:0;d.hx=.0;d.f=F({mouth:1,lx:-.3,ly:.3,up:.2});d.ear=.3}else{const u=(t-PL2+.12)/.12;d.x=1.45;d.hx=.45*(1-ss(PL2+.05,PL2+.25,t))*cl(u);if(t<G2+.05){d.sit=ss(PL2+.05,PL2+.2,t);d.tng=1;d.sq=.3*bump(t,PL2+.12,.3)}else{const s=ss(G2+.05,G2+.3,t);d.sit=1-ss(OFF2-.3,OFF2-.15,t);d.ear=mix(.2,-.05,s);d.wag=.6*(1-s);d.f=F({mouth:-.7,lx:-.4,ly:.5,up:.4,brow:-.35})}}
  if(t>OFF2-.22)d.yaw=mix(-.95,1.35,ss(OFF2-.22,OFF2,t));if(t>OFF2){runO(OFF2,OFF2+.36,1.45,4.8);d.ear=.9;d.hx=0;d.f=F({brow:.35,mouth:.4})}}
 else{const s=SX(t);d.y=.88-.07*bump(t,BANG,.3);d.z=-.45;d.sc=1.05;if(t<BANG){d.x=s-.35;d.y+=.05*Math.abs(Math.sin(t*24));d.ear=1.15+.2*Math.sin(t*40);d.f=F({mouth:1,lx:-.3,up:.6,brow:.2});d.tng=1;d.yaw=-.8;d.wag=.9}
  else{const st2=ss(BANG+.05,BANG+.3,t);d.x=s-mix(.35,.45,st2);d.sit=st2;d.sq=.5*bump(t,BANG,.3);d.yaw=-.8;d.tng=t<G3?1:0;if(t>G3){const q=ss(G3,G3+.3,t);d.ear=mix(.2,-.05,q);d.wag=.6*(1-q);d.f=F({mouth:-.55,lx:-.45,ly:.35,up:.55,brow:-.42,big:1+.42*ss(STILL+.1,STILL+.5,t),blink:tw(t,7.4,7.48)?.1:1});d.hr=.34*ss(STILL+.25,STILL+.6,t);d.hx=-.1;d.wag+=.35*tw(t,7.3,7.7)}
   if(t>ASK+.05){d.f=F({mouth:.3,lx:-.4,ly:.2,up:.8,big:1.25});d.hr=.34*(1-ss(ASK+.05,ASK+.25,t));d.ear=mix(-.05,.95,ss(ASK+.05,ASK+.2,t));d.wag=.5}
   if(t>GRN){const k=cl((t-GRN)/.95);d.sit=1-ss(GRN,GRN+.12,t);d.x=mix(.93,2.0,eio(k));d.y=.88+.42*Math.abs(Math.sin(k*Math.PI*3))*(k<1);d.yaw=-.8-(k<1?Math.PI*2*eio(k):0)+.35*k;d.f=F({mouth:1,up:.6});d.tng=1;d.wag=1;d.tw=t*34;d.ear=.3+.8*Math.abs(Math.sin(k*Math.PI*3))*(k<1)}
   if(t>SIT){const u=cl((t-SIT)/(DL-SIT));d.y=.88+hopv(u,1.15);d.x=1.98;d.roll=0;d.yaw=mix(-.45,-.5,u);d.ear=u<1?1.3:.2;d.f=u<1?F({mouth:0,oh:1,up:.9,big:1.25}):F({mouth:1,lx:-.3,up:.4});d.pit=u<1?-.25*Math.sin(u*Math.PI*2):0;d.sit=ss(DL-.05,DL+.2,t);d.sq=.5*bump(t,DL,.35);d.tng=u>=1;if(u>=1){d.wag=.8;d.tw=t*16;const l=ss(11.0,11.5,t);d.roll=.05*l;d.hr=.12*l;d.x=2.06+.02*l;d.sc=1.05;if(t>12.6){const z=ss(12.6,13.0,t);d.f=F({mouth:1,up:.3,blink:z>.5?.08:1,lx:-.3});d.wag=.35}else d.f=F({mouth:1,lx:-.3,ly:.15,up:.4,blink:bl?.1:1})}}}}
 dog(d);DG.visible=d.x<4.7;DG.updateWorldMatrix(true,true);
 if(!pp){pp=D.h.localToWorld(v(0,.58,-.02));pr=.06*Math.sin(t*24);const u=(t-PL2+.12)/.12;if(u>0){pp.lerp(v(.55,.24,.55),cl(u));pp.y+=hopv(u,.35);pp.z+=hopv(u,.75)}}PI.visible=pv;PI.position.copy(pp);PI.rotation.set(.05,0,pr);PI.scale.set(1+(1-ps)*.4,ps,1+(1-ps)*.4);
 // Leine im Maul
 LE.visible=!!les;if(les){const a=D.h.localToWorld(v(0,-.26,.58)),wv=Math.sin(t*13)*.13;const pt=u=>v(a.x-.28*u+wv*u*u,a.y-.52*u-.1*Math.sin(u*Math.PI),a.z+.1*u);LS.forEach((o,i)=>{o.position.copy(pt(i/13));o.scale.setScalar(.045)});LC.forEach((o,i)=>{const p=pt(i/13),q=pt((i+1)/13),e=q.clone().sub(p),l=e.length();o.position.copy(p).addScaledVector(e,.5);o.quaternion.setFromUnitVectors(UP,e.divideScalar(l));o.scale.set(.045,l,.045)});LH.position.copy(pt(1)).add(v(0,-.2,0));LH.rotation.set(0,.4,wv*2);LH.scale.setScalar(1)}
 // Tasse
 MUG.visible=SO.visible;const mg=ss(11.2,11.6,t);const mr=v(sx-1.62,1.24-.09*sq*1.1+.12*Math.max(0,bump(t,BANG,.4)),-.55);if(mg>0){const h=v(yx,yy,yz).addScaledVector(YOU.HL.position,SC).add(v(-.02,.2,.12));mr.lerp(h,mg);if(mg<1)mr.y+=.0}MUG.position.copy(mr);STE.forEach((o,i)=>{const u=((t*.7+i/3)%1);o.visible=t>LAND;o.position.set(mr.x+.06*Math.sin(u*7+i),mr.y+.22+u*.5,mr.z);o.scale.setScalar(.055*Math.sin(Math.PI*u)+.001);o.material.opacity=.8})
 // Kollegin
 {const a=ss(7.9,8.35,t),b=eio((t-9.75)/.7),wa=(t<8.35?1-0:0)+(tw(t,9.75,10.45));let x=mix(-4.6,-2.72,a),z=-1.35;x=mix(x,-1.18,b);z=mix(z,-.25,b);const c=((t-10.45)%1.5)/1.5,cc=c<.55?eio(c/.55):1-eio((c-.55)/.45);const Q={sit:0,hip:1.62+.05*Math.abs(Math.sin(t*12))*wa,hz:0,FL:[-.33,.16+.3*Math.max(0,Math.sin(t*12))*wa,.1],FR:[.33,.16+.3*Math.max(0,-Math.sin(t*12))*wa,.1],hl:[-1.0,1.5,.4],hr:[1.0,1.5,.4],head:[.02,.55,0],lean:0,roll:.03*Math.sin(t*12)*wa,hit:0,f:F({mouth:1,lx:.5,up:.5,blink:bl?.1:1})};
  const th=ss(8.4,8.6,t)*(1-ss(9.4,9.65,t));Q.hr=[mix(1.0,1.2+.18*Math.sin(t*17),th),mix(1.5,2.7,th),mix(.4,1.0,th)];const nn=tw(t,8.3,9.1)*Math.max(0,Math.sin((t-8.3)*11));Q.head[0]+=.18*nn;if(t>10.45){const y=mix(2.0,1.85+.05*n,cc);Q.hl=[mix(-.35,-1.15,cc),y+.3*Math.sin(Math.PI*cc),.95];Q.hr=[mix(.15,-.55,cc),y+.3*Math.sin(Math.PI*cc),1.0];Q.head=[.12,-.45,0];Q.f=F({mouth:.9,lx:-.5,ly:-.3,up:.3,blink:bl?.1:1});if(tw(t,12.2,13.3)){Q.head=[.05,.5,0];Q.f=F({mouth:1,lx:.7,ly:-.2,up:.5})}}
  CO.g.visible=t>7.88;CO.g.position.set(x,0,z);CO.set(Q);FIN[1].visible=false;FIN[1].position.copy(CO.HR.position).add(v(-.1,.3,.02))}
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,196,-.12,1500],[IN3-.3,196,-.12,1500],[IN3+.25,176,.12,1500],[STILL,176,.12,1500],[7.5,204,.02,1530],[ASK-.05,204,.02,1530],[8.5,176,.0,1500],[JMP,176,.05,1500],[END-.3,176,.05,1500],[END+.6,166,.36,1306],[99,166,.36,1306]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[N1,.05],[PL2,.08],[BANG,.32],[LAND,.09],[SIT,.17],[DL,.09]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7):0),0)+.025*tw(t,4.2,BANG),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.15,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,ZZ,n,s,up=0,dur=.5)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),ZZ+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.13*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(OFF1+.05,1.3,0,.4,9,.7);puff(PL2,.55,.1,.6,9,.9);puff(OFF2+.05,1.6,0,.4,9,.7);puff(BANG,-.6,.5,.3,16,1.4,1,.55);puff(LAND,-1.1,3.2,.2,8,.8,1);puff(SIT,.58,.8,.2,14,1.6,1,.55);puff(JMP+.7,-.75,.1,.8,7,.7);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.95,['Wenn deine Pause','ein Hund wäre:'],106],[4.0,7.5,['«Gleich.» Heute','zum dritten Mal.'],112],[7.6,11.2,['«Ich mach Pause.','Übernimmst du?»'],112],[11.35,99,['Frag heute: «Wer','übernimmt kurz?»'],108]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?364:346)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
