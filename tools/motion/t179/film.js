import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t179 Was hält dich noch: im Bus fahren vier Gründe zu bleiben mit (Buch, Münze, Herz, Kaffeetasse). Einer nach dem anderen springt aus dem fahrenden Bus, die Anzeige zählt herunter, bis nur der Gratiskaffee bleibt. Technik (limb, face, mkMan, smo) von t140 bis t178, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.0;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1437',WH='#FFFFFF',GR='#35E06A',AP=0xffa566,CM=0xffe3c7,YE=0xffcb3d,BL=0x4f6bff,BD=0x2a4bff,VI=0x7a4bf0,OR=0xff8a4c,PK=0xf25c9e,BG='#2A4BFF',S1=0x33205e,S2=0x4d5f78,S3=0xa9bcd0;
const T1=1.4,T2=2.45,STK=3.45,T3=4.4,STOP=5.2,SLD=5.45,ASK=8.1,GRN=8.85,BK=9.85,HT=10.8,GO=11.55,BTN=12.3,CO=12.6;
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
{const f=M(CM,{roughness:.95});box(f,scene,60,2,16,0,-1.02,3.6,.02)}
const pop=(o,k)=>{o.visible=k>.01;o.scale.setScalar(Math.max(.001,k))};
// gefahrener Weg: fährt, bremst, steht, fährt wieder
const SP=2.9,VEL=t=>t<4.55?1:t<STOP?1-ss(4.55,STOP,t):t<GO?0:ss(GO,GO+.9,t);
const DS=[0];for(let i=1;i<=1600;i++)DS.push(DS[i-1]+SP*VEL(i*.01-.005)*.01);
const dist=t=>{const q=cl(t*100,0,1599.9),i=Math.floor(q);return mix(DS[i],DS[i+1],q-i)};
// Landschaft
const WR=(x,L)=>((x%L)+L*1.5)%L-L/2;
const LAND=[];
const add=(o,x,L,k)=>{LAND.push([o,x,L,k]);return o};
[[-7,3.1,1.9],[-1.5,3.6,2.5],[4,2.9,1.7],[9,3.5,2.3]].forEach(([x,w,h])=>{const o=mkG();sph(M(0x6f88ff),o,[w,h,1.4],[0,0,0]);o.position.set(0,0,-9);add(o,x,22,.35)});
[[-6.2,0],[-3.4,1],[-.4,2],[2.4,1],[5.2,0],[7.8,2]].forEach(([x,ty],i)=>{const o=mkG();if(ty<2){const h=ty?1.5:1.1;box(M(WH),o,1.3,h,1.1,0,h/2,0,.06);const r=mesh(new THREE.ConeGeometry(1.12,.7,4),M(ty?PK:YE),o);r.rotation.y=Math.PI/4;r.position.y=h+.33;box(M(BL),o,.3,.55,.06,-.25,.28,.56,.03);box(M(0xbcd2ff),o,.32,.32,.06,.3,h*.55,.56,.03)}else{cyl(M(S1),o,.09,.11,1.0,.5);sph(M(YE),o,[.62,.75,.62],[0,1.5,0])}o.position.set(0,0,-3.6);add(o,x,16,.8)});
for(let i=0;i<9;i++){const o=mkG();box(M(AP),o,.95,.03,.17,0,.005,0,.01);o.position.set(0,0,2.35);add(o,-9+i*2,18,1)}
// Bus
const BUS=mkG(),bO=M(OR,{emissive:OR,emissiveIntensity:.1}),bC=M(CM),bW=M(WH);
const RY=3.12;box(bO,BUS,4.2,.16,1.6,0,.54,0,.05);box(bC,BUS,4.1,2.6,.08,0,1.85,-.76,.03);
for(const x of[-.75,.45,1.55])box(M(0xbcd2ff),BUS,.95,1.0,.05,x,2.2,-.72,.1);
box(bO,BUS,3.2,.66,.1,.5,.86,.76,.06);box(bW,BUS,3.2,.09,.13,.5,.72,.79,.03);box(bO,BUS,.12,2.6,1.6,2.05,1.83,-.05,.05);{const w=box(M(0xbcd2ff),BUS,.05,1.2,1.2,2.1,2.15,0,.05)}
box(bO,BUS,4.36,.2,1.75,0,RY+.08,0,.09);for(const x of[-1.02])box(bO,BUS,.1,2.0,.1,x,2.1,.76,.03);box(bO,BUS,.1,2.0,.1,2.04,2.1,.76,.03);
box(M(YE,{emissive:YE,emissiveIntensity:.4}),BUS,.1,.24,.24,2.14,.92,.55,.05);
const WHL=[-.5,1.28].map(x=>{const g=mkG(BUS);g.position.set(x,.42,.72);const c=mesh(new THREE.CylinderGeometry(.42,.42,.28,36),M(S1),g);c.rotation.x=Math.PI/2;const h=mesh(new THREE.CylinderGeometry(.2,.2,.31,30),bW,g);h.rotation.x=Math.PI/2;for(let i=0;i<4;i++){const s=box(M(OR),g,.07,.1,.03,.12*Math.cos(i*1.571),.12*Math.sin(i*1.571),.16,.01);s.rotation.z=i*1.571}return g});
// Türrahmen und Rampe, werden grün
const GM=M(GR,{emissive:GR,emissiveIntensity:.25}),DM=new THREE.MeshStandardMaterial({color:OR,roughness:.62}),DOOR=mkG(BUS);DOOR.position.set(-1.56,.5,.8);
for(const q of[-1,1])box(DM,DOOR,.14,2.52,.16,q*.52,1.26,0,.05);box(DM,DOOR,1.18,.16,.16,0,2.5,0,.05);
const RAMP=mkG(BUS);RAMP.position.set(-1.56,.56,.84);{const r=box(GM,RAMP,.98,.07,1.15,0,-.24,.5,.03);r.rotation.x=.47}
// Anzeige auf dem Dach
const SGN=mkG(BUS);SGN.position.set(0,RY+.62,.2);box(M(S1),SGN,2.45,.86,.3,0,0,0,.1);
const SIG=[1,2,3,4].map(n=>{const c=document.createElement('canvas');c.width=1120;c.height=360;const q=c.getContext('2d');q.fillStyle='#33205e';q.fillRect(0,0,1120,360);q.textBaseline='middle';q.fillStyle=WH;q.font='800 172px Inter';q.letterSpacing='-6px';q.fillText(n==1?'Grund':'Gründe',50,192);q.fillStyle='#FFCB3D';q.font='800 370px Inter';q.textAlign='right';q.fillText(n,1085,196);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const o=new THREE.Mesh(new THREE.PlaneGeometry(2.3,.74),new THREE.MeshBasicMaterial({map:t}));o.position.z=.156;SGN.add(o);return o});
// Fahrgäste
const HEART=mkG(),hb=mkG(HEART);{const s=new THREE.Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.25,-.28,-.62,-.05,-.6,.24);s.bezierCurveTo(-.58,.55,-.18,.6,0,.33);s.bezierCurveTo(.18,.6,.58,.55,.6,.24);s.bezierCurveTo(.62,-.05,.25,-.28,0,-.5);const g=new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelThickness:.13,bevelSize:.1,bevelSegments:8,curveSegments:28});g.translate(0,0,-.1);const m=mesh(g,M(PK,{emissive:PK,emissiveIntensity:.12}),hb);m.position.y=.78}
const hf=mkG(hb);hf.position.set(0,.86,0);const fH=face(hf,.24,.18,.115);const hl=[-1,1].map(q=>{const g=mkG(HEART);cyl(M(S1),g,.05,.05,.3,.17);sph(M(S1),g,[.11,.07,.16],[0,.05,.05]);g.position.x=q*.17;return g});
const COIN=mkG(),cb=mkG(COIN);{const c=mesh(new THREE.CylinderGeometry(.43,.43,.17,48),M(YE,{emissive:YE,emissiveIntensity:.12}),cb);c.rotation.x=Math.PI/2;const r=mesh(new THREE.TorusGeometry(.4,.045,10,48),M(OR),cb);r.position.z=.085}const cf=mkG(cb);const fC=face(cf,.09,.14,.095);
const BOOK=mkG(),bb=mkG(BOOK);box(M(VI,{emissive:VI,emissiveIntensity:.15}),bb,.68,.88,.06,0,.46,.12,.03);box(M(VI),bb,.68,.88,.06,0,.46,-.12,.03);box(M(WH),bb,.6,.8,.19,.02,.46,0,.02);box(M(VI),bb,.06,.88,.28,-.33,.46,0,.03);const bf=mkG(bb);bf.position.set(.02,.5,0);const fB=face(bf,.16,.14,.095);
const WG=[-1,1].map(q=>{const g=mkG(bb);g.position.set(q*.3,.55,0);box(M(WH),g,.62,.5,.04,q*.33,0,0,.02);for(const y of[-.12,0,.12])box(M(S3),g,.4,.025,.05,q*.33,y,.002,.01);return g});
const CUP=mkG(),ub=mkG(CUP);{cyl(M(WH,{emissive:0xffffff,emissiveIntensity:.1}),ub,.25,.19,.42,.21);cyl(M(S1),ub,.215,.215,.02,.425);const h=mesh(new THREE.TorusGeometry(.12,.035,10,24),M(WH),ub);h.position.set(.27,.22,0)}const uf=mkG(ub);uf.position.set(0,.22,0);const fU=face(uf,.2,.09,.062);
const STM=[0,1,2].map(()=>{const o=mesh(SPH,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}),BUS);o.castShadow=o.receiveShadow=false;return o});
const DR=mkMan({shirt:BL,trim:YE,pants:S1,hair:S1,shoe:WH,skin:0xffb27a});BUS.add(DR.g);DR.g.scale.setScalar(.5);
const SW=mkG(DR.g);SW.position.set(0,1.95,1.25);SW.rotation.x=-.75;{const w=mesh(new THREE.TorusGeometry(.5,.075,12,40),M(S1),SW);box(M(S1),SW,.9,.1,.06,0,0,0,.02)}
const DST=[...Array(40)].map(()=>{const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.2}));o.castShadow=false;return o});

