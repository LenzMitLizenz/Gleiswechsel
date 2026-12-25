import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t176 Das Ferienrad: ein Glücksrad entscheidet über die Ferien, zuerst in der WG, dann am Kiosk; Regen, Laubsturm und Schnee landen auf der Person mit dem Schwimmring, bis sie fragt und selbst dreht. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t175, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1437',WH='#FFFFFF',GR='#35E06A',AP=0xffa566,CM=0xffe3c7,YE=0xffcb3d,BL=0x4f6bff,BD=0x2a4bff,VI=0x7a4bf0,OR=0xff8a4c,PK=0xf25c9e,BG='#5A2BD6',S1=0x33205e,S2=0x4d5f78,S3=0xa9bcd0;
const P1=.35,L1=1.6,SW=3.1,P2=3.72,L2=4.5,P3=5.2,L3=6.0,ASK=7.1,TURN=8.45,SUN=9.25,END=10.7,DUK=12.0;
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
const RUG=mesh(new THREE.CylinderGeometry(2.0,2.0,.03,60),M(WH,{roughness:.95}));RUG.scale.z=.62;RUG.position.set(-.1,.012,.35);
// Küche der WG
const KS=mkG();{const g=KS;const t=M(YE);box(M(WH),g,2.1,.1,.4,-1.0,3.3,-2.4,.03);[[BL,-1.75],[PK,-1.35],[OR,-.95],[BL,-.55]].forEach(([c,x],i)=>{const m=M(c);const k=mesh(new THREE.CylinderGeometry(.15,.13,.3,24),m,g);k.position.set(x,3.5,-2.35);const h=mesh(new THREE.TorusGeometry(.09,.03,8,18),m,g);h.position.set(x+.17,3.5,-2.35)});
 box(M(BL),g,6.4,1.25,.7,0,.62,-2.4,.04);box(M(WH),g,6.5,.1,.8,0,1.3,-2.4,.03);for(let i=0;i<5;i++)box(M(WH),g,.3,.06,.06,-2.4+i*1.2,1.0,-2.02,.02);
 box(M(WH),g,1.1,1.3,.08,1.6,3.0,-2.6,.03);const s=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.1),new THREE.MeshBasicMaterial({color:0xbcd2ff}));s.position.set(1.6,3.0,-2.55);g.add(s);const po=mesh(new THREE.CylinderGeometry(.3,.28,.36,28),M(PK),g);po.position.set(-1.9,1.55,-2.3)}
// Kiosk
const KI=mkG();{const g=KI;box(M(OR),g,5.4,3.7,.2,0,1.85,-2.7,.04);const cs=[PK,YE,BL,0xffffff,VI,PK,BL,YE,0xffffff,PK,YE];for(let r=0;r<3;r++){box(M(WH),g,5.0,.08,.45,0,.75+r*.92,-2.4,.02);for(let i=0;i<9;i++){const c=cs[(i*4+r*3)%11];if((i+r)%3)box(M(c),g,.4,.56,.06,-2.1+i*.525,1.08+r*.92,-2.35,.03).rotation.x=-.1;else{const b=mesh(new THREE.CylinderGeometry(.13,.13,.45,20),M(c),g);b.position.set(-2.1+i*.525,1.02+r*.92,-2.35);const d=mesh(new THREE.CylinderGeometry(.06,.06,.14,16),M(WH),g);d.position.set(-2.1+i*.525,1.3+r*.92,-2.35)}}}
 for(let i=0;i<9;i++){const m=M(i%2?WH:PK);const b=box(m,g,.62,.08,1.1,-2.48+i*.62,3.88,-2.0,.02);b.rotation.x=.42;const e=mesh(new THREE.CylinderGeometry(.31,.31,.07,24,1,false,0,7),m,g);e.rotation.x=Math.PI/2;e.position.set(-2.48+i*.62,3.66,-1.5)}}
