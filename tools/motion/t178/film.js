import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t178 Sofort Ja: links sagt sie zu jedem Tier sofort Ja und verschwindet unter dem Haufen, die Kamera fährt zur selben Zeit nach rechts, dort sagt sie «Ich sage es dir heute Abend». Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t177, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.8;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1437',WH='#FFFFFF',GR='#35E06A',AP=0xffa566,CM=0xffe3c7,YE=0xffcb3d,BL=0x4f6bff,BD=0x2a4bff,VI=0x7a4bf0,OR=0xff8a4c,PK=0xf25c9e,BG='#D42A7C',S1=0x33205e,S2=0x4d5f78,S3=0xa9bcd0;
const B1=1.05,B2=2.1,B3=3.25,B4=4.15,TJ=5.75,PAN=6.45,ASK=7.0,GRN=8.6,INB=9.35,GO=9.6,END=10.85,FNG=11.35,OFF=11.75,STD=12.5,BTN=12.9,GAG=13.55;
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


const RX=3.6;
// Boden, Becken, Eis
{box(M(BD,{emissive:BD,emissiveIntensity:.15}),scene,40,.06,1.5,0,-.0,-2.3,.02);box(M(WH),scene,40,.14,.12,0,.03,-1.52,.04);[[-3.4,1.5,1.0,0],[-2.3,1.2,1.7,1],[-1.2,1.3,.8,0],[-.1,1.1,1.35,1],[1.0,1.4,.7,0],[2.2,1.3,1.5,0],[3.3,1.2,.9,1],[4.4,1.4,1.75,0],[5.5,1.2,1.1,1],[6.6,1.4,1.5,0],[-4.6,1.4,1.4,1],[7.8,1.4,1.0,1]].forEach(([x,w,h,c],i)=>{const b=box(M(c?0xbcd2ff:0xffffff,{roughness:.5}),scene,w,h,1.0,x,h/2-.05,-3.3,.16);b.rotation.y=.12*Math.sin(i*3)})}
const FLO=[-1.9,.9,2.9,5.2].map((x,i)=>{const o=mesh(new THREE.CylinderGeometry(.42+.1*(i%2),.42+.1*(i%2),.1,26),M(WH));o.scale.z=.55;o.position.set(x,.06,-2.2);return o});
// Pinguin
const PB=M(0x24306b),PW=M(WH),PO=M(OR);
function mkPin(s=1){const g=mkG(),b=mkG(g);sph(PB,b,[.29,.4,.26],[0,.42,0]);sph(PW,b,[.225,.32,.2],[0,.37,.085]);const k=mesh(new THREE.ConeGeometry(.055,.15,14),PO,b);k.rotation.x=Math.PI/2;k.position.set(0,.6,.31);const fg=mkG(b);fg.position.set(0,.665,.0);const f=face(fg,.215,.095,.068,.02);fg.children.slice(-2).forEach(o=>o.scale.multiplyScalar(0));const mm=fg.children.slice(-2);
 const fl=[-1,1].map(q=>{const p=mkG(b);p.position.set(q*.26,.56,0);const w=sph(PB,p,[.05,.2,.1],[q*.03,-.17,0]);return p}),ft=[-1,1].map(q=>sph(PO,g,[.1,.045,.15],[q*.12,.04,.09]));
 return{g,b,set(o){g.position.copy(o.p);g.rotation.set(0,o.ry||0,o.rz||0);g.scale.setScalar(s*(o.s??1));const q=o.sq||0;b.scale.set(1+.4*q,1-q,1+.4*q);b.rotation.z=o.wz||0;fl.forEach((w,i)=>{w.rotation.z=(i?1:-1)*(.2+(o.fl||0))});ft.forEach((w,i)=>{w.position.y=.04+.07*Math.max(0,(i?1:-1)*(o.st||0));w.position.z=.09+.05*(i?1:-1)*(o.st||0)});f(o.f);mm.forEach(q=>q.visible=false)}}}