function dP(t){const P=ID(t,.4);const br=Math.sin(t*9)*.02;P.hl=[-.45,1.98,1.22];P.hr=[.45,1.9,1.22];P.roll=.03*Math.sin(t*4);P.f=F({mouth:1,lx:.2,up:.5,blink:bl(t,.3)});let ry=.45;
 const lk=(a,b)=>ss(a,a+.2,t)*(1-ss(b,b+.25,t));
 const l1=lk(T1+.05,T1+.75),l2=lk(T2+.1,T2+.75),l3=ss(STK,STK+.2,t);
 P.head=[0,-.95*(l1+l2),0];if(l1>.5)P.f=F({mouth:-.1,oh:.7,lx:-.8,ly:.3,up:.9});if(l2>.5)P.f=F({mouth:-.4,lx:-.8,ly:-.6,up:.9,brow:-.25,big:1.1});
 if(t>STK){ry=mix(.45,-.35,l3);P.hl=to3(P.hl,[-1.0,2.0,.8],l3);P.hr=to3(P.hr,[.95,2.0,.8],l3);P.f=F({mouth:-.5,lx:-.8,ly:-.2,up:.9,brow:-.35,big:1.1})}
 const j=t-T3-.04;if(j>0&&j<.6){P.hl=[-1.1,3.4,.3];P.hr=[1.1,3.4,.3];P.f=F({mouth:-.2,oh:1,lx:-.2,up:1.3,big:1.35})}P.hit=.55*Math.max(0,bump(t,T3+.6,.4));
 if(t>T3+.6){const k=ss(T3+.6,T3+.9,t);P.hl=to3([-1.1,3.4,.3],[-.85,1.7,.6],k);P.hr=to3([1.1,3.4,.3],[.85,1.7,.6],k);P.f=F({mouth:-.45,lx:-.9,ly:-.1,up:.7,brow:-.3,blink:bl(t,.9)})}
 if(t>SLD+.3){ry=mix(-.35,-.05,ss(SLD+.3,SLD+.6,t));P.head=[.22,-.25,0];P.f=F({mouth:-.35,lx:-.6,ly:-.9,up:.5,brow:-.25,blink:bl(t,1.3)})}
 if(t>7.05){const k=ss(7.05,7.25,t);P.head=[mix(.22,0,k),mix(-.25,.05,k),.06*k];P.f=F({mouth:-.1,lx:0,ly:0,up:.1,brow:.0,blink:t>7.45&&t<7.6?.1:.7})}
 if(t>ASK-.15){const k=ss(ASK-.15,ASK+.1,t);ry=mix(-.05,-.55,k);P.head=[-.05,-.15,0];P.hl=to3([-.85,1.7,.6],[-.62,3.0,1.0],k);P.hr=to3([.85,1.7,.6],[.62,3.0,1.0],k);const o=t<GRN+.1;P.f=F({mouth:.6,oh:o?.6+.5*Math.abs(Math.sin(t*12)):0,lx:-.6,ly:.05,up:.8,blink:bl(t,1.3)});
  const c=ss(GRN+.15,GRN+.45,t);P.hl=to3(P.hl,[-.95,1.8,.7],c);P.hr=to3(P.hr,[.95,1.8,.7],c);if(!o)P.f=F({mouth:1,lx:-.9,ly:.1,up:.8,blink:bl(t,1.3)})}
 for(const[a,k]of[[BK,1],[HT,1]]){const w=ss(a,a+.12,t)*(1-ss(a+.4,a+.6,t));P.hl=to3(P.hl,[-1.0,3.5,.4],w);P.hr=to3(P.hr,[1.0,3.5,.4],w)}
 P.hit+=.3*Math.max(0,bump(t,HT,.4));
 if(t>GO-.25){const k=ss(GO-.25,GO,t);ry=mix(-.55,.45,k);P.head=[0,mix(-.15,0,k),0];P.hl=to3(P.hl,[-.45,1.98,1.22],k);P.hr=to3(P.hr,[.45,1.9,1.22],k);P.f=F({mouth:1,lx:.1,up:.6,blink:bl(t,.3)});const g=ss(CO+.6,CO+.85,t);P.head[1]-=.9*g;if(g>.5)P.f=F({mouth:1,oh:0,lx:-.9,ly:-.3,up:.9})}
 P.ry=ry;return{P}}
