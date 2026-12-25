import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t173 Wer giesst eigentlich dich?: auf dem Kopf der Hauswartin wächst eine Blume, die bei jedem Giessen für andere welkt; auf ihre Bitte giessen die Pflanzen zurück. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t167, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1437',WH='#FFFFFF',GR='#35E06A',AP=0xffa566,CM=0xffe3c7,YE=0xffcb3d,BL=0x4f6bff,BD=0x2a4bff,VI=0x7a4bf0,OR=0xff8a4c,PK='#D42A7C',PL='#FFC6DE',S1=0x33205e,S2=0x4d5f78,S3=0xa9bcd0;
const L1=.5,W1=.85,G1=1.25,L2=2.0,W2=2.3,G2=2.75,L3=3.5,W3=3.85,G3=4.5,BURP=5.15,DRIP=6.05,ASK=7.0,REAL=7.45,J1=8.0,J2=8.3,J3=8.65,BLOOM=8.95,END=10.3,THIRST=12.85,HELP=13.35;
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


const PS=.66,HX=0;
// Boden
{const fl=M(CM,{roughness:.95});box(fl,scene,40,12,19,0,-6,6.3,.02)}
const sun=null;
// Kette aus Zylindern für Stiele
function chain(n,r,m,p){const g=mkG(p),c=[],k=[];for(let i=0;i<n;i++){c.push(mesh(CYL,m,g));k.push(mesh(SPH,m,g))}return{g,set(P,s=1){for(let i=0;i<n;i++){const a=P[i],b=P[i+1],d=b.clone().sub(a),l=d.length()||.001;c[i].position.copy(a).addScaledVector(d,.5);c[i].quaternion.setFromUnitVectors(UP,d.divideScalar(l));c[i].scale.set(r*s,l,r*s);k[i].position.copy(b);k[i].scale.setScalar(r*s)}}}}
const bend=(o,L,A,n,z=0,sway=0)=>{const P=[o.clone()];let p=o.clone(),a=sway;for(let i=0;i<n;i++){a=sway+A*Math.pow((i+1)/n,1.15);p=p.clone().add(v(-Math.sin(a)*L/n,Math.cos(a)*L/n,z*L/n));P.push(p)}return{P,a}};
const numTex=n=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle=NB;q.font='800 104px Inter';q.textAlign='center';q.fillText(n,64,101);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshBasicMaterial({map:t,transparent:true})};
function pot(p,c,r,h,n){const g=mkG(p),m=M(c);const b=mesh(new THREE.CylinderGeometry(r,r*.74,h,36),m,g);b.position.y=h/2;const k=mesh(new THREE.CylinderGeometry(r*1.13,r*1.1,h*.26,36),m,g);k.position.y=h*.92;const e=mesh(new THREE.CylinderGeometry(r*1.0,r*1.0,.04,30),M(S1),g);e.position.y=h*1.045;
 const d=mkG(g);const w=mesh(new THREE.CylinderGeometry(r*.46,r*.46,.05,36),M(WH,{emissive:0xffffff,emissiveIntensity:.3}),d);w.rotation.x=Math.PI/2;const f=new THREE.Mesh(new THREE.PlaneGeometry(r*.72,r*.72),numTex(n));f.position.z=.03;d.add(f);d.position.set(0,h*.42,r*.93);d.rotation.x=-.12;return{g,d,h}}
// Pflanze 1 Tulpe, Pflanze 2 Margerite
function plant(k){const g=mkG(),sq=mkG(g),P=pot(sq,k==1?OR:YE,k==1?.44:.5,k==1?.52:.6,''+k),ms=M(BD),st=chain(9,.065,ms,sq),hd=mkG(sq),mh=M(k==1?VI:BL);
 if(k==1){sph(mh,hd,[.46,.44,.42],[0,0,0]);for(let i=0;i<5;i++){const a=i/5*6.283+.3,c=sph(mh,hd,[.17,.3,.14],[Math.sin(a)*.29,.3,Math.cos(a)*.24]);c.rotation.z=-Math.sin(a)*.25}}
 else{sph(mh,hd,[.42,.42,.3],[0,0,0]);const mp=M(WH,{emissive:0xffffff,emissiveIntensity:.12});for(let i=0;i<11;i++){const a=i/11*6.283,c=sph(mp,hd,[.15,.26,.08],[Math.sin(a)*.52,Math.cos(a)*.52,-.06]);c.rotation.z=-a}}
 const fc=mkG(hd),f=face(fc,k==1?.4:.27,.17,.115,.05);const lv=[-1,1].map(s=>{const q=mkG(sq),l=sph(ms,q,[.34,.12,.07],[s*.32,0,0]);return q});
 return{g,sq,P,hd,set(o){const n=mix(.42,k==1?1.0:1.15,o.g),y0=P.h;const b=bend(v(0,y0,0),n,o.a||0,9);st.set(b.P,mix(.8,1.15,o.g));hd.position.copy(b.P[9]).add(v(0,.24*mix(.8,1.25,o.g),.03));hd.rotation.set(o.nod||0,o.turn||0,(o.a||0)*.5+(o.roll||0));hd.scale.setScalar(mix(.82,1.28,o.g)*(1+(o.puff||0)));
  lv.forEach((q,i)=>{const s=i?1:-1;q.position.copy(b.P[4]);q.rotation.z=s*mix(-.55,.45,o.g)+s*(o.wave||0);q.scale.setScalar(mix(.75,1.15,o.g))});f(o.f);P.d.scale.setScalar(Math.max(.001,o.num))}}}