// Walross
function mkWal(){const g=mkG(),b=mkG(g),m=M(BL),d=M(BD);sph(m,b,[1.0,.52,.6],[0,.5,0]);sph(m,b,[.5,.47,.5],[-.72,.72,.16]);sph(d,b,[.36,.09,.24],[1.02,.32,-.05]).rotation.z=.4;const sn=M(CM);for(const q of[-1,1]){sph(sn,b,[.17,.14,.14],[-.78+q*.13,.62,.6]);const t=mesh(new THREE.ConeGeometry(.055,.34,14),M(WH),b);t.rotation.x=Math.PI;t.position.set(-.78+q*.13,.4,.64);for(const z of[0,1,2])sph(INK,b,[.014,.014,.014],[-.78+q*(.1+.05*z),.63-.03*(z%2),.74])}sph(INK,b,[.075,.055,.05],[-.78,.74,.68]);
 const fg=mkG(b);fg.position.set(-.76,.9,.1);const f=face(fg,.42,.17,.1,.02);const mm=fg.children.slice(-2);const fl=[-1,1].map(q=>{const p=mkG(b);p.position.set(q<0?-.45:.25,.36,.5);sph(d,p,[.13,.3,.08],[0,-.18,.06]);return p});
 return{g,b,set(o){g.position.copy(o.p);g.rotation.set(0,o.ry||0,o.rz||0);const q=o.sq||0;b.scale.set(1+.4*q,1-q,1+.4*q);fl.forEach((w,i)=>{w.rotation.x=-.5-(o.fl||0)*(i?1:.4);w.rotation.z=(i?1:-1)*.4});f(o.f);mm.forEach(q=>q.visible=false)}}}
const PL=[...Array(9)].map((_,i)=>mkPin([1.15,1.1,.95,.9,1,.9,.95,.85,1][i])),W1=mkWal(),PR=[...Array(4)].map((_,i)=>mkPin([1.15,1,.95,1.1][i])),W2=mkWal(),PG=mkPin(1.0);
// Personen (dieselbe Frau, zweimal)
const PS=.72,mm_={shirt:YE,trim:OR,pants:BL,hair:S1,shoe:OR,skin:0xc27d4c,bun:1},A=mkMan(mm_),B=mkMan(mm_);A.g.scale.setScalar(PS);B.g.scale.setScalar(PS);
// Sprechblase «Ja!»
const JA=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle=WH;q.beginPath();q.roundRect(8,20,240,170,60);q.fill();q.beginPath();q.moveTo(60,170);q.lineTo(40,240);q.lineTo(120,180);q.fill();q.fillStyle=NB;q.font='800 116px Inter';q.textAlign='center';q.fillText('Ja!',128,146);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const o=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:t,transparent:true,depthTest:false}));o.renderOrder=9;scene.add(o);return o})();
// Grüner Eimer
const BU=mkG(),GM=M(GR,{emissive:GR,emissiveIntensity:.25,side:THREE.DoubleSide}),HB=mkG(BU);{const c=mesh(new THREE.CylinderGeometry(.4,.31,.5,36,1,true),GM,BU);c.position.y=.25;const d=mesh(new THREE.CylinderGeometry(.31,.31,.03,36),GM,BU);d.position.y=.02;const r=mesh(new THREE.TorusGeometry(.4,.035,10,36),GM,BU);r.rotation.x=Math.PI/2;r.position.y=.5;const h=mesh(new THREE.TorusGeometry(.4,.025,10,36,Math.PI),M(WH),HB);HB.position.y=.5;h.scale.y=1.55}
const SPL=[...Array(44)].map((_,i)=>{const o=mesh(SPH,M(i%3?WH:0xbcd2ff,{emissive:0xffffff,emissiveIntensity:.15}));o.castShadow=false;return o});
const FISH=mkG();{const m=M(OR);sph(m,FISH,[.17,.08,.05],[0,0,0]);const c=mesh(new THREE.ConeGeometry(.09,.13,4),m,FISH);c.rotation.z=-Math.PI/2;c.scale.z=.3;c.position.x=.2;sph(INK,FISH,[.02,.02,.02],[-.1,.02,.045])}

