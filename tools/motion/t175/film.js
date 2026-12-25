import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t175 Würdest du deinen Job einstellen?: Der Job sitzt als Haus mit Krawatte beim Vorstellungsgespräch und bringt Obstkorb, Pingpong und Disco, bis die Frage kommt, was man bei ihm lernt. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t173, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1437',WH='#FFFFFF',GR='#35E06A',AP=0xb06a42,CM=0xffe3c7,YE=0xffcb3d,BL=0x4f6bff,BD=0x2a4bff,VI=0x7a4bf0,OR=0xff8a4c,PK=0xe8408f,BG='#D9520E',S1=0x33205e,S2=0x4d5f78,S3=0xa9bcd0;
const BOW=.35,B1=1.9,B2=3.5,BONK=4.02,B3=5.0,ASK=7.1,SR=8.35,GRN=9.5,DOWN=9.95,END=10.7,TOCK=13.1;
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
// Raum: Boden mit Platten, Fenster
{const a=M(CM,{roughness:.95}),b=M(WH,{roughness:.95});box(a,scene,40,2,15,0,-1.02,4.3,.02);for(let i=-5;i<5;i++)for(let j=-3;j<8;j++)if((i+j)%2){const q=mesh(new THREE.PlaneGeometry(1.4,1.4),b);q.rotation.x=-Math.PI/2;q.position.set(i*1.4+.7,.001-.02+.012,j*1.4)}box(M(YE),scene,40,.34,.1,0,.15,-3.15,.02)}
{const g=mkG();g.position.set(-.1,2.75,-3.1);box(M(WH),g,3.3,2.5,.1,0,0,0,.05);const s=new THREE.MeshBasicMaterial({color:0xbcd2ff});for(const x of[-.78,.78]){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.42,2.2),s);p.position.set(x,0,.06);g.add(p)}for(const[x,y,r]of[[-1.1,-.4,.26],[-.8,-.3,.34],[-.5,-.42,.22],[.7,.35,.2],[.95,.42,.27],[1.2,.34,.18]]){const c=new THREE.Mesh(new THREE.CircleGeometry(r,30),new THREE.MeshBasicMaterial({color:0xffffff}));c.position.set(x,y,.07);g.add(c)}}
// Tisch
const TH=1.12,TX0=-2.35,TX1=.04;const TB=mkG();TB.position.set((TX0+TX1)/2,0,.1);{box(M(WH),TB,TX1-TX0,.1,1.15,0,TH-.05,0,.04);box(M(VI),TB,TX1-TX0-.12,TH-.1,1.0,0,(TH-.1)/2,0,.04)}
// Person
const PS=.7,PX=-1.32,PZ=-.86,PY=.34,A=mkMan({shirt:YE,trim:YE,pants:BL,hair:S1,shoe:0xffffff,bun:1});A.g.scale.setScalar(PS);A.g.rotation.y=PY;
const CLB=mkG();{box(M(PK),CLB,.5,.66,.05,0,0,0,.04);box(M(WH),CLB,.42,.54,.03,0,-.02,.03,.02);box(M(S3),CLB,.2,.09,.05,0,.3,.03,.02)}
const PEN=mkG();{const c=mesh(new THREE.CylinderGeometry(.035,.035,.42,12),M(OR),PEN);c.rotation.z=.5;c.position.set(-.05,.12,.08)}
// Der Job: Haus mit Dach als Deckel
const J=mkG(),JM=M(BL),JL=M(S1),JB=mkG(J);
{box(JM,JB,1.55,1.6,1.2,0,.8,0,.12);const top=mesh(new THREE.PlaneGeometry(1.3,.95),M(NB),JB);top.rotation.x=-Math.PI/2;top.position.y=1.605}
const LID=mkG(JB);LID.position.set(0,1.6,-.6);{const s=new THREE.Shape();s.moveTo(-1.0,0);s.lineTo(1.0,0);s.lineTo(0,.82);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:1.3,bevelEnabled:true,bevelSize:.06,bevelThickness:.05,bevelSegments:4});const o=mesh(g,M(YE),LID);o.position.set(0,.05,-.05);box(M(PK),LID,.24,.55,.24,.58,.62,.35,.04);
 const c=document.createElement('canvas');c.width=256;c.height=128;const q=c.getContext('2d');q.fillStyle=WH;q.beginPath();q.roundRect(4,4,248,120,30);q.fill();q.fillStyle=NB;q.font='800 92px Inter';q.textAlign='center';q.fillText('JOB',128,97);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const p=new THREE.Mesh(new THREE.PlaneGeometry(.66,.33),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.set(0,.3,1.312);LID.add(p)}
