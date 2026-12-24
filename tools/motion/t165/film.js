import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t165 Zu Hause hört es sogar der Fisch: Sprechblasen treffen Partner, Katze und Goldfisch, alle ziehen aus; dann sagt er es im Job. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t164, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const UMB=1.2,CATH=1.95,CJ=2.6,FH=3.1,FJ=4.0,FL_=4.4,SUP=5.0,SRUN=5.3,LONE=5.95,PLOP=6.55,PAN=7.2,ASK=7.8,SAY=8.2,GRN=8.6,CAT=9.05,CLAP=9.75,BACK=10.35,END=10.9,DX=9;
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
 return{g,head,HL,HR,cap,ap:apr,set(p){const hip=v(0,p.hip-(p.hit||0)*.35,p.hz||0),FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);const kb=v(0,p.sit*1.2,1);
  ll.set(hip.clone().add(v(-.27,.02,0)),FL.clone().add(v(0,.18,-.1)),.84,.8,kb);lr.set(hip.clone().add(v(.27,.02,0)),FR.clone().add(v(0,.18,-.1)),.84,.8,kb);const lean=p.lean||0,roll=p.roll||0;tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,roll);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(roll),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62-(p.hit||0)*.15).add(v(0,0,.06));head.rotation.set(...p.head);const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.78,.78,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.78,.78,v(1,-.7,-.3)));f(p.f)}}}
const mixP=(a,b,k)=>{const o={};for(const q in a){o[q]=q=='f'?(k<.5?a.f:b.f):Array.isArray(a[q])?a[q].map((x,i)=>mix(x,b[q][i],k)):mix(a[q],b[q],k)}return o};






const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k)),F=o=>({mouth:.8,lx:0,ly:0,up:.3,...o});
const smo=(fn,t,ts=[-.05,-.025,0,.025,.05])=>{const R=ts.map(d=>fn(Math.max(0,t+d))),o={...R[2]},P={...R[2].P};for(const q in P){if(q=='f')continue;P[q]=Array.isArray(P[q])?P[q].map((_,i)=>R.reduce((s,r)=>s+r.P[q][i],0)/ts.length):R.reduce((s,r)=>s+(r.P[q]||0),0)/ts.length}for(const q of o.avg||[])o[q]=R.reduce((s,r)=>s+r[q],0)/ts.length;o.P=P;return o};
const hash=(i,k)=>Math.abs(Math.sin(i*12.9898+k*78.233)*43758.5453)%1;


const mkG=(p=scene)=>{const g=new THREE.Group();p.add(g);return g};


