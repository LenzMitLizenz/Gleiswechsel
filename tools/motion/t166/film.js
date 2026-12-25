import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t166 Das Navi: was, wenn dein Navi nur «Falsch» sagt? Ausfahrt mit Ente, Heu und Kuh, dann dieselbe Kuh als Bild im Museum. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t165, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const POND=1.15,HAY=2.05,JUMP=2.65,COW=3.35,CUT=4.55,XA=5.4,XB=5.95,XC=6.45,FLIP=6.6,XD=7.05,ASK=7.9,OH=8.3,DR0=8.55,DR1=9.1,TOSS=9.2,CLK=9.65,CLAP=10.35,END=10.8,NAV=12.95,TURN=13.75,V0=3.4;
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

const G1=mkG(),G2=mkG(),SC=mkG(G1),SB=mkG(G1),CV=scene;
// gemeinsamer Boden und Wand
{const wm=M(CM,{roughness:.95});wm.color.multiplyScalar(.88);box(wm,scene,16,4.05,.2,0,2.025,-1.55,.005);box(M(WH),scene,16,.35,3.2,0,-.175,.05,.02)}
// Szene 1: Landschaft, scrollt
const hill=(x,w,h)=>{const o=mesh(new THREE.SphereGeometry(1,40,20,0,7,0,Math.PI/2),M(AP),SB);o.scale.set(w,h,.18);o.position.set(x,0,-1.4);o.receiveShadow=false;return o};
for(const[x,w,h]of[[-2.2,1.5,1.5],[.6,1.9,2.1],[3.4,1.6,1.4],[5.8,2,1.9],[8.4,1.5,1.4]])hill(x,w,h);
{const cm=M(WH);for(const[x,y]of[[-1.7,3.35],[2.9,3.45],[5.2,3.2],[7,3.5]]){const g=mkG(SB);g.position.set(x,y,-1.35);for(const[a,b,r]of[[-.35,0,.2],[0,.08,.3],[.36,0,.22]])sph(cm,g,[r*1.25,r,.08],[a,b,0])}}
const SUN=sph(M(YE),G1,[.34,.34,.06],[1.95,3.45,-1.42]);
const tree=(x,k)=>{const g=mkG(SC);g.position.set(x,0,-.95);const s=mesh(CYL,M(WH),g);s.scale.set(.06*k,.9*k,.06*k);s.position.y=.45*k;sph(M(BL),g,[.42*k,.55*k,.34*k],[0,1.15*k,0])};[[-2.1,1],[1.9,1.1],[5.9,.95],[9.4,1.15],[13.5,1]].forEach(a=>tree(...a));
for(let i=0;i<22;i++)box(M(S3),SC,.45,.012,.08,-3+i*.95,.004,1.15,.004);
// Teich, Heu, Rampe
{const o=cyl(M(BL,{roughness:.25}),SC,1.15,1.15,.02,.012);o.position.x=V0*POND;o.scale.z=.8;const r=cyl(M(0x8fa5ff),SC,1.28,1.28,.012,.006);r.position.x=V0*POND;r.scale.z=.82}
const HS=mkG(SC);HS.position.set(V0*HAY+.35,0,-.1);{const m=M(YE);const a=mesh(new THREE.SphereGeometry(1,30,20,0,7,0,Math.PI/2),m,HS);a.scale.set(.95,1.5,.75);for(let i=0;i<34;i++){const c=box(M(i%3?YE:0xffd976),HS,.05,.42,.05,0,0,0,.01),u=hash(i,1)*6.28,h=.1+hash(i,2)*1.1,q=Math.sqrt(1-h*h/2.25);c.position.set(.96*q*Math.cos(u),h,.76*q*Math.abs(Math.sin(u)));c.rotation.z=(hash(i,3)-.5)*1.6}}
{const g=mkG(SC);const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(1.0,.42);sh.lineTo(1.0,0);const o=mesh(new THREE.ExtrudeGeometry(sh,{depth:1.2,bevelEnabled:false}),M(WH),g);g.position.set(V0*JUMP+.55,0,-.6)}
// Auto
const CAR=mkG(G1),CB=mkG(CAR),WHL=[];{const b=M(BL,{roughness:.4}),d=M(BD),w=M(WH);box(b,CB,2.8,.4,1.25,0,.5,0,.16);box(b,CB,.7,.3,1.2,-1.02,.76,0,.14);box(b,CB,1.05,.3,1.2,.86,.76,0,.14);for(const z of[-.57,.57])box(b,CB,1.3,.24,.12,-.2,.74,z,.05);box(w,CB,.12,.16,1.3,1.4,.42,0,.05);box(w,CB,.12,.16,1.3,-1.4,.42,0,.05);box(d,CB,.18,.55,.95,-.7,1.0,0,.07);for(const z of[-.4,.4])sph(M(0xffe9a8),CB,[.07,.13,.13],[1.4,.72,z]);box(w,CB,1.1,.06,.03,-.2,.6,.645,.01);const gl=box(new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.45,roughness:.2}),CB,.04,.42,1.05,.36,1.08,0,.01);gl.rotation.z=.25;gl.castShadow=false;
 for(const x of[-.88,.88])for(const z of[-.56,.56]){const g=mkG(CAR);g.position.set(x,.3,z);const t=mesh(new THREE.CylinderGeometry(.3,.3,.2,30),M(S1),g);t.rotation.x=Math.PI/2;const h=mesh(new THREE.CylinderGeometry(.16,.16,.22,24),w,g);h.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const s=box(M(S3),g,.05,.26,.225,0,0,0,.01);s.rotation.z=i*1.047}WHL.push(g)}}
