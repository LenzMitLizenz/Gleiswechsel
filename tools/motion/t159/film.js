import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t159 Ins kalte Wasser: erster Tag in der Küche, der Boden hört auf, dahinter ist ein Becken. Schnitt durch Küche und Wasser. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t158, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const PAT=1.0,JMP=1.12,SPL=1.95,L1=3.5,L2=4.4,L3=5.35,DING=6.7,ASK=7.4,BUBP=8.12,GRN=8.5,LND=8.82,RU=8.95,KJ=9.75,KS=10.3,END=11.2;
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
const DX=-.72,FZ=1.35,BZ=-1.75,PB=-3.35;
// Küche oben
const WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);box(WM,scene,18,2.95,.2,0,1.475,BZ-.1,.005);
box(M(CM),scene,6,3.6,FZ-BZ,DX-3,-1.8,(FZ+BZ)/2,.03);box(M(WH),scene,6,3.6,FZ-BZ,6.6,-1.8,(FZ+BZ)/2,.03);
box(M(AP),scene,5.9,.1,.62,-3.4,1.02,BZ+.35,.03);box(M(BD),scene,5.8,1.0,.55,-3.4,.5,BZ+.3,.03);for(const x of[-2.6,-1.35])box(M(BL),scene,1.08,.8,.05,x,.5,BZ+.6,.03);
box(M(AP),scene,4.4,.09,.42,1.3,1.75,BZ+.22,.02);for(let i=0;i<7;i++){const x=-.55+i*.62;if(i%3==2){const p=mesh(new THREE.CylinderGeometry(.2,.17,.3,28),M(i==2?YE:BL),scene);p.position.set(x,1.95,BZ+.25)}else for(let k=0;k<3+i%2;k++){const p=mesh(new THREE.CylinderGeometry(.24,.16,.06,28),M(k%2?BL:WH),scene);p.position.set(x,1.83+k*.065,BZ+.25)}}
for(const[x,r,c]of[[-2.9,.2,YE],[-2.3,.26,BL],[-1.65,.2,YE],[-1.1,.15,BL]]){const p=mesh(new THREE.CylinderGeometry(r,r*.9,.09,30),M(c),scene);p.rotation.x=Math.PI/2;p.position.set(x,2.2-r,BZ+.1);box(M(S1),scene,.05,.34,.04,x,2.32,BZ+.08,.01)}box(M(S1),scene,2.4,.05,.05,-2.0,2.5,BZ+.08,.01);
// Becken
const PW=M(BL,{roughness:.9,emissive:BL,emissiveIntensity:.22});box(PW,scene,6,3.4,.1,2.2,PB/2-.05,BZ-.02,.005);box(M(BL),scene,6,.2,FZ-BZ,2.2,PB-.1,(FZ+BZ)/2,.01);
for(let i=0;i<7;i++)box(M(0x8ba2ff),scene,.025,3.3,.02,-.3+i*.62,PB/2,BZ+.045,.005);for(let i=1;i<5;i++)box(M(0x8ba2ff),scene,5,.025,.02,1.6,-i*.66,BZ+.045,.005);
const wv=(x,t)=>{let y=.035*Math.sin(x*2.6+t*3.1)+.02*Math.sin(x*5.1-t*4.3);for(const[a,X,k]of[[SPL,.95,.3],[L1+.28,.95,.06],[L2+.28,.95,.09],[L3+.28,.95,.12],[LND,1.1,.12],[RU+.1,1.1,.2],[KS,.45,.34]]){const u=t-a;if(u>0&&u<3)y+=k*Math.exp(-u*1.7)*Math.sin(Math.abs(x-X)*4.2-u*10)*Math.min(1,u*6)}return y};
const N=70,X0=DX,X1=3.62,WL=-.12;
const tg=new THREE.PlaneGeometry(X1-X0,FZ-BZ,N,1),TOP=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({color:0xbccaff,transparent:true,opacity:.62,roughness:.25,depthWrite:false}));scene.add(TOP);
const fg=new THREE.PlaneGeometry(X1-X0,1,N,1),FRN=new THREE.Mesh(fg,new THREE.MeshBasicMaterial({color:0xbccaff,transparent:true,opacity:.13,depthWrite:false}));FRN.renderOrder=5;scene.add(FRN);
const LIN=[...Array(N)].map(()=>{const o=mesh(CYL,new THREE.MeshBasicMaterial({color:0xffffff}));o.castShadow=o.receiveShadow=false;return o});
function water(t){const a=tg.attributes.position,b=fg.attributes.position;for(let i=0;i<=N;i++){const x=mix(X0,X1,i/N),y=WL+wv(x,t);a.setXYZ(i,x,y,BZ);a.setXYZ(i+N+1,x,y,FZ);b.setXYZ(i,x,y,FZ);b.setXYZ(i+N+1,x,PB,FZ);if(i<N){const x2=mix(X0,X1,(i+1)/N),p=v(x,y,FZ+.01),q=v(x2,WL+wv(x2,t),FZ+.01),d=q.clone().sub(p),l=d.length(),o=LIN[i];o.position.copy(p).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(UP,d.divideScalar(l));o.scale.set(.022,l*1.15,.022)}}a.needsUpdate=b.needsUpdate=true;tg.computeVertexNormals()}
// Sprungbrett
const PL=new THREE.Group();scene.add(PL);PL.position.set(-1.5,.06,.25);box(M(AP),PL,1.85,.09,.85,.92,0,0,.03);box(M(BL),PL,.12,.1,.87,1.78,0,0,.03);
// Leute
const ms=.62,NEW=mkMan({shirt:YE,trim:0xffffff,pants:0xffffff,hair:S1,shoe:YE}),KO=mkMan({shirt:0xffffff,trim:BL,pants:S2,hair:S2,shoe:BD,cap:1});for(const p of[NEW,KO])p.g.scale.setScalar(ms);KO.cap.visible=false;KO.HL.material=KO.HR.material=M(WH,{emissive:0xffffff,emissiveIntensity:.12});
{const g=new THREE.Group();KO.head.add(g);const c=mesh(new THREE.CylinderGeometry(.66,.7,.55,36),M(WH),g);c.position.y=.72;for(const[x,z]of[[-.34,.15],[.34,.15],[0,-.3],[0,.35],[0,0]])sph(M(WH),g,[.42,.36,.42],[x,1.1,z]);g.rotation.x=-.1;sph(M(S2),KO.head,[.72,.5,.6],[0,.12,-.2])}
const HTG=new THREE.Group();scene.add(HTG);{const c=mesh(new THREE.CylinderGeometry(.42,.5,.34,30),M(WH),HTG);c.position.y=.15;const b=mesh(new THREE.CylinderGeometry(.505,.51,.1,30),M(BL),HTG);b.position.y=.02}
// Ladung
const plate=(p,y,r=.46)=>{const a=mesh(new THREE.CylinderGeometry(r,r*.6,.075,40),M(WH),p);a.position.y=y;const b=mesh(new THREE.TorusGeometry(r-.02,.022,8,44),M(BD),p);b.rotation.x=Math.PI/2;b.position.y=y+.035};
const mkG=()=>{const g=new THREE.Group();scene.add(g);return g};
const A1=mkG(),A2=mkG(),A3=mkG(),A4=mkG();for(let i=0;i<3;i++)plate(A1,.04+i*.085);
{const p=mesh(new THREE.CylinderGeometry(.4,.38,.46,40),M(YE),A2);p.position.y=.23;const l=mesh(new THREE.CylinderGeometry(.42,.42,.06,40),M(YE),A2);l.position.y=.48;sph(M(BD),A2,[.08,.08,.08],[0,.56,0]);for(const s of[-1,1]){const h=mesh(new THREE.TorusGeometry(.1,.035,8,20),M(BD),A2);h.position.set(s*.44,.3,0)}}
{const m=M(AP);for(const y of[.1,.32])for(const z of[-.36,.36])box(m,A3,1.25,.16,.06,0,y,z,.02);for(const x of[-.6,.6])box(m,A3,.06,.42,.72,x,.21,0,.02);box(m,A3,1.2,.06,.7,0,.04,0,.02);for(let i=0;i<13;i++)sph(M(i%4==1?WH:YE),A3,[.16,.14,.14],[-.45+(i%5)*.225,.38+.09*(i>9),(Math.floor(i/5)-1)*.2+(i>9?.2:0)])}
{sph(M(YE),A4,[.15,.13,.13],[0,.12,0]);sph(M(YE),A4,[.05,.05,.05],[.15,.12,0]);sph(M(BD),A4,[.07,.02,.04],[-.04,.27,0]).rotation.z=.5}
// Fisch
const FI=mkG();{const b=sph(M(0xffffff),FI,[.34,.24,.16],[0,0,0]);sph(M(YE),FI,[.13,.235,.165],[.02,0,0]);const tl=mesh(new THREE.ConeGeometry(.2,.26,3),M(YE),FI);tl.scale.z=.3;tl.rotation.z=-Math.PI/2;tl.position.x=.42;const fn=mesh(new THREE.ConeGeometry(.12,.2,3),M(YE),FI);fn.scale.z=.3;fn.position.set(.02,.27,0);sph(new THREE.MeshBasicMaterial({color:0xffffff}),FI,[.085,.09,.05],[-.17,.05,.13]);sph(INK,FI,[.045,.05,.04],[-.18,.05,.165]);sph(INK,FI,[.03,.02,.03],[-.32,-.06,.05])}
// Sprechblase mit Fragezeichen
const SB=mkG();{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle=NB;q.font='800 230px Inter';q.textAlign='center';q.fillText('?',128,212);const T=new THREE.CanvasTexture(c);T.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({color:0xffffff});sph(m,SB,[.42,.36,.12],[0,0,0]);const k=mesh(new THREE.ConeGeometry(.11,.3,20),m,SB);k.position.set(.18,-.4,0);k.rotation.z=Math.PI+.35;const p=mesh(new THREE.PlaneGeometry(.52,.52),new THREE.MeshBasicMaterial({map:T,transparent:true}),SB);p.position.z=.14;SB.traverse(o=>{o.castShadow=o.receiveShadow=false;o.renderOrder=7})}
// Rettungsring
const RI=mkG();{const m=M(GR,{emissive:GR,emissiveIntensity:.2});const r=mesh(new THREE.TorusGeometry(.72,.22,20,60),m,RI);r.rotation.x=Math.PI/2;for(let i=0;i<4;i++){const s=mesh(new THREE.TorusGeometry(.72,.228,20,10,.3),M(WH),RI);s.rotation.set(Math.PI/2,0,i*Math.PI/2+.62)}}
const DR=[...Array(140)].map(()=>{const o=mesh(SPH,M(0xbccaff,{emissive:0xbccaff,emissiveIntensity:.25}));o.castShadow=o.receiveShadow=false;o.visible=false;return o}),BB=[...Array(26)].map(()=>{const o=mesh(SPH,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));o.castShadow=o.receiveShadow=false;return o});
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1;
const NX=.98,NX2=2.12;
const dep=t=>{let y=-1.72;for(const[a,d]of[[L1+.28,-.22],[L2+.28,-.3],[L3+.28,-.42]])y+=d*(1-Math.exp(-Math.max(0,t-a)*7)*Math.cos(Math.max(0,t-a)*9));y+=(-3.28+2.66)*eio((t-6.0)/.6);y-=.05*bump(t,DING,.3);if(t>RU-.05)y=mix(-3.28,-1.32,back((t-RU)/.42));return y};
function newP(t){const sw=Math.sin(t*11),ID={sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[-.02,-.1,0],lean:0,roll:0,hit:0,f:F({mouth:1,up:.45,lx:.1,blink:bl(t)})};
 const TR={...ID,FL:[-.38,.25+.2*sw,.25+.35*sw],FR:[.38,.25-.2*sw,.25-.35*sw],hl:[-1.35,2.5+.25*sw,.55],hr:[1.35,2.5-.25*sw,.55]};
 if(t<JMP){const p={...ID};p.hr=[mix(.85,1.0,ss(.05,.25,t)),mix(1.7,3.3+.18*Math.sin(t*16),ss(.05,.25,t)),.7];if(t>PAT)p.f=F({oh:.7,up:1,big:1.2,lx:.1});return{P:p,pos:[-.35,.11+.02*Math.sin(t*7),.25],rot:0,yaw:.15}}
 if(t<SPL){const u=(t-JMP)/(SPL-JMP),q=Math.sin(t*30);return{P:{...ID,FL:[-.5,.4+.3*q,.6],FR:[.5,.4-.3*q,.2],hl:[-1.4,3.1+.3*q,.3],hr:[1.4,3.1-.3*q,.3],f:F({oh:1.2,up:1.1,big:1.3})},pos:[mix(-.35,NX,u),mix(.11,-1.0,u*u)+hopv(u,.5),.1],rot:-.35*Math.sin(u*Math.PI),yaw:.15}}
 if(t<RU){const s=t-SPL;let y=dep(t);if(s<.8){const a=mix(-1.0,-2.75,eo(s/.28));y=s<.28?a:mix(-2.75,dep(t),back((s-.28)/.5))}
  const P={...TR,f:s<.35?F({oh:1,blink:.15,up:.8}):F({mouth:t<3?-.3:.3,oh:t<2.75?.6:0,lx:-.5,ly:.1,up:.7,big:1.1,blink:bl(t,.4)})};
  const c=ss(L1-.25,L1+.1,t);const H=[4.0,.35];P.hl=P.hl.map((x,i)=>mix(x,[-.82,...H][i],c));P.hr=P.hr.map((x,i)=>mix(x,[.82,...H][i],c));if(c>.5){P.f=F({mouth:t<L2?.4:-.3,lx:-.55,ly:.3,up:.7,blink:bl(t,.4)});for(const a of[L1,L2,L3])if(t>a+.27&&t<a+.5)P.f=F({mouth:-.7,up:.1,brow:.35,blink:.15});if(t>L3+.5)P.f=F({mouth:-.55,lx:-.5,ly:.4,up:.9,brow:-.35,big:1.15,blink:bl(t,.4)})}
  const k=ss(6.1,6.6,t);if(k>0){P.FL=P.FL.map((x,i)=>mix(x,ID.FL[i],k));P.FR=P.FR.map((x,i)=>mix(x,ID.FR[i],k));P.head=[0,-.1-.35*ss(6.75,6.9,t)*(1-ss(7.25,7.4,t)),0];P.f=F({mouth:.05,lx:t>6.85&&t<7.3?-.9:0,ly:t>6.85&&t<7.3?-.2:.1,up:.4,big:1.05,blink:t>6.65&&t<6.72||t>7.32&&t<7.39?.1:1});if(t>ASK&&t<BUBP)P.f=F({mouth:.2,oh:Math.sin((t-ASK)*17)>-.2&&t<8?.55:0,lx:-.4,ly:.7,up:.8,big:1.1});if(t>=BUBP)P.f=F({mouth:.2,lx:-.4,ly:.9,up:.9,big:1.15})}
  return{P,pos:[NX,y,.1],rot:.05*Math.sin(t*3),yaw:-.25}}
 const c=ss(RU+.2,RU+.45,t),g=ss(RU+.12,RU+.5,t),w=ss(9.6,9.9,t)*(1-ss(10.1,10.3,t));const P={...TR,FL:[-.36,.3+.1*sw*.5,.2+.2*sw*.5],FR:[.36,.3-.1*sw*.5,.2-.2*sw*.5]};
 P.hl=[-.95,mix(3.6,2.5,c),mix(.4,1.0,c)];P.hr=[.95,mix(3.6,2.5,c),mix(.4,1.0,c)];P.hl=P.hl.map((x,i)=>mix(x,[-.95,2.3,.9][i],g));P.hr=P.hr.map((x,i)=>mix(x,[1.05,3.2,.75][i],g));P.f=t<RU+.35?F({oh:1,up:.9,big:1.2}):F({mouth:1,lx:t<11?-.6:0,ly:.1,up:.55,blink:bl(t,.4)});if(t>KS&&t<KS+.35)P.f=F({mouth:.9,up:.2,blink:.12});P.head=[-.03,t<11.2?-.35:-.1,.06*Math.sin(t*3)];
 return{P,pos:[mix(NX,NX2,eio((t-RU-.15)/.7)),mix(dep(t),-1.32,ss(RU+.42,RU+.6,t))+.05*Math.sin(t*2.8),.1],rot:.05*Math.sin(t*2.2),yaw:-.12}}
