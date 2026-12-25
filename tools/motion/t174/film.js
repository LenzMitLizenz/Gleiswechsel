import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t174 Neue Handschuhe: der Antrag fährt eine riesige Achterbahn mit drei Stempeln ab, die Kamera fährt zurück: zuständig war die Person daneben. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t173, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1437',WH='#FFFFFF',GR='#35E06A',AP=0xffa566,CM=0xffe3c7,YE=0xffcb3d,BL=0x4f6bff,BD=0x1b34c4,VI=0x7a3cf0,OR=0xff7a35,PI=0xe23a8c,BG='#2A4BFF',S1C=0x33205e,S1=0x33205e,S2=0x4d5f78,S3=0xa9bcd0;
const GO=.85,ST=[1.75,2.95,4.15],JMP=5.12,ARR=5.55,LOOK=6.35,ASK=8.2,YES=8.85,GREEN=9.2,SL0=9.55,SL1=10.0,ON=10.05,COL=10.35,END=11.2,HAT=13.0;
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.localClippingEnabled=true;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-10,right:10,top:13,bottom:-9,near:1,far:60});key.position.set(-5,8,19);key.target.position.set(0,0,0);scene.add(key,key.target);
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

const PS=.66,LX=-1.2,RX=1.2,PI2=Math.PI*2;
{box(M(CM,{roughness:.95}),scene,60,12,22,0,-6,5,.02)}
// Recyclinghof: Mulden, Wolken
{const mk=(c,x,w,h)=>{const g=mkG();g.position.set(x,0,-2.6);const m=M(c);box(m,g,w,h,1.3,0,h/2,0,.08);for(let i=0;i<4;i++)box(m,g,.1,h*.8,.1,(i-1.5)*w*.24,h*.48,.68,.03);box(M(c),g,w*1.06,.16,1.4,0,h,0,.05)};mk(PI,-3.3,2.4,1.5);mk(VI,3.3,2.4,1.5);mk(OR,-6.1,2.4,1.5);mk(YE,6.1,2.4,1.5);
 const cw=M(WH,{emissive:0xffffff,emissiveIntensity:.35});for(const[x,y,q]of[[-3.6,2.9,1],[3.9,3.3,.9],[-4.4,6.3,1.1],[4.3,7.1,1],[.6,5.5,.9]]){const g=mkG();g.position.set(x,y,-4.2);g.scale.setScalar(q);for(const[a,b,r]of[[-.6,0,.42],[0,.2,.58],[.6,0,.45],[.1,-.1,.5]]){const o=sph(cw,g,[r*1.2,r,r*.5],[a,b,0]);o.castShadow=false;o.receiveShadow=false}}}