// Navi
function mkNavi(par){const g=mkG(par),b=mkG(g),m=M(YE,{roughness:.45});box(m,b,.92,.74,.2,0,.62,0,.13);box(M(WH),b,.76,.58,.05,0,.62,.095,.09);const fg=mkG(b);fg.position.set(0,.64,0);const f=face(fg,.125,.17,.1,.05);const L=[-1,1].map(s=>{const o=mesh(CYL,M(BD),g);o.scale.set(.05,.22,.05);o.position.set(s*.2,.16,0);sph(M(BD),g,[.13,.07,.16],[s*.2,.06,.05]);return o});const A=[-1,1].map(s=>{const a=mkG(b);a.position.set(s*.46,.6,0);const o=mesh(CYL,m,a);o.scale.set(.045,.3,.045);o.position.y=-.15;sph(M(WH),a,[.09,.09,.09],[0,-.33,0]);return a});
 return{g,b,set(p){b.rotation.set(p.pitch||0,p.look||0,p.roll||0);b.scale.set(1+.15*(p.sq||0),1-.2*(p.sq||0),1);A[0].rotation.z=-(p.al??.3);A[1].rotation.z=p.ar??.3;f(p.f)}}}
const N1=mkNavi(CB),N2=mkNavi(G2);N1.g.position.set(.92,.9,.12);
// Sprechblase mit Kreuz oder Pfeil
function mkBub(par,s=1){const g=mkG(par),m=M(BD),w=M(WH,{emissive:0xffffff,emissiveIntensity:.25});box(m,g,.82,.68,.12,0,0,0,.16);const t=mesh(new THREE.ConeGeometry(.12,.28,3),m,g);t.position.set(-.2,-.4,0);t.rotation.z=Math.PI-.35;t.scale.z=.4;const X=mkG(g),AR=mkG(g);for(const a of[-1,1]){const c=box(w,X,.12,.54,.05,0,0,.07,.04);c.rotation.z=a*.78}box(w,AR,.5,.12,.05,0,0,.07,.04);for(const a of[-1,1]){const c=box(w,AR,.32,.12,.05,.14,a*.09,.07,.04);c.rotation.z=-a*.78}AR.visible=false;return{g,X,AR,set(p,k,r=0){g.visible=k>.01;g.position.copy(p);g.scale.setScalar(Math.max(.001,k)*s);g.rotation.z=r}}}
const B1=mkBub(G1),B2=mkBub(G2,.95),B3=mkBub(G2,.85),BC=mkBub(G1,.6);
// Kuh
const CO=mkG(G1),CH=mkG(CO),CL=[];const cowF=(()=>{const w=M(WH),s=M(S2),a=M(AP);const b=mesh(new THREE.CapsuleGeometry(.5,1.25,10,28),w,CO);b.rotation.z=Math.PI/2;b.position.y=.95;for(const[x,y,z,r]of[[-.55,1.05,.42,.24],[.25,.85,.46,.2],[.0,1.3,.32,.2],[-.95,.8,.3,.17]])sph(s,CO,[r*1.25,r,r*.5],[x,y,z]);
 for(const[x,z]of[[-.72,.27],[-.72,-.27],[.72,.27],[.72,-.27]]){const l=mkG(CO);l.position.set(x,.6,z);const c=mesh(CYL,w,l);c.scale.set(.13,.5,.13);c.position.y=-.27;const h=mesh(CYL,s,l);h.scale.set(.15,.14,.15);h.position.y=-.52;sph(s,l,[.15,.03,.15],[0,-.45,0]);CL.push(l)}
 CH.position.set(1.5,1.2,.25);sph(w,CH,[.42,.44,.38],[0,0,0]);sph(a,CH,[.34,.22,.2],[0,-.27,.27]);for(const q of[-.12,.12])sph(INK,CH,[.035,.045,.03],[q,-.24,.46]);for(const q of[-1,1]){sph(s,CH,[.2,.1,.08],[q*.5,.12,0]);const h=mesh(new THREE.ConeGeometry(.08,.24,16),M(YE),CH);h.position.set(q*.22,.48,0);h.rotation.z=-q*.35}sph(s,CH,[.2,.2,.1],[-.2,.16,.3]);const tl=mesh(CYL,w,CO);tl.scale.set(.035,.6,.035);tl.position.set(-1.18,.85,0);tl.rotation.z=-.35;sph(s,CO,[.09,.14,.09],[-1.3,.55,0]);const bell=cyl(M(YE),CO,.07,.13,.18,.62);bell.position.set(1.28,.68,.45);const f=face(CH,.33,.17,.11,.1);return f})();
