import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t147 Das Signal schläft. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t145, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=14.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const BIRD=1.9,NEST=3.1,EGG=4.2,CHICK=5.2,STILL=5.85,ASK=6.95,POP=7.75,GO=8.25,ARR=10.25;
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.localClippingEnabled=true;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:1,far:60});key.position.set(-4,9,19);key.target.position.set(0,0,0);scene.add(key,key.target);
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
 
 const cap=new THREE.Group();head.add(cap);if(o.cap){const cm=M(YE);const c=mesh(new THREE.SphereGeometry(.85,36,18,0,7,0,1.25),cm,cap);c.position.y=.1;c.rotation.x=-.12;const r=sph(cm,cap,[.5,.06,.42],[0,.34,.82]);r.rotation.x=.12}
 return{g,head,HL,HR,cap,ap:apr,set(p){const hip=v(0,p.hip-(p.hit||0)*.35,p.hz||0),FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);const kb=v(0,p.sit*1.2,1);
  ll.set(hip.clone().add(v(-.27,.02,0)),FL.clone().add(v(0,.18,-.1)),.84,.8,kb);lr.set(hip.clone().add(v(.27,.02,0)),FR.clone().add(v(0,.18,-.1)),.84,.8,kb);const lean=p.lean||0,roll=p.roll||0;tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,roll);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(roll),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62-(p.hit||0)*.15).add(v(0,0,.06));head.rotation.set(...p.head);const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.78,.78,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.78,.78,v(1,-.7,-.3)));f(p.f)}}}
const mixP=(a,b,k)=>{const o={};for(const q in a){o[q]=q=='f'?(k<.5?a.f:b.f):Array.isArray(a[q])?a[q].map((x,i)=>mix(x,b[q][i],k)):mix(a[q],b[q],k)}return o};


