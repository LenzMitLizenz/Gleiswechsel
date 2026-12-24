import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t162 Feierabend läuft davon: zwei gleiche Gleise übereinander, zwei Leute beim Zügeln, zwei Häuser auf Beinen. Oben landet Stück um Stück auf den Armen, das Haus rennt weg. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t159, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const P1=.72,L1=1.1,BT=2.35,BL1=2.7,P2=3.45,L2=3.85,P3=5.35,L3=5.8,RUN=6.05,PLK=6.95,ASK=7.65,THR=8.4,GRN=8.45,SHUT=9.2,PEEK=9.0,BACK=9.6,HUG=10.15,ROOF=10.7,END=11.15;
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.localClippingEnabled=true;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-7,near:1,far:60});key.position.set(-4,6.5,19);key.target.position.set(0,0,0);scene.add(key,key.target);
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

const LY=-3.2,AX=-1.22,TX0=-2.68;
// Zwei Gleise: Rückwand, Boden, Schienen, Häuserzeile, Uhr
const mkG=(p=scene)=>{const g=new THREE.Group();p.add(g);return g};
const CK=[];let GB;
function lane(y){const L=mkG();L.position.y=y;const wm=M(CM,{roughness:.95});wm.color.multiplyScalar(.86);box(wm,L,18,3.0,.2,0,1.5,-1.35,.005);box(M(WH),L,18,.2,2.75,0,-.1,.1,.02);
 for(const[x,w,h,r]of[[-3.0,1.1,1.5,1],[-1.75,1.0,1.95,0],[.95,1.05,1.65,1],[2.2,1.15,2.0,0],[3.5,1.1,1.5,1]]){box(M(0xffd0a3),L,w,h,.06,x,h/2,-1.24,.02);if(r){const c=mesh(new THREE.ConeGeometry(w*.72,.42,4),M(0xffd0a3),L);c.scale.z=.08;c.position.set(x,h+.2,-1.24);c.rotation.y=0}for(let i=0;i<2;i++)for(let k=0;k<Math.floor(h/.55);k++)box(M(WH),L,.22,.28,.03,x+(i-.5)*.46,.42+k*.52,-1.2,.02)}
 box(M(S3),L,16,.03,1.0,0,.015,.35,.01);for(let i=0;i<34;i++)box(M(WH),L,.13,.03,1.12,-6+i*.4,.035,.35,.01);for(const z of[-.02,.72])box(M(BD),L,16,.07,.07,0,.08,z,.02);
 const c=mkG(L);c.position.set(-.12,2.42,-1.1);const d=mesh(new THREE.CylinderGeometry(.4,.4,.1,48),M(BD),c);d.rotation.x=Math.PI/2;const w=mesh(new THREE.CylinderGeometry(.33,.33,.12,48),M(WH),c);w.rotation.x=Math.PI/2;for(let i=0;i<12;i++){const q=box(INK,c,.02,.05,.02,Math.sin(i*Math.PI/6)*.28,Math.cos(i*Math.PI/6)*.28,.07,.005);q.rotation.z=-i*Math.PI/6}
 const h=mkG(c),m=mkG(c);box(INK,h,.045,.19,.02,0,.075,.08,.01);box(INK,m,.03,.27,.02,0,.115,.095,.01);CK.push([h,m]);return L}
const LU=lane(0),LD=lane(LY);
GB=mkG(LU);box(M(0x2fd05c),GB,1,.05,1.0,.5,.05,.35,.001);box(new THREE.MeshBasicMaterial({color:GR}),GB,1,.215,2.8,.5,-.1,.1,.001);
// Lieferwagen mit Deckel: spuckt Arbeit aus wie ein Toaster
const lbl=(s,w,h,fs,col)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.fillStyle=col;q.font=`800 ${fs}px Inter`;q.letterSpacing=-fs*.03+'px';q.textAlign='center';q.fillText(s,w/2,h*.72);const T=new THREE.CanvasTexture(c);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return new THREE.MeshBasicMaterial({map:T,transparent:true})};
function truck(par){const g=mkG(par),b=mkG(g);g.position.set(TX0,0,.3);box(M(BL),b,1.24,1.25,1.15,0,.95,0,.1);box(M(WH),b,1.26,.5,1.17,0,.98,0,.03);const l=mesh(new THREE.PlaneGeometry(1.16,.44),lbl('Arbeit',512,194,150,NB),b);l.position.set(0,.98,.6);l.castShadow=false;box(M(BD),b,1.3,.14,1.2,0,.38,0,.04);
 for(const x of[-.36,.36]){const w=mesh(new THREE.CylinderGeometry(.25,.25,.2,32),M(NB),g);w.rotation.x=Math.PI/2;w.position.set(x,.32,.56);const k=mesh(new THREE.CylinderGeometry(.11,.11,.22,24),M(WH),g);k.rotation.x=Math.PI/2;k.position.set(x,.32,.57)}
 const lid=mkG(b);lid.position.set(-.62,1.58,0);box(M(YE),lid,1.28,.1,1.2,.63,.05,0,.04);return{g,b,lid}}