// Strecke
const K=.8,LC=[.9,4.65],LR=.85;const PT=[[-2.35,1.0],[-3.1,1.7],[-3.2,2.9],[-2.4,3.75],[-1.3,3.8],[-.2,3.8]];for(let i=0;i<=8;i++){const a=-Math.PI/2+PI2*i/8;PT.push([LC[0]+LR*Math.cos(a)+.03*(i-4),LC[1]+LR*Math.sin(a)])}PT.push([1.9,3.85],[2.9,4.2],[3.25,5.0],[2.6,5.85],[1.4,6.0],[0,6.0],[-1.5,6.0],[-2.7,6.25],[-3.2,7.0],[-2.5,7.7],[-1.3,7.85],[0,7.85],[1.6,7.9],[2.8,7.5],[3.4,6.2],[3.5,4.3],[3.4,2.6],[2.75,2.05],[2.15,2.55]);
const CV=new THREE.CatmullRomCurve3(PT.map(([a,b])=>v(a,b,-.9)),false,'centripetal');CV.arcLengthDivisions=900;
const near=(x,y)=>{let b=0,d=9;for(let i=0;i<=1500;i++){const p=CV.getPointAt(i/1500),e=Math.hypot(p.x-x,p.y-y);if(e<d){d=e;b=i/1500}}return b};
const US=[near(-1.2,3.8),near(.3,6.0),near(-.2,7.85)],UL=[near(.55,3.8),near(1.35,3.82)];
const SG=[];{const n=120,mr=M(OR),mt=M(WH,{emissive:0xffffff,emissiveIntensity:.15});for(let i=0;i<n;i++){const a=CV.getPointAt(i/n),b=CV.getPointAt((i+1)/n),c=a.clone().lerp(b,.5),d=b.clone().sub(a),l=d.length(),g=mkG();g.position.copy(c);const an=Math.atan2(d.y,d.x);g.rotation.z=an;for(const z of[-.24,.24]){const r=mesh(CYL,mr,g);r.rotation.z=Math.PI/2;r.scale.set(.055,l*1.12,.055);r.position.z=z}if(i%2==0)box(mt,g,.11,.06,.72,0,-.06,0,.02);SG.push({g,p:c,an,r:hash(i,3),q:hash(i,5)})}}
// Stützen
const PO=[[-2.9,3.2],[-1.9,7.7],[1.9,5.9],[2.9,7.3],[0,7.7]].map(([x,h],i)=>{const g=mkG();g.position.set(x,0,-1.55);const o=mesh(CYL,M(BD),g);o.scale.set(.07,h,.07);o.position.y=h/2;return g});
// Stempel
const mkStamp=(k,n)=>{const g=mkG(),b=mkG(g);const m=M(VI),w=M(OR);box(M(WH),b,1.25,.12,.8,0,.06,0,.04);box(m,b,1.3,.5,.85,0,.36,0,.1);const c=mesh(new THREE.CylinderGeometry(.16,.3,.6,26),w,b);c.position.y=.88;sph(w,b,[.34,.32,.34],[0,1.3,0]);const f=mkG(b);f.position.set(0,.36,.36);const fc=face(f,.06,.24,.13,.03);f.children.slice(-2).forEach(o=>o.position.z+=.02);b.scale.setScalar(k);return{g,b,f:fc}};
const SK=[.95,1.25,1.75],SP=[[-1.2,3.8],[.3,6.0],[-.2,7.85]],SM=SK.map((k,i)=>mkStamp(k,i));
// Antrag
const txt=(s,w,h,fs,bg,fg)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');if(bg){q.fillStyle=bg;q.beginPath();q.roundRect(0,0,w,h,h*.25);q.fill()}q.fillStyle=fg;q.font=`800 ${fs}px Inter`;q.textAlign='center';q.textBaseline='middle';q.letterSpacing=-fs*.03+'px';q.fillText(s,w/2,h/2+fs*.04);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return new THREE.MeshBasicMaterial({map:t,transparent:true})};
const AN=mkG(),AB=mkG(AN);{box(M(YE,{emissive:YE,emissiveIntensity:.12}),AB,1.0,1.2,.2,0,.72,0,.09);const p=new THREE.Mesh(new THREE.PlaneGeometry(.86,.24),txt('Handschuhe',430,120,72,'#fff',NB));p.position.set(0,1.13,.111);AB.add(p);for(const y of[.4,.29])box(M(OR),AB,.6-(y<.35?.2:0),.045,.02,-(y<.35?.1:0),y,.105,.01)}
const WHL=[-.3,.3].map(x=>{const o=mesh(new THREE.TorusGeometry(.1,.05,10,24),M(NB),AB);o.position.set(x,.12,.05);return o});
const af=mkG(AB);af.position.set(0,.68,.05);const aface0=face(af,.07,.2,.125,.02),aface=o=>aface0({...o,up:(o.up||0)*.45-.1});const aL=limb(.055,M(OR),.075,AB),aR=limb(.055,M(OR),.075,AB);
const MK=[1,2,3].map((n,i)=>{const o=new THREE.Mesh(new THREE.CircleGeometry(.15,30),(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.strokeStyle='#7A3CF0';q.lineWidth=13;q.beginPath();q.arc(64,64,54,0,7);q.stroke();q.fillStyle='#7A3CF0';q.font='800 80px Inter';q.textAlign='center';q.textBaseline='middle';q.fillText(n,64,69);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshBasicMaterial({map:t,transparent:true})})());o.position.set([-.33,.34,.02][i],[.34,.36,.3][i],.125);o.rotation.z=[.3,-.25,.1][i];AB.add(o);return o});
const BE=mkG(AB);BE.position.set(0,.5,.13);{const m=M(WH,{emissive:0xffffff,emissiveIntensity:.25});for(const[x,y,r]of[[-.24,.08,.13],[0,.0,.17],[.24,.08,.13],[-.13,-.14,.15],[.13,-.14,.15],[0,-.32,.15],[0,-.5,.1]])sph(m,BE,[r,r,r*.6],[x,y,0])}
// Handschuhe
const mkGl=(c,p)=>{const g=mkG(p),m=M(c,{emissive:c,emissiveIntensity:.1});sph(m,g,[.17,.19,.12],[0,0,0]);for(const[a,l]of[[-.45,.2],[-.15,.25],[.15,.25],[.45,.2]]){const o=mesh(new THREE.CapsuleGeometry(.05,.13,6,12),m,g);o.position.set(Math.sin(a)*.24,Math.cos(a)*.24,0);o.rotation.z=-a}const t=mesh(new THREE.CapsuleGeometry(.05,.11,6,12),m,g);t.position.set(.2,.0,.03);t.rotation.z=-1.1;const u=mesh(new THREE.CylinderGeometry(.14,.16,.13,24),M(WH),g);u.position.y=-.2;return g};
const OG=mkGl(0xd9dff2,scene);{const h=mesh(new THREE.CircleGeometry(.075,24),INK,OG);h.position.set(-.04,-.0,.122)}const FIN=mesh(new THREE.CapsuleGeometry(.05,.14,6,12),M(AP),OG);
const NG=[0,1].map(()=>mkGl(PI,scene));
// Kiste der zweiten Person
const BX=mkG();{const m=M(WH);box(m,BX,.95,.5,.5,0,.25,0,.04);const p=new THREE.Mesh(new THREE.PlaneGeometry(.84,.21),txt('Handschuhe',480,120,78,null,NB));p.position.set(0,.25,.256);BX.add(p);for(const[x,r]of[[-.28,.2],[.0,-.1],[.28,-.25]]){const g=mkGl(PI,BX);g.position.set(x,.62,0);g.rotation.z=r}}
// grünes Gleis
const GT=mkG(),GM=M(0x35e06a,{emissive:0x35e06a,emissiveIntensity:.2}),GS=[];const GP=k=>v(mix(.82,-.82,k),1.02+.42*4*k*(1-k),1.05);for(let i=0;i<22;i++){const a=GP(i/22),b=GP((i+1)/22),d=b.clone().sub(a),g=mkG(GT);g.position.copy(a).addScaledVector(d,.5);g.rotation.z=Math.atan2(d.y,d.x)+Math.PI;for(const z of[-.18,.18]){const r=mesh(CYL,GM,g);r.rotation.z=Math.PI/2;r.scale.set(.05,d.length()*1.15,.05);r.position.z=z}if(i%3==1)box(GM,g,.1,.05,.52,0,-.05,0,.02);GS.push(g)}
const L=mkMan({shirt:OR,trim:YE,pants:VI,hair:S1,shoe:0xffffff}),R=mkMan({shirt:YE,trim:PI,pants:0xffffff,hair:S1,shoe:PI,bun:1});L.g.scale.setScalar(PS);R.g.scale.setScalar(PS);R.HL.material=R.HR.material=M(PI);
const DU=[...Array(70)].map(()=>{const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.2}));o.castShadow=false;return o});let di=0;
function dust(t,t0,X,Y,Z,n,s,w,d=.6){const u=(t-t0)/d;if(u<0||u>1)return;for(let i=0;i<n&&di<70;i++){const o=DU[di++],a=hash(i,t0)*6.283;o.visible=true;o.position.set(X+Math.cos(a)*w*eo(u)*(.5+.6*hash(i,2)),Y+.1+.4*hash(i,4)*u,Z+Math.sin(a)*w*.5*eo(u));o.scale.setScalar(s*(.5+.7*hash(i,6))*Math.sin(Math.PI*Math.min(1,u+.12)))}}
const UK=[[GO,0],[ST[0]-.22,US[0]],[ST[0]+.3,US[0]],[ST[1]-.2,US[1]],[ST[1]+.3,US[1]],[ST[2]-.2,US[2]],[ST[2]+.36,US[2]],[JMP,1]];
const uu=t=>{if(t<=GO)return 0;for(let i=1;i<UK.length;i++)if(t<UK[i][0]){const k=(t-UK[i-1][0])/(UK[i][0]-UK[i-1][0]);return mix(UK[i-1][1],UK[i][1],i==UK.length-1?k*k*(1.6-.6*k):k*k*(3-2*k))}return 1};
function ant(t){const u=uu(t),p=CV.getPointAt(cl(u)),q=CV.getTangentAt(cl(u));let an=q.x*q.y*1.0;if(u>UL[0]&&u<UL[1]){const w=(u-UL[0])/(UL[1]-UL[0]);an=PI2*w}else if(u>=UL[1])an+=PI2;let P=p.clone().add(v(-Math.sin(an)*.02,.0,0)),sc=.95,rz=an;
 if(t<GO){P=v(-2.35,1.0,-.9).lerp(v(-2.05,.98,.35),1-eio((t-.45)/.35));rz=.05*Math.sin(t*9);P.y+=hopv(cl((t-.45)/.35),.25);an=0}
 if(t>JMP){const k=cl((t-JMP)/(ARR-JMP));P=arc(p,v(0,0,.75),k,.55);rz=PI2*(2*k)+PI2;if(k>=1)rz=0;sc=mix(.95,.95,k)}
 if(t>=GREEN+.1){const e=GP(0).add(v(-.02,.05,0)),k=eio((t-GREEN-.1)/.3);P=arc(v(0,0,.75),e,k,.5);if(t>SL0){const s=eio((t-SL0)/(SL1-SL0)),b=s-.5*eio((t-COL+.1)/.5);P=GP(b).add(v(0,.05,0));const d=GP(Math.min(1,b+.02)).sub(GP(Math.max(0,b-.02)));rz=Math.atan2(-d.y,-d.x)*.9}sc=mix(.95,.8,k)}
 return{P,rz,sc}}