const TZ=.35,SX=1.35,ST=8.1;
const tw=(t,a,b)=>t>=a&&t<b?1:0;
// Landschaft wie ein Modell: Boden, Rückwand, Hügel, Sonne, Bäume
const LX=2.9,LW=17.4;box(M(WH),scene,LW,.24,4.9,LX,-.12,.05);const WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.86);box(WM,scene,LW,5.3,.2,LX,2.65,-2.5);
sph(M(YE),scene,[.62,.62,.1],[-1.7,4.3,-2.38]);sph(M(YE),scene,[.62,.62,.1],[9.6,4.35,-2.38]);
for(const[x,r,c]of[[-3.4,2.0,AP],[-.6,1.5,0xffffff],[2.9,2.2,AP],[5.5,1.5,0xffffff],[11,2.3,AP]])sph(M(c,{clippingPlanes:[new THREE.Plane(v(0,1,0),0)]}),scene,[r*1.25,r*.95,.3],[x,-.1,-2.3+(c==AP?-.05:.12)]);
for(const[x,z,s,c]of[[-2.9,-1.5,1,BL],[-2.35,-1.75,.7,BD],[3.3,-1.4,.95,BL],[4.0,-1.7,1.2,BD],[4.75,-1.45,.75,BL],[-.2,-1.8,.8,BL]]){const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);g.scale.setScalar(s);const st=mesh(new THREE.CylinderGeometry(.07,.09,.7,14),M(AP),g);st.position.y=.35;sph(M(c),g,[.42,.62,.42],[0,1.15,0])}
// Gleis
box(M(S3),scene,LW,.07,1.25,LX,.03,TZ,.02);for(let i=0;i<37;i++)box(M(AP),scene,.18,.07,1.1,-5.6+i*.47,.09,TZ,.02);for(const q of[-.36,.36])box(M(S1),scene,LW,.09,.08,LX,.16,TZ+q,.02);
const GB=new THREE.Group();scene.add(GB);GB.position.set(-1.9,0,TZ);const gm=M(GR,{emissive:GR,emissiveIntensity:.35}),GL=ST+1.9-.95;{const a=mesh(new THREE.BoxGeometry(1,.24,2.1),gm,GB);a.position.set(.5,.04,.1);for(const q of[-.36,.36]){const b=mesh(new THREE.BoxGeometry(1,.1,.1),M(WH),GB);b.position.set(.5,.18,q)}}
// Signal mit Gesicht
const SG=new THREE.Group();scene.add(SG);SG.position.set(SX,0,-.95);{const f=box(M(S1),SG,1.0,.22,.8,0,.11,0,.06)}const SP=new THREE.Group();SG.add(SP);const post=mesh(new THREE.CylinderGeometry(.2,.24,2.5,30),M(BL),SP);post.position.y=1.35;
const SH=new THREE.Group();SP.add(SH);SH.position.y=3.35;{const b=mesh(new RoundedBoxGeometry(1.75,2.5,.95,6,.46),M(BL),SH);const c=mesh(new RoundedBoxGeometry(1.5,2.24,.95,6,.4),M(BD),SH);c.position.z=.06}
const LP=M(S2),RING=mesh(new THREE.TorusGeometry(.42,.07,12,40),M(BL),SH);RING.position.set(0,-.62,.56);const lamp=sph(LP,SH,[.4,.4,.16],[0,-.62,.52]);
const SF=face(SH,.56,.36,.2,.42);const snot=mesh(SPH,M(WH,{transparent:true,opacity:.75,roughness:.2}),SH);snot.castShadow=false;
const ZZ=[-1,1].map(q=>{const m=mesh(new THREE.TorusGeometry(.19,.04,8,24,Math.PI),INK,SH);m.castShadow=false;m.rotation.z=Math.PI;m.position.set(q*.36,.5,.6);return m});const CAPN=new THREE.Group();scene.add(CAPN);{const m=M(AP);const r=mesh(new THREE.TorusGeometry(.62,.14,14,40),M(WH),CAPN);r.rotation.x=Math.PI/2;const c=mesh(new THREE.ConeGeometry(.6,1.0,40),m,CAPN);c.position.y=.5;const g=new THREE.Group();CAPN.add(g);g.position.y=.92;const d=mesh(new THREE.ConeGeometry(.2,.8,24),m,g);d.position.set(.33,-.12,0);d.rotation.z=-2.0;sph(M(WH),g,[.17,.17,.17],[.72,-.34,0])}
// Wagen
const CA=new THREE.Group();scene.add(CA);const CB=new THREE.Group();CA.add(CB);{const y=M(YE);box(y,CB,1.9,.14,1.15,0,.5,0,.05);box(y,CB,1.9,.85,.12,0,.92,.54,.05);box(y,CB,1.9,.85,.12,0,.92,-.54,.05);box(y,CB,.12,.85,1.15,.92,.92,0,.05);box(y,CB,.12,.85,1.15,-.92,.92,0,.05);box(M(WH),CB,2.02,.12,.16,0,1.36,.54,.05);box(M(WH),CB,2.02,.12,.16,0,1.36,-.54,.05);box(M(WH),CB,.16,.12,1.2,.93,1.36,0,.05);box(M(WH),CB,.16,.12,1.2,-.93,1.36,0,.05);
 // Mappe mit Bewerbung an der Seite
 const g=new THREE.Group();CB.add(g);g.position.set(-.1,.92,.63);box(M(WH),g,.74,.52,.04,0,0,0,.03);sph(M(AP),g,[.1,.1,.03],[-.22,.08,.03]);box(M(BL),g,.12,.1,.04,-.22,-.09,.02,.02);for(let i=0;i<3;i++)box(M(S3),g,.32,.05,.03,.12,.13-i*.12,.02,.01)}