const TU=truck(LU),TD=truck(LD);
// Haus auf Beinen: der Feierabend
function mkHouse(){const g=mkG(),SK=M(YE),LG=M(BD),SO=M(0xffffff),GL=M(0xffffff);const bd=mkG(g);box(SK,bd,1.62,1.32,1.05,0,.66,0,.1);
 const sh=new THREE.Shape();sh.moveTo(-.72,0);sh.lineTo(.72,0);sh.lineTo(0,.62);sh.closePath();const rg=new THREE.ExtrudeGeometry(sh,{depth:1.86,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3});rg.translate(0,0,-.93);const rf=mesh(rg,M(BL),bd);rf.rotation.y=Math.PI/2;rf.position.y=1.32;box(M(WH),bd,.24,.5,.24,.58,1.78,-.3,.03);box(M(BL),bd,.3,.08,.3,.58,2.04,-.3,.03);
 const dr=mkG(bd);box(M(BD),dr,.36,.4,.05,0,.2,.53,.03);sph(M(WH),dr,[.03,.03,.03],[.11,.2,.57]);
 const fc=mkG(bd);fc.position.set(0,.79,0);const f=face(fc,.54,.33,.175,.05);
 const ll=limb(.1,LG,.1,g),lr=limb(.1,LG,.1,g),al=limb(.085,SK,.085,g),ar=limb(.085,SK,.085,g),sl=sph(SO,g,[.17,.11,.25],[0,0,0]),sr=sph(SO,g,[.17,.11,.25],[0,0,0]),HL=sph(GL,g,[.15,.15,.15],[0,0,0]),HR=sph(GL,g,[.15,.15,.15],[0,0,0]);
 return{g,HL,HR,bd,set(p){bd.position.set(0,p.hip,0);bd.scale.set(1+.12*(p.sq||0),1-.16*(p.sq||0),1);bd.rotation.set(p.lean||0,0,p.roll||0);const FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);ll.set(v(-.4,p.hip+.02,0),FL.clone().add(v(0,.1,-.05)),.34,.34,v(-.4,0,1));lr.set(v(.4,p.hip+.02,0),FR.clone().add(v(0,.1,-.05)),.34,.34,v(.4,0,1));
  const s=q=>v(...q).applyEuler(bd.rotation).add(bd.position);HL.position.copy(al.set(s([-.8,.72,.1]),v(...p.hl),.48,.48,v(-1,-.6,.1)));HR.position.copy(ar.set(s([.8,.72,.1]),v(...p.hr),.48,.48,v(1,-.6,.1)));f(p.f)}}}