const CK=[[0,-1.95,1.35,1010,300],[.6,-1.95,1.35,1010,300]];
function camT(t){const a=ant(t),f=[a.P.x*.8,a.P.y+.55,1000,265];const intro=[-1.75,1.55,1000,305],wide=[0,4.55,975,101],two=[0,1.55,1040,226],fin=[0,1.55,980,206];let c=t<GO?intro:to3(intro,f,eio((t-GO)/.45));
 c=to3(c,wide,eio((t-4.62)/.75));c=to3(c,two,eio((t-7.35)/.8));return to3(c,fin,eio((t-END+.1)/.5))}
function sway(t){return ss(COL+.1,COL+.4,t)*(1-ss(12.5,12.9,t))}
function lP(t){const P=ID(t,1),lo=(x,y,z)=>[(x-LX)/PS,y/PS,z/PS];const w=Math.sin((t-COL)*7.5)*sway(t);
 P.hr=lo(-.5,1.42,.85);P.hl=lo(-1.85,1.15,.45);P.f=F({mouth:-.3,lx:.1,ly:-.2+.2*Math.sin(t*5),up:.8,brow:-.25});P.head=[.05,-.05,.03];
 {const k=ss(.35,.5,t);P.hr=to3(P.hr,lo(-.75,1.05,.55),k);if(t>.4){P.f=F({mouth:.9,lx:-.7,ly:.1,up:.7,blink:bl(t,.2)});P.head=[0,-.4,0]}P.hl=to3(P.hl,lo(-2.1,2.1,.4),ss(GO-.05,GO+.2,t)*(1-ss(2,2.3,t)))}
 if(t>1.6&&t<ARR){P.f=F({mouth:.5,lx:.1,ly:.9,up:1});P.head=[-.3,.05,0];P.hl=lo(-1.9,1.1,.4)}
 if(t>=ARR&&t<ASK-.12){P.f=t<LOOK?F({oh:t<ARR+.5?.8:0,mouth:.1,lx:.5,ly:-.7,up:1.05,big:1.2}):F({mouth:-.05,lx:1,ly:.1,up:.9,big:1.12,blink:Math.abs(t-7.1)<.06||Math.abs(t-7.32)<.06?.1:1});P.head=t<LOOK?[.15,.35,0]:[0,.75,0]}
 if(t>=ASK-.12){P.head=[-.02,.6,0];P.f=F({oh:t<ASK+.85&&Math.sin(t*22)>-.35?.7:0,mouth:.4,lx:.9,ly:.05,up:.95,big:1.05,blink:bl(t,.2)});P.hr=to3(P.hr,lo(-.55,1.95,.75),ss(ASK-.1,ASK+.12,t)*(1-ss(GREEN-.1,GREEN+.1,t)))}
 if(t>GREEN)P.f=F({mouth:1,lx:.7,ly:-.1,up:.9,big:1.1});P.hl=to3(P.hl,lo(-1.55,1.15,.95),ss(SL0-.1,SL0+.2,t));P.hr=to3(P.hr,lo(-.78,1.25,1.1),ss(SL0-.1,SL0+.2,t));
 if(t>ON){const k=ss(ON,ON+.25,t)*(1-ss(12.6,12.95,t));P.hl=to3(P.hl,lo(-1.95,2.65+.12*w,.5),k);P.hr=to3(P.hr,lo(-.55,2.65-.12*w,.5),k);P.head=[-.05,.1,.07*w];P.roll=.06*w;P.f=F({mouth:1,lx:.1,up:.7,blink:bl(t,.2)});const e=ss(12.6,12.95,t);P.hl=to3(P.hl,lo(-1.85,1.05,.45),e);P.hr=to3(P.hr,lo(-.72,1.62,.95),e);if(t>12.8){P.head=[.02,.35,0];P.f=F({mouth:1,lx:.8,ly:-.1,up:.75,blink:bl(t,.2)})}}
 P.hit=.4*Math.max(0,bump(t,ARR,.4));return{P,pos:[LX,0,0]}}