const JF=mkG(JB);JF.position.set(0,1.12,0);const jf=face(JF,.6,.33,.21,.05);
const TIE=mkG(JB);TIE.position.set(0,.6,.63);{const m=M(PK);const k=mesh(new THREE.ConeGeometry(.12,.16,4),m,TIE);k.rotation.x=Math.PI;k.position.y=-.02;k.scale.z=.4;const b=box(m,TIE,.2,.42,.06,0,-.3,0,.03);const e=mesh(new THREE.ConeGeometry(.14,.16,4),m,TIE);e.rotation.x=Math.PI;e.rotation.y=Math.PI/4;e.position.y=-.55;e.scale.z=.3}
const jal=limb(.105,JL,.1,J),jar=limb(.105,JL,.1,J),jll=limb(.13,JL,.12,J),jlr=limb(.13,JL,.12,J),JHL=sph(M(WH),J,[.17,.17,.17],[0,0,0]),JHR=sph(M(WH),J,[.17,.17,.17],[0,0,0]),JSL=sph(M(WH),J,[.2,.14,.3],[0,0,0]),JSR=sph(M(WH),J,[.2,.14,.3],[0,0,0]);
const SWT=sph(M(0xffffff,{roughness:.1,emissive:0xbcd2ff,emissiveIntensity:.5}),JB,[.07,.1,.05],[.55,1.4,.62]);SWT.castShadow=false;
// Obstkorb
const FR=mkG();{const w=M(0xc98a4a);const b=mesh(new THREE.CylinderGeometry(.42,.3,.28,30),w,FR);b.position.y=.14;const r=mesh(new THREE.TorusGeometry(.42,.045,10,34),w,FR);r.rotation.x=Math.PI/2;r.position.y=.28;const h=mesh(new THREE.TorusGeometry(.4,.035,10,34,Math.PI),w,FR);h.position.y=.28;sph(M(PK),FR,[.17,.16,.17],[-.2,.36,.12]);sph(M(OR),FR,[.17,.17,.17],[.18,.36,.12]);sph(M(VI),FR,[.13,.13,.13],[0,.38,.2]);sph(M(PK),FR,[.16,.15,.16],[.05,.42,-.1]);const ba=mesh(new THREE.TorusGeometry(.26,.07,12,24,2.2),M(YE),FR);ba.position.set(0,.36,-.04);ba.rotation.z=.45}
// Pingpong
const PP_=mkG();{box(M(BD),PP_,2.75,.1,1.35,0,.05,0,.03);const w=M(WH);box(w,PP_,2.75,.012,.05,0,.104,0,.005);for(const s of[-1,1]){box(w,PP_,2.75,.012,.05,0,.104,s*.64,.005);box(w,PP_,.05,.012,1.35,s*1.34,.104,0,.005)}const n=box(M(WH,{transparent:true,opacity:.9}),PP_,.04,.34,1.4,.32,.27,0,.01);box(w,PP_,.05,.05,1.45,.32,.45,0,.01)}
const BALL=sph(M(WH,{emissive:0xffffff,emissiveIntensity:.35}),scene,[.1,.1,.1],[0,0,0]);
const PAD=mkG();{const d=mesh(new THREE.CylinderGeometry(.27,.27,.06,34),M(PK),PAD);d.rotation.x=Math.PI/2;d.position.y=.34;box(M(YE),PAD,.1,.3,.07,0,.02,0,.03)}
// Discokugel
const DB=mkG(),DS=mkG(DB);{const n=9,k=16,r=.55,gm=new RoundedBoxGeometry(1,1,1,1,.05),cs=[0xffffff,0xbcd2ff,0xffcb3d,0xe8408f,0xffffff];sph(M(S3),DS,[r*.97,r*.97,r*.97],[0,0,0]);for(let i=1;i<n;i++){const ph=i/n*Math.PI,c=Math.max(4,Math.round(k*Math.sin(ph)));for(let j=0;j<c;j++){const th=j/c*6.283,o=mesh(gm,M(cs[(i*3+j*2)%5],{roughness:.15,emissive:cs[(i*3+j*2)%5],emissiveIntensity:.25}),DS);o.position.setFromSphericalCoords(r,ph,th);o.lookAt(0,0,0);o.scale.set(.17,.16,.05);o.castShadow=false}}const w=mesh(new THREE.CylinderGeometry(.018,.018,6,8),M(WH),DB);w.position.y=3.5;w.castShadow=false}
const SPOT=[...Array(16)].map((_,i)=>{const o=new THREE.Mesh(new THREE.CircleGeometry(.16,20),new THREE.MeshBasicMaterial({color:[0xffffff,0xffcb3d,0xffc6de][i%3],transparent:true,opacity:.9}));o.position.z=-2.6;scene.add(o);return o});
const CF=[...Array(90)].map((_,i)=>{const o=mesh(new THREE.PlaneGeometry(.1,.14),M([PK,YE,0xffffff,BL,VI][i%5],{side:THREE.DoubleSide,emissive:[PK,YE,0xffffff,BL,VI][i%5],emissiveIntensity:.2}));o.castShadow=false;return o});
// Kram aus dem Dach
const DUCK=mkG();{const m=M(YE);sph(m,DUCK,[.24,.19,.19],[0,0,0]);sph(m,DUCK,[.15,.15,.15],[.16,.24,0]);sph(M(OR),DUCK,[.1,.04,.07],[.32,.22,0]);sph(INK,DUCK,[.025,.03,.02],[.22,.29,.13])}
const MUG=mkG();{const m=M(PK);mesh(new THREE.CylinderGeometry(.17,.17,.32,26),m,MUG);const h=mesh(new THREE.TorusGeometry(.1,.035,8,20),m,MUG);h.position.x=.2}
const BONE=mkG();{const m=M(WH);const b=mesh(new THREE.CylinderGeometry(.2,.2,.05,30),M(WH),BONE);b.rotation.x=1.2;for(let i=0;i<5;i++){const c=box(M(VI),BONE,.5,.05,.05,0,-.1+.05*i,0,.01);c.rotation.y=i*.4}BONE.scale.setScalar(.8)}
// Das grüne Buch
const BK=mkG(),GM=M(GR,{emissive:GR,emissiveIntensity:.28}),BC=mkG(BK),BD2=mkG(BK);{const cv2=document.createElement('canvas');cv2.width=256;cv2.height=128;const q=cv2.getContext('2d');q.fillStyle=NB;q.font='800 100px Inter';q.textAlign='center';q.fillText('Kurs',128,96);const t=new THREE.CanvasTexture(cv2);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 for(const[g,s]of[[BC,1],[BD2,-1]]){box(GM,g,.92,1.2,.07,s*.46,0,0,.03);box(M(WH),g,.84,1.1,.06,s*.44,0,-.05,.02)}const p=new THREE.Mesh(new THREE.PlaneGeometry(.78,.39),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.set(.47,.12,.04);BC.add(p)}
const STAR=[...Array(10)].map((_,i)=>{const o=sph(M(i%2?YE:WH,{emissive:i%2?YE:0xffffff,emissiveIntensity:.4}),scene,[1,1,1],[0,0,0]);o.castShadow=false;return o});

const beat=t=>(t-5.12)*Math.PI/.24;// Tanz: ein Schlag 0.48 s
function aP(t){const P=ID(t,.4);P.hip=1.5;P.hl=[-.55,2.35,.95];P.hr=[.55,1.75,1.0];P.head=[0,.15,0];P.f=F({mouth:.8,lx:.7,ly:.1,up:.5,blink:bl(t,.4)});
 if(t>B1-.3&&t<B2-.35)P.f=t<B1+.25?F({mouth:.3,lx:.35,ly:-.6,up:.8,big:1.1}):F({mouth:.8,lx:t<2.7?.2:.7,ly:t<2.7?-.6:0,up:.5,blink:bl(t,.9)});
 if(t>2.35&&t<2.95)P.hr=[.1+.12*Math.sin(t*26),2.25,1.2+.05*Math.cos(t*26)];
 if(t>B2-.35&&t<B2)P.f=F({mouth:-.1,lx:.4,ly:1,up:1.0,big:1.2});if(t>=B2&&t<BONK-.02){P.f=F({oh:.9,lx:.6,ly:-.1,up:1.1,big:1.3})}
 P.hit=.8*Math.max(0,bump(t,B2,.4));const bk=t>BONK?Math.exp(-(t-BONK)*5):0;P.head[0]-=.55*bk*Math.min(1,(t-BONK)/.05);if(t>=BONK-.02&&t<BONK+.35)P.f=F({blink:.12,mouth:-.4,up:.3,brow:.3});
 if(t>=BONK+.35&&t<ASK-.1){P.f=F({mouth:-.08,lx:t<B3-.3?.6:.75,ly:t<B3-.3?0:.1,up:.05,brow:.12,blink:t<B3-.3?.6:(t<B3+.5?1:.55)});if(t>B3-.3&&t<B3+.45)P.f=F({mouth:-.1,lx:.6,ly:.9,up:.7})}
 if(t>=ASK-.1&&t<SR-.0){P.f=F({oh:t<ASK+.95&&Math.sin(t*21)>-.35?.6:0,mouth:.2,lx:.8,ly:0,up:.6,blink:bl(t,.2)})}
 if(t>=SR&&t<GRN-.05)P.f=F({mouth:.1,lx:.75,ly:.35,up:1.0,big:1.12,brow:-.1});
 const an=ss(ASK-.15,ASK+.1,t)*(1-ss(SR-.1,SR+.2,t));P.hr=to3(P.hr,[1.0,3.75+.08*Math.sin(t*9),.75],an);P.lean=.1*an;
 if(t>=GRN-.05){P.f=F({mouth:1,oh:t<DOWN+.25?.9:0,lx:.7,ly:t<DOWN?.5:-.35,up:1,big:t<DOWN+.25?1.25:1.08,blink:bl(t,.2)});const k=ss(DOWN+.25,DOWN+.5,t);P.hr=to3(P.hr,[1.0,1.95,.95],k);P.hl=to3(P.hl,[-.55,1.8,1.0],k);if(t>END+.4)P.f=F({mouth:1,lx:t%2.4>1.5?.8:.55,ly:t%2.4>1.5?.15:-.45,up:.65,blink:bl(t,.2)});P.head=[.08*k,.18,0];P.hip+=.06*Math.max(0,Math.sin((t-GRN)*9))*Math.exp(-(t-GRN)*1.6)}
 return{P,pos:[PX,-.08,PZ]}}
// Job: x, Neigung rz, Drehung ry, Dach, Hände in Weltmass relativ zum Fusspunkt
function jP(t){const P={x:1.13,y:0,rz:.02*Math.sin(t*2),rx:0,ry:-.42,sq:0,lid:0,hl:[-.62,1.0,.75],hr:[.62,1.0,.75],fl:[-.36,.13,.1],fr:[.36,.13,.1],lift:0,f:F({mouth:1,lx:-.6,up:.7,blink:bl(t,1.6)})};
 P.y=.012*Math.sin(t*40)*(t<B1-.5?1:0);// zittert vor Aufregung
 {const b=eio((t-BOW)/.22)*(1-eio((t-BOW-.45)/.25));P.rx=.42*b;P.lid=-.75*Math.max(0,Math.sin(cl((t-BOW-.12)/.5)*Math.PI));P.hl=to3(P.hl,[-.12,1.32,.85],1-ss(BOW+.4,BOW+.8,t));P.hr=to3(P.hr,[.12,1.12,.88],1-ss(BOW+.4,BOW+.8,t))}
 const up=(a,b,c=.2)=>ss(a,a+c,t)*(1-ss(b,b+c,t));
 {const k=ss(B1-.62,B1-.4,t),d=eio((t-B1+.22)/.22);if(t<B2-.6&&k>0){P.hr=to3(P.hr,to3([.75,1.75,-.3],[-1.35,1.75,.55],d),k*(1-ss(B1+.1,B1+.4,t)));P.hl=to3(P.hl,[-1.5,1.6,.6],d*(1-ss(B1+.15,B1+.45,t)));P.rz+=.13*d*(1-ss(B1+.1,B1+.5,t))}
  if(t>B1&&t<B2-.5){P.f=F({mouth:1,lx:-.8,up:.95,blink:bl(t,1.6)});const w=up(B1+.45,B2-.55);P.hl=to3(P.hl,[-.95,2.0,.75],w);P.hr=to3(P.hr,[.95,2.0,.75],w)}}
 {const k=up(B2-.5,B2+.05,.16);P.hl=to3(P.hl,[-.8,2.75,.5],k);P.hr=to3(P.hr,[.8,2.75,.5],k);P.sq=.12*Math.max(0,bump(t,B2,.4));P.lid-=.5*Math.max(0,bump(t,B2,.4));if(t>B2-.5&&t<B2)P.f=F({mouth:1,ly:.9,lx:-.2,up:1});
  const s=up(B2+.2,B3-.45,.12);P.hr=to3(P.hr,[-.75+.4*Math.sin((t-3.9)*13),1.35,1.1],s)}
 if(t>B3-.4&&t<ASK+.12){const k=ss(B3-.4,B3-.2,t),d=ss(B3+.05,B3+.2,t),b=beat(t),s=Math.sin(b/2),q=Math.abs(Math.cos(b/2));P.hl=to3(P.hl,to3([-.75,2.7,.4],s>0?[-1.05,3.0,.5]:[-.55,.95,.95],d),k);P.hr=to3(P.hr,to3([.75,1.6,.7],s>0?[.55,.95,.95]:[1.0,3.0,.5],d),k);
  P.rz=mix(P.rz,.2*s,d);P.x+=.12*s*d;P.lift=.1*(1-q)*d;P.sq+=.07*q*d;P.lid-=.3*(1-q)*d;P.fl=[-.36-.12*Math.max(0,s)*d,.13+.3*Math.max(0,s)*d,.1];P.fr=[.36+.12*Math.max(0,-s)*d,.13+.3*Math.max(0,-s)*d,.1];P.f=F({mouth:1,blink:t>B3+.1?.14:1,ly:.8*(1-d),up:.6})}
 if(t>=ASK+.12){const k=1-ss(SR-.12,SR+.08,t);// eingefroren
  P.hl=to3(P.hl,[-1.05,2.95,.5],k);P.hr=to3(P.hr,[.55,.95,.95],k);P.rz=mix(P.rz,.17+.012*Math.sin(t*30),k);P.fl=to3(P.fl,[-.48,.42,.1],k);P.x+=.1*k;P.f=F({mouth:-.12,lx:t<7.75?-.9:-.1,ly:t<7.75?.0:-.1,up:1.1,big:.85,blink:1});if(t>7.75)P.f=F({mouth:.35,lx:-.9,up:1.1,brow:-.35,big:.85})}
 if(t>=SR-.05&&t<DOWN+.3){const o=ss(SR,SR+.14,t)*(1-ss(GRN+.1,GRN+.3,t)),r=Math.sin(t*24)*(t<GRN-.12?1:0),d=ss(SR+.05,SR+.2,t)*(1-ss(GRN-.12,GRN+.05,t));P.lid=mix(P.lid,-1.25,o);P.hl=to3(P.hl,[-.32,2.42+.16*r,.15],d);P.hr=to3(P.hr,[.32,2.42-.16*r,.15],d);P.sq+=.05*Math.abs(r)*d;if(t<GRN)P.f=F({mouth:-.2,lx:.7*Math.sin(t*9),ly:1,up:.9,brow:-.3});
  const g=ss(GRN-.1,GRN+.08,t);P.hl=to3(P.hl,[-.45,3.15,.6],g);P.hr=to3(P.hr,[.45,3.15,.6],g);if(t>=GRN)P.f=F({mouth:1,lx:-.5,up:1,big:1.1})}
 {const g=ss(DOWN-.24,DOWN,t);if(g>0){const o=1-ss(DOWN+.35,DOWN+.6,t);P.hl=to3(P.hl,[-1.55,1.75,.7],g*o);P.hr=to3(P.hr,[-.95,1.75,.95],g*o);P.rz+=.14*g*o;P.f=F({mouth:1,lx:-.8,up:t<END?1:.7,brow:-.15,blink:bl(t,1.6)});
  const w=ss(DOWN+.55,DOWN+.8,t);P.hl=to3(P.hl,[-.2,1.12,.92],w);P.hr=to3(P.hr,[.2,1.12,.92],w);P.lift+=.07*Math.abs(Math.sin((t-DOWN)*7))*w*(1-ss(12.2,12.6,t))}}
 if(t>TOCK-.45&&t<TOCK+1.1){P.f=t<TOCK?F({mouth:.4,ly:.95,lx:0,up:1}):F({blink:t<TOCK+.25?.12:1,mouth:.9,lx:-.7,up:.6});P.sq+=.1*Math.max(0,bump(t,TOCK,.4))}
 return{P,avg:[]}}
const J0=t=>smo(jP,t,[-.034,-.017,0,.017,.034]).P;
function setJ(t){const p=J0(t);J.position.set(p.x,0,0);J.rotation.y=p.ry;const hy=.72+p.lift+p.y-.25*p.sq;JB.position.set(0,hy,0);JB.rotation.set(p.rx,0,p.rz);JB.scale.set(1+.5*p.sq,1-p.sq,1+.5*p.sq);LID.rotation.x=Math.min(0,p.lid);jf(p.f);TIE.rotation.x=-p.rx+.06*Math.sin(t*8);TIE.rotation.z=-p.rz*1.2;J.updateMatrixWorld(true);
 const lo=q=>J.worldToLocal(JB.localToWorld(v(...q)));JSL.position.set(...p.fl);JSR.position.set(...p.fr);jll.set(lo([-.36,.08,0]),v(p.fl[0],p.fl[1]+.05,p.fl[2]-.06),.42,.42,v(-.5,0,1));jlr.set(lo([.36,.08,0]),v(p.fr[0],p.fr[1]+.05,p.fr[2]-.06),.42,.42,v(.5,0,1));
 JHL.position.copy(jal.set(lo([-.76,.8,.1]),v(...p.hl),.78,.78,v(-.6,-1,.1)));JHR.position.copy(jar.set(lo([.76,.8,.1]),v(...p.hr),.78,.78,v(.6,-1,.1)));
 const s=t-7.55;SWT.visible=s>0&&s<.95;SWT.position.y=1.38-.5*Math.max(0,s-.25);SWT.scale.setScalar(1).multiply(v(.08,.115,.06)).multiplyScalar(back(s/.2))}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);return o};