// Stube
{const wm=M(CM,{roughness:.95});wm.color.multiplyScalar(.86);box(wm,scene,11.6,4.05,.2,-.9,2.025,-1.35,.005);box(M(WH),scene,24,.35,2.8,5,-.175,.1,.02);box(M(AP),scene,11.5,.14,.05,-.95,.07,-1.22,.01)}
{box(M(WH),scene,1.35,1.15,.06,-1.45,3.12,-1.22,.03);box(M(0xa9c0ff),scene,1.15,.95,.07,-1.45,3.12,-1.2,.02);box(M(WH),scene,.06,.98,.08,-1.45,3.12,-1.19,.01);sph(M(0xffffff),scene,[.16,.16,.03],[-1.15,3.3,-1.16])}
{box(M(BL),scene,1.1,.8,.06,.75,3.1,-1.22,.03);box(M(WH),scene,.94,.64,.07,.75,3.1,-1.2,.02);sph(M(YE),scene,[.17,.17,.03],[.95,3.2,-1.16]);const h=mesh(new THREE.ConeGeometry(.3,.36,3),M(AP),scene);h.scale.z=.1;h.position.set(.6,2.96,-1.15)}
const RG=box(M(0xa9c0ff),scene,4.4,.04,1.7,.2,.02,.35,.02);
// Tischchen
{const m=M(AP);box(m,scene,.8,.08,.62,2.12,.8,-.1,.03);for(const[x,z]of[[-.32,-.22],[.32,-.22],[-.32,.22],[.32,.22]])box(m,scene,.07,.78,.07,2.12+x,.4,-.1+z,.02)}
// Sofa mit Beinen
const SO=mkG();{const m=M(BD),n=M(BL);box(m,SO,2.0,1.15,.34,0,.95,-.62,.14);box(m,SO,2.0,.34,.95,0,.36,-.2,.1);for(const s of[-1,1]){box(n,SO,.92,.2,.86,s*.47,.58,-.14,.08);box(m,SO,.3,.62,1.0,s*1.02,.55,-.2,.12);const c=box(n,SO,.84,.6,.16,s*.46,.98,-.42,.07);c.rotation.x=-.12}}
const SLG=[[-.85,-.45],[.85,-.45],[-.85,.2],[.85,.2]].map(([x,z])=>({x,z,l:limb(.075,M(YE),.075),f:sph(M(WH),scene,[.13,.07,.19],[0,0,0])}));
// Sprechblasen
const bubG=new RoundedBoxGeometry(.5,.36,.2,4,.1),tailG=new THREE.ConeGeometry(.075,.2,3);
const mkB=(c=YE)=>{const g=mkG(),m=M(c,{roughness:.45});mesh(bubG,m,g);const t=mesh(tailG,m,g);t.position.set(-.13,-.23,0);t.rotation.z=Math.PI-.35;t.scale.z=.6;const dots=[-1,0,1].map(i=>{const d=sph(INK,g,[.036,.036,.02],[i*.12,0,.1]);d.castShadow=false;return d});return{g,m,dots}};
const BB=[...Array(26)].map(()=>mkB());
const GB=mkB();{GB.dots.forEach(d=>d.visible=false);const f=face(GB.g,.09,.1,.062,.04);GB.f=f}
// Schirm
const UM=mkG();{for(let i=0;i<8;i++){const o=mesh(new THREE.SphereGeometry(.85,8,12,i*Math.PI/4,Math.PI/4,0,1.25),M(i%2?WH:BL,{side:THREE.DoubleSide}),UM);o.scale.y=.62}const st=mesh(CYL,M(S1),UM);st.scale.set(.025,.95,.025);st.position.y=.02;sph(M(YE),UM,[.05,.07,.05],[0,.55,0])}
// Katze
function mkCat(){const g=mkG(),m=M(WH),n=M(S3),bd=mkG(g);sph(m,bd,[.24,.32,.22],[0,.3,0]);const hd=mkG(bd);hd.position.set(0,.74,.03);sph(m,hd,[.27,.24,.23],[0,0,0]);for(const s of[-1,1]){const e=mesh(new THREE.ConeGeometry(.1,.2,4),m,hd);e.position.set(s*.16,.24,0);e.rotation.z=-s*.25;const i=mesh(new THREE.ConeGeometry(.055,.12,4),M(AP),hd);i.position.set(s*.16,.235,.05);i.rotation.z=-s*.25;for(const k of[-1,1]){const w=box(INK,hd,.16,.012,.012,s*.27,-.05+k*.03,.18,.004);w.rotation.z=s*k*.15;w.castShadow=false}}sph(M(AP),hd,[.035,.028,.03],[0,-.03,.235]);const f=face(hd,.205,.1,.062,.045);
 const tl=limb(.045,m,.04,g),L=[-1,1].map(()=>limb(.06,m,.06,g)),F=[-1,1].map(()=>sph(m,g,[.09,.055,.13],[0,0,0])),A=[-1,1].map(()=>limb(.05,m,.055,g));
 const cs=mkG(g);box(M(YE),cs,.42,.3,.14,0,-.2,0,.04);box(M(BD),cs,.05,.31,.15,-.11,-.2,0,.01);box(M(BD),cs,.05,.31,.15,.11,-.2,0,.01);const h=mesh(new THREE.TorusGeometry(.07,.018,8,18,Math.PI),M(BD),cs);h.position.y=-.05;
 return{g,hd,set(p){bd.position.set(0,p.h,0);bd.scale.set(1+.2*p.sq,1-.25*p.sq,1+.2*p.sq);bd.rotation.z=p.roll;hd.rotation.set(p.hx||0,p.hy||0,0);[-1,1].forEach((s,i)=>{const ph=Math.sin(t0*22+i*Math.PI)*p.w,ft=v(s*.12,.05+.09*Math.max(0,Math.cos(t0*22+i*Math.PI))*p.w,.1+.16*ph);F[i].position.copy(ft);L[i].set(v(s*.1,p.h+.1,0),ft,.13,.13,v(0,0,1));const hh=i?v(...p.hr):v(...p.hl);A[i].set(v(s*.2,p.h+.42,.05),hh,.2,.2,v(s,-.5,0));if(i){cs.position.copy(hh);cs.visible=p.cs;cs.rotation.z=.15*ph}});tl.set(v(0,p.h+.12,-.18),v(.32+.05*Math.sin(t0*5),p.h+.45+.05*Math.cos(t0*5),-.3),.3,.3,v(1,-1,0));f(p.f)}}}
