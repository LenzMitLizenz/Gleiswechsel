import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t157 Megafon: Kritik laut vor allen, Lob ganz leise. Ein Megafon auf Beinen am Esstisch, dann am Packtisch. Szene als draw(t). Technik (limb, face, mkMan, smo, Staub) von t140 bis t156, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const SW=3.4,G1=4.05,B3=4.45,G2=5.0,B4=5.45,B4E=6.25,FLR=6.55,WH0=7.05,ASK=7.7,GRN=8.55,HOPM=9.75,PR=10.2,END=11.3;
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


const WZ=-1.9,WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);
box(M(WH),scene,16,.24,7.4,0,-.12,1.0);box(WM,scene,16,5.1,.2,0,2.55,WZ-.1,.005);box(M(WH),scene,16,.22,.08,0,.11,WZ+.05,.02);
// Zuhause
const HO=new THREE.Group(),JO=new THREE.Group();scene.add(HO,JO);
{const g=new THREE.Group();HO.add(g);g.position.set(-1.75,3.5,WZ+.06);box(M(BL),g,1.5,1.15,.1,0,0,0);box(M(WH),g,1.28,.93,.1,0,0,.03);sph(M(YE),g,[.2,.2,.05],[.25,.16,.08]);const m=mesh(new THREE.ConeGeometry(.42,.55,4),M(S3),g);m.scale.z=.1;m.position.set(-.18,-.16,.09);
 box(M(BD),HO,1.5,2.1,.35,2.35,1.05,WZ+.25,.06);box(M(BL),HO,1.36,.6,.06,2.35,.6,WZ+.44,.04);box(M(BL),HO,1.36,.6,.06,2.35,1.4,WZ+.44,.04);const p=mesh(new THREE.CylinderGeometry(.2,.15,.34,28),M(WH),HO);p.position.set(2.65,2.27,WZ+.3);for(let i=0;i<5;i++){const l=sph(M(BL),HO,[.08,.32,.05],[2.65+(i-2)*.12,2.68+.08*(i%2),WZ+.3]);l.rotation.z=-(i-2)*.32}
 const l=new THREE.Group();HO.add(l);l.position.set(.6,0,-.5);const c=mesh(new THREE.CylinderGeometry(.025,.025,.7,8),M(S1),l);c.position.y=4.8;const h=mesh(new THREE.CylinderGeometry(.14,.55,.4,40),M(YE),l);h.position.y=4.3;const q=sph(M(CM,{emissive:CM,emissiveIntensity:.5}),l,[.18,.18,.18],[0,4.12,0]);q.castShadow=false}