const HU=mkHouse(),HD=mkHouse();
// Zwei Leute beim Zügeln, gleiche Kleidung, andere Haare
const ms=.6,A=mkMan({shirt:0xffffff,trim:BL,pants:BD,hair:S1,shoe:YE,cap:1,bun:1}),B=mkMan({shirt:0xffffff,trim:BL,pants:BD,hair:S2,shoe:YE,cap:1});for(const p of[A,B])p.g.scale.setScalar(ms);
// Stücke
function lamp(){const g=mkG();const b=mesh(new THREE.CylinderGeometry(.2,.23,.06,32),M(BD),g);b.position.y=.03;const p=mesh(new THREE.CylinderGeometry(.03,.03,1.2,16),M(BD),g);p.position.y=.62;const s=mesh(new THREE.CylinderGeometry(.17,.34,.4,36),M(YE,{emissive:YE,emissiveIntensity:.2}),g);s.position.y=1.32;return g}
const I1=lamp(),I1b=lamp(),I2=mkG(),I3=mkG();
{const m=M(BL);box(m,I2,1.0,.28,.74,0,.24,0,.08);box(m,I2,1.0,.74,.24,0,.44,-.28,.1);for(const s of[-1,1])box(m,I2,.22,.46,.76,s*.45,.33,0,.09);box(M(WH),I2,.64,.14,.5,0,.42,.08,.06);for(const x of[-.38,.38])for(const z of[-.28,.28])box(M(BD),I2,.07,.12,.07,x,.05,z,.02)}
const KEYS=[];{const m=M(AP);box(m,I3,1.5,.98,.42,0,.52,-.12,.05);box(m,I3,1.58,.08,.5,0,1.02,-.12,.03);box(m,I3,1.5,.1,.36,0,.46,.24,.03);for(const s of[-1,1]){box(m,I3,.1,.46,.1,s*.68,.23,.34,.02);box(m,I3,.09,.2,.36,s*.71,.56,.24,.03)}for(let i=0;i<14;i++){const k=box(M(WH),I3,.088,.05,.27,-.605+i*.093,.535,.25,.008);KEYS.push(k);if([0,1,3,4,5,7,8,10,11,12].includes(i))box(M(NB),I3,.05,.05,.15,-.56+i*.093,.565,.2,.008)}box(M(WH),I3,.6,.26,.03,0,.82,.12,.01)}
// Bank und Tasse unten
box(M(BL),LD,.95,.1,.55,-.46,.5,.35,.03);for(const x of[-.8,-.12])box(M(WH),LD,.08,.48,.45,x,.24,.35,.02);
const MUG=mkG();{const m=mesh(new THREE.CylinderGeometry(.12,.1,.2,28),M(BL),MUG);m.position.y=.1;const h=mesh(new THREE.TorusGeometry(.065,.02,8,20),M(BL),MUG);h.position.set(.13,.1,0);const c=mesh(new THREE.CylinderGeometry(.1,.1,.02,24),M(WH),MUG);c.position.y=.2}
const DR=[...Array(90)].map(()=>{const o=mesh(SPH,M(WH));o.castShadow=false;o.visible=false;return o}),SM=[...Array(12)].map(()=>{const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=false;return o});
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1,to3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k)),W2=(m,x,y,z)=>m.g.localToWorld(v(x,y,z)),arc=(a,b,u,h)=>{const p=a.clone().lerp(b,u);p.y+=hopv(u,h);return p};
const step=(P,t,k,w=22,l=.45,h=.3)=>{const r=Math.sin(t*w),c=Math.cos(t*w);P.FL=[P.FL[0]+0,P.FL[1]+h*Math.max(0,c)*k,P.FL[2]+l*r*k];P.FR=[P.FR[0],P.FR[1]+h*Math.max(0,-c)*k,P.FR[2]-l*r*k]};
const base=(t,o)=>({sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[-.02,0,0],lean:0,roll:0,hit:0,f:F({mouth:1,up:.45,lx:.5,blink:bl(t,o)})});
function both(t,o){const P=base(t,o);let x=mix(-1.7,AX,ss(0,.6,t)),yaw=.55;step(P,t,1-ss(.5,.65,t),17,.4,.25);const w=1-ss(.8,.95,t);P.hr=to3(P.hr,[1.15,3.35+.22*Math.sin(t*15),.6],w);
 if(t>P1){yaw=mix(.55,-.1,ss(P1,P1+.2,t));P.f=F({oh:.7,up:1,big:1.2,lx:-.5,ly:.6});const c=ss(P1+.1,L1,t);P.hr=to3(P.hr,[1.1,2.3,.8],c);P.hl=to3(P.hl,[-.3,2.3,1.15],c*(1-ss(L1+.4,L1+.7,t)));P.hit=.45*Math.max(0,bump(t,L1,.4))}
 if(t>L1+.25){P.f=F({mouth:.25,lx:t<1.75?.8:-.7,ly:t<1.75?0:.1,up:.6,blink:bl(t,o)});yaw=.1}return{P,x,yaw}}