// Ente mit Heu
const DU=mkG(G1),DT=mkG(DU);{const w=M(WH);sph(w,DU,[.24,.17,.19],[0,.15,0]);sph(w,DU,[.14,.14,.14],[0,.38,.12]);sph(M(YE),DU,[.09,.035,.1],[0,.35,.27]);for(const q of[-1,1]){sph(INK,DU,[.022,.028,.02],[q*.06,.42,.24]);const n=sph(w,DU,[.05,.11,.15],[q*.22,.17,-.02]);n.rotation.x=-.3}for(let i=0;i<7;i++){const c=box(M(YE),DT,.04,.26,.04,(i-3)*.04,.52,.1,.01);c.rotation.z=(3-i)*.32}}
// Szene 2: Museum
{box(M(AP),G2,16,.16,.05,0,.08,-1.42,.01);box(M(BL),G2,1.7,.14,.6,.25,.5,-.85,.05);for(const q of[-.4,.9])box(M(BD),G2,.14,.44,.5,q,.22,-.85,.03);
 box(M(BD),G2,.62,.95,.55,-2.25,.475,-.95,.03);const y=M(YE);cyl(y,G2,.2,.14,.16,1.03).position.set(-2.25,1.03,-.95);sph(y,G2,[.27,.3,.27],[-2.25,1.36,-.95]);cyl(y,G2,.17,.11,.2,1.7).position.set(-2.25,1.7,-.95)}