// Strand
const KB=mkG();{box(M(BD,{emissive:BD,emissiveIntensity:.2}),KB,14,1.35,.3,0,.67,-3.1,.02);for(let i=0;i<9;i++)box(M(WH),KB,.7,.06,.05,-3.6+i*.95,.45+.32*(i%3),-2.92,.02)}
const SUNM=mesh(new THREE.CylinderGeometry(1.12,1.12,.1,64),new THREE.MeshBasicMaterial({color:YE}));SUNM.rotation.x=Math.PI/2;SUNM.castShadow=SUNM.receiveShadow=false;
const RAY=[...Array(12)].map((_,i)=>{const o=mesh(new THREE.CapsuleGeometry(.06,.3,4,10),new THREE.MeshBasicMaterial({color:YE}));o.castShadow=false;return o});
// Glücksrad: acht Felder, nur eines mit Sonne
const WX=.4,WY=2.08,WR=.95,WZ=-.35,SEG=['s','r','l','n','r','l','r','n'];const WT=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const q=c.getContext('2d');q.translate(512,512);const col={s:'#FFCB3D',r:'#4F6BFF',l:'#FF8A4C',n:'#DDE6FF'};
 SEG.forEach((k,i)=>{const a=-Math.PI/2-i*Math.PI/4;q.fillStyle=col[k];q.beginPath();q.moveTo(0,0);q.arc(0,0,512,a-Math.PI/8,a+Math.PI/8);q.fill();q.save();q.rotate(a+Math.PI/2);q.translate(0,-335);q.lineCap='round';
  if(k=='s'){q.fillStyle=q.strokeStyle='#fff';q.lineWidth=17;q.beginPath();q.arc(0,0,50,0,7);q.fill();for(let j=0;j<8;j++){q.save();q.rotate(j*Math.PI/4);q.beginPath();q.moveTo(0,-74);q.lineTo(0,-96);q.stroke();q.restore()}}
  if(k=='r'){q.fillStyle='#fff';for(const[x,y,r]of[[-45,0,36],[0,-22,50],[48,0,34]]){q.beginPath();q.arc(x,y,r,0,7);q.fill()}q.fillRect(-45,-5,93,40);q.strokeStyle='#fff';q.lineWidth=14;for(const x of[-40,0,40]){q.beginPath();q.moveTo(x,60);q.lineTo(x-10,90);q.stroke()}}
  if(k=='l'){q.fillStyle='#fff';q.beginPath();q.moveTo(0,-85);q.quadraticCurveTo(75,-10,0,65);q.quadraticCurveTo(-75,-10,0,-85);q.fill();q.strokeStyle='#fff';q.lineWidth=14;q.beginPath();q.moveTo(0,50);q.lineTo(0,95);q.stroke()}
  if(k=='n'){q.strokeStyle='#4F6BFF';q.lineWidth=16;for(let j=0;j<6;j++){q.save();q.rotate(j*Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,-78);q.moveTo(-22,-68);q.lineTo(0,-46);q.lineTo(22,-68);q.stroke();q.restore()}}
  q.restore()});q.strokeStyle='#fff';q.lineWidth=9;for(let i=0;i<8;i++){const a=-Math.PI/2+Math.PI/8+i*Math.PI/4;q.beginPath();q.moveTo(0,0);q.lineTo(Math.cos(a)*512,Math.sin(a)*512);q.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t})();
const RIM=M(WH,{emissive:0xffffff,emissiveIntensity:.05}),WG=mkG(),WD=mkG(WG),PTM=M(YE,{emissive:YE,emissiveIntensity:.15}),PTR=mkG(WG);{const y=M(PK);box(y,WG,.2,WY,.2,0,-WY/2,-.22,.04);box(y,WG,1.0,.16,.7,0,-WY+.08,-.1,.05);const b=mesh(new THREE.CylinderGeometry(WR+.085,WR+.085,.14,60),RIM,WD);b.rotation.x=Math.PI/2;b.position.z=-.03;const d=new THREE.Mesh(new THREE.CircleGeometry(WR,64),new THREE.MeshStandardMaterial({map:WT,roughness:.6}));d.position.z=.05;d.receiveShadow=true;WD.add(d);sph(y,WD,[.14,.14,.1],[0,0,.08]);for(let i=0;i<8;i++){const a=Math.PI/2+Math.PI/8+i*Math.PI/4;sph(M(WH),WD,[.05,.05,.06],[Math.cos(a)*(WR+.0),Math.sin(a)*(WR+.0),.09])}
 const p=mesh(new THREE.ConeGeometry(.17,.4,4),PTM,PTR);p.rotation.x=Math.PI;p.position.y=-.08;p.scale.z=.5;sph(PTM,PTR,[.13,.13,.1],[0,.14,0]);PTR.position.set(0,WR+.27,.12)}