function rP(t){const P=ID(t,2),lo=(x,y,z)=>[(x-RX)/PS,y/PS,z/PS];const w=Math.sin((t-COL)*7.5+.6)*sway(t);P.hl=lo(.72,1.02,.62);P.hr=lo(1.68,1.02,.62);P.f=F({mouth:.6,lx:.1,ly:.8,up:.9,blink:bl(t,1)});P.head=[-.25,-.05,0];
 if(t>JMP&&t<ARR)P.f=F({oh:.6,ly:1,up:1.1,big:1.2});
 if(t>=ARR&&t<ASK-.12){P.f=t<LOOK+.15?F({oh:t<ARR+.45?.8:0,mouth:.1,lx:-.5,ly:-.7,up:1.05,big:1.2}):F({mouth:-.05,lx:-1,ly:.1,up:.9,big:1.12,blink:Math.abs(t-7.2)<.06?.1:1});P.head=t<LOOK+.15?[.15,-.35,0]:[0,-.75,0]}
 if(t>=ASK-.12){P.head=[0,-.6,0];P.f=t<YES-.15?F({mouth:.1,lx:-.9,up:1.05,big:1.2}):F({mouth:1,oh:t<YES+.3&&Math.sin(t*24)>0?.7:0,lx:-.8,up:.8,blink:bl(t,1)});P.hl=to3(P.hl,lo(1.05,1.5,.62),ss(YES-.15,YES,t)*(1-ss(GREEN,GREEN+.15,t)))}
 if(t>COL-.1){P.head=[-.05,-.15,.07*w];P.roll=.06*w;P.f=F({mouth:1,lx:-.3,up:.7,blink:bl(t,1)});if(t>12.8){P.head=[.02,-.35,0];P.f=F({mouth:1,lx:-.8,ly:-.1,up:.75,blink:bl(t,1)})}}
 P.hit=.4*Math.max(0,bump(t,ARR,.4));return{P,pos:[RX,0,0]}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],Q=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);return o};