function aP(t){let{P,x,yaw}=both(t,0),y=0,rot=0;
 if(t>2.2&&t<P2)P.f=F({mouth:.7,lx:-.6,ly:.1,up:.4,blink:bl(t)});
 if(t>=P2-.1){P.f=F({oh:.8,up:1,big:1.25,lx:-.5,ly:.8});const c=ss(P2,L2-.05,t);P.hl=to3(P.hl,[-.72,4.55,.35],c);P.head=[-.25*c*(1-ss(L2-.05,L2,t)),0,0]}
 if(t>=L2){const s=1-Math.exp(-(t-L2)*9)*Math.cos((t-L2)*14);P.hip=mix(1.6,1.28,s);P.hl[1]=mix(4.55,4.35,s);P.hit=.5*Math.max(0,bump(t,L2,.4));P.f=t<L2+.35?F({mouth:-.8,up:.1,brow:.35,blink:.15}):F({mouth:-.25,lx:t<4.75?.8:-.6,ly:t<4.75?0:.5,up:.8,brow:-.25,blink:bl(t)});P.roll=.03*Math.sin(t*7);P.FL[0]=-.42;P.FR[0]=.42}
 if(t>=P3-.05){P.f=F({oh:1.2,up:1.15,big:1.4,lx:-.4,ly:.9});P.hr=[1.15,2.3+.1*Math.sin(t*30),.8]}
 if(t>=L3&&t<THR+.4){const u=t-L3,s=1-Math.exp(-u*8)*Math.cos(u*13),q=.03*Math.sin(t*38)*(1-ss(6.4,7,t)*.6);P.hip=mix(1.28,.62,s)+q;P.sit=.3;P.FL=[-.62,.16,.25];P.FR=[.62,.16,.25];P.hl=[-.75,mix(4.35,3.55,s),.35];P.hr=[1.2,1.55+q*2,.8];P.hit=.8*Math.max(0,bump(t,L3,.4));P.roll=.035*Math.sin(t*5);
  P.f=u<.45?F({mouth:-.9,up:0,brow:.4,blink:.12}):t<6.85?F({mouth:-.5,lx:.95,ly:.05,up:.95,brow:-.4,big:1.2}):t<7.15?F({mouth:-.1,lx:0,ly:.9,up:.9,big:1.1}):F({mouth:-.35,lx:.5,ly:-.95,up:.8,brow:-.35,big:1.15,blink:bl(t,.5)});P.head=[t>7.15?.12:0,t>6.2&&t<6.85?.45:0,0];
  if(t>ASK-.05){P.f=F({mouth:.3,oh:Math.sin((t-ASK)*17)>-.2&&t<8.15?.6:0,lx:-.75,ly:.2,up:.6,big:1.1,brow:.12});P.head=[0,-.4,0];yaw=-.15;const c=ss(8.12,THR-.08,t);P.hip-=.16*c;}
  if(t>THR-.08){const c=ss(THR-.08,THR+.1,t);P.hip=mix(P.hip,1.72,c);P.FL=to3(P.FL,[-.4,.16,.2],c);P.FR=to3(P.FR,[.4,.16,.2],c);P.hl=to3(P.hl,[-1.1,4.0,.9],c);P.hr=to3(P.hr,[.2,3.9,1.0],c);P.f=F({mouth:.9,lx:-.7,ly:.4,up:.2,brow:.25});yaw=mix(-.15,-.6,c);P.sit=.3*(1-c)}}
 if(t>=THR+.4){const c=ss(THR+.4,THR+.75,t),w=Math.sin(t*22);P.hip=1.6;P.hl=to3([-1.1,4.0,.9],[-.3,2.15,1.1],c);P.hr=to3([.2,3.9,1.0],[.3,2.15,1.1],c);if(c>=1&&t<9.15){P.hl[1]+=.18*w;P.hr[1]-=.18*w}yaw=mix(-.6,.6,ss(9.0,9.25,t));P.f=t<9.05?F({mouth:.9,lx:-.5,up:.4}):F({oh:t<9.4?.7:0,mouth:1,lx:.9,up:.9,big:1.2});const h=ss(9.35,9.65,t);P.hl=to3(P.hl,[-1.2,3.1,.9],h);P.hr=to3(P.hr,[1.3,3.1,.9],h);if(t>9.55)y=Math.max(0,.16*Math.abs(Math.sin((t-9.55)*11)))*(1-ss(10.0,10.1,t))}
 const H=hsU(t),rid=H.y+H.P.hip+1.32+.62-.16*(H.P.sq||0)*1.3;
 if(t>=HUG){const u=cl((t-HUG)/(ROOF-HUG)),sy=rid+.07-.6*ms*1.0;x=mix(AX,H.x,eio(u));y=u<1?mix(0,sy,u)+hopv(u,.3):sy;yaw=mix(.6,.05,u)+(u<1?6.283*eio(u):0);const c=ss(.45,1,u),sw=Math.sin(t*7.5);P.hip=mix(1.6,1.0,c);P.sit=0;P.FL=to3([-.4,.5,.3],[-.36,.02+.12*sw,1.15+.16*sw],c);P.FR=to3([.4,.5,.3],[.36,.02-.12*sw,1.15-.16*sw],c);const a=t>END+.4?1:0,k=ss(END+.3,END+.9,t);
  P.hl=to3([-1.25,3.3+.25*Math.sin(t*12),.5],[-.8,1.25,.5],k);P.hr=to3([1.25,3.3-.25*Math.sin(t*12),.5],[1.15,3.05+.2*Math.sin(t*9),.6],k*(1-ss(13.4,13.8,t)));if(t>13.4)P.hr=to3(P.hr,[.85,1.25,.5],ss(13.4,13.8,t));P.hit=.6*Math.max(0,bump(t,ROOF,.4));P.f=u<1?F({oh:1,up:1,big:1.2}):F({mouth:1,lx:t>12.9&&t<13.9?-.8:.1,ly:t>12.9&&t<13.9?-.3:0,up:.5,blink:bl(t)});P.head=[-.04,t>12.9&&t<13.9?-.35:0,.07*Math.sin(t*3.75)];P.roll=.05*Math.sin(t*3.75);rot=H.rot}
 return{P,pos:[x,y,t>=HUG?mix(.35,.12,cl((t-HUG)/(ROOF-HUG))):.35],rot,yaw}}