function phi(t){let a=0;const T=45*Math.PI/180,sp=(p,q,from,to,e)=>{if(t>p)a=mix(from,to,e(cl((t-p)/(q-p))))};const ez=u=>1-Math.pow(1-u,2.6);sp(P1,L1,0,-(8*1+1)*T,ez);sp(P2,L2,-9*T,-(8*2+5)*T,ez);sp(P3,L3-.18,-21*T,-(8*4+7)*T,u=>1-Math.pow(1-u,2.2));
 if(t>TURN){const u=cl((t-TURN)/(SUN-TURN));a=mix(-39*T,-40*T,ss(0,1,u))}return a}
// Schwimmring mit Flamingo
const PS=.66,PX=-1.2,PZ=.1,FM=M(PK,{emissive:PK,emissiveIntensity:.1}),RING=mesh(new THREE.TorusGeometry(.6,.2,18,44),FM),FN=chain(12,.115,FM,scene),FH=mkG();
sph(FM,FH,[.25,.24,.23],[0,0,0]);sph(M(WH),FH,[.13,.09,.11],[.24,-.05,.06]);{const b=sph(INK,FH,[.09,.08,.085],[.35,-.09,.06]);b.rotation.z=-.7}const ff=(()=>{const g=mkG(FH);g.position.set(.02,.03,0);const f=face(g,.2,.12,.095,.04);g.children.slice(-2).forEach(o=>o.visible=false);const mm=g.children.slice(-2);return o=>{f(o);mm.forEach(q=>q.visible=false)}})();
const TAIL=sph(FM,scene,[.16,.2,.12],[0,0,0]),FCAP=sph(M(WH),FH,[.24,.12,.22],[0,.22,0]);
// Figuren
const A=mkMan({shirt:0xffffff,trim:BL,pants:BL,hair:OR,shoe:YE}),B=mkMan({shirt:YE,trim:YE,pants:S1,hair:S1,shoe:0xffffff,skin:0xb06a42});A.g.scale.setScalar(PS);B.g.scale.setScalar(.63);
const GL=mkG(A.head);{for(const s of[-1,1])sph(M(S1,{roughness:.2}),GL,[.25,.21,.09],[s*.27,0,.76]);box(M(S1),GL,.3,.07,.06,0,.03,.78,.02)}
const caps=[A,B].map(o=>{const c=mkG(o.head),m=M(BL);const h=mesh(new THREE.SphereGeometry(.87,36,18,0,7,0,1.2),m,c);h.position.y=.1;h.rotation.x=-.12;const r=sph(m,c,[.5,.06,.42],[0,.36,.84]);r.rotation.x=.12;sph(M(WH),c,[.17,.17,.06],[0,.62,.75]).rotation.x=-.6;return c});
const APB=mkG(B.ap);box(M(BL),APB,.7,.85,.2,0,.62,.7,.05).rotation.x=-.08;
const DR2=mkG(B.g);{const m=M(OR,{emissive:OR,emissiveIntensity:.1});const r=mesh(new THREE.TorusGeometry(.8,.25,18,44),m,DR2);r.rotation.x=Math.PI/2;const h=mkG(DR2);h.position.set(-.5,.62,.75);sph(m,h,[.34,.33,.32],[0,0,0]);sph(M(YE),h,[.16,.07,.14],[-.05,-.06,.34]);for(const s of[-1,1])sph(INK,h,[.045,.06,.03],[s*.13-.04,.08,.3]);sph(m,DR2,[.2,.3,.2],[-.5,.3,.72])}
// Wetter
const CLD=mkG();{const m=M(0xffffff,{emissive:0xffffff,emissiveIntensity:.12});for(const[x,y,r]of[[-.55,0,.3],[-.2,.14,.4],[.25,.12,.36],[.6,-.02,.27],[0,-.08,.34]])sph(m,CLD,[r,r*.85,r*.8],[x,y,0])}
const WM=M(0x7fa0ff,{emissive:0x7fa0ff,emissiveIntensity:.4}),RN=[...Array(70)].map(()=>{const o=mesh(SPH,WM);o.scale.set(.035,.11,.035);o.castShadow=false;return o});
const LV=[...Array(60)].map((_,i)=>{const g=new THREE.CircleGeometry(.14,16);const o=mesh(g,M([OR,YE,PK][i%3],{side:THREE.DoubleSide,emissive:[OR,YE,PK][i%3],emissiveIntensity:.2}));o.scale.set(.6,1,1);o.castShadow=false;return o});
const SN=mkG(),SM=M(WH,{emissive:0xffffff,emissiveIntensity:.12});[[0,.75,.1,1.0,.85,.75],[.05,1.3,.05,.62,.55,.55],[-.6,.6,.25,.6,.62,.55],[.6,.5,.25,.55,.52,.55],[-.45,1.15,.15,.45,.42,.42],[.35,1.1,.35,.42,.4,.38],[0,.35,.65,.75,.4,.45]].forEach(([x,y,z,a,b,c])=>sph(SM,SN,[a,b,c],[x,y,z]));
const HCAP=mkG(A.head);sph(SM,HCAP,[.62,.24,.58],[0,.82,0]);sph(SM,HCAP,[.3,.2,.3],[.1,1.0,0]);
const FL=[...Array(50)].map(()=>{const o=mesh(SPH,SM);o.castShadow=false;return o});