const PW=1.62,PH=1.275,GX=.25,GY=3.0,PC=document.createElement('canvas');PC.width=1080;PC.height=850;
const PT_=new THREE.CanvasTexture(PC);PT_.colorSpace=THREE.SRGBColorSpace;
const PIC=mkG(G2),FM=M(BD);{const o=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH),new THREE.MeshBasicMaterial({map:PT_}));o.position.z=.031;PIC.add(o);box(M(WH),PIC,PW,PH,.05,0,0,0,.01);const k=.085;for(const s of[-1,1]){box(FM,PIC,PW+2*k,k,.11,0,s*(PH/2+k/2),.02,.02);box(FM,PIC,k,PH+2*k,.11,s*(PW/2+k/2),0,.02,.02)}}
const GM=M(GR,{emissive:GR,emissiveIntensity:.25}),OUTL=[0,1,2,3].map(i=>box(GM,G2,1,1,1,0,0,0,.01));
// Leute
const D=mkMan({shirt:0xffffff,trim:YE,pants:BD,hair:S1,shoe:BL}),A=mkMan({shirt:BL,trim:0xffffff,pants:0xffffff,hair:S1,shoe:YE}),C=mkMan({shirt:YE,trim:0xffffff,pants:0xffffff,hair:S2,shoe:BL,bun:1});
const GL=M(WH,{emissive:0xffffff,emissiveIntensity:.1});for(const p of[D,A,C])p.HL.material=p.HR.material=GL;CB.add(D.g);G2.add(A.g,C.g);D.legs.forEach(o=>o.visible=false);
{const st=mesh(new THREE.TorusGeometry(.42,.07,10,30),M(S1),D.g);st.position.set(0,2.3,1.12);st.rotation.x=-.5}
const POOL=[WH,BL,YE].map(c=>[...Array(46)].map(()=>{const o=mesh(c==YE?new THREE.BoxGeometry(.7,2.2,.7):SPH,M(c));o.castShadow=false;o.visible=false;return o}));
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1,to3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k)),arc=(a,b,u,h)=>{const p=a.clone().lerp(b,u);p.y+=hopv(u,h);return p};
const ID=(t,o)=>({sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[-.02,0,0],lean:0,roll:0,hit:0,f:F({mouth:.8,up:.4,lx:0,blink:bl(t,o)})});
const step=(P,t,k,w=22,l=.35,h=.3)=>{const r=Math.sin(t*w),c=Math.cos(t*w);P.FL=[P.FL[0]+l*r*k,P.FL[1]+h*Math.max(0,c)*k,P.FL[2]];P.FR=[P.FR[0]-l*r*k,P.FR[1]+h*Math.max(0,-c)*k,P.FR[2]]};
// Kopfschütteln: 1 während t0..t0+d
const nn=(t,t0,d=.5)=>{const u=(t-t0)/d;return u<0||u>1?0:Math.sin(u*Math.PI)*Math.sin((t-t0)*30)};
const NO=[.02,1.45,2.35,3.85],on=(t,a,b)=>t<a||t>b?0:back((t-a)/.16)*(1-ss(b-.1,b,t));
function dP(t){const P=ID(t,0);const st=.35*Math.sin(t*4);P.hl=[-.42,2.35+.12*Math.sin(t*3.2),1.0];P.hr=[.42,2.35-.12*Math.sin(t*3.2),1.0];P.lean=.04;P.roll=.05*Math.sin(t*5);
 P.f=F({mouth:1,up:.6,lx:.2,blink:bl(t,0)});P.head=[-.05,-.25,.05*Math.sin(t*6)];
 const look=(k)=>{P.head=to3(P.head,[.05,.45,0],k)};
 if(t>.25&&t<.85){look(ss(.25,.45,t)*(1-ss(.7,.85,t)));P.f=F({mouth:.2,lx:.8,ly:-.1,up:.9,big:1.12})}
 if(t>POND-.2&&t<POND+.35){P.f=F({oh:1.2,up:1.1,big:1.3});P.hit=.6*Math.max(0,bump(t,POND,.4));P.head=[-.2,-.1,0]}
 else if(t>=POND+.35&&t<HAY-.2){look(ss(1.5,1.65,t));P.f=F({mouth:-.3,lx:.8,ly:.1,up:.85,brow:.1,big:1.1,blink:Math.abs(t-1.6)<.05?.1:1})}
 if(t>=HAY-.2&&t<HAY+.3){P.f=F({mouth:-.8,brow:-.35,up:.8,blink:.12});P.head=[.25,-.1,0]}
 else if(t>=HAY+.3&&t<JUMP){look(1);P.f=F({mouth:-.6,lx:.9,up:.7,brow:.3,big:1.1})}
 if(t>=JUMP-.05&&t<COW+.02){P.f=F({oh:1.5,up:1.3,big:1.4,ly:-.3});P.head=[.1,-.1,.1*Math.sin(t*30)];P.hip=1.6+.15*ss(JUMP+.1,JUMP+.35,t)*(1-ss(COW-.1,COW,t));}
 if(t>=COW){P.hit=.9*Math.max(0,bump(t,COW,.4));const k=ss(3.6,3.8,t);P.head=[-.04+.12*(1-k),-.1+.6*k,0];P.f=k<.5?F({mouth:-.2,up:1.1,big:1.3,ly:-.4}):F({mouth:-.12,lx:.9,ly:.15,up:.35,brow:.08,big:1.05,blink:t>4.12&&t<4.22?.1:.72});P.roll=0}
 return{P}}