function bP(t){let{P,x,yaw}=both(t,1),y=0;
 if(t>1.95){const c=ss(1.95,2.2,t),r=ss(BT-.1,BT+.08,t),d=ss(2.75,3.0,t);yaw=mix(.1,-.6,c);P.f=F({mouth:.6,oh:Math.sin(t*17)>-.1&&t<2.3?.5:0,lx:-.6,ly:.2,up:.5});P.hr=to3([1.1,2.3,.8],[.35,2.0,1.2],c);P.hl=to3(P.hl,[-.35,2.0,1.2],c);P.hr=to3(P.hr,[.2,3.2,1.2],r);P.hl=to3(P.hl,[-.5,3.2,1.2],r);if(t>2.75){yaw=mix(-.6,.8,d);P.hl=to3(P.hl,[-.85,1.8,.6],d);P.hr=to3(P.hr,[1.1,3.2+.2*Math.sin(t*15),.6],d);P.f=F({mouth:1,lx:.6,up:.5,blink:bl(t,1)})}}
 if(t>3.0){const w=ss(3.0,3.1,t)*(1-ss(3.75,3.9,t));x=mix(AX,-.46,eio((t-3.0)/.9));step(P,t,w,17,.45,.28);const s=ss(3.9,4.25,t);yaw=mix(.8,.12,s);P.hr=to3(P.hr,[.35,2.0,1.1],s);P.hl=to3(P.hl,[-.7,1.5,.7],s);
  if(s>0){const q=Math.sin(t*4);P.hip=mix(1.6,1.18,s);P.hz=-.1*s;P.FL=to3(P.FL,[-.34,.2,.95+.08*q],s);P.FR=to3(P.FR,[.34,.2,.95-.08*q],s);const sip=ss(4.8,5.1,t)*(1-ss(5.55,5.75,t));P.hr=to3(P.hr,[.12,2.95,1.1],sip);P.f=F({mouth:sip>.4?.2:.9,lx:.3,up:.35,blink:sip>.4?.12:bl(t,1)});
   if(t>L3)P.f=t<6.4?F({oh:.6,lx:-.3,ly:.95,up:1,big:1.2}):F({mouth:t>ASK?1:.35,lx:-.3,ly:.9,up:.7,blink:bl(t,1)});if(t>L3)P.head=[-.3,-.1,0];y=0;if(t>6.95){const k=ss(6.95,7.2,t)*(1-ss(7.5,7.7,t))+ss(8.5,8.7,t);P.hr=to3(P.hr,[.95,3.5+.1*Math.sin(t*12),.8],cl(k))}}}
 return{P,pos:[x,LY+y,.35],rot:0,yaw}}
const hb=(t,o)=>({hip:.52,sq:0,lean:0,roll:0,FL:[-.42,.11,.08],FR:[.42,.11,.08],hl:[-1.05,.75,.35],hr:[1.05,.75,.35],f:F({mouth:1,lx:-.4,up:.5,blink:bl(t,o+.6)})});
const hstep=(P,t,k,w=26)=>{const r=Math.sin(t*w),c=Math.cos(t*w);P.FL[1]+=.2*Math.max(0,c)*k;P.FL[0]+=.22*r*k;P.FR[1]+=.2*Math.max(0,-c)*k;P.FR[0]-=.22*r*k;P.roll+=.07*r*k;P.hip+=.05*Math.abs(c)*k};
function h0(t,o){const P=hb(t,o);let x=.95,y=0;const w=1-ss(.95,1.1,t);P.hl=to3(P.hl,[-1.25,1.75+.16*Math.sin(t*15),.4],w);P.hip+=.03*Math.sin(t*10)*w;
 if(t>P1+.15)P.f=F({oh:.7,up:1,big:1.2,lx:-.5});if(t>L1+.05){x=mix(.95,1.5,eio((t-L1-.1)/.45));hstep(P,t,ss(L1+.05,L1+.12,t)*(1-ss(L1+.5,L1+.6,t)));y=hopv(cl((t-L1)/.16),.16)}
 if(t>L1+.6)P.f=F({mouth:-.3,lx:-.6,up:.7,brow:-.25,blink:bl(t,o)});return{P,x,y,yaw:-.18,rot:0}}