const CT=mkCat();let t0=0;
// Goldfisch im Glas mit Beinen
const FB=mkG();const fL=[-1,1].map(()=>({l:limb(.055,M(BL),.055),f:sph(M(WH),scene,[.13,.07,.19],[0,0,0])}));let FI,fF,FT;{const gl=new THREE.Mesh(new THREE.SphereGeometry(.42,40,28,0,7,.62,2.52),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.16,roughness:.1,side:THREE.DoubleSide,depthWrite:false}));gl.position.y=.4;FB.add(gl);gl.renderOrder=3;const wa=new THREE.Mesh(new THREE.SphereGeometry(.4,40,28,0,7,1.15,2),new THREE.MeshStandardMaterial({color:BL,transparent:true,opacity:.24,roughness:.3,depthWrite:false}));wa.position.y=.4;wa.renderOrder=1;FB.add(wa);const r=mesh(new THREE.TorusGeometry(.245,.03,10,34),M(WH),FB);r.rotation.x=Math.PI/2;r.position.y=.745;
 FI=mkG(FB);const m=M(YE,{emissive:YE,emissiveIntensity:.15});sph(m,FI,[.2,.155,.14],[0,0,0]);fF=face(FI,.125,.075,.055,.03);FT=mkG(FI);const tm=mesh(new THREE.ConeGeometry(.13,.2,3),m,FT);tm.rotation.z=-Math.PI/2;tm.scale.z=.35;tm.position.x=.1;FT.position.x=.17;sph(m,FI,[.09,.07,.03],[0,.16,0])}
// Depot mit Bus
{box(M(0xd5e0fb),scene,9,4.05,.2,DX+.1,2.025,-1.36,.005);box(M(BL),scene,9,.5,.04,DX+.1,.25,-1.24,.01);for(const x of[-2.1,2.1])box(M(S3),scene,.16,4,.1,DX+x,2,-1.2,.02)}
const BU=mkG();BU.position.set(DX,.0,-.7);{const m=M(BL),w=M(WH);box(m,BU,2.75,3.05,.7,0,1.85,0,.22);box(M(BD),BU,2.8,.5,.74,0,.55,0,.12);box(M(S1),BU,2.35,1.15,.1,0,2.05,.33,.12);box(w,BU,2.35,.5,.1,0,3.0,.33,.08);box(M(BD),BU,.05,1.1,.04,0,2.05,.39,.01);for(const s of[-1,1]){box(M(S1),BU,.42,.5,.5,s*.95,.24,-.05,.08);box(M(S1),BU,.12,.5,.1,s*1.5,2.2,.2,.04)}}
const LTm=M(YE,{emissive:YE,emissiveIntensity:0});const LT=[-1,1].map(s=>sph(LTm,BU,[.17,.17,.06],[s*.98,.95,.36]));
// Leute
const ms=.6,GL=M(WH,{emissive:0xffffff,emissiveIntensity:.1});
const Y=mkMan({shirt:BL,trim:YE,pants:0xffffff,hair:S1,shoe:YE}),P_=mkMan({shirt:0xffffff,trim:BL,pants:0xa9c0ff,hair:S2,shoe:YE,bun:1}),K=mkMan({shirt:YE,trim:0xffffff,pants:BD,hair:S1,shoe:0xffffff,cap:1});
for(const p of[Y,P_,K])p.HL.material=p.HR.material=GL;
const DR=[...Array(90)].map(()=>{const o=mesh(SPH,M(WH));o.castShadow=false;o.visible=false;return o});
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1,to3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k)),W2=(m,x,y,z)=>m.g.localToWorld(v(x,y,z)),arc=(a,b,u,h)=>{const p=a.clone().lerp(b,u);p.y+=hopv(u,h);return p};
const step=(P,t,k,w=22,l=.45,h=.3)=>{const r=Math.sin(t*w),c=Math.cos(t*w);P.FL=[P.FL[0],P.FL[1]+h*Math.max(0,c)*k,P.FL[2]+l*r*k];P.FR=[P.FR[0],P.FR[1]+h*Math.max(0,-c)*k,P.FR[2]-l*r*k]};
const ID=(t,o)=>({sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[-.02,0,0],lean:0,roll:0,hit:0,f:F({mouth:.8,up:.4,lx:0,blink:bl(t,o)})});