const cq=t=>ss(CLK+.15,CLAP-.05,t)*(1-ss(CLAP+.15,CLAP+.5,t)),axv=t=>t<5.5?-.95:t<XB+.15?mix(-.95,.4,eio((t-5.5)/.38)):t<FLIP+.1?mix(.4,-.05,eio((t-6.08)/.3)):mix(-.05,-1.42,eio((t-7.25)/.5));
function aP(t){const P=ID(t,1);const mv=Math.max(ss(5.48,5.55,t)*(1-ss(5.85,5.92,t)),ss(6.06,6.12,t)*(1-ss(6.34,6.4,t)),ss(7.24,7.32,t)*(1-ss(7.68,7.76,t)));step(P,t,mv);
 const tr=.05*Math.sin(t*44)*ss(5.2,7,t)*(1-ss(ASK-.5,ASK-.3,t));const sq=ss(6.12,6.38,t)*(1-ss(FLIP,FLIP+.16,t));P.hip=1.6-.55*sq-.05*ss(6.9,7.1,t)*(1-ss(ASK,OH,t));
 const hy=4.02-.62*sq+tr,dn=0;P.hl=[-.78,hy,.68];P.hr=[.78,hy,.68];
 const tl=t<ASK-.6;P.head=[-.05,.4,0];P.f=F({mouth:t<XA?.9:t<XB?.1:-.35,lx:.9,ly:.1,up:.9,brow:t>XB?-.3:0,big:1.12+(t>6?.1:0),blink:bl(t,.3)});
 if(t>FLIP&&t<XD){P.f=F({oh:.9,ly:1,up:1.1,big:1.25});P.head=[-.3,0,0]}
 if(t>=XD+.1&&t<ASK-.05){P.head=[0,.5,0];P.f=F({mouth:-.25,lx:.9,ly:0,up:.95,brow:-.3,big:1.15,blink:Math.abs(t-7.6)<.05?.1:1})}
 if(t>=ASK-.05&&t<OH+.15){P.head=[-.08,.55,.1];P.f=F({oh:Math.sin(t*24)>-.3?.8:.3,lx:.8,up:.9,brow:-.15,big:1.12})}
 else if(t>=OH+.15){P.head=[-.15,.45,0];P.f=F({mouth:.9,lx:.8,ly:.6,up:.9,big:1.12,blink:bl(t,.2)})}
 if(t>=TOSS-.16){const k=ss(TOSS-.16,TOSS-.04,t)*(1-ss(TOSS,TOSS+.08,t));P.hip-=.4*k;P.hl[1]-=.35*k;P.hr[1]-=.35*k;const u=ss(TOSS+.1,TOSS+.35,t);P.hl=to3(P.hl,[-1.05,3.0,.5],u);P.hr=to3(P.hr,[1.2,3.1,.5],u);P.f=t<CLK?F({oh:.7,lx:.7,ly:.9,up:1.05,big:1.2}):F({mouth:1,lx:.7,ly:.6,up:.8});P.head=[-.22,.45,0]}
 if(t>CLK+.15){const k=ss(CLK+.2,CLAP,t),q=1-ss(CLAP+.15,CLAP+.45,t),r=ss(CLAP-.3,CLAP,t)*q;P.head=[-.1,.45,0];P.hr=to3(P.hr,[1.83,3.4,.75],ss(CLK+.2,CLAP-.08,t)*q);P.hl=to3(P.hl,[-.9,1.75,.5],ss(CLK+.3,CLAP,t));if(q<1)P.hr=to3(P.hr,[.95,1.75,.5],1-q);P.f=F({mouth:1,lx:.7,ly:.1,up:.7,blink:bl(t,.2)})}
 if(t>END){const w=Math.sin(t*6.6);P.roll=.04*w;P.head=[-.18,.35,.05*w];P.f=F({mouth:1,lx:.5,ly:.6,up:.6,blink:bl(t,.2)});if(t>NAV+.1){const k=ss(NAV+.1,NAV+.3,t);P.head=[.1*k,.5,.0];P.f=F({mouth:t>TURN?1:.2,lx:.8,ly:-.6,up:.9,blink:bl(t,.2)})}}
 return{P,pos:[axv(t)+cq(t)*.57,0,0],rot:0,yaw:0}}