function hsU(t){let{P,x,y,yaw,rot}=h0(t,0);const tap=(a,b)=>ss(a,a+.15,t)*(1-ss(b-.15,b,t));
 {const k=tap(2.0,3.5);P.hl=to3(P.hl,[-1.3+.16*Math.sin(t*11),1.35,.6],k);if(k>.3)P.f=F({mouth:.4,lx:-.7,up:.6,blink:bl(t)});P.FR[1]+=.07*Math.max(0,Math.sin(t*18))*k}
 if(t>P2+.1)P.f=F({oh:.8,up:1,big:1.25,lx:-.6,ly:.4});
 if(t>L2){x=mix(1.5,2.12,eio((t-L2-.08)/.45));hstep(P,t,ss(L2+.04,L2+.1,t)*(1-ss(L2+.5,L2+.6,t)));y=hopv(cl((t-L2)/.16),.2);if(t>L2+.55){P.f=F({mouth:-.55,lx:-.7,up:.55,brow:-.35,blink:bl(t)});const k=tap(4.5,5.4);P.hl=to3(P.hl,[-.5,1.0,.75],k);P.hr=to3(P.hr,[.5,1.0,.75],k);P.FL[1]+=.08*Math.max(0,Math.sin(t*18))*k}}
 if(t>P3)P.f=F({oh:1.2,up:1.2,big:1.4,lx:-.5,ly:.5});
 if(t>L3){y=hopv(cl((t-L3)/.24),.45);P.hl=[-1.25,1.9,.3];P.hr=[1.25,1.9,.3];const u=cl((t-RUN)/.75);x=mix(2.12,5.8,u*u*(1.6-.6*u));hstep(P,t,ss(RUN,RUN+.08,t),34);P.roll-=.14*ss(RUN,RUN+.15,t);yaw=mix(-.18,.5,ss(RUN,RUN+.15,t))}
 if(t>7.5){x=mix(5.8,3.32,eo((t-PEEK)/.3));yaw=-.35;P.roll=.13;y=0;P.hl=[-.98,.95,.6];P.hr=[1.05,.75,.35];P.FL=[-.42,.11,.08];P.FR=[.42,.11,.08];P.hip=.52;P.f=F({mouth:t>9.35?1:.05,lx:-.9,up:.8,big:1.15,blink:t>9.3&&t<9.38?.1:1})}
 if(t>BACK){const u=cl((t-BACK)/(HUG-BACK));x=mix(3.32,.1,eio(u));const k=1-ss(HUG-.08,HUG,t);hstep(P,t,k,34);P.roll=.13*(1-ss(BACK,BACK+.1,t))+.16*k*ss(BACK,BACK+.1,t);P.hl=[-1.35,1.45,.5];P.hr=[1.2,1.6,.4];P.f=F({mouth:1,oh:0,lx:-.5,up:.8,big:1.1});yaw=-.3}
 if(t>HUG){const c=ss(HUG,HUG+.15,t)*(1-ss(ROOF-.12,ROOF-.02,t));P.hip=.52-.12*c;P.sq=.3*c+1.0*Math.max(0,bump(t,ROOF,.4));P.f=F({mouth:1,lx:0,ly:.8,up:.7});yaw=mix(-.3,0,ss(HUG,ROOF,t));P.hl=to3([-1.35,1.45,.5],[-1.3,1.5,.4],1);P.hr=[1.3,1.5,.4]}
 if(t>ROOF+.15){const k=ss(ROOF+.15,ROOF+.5,t),q=Math.sin(t*7.5),lk=t>12.9&&t<13.9;P.FL[1]+=.13*Math.max(0,q)*k;P.FR[1]+=.13*Math.max(0,-q)*k;rot=.045*q*k;P.hip+=.03*Math.abs(q)*k;P.hl=[-1.28,1.25+.28*q*k,.45];P.hr=[1.28,1.25-.28*q*k,.45];P.f=F({mouth:1,lx:lk?-.9:0,ly:0,up:lk?.8:.45,blink:t>11.9&&t<12.02?.1:1})}
 return{P,x,y,yaw,rot}}