function koP(t){const run=Math.sin(t*20);let P={sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.8,.7],hr:[.85,1.8,.7],head:[0,.05,0],lean:.05,roll:0,hit:0,f:F({mouth:.6,lx:.4,up:.3,blink:bl(t,1)})},x=-2.05,y=0,yaw=.7,rot=0;
 if(t<1.75){const u=ss(.1,.9,t);x=mix(-2.9,-1.62,u);const mv=1-ss(.8,.95,t);P.FL=[-.34,.16+.35*Math.max(0,run)*mv,.1+.5*run*mv];P.FR=[.34,.16+.35*Math.max(0,-run)*mv,.1-.5*run*mv];const h=ss(PAT-.16,PAT-.01,t)*(1-ss(PAT+.15,PAT+.4,t));P.hr=P.hr.map((q,i)=>mix(q,[.45,2.45,1.5][i],h));P.f=F({mouth:1,lx:.4,up:.4});yaw=1.0}else x=mix(-1.62,-2.05,ss(1.75,2.2,t));
 for(const[a,k]of[[L1,1],[L2,1.1],[L3,1.25]]){const w=ss(a-.75,a-.4,t)*(1-ss(a-.12,a,t)),r=ss(a-.12,a,t)*(1-ss(a+.2,a+.5,t));if(w>0||r>0){yaw=mix(yaw,-.5,w);P.hl=P.hl.map((q,i)=>mix(q,[-.5,1.6,1.15][i],w));P.hr=P.hr.map((q,i)=>mix(q,[.5,1.6,1.15][i],w));P.hl=P.hl.map((q,i)=>mix(q,[-.3,3.2,1.2][i],r));P.hr=P.hr.map((q,i)=>mix(q,[.6,3.2,1.2][i],r));P.hip-=.22*w;P.lean+=.2*w-.05*r;if(w>.3)P.f=F({mouth:.3,lx:-.3,ly:-.5,up:.3});if(r>.3)P.f=F({mouth:1,lx:.5,up:.5})}}
 if(t>5.9){const c=ss(5.95,6.3,t)*(1-ss(6.75,7.0,t));P.hr=P.hr.map((q,i)=>mix(q,[.45,2.9,1.45][i],c));P.lean+=.12*c;P.f=c>.3?F({mouth:.8,lx:.5,up:.5}):F({mouth:.7,lx:t<7.4?-.4:.3,ly:.4,up:.3,blink:bl(t,1)});if(t>6.95&&t<BUBP){P.head=[-.05,-.4,.1*Math.sin(t*8)];P.hl=[-.9,1.75,.6];P.hr=[.9,1.75,.6]}}
 if(t>=BUBP-.12){P.f=F({oh:.6,lx:.5,ly:-.5,up:1.1,big:1.25});P.head=[.12,.05,0];const a=ss(BUBP+.05,BUBP+.2,t)*(1-ss(GRN-.08,GRN,t)),r=ss(GRN-.08,GRN,t)*(1-ss(GRN+.3,GRN+.6,t));P.hl=P.hl.map((q,i)=>mix(q,[-.4,1.4,1.1][i],a));P.hr=P.hr.map((q,i)=>mix(q,[.6,1.4,1.1][i],a));P.hl=P.hl.map((q,i)=>mix(q,[-.3,3.0,1.3][i],r));P.hr=P.hr.map((q,i)=>mix(q,[.6,3.0,1.3][i],r));P.hip-=.2*a;if(t>GRN)P.f=F({mouth:.9,lx:.6,ly:-.1,up:.6,blink:bl(t,1)})}
 x=t>2.2&&t<KJ?mix(-2.05,-1.55,ss(BUBP-.1,BUBP+.2,t)):x;
 if(t>9.2&&t<KJ){const c=ss(9.35,9.7,t);P.hip-=.45*c;P.hl=[-1.0,1.3,-.3];P.hr=[1.0,1.3,-.3];P.lean=.35*c;P.f=F({mouth:1,lx:.5,up:.7})}
 if(t>=KJ){const u=cl((t-KJ)/(KS-KJ)),sw=Math.sin(t*10+1);if(u<1){x=mix(-1.55,.3,u);y=mix(0,-1.0,u*u)+hopv(u,.5);P.FL=[-.4,.95,.7];P.FR=[.4,.95,.7];P.hl=[-.75,1.75,1.0];P.hr=[.75,1.75,1.0];P.hip=1.5;P.f=F({mouth:1,oh:0,up:.8,blink:.12});rot=-.12*Math.sin(u*3.1)}else{const s=t-KS;x=.3;y=s<.25?mix(-1.0,-2.3,eo(s/.25)):mix(-2.3,-1.62,back((s-.25)/.45));y+=.05*Math.sin(t*2.8+1.5);P.FL=[-.38,.25+.2*sw*.6,.25+.35*sw*.6];P.FR=[.38,.25-.2*sw*.6,.25-.35*sw*.6];const g=ss(KS+.25,KS+.6,t);P.hr=[1.2,2.4+.2*sw*(1-g),.7];P.hl=[mix(-1.2,-1.05,g),mix(2.6,3.3,g),.75];P.f=s<.3?F({mouth:.8,blink:.12}):F({mouth:1,lx:t<11.6?.6:0,ly:.1,up:.55,blink:bl(t,1)});P.head=[-.03,t<11.6?.35:.08,-.06*Math.sin(t*3)]}yaw=mix(.7,.15,u)}
 return{P,pos:[x,y,.15],rot,yaw}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.rot=R.reduce((s,r)=>s+r.rot,0)/5;o.yaw=R.reduce((s,r)=>s+r.yaw,0)/5;return o};