function pose(t){const a=sm(aP,t);A.g.position.set(...a.pos);A.set(a.P);setJ(t);scene.updateMatrixWorld(true);
 const bs=TB,ts=.05*Math.max(0,bump(t,B2,.4))+.02*Math.max(0,bump(t,B1,.4));TB.scale.set(1,1-ts,1);const top=TH*(1-ts);
 {const h=A.HL.getWorldPosition(v(0,0,0)),k=ss(DOWN+.2,DOWN+.45,t);CLB.position.copy(h).add(v(.08,.12,.12)).lerp(v(-2.0,TH+.16,.35),k);CLB.rotation.set(mix(-.5,-1.52,k),mix(.45,0,k),mix(-.1,.3,k));PEN.position.copy(A.HR.getWorldPosition(v(0,0,0))).add(v(0,0,.08));PEN.visible=t<DOWN+.3}
 // Korb
 const hL=JHL.getWorldPosition(v(0,0,0)),hR=JHR.getWorldPosition(v(0,0,0)),pt=t>=B2?top+.1:top;{const vis=t>B1-.45;FR.visible=vis;const fin=v(-.3+.1*(t>B2?1:0),pt+(t>B2?hopv((t-B2)/.4,.45):0),.12);if(t<B1){FR.position.copy(hR).add(v(-.1,-.35,.05)).lerp(fin,ss(B1-.12,B1,t));FR.scale.setScalar(back((t-B1+.45)/.2))}else{FR.position.copy(fin);const s=.25*Math.max(0,bump(t,B1,.4))+.2*Math.max(0,bump(t,B2+.4,.4));FR.scale.set(1+.5*s,1-s,1+.5*s)}
  const mv=eio((t-DOWN+.3)/.3);FR.position.x+=.12*mv;FR.position.z-=.35*mv;FR.rotation.y=.3;FR.rotation.z=t>B2&&t<B2+.4?.25*Math.sin((t-B2)/.4*Math.PI*2):0}
 // Platte
 PP_.visible=t>B2-.35;{const u=cl((t-B2+.35)/.35);PP_.scale.setScalar(Math.max(.01,back((t-B2+.35)/.14)));PP_.position.set(-1.08,t<B2?mix(3.7,top,u*u):top+.06*Math.max(0,bump(t,B2,.4)),.12);PP_.rotation.z=t<B2?.12*(1-u):.03*bump(t,B2,.5)}
 // Ball: Aufprall, Stirn, Boden; am Schluss auf das Dach
 {const fh=A.head.localToWorld(v(.1,.35,.75)),b0=v(.1,TH+.2,.45);BALL.visible=(t>B2+.02&&t<BONK+1.0)||(t>TOCK-.5&&t<TOCK+1.2);if(t<BONK){const u=cl((t-B2)/(BONK-B2));BALL.position.copy(u<.4?arc(v(.9,1.75,.9),b0,u/.4,.15):arc(b0,fh,(u-.4)/.6,.35))}else if(t<BONK+1.05){const u=t-BONK;const y=2.6+2.2*u-6*u*u;BALL.position.set(-1.05-.75*u*1.6,Math.max(TH+.2,y),.3+.9*u);if(y<TH+.2){const w=u-.72;BALL.position.y=TH+.2+Math.max(0,2.2*w-7*w*w)}}
  else{const r=LID.localToWorld(v(0,.95,.6)),u=t-TOCK;if(u<0)BALL.position.set(r.x,r.y+6*u*u*1.2,r.z);else BALL.position.set(r.x-1.2*u*1.1,Math.max(TH+.2,r.y+2.4*u-6*u*u),r.z+.3*u);if(u>0&&BALL.position.y<=TH+.21){const w=(u-.85);BALL.position.y=TH+.2+Math.max(0,1.6*w-6*w*w)}}}
 PAD.visible=t>B2+.05&&t<B3-.3;PAD.position.copy(hR).add(v(0,.08,.1));PAD.scale.setScalar(back((t-B2-.05)/.2)*(1-ss(B3-.42,B3-.3,t)));PAD.rotation.set(0,-.3,.5+.4*Math.sin((t-3.9)*13));
 // Discokugel
 {const d=t<B3?1-eio((t-B3+.3)/.3):0,o=eio((t-SR+.12)/.36),y=4.28+2.6*d+3*o+.22*bump(t,B3,.5);DB.visible=t>B3-.35&&t<SR+.4;DB.position.set(1.72,y,-.2);const sp=t<ASK?(t-B3)*2.6:(ASK-B3)*2.6+.35*(1-Math.exp(-(t-ASK)*3));DS.rotation.y=sp;
  SPOT.forEach((q,i)=>{const k=ss(B3,B3+.15,t)*(1-ss(ASK,ASK+.25,t));q.visible=k>.01;const a=hash(i,1)*6.28+sp*.9;q.position.x=2.7*Math.sin(a);q.position.y=1.2+3.2*hash(i,2)+.2*Math.sin(a*2);q.material.opacity=.6*k;q.scale.set(1+.5*Math.abs(Math.sin(a)),1,1)})}
 // Konfetti
 CF.forEach((q,i)=>{const s=B3+.05+1.9*hash(i,3),u=t-s;q.visible=u>0;if(!q.visible)return;const x=-2.4+4.9*hash(i,5),z=-.9+2.3*hash(i,6),y0=5.0,v0=1.5+.6*hash(i,7),on=x<.3&&z<.75&&z>-.5?TH+.12:.02,y=Math.max(on,y0-v0*u),g=y<=on?0:1;q.position.set(x+.18*Math.sin(t*3+i)*g+.18*Math.sin(((y0-on)/v0+s)*3+i)*(1-g),y+.01,z);if(g)q.rotation.set(t*4+i,t*3,i);else q.rotation.set(-Math.PI/2,0,i)});
 // Kram fliegt
 [[DUCK,SR+.2,-2.3,-1.9],[MUG,SR+.45,.95,1.9],[BONE,SR+.7,-1.6,.2]].forEach(([q,s,x1],i)=>{const u=t-s;q.visible=u>0&&u<1.4;if(!q.visible)return;const p=v(1.25,2.6,.2);q.position.set(p.x+x1*u*1.25,p.y+4.3*u-5.2*u*u,p.z+(i==1?.6:.9)*u);q.rotation.set(u*5,u*3,u*(6+i))});
 // Buch
 {const vis=t>GRN-.12;BK.visible=vis;const mid=hL.clone().add(hR).multiplyScalar(.5).add(v(0,.35,.15)),d=eio((t-DOWN+.24)/.24),fin=v(-.78,top+.1+.44,.55);BK.position.copy(mid).lerp(fin,d);const s=back((t-GRN+.12)/.25)*(1+.12*ss(DOWN,DOWN+.2,t))*(1-.12*Math.max(0,bump(t,DOWN,.35)));BK.scale.setScalar(Math.max(.001,s)*mix(1,.65,d));BK.rotation.set(-.14*d,mix(-.15,.12,d),.05*Math.sin(t*5)*(1-d));const o=back((t-DOWN-.15)/.4)*(t>DOWN+.15?1:0);BC.rotation.y=.28*o;BD2.rotation.y=Math.PI*(1-o)*-1*0-.28*o;BD2.scale.x=Math.max(.001,o);BK.position.x-=.44*(1-o)*mix(1,.75,d);
  STAR.forEach((q,i)=>{const u=(t-GRN-.02*i)/.7;q.visible=u>0&&u<1;const a=i/10*6.283,r=.7+1.0*eo(u);q.position.copy(mid).add(v(Math.cos(a)*r,Math.sin(a)*r,-.1));q.scale.setScalar(.085*Math.sin(Math.PI*cl(u*.95+.05)))})}
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,232,0,1590],[B2-.3,232,0,1590],[B2,222,0,1590],[ASK-.1,222,0,1590],[ASK+.5,240,-.02,1600],[SR,240,-.02,1600],[GRN-.2,218,0,1590],[END-.15,218,0,1590],[END+.5,206,-.03,1300],[99,206,-.03,1300]];
let PP=200;function camSet(t){const yw=.03*Math.sin(t*.6);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));PP=r[0];const sh=[[B1,.03],[B2,.14],[B3,.05],[DOWN,.04]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);const[a,b]=P0(...r,.09,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=BG;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.78,['Würdest du deinen','Job einstellen?'],102],[3.86,6.95,['Benefits hat','er genug.'],118],[7.05,10.6,['«Und was lerne','ich bei dir?»'],108],[END,99,['Stell ihm heute','diese Frage.'],116]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,84,336+j*fs*1.03+(1-k)*30));x.globalAlpha=1});
 const k=t>12.6?back((t-12.6)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,58);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-392,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(320,0);x.lineTo(388,0);x.moveTo(366,-21);x.lineTo(388,0);x.lineTo(366,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