const CX=1.82;
function cP(t){const P=ID(t,2);let x=CX;P.hl=[-.45,2.05,.85];P.hr=[.45,2.0,.9];P.head=[-.08,-.4,0];P.f=F({mouth:-.1,lx:-.9,ly:.5,up:.5,brow:-.05,blink:bl(t,1)});
 for(const a of[XA-.1,XB-.08,XC-.08,XD-.08]){P.head[1]+=.55*nn(t,a,.42);if(t>a&&t<a+.42)P.f=F({mouth:-.12,lx:-.5,ly:.2,up:.45,brow:0,blink:.55})}
 if(t>=XD+.4&&t<OH){P.head=[0,-.5,.08*ss(ASK,ASK+.2,t)];P.f=F({mouth:.05,lx:-.9,ly:0,up:t>ASK+.1?1:.5,big:t>ASK+.1?1.2:1,blink:Math.abs(t-7.75)<.05?.1:1})}
 if(t>=OH){const j=hopv((t-OH)/.25,.12);P.hip+=j;P.FL=[-.34,.16+j,.1];P.FR=[.34,.16+j,.1];P.f=t<OH+.22?F({oh:.9,lx:-.7,up:1.25,big:1.3}):F({mouth:1,lx:-.9,ly:.7,up:.8,blink:bl(t,1)});P.head=[-.15,-.45,0];
  const k=ss(OH+.05,OH+.25,t)*(1-ss(CLK,CLK+.25,t)),u=cl((t-DR0)/(DR1-DR0))*6.28;P.hl=to3(P.hl,[-1.35+.12*Math.cos(u),3.55+.22*Math.sin(u),.45],k)}
 if(t>CLK+.15){const q=1-ss(CLAP+.15,CLAP+.45,t);P.head=[-.1,-.5,0];P.f=F({mouth:1,lx:-.7,ly:.1,up:.7,blink:bl(t,1)});P.hl=to3(P.hl,[-1.83,3.4,.75],ss(CLK+.25,CLAP-.08,t)*q);if(q<1)P.hl=to3(P.hl,[-.9,1.75,.5],1-q);P.hr=to3(P.hr,[.9,1.75,.5],ss(CLK+.3,CLAP,t))}
 if(t>END){const w=Math.sin(t*6.6+.5);P.roll=.04*w;P.head=[-.18,-.35,.05*w];P.f=F({mouth:1,lx:-.5,ly:.6,up:.6,blink:bl(t,1)});if(t>NAV+.1){const k=ss(NAV+.1,NAV+.3,t);P.head=[.1*k,-.5,0];P.f=F({mouth:t>TURN?1:.2,lx:-.8,ly:-.6,up:.9,blink:bl(t,1)})}}
 return{P,pos:[mix(x,1.62,ss(CLK+.2,CLAP,t))-.27*cq(t),0,0],rot:0,yaw:0}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);if(R[0].pos){o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5)}return o};