// Venusfliegenfalle
const TE=[];function trap(){const g=mkG(),sq=mkG(g),P=pot(sq,OR,.72,.82,'3'),ms=M(BD),st=chain(12,.15,ms,sq),hd=mkG(sq),mo=M(VI),mi=M(OR,{side:THREE.DoubleSide,emissive:OR,emissiveIntensity:.15}),tm=M(WH,{emissive:0xffffff,emissiveIntensity:.2});
 const jaw=s=>{const j=mkG(hd);j.position.set(0,0,-.42);const h=mkG(j);h.position.z=.62;const o=mesh(new THREE.SphereGeometry(.72,36,18,0,7,0,Math.PI/2),mo,h);o.scale.set(1.0,.72*s,1);if(s<0)mo.side=THREE.DoubleSide;const i=mesh(new THREE.CircleGeometry(.68,36),mi,h);i.rotation.x=Math.PI/2;i.position.y=.02*s;for(let q=0;q<11;q++){const a=-1.75+q*.35,c=mesh(new THREE.ConeGeometry(.075,.24,10),tm,h);c.position.set(Math.sin(a)*.66,-.1*s,Math.cos(a)*.66);TE.push([c,s]);if(s>0)c.rotation.x=Math.PI}return j};
 const up=jaw(1),dn=jaw(-1);const fg=mkG(up);fg.position.set(0,.42,.72);const f=face(fg,.2,.24,.19,.1),mm=fg.children.slice(-2);const lv=[-1,1].map(s=>{const q=mkG(sq);sph(ms,q,[.55,.18,.1],[s*.52,0,0]);const e=sph(ms,q,[.2,.2,.1],[s*1.02,.05,0]);return q});
 return{g,sq,hd,set(o){const b=bend(v(0,P.h,0),mix(1.15,1.55,o.g),o.a,12);st.set(b.P,mix(.85,1.15,o.g));hd.position.copy(b.P[12]).add(v(-.1,.22,.1));hd.rotation.set(o.nod||0,o.turn,o.roll||0);hd.scale.setScalar(mix(.85,1.15,o.g)*(1+(o.puff||0)));up.rotation.x=-o.open*.85;TE.forEach(([c,s])=>{const k=cl(.12+o.open*3,.12,1);c.scale.set(1,k,1);c.position.y=-.1*s*k});dn.rotation.x=o.open*.42;lv.forEach((q,i)=>{const s=i?1:-1;q.position.copy(b.P[3]);q.rotation.z=s*(o.wave??.3);q.scale.setScalar(mix(.7,1,o.g))});f({...o.f,up:(o.f.up||0)*.7-.85});mm.forEach(q=>q.visible=false);P.d.scale.setScalar(Math.max(.001,o.num))},mouth(){return hd.localToWorld(v(0,0,.55))}}}