const gust=t=>ss(L2,L2+.18,t)*(1-ss(P3-.05,P3+.15,t));
function aP(t){const P=ID(t,.4);const w=Math.sin(t*9);P.head=[0,.3,0];P.hl=[-1.2,2.2,.7];P.hr=[1.2,2.2,.7];
 P.f=F({mouth:1,lx:.8,ly:.15,up:.8,big:1.1,blink:1});
 if(t<L1){const k=1-ss(1.35,L1,t);P.hl=to3(P.hl,[-1.15,3.3+.15*w,.6],k);P.hr=to3(P.hr,[1.15,3.3-.15*w,.6],k);P.hip+=.08*Math.abs(w)*k;if(t>1.15)P.f=F({oh:.7,lx:.9,ly:.2,up:1.1,big:1.25})}
 if(t>=L1&&t<SW+.3){P.f=t<L1+.35?F({mouth:-.2,ly:1,lx:0,up:1}):F({mouth:-.6,lx:t<2.5?.1:.9,ly:t<2.5?.1:0,up:.6,brow:-.35,blink:t<2.0?.15:bl(t,.2)});P.head=[.08,.15,0];P.hl=[-1.15,1.95,.7];P.hr=[1.15,1.95,.7]}
 if(t>=SW+.3&&t<L2)P.f=F({mouth:.3,lx:.9,ly:.15,up:.9,brow:-.1,big:1.1});
 const g=gust(t);if(g>0){P.hl=to3(P.hl,[-1.6,2.9+.1*Math.sin(t*30),.3],g);P.hr=to3(P.hr,[.5,3.4+.1*Math.sin(t*34),.6],g);if(t<P3+.05)P.f=F({blink:.12,oh:1,up:.3,brow:-.2})}
 if(t>=P3+.05&&t<L3)P.f=t<L3-.28?F({mouth:.1,lx:.9,ly:.15,up:1,brow:-.3,big:1.15}):F({oh:.7,lx:.2,ly:1,up:1.2,big:1.3});
 P.hit=.7*Math.max(0,bump(t,L3,.45));
 if(t>=L3&&t<ASK){P.f=t<L3+.3?F({blink:.12,mouth:-.4,up:.2}):F({mouth:-.1,lx:t<6.75?0:.85,ly:t<6.75?0:.05,up:.15,brow:.1,blink:Math.abs(t-6.5)<.06?.1:.8});P.head=[0,t<6.7?0:.3,.02*Math.sin(t*45)*(t>L3+.3?1:0)]}
 const an=ss(ASK-.05,ASK+.2,t),re=eio((t-TURN+.35)/.3)*(1-eio((t-SUN-.05)/.3));
 if(t>=ASK&&t<TURN-.2)P.f=F({oh:t<ASK+1.0&&Math.sin(t*21)>-.35?.65:0,mouth:.2,lx:.9,up:.7,blink:bl(t,.2)});if(t>=TURN-.2&&t<SUN)P.f=F({mouth:.4,lx:.9,ly:.4,up:.8,big:1.1});
 if(t>=ASK){P.hr=to3(P.hr,[1.35,2.85+.07*Math.sin(t*8),.7],an*(1-ss(SUN,SUN+.2,t)));P.hr=to3(P.hr,[1.5+.1*ss(TURN,SUN,t),3.25-.1*ss(TURN,SUN,t),.0],re);P.lean=.0;P.roll=-.13*re}
 if(t>=SUN){const u=ss(SUN+.1,SUN+.35,t)*(1-ss(11.0,11.4,t)),q=Math.sin((t-SUN)*8);P.hl=to3([-1.2,2.2,.7],[-1.15,3.5+.12*q,.5],u);P.hr=to3([1.2,2.2,.7],[1.15,3.5-.12*q,.5],u);P.hip+=.1*Math.abs(q)*u;P.f=F({mouth:1,oh:t<SUN+.4?.8:0,lx:t>DUK&&t<DUK+1.3?.9:.2,up:.8,blink:bl(t,.2)});P.head=[-.04,t>DUK&&t<DUK+1.3?.35:.1,0]}
 return{P,pos:[PX,0,PZ]}}