const cB=new THREE.Color(BD),cG=new THREE.Color(GR);
function burst(pi,t,t0,X,Y,Z,n,s,up,off){const u=t-t0;if(u<0||u>.9)return;for(let i=0;i<n;i++){const o=POOL[pi][(off+i)%46],a=hash(i,t0)*6.28,w=s*(.5+hash(i,3));o.visible=true;o.position.set(X+Math.cos(a)*w*u*2.2,Math.max(.03,Y+up*(.5+hash(i,5))*u*4-5.5*u*u),Z+Math.sin(a)*w*u*1.1+.2);o.rotation.set(a+u*6,a*2,a+u*8);o.scale.setScalar((.05+.07*hash(i,7))*(1-ss(.5,.9,u)))}}
function pose1(t){const s=t<COW?V0*t:V0*COW+.25*(1-Math.exp(-(t-COW)*5));SC.position.x=-s;SB.position.x=-s*.35;
 const j=cl((t-JUMP)/(COW-JUMP)),top=1.0;let y=t<JUMP?.03*Math.abs(Math.sin(t*13)):t<COW?mix(0,top,j)+hopv(j,.4):top;y-=.1*ss(POND-.25,POND-.1,t)*(1-ss(POND+.25,POND+.4,t));
 const sqz=Math.max(0,bump(t,COW,.4))+.6*Math.max(0,bump(t,POND,.4));const pitch=t<JUMP?.03*Math.sin(t*13+1)-.12*bump(t,POND-.1,.4):t<COW?mix(.38,-.18,j):.06*bump(t,COW,.5);
 if(t>COW)y-=.13*Math.max(0,bump(t,COW,.4));
 CAR.position.set(-.25,y,0);CAR.rotation.set(0,-.42,pitch+(t>COW?.012*Math.sin(t*5):0));CB.scale.y=1-.12*sqz;CB.position.y=.0;
 WHL.forEach(w=>w.rotation.z=-(t<COW?s/.3:V0*COW/.3+(1-Math.exp(-(t-COW)*2.2))*9));
 const d=sm(dP,t);D.g.position.set(-.3,-.28,0);D.g.rotation.y=.62;D.set(d.P);
 let q=0;for(const a of NO)q+=nn(t,a,.55);N1.set({look:.42+.35*q,sq:.7*Math.max(0,bump(t,COW,.4)),roll:.04*Math.sin(t*9),al:t>COW?.9:.35,ar:t>COW?.9:.35,f:F({mouth:-.45,up:.25,brow:.22,lx:-.45*(t>.4?1:0),ly:.2,big:1.05,blink:Math.abs(q)>.3?.3:.75})});
 CAR.updateWorldMatrix(true,true);
 // Kuh
 CO.position.set(V0*COW+.0-s-.2+(t>COW?.25*(1-Math.exp(-(t-COW)*5)):0),0,-.05);CO.rotation.y=-.42;const cs=Math.max(0,bump(t,COW,.5));CO.scale.set(1+.08*cs,1-.14*cs,1);
 const cn=nn(t,4.1,.42);CH.rotation.set(0,.42+(t>COW+.2?-.35*ss(3.75,3.95,t):.0)+.5*cn,.0);CH.position.y=1.2+.04*Math.sin(t*4);cowF(t<COW-.35?F({mouth:.6,up:.4,blink:bl(t,.4)}):t<3.8?F({oh:.6,up:1.1,big:1.25,ly:t<COW?.9:0}):F({mouth:-.3,lx:-.7,ly:.5,up:.3,brow:.15,blink:.6}));
 // Ente
 const hp=D.head.localToWorld(v(0,.74,-.02)),e0=v(V0*POND+.5-s,.05,.7);DU.visible=t<COW||true;if(t<POND){DU.position.copy(e0);DU.position.y=.02+.02*Math.sin(t*6);DU.rotation.set(0,-.5,0)}else{const u=cl((t-POND)/.42);DU.position.copy(arc(v(V0*POND+.5-V0*POND,.05,.7),hp,u,.8));if(u>=1)DU.position.copy(hp);DU.rotation.set(0,u<1?-9*u:-.05,u<1?0:.08*Math.sin(t*9));DU.position.y+=.07*hopv((t-JUMP-.05)/.6,1)+.1*Math.max(0,bump(t,COW,.4))}
 DT.visible=t>HAY+.05;DT.scale.setScalar(ss(HAY+.05,HAY+.2,t)+.001);
 HS.scale.set(1+.25*ss(HAY-.12,HAY+.1,t),1-.72*ss(HAY-.12,HAY+.12,t),1);
 const np=N1.b.localToWorld(v(.12,1.42,.1));np.x=Math.min(np.x,1.75);let k=0;[[-1,.8],[1.45,2.0],[2.35,2.75],[3.8,4.6]].forEach(([a,b])=>k=Math.max(k,on(t,a,b+(b>4.6?1:0))));B1.set(np,k*1.05,.08*Math.sin(t*20)*(k>.9?0:1));
 BC.set(CH.localToWorld(v(.0,.82,.3)),0);
 burst(1,t,POND-.06,.5,.1,.4,34,1.0,1.0,0);burst(2,t,HAY,.55,.7,.4,40,1.0,.9,0);burst(0,t,COW,-.1,.1,.6,24,1.0,.25,0)}