const PA=plant(1),PB=plant(2),FT=trap();
// Person
const A=mkMan({shirt:YE,trim:YE,pants:BL,hair:S1,shoe:0xffffff,bun:0});A.g.scale.setScalar(PS);
{const m=M(BL);box(m,A.ap,.7,.66,.2,0,.66,.62,.06).rotation.x=-.08;box(M(WH),A.ap,.32,.2,.08,0,.76,.73,.03).rotation.x=-.08;for(const s of[-1,1]){const q=box(m,A.ap,.12,.62,.08,s*.27,1.16,.53,.03);q.rotation.x=-.5}}
// Blume auf dem Kopf
const FM=M(BD),FS=chain(14,.055,FM,scene),FH=mkG(),FP=M(YE,{emissive:YE,emissiveIntensity:.1}),FC=M(WH,{emissive:0xffffff,emissiveIntensity:.1}),PET=[];
for(let i=0;i<8;i++){const q=mkG(FH);q.rotation.z=-i/8*6.283;sph(FP,q,[.155,.235,.07],[0,.34,-.04]);PET.push(q)}sph(FC,FH,[.27,.27,.17],[0,0,0]);const ffc=mkG(FH),ff=face(ffc,.15,.1,.07,.03);
const LF=[-1,1].map(s=>{const q=mkG();sph(FM,q,[.19,.075,.05],[s*.18,0,0]);return q});
const FPT=[...Array(8)].map(()=>{const o=mesh(SPH,FP);o.scale.set(.1,.16,.045);return o});
// Giesskanne
const CAN=mkG(),CC=mkG(CAN);{const m=M(WH,{roughness:.4}),d=M(BD);const b=mesh(new THREE.CylinderGeometry(.3,.34,.5,36),m,CC);const r=mesh(new THREE.TorusGeometry(.31,.04,10,34),d,CC);r.rotation.x=Math.PI/2;r.position.y=.25;const s=mesh(new THREE.CylinderGeometry(.055,.085,.68,18),m,CC);s.position.set(.52,.1,0);s.rotation.z=-.95;const h=mesh(new THREE.CylinderGeometry(.17,.07,.13,24),d,CC);h.position.set(.82,.32,0);h.rotation.z=-.95;const q=mesh(new THREE.TorusGeometry(.24,.045,10,30,Math.PI),d,CC);q.position.set(-.02,.25,0);const q2=mesh(new THREE.TorusGeometry(.19,.045,10,30,Math.PI),d,CC);q2.position.set(-.3,.02,0);q2.rotation.z=Math.PI/2}
const WM=M(0x4f8bff,{roughness:.15,emissive:0x4f6bff,emissiveIntensity:.35});
const DR=[...Array(260)].map(()=>{const o=mesh(SPH,WM);o.castShadow=false;o.visible=false;return o});let di=0;
const drop=(p,s,vel)=>{if(di>=260)return;const o=DR[di++];o.visible=true;o.position.copy(p);if(vel){o.quaternion.setFromUnitVectors(UP,vel.clone().normalize());o.scale.set(s,s*1.8,s)}else{o.quaternion.identity();o.scale.setScalar(s)}};
const CL=[...Array(14)].map(()=>{const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.2}));o.castShadow=false;return o});
// Strahl von a nach b mit Bogenhöhe h, aktiv t0..t1
function jet(t,t0,t1,a,b,h,n,s,T=.42){for(let i=0;i<n;i++){const ph=((t-t0)/T+i/n)%1,born=t-ph*T;if(born<t0||born>t1||t<t0)continue;const p=arc(a,b,ph,h);p.x+=.05*Math.sin(i*7);p.z+=.05*Math.cos(i*5);const q=arc(a,b,Math.min(1,ph+.03),h).sub(arc(a,b,ph,h));drop(p,s*(.7+.6*hash(i,2)),q)}}
function splash(t,t0,p,n,s,w,up,d=.7){const u=t-t0;if(u<0||u>d)return;for(let i=0;i<n;i++){const a=hash(i,t0)*6.283,r=w*(.4+.8*hash(i,3));drop(v(p.x+Math.cos(a)*r*u*2,Math.max(.03,p.y+up*(.5+hash(i,5))*u*3.4-6*u*u),p.z+Math.sin(a)*r*u*1.1),s*(.5+hash(i,7))*(1-ss(d*.55,d,u)))}}
// Zustand der Kopfblume: d hängt (0..1), L Länge, k Grösse, gr Grün
const kick=(t,t0,a,f=13,d=4)=>t<t0?0:a*Math.exp(-(t-t0)*d)*Math.sin((t-t0)*f);
function flo(t){const w1=back((t-G1+.1)/.45)*(t>G1-.1?1:0),w2=back((t-G2+.1)/.45)*(t>G2-.1?1:0),w3=back((t-G3+.1)/.6)*(t>G3-.1?1:0);let d=.26*w1+.28*w2+.3*w3+.05*(t>BURP?back((t-BURP)/.4):0);const up=t<J1+.3?0:.25*eo((t-J1-.3)/.3)+.2*eo((t-J2-.35)/.3)+.55*back((t-BLOOM)/.55)*(t>BLOOM?1:0);d*=1-up;
 let a=d*3.25+kick(t,L1,.12)+kick(t,L2,.2)+kick(t,L3,.45)+kick(t,BURP,.5)+kick(t,ASK,-.15)+.05*Math.sin(t*3.1);if(t>BLOOM)a+=.09*Math.sin((t-BLOOM)*6.8)*ss(BLOOM+.5,BLOOM+.9,t);
 return{d,a,L:mix(mix(.72,1.12,cl(d/.8)),.72,ss(BLOOM,BLOOM+.3,t)),k:mix(1,.86,cl(d))*mix(1,1.6,back((t-BLOOM)/.5)*(t>BLOOM?1:0)),gr:ss(BLOOM-.05,BLOOM+.1,t)}}