function bP(t){const P=ID(t,1.7);P.head=[0,-.3,0];P.hl=[-1.0,1.7,.6];P.hr=[.95,1.6,.5];P.f=F({mouth:.8,lx:-.7,up:.5,blink:bl(t,1.7)});
 for(const p of[P1,P2,P3]){const a=ss(p-.35,p-.12,t)*(1-ss(p+.25,p+.5,t)),d=eio((t-p+.08)/.2);P.hl=to3(P.hl,to3([-1.15,3.75,-.35],[-1.15,2.0,-.1],d),a);P.hip-=.12*a*d;P.roll+=.08*a}
 if(t<.1)P.hl=[-1.15,3.75,-.35];
 for(const l of[L1,L2,L3])if(t>l&&t<l+.8){const k=ss(l,l+.15,t)*(1-ss(l+.6,l+.8,t));P.hl=to3(P.hl,[-1.05,2.2,.6],k);P.hr=to3(P.hr,[1.05,2.2,.6],k);P.f=F({mouth:.15,lx:-.8,up:1,brow:-.1})}
 if(t>L3+.8&&t<ASK+.3)P.f=F({mouth:-.12,lx:-.85,ly:.05,up:.8,brow:-.3,blink:bl(t,1.7)});
 if(t>=ASK+.3&&t<TURN-.45){P.f=t<7.85?F({mouth:.0,lx:-.7,ly:.55,up:1.1,big:1.1}):F({mouth:.7,lx:-.85,up:.8});}
 const go=ss(7.85,8.1,t)*(1-ss(SUN+.1,SUN+.35,t));P.hl=to3(P.hl,[-1.15,1.85,.9],go);if(t>=TURN-.45&&t<SUN)P.f=F({mouth:.8,lx:-.7,ly:.5,up:.8});
 if(t>=SUN){const u=ss(SUN+.15,SUN+.35,t)*(1-ss(10.5,10.8,t)),q=Math.abs(Math.sin(t*16));P.hl=to3(P.hl,[-.3-.25*q,2.5,1.1],u);P.hr=to3(P.hr,[.3+.25*q,2.5,1.1],u);P.f=F({mouth:1,lx:-.6,up:.7,blink:bl(t,1.7)});const d=ss(DUK,DUK+.2,t)*(1-ss(13.0,13.4,t));if(t>DUK-.1){P.hl=to3([-1.2,2.0,.6],[-1.1,3.4,.5],d);P.hr=to3([1.2,2.0,.6],[1.1,3.4,.5],d);P.f=F({mouth:1,oh:t<DUK+.35?.8:0,lx:t<13.2?0:-.6,ly:t<13?.6:0,up:.9,blink:bl(t,1.7)});P.hip+=.08*Math.abs(Math.sin((t-DUK)*9))*d}}
 return{P,pos:[1.62,0,.25]}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);return o};