// Lager
{const m=M(BD);for(const x of[-3.6,-.95,1.7,4.35])box(m,JO,.12,4.6,.6,x,2.3,WZ+.4,.03);for(const y of[1.2,2.75,4.25])box(M(AP),JO,8.1,.1,.66,.4,y,WZ+.4,.03);const C=[AP,WH,BL,AP,YE,WH];let k=0;for(const y of[1.25,2.8,4.3])for(let i=0;i<9;i++){const x=-3.2+i*.88,w=.6+.14*((i*7+k)%3)/2,h=.55+.3*((i*5+k*3)%4)/3;if(Math.abs(x+.95)<.12||Math.abs(x-1.7)<.12)continue;if((i+k)%5==3)continue;const c=C[(i*2+k)%6];box(M(c),JO,w,Math.min(h,y>4?.5:.95),.5,x,y+Math.min(h,y>4?.5:.95)/2,WZ+.4,.04);box(M(c==WH?S3:WH),JO,.12,.02+Math.min(h,.5)*.4,.02,x,y+h*.6,WZ+.655,.005);k++}}
// Tisch
const TY=1.08,TB=new THREE.Group();scene.add(TB);box(M(AP),TB,4.6,.14,1.35,1.15,TY-.07,.1,.05);for(const[x,z]of[[-.98,.62],[3.2,.62],[-.98,-.42],[3.2,-.42]])box(M(AP),TB,.13,1.0,.13,x,.5,z,.03);
const DI=[];for(const x of[-.55,.62]){const g=new THREE.Group();scene.add(g);g.position.set(x,TY,.42);const p=mesh(new THREE.CylinderGeometry(.33,.22,.05,40),M(WH),g);p.position.y=.03;sph(M(YE),g,[.19,.1,.19],[0,.09,0]);sph(M(AP),g,[.07,.06,.07],[.04,.18,.03]);DI.push(g)}
{const g=new THREE.Group();scene.add(g);g.position.set(.05,TY,.3);const c=mesh(new THREE.CylinderGeometry(.1,.08,.28,24),M(BL),g);c.position.y=.14;DI.push(g)}
const PK=[[-.55,.62,.42,.5,WH,.2],[.1,.42,.36,.42,YE,.32],[.62,.52,.5,.46,BL,.15]].map(([x,w,h,d,c,z],i)=>{const g=new THREE.Group();scene.add(g);box(M(c),g,w,h,d,0,h/2,0,.05);box(M(c==WH?S3:WH),g,.1,h+.01,d+.01,0,h/2,0,.01);g.userData=[x,z,i];return g});
// Leute
const YOU=mkMan({shirt:0xffffff,trim:BL,pants:BD,hair:S1,shoe:YE}),FA=mkMan({shirt:YE,trim:0xffffff,pants:S2,hair:S2,shoe:BL,bun:1}),FB=mkMan({shirt:BL,trim:0xffffff,pants:S2,hair:S1,shoe:BL}),ms=.52;for(const p of[YOU,FA,FB])p.g.scale.setScalar(ms);
const mkCap=p=>{const g=new THREE.Group();p.head.add(g);const cm=M(BD);const c=mesh(new THREE.SphereGeometry(.87,36,18,0,7,0,1.25),cm,g);c.position.y=.12;c.rotation.x=-.12;const r=sph(cm,g,[.5,.06,.42],[0,.36,.84]);r.rotation.x=.12;box(M(WH),g,.34,.2,.05,0,.62,.68,.04).rotation.x=-.6;return g},CY=mkCap(YOU),CA=mkCap(FA),CB=mkCap(FB);
const SPOT=new THREE.Group();YOU.ap.add(SPOT);for(const[x,y,r]of[[0,0,.15],[.13,-.08,.08],[-.1,-.13,.07],[.05,.14,.06]]){const o=sph(M(YE),SPOT,[r,r,.05],[x,y,0]);o.castShadow=false}SPOT.position.set(-.18,.92,.6);SPOT.rotation.x=-.1;
// Sterne
const stG=(()=>{const h=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.46:1,a=i*Math.PI/5+Math.PI/2;h[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}h.closePath();return new THREE.ExtrudeGeometry(h,{depth:.25,bevelEnabled:true,bevelSize:.12,bevelThickness:.1,bevelSegments:3}).center()})(),stM=M(YE,{emissive:YE,emissiveIntensity:.25});
const SG=[...Array(34)].map(()=>mesh(stG,stM)),BAD=mesh(stG,stM,YOU.ap),S0=mesh(stG,stM);
// Megafon: Trichter zeigt nach -x, Füsse im Ursprung
const MG=new THREE.Group();scene.add(MG);const mY=M(YE,{emissive:YE,emissiveIntensity:.1,side:THREE.DoubleSide}),mI=M(BD,{side:THREE.DoubleSide});const HN=new THREE.Group();MG.add(HN);HN.position.y=.72;
const ln=new THREE.LatheGeometry([[.0,.62],[.15,.62],[.17,.58],[.17,.36],[.21,.3],[.24,.1],[.3,-.12],[.42,-.34],[.56,-.48]].map(q=>new THREE.Vector2(q[0],q[1])),56),li=new THREE.LatheGeometry([[0,.0],[.2,-.02],[.28,-.14],[.4,-.355],[.545,-.485]].map(q=>new THREE.Vector2(q[0],q[1])),56);
const HX=new THREE.Group();HN.add(HX);HX.rotation.z=-Math.PI/2;const hO=mesh(ln,mY,HX);mesh(li,mI,HX);{const r=mesh(new THREE.TorusGeometry(.555,.035,14,60),M(WH),HX);r.rotation.x=Math.PI/2;r.position.y=-.485;const q=mesh(new THREE.TorusGeometry(.19,.035,12,40),M(WH),HX);q.rotation.x=Math.PI/2;q.position.y=.33}
const HF=new THREE.Group();HN.add(HF);HF.position.set(.17,.08,0);const mf=face(HF,.27,.125,.115,.02),mm=HF.children.slice(-2);
const ML=[-1,1].map(s=>{const g=new THREE.Group();MG.add(g);g.position.set(s*.13+.08,.5,0);const l=mesh(new THREE.CapsuleGeometry(.06,.3,6,14),M(BD),g);l.position.y=-.24;sph(M(WH),g,[.15,.08,.11],[-.04,-.43,.02]);return g});
const RG=[...Array(9)].map(()=>{const o=mesh(new THREE.TorusGeometry(1,.07,12,50),new THREE.MeshBasicMaterial({color:BL,transparent:true}));o.castShadow=o.receiveShadow=false;return o});
const DU=[];for(let i=0;i<80;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const BL_=[[-.2,.85,1.1],[1.75,2.5,1.1],[B3,4.98,1.6],[B4,B4E,2.2]];
const win=t=>BL_.reduce((s,[a,b,k])=>Math.max(s,ss(a,a+.09,t)*(1-ss(b-.05,b+.12,t))*k),0);
const PX=-1.95,GP=v(-1.13,TY+.02,.38),HY=4.2*ms;
function youP(t){const bl=Math.abs((t%2.9)-1.45)<.06,w=t<B4?win(t):0;const fl=Math.sin(t*46);
 let pos=v(PX,0,.35),rot=0,P={sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.95,1.5,.45],hr:[.95,1.6,.5],head:[0,.4,0],lean:0,roll:0,hit:0,f:F({mouth:.5,lx:.6,up:.3,blink:bl?.1:1})};
 if(t<3.3){const sh=ss(.95,1.15,t)*(1-ss(1.65,1.8,t));P.head=[.35*sh,.4-.3*sh,0];P.f=sh>.4?F({mouth:-.4,ly:-.9,lx:.1,up:.6,brow:-.3}):t>2.6?F({mouth:-.6,lx:t<2.95?.8:-.1,ly:.1,up:.5,brow:-.35,blink:bl?.1:1}):P.f;P.hr=[mix(.95,-.05,Math.max(sh,ss(2.55,2.75,t))),mix(1.6,2.35,Math.max(sh,ss(2.55,2.75,t))),mix(.5,1.0,Math.max(sh,ss(2.55,2.75,t)))]}
 else if(t<B3){const u=ss(4.05,4.35,t);P.f=t<4.05?F({mouth:.8,lx:.3,ly:t<3.95?.7:0,up:.6}):F({mouth:-.5,lx:.8,ly:.4,up:.8,brow:-.3,big:1.1});P.hl=[-.95,1.5,.45];P.hr=[mix(.9,1.0,u),mix(1.9,2.6,u),.8];P.roll=.08*u}
 else if(t<B4+.02){const u=ss(5.05,5.35,t);P.hl=[mix(-1.0,.62,u),mix(1.6,2.05,u),mix(.5,.35,u)];P.hr=[mix(.95,1.42,u),mix(1.7,2.05,u),mix(.5,.1,u)];P.f=F({mouth:-.7,lx:.8,ly:.6,up:.9,brow:-.4,big:1.15})}
 if(w>.02){const k=Math.min(1,w/1.1),g=Math.max(0,w-1.0);P.roll+=.26*k+.16*g+.025*fl*k;P.hip-=.12*k;P.hl=[-1.25,2.2+.25*k+.12*fl*k,.4];P.hr=[.35,2.9+.1*fl,1.05];P.head=[-.05,.45,.12*k];P.f=F({mouth:-.8,oh:fl>0?.8:.6,lx:.3,up:.2,brow:.35,blink:.22});pos.x-=.32*g*ss(B3,B3+.35,t);P.FR=[.42,.16,.1]}
 if(t>B4&&t<ASK+.1){const k=ss(B4,B4+.16,t),d=cl((t-B4E)/(FLR-B4E));rot=-1.5*k+.09*Math.sin(t*31)*k*(d>0?0:1);const hang={sit:0,hip:1.62,hz:0,FL:[-.26+.22*Math.sin(t*33),.05,.05],FR:[.26+.22*Math.sin(t*33+1.6),.08,.05],hl:[-.24,4.2,.1],hr:[.24,4.2,.1],head:[.0,.35,.0],lean:0,roll:0,hit:0,f:F({mouth:-.8,oh:fl>0?1:.7,lx:.2,up:.4,brow:.3,blink:.3})};
  const g=GP.clone().add(v(Math.sin(rot)*HY,-Math.cos(rot)*HY,0));pos=pos.clone().lerp(g,k);P=mixP(P,hang,k);
  const SI={sit:1,hip:.5,hz:-.1,FL:[-.42,.2,1.35],FR:[.42,.2,1.35],hl:[-.95,.35,.25],hr:[.95,.35,.25],head:[.1,.5,.06],lean:-.06,roll:0,hit:0,f:F({mouth:-.3,lx:.6,ly:.3,up:.4,brow:-.2,blink:bl?.1:1})};
  if(t>B4E){const q=v(-2.1,.0,.45);rot=-1.5*(1-ss(0,.8,d));pos=g.lerp(q,eio(d));pos.y=mix(g.y,q.y,d*d);if(d>=1)pos=q.clone();P=mixP(hang,SI,ss(.2,.95,d));if(d<1)P.f=F({mouth:0,oh:1,up:1,big:1.2});else{const b=bump(t,FLR,.35);P.hip-=.12*b;P.hit=.5*Math.max(0,b);if(t<FLR+.4)P.f=F({mouth:0,oh:.6,up:.2,blink:.12});const e=ss(6.95,7.1,t)*(1-ss(7.4,7.5,t));P.hr=[mix(.95,1.0,e),mix(.35,2.35,e),mix(.25,.35,e)];P.roll=-.14*e;P.head=[.02,.5,-.1*e];if(t>7.0)P.f=F({mouth:.15,lx:.8,ly:.5,up:.75,blink:bl?.1:1})}
   const st=eio((t-7.42)/.26);if(st>0){const K={sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.95,1.5,.45],hr:[1.05,2.4,.8],head:[0,.5,0],lean:0,roll:0,hit:0,f:F({mouth:.6,lx:.7,up:.4})};P=mixP(P,K,st);pos.lerp(v(PX,0,.35),st)}}}
 if(t>=ASK-.02){const tk=ss(ASK-.1,ASK,t)*(1-ss(8.5,8.65,t)),e=ss(8.65,8.9,t)*(1-ss(9.55,9.75,t)),c=ss(PR+.05,PR+.3,t);pos=v(PX,0,.35);P.hl=[-.95,1.5,.45];P.hr=[mix(1.0,1.05,tk),mix(1.5,2.45+.12*Math.sin(t*9),tk),.8];P.head=[.03,.5,0];P.f=F({mouth:.7,lx:.75,ly:.1,up:.45,oh:tk>.5&&t<8.45&&Math.sin((t-ASK)*15)>-.1?.6:0,blink:bl?.1:1});
  if(e>0){P.roll=-.12*e;P.hr=[mix(1.0,1.0,e),mix(1.5,3.15,e),mix(.8,.5,e)];const n=Math.max(0,Math.sin((t-8.95)*11))*tw(t,8.95,9.55);P.head=[.03+.2*n,.45,-.1*e];P.f=F({mouth:.8,lx:.7,ly:.2,up:.4})}
  if(c>0){const j=t<11.1?Math.abs(Math.sin((t-PR)*6.2)):0;const r=ss(11.0,11.3,t);pos.y=.42*j*c*(t>PR+.1);const jj=[-1.2,3.3,.4],kk=[1.2,3.3,.4],hh=[-.95,1.5,.45],ch=[1.0,1.75,.6];P.hl=P.hl.map((x,i)=>mix(x,mix(jj[i],hh[i],r),c));P.hr=P.hr.map((x,i)=>mix(x,mix(kk[i],ch[i],r),c));P.head=[r*.05,mix(.3,.25,r),.05*r];P.f=F({mouth:1,lx:r>.5&&t<12.2?-.1:.4,ly:r>.5&&t<12.2?-.5:.1,up:.6,blink:bl?.1:1})}}
 return{P,pos:[pos.x,pos.y,pos.z],rot}}