const HOLD=[.95,1.42,.62];
// Kanne: Ort, Richtung (1 rechts, -1 links), Neigung
function can(t){let p=[.55,1.2,.78],di=1,ti=0;
 const to=(q,a,b,k0=.22)=>{const k=eio((t-a)/k0)*(1-eio((t-b)/k0));p=to3(p,q,k)};
 to([.62,1.62,.7],W1-.25,W1+.65);ti+=.95*(eio((t-W1+.1)/.18)-eio((t-W1-.55)/.18));
 di=mix(1,-1,eio((t-1.72)/.24))+2*eio((t-3.35)/.24);p[0]*=di;
 {const k=eio((t-W2+.25)/.22)*(1-eio((t-W2-.7)/.22));p=to3(p,[-.62,1.7,.7],k);ti+=.95*(eio((t-W2+.1)/.18)-eio((t-W2-.6)/.18))}
 {const k=eio((t-W3+.25)/.25)*(1-eio((t-4.85)/.25));p=to3(p,[.42,2.0+.07*Math.sin(t*34)*ss(4.2,4.4,t),.78],k);ti+=1.0*(eio((t-W3+.1)/.18)-eio((t-4.8)/.18))+.45*(ss(4.2,4.35,t)*(1-ss(4.75,4.85,t)))}
 {const k=eio((t-5.6)/.25)*(1-eio((t-6.75)/.25));p=to3(p,[.62,1.5,.8],k);ti+=1.9*(eio((t-5.65)/.3)-eio((t-6.75)/.25))+.12*Math.sin(t*30)*ss(5.9,5.95,t)*(1-ss(6.05,6.1,t))}
 const dn=eio((t-ASK+.15)/.3);p=to3(p,[.72,.88,.62],dn);const st=eio((t-BLOOM-.3)/.35);p=to3(p,[.98,.27,.95],st);return{p:v(...p),di,ti,dn,st}}