const cW=new THREE.Color(YE),cG=new THREE.Color(GR);
function pose(t){const a=sm(aP,t),b=sm(bP,t),g=gust(t);A.g.position.set(a.pos[0]-.12*g,.12*g+.03*Math.abs(Math.sin(t*20))*g,a.pos[2]);A.g.rotation.z=.34*g+.03*Math.sin(t*28)*g;A.set(a.P);B.g.position.set(...b.pos);B.set(b.P);
 // Kulissen
 const u1=eio((t-SW)/.3);KS.position.x=9*u1;KS.visible=u1<.99;RUG.visible=t<SW+.12;const u2=t<SW+.2?0:1-Math.pow(1-cl((t-SW-.2)/.32),2),u3=eio((t-SUN-.1)/.4);KI.visible=u2>0&&u3<.99;KI.position.x=-6.5*(1-u2)+.12*bump(t,SW+.5,.5)-8*u3;
 const s4=eo((t-SUN-.12)/.5);KB.visible=s4>0;KB.position.y=-1.5*(1-s4);SUNM.visible=s4>0;SUNM.position.set(-.55,mix(-1.4,2.3,back((t-SUN-.12)/.7)*(s4>0?1:0)),-3.4);RAY.forEach((o,i)=>{const an=i/12*6.283+t*.25,k=back((t-SUN-.6-.02*i)/.3)*(t>SUN+.6+.02*i?1:0);o.visible=k>.01;o.position.set(SUNM.position.x+Math.cos(an)*1.45,SUNM.position.y+Math.sin(an)*1.45,-3.4);o.rotation.z=an-Math.PI/2;o.scale.setScalar(Math.max(.01,k))});
 // Rad, wächst mit jedem Mal
 const gw=1+.05*back((t-P2+.35)/.3)*(t>P2-.35?1:0)+.06*back((t-P3+.3)/.3)*(t>P3-.3?1:0),ph=phi(t),dph=(phi(t+.02)-phi(Math.max(0,t-.02)))/.04;WG.position.set(WX,WY*gw,WZ);WG.scale.setScalar(gw);WD.rotation.z=ph;const fr=((-ph/(Math.PI/4)+.5)%1+1)%1;PTR.rotation.z=-Math.min(.45,Math.abs(dph)*.1)*(1-fr)*(1)+.0;WG.rotation.z=.03*bump(t,L1,.4)+.04*bump(t,L2,.4)+.05*bump(t,L3,.4);
 const gk=ss(SUN-.04,SUN+.06,t);RIM.color.set(0xffffff).lerp(cG,gk);RIM.emissive.copy(RIM.color);RIM.emissiveIntensity=mix(.05,.3,gk);PTM.color.copy(cW).lerp(cG,gk);PTM.emissive.copy(PTM.color);PTM.emissiveIntensity=mix(.15,.35,gk);PTR.scale.setScalar(1+.55*back((t-SUN)/.3)*(t>SUN?1:0));
 // Mützen, Schürze, Brille, Ente
 const job=back((t-SW-.35)/.25)*(t>SW+.35?1:0);pop(caps[0],job*(t<L2+.12?1:0));pop(caps[1],job*(1-ss(DUK-.2,DUK,t)));pop(APB,job*(1-ss(DUK-.2,DUK,t)));{const on=eio((t-9.95)/.25);GL.position.set(0,mix(.5,.05,on),mix(-.22,0,on));GL.rotation.x=mix(-.62,0,on);GL.visible=t<SW+.35||t>9.8}
 {const k=back((t-DUK)/.3)*(t>DUK?1:0);pop(DR2,k);DR2.position.set(0,1.95-.0,0)}
 scene.updateMatrixWorld(true);
 // Mütze fliegt weg
 {const u=t-L2-.12;if(u>0&&u<.9){caps[0].visible=true;caps[0].scale.setScalar(1);caps[0].position.set(-3.4*u,1.3*u,.5*u);caps[0].rotation.set(0,u*6,u*9)}else{caps[0].position.set(0,0,0);caps[0].rotation.set(0,0,0)}}
 // Schnee
 const sn=t>L3-.3&&t<SUN+.75,me=ss(SUN+.1,SUN+.7,t);SN.visible=sn;{const u=cl((t-L3+.3)/.3),q=.28*Math.max(0,bump(t,L3,.45));const z0=mix(.3,1,ss(0,.7,u));SN.position.set(PX,t<L3?2.5*(1-u*u):0,.1);SN.scale.set(z0*(1+.5*q)*(1+.25*me),z0*(1-q)*Math.max(.01,1-me),z0*(1+.5*q)*(1+.2*me))}
 const hc=t>L3?1-ss(SUN+.05,SUN+.4,t):0;pop(HCAP,hc);pop(FCAP,1);FCAP.visible=hc>.01;FCAP.scale.set(.24,.12*Math.max(.01,hc),.22);
 // Ring und Flamingo
 const w1=back((t-L1-.1)/.5)*(t>L1+.1?1:0),w3=t>L3?1:0,up=back((t-SUN-.25)/.5)*(t>SUN+.25?1:0);let d=.42*w1*(1-ss(SW+.3,SW+.6,t)*.35)+.0;if(t>P3)d=mix(d,.62,ss(P3,P3+.3,t));if(w3)d=0;d*=1-up;const fat=mix(1,.72,cl(d*1.5))*(1+.28*up);
 const hipW=A.g.localToWorld(v(0,a.P.hip+.28,0));RING.position.copy(hipW);RING.rotation.set(Math.PI/2-.0,A.g.rotation.z*1.0,0);RING.rotation.set(Math.PI/2,-A.g.rotation.z,0);RING.scale.set(mix(1,1.12,cl(up)),mix(1,1.12,cl(up)),1.0*fat);
 const o=hipW.clone().add(v(-.6,.06,.36)),n=12,L=(w3&&!up?1.12:1.18)*(1+.22*up),pts=[o.clone()];let p=o.clone(),an=0;const shv=w3&&t<SUN&&t>L3+.25?.03*Math.sin(t*48):0;for(let i=0;i<n;i++){const q=(i+1)/n;an=mix(.85,-.38,q)+.06*Math.sin(t*4)*q;an=mix(an,.6+3.0*Math.pow(q,1.3),cl(d*1.5));an=mix(an,1.45+.25*Math.sin(t*26-q*5),g);if(w3)an=mix(an,mix(.62,-.25,q),1-cl(up));p=p.clone().add(v(-Math.sin(an)*L/n,Math.cos(an)*L/n,0));pts.push(p)}
 FN.set(pts,1+.2*up);FH.position.copy(p).add(v(shv,.06,.02));FH.rotation.z=g*.9+cl(d*1.5)*.5;FH.rotation.y=-.1;FH.scale.setScalar(1.12*(1+.25*up));
 ff(t<L1?F({lx:.7,up:.7,big:t>1.15?1.2:1,blink:bl(t,1)}):t<SW+.4?F({lx:.2,ly:-.3,up:.6,brow:-.4,blink:t<2.1?.3:.7}):t<L2?F({lx:.8,up:.9,big:1.15}):t<P3+.1?F({blink:.12,up:.3}):t<L3?F({lx:.9,ly:t>L3-.28?1:.1,up:1,big:1.2}):t<ASK?F({lx:t<6.75?0:.8,blink:t<L3+.3?.12:.55,up:.1,brow:.2}):t<SUN?F({lx:.9,up:.8,big:1.1,blink:bl(t,1)}):F({lx:t>DUK&&t<DUK+1.2?.9:.3,up:.8,blink:t<SUN+.6?.15:bl(t,1)}));
 TAIL.position.copy(hipW).add(v(.62,.12,-.35));TAIL.scale.set(.15*fat,.22*fat,.12);
 // Wolke und Regen
 {const k=back((t-L1)/.25)*(t>L1?1:0)*(1-ss(SW-.1,SW+.1,t));pop(CLD,k*1.12);CLD.position.set(PX-.02,3.55+.03*Math.sin(t*5),.25)}
 RN.forEach((q,i)=>{const T=.42,u=((t-L1-.15)/T+hash(i,1)),n=Math.floor(u),f=u-n,born=t-f*T;q.visible=born>L1+.12&&born<SW-.15&&u>0;if(!q.visible)return;const x=PX-.75+1.5*hash(i+n*7,2),z=-.1+.9*hash(i+n*3,4);q.position.set(x,mix(3.35,.05,f),z)});
 // Laub
 LV.forEach((q,i)=>{const s=L2-.02+.6*hash(i,1),u=(t-s)/.55;q.visible=u>0&&u<1;if(!q.visible)return;q.position.set(mix(3.6,-3.8,u),.3+3.3*hash(i,2)+.3*Math.sin(u*9+i),-.3+1.7*hash(i,3));q.rotation.set(t*9+i,t*7,i)});
 // Schneestaub beim Aufprall und beim Schmelzen
 FL.forEach((q,i)=>{const u=t-L3;q.visible=u>0&&u<.9;if(!q.visible)return;const a2=hash(i,1)*6.283,r=1+1.6*hash(i,2)*eo(u*1.5),y=1.6+(1+2.4*hash(i,3))*u-6.5*u*u;q.position.set(PX+Math.cos(a2)*r,Math.max(.04,y-.6),.3+Math.sin(a2)*r*.6);q.scale.setScalar((.05+.08*hash(i,5))*(1-ss(.55,.9,u)))});
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,226,-.02,1560],[SW,226,-.02,1560],[SW+.5,220,-.02,1560],[L3-.1,220,-.02,1560],[L3+.7,238,-.12,1575],[ASK+.2,238,-.12,1575],[TURN-.2,224,-.02,1560],[SUN,224,-.02,1560],[SUN+.4,216,0,1560],[END-.15,216,0,1560],[END+.5,199,0,1305],[99,199,0,1305]];
let PP=200;function camSet(t){const yw=.03*Math.sin(t*.6);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));PP=r[0];const sh=[[L1,.02],[SW+.5,.05],[L3,.16],[SUN,.03]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);const[a,b]=P0(...r,.07,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=BG;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.36,['Dein Mitbewohner','plant deine Ferien?'],102],[3.44,6.95,['Im Job heisst','das Ferienplan.'],112],[7.05,10.6,['«Welche Wochen','kann ich fix haben?»'],94],[END,99,['Gib heute deine','Wunschwochen ein.'],98]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,84,336+j*fs*1.03+(1-k)*30));x.globalAlpha=1});
 const k=t>12.5?back((t-12.5)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,58);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-392,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(320,0);x.lineTo(388,0);x.moveTo(366,-21);x.lineTo(388,0);x.lineTo(366,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