function pose(t){const d=dist(t),run=VEL(t);
 LAND.forEach(([o,x,L,k])=>{o.position.x=WR(x-d*k,L)});WHL.forEach(g=>{g.rotation.z=-d/.42});
 // Bus federt: Herz drückt hinten herunter
 const hv=t<T3?1:t<HT?0:1-0*t;const sp=(t0,a)=>t>t0?-a*Math.exp(-(t-t0)*4.5)*Math.cos((t-t0)*15):0;
 let tilt=hv*.03+sp(T3,-.03)*(-1)+(t>=HT?sp(HT,.05)*-1:0);if(t>T3&&t<HT)tilt=.075*Math.exp(-(t-T3)*4)*Math.cos((t-T3)*15);if(t>=HT)tilt=.028-.06*Math.exp(-(t-HT)*5)*Math.cos((t-HT)*15)*-1;
 const dip=(t>STOP-.45&&t<STOP+1.2?-.035*Math.sin((t-STOP+.45)*7)*Math.exp(-(t-STOP+.45)*1.6):0),hop=t>T3?.42*Math.max(0,Math.sin((t-T3)/.42*Math.PI))*(t<T3+.42?1:0)+.14*(t>T3+.42&&t<T3+.7?Math.sin((t-T3-.42)/.28*Math.PI):0):0;
 const stick=t>STK&&t<T3?Math.sin(t*34)*.018*ss(STK,T3,t):0;
 BUS.position.set(0,.02*Math.abs(Math.sin(t*11))*run+hop-.05*Math.max(0,bump(t,HT,.35)),0);BUS.rotation.set(0,0,tilt+dip+stick+.006*Math.sin(t*13)*run);BUS.updateMatrixWorld(true);
 const n=t<T1+.05?4:t<T2+.05?3:t<T3+.02?2:t<BK?1:t<HT?2:3;SIG.forEach((o,i)=>o.visible=i+1==n);
 const sb=[T1+.05,T2+.05,T3+.02,BK,HT].reduce((s,a)=>s+bump(t,a,.35),0);SGN.scale.set(1+.1*Math.max(0,sb),1+.16*sb,1);SGN.rotation.z=.05*sb;
 // Fahrer
 const D=smo(dP,t,[-.034,-.017,0,.017,.034]);DR.g.position.set(1.32,.62+(t>T3+.04&&t<T3+.6?.36*hopv((t-T3-.04)/.56,1):0),-.12);DR.g.rotation.y=D.P.ry;DR.set(D.P);SW.visible=t<STK+.05||t>GO-.1;
 const L=(x,y,z)=>BUS.localToWorld(v(x,y,z)),bob=Math.abs(Math.sin(t*11))*.03*run;
 // Buch
 {const seat=L(.18,1.02,-.05);let p=seat,rz=.04*Math.sin(t*5),s=1,q=0,w=0,f=F({lx:.3,up:.4,blink:bl(t,.8)}),vis=true;p.y+=bob;
  if(t>T1-.4&&t<T1){q=.22*ss(T1-.4,T1-.1,t);f=F({lx:-.7,ly:.5,up:.9})}
  if(t>=T1){const u=(t-T1)/1.05;w=1;p=v(.18-1.0*u-2.6*u*u,1.05+1.3*eo(u*1.6)+.12*Math.sin(t*20),mix(-.05,1.35,eo(u*4)));rz=.25*eo(u*2);f=F({mouth:1,lx:u<.35?.8:-.7,ly:0,up:.7});vis=u<1.15}
  if(t>9.0){vis=true;const u=(t-9.0)/(BK-9.0);if(u<1){p=v(mix(-3.6,.18,eio(u*.9+.1*u)),mix(1.7,1.02,u*u)+.9*Math.sin(u*Math.PI)*.8+.1*Math.sin(t*20),mix(1.5,-.05,ss(.7,1,u)));w=1;rz=-.2*(1-u);f=F({mouth:1,lx:.8,up:.8,big:1.1})}else{p=seat;p.y+=bob;w=1-ss(BK,BK+.2,t);q=.3*Math.max(0,bump(t,BK,.35));rz=.05*Math.sin(t*6);f=F({mouth:1,lx:t<GO?(t<HT-.7?.7:-.8):.1,up:.6,blink:bl(t,.8)})}}
  BOOK.visible=vis;BOOK.position.copy(p);BOOK.rotation.z=rz;bb.scale.set(1+.3*q,1-q,1);WG.forEach((g,i)=>{const s=i?1:-1;g.scale.set(Math.max(.001,w),Math.max(.001,w),1);g.visible=w>.02;g.rotation.z=s*(.15+.75*Math.sin(t*24));g.rotation.y=-s*.25});fB(f)}
 // Münze
 {const seat=L(-.55,1.44,-.05);seat.y+=bob;let p=seat,rz=.05*Math.sin(t*4+1),q=0,f=F({lx:t<T1+.7?.5:-.6,ly:0,up:.4,blink:bl(t,1.6)}),vis=true;
  if(t>T2-.35&&t<T2)q=.25*ss(T2-.35,T2-.08,t);
  if(t>=T2){const u=(t-T2)/.36;if(u<1){p=v(mix(-.55,-.75,u),mix(1.44,.43,u)+hopv(u,.75),mix(-.05,1.55,eo(u*2)));rz=-1.2*u}else{const k=t-T2-.36,x=-.75-1.1*k-3.2*k*k;p=v(x,.43+(k<.3?hopv(k/.3,.28):0),1.55);rz=-1.2-(x+.75)/.43;q=.35*Math.max(0,bump(t,T2+.36,.25));vis=x>-3.6}f=F({mouth:1,lx:.2,up:.9,big:1.1})}
  if(t>CO){vis=true;const k=t-CO,x=mix(-4.8,-2.68,eo(k/.9))+.06*Math.sin(t*3.1),h=Math.abs(Math.sin(k*7.5));p=v(x,.43+.32*h,.5);rz=-(x+dist(t)*0)*0-.18+.12*Math.sin(t*15);q=.18*(1-h);f=F({mouth:-.3,oh:.75,lx:.8,ly:.1,up:.9,brow:-.3,big:1.1})}
  if(t>T2+1.4&&t<=CO)vis=false;COIN.visible=vis;COIN.position.copy(p);COIN.rotation.z=0;cb.rotation.z=rz;cb.scale.set(1+.3*q,1-q,1);fC(f)}
 // Herz
 {const seat=L(-1.56,.62,-.1);let p=seat.clone(),q=.05*Math.abs(Math.sin(t*11))*run,rz=.03*Math.sin(t*4),f=F({mouth:.9,lx:.6,up:.5,blink:bl(t,2)}),vis=true,sx=1,st=0;
  if(t>T2&&t<STK)f=F({mouth:.1,lx:.2,ly:-.7,up:.6});
  if(t>=STK-.1&&t<T3){const k=ss(STK-.1,STK+.15,t),e=ss(STK+.15,T3,t);p=L(-1.56,.6,mix(-.1,.86,k)+.12*e);sx=1-.05*e;q=-.12*e+.03*Math.sin(t*40)*e;rz=.05*Math.sin(t*30)*e;f=F({mouth:-.2,lx:.1,ly:.1,up:.4,brow:.12,blink:mix(1,.35,e)})}
  if(t>=T3){const u=(t-T3)/.42;f=F({mouth:.9,oh:.8,lx:.2,up:1.2,big:1.2});if(u<1){p=v(mix(-1.56,-1.35,u),.6*(1-u)+hopv(u,1.0),mix(.9,1.9,u));sx=1.05;rz=.35*u}else{const k=t-T3-.42;p=v(-1.35-.5*k-5*k*k,hopv((k%.32)/.32,.35),1.9);q=.35*Math.max(0,bump(t,T3+.42,.25));rz=.3;f=F({mouth:.8,lx:-.6,up:.7});vis=p.x>-4;st=1}}
  if(t>9.75){const e0=HT-.4;vis=true;f=F({mouth:1,lx:.7,ly:.2,up:.8});if(t<e0){const u=(t-9.75)/(e0-9.75);p=v(mix(-3.8,-1.95,eo(u*1.0)),hopv((u*2)%1,.55),mix(2.1,2.1,u));rz=-.12;st=1;q=.12*(1-hopv((u*2)%1,1))}else if(t<HT){const u=(t-e0)/.4,z=L(-1.56,.62,-.1);p=v(mix(-1.95,z.x,u),mix(0,z.y,u)+hopv(u,.75),mix(2.1,z.z,u));rz=-.1*(1-u)}else{p=L(-1.56,.62,-.1);q=.4*Math.max(0,bump(t,HT,.4))+.04*Math.abs(Math.sin(t*11))*run;rz=.04*Math.sin(t*5);f=F({mouth:1,lx:t<GO+.3?.7:t>CO+.5?-.7:.2,ly:t>CO+.5?-.2:0,up:.6,blink:bl(t,2)})}}
  HEART.visible=vis;HEART.position.copy(p);HEART.rotation.set(0,0,rz);hb.scale.set(sx*(1+.35*q),1-q,1);hl.forEach((g,i)=>{g.rotation.x=st*.8*Math.sin(t*24+(i?0:Math.PI))});fH(f)}
 // Tasse: erst hinter dem Herz, rutscht beim Bremsen nach vorn
 {const u=eio((t-SLD)/.75),x=mix(-1.75,.62,u),on=ss(.25,.5,u);const w=L(x,mix(.62,1.2,0)+(u>0?0:0),-.35);const up=ss(SLD+.1,SLD+.42,t);const p=L(x,mix(.62,1.2,up)+.35*Math.sin(Math.PI*up),mix(-.45,.68,up));p.y+=bob*.6;const wob=t>SLD+.75?.28*Math.exp(-(t-SLD-.75)*4)*Math.cos((t-SLD-.75)*17):-.25*Math.sin(u*Math.PI);
  let f=F({mouth:1,lx:0,up:.6,blink:bl(t,.5)});if(t>SLD+.8&&t<7.0)f=F({mouth:1,lx:.8,ly:.8,up:.9,big:1.15,blink:t>6.55&&t<6.68||t>6.8&&t<6.92?.1:1});else if(t>=7&&t<ASK)f=F({mouth:1,lx:0,ly:.1,up:.5,blink:bl(t,.5)});else if(t>GRN&&t<GO)f=F({mouth:1,lx:-.9,ly:.4,up:.9,big:1.1});
  const j=[BK,HT].reduce((s,a)=>s+(t>a+.05&&t<a+.4?hopv((t-a-.05)/.35,.3):0),0);p.y+=j;CUP.visible=true;CUP.position.copy(p);CUP.rotation.z=wob;CUP.scale.setScalar(mix(.8,1.12,up));fU(f);
  STM.forEach((o,i)=>{const k=((t*.7+i/3)%1);o.visible=t>SLD+.9;o.position.copy(BUS.worldToLocal(p.clone())).add(v(.05*Math.sin(t*4+i*2),.55+.45*k,0));o.scale.setScalar(.075*Math.sin(Math.PI*k)+.001)})}
 // Tür wird grün, Rampe fährt aus
 {const k=t>GRN;DM.color.set(k?GR:OR);DM.emissive.set(k?GR:OR);DM.emissiveIntensity=k?.25:.1;const b=1+.09*Math.max(0,bump(t,GRN,.4))+(t>STK&&t<T3?.05*ss(STK,T3,t):0)+.12*Math.max(0,bump(t,T3,.3));DOOR.scale.set(b,1+(b-1)*.4,1);const r=eo((t-GRN)/.3)*(1-ss(GO-.35,GO-.1,t));RAMP.visible=r>.02;RAMP.scale.set(1,Math.max(.01,r),Math.max(.01,r))}
 // Staub
 DST.forEach((o,i)=>{const g=i<10?[T2+.36,-.75,1.6,.5]:i<26?[T3+.42,-1.35,1.9,1]:[T3+.42,(i%2?1.28:-.5),.9,.8],u=(t-g[0])/.6;o.visible=u>0&&u<1;if(!o.visible)return;const a=hash(i,1)*6.283,r=(.3+1.0*hash(i,2))*eo(u)*g[3];o.position.set(g[1]+Math.cos(a)*r-SP*VEL(t)*u*.5,Math.max(.03,.05+(1.3*u-1.4*u*u)*hash(i,3)),g[2]+Math.sin(a)*r*.5);o.scale.setScalar((.05+.09*hash(i,4))*(1-u)*g[3])});
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,226,.03,1500],[STK-.2,226,.03,1500],[T3-.05,240,-.05,1500],[T3+.12,222,.0,1500],[5.4,226,.03,1500],[6.5,244,.2,1610],[ASK-.25,248,.22,1615],[GRN,222,.0,1500],[GO-.1,222,.0,1500],[GO+.75,182,-.3,1296],[99,182,-.3,1296]];
function camSet(t){const yw=-.05+.02*Math.sin(t*.6);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const sh=[[T2+.36,.03],[T3,.13],[T3+.42,.09],[GRN+.02,.03],[HT,.09]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);const[a,b]=P0(...r,.07,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=BG;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.9,['Was hält dich','noch im Job?'],118],[5.0,8.0,['Nur noch der','Gratiskaffee?'],118],[8.05,11.55,['«Ich möchte wieder','mehr lernen.»'],98],[11.6,99,['Hol heute einen','Grund zurück.'],118]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.14,t):1)*(1-ss(b-.12,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>{x.fillText(s,84,346+j*fs*1.03+(1-k)*30);if(x.measureText(s).width>930)console.error('breit',s)});x.globalAlpha=1});
 const k=t>BTN?back((t-BTN)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,58);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-392,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(320,0);x.lineTo(388,0);x.moveTo(366,-21);x.lineTo(388,0);x.lineTo(366,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