const sit=(P,k)=>{P.hip=mix(P.hip,.42,k);P.FL=to3(P.FL,[-.42,.2,1.35],k);P.FR=to3(P.FR,[.42,.2,1.35],k);P.sit=k};
const PIL=[4.15,4.33,4.5,4.67,4.84,5.0];// Landungen der kleinen Pinguine
const load=t=>ss(B3,B3+.12,t)*.62+PIL.reduce((s,p)=>s+.063*ss(p,p+.08,t),0);
function aP(t){const P=ID(t,.4);const K=t<OFF?load(t):1-eio((t-STD+.35)/.4);
 P.hl=[-.95,1.85,.8];P.hr=[.95,1.85,.8];P.f=F({mouth:.9,lx:-.7,ly:.5,up:.8,blink:bl(t,.3)});
 const h1=ss(B1-.25,B1-.05,t);if(t<B3+20){P.hl=to3(P.hl,[-.42,1.55,1.05],h1);P.hr=to3(P.hr,[.42,1.55,1.05],h1)}
 if(t>B1-.1&&t<B2-.4)P.f=t<B1+.5?F({oh:.7*(Math.sin(t*22)>-.3),mouth:1,lx:-.1,ly:.6,up:.9,blink:1}):F({mouth:.9,lx:.8,ly:.2,up:.8,blink:bl(t,.3)});
 if(t>=B2-.4&&t<B2)P.f=F({mouth:.7,lx:.4,ly:-.7,up:1});P.hit=.45*Math.max(0,bump(t,B1,.3))+.7*Math.max(0,bump(t,B2,.4));
 if(t>=B2&&t<B3-.35)P.f=t<B2+.2?F({blink:.12,mouth:-.2}):F({mouth:t<B2+.65?.5:-.15,oh:t<B2+.65&&Math.sin(t*22)>-.3?.6:0,lx:.1,ly:-.9,up:.7,brow:-.15});
 if(t>=B3-.35&&t<B3)P.f=F({mouth:-.3,ly:-1,up:1.2,big:1.35});
 if(t>B2&&t<B3){P.roll=.07*Math.sin(t*9);P.FL[1]+=0}
 sit(P,cl(K*1.35));P.hit+=.9*Math.max(0,bump(t,B3,.4));PIL.forEach(p=>P.hit+=.3*Math.max(0,bump(t,p,.25)));P.hit=cl(P.hit);
 if(t>=B3)P.f=t<B3+.25?F({blink:.12,mouth:-.4}):t<5.15?F({mouth:-.25,lx:.5*Math.sin(t*7),ly:-.9,up:.6,brow:-.3,big:1.1}):F({mouth:-.12,lx:t<TJ-.2?(t<5.45?-.8:.8):0,ly:.05,up:.2,brow:-.35,blink:t>5.6&&t<5.7?.1:.85});
 if(t>B3+.1&&t<STD)P.roll+=.05*Math.sin(t*(t<5.1?11:4));
 const w=ss(TJ-.15,TJ+.05,t)*(1-ss(TJ+.7,TJ+.9,t));P.hr=to3(P.hr,[1.55,1.35+.06*Math.sin(t*14),.9],w);if(w>.5)P.f=F({mouth:.25,oh:t<TJ+.35?.45:0,lx:0,ly:0,up:.3,brow:-.4,blink:.8});
 if(t>=END-.2){P.f=F({mouth:-.1,lx:.9,ly:0,up:.6,brow:-.2,blink:bl(t,.2)});const k=back((t-FNG)/.25)*(t>FNG?1:0)*(1-ss(STD+.1,STD+.4,t));P.hr=to3(P.hr,[1.35,2.55,.95],cl(k));if(t>FNG)P.f=F({mouth:.5,oh:t<FNG+.45&&Math.sin(t*21)>-.3?.5:0,lx:.1,ly:-.4,up:.9,big:1.1});
  if(t>STD-.2){P.f=F({mouth:1,lx:t>STD+.4&&t<GAG-.1?.85:-.1,ly:.1,up:.7,blink:bl(t,.2)});const g=ss(GAG+.15,GAG+.3,t)*(1-ss(GAG+1.0,GAG+1.2,t));P.hr=to3(P.hr,[1.15,3.2,.7],g);if(t>GAG&&t<GAG+1.1)P.f=F({mouth:.6,lx:.1,ly:-1,up:1})}}
 return{P,pos:[0,0,0],ry:0}}