const WHL=[];for(const x of[-.6,.6])for(const z of[-.42,.42]){const w=new THREE.Group();CA.add(w);w.position.set(x,.42,z*1.02);const a=mesh(new THREE.CylinderGeometry(.25,.25,.12,30),M(S1),w);a.rotation.x=Math.PI/2;box(M(WH),w,.36,.06,.14,0,0,0,.01);box(M(WH),w,.06,.36,.14,0,0,0,.01);WHL.push(w)}
const hero=mkMan({shirt:BL,trim:0xffffff,pants:S1,hair:S1,shoe:0xffffff}),mate=mkMan({shirt:YE,trim:0xffffff,pants:BD,hair:S2,shoe:0xffffff,bun:1});hero.cap.visible=mate.cap.visible=false;hero.ap.visible=mate.ap.visible=false;
// Vogel, Nest, Ei, Küken (sitzen auf dem Kopf)
const mkBird=(c,w,b)=>{const g=new THREE.Group();scene.add(g);sph(M(c),g,[.3,.28,.34],[0,.28,0]);const h=new THREE.Group();g.add(h);h.position.set(0,.55,.12);sph(M(c),h,[.23,.22,.22],[0,0,0]);const k=mesh(new THREE.ConeGeometry(.07,.2,16),M(b),h);k.rotation.x=Math.PI/2;k.position.set(0,-.03,.28);for(const s of[-1,1]){const e=sph(INK,h,[.045,.05,.03],[s*.1,.05,.195])}const W=[-1,1].map(s=>{const q=new THREE.Group();g.add(q);q.position.set(s*.26,.36,0);sph(M(w),q,[.08,.2,.24],[s*.03,-.08,-.04]);return q});return{g,h,W}};
const BI=mkBird(0xffffff,BL,YE),CK=mkBird(YE,YE,AP);
const NE=new THREE.Group();scene.add(NE);{for(let i=0;i<3;i++){const r=mesh(new THREE.TorusGeometry(.44-.03*i,.085,10,30),M(i%2?AP:0xe0a061===0?AP:AP),NE);r.rotation.x=Math.PI/2;r.position.y=.07+i*.11;r.rotation.z=i}const s=(i)=>Math.sin(i*12.9)*.5;for(let i=0;i<12;i++){const a=i/12*6.28;const b=box(M(i%2?WH:AP),NE,.42,.045,.045,Math.cos(a)*.46,.12+.12*Math.abs(s(i)),Math.sin(a)*.46,.01);b.rotation.set(s(i)*.9,-a+1.2,s(i+3)*.8)}const f=mesh(new THREE.CylinderGeometry(.4,.36,.1,30),M(AP),NE);f.position.y=.06}
const EGGm=sph(M(WH),scene,[.17,.23,.17],[0,0,0]);
// Schnecke
const SN=new THREE.Group();scene.add(SN);SN.scale.setScalar(1.15);{const b=M(AP);const c=mesh(new THREE.CapsuleGeometry(.14,.8,8,20),b,SN);c.rotation.z=Math.PI/2;c.position.set(0,.14,0);const n=mesh(new THREE.CapsuleGeometry(.12,.25,8,20),b,SN);n.position.set(.48,.33,0);n.rotation.z=-.3;for(const z of[-.08,.08]){const s=mesh(new THREE.CylinderGeometry(.025,.025,.24,10),b,SN);s.position.set(.6,.62,z*1.4);s.rotation.z=-.2;sph(M(WH),SN,[.085,.085,.085],[.63,.76,z*1.5]);sph(INK,SN,[.045,.045,.045],[.66,.77,z*1.5+.055])}const sh=mesh(SPH,M(BL),SN);sh.scale.set(.42,.42,.24);sh.position.set(-.1,.5,0);const t=mesh(new THREE.TorusGeometry(.22,.05,10,30,5.2),M(WH),SN);t.position.set(-.1,.5,.2);const u=mesh(new THREE.TorusGeometry(.09,.045,10,24,4.6),M(WH),SN);u.position.set(-.08,.5,.24);for(const m of[t,u]){const w=m.clone();w.position.z*=-1;SN.add(w)}}
// Station Antwort
const SA=new THREE.Group();scene.add(SA);SA.position.set(ST,0,-1.15);{box(M(AP),SA,4.0,.55,1.35,.1,.27,0,.06);box(M(WH),SA,4.1,.1,1.45,.1,.57,0,.04);box(M(WH),SA,1.7,2.1,.7,1.05,1.6,-.45,.05);const r=mesh(new THREE.ConeGeometry(1.45,.85,4),M(BL),SA);r.rotation.y=Math.PI/4;r.scale.z=.62;r.position.set(1.05,3.05,-.45);box(M(BD),SA,.5,1.15,.06,1.4,1.18,-.08,.04);box(M(YE),SA,.5,.5,.06,.65,1.75,-.08,.04);
 for(const q of[-1.65,-.15])box(M(S1),SA,.08,3.9,.08,q+.75,2.4,-.62,.02);const c=document.createElement('canvas');c.width=1024;c.height=300;const g=c.getContext('2d');g.fillStyle=NB;g.fillRect(0,0,1024,300);g.fillStyle=WH;g.font='800 190px Inter';g.letterSpacing='-7px';g.textAlign='center';g.fillText('Antwort',505,215);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;box(M(NB),SA,2.1,.66,.1,-.15,4.35,-.55,.03);const p=new THREE.Mesh(new THREE.PlaneGeometry(2.0,.586),new THREE.MeshBasicMaterial({map:tx}));p.position.set(-.15,4.35,-.49);SA.add(p)}