const sway=t=>{const e=ss(BLOOM+.5,BLOOM+.9,t)*(1-ss(12.5,12.9,t));return e};
function aP(t){const P=ID(t,1),c=can(t),q=c.p,lo=(x,y,z)=>[(x-HX)/PS,y/PS,z/PS],dx=c.di;
 P.hl=lo(q.x-.3*Math.sign(dx)*Math.abs(dx)-(dx<0?-.0:0)+(dx<0?-.0:0),q.y+.05,q.z+.02);P.hr=lo(q.x+.05,q.y-.2,q.z+.12);if(dx<0){const s=P.hl;P.hl=P.hr;P.hr=s}
 const look=t<1.7?1:t<3.3?-1:1;P.head=[0,.28*look,0];P.f=F({mouth:1,lx:.75*look,ly:.05,up:.7,blink:bl(t,.3)});if(t<.45)P.f=F({mouth:1,lx:.2,ly:.1,up:.7});
 if(t>L2-.35&&t<W2)P.f=F({oh:.55,lx:-.8,up:.9,big:1.1});
 if(t>W1&&t<1.7)P.f=F({mouth:.9,lx:.8,ly:-.1,up:.6,blink:bl(t,.3)});if(t>W2&&t<L3-.2)P.f=F({mouth:.35,lx:-.8,up:.75,brow:-.12,blink:bl(t,.3)});
 if(t>=L3-.2&&t<W3+.05){P.f=F({oh:1,lx:.8,ly:.4,up:1.1,big:1.3})}
 if(t>=W3+.05&&t<BURP){P.f=F({mouth:-.25,lx:.8,ly:.5,up:.95,brow:-.3,big:1.12});P.head=[-.12,.35,0];P.lean=-.06}
 if(t>=BURP&&t<5.6){P.f=F({mouth:-.1,blink:.12,up:.2,brow:.2});P.head=[-.1,-.25,.12];P.lean=-.12}
 if(t>=5.6&&t<ASK-.12){const lk=t<6.5;P.f=lk?F({mouth:-.2,lx:.6,ly:-.75,up:.75,brow:-.3,blink:bl(t,.9)}):F({mouth:-.35,lx:-1,ly:.35,up:.95,brow:-.35,big:1.12});P.head=lk?[.12,.2,0]:[0,-.3,0];P.hip-=.04}
 const an=ss(ASK-.1,ASK+.15,t);
 if(t>=ASK-.12&&t<J1+.2){P.f=F({oh:t<ASK+.95&&Math.sin(t*22)>-.35?.7:0,mouth:.35,lx:.7,ly:.2,up:.95,brow:-.15,big:1.1,blink:bl(t,.5)});P.head=[-.03,.25,0]}
 P.hl=to3(P.hl,[-1.05,3.0+.1*Math.sin(t*9)*an,.7],an*(1-ss(J1+.1,J1+.35,t)));if(c.dn>0){P.hr=to3(P.hr,lo(q.x-.02,q.y+.5,q.z),c.dn*(1-c.st));P.hl=to3(P.hl,[-.95,1.75,.6],ss(J1+.1,J1+.35,t))}
 if(t>=J1+.2&&t<BLOOM+.45){P.f=F({blink:.12,mouth:.9,up:.5,brow:-.1});P.head=[.1,0,.05*Math.sin(t*20)];const k=ss(J1+.2,J1+.4,t);P.hl=to3(P.hl,[-1.15,2.6,.6],k);if(t>J3)P.hr=to3(P.hr,[1.15,2.6,.6],c.st)}
 P.hit=.55*Math.max(0,bump(t,J3+.42,.4))+.7*Math.max(0,bump(t,L3,.4));
 if(t>=BLOOM+.45){const e=sway(t),w=Math.sin((t-BLOOM)*6.8);P.roll=.06*w*e;P.head=[-.05,.0,.07*w*e];P.hip-=.05*Math.abs(w)*e;P.f=F({mouth:1,lx:.15,ly:.5*(t<10?1:0),up:.75,blink:t<10?.35:bl(t,.3)});const u=ss(BLOOM+.45,BLOOM+.7,t)*(1-ss(10.6,10.95,t));P.hl=[-.8,1.62,.62];P.hr=[.8,1.62,.62];P.hl=to3(P.hl,[-1.15,3.35+.15*w,.45],u);P.hr=to3(P.hr,[1.15,3.35-.15*w,.45],u)}
 {const k=ss(THIRST+.2,THIRST+.4,t)*(1-ss(HELP+.45,HELP+.7,t));if(k>0){P.hr=to3(P.hr,[1.35,2.75,.7],k)}if(t>THIRST+.05){P.f=t<HELP+.3?F({mouth:.6,lx:.9,ly:t<THIRST+.25?-.4:.6,up:.95}):F({mouth:1,lx:.8,ly:-.1,up:.7,blink:bl(t,.3)});P.head=[0,.32,0]}
  const f=ss(HELP+.75,HELP+1.0,t);if(f>0){P.hl=to3(P.hl,[.32,2.0,1.02],f);P.hr=to3(P.hr,[-.32,1.86,1.1],f)}}
 const hop=t>L3&&t<L3+.32?hopv((t-L3)/.32,.28):0;return{P,pos:[HX,hop,0]}}