const HX=-1.6,SX0=.62,JX=DX-1.0,KXX=DX+1.05;
const atHome=t=>t<7.52||t>BACK+.3;
const run=t=>{const u=Math.max(0,t-SRUN);return 4.2*u*u*2.2};
const sofaX=t=>t<PAN?SX0+Math.min(9,run(t))-.12*ss(SUP+.1,SRUN,t)*(t<SRUN?1:0):SX0;
const sofaY=t=>t<PAN?.34*back((t-SUP)/.22)*(t>SUP?1:0)+(t>SRUN?.05*Math.abs(Math.sin(t*28)):0):0;
function yP(t){const P=ID(t,0);let x=HX,yaw=.55,y=0;const talk=t<LONE-.35;const L=Math.sin(t*13);
 if(talk){P.f=F({oh:.55+.5*Math.max(0,L),lx:.6,ly:-.05,up:.35,brow:.3,big:1.05,blink:bl(t,0)});P.head=[-.06+.05*L,.12,.05*Math.sin(t*6.5)];P.lean=.06;const g=Math.sin(t*6.5);P.hl=[-.75,2.6+.45*g,1.05];P.hr=[.85,2.6-.45*g,1.05];
  if(t>CJ&&t<3.7){const k=ss(CJ+.2,CJ+.4,t)*(1-ss(3.5,3.7,t));P.head[1]-=.9*k*ss(2.9,3.5,t);P.f.lx=mix(.6,-.8,ss(2.9,3.4,t));P.f.ly=.7}}
 if(t>4.75&&t<LONE){P.f=F({oh:t<5.3?.4:1.1,lx:t<5.1?-.7:.8,ly:.3,up:.9,big:1.25});P.head=[0,t<5.1?-.4:.25,0];const k=ss(5.3,5.5,t);P.hl=to3([-.95,2.0,.5],[-.95,2.9,.7],k);P.hr=to3([.95,2.0,.5],[.95,2.9,.7],k)}
 if(t>=LONE&&t<7.55){const l=ss(6.0,6.15,t)*(1-ss(6.3,6.45,t));P.f=F({mouth:-.15,lx:t<6.35?-.8*l+.4:0,ly:t>PLOP&&t<7?.9:0,up:.85,brow:-.2,big:1.12,blink:Math.abs(t-6.42)<.05||Math.abs(t-7.05)<.05?.1:1});P.head=[t>PLOP?.15:0,-.45*l+.1,0];P.hl=[-.8,1.35,.3];P.hr=[.8,1.35,.3];yaw=.3;if(t>PLOP-.12&&t<PLOP+.05)P.f=F({oh:.5,up:.7})}
 if(t>=7.52&&t<=BACK+.3){x=JX;yaw=.6;P.hl=[-.8,1.6,.5];P.hr=[.8,1.6,.5];const br=ss(ASK,ASK+.3,t)*(1-ss(SAY,SAY+.15,t));P.hip=1.6+.06*br;P.f=F({mouth:.1,lx:.7,up:.6+.4*br,brow:-.3,big:1.05,blink:br>.5?.12:bl(t,0)});P.head=[-.15*br,.15,0];
  if(t>SAY){const sp=t<GRN+.1;P.hr=to3(P.hr,[.7,2.5,1.1],ss(SAY,SAY+.2,t)*(1-ss(9.3,9.5,t)));P.f=sp?F({oh:.6+.4*Math.max(0,Math.sin(t*18)),lx:.7,up:.8,brow:-.25}):F({mouth:.35,lx:.8,ly:-.1,up:.85,brow:-.25,big:1.1,blink:bl(t,0)})}
  if(t>CAT+.35)P.f=F({mouth:1,lx:.7,up:.6,blink:bl(t,0)});const c=ss(CLAP-.3,CLAP-.03,t)*(1-ss(CLAP+.2,CLAP+.45,t));x=JX+.3*ss(CLAP-.35,CLAP-.05,t);P.hr=to3(P.hr,[.95,3.75,.6],c)}
 if(t>BACK+.3){x=HX+.1;yaw=.25;const w=Math.sin(t*7);P.roll=.04*w;P.head=[-.03,.15,.06*w];P.hl=[-.85,1.7,.6];P.hr=[.85,1.7,.6];P.hl=to3(P.hl,[-1.15,3.3+.25*w,.5],ss(END+.1,END+.4,t)*(1-ss(12.4,12.7,t)));P.f=F({mouth:1,lx:.35,up:.5,blink:bl(t,0)});
  if(t>12.95){const k=ss(12.95,13.15,t)*(1-ss(13.75,13.95,t));P.f=F({oh:k>.4?.9:0,mouth:1,lx:.7,up:.8,blink:bl(t,0)});P.head=[-.1*k,.2,0];P.hr=to3(P.hr,[.8,2.7,1.0],k);P.roll*=1-k}}
 return{P,pos:[x,y,.25],rot:0,yaw}}