const hg=v(0,0,0);
function pose(t){di=0;DU.forEach(o=>o.visible=false);const l=sm(lP,t),r=sm(rP,t);L.g.position.set(...l.pos);R.g.position.set(...r.pos);L.set(l.P);R.set(r.P);
 BX.position.set(RX,.72+.03*Math.sin(t*3),.62);BX.rotation.z=r.P.roll*.6;
 // Antrag
 const a=ant(t),b=ant(Math.max(0,t-.02));AN.position.copy(a.P);AN.rotation.z=a.rz;AN.scale.setScalar(a.sc);let s=0;ST.forEach((q,i)=>s+=[.4,.5,.62][i]*Math.max(0,bump(t,q,.4)));s+=.35*Math.max(0,bump(t,ARR,.4))+.14*Math.max(0,bump(t,HAT,.4));AB.scale.set(1+.55*s,1-s,1+.3*s);
 WHL.forEach(o=>o.rotation.z=-t*20);const mv=t>GO&&t<JMP&&!ST.some(q=>t>q-.2&&t<q+.3),n=ST.filter(q=>t>q).length,stun=ST.some(q=>t>=q&&t<q+.3);MK.forEach((o,i)=>{const k=t>ST[i]?1:0;o.visible=!!k;o.scale.setScalar(1+.5*Math.max(0,bump(t,ST[i],.3)))});
 const dz=n>=2&&t<LOOK;aface(t<GO?F({mouth:1,lx:.2,ly:.3,up:.8}):t>JMP&&t<ARR+.1?F({oh:1,big:1.2,up:.9}):stun?F({blink:.12,mouth:-.3,up:.2,brow:.35}):t<JMP?(ST.some(q=>t>q-.24&&t<q)?F({oh:.8,ly:1,up:1,big:1.25}):n<2?F({mouth:1,oh:.5+.3*Math.sin(t*20),lx:.4,up:.9}):F({mouth:-.4,lx:Math.sin(t*14),ly:Math.cos(t*14),up:.6,brow:-.3})):t<LOOK?F({mouth:-.2,lx:.8*Math.sin(t*12),ly:.8*Math.cos(t*12),up:.7,brow:-.3}):t<ASK-.1?F({mouth:-.1,lx:t<6.75?-.9:t<7.2?.9:0,ly:.3,up:.8,brow:-.25,blink:t>7.2?.45:1}):t<GREEN?F({mouth:.2,lx:t<YES-.1?-.9:.9,ly:.4,up:.9}):F({mouth:1,lx:t>HAT+.1&&t<HAT+.7?0:-.2,ly:t>HAT+.1&&t<HAT+.7?.9:.1,up:.8,blink:bl(t,.7)}));
 {const up=mv||t>GREEN+.1&&t<SL1?1:0,z=Math.sin(t*22)*.08,pt=ss(6.7,6.85,t)*(1-ss(ASK-.1,ASK+.1,t));let hl=v(-.72,mix(.55,1.5+z,up),.15),hr=v(.72,mix(.55,1.5-z,up),.15);hr.lerp(v(1.0,.95,.2),pt);if(t<GO){hl=v(-.72,1.3+z,.15);hr=v(.27,.5,.28)}aL.set(v(-.48,.8,0),hl,.42,.42,v(-1,-.4,0));aR.set(v(.48,.8,0),hr,.42,.42,v(1,-.4,0))}
 {const k=back((t-ST[1]-.02)/.3)*(t>ST[1]?.55:0)+.45*back((t-ST[2]-.02)/.3)*(t>ST[2]?1:0);BE.visible=k>.02;BE.scale.set(Math.max(.01,Math.min(1,k*1.5)),Math.max(.01,k),1);BE.rotation.z=.08*Math.sin(t*8)}
 // Stempel
 SM.forEach((o,i)=>{const q=ST[i],[X,Y]=SP[i],top=Y+1.95+.3*i;let y=top;if(t>q-.16)y=t<q?mix(top,Y+.55,Math.pow((t-q+.16)/.16,2)):mix(Y+.55,top,eio((t-q-.1)/.3))+(i>0?6*eio((t-q-.3)/.5):0);o.g.position.set(X,y,-.75);o.g.rotation.z=0;o.b.scale.set(SK[i]*(1+.12*Math.max(0,bump(t,q,.3))),SK[i]*(1-.15*Math.max(0,bump(t,q,.3))),SK[i]);o.f(t<q-.3?F({mouth:-.2,ly:-.8,up:.5,brow:.3}):t<q+.3?F({mouth:.2,ly:-.5,up:.3,brow:.5}):t<COL?F({mouth:.7,ly:-.6,up:.5,brow:.2}):F({mouth:-.2,blink:.15,up:.3}));
  if(t>COL){const u=t-COL-.08-.13*i,ex=[-2.75,2.75,0][i],yl=Math.max(0,y-6*Math.max(0,u)*Math.max(0,u));const T=Math.sqrt(y/6),k=cl(u/T);o.g.position.set(mix(X,ex,eio(k)),yl,mix(-.75,-1.75,k));const sq=u>T?.2*Math.exp(-(u-T)*7)*Math.cos((u-T)*17):0;o.b.scale.set(SK[i]*(1+sq*.5),SK[i]*(1-sq),SK[i]);dust(t,COL+.08+.13*i+T,ex,0,-1.2,8,.2,1.2)}});
 // Strecke fällt
 SG.forEach((o,i)=>{const u=t-COL-.35*o.r;if(u<=0){o.g.position.copy(o.p);o.g.rotation.set(0,0,o.an);const h=t>GREEN?.012*Math.sin(t*60+i)*ss(GREEN,COL,t):0;o.g.position.y+=h;return}const T=Math.sqrt((o.p.y)/6),k=cl(u/T),y=Math.max(.06,o.p.y-6*u*u);const bo=u>T?.35*Math.exp(-(u-T)*5)*Math.abs(Math.sin((u-T)*11)):0;o.g.position.set(o.p.x+(o.q-.5)*1.6*k,y+bo+.16*Math.floor(o.r*3)*k,-.9-1.0*o.q*k);o.g.rotation.set((o.q-.5)*2*k,(o.r-.5)*3*k,o.an*(1-k)+(o.q-.5)*.4*k)});
 PO.forEach((g,i)=>{const k=ss(COL+.1+.05*i,COL+.55+.05*i,t);g.rotation.x=-1.5*k*k;g.visible=k<.98});
 // Handschuhe
 L.g.updateWorldMatrix(true,true);const HR=L.HR.getWorldPosition(v(0,0,0)),HL=L.HL.getWorldPosition(v(0,0,0));AN.updateWorldMatrix(true,true);
 OG.visible=t<ON;OG.position.copy(HR).add(v(0,.1,.1));OG.scale.setScalar(mix(1.45,.95,ss(.4,.55,t)));OG.rotation.z=-.15+.1*Math.sin(t*8)*(t<.4?1:0);FIN.position.set(-.04,.04,.13+.02*Math.sin(t*16));FIN.rotation.set(1.1+.35*Math.sin(t*14),0,.3*Math.sin(t*11));
 NG.forEach((g,i)=>{const s=i?1:-1;g.visible=t>GREEN;if(!g.visible)return;const bx=v(RX+.28*s,1.36,.62),on=AN.localToWorld(v(.18*s,1.5,.08)),hd=(i?HR:HL).clone().add(v(0,.08,.05));let p=arc(bx,on,cl((t-GREEN)/.35),.45);p=arc(p,hd,cl((t-SL1+.1)/.25),.25);if(t<GREEN+.0)p=bx;g.position.copy(p);const k=cl((t-SL1+.1)/.25);g.rotation.set(0,i?0:Math.PI*k,t>ON?-s*.12:-s*.15+6.28*k);g.scale.setScalar(mix(1,1.12,k)*(1+.35*Math.max(0,bump(t,ON,.4))))});
 L.HL.visible=t<ON;L.HR.visible=t<.0;
 // grünes Gleis
 GT.visible=t>GREEN-.05;GS.forEach((g,i)=>{const k=back((t-GREEN-.012*i)/.22)*(t>GREEN+.012*i?1:0);g.visible=k>.02;g.scale.setScalar(Math.max(.01,k))});
 // Schwelle als Hut
 HATG.visible=t>HAT-.55;{const e=AN.localToWorld(v(0,1.36,.02)),u=cl((t-HAT+.4)/.4);HATG.position.set(e.x,t<HAT?mix(e.y+3.6,e.y,u*u):e.y,e.z);HATG.rotation.z=t<HAT?3*(1-u):.12+.2*Math.exp(-(t-HAT)*5)*Math.sin((t-HAT)*22)}
 dust(t,GO+.02,-2.5,.9,-.6,8,.14,.7);ST.forEach((q,i)=>dust(t,q+.01,SP[i][0],SP[i][1],-.3,14,.16+.06*i,1.1+.35*i));dust(t,ARR,0,0,.8,12,.17,1.0);for(let i=0;i<6;i++)dust(t,COL+.75+.07*i,-2.2+.9*i,0,-1.3,7,.24,.9,.7)}