// Hüpfen der Töpfe: Ort und Stauchung
function hop(t,K){let x=K[0][1],y=0,sq=0;for(let i=1;i<K.length;i++){const[a,x0]=K[i-1],[b,x1,h]=K[i];if(t>=a&&t<b){const u=(t-a)/(b-a);x=mix(x0,x1,u);y=hopv(u,h)}else if(t>=b)x=x1;sq+=.16*Math.max(0,bump(t,b,.35))}return{x,y,sq}}
const sq=(o,k)=>o.sq.scale.set(1+.6*k,1-k,1+.6*k);
const grow=(t,g)=>t<g-.05?0:back((t-g+.05)/.5);
const fr=(t,o)=>F({mouth:1,up:.6,blink:bl(t,o)});
function plants(t){const h1=hop(t,[[-.22,2.75],[.06,2.35,.5],[L1,1.7,.75],[L3,1.7,0],[L3+.38,1.98,.7]]),d=eio((t-L3)/.38),dn=sway(t),w=(o)=>Math.sin((t-BLOOM)*6.8+o)*dn;
 PA.g.position.set(h1.x,h1.y,mix(.25,.95,d));PA.g.scale.setScalar(.95);sq(PA,h1.sq+.1*Math.max(0,bump(t,G1,.3)));
 {const g=grow(t,G1),th=t<W1+.15||(t>THIRST&&t<HELP+.35);let f=th?F({oh:1.0+.25*Math.sin(t*16),lx:-.7,ly:.35,up:1,big:1.15,brow:-.25}):t<W1+.7?F({oh:.9,blink:.12,up:.5}):fr(t,.4);let a=.12*(1-g)+.05*Math.sin(t*3),nod=0,puff=.12*Math.sin(t*30)*(t>W1+.1&&t<W1+.65?.4:0),wv=.12*Math.sin(t*5);
  if(t>L3-.05&&t<ASK){f=F({oh:t<L3+.6?.9:0,mouth:t<BURP?.4:-.1,lx:-.5,ly:.5,up:1,big:1.25});a=t<BURP+.4?-.15:.05}if(t>=REAL-.4&&t<J1-.15){f=t<REAL?F({mouth:.3,lx:-.9,ly:.2,up:.8}):t<REAL+.28?F({oh:.9,lx:-.9,ly:.3,up:1.2,big:1.4}):F({mouth:-.35,lx:-.9,ly:.1,up:.85,brow:-.4})}
  if(t>=J1-.15&&t<9.3){f=F({oh:.75,blink:t<J1?1:.15,up:.7});a=.28;puff=t<J1?.16*ss(J1-.15,J1,t):-.04}if(t>=9.3&&t<THIRST){f=fr(t,.4);a=.16*w(0);wv=.35+.25*w(1)}if(t>=THIRST&&t<HELP+.3)wv=.3*Math.sin(t*22);if(t>=HELP+.3&&t<HELP+.95)f=F({oh:.9,blink:.12,up:.5});
  PA.set({g:g+.12*grow(t,HELP+.55),a,f,nod,puff,wave:wv,num:back((t-G1)/.3)*(t>G1?1:0)*(1-ss(BLOOM,BLOOM+.2,t)),turn:-.25})}
 const h2=hop(t,[[1.15,-3.4],[1.58,-2.5,.7],[L2,-1.66,.9],[L3,-1.66,0],[L3+.3,-1.7,.35]]);PB.g.position.set(h2.x,h2.y,.3);PB.g.visible=t>1.1;PB.g.scale.setScalar(.88);sq(PB,h2.sq+.1*Math.max(0,bump(t,G2,.3)));
 {const g=grow(t,G2),th=t<W2+.15;let f=th?F({oh:1.0+.25*Math.sin(t*16),lx:.7,ly:.35,up:1,big:1.15,brow:-.25}):t<W2+.75?F({oh:.9,blink:.12,up:.5}):fr(t,1.1);let a=-.12*(1-g)+.05*Math.sin(t*2.7),puff=.05*Math.sin(t*30)*(t>W2+.1&&t<W2+.7?1:0),wv=.12*Math.sin(t*4.6);
  if(t>L3-.05&&t<ASK){f=F({oh:t<L3+.6?.9:0,mouth:t<BURP?.4:-.1,lx:.7,ly:.5,up:1,big:1.25})}if(t>=REAL-.4&&t<J2-.15){f=t<REAL+.05?F({mouth:.3,lx:.9,ly:.2,up:.8}):t<REAL+.33?F({oh:.9,lx:.9,ly:.3,up:1.2,big:1.4}):F({mouth:-.35,lx:.9,ly:.1,up:.85,brow:-.4})}
  if(t>=J2-.15&&t<9.35){f=F({oh:.75,blink:t<J2?1:.15,up:.7});a=-.25;puff=t<J2?.16*ss(J2-.15,J2,t):-.04}if(t>=9.35){f=fr(t,1.1);a=.14*w(.8);wv=.35+.25*w(2);if(t>THIRST){f=F({mouth:1,lx:.9,up:.7,blink:bl(t,1.1)});a=0;wv=.1}}
  PB.set({g,a,f,puff,wave:wv,num:back((t-G2)/.3)*(t>G2?1:0)*(1-ss(BLOOM,BLOOM+.2,t)),turn:.25})}
 {const u=cl((t-L3+.5)/.5),y=t<L3?hopv(u,1.0):0;FT.g.visible=t>L3-.5;FT.g.position.set(mix(4.3,1.4,u),y,-.95);let s=.3*Math.max(0,bump(t,L3,.4))+.1*Math.max(0,bump(t,G3,.3))+.07*Math.max(0,bump(t,BURP,.3));sq(FT,s);
  const g=grow(t,G3);let op=.75+.08*Math.sin(t*14),a=.55,f=F({lx:-.5,ly:.3,up:.8,big:1.1}),turn=-.55,nod=.1,wv=.35+.05*Math.sin(t*4),puff=0,roll=0;
  if(t<L3+.1)op=.15;else if(t<W3+.1)op=mix(.15,1,back((t-L3-.1)/.25));else if(t<4.72)op=.85+.1*Math.sin(t*26);else if(t<BURP-.03){op=.0;puff=.16*ss(4.75,BURP-.05,t);f=F({lx:0,ly:.6,up:1.1,big:1.25})}else if(t<BURP+.32){op=.95*(1-ss(BURP+.15,BURP+.32,t));f=F({blink:.12,up:.4});nod=-.1}else if(t<REAL){op=.02;f=F({blink:.4,lx:-.3,up:.5});if(t>ASK)f=F({lx:-.6,ly:-.2,up:.7})}
  else if(t<REAL+.35){op=.45;f=F({lx:-.6,ly:-.2,up:1.2,big:1.4})}else if(t<J3-.2){op=.04;f=F({lx:-.6,ly:-.3,up:.8,brow:-.45});nod=.22;wv=-.1}else if(t<J3){op=.0;puff=.22*ss(J3-.2,J3,t);f=F({blink:.2,up:.6});nod=-.1}else if(t<9.4){op=.5;f=F({blink:.12,up:.5});puff=-.03+.02*Math.sin(t*40);nod=.05}
  else{op=.12+.08*Math.abs(w(0));f=F({lx:-.3,up:.7,blink:bl(t,2)});roll=.1*w(.4);a=.55+.1*w(.4);wv=.6+.25*w(1.4);if(t>THIRST+.3&&t<HELP+1.1){f=F({lx:.5,ly:-.7,up:.8});op=t>HELP&&t<HELP+.6?.4:.1;nod=.45*ss(THIRST+.3,HELP-.05,t)*(1-ss(HELP+.7,HELP+1,t));turn=mix(-.55,.62,ss(THIRST+.3,HELP-.05,t)*(1-ss(HELP+.75,HELP+1.05,t)))}else if(t>HELP+1){f=F({lx:-.5,up:.7,blink:bl(t,2)})}}
  FT.set({g,a,f,open:op,turn,nod,wave:wv,puff,roll,num:back((t-G3)/.3)*(t>G3?1:0)*(1-ss(BLOOM,BLOOM+.2,t))})}}