function pose2(t){for(const[m,fn]of[[A,aP],[C,cP]]){const o=sm(fn,t);m.g.position.set(...o.pos);m.g.rotation.set(0,0,0);m.set(o.P);m.g.updateWorldMatrix(true,true)}
 const a=v(axv(t),0,0),h0=A.HL.getWorldPosition(v(0,0,0)),h1=A.HR.getWorldPosition(v(0,0,0)),hc=h0.clone().add(h1).multiplyScalar(.5);let p=v(hc.x,hc.y+PH/2+.13,.46),r=0;const fu=cl((t-FLIP)/.4);
 if(t<TOSS){r=Math.PI*eio(fu)+(h1.y-h0.y)*.3+.02*Math.sin(t*41)*ss(5.3,6.8,t)*(t<ASK-.5?1:0);p.y-=.3*hopv(fu,1)}
 else{const u=cl((t-TOSS)/(CLK-TOSS)),f=v(-1.42,2.41+PH/2+.13,.46);p=arc(f,v(GX,GY,-1.36),u,-.3);p.z=mix(.46,-1.36,u*u);r=Math.PI+Math.PI*eio(u);if(u>=1)r=0}
 PIC.position.copy(p);PIC.rotation.set(0,0,r);PIC.scale.setScalar(1+.07*Math.max(0,bump(t,CLK,.4)));const g=ss(CLK-.02,CLK+.05,t);FM.color.copy(cB).lerp(cG,g);FM.emissive.set(GR);FM.emissiveIntensity=.25*g;
 // Umriss zeichnet sich
 {const u=cl((t-DR0)/(DR1-DR0)),L=[PW+.17,PH+.17,PW+.17,PH+.17],T=L.reduce((a,b)=>a+b),d=u*T;let q=0;const w=L[0]/2,h=L[1]/2,th=.07,cs=[[-w,h,1,0],[w,h,0,-1],[w,-h,-1,0],[-w,-h,0,1]];OUTL.forEach((o,i)=>{const l=cl((d-q)/L[i])*L[i];q+=L[i];o.visible=l>.01&&t<CLK;const[x0,y0,dx,dy]=cs[i];o.scale.set(dx?l+.07:th,dy?l+.07:th,.05);o.position.set(GX+x0+dx*l/2,GY+y0+dy*l/2,-1.42)})}
 const cp=C.head.localToWorld(v(.15,1.45,.2));let k=0;for(const x of[XA,XB,XC,XD])k=Math.max(k,on(t,x-.05,x+.4));B2.set(v(cp.x-.0,cp.y+.02,.45),k);
 // Navi am Schluss
 const nk=back((t-NAV)/.28)*(t>NAV?1:0);N2.g.visible=t>NAV;N2.g.position.set(.12,mix(-.6,.35,nk),-1.12);N2.set({look:.3*nn(t,NAV+.3,.4),al:.5,ar:t>TURN?2.6:.5,f:t<TURN?F({mouth:-.3,up:.3,brow:.2,lx:t>13.45?.6*Math.sin((t-13.45)*18):0,blink:.75}):F({mouth:1,up:.8,ly:.5,blink:bl(t,.6)})});
 const bk=t>NAV+.2?back((t-NAV-.2)/.16):0,fl=cl((t-TURN)/.24);B3.set(v(.12+.72,1.62,-.7),bk*.9);B3.g.scale.x*=Math.abs(Math.cos(fl*Math.PI))+.02;B3.X.visible=fl<.5;B3.AR.visible=fl>=.5;B3.AR.rotation.z=2.0;
 burst(0,t,CLK,GX,GY-PH/2,-1.0,18,1,.3,0);for(const x of[5.55,6.1,7.3])burst(0,t,x,axv(x),.05,.4,8,.5,.2,20)}
function pose(t){POOL.forEach(P=>P.forEach(o=>o.visible=false));const one=t<CUT;G1.visible=one;G2.visible=!one;one?pose1(t):pose2(t)}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,206,0,1340],[2.5,206,0,1340],[2.95,186,.05,1340],[3.7,186,.05,1340],[4.5,198,.1,1340],[99,198,.1,1340]],KB=[[0,206,0,1340],[END-.1,206,0,1340],[END+.5,196,0,1275],[99,196,0,1275]];
const kf=(K,t)=>{let i=1;while(i<K.length-1&&t>=K[i][0])i++;const a=K[i-1],b=K[i],k=eio((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>mix(a[j],b[j],k))};
function camSet(t){let r=kf(t<CUT?KA:KB,t),yw=.03*Math.sin(t*.6),pt=.05;if(t>=CUT&&t<CUT+.62){const u=eio((t-CUT-.05)/.45),cx=axv(t),cy=PIC.position.y,p0=1080/PW*.965,pp=Math.exp(mix(Math.log(p0),Math.log(r[0]),u));const px=mix(0,(cx-r[1])*r[0],u),py=mix(971,r[2]-cy*r[0],u)+45*Math.sin(Math.PI*u);r=[pp,cx-px/pp,py+cy*pp];yw*=u;pt*=u}
 const sh=[[POND,.05],[HAY,.03],[COW,.14],[CLK,.05]].reduce((s,[a,k])=>s+(t>a&&t<a+1&&(a<CUT)==(t<CUT)?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);const[a,b]=P0(...r,pt,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
// Das letzte Bild der Ausfahrt wird zum Gemälde
draw3d(CUT-.03);{const p=PC.getContext('2d');p.fillStyle=NB;p.fillRect(0,0,1080,850);p.drawImage(ren.domElement,0,546,1080,850,0,0,1080,850);PT_.needsUpdate=true}
const sub0=(t,d)=>t<CUT?Math.min(t+d,CUT-.001):Math.max(t+d,CUT);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,4.53,['Was, wenn dein Navi','nur «Falsch» sagt?'],92],[4.68,7.9,['Im Job heisst','das Feedback.'],116],[7.95,10.75,['«Wie sieht','richtig aus?»'],116],[END,99,['Stell diese Frage','heute einmal.'],104]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:322)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,sub0(t,(i-(sub-1)/2)*(.5/30)/sub)));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