function pP(t){const P=ID(t,1);P.sit=1;P.hip=1.32;P.hz=-.3;P.FL=[-.34,.16,1.0];P.FR=[.34,.16,1.0];P.hl=[-.62,1.75,.95];P.hr=[.62,1.75,.95];let yaw=-.4,y=0,x=.42-SX0+sofaX(t);const sy=sofaY(t);
 if(t<UMB){const n=Math.sin(t*9);P.head=[.08*n,-.3,0];P.f=F({mouth:t<.7?.5:.1,lx:-.7,up:.6,brow:-.1,blink:bl(t,.2)});P.hit=.25*Math.max(0,bump(t,.42,.3)+bump(t,.82,.3))}
 if(t>=UMB-.12&&t<PAN){const k=ss(UMB-.12,UMB+.05,t);P.hr=to3(P.hr,[-.18,2.65,1.25],k);P.hl=to3(P.hl,[-.45,2.3,1.2],k);P.head=[0,-.2,.05];P.f=t<SUP?F({mouth:.35,lx:t<CJ+.2?-.5:.6,ly:t>CJ+.2&&t<4?-.0:0,up:.5,blink:t%1.6<.55?.3:1}):F({oh:.9,lx:0,ly:.8,up:1.1,big:1.3})}
 if(t>SUP){const k=ss(SUP,SUP+.2,t)*(t<PAN?1:0);P.FL=to3(P.FL,[-.34,.16+.6,1.25],k);P.FR=to3(P.FR,[.34,.16+.6,1.25],k);y=sy;if(t>SRUN&&t<PAN){P.f=F({mouth:1,lx:.8,up:.9,big:1.1});P.roll=.12}}
 if(t>BACK){const w=Math.sin(t*7+.6);P.roll=.04*w;P.head=[-.02,-.25,.06*w];P.f=F({mouth:1,lx:-.5,up:.5,blink:bl(t,1)});P.hl=[-.62,1.75,.95];P.hr=[.62,1.75,.95];if(t>13.0&&t<14.05){const k=ss(13.02,13.14,t)*(1-ss(13.85,14.0,t));P.f=t<13.75?F({oh:.6,lx:-.8,up:1.05,big:1.25}):F({mouth:.8,lx:-.7,up:.6,blink:.2});P.hr=to3(P.hr,[-.18,2.65,1.25],k);P.hl=to3(P.hl,[-.45,2.3,1.2],k);P.roll*=1-k}}
 return{P,pos:[x,y,-.05],rot:0,yaw}}
function kP(t){const P=ID(t,2);let x=KXX,yaw=-.55,y=0;P.hl=[-.75,1.7,.6];P.hr=[.75,1.7,.6];P.f=F({mouth:.6,lx:-.7,up:.55,blink:bl(t,1)});
 if(t>SAY+.1){P.f=F({mouth:.05,lx:-.8,ly:-.1,up:.9,big:1.15,blink:bl(t,1)});P.head=[0,0,.13*ss(SAY+.1,SAY+.3,t)*(1-ss(GRN,GRN+.2,t))]}
 if(t>GRN+.05){const k=ss(GRN+.1,CAT-.05,t);P.hl=to3(P.hl,[-.5,1.75,1.2],k);P.hr=to3(P.hr,[.3,1.6,1.3],k);P.hit=.35*Math.max(0,bump(t,CAT,.4));P.f=F({mouth:1,lx:t<CAT?-.5:-.1,ly:t<CAT?-.2:-.8,up:.7,blink:bl(t,1)})}
 if(t>CAT+.12){const n=t<CLAP-.35?Math.sin((t-CAT)*15):0;P.head=[.12*n,-.1,0];const c=ss(CLAP-.3,CLAP-.03,t)*(1-ss(CLAP+.2,CLAP+.45,t));P.hl=to3(P.hl,[-.95,3.75,.6],c);x=KXX-.32*ss(CLAP-.35,CLAP-.05,t);if(t>CLAP-.3)P.f=F({mouth:1,lx:-.8,up:.6,blink:bl(t,1)})}
 return{P,pos:[x,y,.25],rot:0,yaw}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);if(R[0].pos){o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.rot=R.reduce((s,r)=>s+r.rot,0)/5;o.yaw=R.reduce((s,r)=>s+r.yaw,0)/5}return o};