const cY=new THREE.Color(YE),cG=new THREE.Color(GR),cB=new THREE.Color(BD);
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);return o};
function pose(t){di=0;DR.forEach(o=>o.visible=false);const a=sm(aP,t),c=can(t);A.g.position.set(...a.pos);A.set(a.P);plants(t);
 CAN.position.copy(c.p).add(v(0,a.pos[1],0));CAN.rotation.y=c.di<1&&c.di>-1?Math.acos(cl(c.di,-1,1)):c.di<=-1?Math.PI:0;CC.rotation.z=-c.ti;
 scene.updateMatrixWorld(true);
 // Kopfblume
 const f=flo(t),o=A.head.localToWorld(v(0,.78,-.02)),hr=A.head.rotation.z,b=bend(o,f.L,f.a,14,.18*cl(f.d*1.4),-hr*.5);FS.set(b.P,mix(.85,1.35,ss(BLOOM,BLOOM+.3,t)));const e=b.P[14],a2=b.a;FH.position.copy(e).add(v(-Math.sin(a2)*.16,Math.cos(a2)*.16,.06));FH.rotation.set(0,0,Math.min(a2,2.75)*.82);FH.scale.setScalar(f.k);
 FM.color.copy(cB).lerp(cG,f.gr);FP.color.copy(cY).lerp(cG,f.gr);FP.emissive.copy(FP.color);
 PET.forEach((q,i)=>{const lost=[G1+.1,0,G2+.1,0,0,0,0,0][i]||BURP+.05+.02*i;const keep=i==4;let k=t<lost||keep?1:0;if(t>BLOOM)k=keep?1:back((t-BLOOM-.05-.05*i)/.3)*(t>BLOOM+.05+.05*i?1:0);q.visible=k>.01;q.scale.setScalar(Math.max(.01,k)*(keep&&t<BLOOM?.95:1));q.rotation.x=0;
  const p=FPT[i],u=t-lost;p.visible=!keep&&u>0&&t<BLOOM;if(p.visible){const fall=lost<BURP,x0=-.45-.25*(i==2?1:0),s=hash(i,4);if(fall){const y=Math.max(.05,2.9-1.5*u);p.position.set(x0-.35*Math.sin(u*3),y,.75+.15*u*(y>.06?1:0));p.rotation.set(1.2,0,y>.06?Math.sin(u*5):.5)}else{const y=Math.max(.05,2.35+(.6+s)*u*2-3.2*u*u);const q2=1-Math.exp(-2.2*u);p.position.set(-.55-(1.1+1.3*s)*q2,y,.75+.7*hash(i,6)*q2);p.rotation.set(y>.06?u*8:1.4,0,y>.06?u*6+i:i)}}});
 LF.forEach((q,i)=>{const s=i?1:-1;q.position.copy(b.P[5]);q.rotation.z=s*mix(.5,-.9,cl(f.d*1.2))+b.a*.3;q.scale.setScalar(mix(.9,1.35,f.gr))});
 {const ang=Math.abs(FH.rotation.z);ff(t<G1-.1?F({mouth:1,lx:.4,up:.7,blink:bl(t,1.8)}):t<G2?F({mouth:.1,lx:.3,up:.9,brow:-.2,blink:bl(t,1.8)}):t<BURP?F({mouth:-.6,up:1,brow:-.35,big:1.1,blink:bl(t,1.8)}):t<BLOOM?F({mouth:-.7,lx:t>6.5?.2:0,up:.7,brow:-.5,blink:t>ASK?.95:.55}):F({mouth:1,up:.7,blink:bl(t,.6)}));FC.color.set(WH)}
 // Wasser
 const sp=CC.localToWorld(v(.9,.37,0)),m1=PA.hd.localToWorld(v(-.05,.05,.4)),m2=PB.hd.localToWorld(v(.05,.0,.3)),m3=FT.mouth(),fh=FH.position.clone();
 jet(t,W1+.05,W1+.55,sp,m1,.1,16,.05,.24);jet(t,W2+.05,W2+.6,sp,m2,.12,16,.05,.24);jet(t,W3+.05,4.3,sp,m3,.12,26,.065,.26);jet(t,4.3,4.68,sp,m3,.08,7,.05,.26);
 {const u=t-DRIP;if(u>-.35&&u<.5){const y=u<0?sp.y-.08:Math.max(.05,sp.y-.08-6*u*u);if(y>.06)drop(v(sp.x,y,sp.z),.075*cl((u+.35)/.3),u>0?v(0,-1,0):null)}splash(t,DRIP+.46,v(sp.x,.05,sp.z),7,.04,.35,.5,.45)}
 const top=fh.clone().add(v(0,.1,.1));jet(t,J1,9.2,m1,top,1.0,26,.075,.38);jet(t,J2,9.25,m2,top,1.0,26,.08,.38);jet(t,J3,9.25,m3,top,.75,46,.125,.36);
 for(let i=0;i<9;i++)splash(t,J1+.36+i*.11,top,i<6?5:9,.05,.8,.35,.45);
 if(t>BLOOM&&t<10)for(let i=0;i<5;i++){const u=(t*1.7+i*.2)%1;drop(v(A.head.position.x*PS+(-.5+.25*i),A.head.position.y*PS-.1-1.4*u*u,.62),.045*(1-ss(9.5,10,t)))}
 {const me=FT.mouth(),m0=PA.hd.localToWorld(v(0,.05,.4));jet(t,HELP,HELP+.55,me,m0,.12,20,.06,.26)}
 // Rülpser
 CL.forEach((q,i)=>{const u=(t-BURP-.012*i)/.75;q.visible=u>0&&u<1;if(!q.visible)return;const s=hash(i,8),w=eo(u);q.position.copy(m3).lerp(v(-1.9,2.5+.9*(s-.5),1.3),w*(.4+.6*hash(i,2))).add(v(0,.3*(hash(i,9)-.5)+.25*u,0));q.scale.setScalar((.1+.2*s)*Math.sin(Math.PI*Math.min(1,u*1.05+.05)))});
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,214,0,1425],[3.3,214,0,1425],[3.9,204,0,1425],[5.5,204,0,1425],[6.3,214,-.06,1440],[7.0,214,-.06,1440],[7.6,204,0,1425],[END-.1,204,0,1425],[END+.5,172,0,1288],[99,172,0,1288]];
let PP=200;function camSet(t){const yw=.03*Math.sin(t*.6);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));PP=r[0];const sh=[[L1,.015],[L2,.03],[L3,.15],[BURP,.05],[BLOOM,.03]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);const[a,b]=P0(...r,.07,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=PK;y.fillRect(0,0,W,H);const c=v(0,2.05,-3).project(cam),X=(c.x+1)*540,Y=(1-c.y)*960;y.fillStyle=PL;y.beginPath();y.arc(X,Y,2.2*PP,0,7);y.fill();y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.93,['Wer giesst','eigentlich dich?'],116],[4.0,6.92,['Geholfen: 3.','Bekommen: 0.'],116],[7.0,10.22,['«Hilfst du','mir kurz?»'],120],[END,99,['Frag das heute','eine Person.'],116]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,84,336+j*fs*1.03+(1-k)*30));x.globalAlpha=1});
 const k=t>12.3?back((t-12.3)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,58);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-392,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(320,0);x.lineTo(388,0);x.moveTo(366,-21);x.lineTo(388,0);x.lineTo(366,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