function bP(t){const P=ID(t,1.7);P.hl=[-.95,1.7,.6];P.f=F({mouth:.8,lx:-.4,ly:.7,up:.5,blink:bl(t,1.2)});const fg=(1-ss(GRN-.45,GRN-.2,t));P.hr=to3([1.0,1.7,.6],[1.1,2.95+.06*Math.sin(t*7),.85],fg);
 if(t>ASK&&t<GRN-.35)P.f=F({oh:t<ASK+1.1&&Math.sin(t*21)>-.35?.55:0,mouth:.7,lx:t<7.8?-.5:.7,ly:.7,up:.8,blink:bl(t,1.2)});P.head=[.08,t<7.8?-.15:.2,0];
 const bk=ss(GRN-.35,GRN-.12,t),dn=ss(GRN-.1,GRN+.12,t);P.hr=to3(P.hr,to3([1.2,1.9,-.6],[1.05,1.55,.95],dn),bk);P.lean=.1*bk*(1-ss(GO,GO+.3,t));
 if(t>GRN-.35)P.f=F({mouth:1,lx:.7,ly:.7,up:.8,blink:bl(t,1.2)});if(t>GO+.15){const w=ss(GO+.2,GO+.4,t)*(1-ss(10.5,10.7,t));P.hl=to3(P.hl,[-1.0,3.2,.5],w);P.hl[0]+=.25*Math.sin(t*13)*w;P.f=F({mouth:1,lx:.9,ly:.1,up:.7,blink:bl(t,1.2)})}
 if(t>END-.1){P.f=F({mouth:1,lx:-.85,ly:t<STD?.2:0,up:.7,blink:bl(t,1.2)});P.head=[0,-.35,0]}
 return{P,pos:[RX,0,0],ry:0}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);return o};