const sm2=t=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>youP(Math.max(0,t+d))),o=smo(youP,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.rot=R.reduce((s,r)=>s+r.rot,0)/5;return o};
const HP=v(),NRM=v();
function pose(t){const bl=Math.abs((t%2.3)-1.1)<.06,w=win(t);
 // Umbau
 const sl=eio((t-SW)/.5);HO.position.x=-9.5*sl;JO.position.x=10.5*(1-sl);HO.visible=sl<1;JO.visible=sl>0;
 DI.forEach((g,i)=>{const k=1-ss(SW-.02+.05*i,SW+.14+.05*i,t);g.visible=k>.02;g.scale.setScalar(Math.max(.01,k));const q=[-.55,.62,.05][i];g.position.x=q-.12*Math.min(1,w)-.02*Math.sin(t*50+i)*Math.min(1,w)+(t>1.7?0:0)});
 PK.forEach(g=>{const[x,z,i]=g.userData,t0=3.72+.1*i,u=cl((t-t0+.35)/.35);g.visible=t>t0-.35;const b=bump(t,t0,.3);g.position.set(x,TY+2.7*(1-u*u),z);g.rotation.set(0,.12*(i-1),0);g.scale.set(1+.1*b,1-.18*b,1+.1*b);
  if(i==0&&t>B4+.12){const k=(t-B4-.12);g.position.x=x-k*9;g.position.y=TY+k*2;g.rotation.z=k*9;g.visible=k<.45}else if(t>B3){const j=Math.min(1,w);g.position.x-=.03*Math.sin(t*50+i)*j;g.rotation.z=.05*j}});
 // Du
 const{P,pos,rot}=sm2(t);YOU.g.position.set(...pos);YOU.g.rotation.z=rot;YOU.set(P);const spv=t<PR+.55;SPOT.visible=spv&&t<SW+.3||false;
 const cap=(g,t0)=>{const u=cl((t-t0+.3)/.3);g.visible=t>t0-.3;g.position.set(0,3.5*(1-u*u),0);g.rotation.set(0,0,0);const b=bump(t,t0,.3);g.scale.set(1,1-.15*b,1)};cap(CY,3.9);cap(CA,3.98);cap(CB,4.06);
 if(t>B3+.1){const k=t-B3-.1;CY.position.set(-k*9,k*6-k*k*3,0);CY.rotation.z=k*10;CY.visible=k<.5}
 // Die zwei hinter dem Tisch: schauen zu dir, ducken sich, klatschen am Schluss
 [[FA,-.28,0],[FB,.72,.6]].forEach(([p,x,o])=>{const st=t<GRN?1:0,wr=ss(8.7,9.0,t)*(1-ss(PR-.2,PR,t)),c=ss(PR+.1+o*.2,PR+.35+o*.2,t),k=Math.min(1,w/1.1),big=Math.max(0,(w-1.1));const away=ss(6.6,6.8,t)*(1-ss(7.55,7.8,t));
  const cl1=.18+.3*Math.abs(Math.sin(t*11+o*2))*(t>13.6?0:1);let hl=[-.9,2.05,1.1],hr=[.9,2.05,1.1];const pk=Math.sin(t*7+o*4)*wr;hl=[-.6,2.15+.15*pk,1.2];hr=[.6,2.15-.15*pk,1.2];if(c>0){hl=hl.map((q,i)=>mix(q,[-cl1,2.75,1.25][i],c));hr=hr.map((q,i)=>mix(q,[cl1,2.75,1.25][i],c))}
  const hy=mix(mix(-.5,.55,away),mix(.1,-.45,c),t>GRN?Math.max(wr,c):0),hx=wr*.3*(1-c)+.03;
  let f=F({mouth:-.25,lx:-.75,ly:-.1,up:.55+.3*k,big:1+.12*k,blink:bl&&w<.1?.1:1});if(away>.5)f=F({mouth:.2,lx:.75,ly:.5,up:.5,oh:.35});if(t>ASK+.1)f=F({mouth:.4,lx:-.7,up:.5,blink:bl?.1:1});if(wr>.5)f=F({mouth:.7,lx:0,ly:-.6,up:.3,blink:bl?.1:1});if(c>.5)f=F({mouth:1,lx:-.7,up:.55,blink:bl?.1:1});
  const du=.55*Math.max(0,bump(t,B4+.05,.6))+.5*ss(B4,B4+.15,t)*(1-ss(B4E,B4E+.3,t));p.g.position.set(x+.0,.12*c*Math.abs(Math.sin(t*6+o*3))*(t<12.5?1:0),-1.0);p.set({sit:0,hip:1.62-.5*du,hz:0,FL:[-.33,.16,.1],FR:[.33,.16,.1],hl,hr,head:[hx,hy,0],lean:.05,roll:.1*k+.03*Math.sin(t*46)*k,hit:.2*du,f})});
 // Megafon
 const inh=t0=>ss(t0-.4,t0-.06,t)*(1-ss(t0-.05,t0+.03,t)),I=Math.max(inh(1.75),inh(B3),inh(B4));
 const S=t<G1?1.15:t<G2?mix(1.15,1.6,back((t-G1)/.35)):t<B4E+.08?mix(1.6,2.1,back((t-G2)/.38)):t<GRN?mix(2.1,.56,eio((t-B4E-.08)/.3)):mix(.56,1.15,back((t-GRN)/.35));
 const rn=eio((t-6.62)/.42),hm=cl((t-HOPM)/.38);let mx=mix(mix(1.8,1.72,ss(G1,G1+.3,t)),1.38,ss(G2,G2+.3,t));mx=mix(mx,-.62,rn);if(t>GRN)mx=mix(-.62,-.42,ss(GRN,GRN+.3,t));mx=mix(mx,1.9,eio(hm));const my=TY+hopv(hm,.9)+(t<.1?0:.06*Math.abs(Math.sin(t*26))*tw(t,6.62,7.04));
 let yaw=.42;if(t>6.6&&t<GRN)yaw=.55+.9*Math.sin((t-6.6)*9)*tw(t,6.6,6.95)*0;const fp=eio((t-GRN)/.4);if(t>GRN)yaw=mix(.55,Math.PI+.15,fp);if(t>HOPM)yaw=mix(Math.PI+.15,Math.PI*2+.62,eio(hm));
 const pr=[PR,11.0,11.9,12.9].reduce((s,a)=>Math.max(s,ss(a,a+.06,t)*(1-ss(a+.22,a+.42,t))),0),wk=Math.min(1,w)+pr;
 MG.position.set(mx+.06*Math.min(1,w)*(1+Math.sin(t*60)*.4),my,.35);const b=bump(t,HOPM+.38,.35)+bump(t,GRN+.2,.25)*.6+bump(t,G1+.25,.2)*.5;MG.scale.set(S*(1+.12*b),S*(1-.16*b),S*(1+.12*b));MG.rotation.set(0,yaw,0);
 HN.rotation.z=-.1*I*1.6+.06*Math.min(1,w)-.3*ss(PR-.2,PR-.02,t)*1.0+.03*Math.sin(t*70)*wk;HX.scale.set(1+.16*wk+.03*Math.sin(t*64)*wk-.14*I,1+.1*wk-.16*I,1+.16*wk-.14*I);
 mI.color.set(t>GRN+.02?GR:BD);mY.color.set(t>GRN+.02?GR:YE);mY.emissive.set(t>GRN+.02?GR:YE);
 const run=tw(t,6.62,7.04);ML.forEach((l,i)=>l.rotation.z=run*.7*Math.sin(t*34+i*Math.PI)+(hm>0&&hm<1?(i?-.5:.5):0));
 HF.rotation.y=t>GRN&&t<HOPM+.19?Math.PI-.15:-.38;const back2=t>GRN&&t<HOPM+.19;HF.position.z=back2?0:0;
 let fc=F({lx:-.6,up:.3,brow:.45,blink:bl?.1:1});if(I>.3)fc=F({lx:-.5,up:.8,brow:.2,big:1.12});if(w>.3)fc=F({lx:-.5,up:0,brow:.6,blink:.42});if(t>6.35&&t<ASK+.1){fc=F({lx:t<6.75?.8:t<7.0?-.8:-.6,ly:.0,up:.5,big:1.15});if(t>WH0&&t<7.35)fc=F({lx:-.5,up:.3,blink:.3})}if(t>=ASK+.1)fc=F({lx:-.6,ly:.5,up:1,big:1.25,blink:tw(t,8.25,8.33)?.1:1});if(back2)fc=F({lx:.5,up:.4,blink:t>8.95&&t<9.55?.5:1});if(t>HOPM+.19)fc=F({lx:-.2,ly:.1,up:.6,blink:pr>.4?.3:bl?.1:1});mf(fc);mm.forEach(o=>o.visible=false);
 MG.updateWorldMatrix(true,true);const bell=HX.localToWorld(HP.set(0,-.5,0)).clone(),dir=bell.clone().sub(HX.localToWorld(NRM.set(0,0,0))).normalize();
 // Schallringe zu dir
 RG.forEach((o,i)=>{o.visible=false;if(w<=0&&!(t<3))return;const u=((t*2.1+i/9)%1);const te=t-u/2.1*1.0;const wi=win(te);if(wi<.3)return;const L=2.6+.5*wi;const tg=v(-2.35-.4*wi,1.75,.3);const d=tg.clone().sub(bell),p=bell.clone().addScaledVector(d,u);o.visible=true;o.position.copy(p);o.quaternion.setFromUnitVectors(v(0,0,1),d.clone().normalize());const r=(.42+.55*u)*(.75+.33*wi);o.scale.set(r,r,1);o.material.opacity=.9*Math.min(1,u*7)*(1-u*u)});
 // leises Lob: ein winziger Stern plumpst heraus
 {const u=(t-WH0-.08)/.4;S0.visible=u>0&&t<GRN+.1;if(S0.visible){const k=cl(u),x0=-.9;S0.position.set(mix(x0,-1.02,k),k<1?mix(TY+.42,TY+.07,k*k)+hopv(k,.1):TY+.07,.72);S0.rotation.set(-.3,.1,k*2.5);S0.scale.setScalar(.095*Math.min(1,u*4)*(t>GRN?1-cl((t-GRN)/.1):1)+.0001)}}
 // lautes Lob: Sterne für alle
 SG.forEach((o,i)=>{const bi=[0,0,0,0,1,1,2,2,3][i%9],t0=[PR,11.0,11.9,12.9][bi]+.03+.012*(i%7),u=(t-t0);o.visible=u>0;if(!o.visible)return;const r1=Math.abs(Math.sin(i*12.99))%1,r2=Math.abs(Math.sin(i*78.2+1))%1,r3=Math.abs(Math.sin(i*37.7+2))%1;const T=1.05+.45*r2,k=cl(u/T);let tx=mix(-2.75,2.6,(i*.618)%1),tz=.8+.35*r3,ty=.09;if(i%4==1&&tx>-1){tz=.55;ty=TY+.08}const st=v(1.2,TY+1.05,.75);o.position.set(mix(st.x,tx,eo(k*.9+.1*k)),mix(st.y,ty,k*k)+hopv(k,1.5+.7*r1),mix(st.z,tz,k));const spin=(1-k)*(5+4*r1)*(i%2?1:-1);o.rotation.set(-.5*k+(1-k)*spin,spin,.7*r3+spin);o.scale.setScalar((.19+.07*r2)*Math.min(1,u*8)*(i%4==1&&tx>-1?1:1-ss(.8,.98,k))+.0001)});
 BAD.visible=t>PR+.55;if(BAD.visible){const k=back((t-PR-.55)/.3);BAD.position.set(-.05,.84,.72);BAD.rotation.set(-.12,0,.1*Math.sin(t*2));BAD.scale.setScalar(.3*k*(1+.12*bump(t,12.0,.4)))}
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};