function hsD(t){let{P,x,y,yaw,rot}=h0(t,1);if(t>2.4){P.f=F({mouth:1,lx:-.6,up:.6,blink:bl(t,1)});P.hl=to3(P.hl,[-1.3,1.5+.12*Math.sin(t*15),.4],ss(2.4,2.6,t)*(1-ss(3.8,4,t)));x=mix(1.5,1.2,eio((t-3.0)/.6));hstep(P,t,ss(3.0,3.08,t)*(1-ss(3.5,3.6,t)))}
 const s=ss(3.95,4.25,t);if(s>0){P.hip=mix(.52,.2,s);P.FL=to3(P.FL,[-.42,.11,.62],s);P.FR=to3(P.FR,[.42,.11,.62],s);P.hl=to3(P.hl,[-1.25,1.15+.05*Math.sin(t*6),.1],s);P.sq=.4*Math.max(0,bump(t,4.25,.4));P.f=t>L3?F({mouth:t<6.4?.2:.7,lx:-.4,ly:.9,up:.8,big:1.1,blink:bl(t,1)}):F({mouth:.9,lx:-.6,ly:.1,up:.35,blink:bl(t,1)});P.roll=.025*Math.sin(t*3)}
 return{P,x,y,yaw,rot}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.rot=R.reduce((s,r)=>s+r.rot,0)/5;o.yaw=R.reduce((s,r)=>s+r.yaw,0)/5;return o};