const W2=(m,x,y,z)=>m.g.localToWorld(v(x,y,z)),arc=(a,b,u,h)=>{const p=a.clone().lerp(b,u);p.y+=hopv(u,h);return p};
function pose(t){water(t);
 PL.rotation.z=t<JMP?-.03:-.03+.22*Math.exp(-(t-JMP)*2.2)*Math.cos((t-JMP)*24);
 for(const[m,fn]of[[NEW,newP],[KO,koP]]){const o=sm(fn,t);m.g.position.set(...o.pos);m.g.rotation.set(0,o.yaw,o.rot);m.set(o.P);m.g.updateWorldMatrix(true,true)}
 const hdN=NEW.head.getWorldPosition(v()),nb=W2(NEW,0,4.42,.2);
 // Hut: fliegt beim Sprung weg, schwimmt, am Schluss wieder auf dem Kopf
 {const on=hdN.clone().add(v(0,.4,-.02));const u=cl((t-1.35)/.95),fl=v(2.75+.08*Math.sin(t),WL+wv(2.75,t)+.02,.3);if(t<1.35)HTG.position.copy(on);else if(t<9.95)HTG.position.copy(arc(on,fl,u,1.0));else HTG.position.copy(arc(fl,on,eio((t-9.95)/.45),.5));HTG.rotation.set(0,0,t<1.35||t>10.4?NEW.g.rotation.z:u<1?-u*6.28:.1*Math.sin(t*3)*(1-ss(9.95,10.3,t)))}
 // Ladung: Teller, Topf, Kiste, Zitrone
 const base=[[A1,L1,0],[A2,L2,.27],[A3,L3,.8]];base.forEach(([g,a,h],i)=>{const st=W2(KO,.1,1.9,1.3),to=nb.clone().add(v(0,h,0)),u=(t-a)/.28;g.visible=t>a-.62;g.rotation.set(0,0,0);if(!g.visible)return;if(u<0)g.position.copy(W2(KO,.05,mix(.6,1.75,ss(a-.62,a-.35,t)),1.35)).y-=i==2?.05:0;else if(u<1){g.position.copy(arc(st,to,u,.55));g.rotation.z=-u*(1-u)*1.2}else{g.position.copy(to);const j=.035*Math.sin(t*7+i)*(i+1)*(1-ss(6.2,6.7,t));g.position.x+=j*.5;g.rotation.z=j*.6;g.position.y-=.06*Math.max(0,bump(t,a+.28,.3))}});
 {const to=nb.clone().add(v(.05,1.27,0)),a=6.42,u=(t-a)/(DING-a);A4.visible=t>5.95;A4.rotation.set(0,0,0);if(u<0)A4.position.copy(KO.HR.getWorldPosition(v())).add(v(.02,.08,.1));else if(u<1)A4.position.copy(arc(KO.HR.getWorldPosition(v()),to,u,.35));else{A4.position.copy(to);A4.rotation.z=.25*Math.exp(-(t-DING)*4)*Math.sin((t-DING)*20)}}
 if(t>RU){const u=(t-RU-.02)/(KS+.42-RU),hN=NEW.HR.getWorldPosition(v()).add(v(.05,.12,.05)),hK=KO.HL.getWorldPosition(v()).add(v(-.05,.12,.05)),b0=nb.clone();const fly=(g,h,to,H,sp,T=1)=>{const k=cl(u/T);g.position.copy(k<1?arc(b0.clone().add(v(0,h,0)),to,k,H):to);g.rotation.set(0,0,k<1?sp*Math.sin(k*Math.PI)*.5:.05*Math.sin(t*2.6))};
  fly(A1,.0,hN,.45,.6,.32);fly(A2,.3,hK,.6,-.7);const cx=v(1.2,WL+wv(1.2,t)-.12,-1.05);fly(A3,.8,cx,1.1,.4,.62);const lm=KO.head.getWorldPosition(v()).add(v(0,.95,0));lm.y=t<KS+.42?1.4:lm.y;fly(A4,1.15,W2(KO,0,5.15,-.1),-.15,3)}
 // Ring
 {const u=(t-GRN)/(LND-GRN);RI.visible=t>BUBP+.18;if(RI.visible){const k=cl(u),pr=ss(BUBP+.18,BUBP+.34,t);const h=W2(KO,.1,mix(.8,1.7,pr),1.5),X=mix(NX,NX2,eio((t-RU-.15)/.7)),to=v(X,WL+wv(X,t)+.06,.1);RI.position.copy(u<0?h:arc(h,to,k,.8));RI.rotation.set(u<0?1.1:mix(1.1,0,k)+(k>=1?.05*Math.sin(t*2.8):0),0,u<0?0:k<1?.4*Math.sin(k*3.1):.05*Math.sin(t*2.2));RI.scale.setScalar(u<0?.75*pr+.001:mix(.75,1,k)*(1+.12*bump(t,LND,.3)))}}
 // Fisch schaut vorbei, springt am Schluss
 {FI.visible=t>5.9;let x=3.9,y=-1.7,ry=0,rz=0,z=.95;if(t<8.6){x=mix(4.0,1.72,eo((t-6.0)/1.0));y=-1.62+.06*Math.sin(t*4);if(t>7.4)x=mix(1.72,1.8,ss(7.4,8,t))}else if(t<11.5){x=1.8+3*eio((t-8.6)/.8)}const j=(t-11.5)/.95;if(t>11.5){const k=cl(j);x=mix(-.1,2.75,k);ry=Math.PI;y=-2.4+hopv(k,4.0);z=-.75;rz=1.1-2.2*k;if(j>1){x=2.75+(t-12.45)*2.5;rz=0}}FI.position.set(x,y,z);FI.rotation.set(0,ry+.18*Math.sin(t*13),ry?rz:0)}
 // Sprechblase steigt auf
 {const u=(t-ASK-.05)/(BUBP-ASK-.05);SB.visible=u>0&&u<1;if(SB.visible){const e=u*u*(3-2*u);SB.position.set(mix(.55,-.75,e)+.05*Math.sin(t*9),mix(-1.05,1.65,e),1.0);SB.scale.setScalar(mix(.35,1.25,eo(u))*(u>.93?1+(u-.93)*3:1))}}
 // Blubber
 BB.forEach((o,i)=>{const a=hash(i,3),s=(t*(.5+.4*a)+hash(i,1))%1,fr=t>SPL&&t<RU||t>KS;const X=t>KS?(i%2?.42:NX2):NX;const top=WL-.08,bot=t>KS?-1.8:hdN.y-.25;o.visible=(t>SPL&&t<SPL+.9||t>5.75&&t<RU||t>KS&&t<KS+1.4)&&i%(t>6.4&&t<RU?3:1)==0&&bot<top;o.position.set(X+(hash(i,2)-.5)*(t>6.4&&t<RU?.35:1.1)+.05*Math.sin(t*6+i)-(t>6.4&&t<RU?.25:0),mix(bot,top,s),.95);o.scale.setScalar(.03+.05*a)});
 // Spritzer
 let q=0;DR.forEach(o=>o.visible=false);const spl=(t0,X,n,s)=>{const u=t-t0;if(u<0||u>1){q+=n;return}for(let i=0;i<n;i++){const o=DR[q++],vx=(hash(i,t0)-.5)*3.4*Math.sqrt(s),vy=(1.6+2.6*hash(i,t0+1))*Math.sqrt(s),yy=WL+vy*u-5*u*u;if(yy<WL-.05)continue;o.visible=true;o.position.set(X+(hash(i,t0+2)-.5)*.8*s+vx*u,yy,.3+(hash(i,5)-.3)*1.2);o.scale.setScalar((.05+.08*hash(i,7))*Math.sqrt(s))}};
 spl(SPL,NX,36,1.5);spl(L1+.28,NX,6,.5);spl(L2+.28,NX,8,.6);spl(L3+.28,NX,12,.8);spl(LND,NX,8,.6);spl(RU+.05,NX,16,1.0);spl(KS,.42,36,1.7);spl(11.66,.4,6,.5);spl(12.29,2.3,6,.5);
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,190,-.35,1130],[1.1,190,-.35,1130],[1.9,182,.12,1130],[5.9,182,.12,1130],[6.7,196,.3,1120],[7.35,196,.3,1120],[8.1,182,.12,1130],[9.3,182,.2,1140],[KJ,176,.4,1150],[END-.2,176,.4,1150],[END+.5,196,1.15,1050],[99,196,1.15,1050]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[SPL,.12],[L1+.28,.04],[L2+.28,.06],[L3+.28,.1],[LND,.04],[KS,.16]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.1,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.6,['Erster Tag.','Wer zeigt dir alles?'],98],[3.65,7.3,['Niemand. Also ab','ins kalte Wasser.'],108],[7.35,11.1,['«Wer zeigt mir','das heute?»'],112],[END,99,['Zeig heute jemandem','einen Handgriff.'],90]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:330)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