const DU=[];for(let i=0;i<60;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const cartX=t=>{const k=cl((t-GO)/(ARR-GO));return -1.75+(ST-2.75+1.75)*(k<.5?2.6*k*k/1.3:1-Math.pow(-2*k+2,2)/2)};
let CXX=-1.75;
function pose(t){
 const bl=Math.abs((t%2.7)-1.1)<.06,awake=t>=POP,cx=CXX=cartX(t),sp=(cartX(t+.02)-cartX(t-.02))/.04,mv=cl(sp/3);
 // Signal: schläft, atmet, schreckt auf
 const br=.5+.5*Math.sin(t*2.6-1.2),w=t-POP;SP.rotation.z=awake?bump(t,POP,.7)*.13:.1+.035*br;SP.scale.set(1,awake?1+bump(t,POP)*.12:.975+.02*br,1);SH.rotation.z=awake?0:.1;SH.rotation.x=awake?0:.1;
 SF(awake?(w<.42?{big:1.3,oh:.9,up:.9,lx:0,ly:0}:{mouth:1,lx:t<GO+.5?-.8:.8,ly:-.2,up:.5,blink:bl?.1:1}):{blink:.001,big:.01,mouth:.25,oh:.25+.3*br,up:-.15,brow:-.15});
 ZZ.forEach(z=>z.visible=!awake);snot.visible=!awake&&t<POP;const sr=.1+.24*br;snot.scale.setScalar(sr);snot.position.set(.2+sr*.85,.0+sr*.1,.62+sr*.5);
 const g=ss(POP,POP+.12,t);LP.color.set(S2).lerp(new THREE.Color(GR),g);LP.emissive.set(GR);LP.emissiveIntensity=.45*g;lamp.scale.set(.4*(1+bump(t,POP)*.2),.4*(1+bump(t,POP)*.2),.16);
 SG.updateMatrixWorld();const hd=v(0,1.2,0);SH.localToWorld(hd);if(!awake){CAPN.position.copy(hd);CAPN.rotation.set(.1,0,.16+.03*br)}else{const k=w,land=1.05;const kk=Math.min(k,land);CAPN.position.set(hd.x+1.25*kk,Math.max(.12,4.55+3.4*kk-7.2*kk*kk),-.95-.45*kk);CAPN.rotation.set(0,0,-kk*6.2+.0)}
 // grünes Gleis zeichnet sich
 const gr=eo((t-POP-.12)/.9);GB.visible=gr>0;GB.scale.x=Math.max(.001,gr*14);
 // Wagen
 CA.position.set(cx,0,TZ);CB.position.y=.03*Math.abs(Math.sin(cx*6.6))*mv;CB.rotation.z=.05*mv*(t<9.2?1:-.8)+bump(t,ARR)*-.06;WHL.forEach(q=>q.rotation.z=-cx/.25);
 // Hauptperson
 const nest=ss(NEST,NEST+.15,t),B=t>=BIRD;let P={sit:0,hip:1.95+.02*Math.sin(t*3),FL:[-.3,.2,.1],FR:[.3,.2,.1],hl:[-.75,1.75,.6],hr:[.75,1.75,.6],head:[0,.3,0],lean:0,roll:0,hit:(bump(t,BIRD)+bump(t,NEST)+bump(t,EGG)*.6+bump(t,CHICK)*.4)*.35,f:{mouth:.35,lx:.7,ly:-.1,up:.3,blink:bl?.1:1}};let ry=.55;
 const drum=Math.max(0,Math.sin(t*11));P.hl=[-.55,2.2+.1*drum,1.0];P.hr=[.55,2.2+.1*Math.max(0,Math.sin(t*11+1.6)),1.0];
 const snX=t<3.2?-4.6+t*2.55:4.4-(t-4.1)*3.2;if(tw(t,.9,2.6)&&t<BIRD||tw(t,2.6,3.05)){const a=Math.atan2(snX-cx,1.6);P.head=[.28,cl(a-ry,-.9,.9),0];P.f={mouth:-.1,lx:cl(a,-1,1)*.8,ly:.8,up:.5,oh:.25}}
 if(tw(t,BIRD,BIRD+.7)){P.head=[-.18,.0,0];P.f={mouth:-.1,lx:0,ly:-.95,up:.7,oh:.35}}
 if(tw(t,NEST,EGG)){P.head=[.05,-.35,0];P.f={mouth:-.45,lx:0,ly:.1,up:.05,blink:bl?.1:.55,brow:-.1}}
 if(tw(t,EGG,CHICK)){P.head=[-.1,-.3,.05];P.f={mouth:-.3,lx:.1,ly:-.9,up:.6,blink:1,brow:-.2}}
 if(tw(t,CHICK,STILL)){P.head=[0,-.4,0];P.f={mouth:-.3,lx:0,ly:0,up:.1,blink:bl?.1:.8,brow:0}}
 if(tw(t,STILL,ASK)){const h=ss(STILL,STILL+.2,t)*(1-ss(6.4,6.6,t))+ss(6.62,6.85,t);P.head=[-.08*h,mix(-.4,.75,h),0];P.f={mouth:-.12,lx:.7*h,ly:-.35*h,up:.35,brow:-.2,blink:tw(t,6.42,6.5)?.1:1}}
 if(t>=ASK&&t<POP+.05){ry=.8;P.head=[-.14,.35,0];P.hr=[1.35,3.1+.08*Math.sin(t*10),.7];P.hl=[-.75,1.9,.7];P.f={oh:t<POP-.1?.35+.6*Math.abs(Math.sin(t*10.5)):0,mouth:.4,lx:.6,ly:-.4,up:.5,brow:-.15}}
 if(t>=POP+.05){const a=ss(POP+.05,POP+.25,t);ry=mix(.8,.45,ss(GO,GO+.3,t));P.head=[-.05,.1,.04*Math.sin(t*4)];P.f={mouth:1,lx:.5,ly:0,up:.55,blink:bl?.1:1};const up=a*(1-ss(GO+.35,GO+.6,t))+ss(GO+1.1,GO+1.3,t)*(1-ss(ARR+.9,ARR+1.2,t));P.hl=[mix(-.6,-1.1,up),mix(2.2,3.7+.1*Math.sin(t*9),up),mix(1.0,.5,up)];P.hr=[mix(.6,1.1,up),mix(2.2,3.7+.1*Math.sin(t*9+1),up),mix(1.0,.5,up)];P.lean=-.12*mv*(t<9.2?1:-.6);
  if(t>ARR+.3){ry=mix(.45,.75,ss(ARR+.3,ARR+.6,t));P.head[1]=.25;P.f.lx=.6;P.f.ly=-.3;if(Math.sin(t*2.2)>.1&&t<13.4)P.f.oh=.3+.5*Math.abs(Math.sin(t*9.5));if(t>ARR+1.2)P.hr=[.95,2.8+.12*Math.sin(t*6),.95]}}
 hero.g.position.set(cx-.05,.36+CB.position.y,TZ);hero.g.rotation.set(0,ry,CB.rotation.z);hero.set(P);
 // auf dem Kopf
 hero.g.updateMatrixWorld();const top=v(0,.74,-.08);hero.head.localToWorld(top);const q=new THREE.Quaternion();hero.head.getWorldQuaternion(q);const tilt=new THREE.Euler().setFromQuaternion(q,'YXZ');
 const on=(o,dy,k)=>{o.position.copy(top).add(v(0,dy,0));o.rotation.set(tilt.x*.6,tilt.y*k,tilt.z)};
 on(NE,0,1);NE.visible=t>NEST-.02;NE.scale.set(1.02*Math.max(.01,back((t-NEST+.02)/.3)),Math.max(.01,back((t-NEST+.02)/.3)),1.02*Math.max(.01,back((t-NEST+.02)/.3)));
 // Vogel: kommt, holt Zweige, brütet, rückt beiseite
 BI.g.visible=t>1.2;let fl=0,p=v(0,0,0),yaw=.2;const rest=v(top.x,top.y+.02+.26*nest,top.z);const away=v(-3.9,4.2,.6);
 if(t<BIRD){const k=cl((t-1.2)/(BIRD-1.2));p=away.clone().lerp(rest,eo(k));p.y+=Math.sin(k*Math.PI)*.4;fl=1;yaw=.9}else if(t<2.45)p=rest;else if(t<NEST){const k=cl((t-2.45)/(NEST-2.45));const d=Math.sin(k*Math.PI);p=rest.clone().add(v(-2.3*d,1.5*d,.2));fl=1;yaw=k<.5?-1.3:1.2}else if(t<CHICK){p=rest;p.y+=bump(t,EGG)*.12+(tw(t,EGG-.25,EGG)?.1*Math.sin((t-EGG+.25)*12.5):0)}else{const k=ss(CHICK-.05,CHICK+.2,t);p=rest.clone().add(v(-.62*k,-.12*k,0));p.x+=0}
 if(t>=EGG&&t<CHICK){const k=ss(EGG,EGG+.25,t);p=rest.clone().add(v(-.62*k,-.12*k+.35*Math.sin(k*Math.PI),0))}
 BI.g.position.copy(p);BI.g.rotation.set(0,t>=GO?.6:yaw,0);BI.g.scale.set(1,1-bump(t,BIRD)*.2,1);const jf=t>POP&&t<POP+.7?1:mv>.4?.6:0;BI.W.forEach((g,i)=>g.rotation.z=(i?1:-1)*((fl?1.1+.9*Math.sin(t*38):0)+jf*(1+.6*Math.sin(t*30))));BI.h.rotation.set(tw(t,EGG+.3,CHICK)?.5:0,t<STILL?.2*Math.sin(t*5):t<GO?1.0:.2,.15*Math.sin(t*3.1));
 EGGm.visible=t>=EGG&&t<CHICK;EGGm.position.copy(top).add(v(.02,.3+.25*0,0));EGGm.scale.set(.17,.23,.17).multiplyScalar(Math.max(.01,back((t-EGG)/.25)));EGGm.rotation.z=t>CHICK-.5?.25*Math.sin(t*42):0;
 CK.g.visible=t>=CHICK;const ck=Math.max(.01,back((t-CHICK)/.3))*.62;CK.g.scale.setScalar(ck);CK.g.position.copy(top).add(v(.08,.16+(t>POP?.07*Math.abs(Math.sin(t*9)):0),0));CK.g.rotation.y=t<STILL?.1:t<GO?.9:.35;CK.h.rotation.set(0,0,.2*Math.sin(t*4));CK.W.forEach((g,i)=>g.rotation.z=(i?1:-1)*(jf||tw(t,CHICK,CHICK+.5)?1+.7*Math.sin(t*34):0));
 // Schnecke: überholt, kommt zurück
 const back2=t>=4.1;SN.visible=(t<3.4)||(t>=4.1&&t<6.9);SN.position.set(snX,0,1.75);SN.rotation.y=back2?Math.PI:0;SN.scale.set(1.25*(1+.12*Math.sin(t*13)),1.25*(1-.08*Math.sin(t*13)),1.25);
 // Person in der Station
 const near=ss(ARR-.8,ARR-.4,t);let R={sit:0,hip:1.95+.03*Math.sin(t*6)*near,FL:[-.36,.2,.1],FR:[.36,.2,.1],hl:[-.8,1.7,.4],hr:[.85,1.7,.4],head:[.06,-.35,0],lean:0,roll:0,hit:bump(t,ARR)*.2,f:{mouth:1,lx:-.7,ly:.35,up:.45,blink:bl?.1:1}};R.hr=[1.1,mix(1.7,3.65+.14*Math.sin(t*10),near*(1-ss(ARR+1.0,ARR+1.4,t))),.6];if(t>ARR+1.2&&Math.sin(t*2.2)<=.1&&t<13.4){R.f.oh=.3+.5*Math.abs(Math.sin(t*9));R.hl=[-.9,2.7,.95]}
 mate.g.position.set(ST-.75,.62,-.85);mate.g.rotation.y=-.35;mate.set(R)}
const KA=[[0,170,-.35,1448],[3.0,174,-.4,1450],[5.6,186,-.45,1470],[6.7,190,-.35,1474],[7.6,176,-.1,1452],[8.35,172,.1,1450],[10.35,150,ST-1.15,1290],[11.2,139,ST-1.0,1236],[14.4,142,ST-1.0,1238]];
function camAt(t){let i=1;while(i<KA.length-1&&t>KA[i][0])i++;const a=KA[i-1],b=KA[i],k=cl((t-a[0])/(b[0]-a[0]));const o=[1,2,3].map(j=>mix(a[j],b[j],eio(k)));if(t>8.35&&t<10.35){const u=ss(8.35,8.9,t)*(1-ss(9.7,10.35,t));o[1]=mix(o[1],CXX+.7,u*.8)}return o}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);key.position.x=cx-4;key.target.position.x=cx;key.target.updateMatrixWorld();const im=[[BIRD,.03],[NEST,.04],[POP,.12],[ARR,.07]].reduce((s,[a,k])=>s+(t>a?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im,pt=.085,yw=.03*Math.sin(t*.6);
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*d+.3);cam.lookAt(cx+sx,cy+sy,.3);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,Z,n,s,up=0,dur=.6)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),Z+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.13*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(BIRD,CXX,3.35,TZ,7,.6,1);puff(NEST,CXX,3.4,TZ,8,.7,1);puff(CHICK,CXX,3.6,TZ,7,.5,1);puff(POP,SX+.3,4.55,-.9,14,1.1,1);puff(GO,-2.6,.1,TZ,10,1.0);puff(ARR,ST-2.6,.1,1.1,9,1.1);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.85,['Beworben. Seit zwei','Wochen Funkstille.'],98],[3.85,6.9,['Noch länger','warten?'],116],[6.95,10.3,['«Wie ist der','aktuelle Stand?»'],108],[10.35,99,['Frag heute','einmal nach.'],112]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,334+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const k=t>11.2?back((t-11.2)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