const wrap=(fn,y0)=>t=>{const h=fn(t);return{...h,pos:[h.x,h.y+y0,.35]}};
const lidK=(t,L)=>Math.max(...L.map(([a,b])=>ss(a-.08,a+.04,t)*(1-ss(b,b+.14,t))));
const HD0=[[0,17],[L1+.3,18],[L2+.3,19],[L3+.3,20]];
function pose(t){const drop=-6*eio((t-10.95)/.5);LD.position.y=LY+drop;LD.visible=t<11.5;
 for(const[m,fn]of[[A,aP],[B,bP],[HU,wrap(hsU,0)],[HD,wrap(hsD,LY)]]){const o=sm(fn,t),lo=m==B||m==HD;m.g.visible=!lo||t<11.5;m.g.position.set(o.pos[0],o.pos[1]+(lo?drop:0),o.pos[2]);m.g.rotation.set(0,o.yaw,o.rot);m.set(o.P);m.g.updateWorldMatrix(true,true)}
 // Uhr
 let h=17;for(let i=1;i<HD0.length;i++)h+=(HD0[i][1]-HD0[i-1][1])*eio((t-HD0[i][0])/.5);for(const[a,b]of CK){a.rotation.z=-(h%12)*Math.PI/6;b.rotation.z=-h*Math.PI*2}
 // Wagen
 const pu=(T,L)=>{const k=L.reduce((s,[a,g])=>s+g*bump(t,a,.4),0),sh=t>4.95&&t<P3&&T==TU?.025*Math.sin(t*60)*ss(4.95,5.3,t):0,sw=T==TU?.16*ss(4.95,P3-.03,t)*(1-ss(P3,P3+.08,t)):0;T.b.scale.set(1-k*.6+sw,1+k,1+sw);T.b.position.x=sh};
 pu(TU,[[P1,.14],[P2,.18],[P3,.26],[8.85,-.18],[8.98,-.12],[9.08,-.08],[SHUT,-.08],[13.55,-.06]]);pu(TD,[[P1,.14],[BL1,-.12],[2.85,-.05]]);
 TU.lid.rotation.z=1.9*lidK(t,[[P1,1.5],[P2,4.2],[P3,6.1],[THR,SHUT-.12]])+.42*ss(12.7,12.9,t)*(1-ss(13.42,13.55,t))+(t>4.95&&t<P3?.12*Math.abs(Math.sin(t*28)):0);TD.lid.rotation.z=1.9*lidK(t,[[P1,1.5],[2.2,2.72]]);
 const tp=y=>v(TX0,1.0+y,.3);
 // Lampe oben und unten
 {const hd=m=>m.HR.getWorldPosition(v()).add(v(.0,-.62,.06));for(const[g,m,y,T]of[[I1,A,0,TU],[I1b,B,LY,TD]]){const dy=m==B?drop:0;let p,rz=0,s=1;g.visible=t>P1&&(m==A||t<BL1);const u=(t-P1)/(L1-P1);if(u<1){p=arc(tp(y),hd(m),cl(u),1.0);rz=-6.283*eio(u);s=mix(.7,1,cl(u*3))}else{p=hd(m);rz=.04*Math.sin(t*9)}
   if(m==A&&t>L3)rz=-.12+.03*Math.sin(t*5);
   const th=m==A?8.72:BT,k=(t-th)/.36;if(k>0){p=arc(hd(m),tp(y),cl(k),1.1);rz=5*cl(k);s=mix(1,.55,cl(k));if(k>1)g.visible=false}
   if(m==A&&t>12.7){g.visible=t<13.6;p=v(TX0-.05,mix(.3,.62,ss(12.75,13.0,t)*(1-ss(13.35,13.5,t))),.3);rz=0;s=.8}
   g.position.copy(p);g.position.y+=dy;g.rotation.set(0,0,rz);g.scale.setScalar(s)}}
 // Sessel, Klavier
 const hn=A.head.getWorldPosition(v()).add(v(0,.47,.0)),fl=(g,a,l,th,dh,H,sp)=>{g.visible=t>a&&t<th+.45;if(!g.visible)return;const to=hn.clone().add(v(0,dh,0)),u=(t-a)/(l-a),k=(t-th)/.42;let p,rz=0,s=1;if(u<1){p=arc(tp(0),to,cl(u),H);rz=sp*eio(cl(u));s=mix(.45,1,cl(u*2.2))}else if(k<=0){p=to;rz=(g==I3?.05:.035)*Math.sin(t*5+(g==I3?.6:0))+.12*Math.exp(-(t-l)*5)*Math.sin((t-l)*20);s=1}else{p=arc(to,tp(0),cl(k),.8);rz=2.6*cl(k);s=mix(1,.42,cl(k*1.1))}g.position.copy(p);g.rotation.set(0,k>0?0:-.12,rz);g.scale.setScalar(s)};
 fl(I2,P2,L2,8.55,0,1.3,-6.283);fl(I3,P3,L3,THR,.7,1.5,-6.283);
 if(I3.visible&&t>L3)I3.scale.y*=1-.22*Math.max(0,bump(t,L3,.35));KEYS.forEach((k,i)=>k.position.y=.535-(t>L3&&t<L3+.5||i==10&&t>PLK&&t<PLK+.3?.03:0));
 // Tasse
 MUG.visible=t>4.25&&t<11.5;if(MUG.visible){MUG.position.copy(B.HR.getWorldPosition(v())).add(v(.0,.0,.14));MUG.rotation.z=.3*ss(5.0,5.15,t)*(1-ss(5.5,5.65,t));MUG.scale.setScalar(back((t-4.25)/.25)+.001)}
 // Grünes Gleis
 {const g=eio((t-GRN)/.65);GB.visible=g>0;GB.position.x=AX-.5;GB.scale.x=Math.max(.001,g*8);if(t>END)GB.position.x=AX-.5}
 // Rauch aus dem Kamin
 SM.forEach((o,i)=>{const m=i%2?HD:HU,s=(t*.55+i/12*1.0+hash(i,2)*.1)%1;o.visible=m.g.visible;const p=m.bd.localToWorld(v(.58,2.1,-.3));o.position.set(p.x+.18*s+.05*Math.sin(t*3+i),p.y+.42*s,p.z);o.scale.setScalar(.1*Math.sin(Math.PI*s)+.001)});
 // Staub
 let q=0;DR.forEach(o=>o.visible=false);const du=(t0,X,Y,n,s)=>{const u=(t-t0)/.65;if(u<0||u>1){q+=n;return}for(let i=0;i<n;i++){const o=DR[q++],d=i%2?1:-1;o.visible=true;o.position.set(X+d*(.25+s*eo(u)*(.4+hash(i,t0))),Y+.08+.35*s*hash(i,3)*eo(u),.4+(hash(i,5)-.4)*.9);o.scale.setScalar((.06+.1*hash(i,7))*(1-u*u)*Math.min(1.4,s+.4))}};
 du(L1,AX,0,6,.4);du(L1,AX,LY,6,.4);du(L2,AX,0,10,.7);du(L3,AX,0,20,1.3);du(RUN,2.2,0,12,.9);du(RUN+.25,3.0,0,8,.8);du(HUG,.1,0,10,.9);du(ROOF,.1,0,12,.9)}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,164,-.27,1080],[4.6,162,-.2,1085],[5.35,155,-.05,1105],[6.6,155,-.05,1105],[7.3,154,-.1,1116],[8.3,154,-.12,1116],[9.0,162,.0,1100],[9.9,166,-.1,1110],[10.4,160,-.12,1235],[END,160,-.12,1235],[END+.5,163,-.22,1240],[99,163,-.22,1240]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[L1,.03],[L2,.07],[L3,.2],[9.0,.05],[ROOF,.07]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.06,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.45,['Läuft dir dein','Feierabend davon?'],104],[3.5,7.58,['Oben: «Ja, klar.»','Unten: «Morgen um acht.»'],74],[7.65,11.1,['«Das mach ich','morgen um acht.»'],108],[END,99,['Sag heute laut,','wann du gehst.'],104]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:322)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