const KA=[[0,192,.02,1500],[B3-.4,192,.02,1500],[B3,188,.05,1500],[B4-.1,188,.05,1500],[B4+.2,180,-.3,1500],[6.5,180,-.3,1500],[7.0,194,-.12,1510],[ASK+.3,194,-.12,1510],[GRN+.2,188,0,1500],[END-.3,188,0,1500],[END+.6,154,.03,1310],[99,154,.03,1310]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[-.1,.04],[1.75,.05],[B3,.1],[FLR,.16],[HOPM+.38,.07],[PR,.07]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7)*(1-Math.exp(-(t-a)*45)):0),0)+.03*Math.max(0,win(t)-.9),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.12,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,ZZ,n,s,up=0,dur=.5)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),ZZ+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.13*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(3.72,-.55,TY,.5,6,.6);puff(3.92,.62,TY,.5,6,.6);puff(FLR,-2.1,.1,.6,14,1.3,0,.55);puff(GRN,-.45,1.9,.6,12,1.2,1);puff(HOPM+.38,2.0,TY,.5,8,.8);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.45,['Kritik vor allen.','Daheim okay?'],112],[3.5,7.5,['Im Job: Kritik laut,','Lob ganz leise.'],106],[7.55,11.2,['«Sag es mir bitte','zu zweit.»'],112],[11.3,99,['Lob heute jemanden','vor allen.'],98]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:330)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