// Blasen: Startzeit, Ziel, Prellpunkt
const BL_=[];{const add=(t0,k)=>BL_.push({t0,k,i:BL_.length});[-.32,-.05,.2,.44,.7,.92].forEach(t=>add(t,'p'));[1.12,1.36,1.56].forEach(t=>add(t,'u'));[1.66,1.88,2.1,2.3].forEach(t=>add(t,'c'));[2.75,3.0,3.24,3.48,3.7].forEach(t=>add(t,'f'));[4.0,4.25,4.5].forEach(t=>add(t,'n'));add(PLOP-.05,'x')}
const SLOT=[[6,-.95,.17],[5,-.67,.52],[3,-.1,.87],[2,.2,1.22]].flatMap(([n,x,y])=>[...Array(n)].map((_,j)=>v(x+.56*j,y,.98)));BL_.filter(b=>b.k!='f'&&b.k!='x').forEach((b,j)=>{const jj=j<6?[2,3,1,4,0,5][j]:j<11?6+[2,1,3,0,4][j-6]:j;b.rest=SLOT[jj]});
const cY=new THREE.Color(YE),cG=new THREE.Color(GR);
function pose(t){t0=t;
 for(const[m,fn]of[[Y,yP],[P_,pP],[K,kP]]){const o=sm(fn,t);if(m==Y&&Math.abs(t-7.52)<.06||m==Y&&Math.abs(t-BACK-.3)<.06){o.pos=fn(t).pos;o.yaw=fn(t).yaw}m.g.position.set(...o.pos);m.g.rotation.set(0,o.yaw,o.rot);m.set(o.P);m.g.updateWorldMatrix(true,true)}
 const sx=sofaX(t),sy=sofaY(t),away=t>LONE+.05&&t<BACK;
 SO.position.set(sx,sy,-.05);SO.rotation.z=t>SRUN&&t<PAN?-.06+.03*Math.sin(t*28):0;SO.visible=P_.g.visible=!away;
 SLG.forEach((q,i)=>{const on=t>SUP&&!away&&t<PAN;q.l.g.visible=q.f.visible=on;if(!on)return;const ph=t*28+(i%2?Math.PI:0)+(i>1?Math.PI:0),r=t>SRUN?1:0,ft=v(sx+q.x+.28*Math.sin(ph)*r,.07+.16*Math.max(0,Math.cos(ph))*r,q.z-.0);q.f.position.copy(ft);q.f.rotation.y=r?1.2:0;q.l.set(v(sx+q.x,sy+.28,q.z-.05),ft,.26,.26,v(.3,0,1))});
 // Schirm
 {const k=t<PAN?back((t-UMB)/.25)*(t>UMB?1:0):t>13?back((t-13.05)/.2)*(t>13.05?1:0)*(1-ss(13.85,14.0,t)):0;UM.visible=k>.02&&!away;const h=P_.HR.getWorldPosition(v());UM.position.set(h.x-.12,h.y+.52,h.z);UM.rotation.z=.42+.05*Math.sin(t*20)*(t<2?1:0);UM.scale.set(k,mix(1.3,1,cl(k)),k)}
 // Katze
 {const p={h:.1,sq:0,roll:0,w:0,hl:[-.13,.14,.26],hr:[.13,.14,.26],cs:false,hy:-.35,f:F({mouth:.6,lx:-.6,up:.4,blink:bl(t,2)})};let pos=v(sx+1.02,sy+.87,-.02),yaw=0,vis=true;
  if(t>CATH-.05&&t<CJ){p.sq=Math.max(0,bump(t,1.98,.3)+bump(t,2.2,.3)+bump(t,2.42,.3));p.f=F({mouth:-.5,lx:-.5,up:.0,brow:.3,blink:t%.22<.1?.2:.7})}
  if(t>=CJ&&t<PAN){const u=cl((t-CJ)/.28);pos=arc(v(SX0+1.02,.87,-.02),v(1.5,0,1.5),u,.35);p.cs=true;p.hr=[.34,.3,.1];p.hl=[-.3,.35,.1];p.hy=0;p.f=F({mouth:-.2,lx:-.3,ly:0,up:.1,brow:.15,blink:.5});if(u>=1){const w=t-CJ-.28;pos.x=1.5-3.6*w;pos.y=0;p.w=ss(0,.1,w);yaw=-.75*ss(0,.12,w);p.roll=.05*Math.sin(t*22);p.h=.16;p.hy=.3;if(pos.x<-4)vis=false}}
  if(t>PAN&&t<BACK)vis=false;
  if(t>BACK){const w=Math.sin(t*7);p.roll=.05*w;p.f=F({mouth:1,lx:-.4,up:.4,blink:bl(t,2)});if(t>13.05&&t<13.8)p.f=F({oh:.6,lx:-.6,up:1,big:1.3})}
  CT.g.visible=vis;CT.g.position.copy(pos);CT.g.rotation.y=yaw;CT.g.scale.setScalar(1.12);CT.set(p);CT.g.updateWorldMatrix(true,true)}
 // Fisch
 {let pos=v(2.12,.84,-.1),lg=0,w=0,yaw=0,vis=true;if(t>FJ&&t<PAN){lg=back((t-FJ)/.2)*.3;const u=cl((t-FJ-.22)/(FL_-FJ-.22));pos=arc(v(2.12,.84,-.1),v(1.65,0,1.5),u,.35);if(t>FL_){const q=t-FL_;pos.x=1.65-3.9*q;w=ss(0,.1,q);yaw=-.4*w;if(pos.x<-4)vis=false}}
  if(t>PAN&&t<BACK)vis=false;const lift=lg+(w?.05*Math.abs(Math.sin(t*24)):0);FB.visible=vis;FB.position.set(pos.x,pos.y+lift,pos.z);FB.rotation.z=.07*Math.sin(t*24)*w+.05*(bump(t,3.05,.3)+bump(t,3.3,.3)+bump(t,3.55,.3));
  FI.position.set(-.05+.04*Math.sin(t*2.2),.33+.02*Math.sin(t*3),.1);FI.rotation.y=-.25;FI.scale.setScalar(1.18);FT.rotation.y=.5*Math.sin(t*(t>FH&&t<PAN?26:9));
  fF(t<FH-.05?F({mouth:.5,lx:-.8,up:.3,blink:bl(t,3)}):t<PAN?F({mouth:-.6,lx:-.3,up:.1,brow:.35,blink:t<FJ?.65:.8}):t>13.05&&t<13.8?F({oh:.7,lx:-.6,up:1,big:1.3}):F({mouth:1,lx:-.4,up:.4,blink:bl(t,3)}));
  fL.forEach((q,i)=>{const on=vis&&lg>.02;q.l.g.visible=q.f.visible=on;if(!on)return;const s=i?1:-1,ph=t*24+i*Math.PI,ft=v(pos.x+s*.16-.2*Math.sin(ph)*w,pos.y+.07+.12*Math.max(0,Math.cos(ph))*w,pos.z+.06);q.f.position.copy(ft);q.f.rotation.y=-1.0*w;q.l.set(v(pos.x+s*.14,pos.y+lift+.08,pos.z),ft,.2,.2,v(0,0,1))})}
 // Blasen
 const mth=(tt)=>{const h=Y.head;return h.localToWorld(v(0,-.28,.78))};
 BB.forEach(b=>b.g.visible=false);
 BL_.forEach(({t0:a,k,i,rest:RS},n)=>{const b=BB[i],u=t-a;if(u<0||t>PAN+.35)return;b.g.visible=true;const m=mth(),R=q=>hash(i,q),d=k=='x'?.35:.42;let tg,rest;const fl=.17;
  if(k=='p'){tg=v(.42+R(1)*.3-.15,2.0+R(2)*.4,.75);rest=v(-.75+i*.33,fl,1.05+.35*R(3))}
  if(k=='u'){tg=v(.0,2.35,1.0);rest=v(-.9+R(4)*.5,fl+.34*(i%2),1.0+.2*R(3))}
  if(k=='c'){tg=v(SX0+1.0,1.95,.2);rest=v(1.1+R(4)*.7,fl,1.25+.2*R(3))}
  if(k=='f'){tg=v(2.12,1.72,-.0)}
  if(k=='n'){tg=v(.6+R(1)*.6,1.6,.9);rest=v(.2+R(4)*1.2,fl+.33,1.15)}
  if(k=='x'){tg=v(-1.0,1.5,1.0);rest=v(-.95,fl,1.2)}
  if(RS)rest=RS.clone();const s=ss(0,.2,u)*(k=='x'?.7:1);let p,rz;if(u<d){const q=u/d;p=arc(m,tg,q,k=='f'?.7:.25);rz=.4*Math.sin(u*14+i)}
  else if(k=='f'){const q=(u-d)/.35;p=tg.clone();p.y-=.95*q;b.g.scale.setScalar(Math.max(.001,s*(1-1.2*q)));b.g.position.copy(p);if(q>.85)b.g.visible=false;return}
  else{const q=cl((u-d)/.38);p=arc(tg,rest,q,k=='u'?.55:.18);rz=mix(.4,(R(6)-.5)*.16,q)+(q<1?6.28*q*(i%2?1:-1):0);if(t>SRUN&&t<LONE&&k!='x'){const z=Math.max(0,1-Math.abs(sofaX(t)-rest.x)/.9);p.y+=.25*z}}
  b.g.position.copy(p);b.g.rotation.set(0,.1,rz);b.g.scale.setScalar(s*(1+.0))});
 // die eine Blase im Job, wird grün
 {const vis=t>SAY+.05;GB.g.visible=vis;if(vis){const m=mth(),a=v(DX+.02,2.92,.75),h=K.HL.getWorldPosition(v()).lerp(K.HR.getWorldPosition(v()),.5).add(v(-.14,.24,.14)),bs=v(DX,3.0,-.2);let p,s,r=0;if(t<GRN+.12){const u=ss(SAY+.05,GRN-.05,t);p=m.lerp(a,u);s=mix(.2,1.75,u)}else if(t<CAT){const u=eio((t-GRN-.12)/(CAT-GRN-.12));p=a.clone();p.x=mix(a.x,h.x,Math.pow(u,2.4));p.y=mix(a.y,h.y,1-Math.pow(1-u,1.6));p.z=mix(a.z,h.z,u);s=mix(1.75,1.5,u)}else if(t<CLAP-.35){p=h;s=1.5}else{const u=eio((t-CLAP+.35)/.4);p=h.clone();p.x=mix(h.x,bs.x,1-Math.pow(1-u,2.4));p.y=mix(h.y,bs.y,Math.pow(u,1.6));p.z=mix(h.z,bs.z,Math.pow(u,3));s=mix(1.5,1.9,u);r=0}
  if(t>BACK+.3){p=v(SX0+.52,1.02+.03*Math.abs(Math.sin(t*7)),.18);s=1.55;r=.06*Math.sin(t*7)}
  const pop=1+.3*Math.max(0,bump(t,GRN,.4)),sq=Math.max(0,bump(t,CAT,.4));GB.g.position.copy(p);GB.g.rotation.set(0,0,r);GB.g.scale.set(s*pop*(1+.2*sq),s*pop*(1-.2*sq),s*pop);const g=ss(GRN-.04,GRN+.06,t);GB.m.color.copy(cY).lerp(cG,g);GB.m.emissive.set(GR);GB.m.emissiveIntensity=.14*g;GB.f(t<GRN?F({mouth:-.1,up:.8,brow:-.3,lx:.4}):F({mouth:1,up:.5,lx:t<CAT?.6:-.3,blink:bl(t,.6)}))}}
 LTm.emissiveIntensity=.9*ss(CLAP,CLAP+.08,t);BU.rotation.z=.012*Math.sin(t*40)*(t>CLAP&&t<BACK+.3?1:0);BU.position.y=.05*Math.max(0,bump(t,CLAP,.4));
 let q=0;DR.forEach(o=>{o.visible=false});const du=(t1,X,Yy,n,s,Z=.4)=>{const u=(t-t1)/.65;if(u<0||u>1){q+=n;return}for(let i=0;i<n;i++){const o=DR[q++],d=i%2?1:-1;o.visible=true;o.position.set(X+d*(.15+s*eo(u)*(.4+hash(i,t1))),Yy+.05+.35*s*hash(i,3)*eo(u),Z+(hash(i,5)-.4)*.5);o.scale.setScalar((.04+.08*hash(i,7))*(1-u*u)*Math.min(1.4,s+.4))}};
 du(CJ+.28,1.5,0,8,.4,1.2);[3.17,3.42,3.66,3.9].forEach(a=>du(a,2.12,1.62,6,.35,0));du(FL_,1.65,0,8,.4,1.2);du(SRUN,SX0,0,16,1.1,.4);du(SRUN+.2,1.6,0,12,.8,.4);du(CAT,KXX,1.7,8,.5,1.0);du(CLAP,DX,2.4,10,.4,.7)}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,206,0,1340],[PAN,206,0,1340],[7.8,206,DX,1340],[BACK,206,DX,1340],[END,200,.1,1300],[END+.4,196,.1,1275],[99,196,.1,1275]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[SRUN,.05],[CLAP,.06]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.05,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.98,['Wer hört jeden Abend','von deinem Job?'],92],[4.02,7.72,['Nur im Job','weiss es niemand.'],108],[7.8,10.85,['«Können wir','das ändern?»'],116],[END,99,['Sag heute einen','Satz im Job.'],108]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:322)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