const wad=(t,k=1)=>({st:Math.sin(t*20)*k,wz:.16*Math.sin(t*20)*k});
function pose(t){const a=sm(aP,t),b=sm(bP,t);A.g.position.set(...a.pos);A.set(a.P);B.g.position.set(...b.pos);B.set(b.P);scene.updateMatrixWorld(true);
 FLO.forEach((o,i)=>{o.position.y=.05+.025*Math.sin(t*2+i);o.position.x+=0});
 const hT=A.head.localToWorld(v(0,.72,.0)),ch=A.g.localToWorld(v(0,1.52-.36*(a.P.sit||0)-.2*(a.P.hit||0),1.06)),big=F({mouth:.8,ly:-.4,up:.8,big:1.15});
 const frz=t>FNG?1:0,sway=(t>B3&&t<OFF?1:0)*(.05*Math.sin(t*4))*(1-frz*.8);
 // Walross fällt, liegt auf dem Kopf, rutscht ab
 {const top=hT.clone().add(v(.12,-.1,.02));let p=top,rz=sway,sq=.35*Math.max(0,bump(t,B3,.4)),f=F({ly:.8,lx:0,up:.8,blink:bl(t,2)});W1.g.visible=t>B3-.42&&t<13.2;if(t<B3){const u=(t-B3+.42)/.42;p=top.clone().add(v(0,4.6*(1-u*u),0));rz=.3*(1-u);f=F({ly:.9,up:1.2,big:1.3})}
  if(t>PIL[5]+.2&&t<OFF)f=t<FNG+.05?F({lx:.3,up:.4,blink:.55}):F({ly:.9,lx:.5,up:1.2,big:1.2});let ry=0,st=0;
  if(t>=OFF){const u=cl((t-OFF)/.42),lp=v(-1.25,0,.55);p=arc(v(.12,1.72,.02),lp,u,.5);rz=.0;sq=.3*Math.max(0,bump(t,OFF+.42,.35));if(t>OFF+.55){const w=t-OFF-.55;p=lp.clone().add(v(-3.6*w*w-1.2*w,.16*Math.abs(Math.sin(w*13)),0));f=F({lx:-.7,up:.5})}}
  W1.set({p,rz,sq,fl:.4*Math.sin(t*5),f})}
 W1.g.updateMatrixWorld(true);
 // Pinguin 1: Arme. 2: Kopf, danach auf dem Walross
 {let o={p:v(0,0,0),f:big,fl:.6+.5*Math.sin(t*18)},hd=ch.clone().add(v(0,-.28,.1));if(t<B1-.3){const u=cl(t/(B1-.3));o.p=v(mix(-1.55,-1.15,u),.12*Math.abs(Math.sin(t*12)),.5);o.ry=.7;Object.assign(o,wad(t,.6))}else if(t<B1){o.p=arc(v(-1.15,0,.5),hd,(t-B1+.3)/.3,.6);o.ry=.4}else{o.p=hd;o.sq=.3*Math.max(0,bump(t,B1,.3));o.fl=.2+.2*Math.max(0,Math.sin(t*6));o.f=F({lx:t<B3?.3:-.2,ly:-.5,up:.6,blink:t>B3&&t<B3+.3?.12:bl(t,1)})}PL[0].set(o)}
 {let o={f:big,fl:.6+.5*Math.sin(t*17+1)};if(t<B2-.32){o.p=v(1.35,.14*Math.abs(Math.sin(t*11+1)),.45);o.ry=-.7;Object.assign(o,wad(t,.5))}else if(t<B2){o.p=arc(v(1.35,0,.45),hT.clone().add(v(0,-.05,0)),(t-B2+.32)/.32,.7)}else if(t<B3){o.p=hT.clone().add(v(0,-.05,0));o.rz=.1*Math.sin(t*9);o.sq=.3*Math.max(0,bump(t,B2,.35));if(t>B3-.4)o.f=F({ly:-1,up:1.2,big:1.4})}else o=null;if(o)PL[1].set(o)}
 // Haufen
 const on=[[.62,.98,.05],[-.2,.98,-.05],[.22,.99,.18],[.95,.62,.2],[-.02,1.68,.0],[.45,1.66,.05]];
 const all=(i,l,q)=>{const T0=i==1?B3:PIL[l];let o={f:F({ly:.2,lx:.4*Math.sin(t+i),up:.5,blink:bl(t,i*.4)}),fl:.15};const w=i==1?W1.g.localToWorld(v(-.25+.0,1.0,-.1)):W1.g.localToWorld(v(...q));const vis=t>T0-.32;PL[i].g.visible=vis||i<2;
  if(i==1&&t<B3)return;if(!vis)return;if(t<T0){const u=(t-T0+.32)/.32;o.p=w.clone().add(v((i%2?-1:1)*3.6*(1-u),-.9*(1-u)+hopv(u,.45),0));o.fl=1.4+.5*Math.sin(t*30+i);o.rz=(i%2?1:-1)*.5*(1-u);o.f=F({up:1.1,big:1.3,ly:.8})}else if(t<OFF){o.p=i==1&&t<B3+.35?w.clone().add(v(0,hopv((t-B3)/.35,.7),0)):w;o.rz=sway*1.5;o.sq=.35*Math.max(0,bump(t,T0,.3));if(t>FNG+.05)o.f=F({ly:.9,lx:0,up:1.2,big:1.3});else if(t>5.2)o.f=F({ly:.3,blink:i%2?.5:bl(t,i*.4),up:.4})}
  else{const n=[1,2,3,4,5,6,7].indexOf(i),d=OFF+.05+.045*n,s0=[1.62+q[1],q[0]+.12],st=v(s0[1],s0[0],q[2]),sd=n%3==0?1:-1,lp=v(sd>0?-.95-.0*n:-1.0-.16*n,0,.75+.12*(n%3));const u=cl((t-d)/.42);o.p=arc(st,lp,u,.6);o.fl=u<1?1.3:.3;o.sq=.3*Math.max(0,bump(t,d+.42,.3));if(t>d+.55){const k=t-d-.55;o.p=lp.clone().add(v(-2.6*k-1.2*k*k,0,0));o.ry=-1.0;Object.assign(o,wad(t+i,1))}PL[i].g.visible=o.p.x>-4;}
  PL[i].set(o)};
 all(1,0,[-.25,1.0,-.1]);[2,3,4,5,6,7].forEach((i,k)=>all(i,k,on[k]));PL[8].g.visible=false;
 // rechts: die Tiere warten
 const Rp=[[-1.05,0,.75],[.98,0,.95],[-.45,0,1.25],[1.5,0,.35]];PR.forEach((p,i)=>{let o={p:v(RX+Rp[i][0],0,Rp[i][2]),ry:Rp[i][0]<0?.6:-.5};const ex=t<ASK+.9?1:0;o.p.y=.1*Math.abs(Math.sin(t*10+i*1.3))*ex;o.fl=ex*(.7+.5*Math.sin(t*16+i));o.f=F({ly:-.8,lx:-Math.sign(Rp[i][0])*.6,up:.9,big:1.1,blink:bl(t,i*.5)});if(!ex)o.f=F({ly:-.6,lx:t<8.2?(i%2?.8:-.8):-Math.sign(Rp[i][0])*.6,up:.7,blink:bl(t,i*.5)});
  if(i==1){if(t>GRN)o.f=F({ly:.6,lx:0,up:1.1,big:1.2});const bk=BU.position.clone().add(v(0,.06,0));if(t>INB-.35){const u=cl((t-INB+.35)/.35);o.p=arc(v(RX+.98,0,.95),bk,u,.75);o.fl=u<1?1.3:.5+.4*Math.max(0,Math.sin(t*9));o.sq=.3*Math.max(0,bump(t,INB,.3));o.ry=-.2;o.f=F({ly:-.5,lx:-.5,up:.9,big:1.1,blink:bl(t,.7)})}}
  else if(t>GO+.08*i){const k=t-GO-.08*i;o.p.x+=1.1*k+1.9*k*k;o.p.z+=i==3?0:.35*ss(0,.3,k);o.ry=1.2;Object.assign(o,wad(t+i,1));o.f=F({lx:.6,up:.5})}p.g.visible=o.p.x<8.5;p.set(o)});
 {let x=RX+1.35,y=0,f=F({ly:-.5,lx:-.5,up:.6,blink:bl(t,1)}),ry=.0;if(t>8.1&&t<GO)f=F({ly:-.3,lx:-.6,up:1,blink:bl(t,1)});if(t>GO+.1){const k=t-GO-.1;x+=.7*k+1.9*k*k;y=.16*Math.abs(Math.sin(k*12));f=F({lx:.7,up:.6})}W2.g.visible=x<9;W2.set({p:v(x,y,-.95),ry,fl:t<GO?.5*Math.max(0,Math.sin(t*8)):0,f})}
 // Eimer
 {const h=B.HR.getWorldPosition(v(0,0,0)),k=back((t-GRN+.1)/.3)*(t>GRN-.1?1:0);BU.visible=t>GRN-.1;const dn=eio((t-GRN)/.22),up=0;const hang=h.clone().add(v(.12,-1.1,.12)),fl=v(RX+.86,.02,.8);BU.position.copy(hang).lerp(fl,1);BU.position.y=mix(1.3,.02,dn*dn)+.0;BU.scale.set(k*(1+.15*Math.max(0,bump(t,GRN+.22,.3))),k*(1-.25*Math.max(0,bump(t,GRN+.22,.3))-.12*Math.max(0,bump(t,INB,.3))),k)}
 // Sprechblase
 {const E=[[B1+.02,.62,.85],[B2+.05,.6,.9],[B3+.3,.55,.62],[TJ,.5,.34]];JA.visible=false;E.forEach(([s,d,z],i)=>{const u=t-s;if(u<0||u>d+.1)return;const k=back(u/.18)*(1-ss(d,d+.1,u));JA.visible=k>.02;const hd=A.head.getWorldPosition(v(0,0,0));JA.position.set(hd.x+(i<2?1.05:i==2?1.05:1.12),hd.y+(i==3?.1:.28),1.2);JA.scale.setScalar(Math.max(.01,z*k))})}
 // Schnee beim Aufprall
 SPL.forEach((q,i)=>{const T0=i<26?B3:OFF+.42,u=(t-T0)/.7;q.visible=u>0&&u<1;if(!q.visible)return;const a2=hash(i,1)*6.283,r=.8+1.5*hash(i,2)*eo(u);q.position.set((i<26?0:-1.2)+Math.cos(a2)*r,.05+(1.6*u-1.9*u*u)*hash(i,3),.3+Math.sin(a2)*r*.55);if(q.position.y<.03)q.position.y=.03;q.scale.setScalar((.06+.09*hash(i,4))*(1-u))});
 // kleiner Fisch fällt im stillen Moment
 {const u=t-5.2;FISH.visible=u>0&&t<6.9;const y=u<.45?mix(4.2,1.0,u*u/.2):0;FISH.position.set(-.05,Math.max(.09,u<.42?4.3-11.5*u*u*2.1:.09)+(u>.42?hopv((u-.42)/.25,.25):0),1.25);FISH.rotation.set(0,0,u<.42?u*7:.1)}
 // zu spät: Pinguin von oben bleibt in der Luft stehen
 {const u=t-GAG;PG.g.visible=u>0&&u<1.55;if(PG.g.visible){const x1=u<.4?mix(-2.0,.05,eo(u/.4)):u<1.0?.05:.05-7.5*Math.pow(u-1.0,2)-.4*(u-1.0),y=3.68+.05*Math.sin(t*20);PG.set({p:v(x1,y,.1),ry:u<1?.35:-.6,rz:u<.35?-.35*(1-u/.35):0,fl:1.0+.6*Math.sin(t*42),f:u<.35?F({ly:.8,up:1.2,big:1.3}):F({ly:.9,lx:.2,up:u<1?.6:1,big:1.1,blink:u>.7&&u<.78?.1:1})})}}
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,232,0,1575],[B2-.3,232,0,1575],[B2,222,0,1575],[B3-.2,222,0,1575],[B3+.1,236,.1,1575],[4.1,236,.1,1575],[4.6,222,.08,1575],[5.1,226,.08,1575],[PAN,236,.08,1575],[ASK+.05,230,RX+.12,1575],[GO+.2,230,RX+.12,1575],[END-.35,228,RX+.12,1560],[END+.4,178,2.08,1290],[99,178,2.08,1290]];
let PP=200;function camSet(t){const yw=.03*Math.sin(t*.6);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));PP=r[0];const sh=[[B1,.02],[B2,.04],[B3,.18],[4.5,.04],[5.0,.05],[OFF+.42,.06]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);const[a,b]=P0(...r,.07,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=BG;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.6,['Sagst du immer','sofort Ja?'],118],[3.7,6.5,['Dann gehört','alles dir.'],118],[ASK-.05,END-.1,['«Ich sage es dir','heute Abend.»'],112],[END,99,['Sag heute einmal:','«Moment.»'],108]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,84,336+j*fs*1.03+(1-k)*30));x.globalAlpha=1});
 const k=t>BTN?back((t-BTN)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,58);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-392,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(320,0);x.lineTo(388,0);x.moveTo(366,-21);x.lineTo(388,0);x.lineTo(366,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