const HATG=mkG();{box(M(WH,{emissive:0xffffff,emissiveIntensity:.15}),HATG,.95,.13,.4,0,.06,0,.04)}
function camSet(t){const T=[-.08,-.04,0,.04,.08].map(d=>camT(Math.max(0,t+d))),c=[0,1,2,3].map(i=>T.reduce((s,q)=>s+q[i],0)/5);const[X,Y,py,pp]=c,d=H/(2*Math.tan(Math.PI/12)*pp),cy=Y+(py-960)/pp,yw=.05*Math.sin(t*.7),pt=.05;const sh=[[ST[0],.05],[ST[1],.09],[ST[2],.16],[ARR,.06],[COL+.75,.09],[HAT,.02]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);cam.position.set(X+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d).add(s1);cam.lookAt(v(X,cy,0).add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=BG;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0);y.fillStyle=BG;y.fillRect(0,0,W,498)}
const TX=[[0,5.12,['Neue Handschuhe?','Drei Unterschriften.'],104],[5.2,8.12,['Zuständig:','die Person daneben.'],98],[8.2,11.12,['«Wer darf das','entscheiden?»'],116],[END,99,['Frag das heute','zuerst.'],116]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,72,336+j*fs*1.05+(1-k)*30));x.globalAlpha=1});
 const k=t>12.35?back((t-12.35)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,58);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-392,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(320,0);x.lineTo(388,0);x.moveTo(366,-21);x.lineTo(388,0);x.lineTo(366,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
