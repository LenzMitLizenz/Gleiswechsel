import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t161 Der Hocker mit drei Beinen: du bewirbst dich bei dir selbst im Blumenladen, erst die frischen Augen sehen, was fehlt. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t160, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const SEE=.75,MIR=1.0,OFF=2.75,SIT=3.95,TIP=4.35,FALL=4.95,SHOW=5.75,LOOK=7.0,AHA=7.75,LEG=8.2,FIT=8.65,TRY=9.55,TST=10.7,END=11.15;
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
const hash=(i,k)=>Math.abs(Math.sin(i*12.9898+k*78.233)*43758.5453)%1,M3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));
const WZ=-2.1,WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);
box(M(WH),scene,18,.24,8,0,-.12,1.0);box(WM,scene,18,4.8,.2,0,2.4,WZ-.1,.005);box(M(WH),scene,18,.24,.08,0,.12,WZ+.05,.02);
// Blumen
const flower=(p,x,y,z,c,h=.5,s=1,tl=0)=>{const g=new THREE.Group();p.add(g);g.position.set(x,y,z);g.rotation.z=tl;const st=mesh(new THREE.CylinderGeometry(.022*s,.022*s,h,8),M(S1),g);st.position.y=h/2;const k=new THREE.Group();g.add(k);k.position.y=h;for(let i=0;i<6;i++){const a=i/6*6.283;sph(M(c),k,[.085*s,.085*s,.05*s],[Math.cos(a)*.095*s,Math.sin(a)*.095*s,.02])}sph(M(c==YE?WH:YE),k,[.065*s,.065*s,.06*s],[0,0,.05*s]);return g};
const COL=[YE,WH,BL,AP];
for(const y of[1.55,2.85]){box(M(AP),scene,2.7,.1,.5,1.75,y,WZ+.28,.03);for(let i=0;i<4;i++){const x=.75+i*.66,c=[BL,WH,YE,BD][(i+(y>2?1:0))%4];const p=mesh(new THREE.CylinderGeometry(.2,.15,.32,28),M(c),scene);p.position.set(x,y+.21,WZ+.28);for(let k=0;k<4;k++)flower(scene,x+(k-1.5)*.1,y+.33,WZ+.28+.05*(k%2),COL[(i+k)%4==((c==BL)?2:-1)?0:(i+k)%4],.28+.12*(k%2),1.0,-(k-1.5)*.2)}}
// Ladentheke links
box(M(BL),scene,1.5,1.35,.95,-2.75,.675,-.75,.06);box(M(AP),scene,1.75,.12,1.15,-2.7,1.4,-.75,.04);for(let i=0;i<3;i++)box(M(BD),scene,.06,1.1,.02,-3.1+i*.4,.68,-.27,.01);{const p=mesh(new THREE.CylinderGeometry(.24,.19,.42,28),M(WH),scene);p.position.set(-2.75,1.67,-.8);for(let k=0;k<6;k++)flower(scene,-2.75+(k-2.5)*.1,1.85,-.8+.06*(k%2),[YE,AP,YE,WH,AP,YE][k],.35+.15*(k%2),1.25,-(k-2.5)*.2)}
// Markise und Schild
{const g=new THREE.Group();scene.add(g);g.position.set(0,4.35,WZ+.35);for(let i=0;i<16;i++){const w=.46,x=-3.45+i*w;const b=box(M(i%2?WH:YE),g,w,.42,.12,x,0,.25,.02);b.rotation.x=-.5;const c=mesh(new THREE.CylinderGeometry(w/2,w/2,.1,24,1,false,0,Math.PI),M(i%2?WH:YE),g);c.rotation.set(Math.PI/2,Math.PI/2,0);c.position.set(x,-.2,.36)}}
// Leute: zweimal dieselbe Person
const ms=.68,mk2=()=>mkMan({shirt:YE,trim:0xffffff,pants:BD,hair:S1,shoe:0xffffff,bun:1}),DA=mk2(),NE=mk2();for(const p of[DA,NE])p.g.scale.setScalar(ms);
{for(const[x,y,r]of[[-.5,.55,.9],[.55,.5,-1],[.2,.95,-.4]]){const h=mesh(new THREE.CapsuleGeometry(.035,.3,4,8),M(S1),DA.head);h.position.set(x,y+.15,.25);h.rotation.z=r}}
// Mappe
const MA=new THREE.Group();scene.add(MA);box(M(BL),MA,.62,.8,.08,0,0,0,.03);box(M(WH),MA,.4,.16,.02,0,.16,.05,.01);
// Hocker, Drehpunkt sind die Füsse
const SH=1.0,ST=new THREE.Group();scene.add(ST);const SB=new THREE.Group();ST.add(SB);const stA=M(BL),stW=M(AP);const seat=mesh(new RoundedBoxGeometry(1.15,.17,1.0,4,.08),stW,SB);seat.position.y=SH-.08;const LP=[[-.44,-.36],[-.44,.36],[.44,-.36],[.44,.36]],LG=LP.map(([x,z])=>{const g=new THREE.Group();SB.add(g);const l=mesh(new THREE.CylinderGeometry(.085,.065,.88,20),stA,g);l.position.y=.44;g.position.set(x,0,z);return g});for(const y of[.4])for(const s of[-1,1])box(stA,SB,.07,.07,.72,s*.44,y,0,.02).visible=s<0;
const NL=new THREE.Group();scene.add(NL);const nlM=M(GR,{emissive:GR,emissiveIntensity:.22}),nl=mesh(new THREE.CylinderGeometry(.115,.095,.9,24),nlM,NL);nl.position.y=.45;
const GH=[...Array(5)].map((_,i)=>{const o=mesh(SPH,new THREE.MeshBasicMaterial({color:BD}));o.castShadow=false;return o});
const LEG3=LG[3];
// Eimer mit Blumen, landet auf dem Kopf
const EI=new THREE.Group();scene.add(EI);{const c=mesh(new THREE.CylinderGeometry(.36,.27,.55,36),M(BD),EI);c.position.y=.275;for(let k=0;k<7;k++)flower(EI,(k-3)*.085,.4,.06*(k%2),COL[k%4==2?0:k%4],.45+.18*(k%2),1.4,-(k-3)*.17)}
const HF=[...Array(5)].map((_,k)=>flower(NE.head,(k-2)*.26,.68-.05*Math.abs(k-2),.12,[YE,WH,BL,WH,YE][k],.2+.08*(k%2),2.1,-(k-2)*.3));
const PE=[...Array(26)].map((_,i)=>{const o=mesh(SPH,M(COL[i%4]));o.userData=[hash(i,1),hash(i,2),hash(i,3)];return o});
const TC=[0,1].map(()=>{const g=new THREE.Group();scene.add(g);const c=mesh(new THREE.CylinderGeometry(.14,.12,.29,24),M(WH),g);const h=mesh(new THREE.TorusGeometry(.08,.026,8,20),M(WH),g);h.position.x=.16;const b=mesh(new THREE.CylinderGeometry(.143,.137,.08,24),M(BL),g);return g});
const DUu=[...Array(14)].map(()=>{const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;return o});
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1;
const SX=-.95,SZ0=.35,HS=SH/ms+.33;
// Neigung des Hockers
const tilt=t=>{if(t<OFF)return .1*Math.sin(t*4.2);if(t<SIT)return -.13*ss(OFF,OFF+.2,t)*0-.13;if(t<TIP)return mix(-.13,.05,ss(SIT,TIP,t))+.07*Math.sin((t-SIT)*26);if(t<FALL)return -1.35*Math.pow((t-TIP)/(FALL-TIP),2)+.05;if(t<SHOW-.35)return mix(-1.3,-1.3,1);if(t<SHOW)return mix(-1.3,-.12,eio((t-SHOW+.35)/.33));if(t<LOOK+.05)return .035*Math.sin(t*5)-.1;if(t<FIT)return -.13;if(t<FIT+.6)return -.13*(1-back((t-FIT)/.18));return 0};
const BASE={sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[0,0,0],lean:0,roll:0,hit:0};
const SEAT={...BASE,sit:1,hip:HS,FL:[-.36,.2,1.05],FR:[.36,.2,1.05],hl:[-.5,1.85,1.0],hr:[.5,1.85,1.0]};
function daP(t){let P,pos=[SX,0,SZ0],yaw=.25;
 if(t<OFF){const w=tilt(t);P={...SEAT,roll:-w*1.6,head:[0,.15,w*1.2],f:F({mouth:.9,lx:0,up:.35,blink:bl(t)})};P.hr=[.55,2.0+.05*Math.sin(t*4),1.05];P.hl=[-1.1,1.9,.5];pos=[SX-w*.7,0,SZ0];
  const m=ss(MIR,MIR+.15,t);if(t>SEE)P.f=F({oh:.7,lx:.6,up:1,big:1.25});P.head=M3(P.head,[-.05,.55,0],ss(SEE,SEE+.12,t));const wv=ss(1.35,1.5,t)*(1-ss(2.45,2.6,t));P.hl=M3(P.hl,[-1.15,3.1+.0,.9],wv);P.hl[0]+=.22*Math.sin((t-1.4)*13)*wv;if(wv>.5)P.f=F({mouth:.4,lx:.6,up:.7,big:1.1,brow:Math.sin(t*6)>0?.25:-.25})}
 else{const up=eio((t-OFF)/.35);P={...BASE,f:F({mouth:1,lx:.5,up:.45,blink:bl(t)})};P.hr=M3(P.hr,[-.55,2.1,1.35],ss(3.05,3.3,t)*(1-ss(4.05,4.3,t)));pos=[mix(SX,-2.2,up),0,mix(SZ0,.55,up)];yaw=.5;if(up<1)P=mixP({...SEAT,f:P.f},P,up);
  if(t>TIP&&t<SHOW-.4){P.f=F({oh:.5,lx:.5,ly:t>FALL-.1?.7:0,up:1,big:1.15});if(t>FALL+.25)P.f=F({mouth:.1,lx:.5,ly:.6,up:.9,brow:-.1,blink:bl(t)})}
  // zeigt, wie es geht: verbogen im Gleichgewicht
  const s=eio((t-SHOW+.4)/.4)*(1-eio((t-LOOK-.15)/.4));if(s>0){const w=.05*Math.sin(t*5);const K={...SEAT,roll:.34+w,head:[0,.2,-.3-w],FL:[-.75,1.25+.06*Math.sin(t*5),1.15],FR:[.55,.2,.95],hl:[-1.35,2.6+.1*Math.sin(t*5),.35],hr:[1.25,3.0-.1*Math.sin(t*5),.3],f:F({mouth:1,lx:.5,up:.6,blink:bl(t)})};P=mixP(P,K,s);pos=M3(pos,[SX+.05,0,SZ0],s);yaw=mix(yaw,.3,s)}
  if(t>LOOK+.5&&t<TRY-.4){const k=ss(LOOK+.55,LOOK+.8,t);P.lean=.5*k;P.hip-=.35*k;P.hl=M3(P.hl,[-.55,1.35,.95],k);P.hr=M3(P.hr,[.55,1.35,.95],k);P.head=M3(P.head,[.15,.25,0],k);P.f=F({mouth:-.1,lx:.6,ly:-.6,up:.6,blink:bl(t)});if(t>AHA+.1)P.f=F({oh:1,lx:.6,ly:-.5,up:1.1,big:1.3});if(t>FIT)P.f=F({mouth:.7,lx:.5,ly:-.3,up:.9,big:1.15});if(t>FIT+.35){const q=ss(FIT+.35,FIT+.6,t);P.lean*=1-q;P.hip+=.35*q*k}}
  const z=eio((t-TRY+.35)/.4);if(z>0){const h=ss(TRY+.0,TRY+.15,t)*(1-ss(10.05,10.3,t)),w=0;const K={...SEAT,roll:.22*Math.sin((t-TRY)*9)*h,head:[0,.15,-.18*Math.sin((t-TRY)*9)*h],hl:M3([-.6,1.9,1.0],[-1.35,2.6,.4],h),hr:M3([.55,2.45,1.15],[1.35,2.6,.4],h),f:h>.4?F({mouth:0,lx:Math.sin(t*9)*.6,ly:-.4,up:.8,big:1.15,oh:.3}):F({mouth:1,lx:t<12?.5:0,up:.55,blink:t>12.4&&t<13.1?.2:bl(t)})};P=mixP(P,K,z);pos=M3(pos,[SX,0,SZ0],z);yaw=mix(yaw,.25,z);P.hip-=.08*bump(t,TRY+.05,.3)}}
 return{P,pos,yaw}}
function neP(t){let P={...BASE,f:F({mouth:.9,lx:-.5,up:.45,blink:bl(t,1)})},pos=[1.35,0,.35],yaw=-.45,rot=0;
 if(t<SIT-.3){const u=ss(-.15,.75,t),mv=1-ss(.6,.75,t),r=Math.sin(t*17);pos=[mix(2.2,1.3,u),0,.35];P.FL=[-.34,.16+.28*Math.max(0,r)*mv,.1+.4*r*mv];P.FR=[.34,.16+.28*Math.max(0,-r)*mv,.1-.4*r*mv];P.hl=[-.6,1.65,.95];if(t>SEE)P.f=F({oh:.7,lx:-.6,up:1,big:1.25});P.head=M3([0,0,0],[-.05,-.45,0],ss(SEE,SEE+.12,t));const wv=ss(1.35,1.5,t)*(1-ss(2.45,2.6,t));P.hr=M3(P.hr,[1.15,3.1,.9],wv);P.hr[0]-=.22*Math.sin((t-1.4)*13)*wv;if(wv>.5)P.f=F({mouth:.4,lx:-.6,up:.7,big:1.1,brow:Math.sin(t*6)>0?.25:-.25});if(t>2.6)P.f=F({mouth:1,lx:-.5,up:.5,blink:bl(t,1)})}
 const s=eio((t-SIT+.35)/.35);if(t>SIT-.35&&t<TIP){const w=tilt(t);const K={...SEAT,roll:-w*1.8,hl:[-1.2,2.4+.3*Math.sin(t*26),.6],hr:[1.2,2.4-.3*Math.sin(t*26),.6],f:F({mouth:.3,oh:t>SIT+.12?.6:0,up:.9,big:1.2})};P=mixP(P,K,s);pos=M3(pos,[SX,hopv(cl(s),.25),SZ0],s);yaw=mix(-.45,.1,s)}
 const SI={...BASE,sit:1,hip:.5,hz:-.1,FL:[-.42,.2,1.3],FR:[.42,.2,1.3],hl:[-.95,.35,.25],hr:[.95,.35,.25],head:[-.08,-.45,0],lean:-.06,f:F({mouth:-.2,lx:-.5,ly:0,up:.6,blink:bl(t,1)})};
 if(t>=TIP&&t<FALL){const u=(t-TIP)/(FALL-TIP),q=Math.sin(t*34);P={...SEAT,hip:mix(HS,1.2,u),FL:[-.4,.7+.9*u+.2*q,1.2],FR:[.4,.7+.9*u-.2*q,1.2],hl:[-1.3,3+.35*q,.4],hr:[1.3,3-.35*q,.4],f:F({oh:1.2,up:1.1,big:1.3})};pos=[mix(SX,.95,u),mix(0,-.25,u*u)+hopv(u,.45),mix(SZ0,.55,u)];yaw=mix(.1,-.25,u);rot=-.75*Math.sin(u*Math.PI*.75)}
 if(t>=FALL){P={...SI};pos=[.95,0,.55];yaw=-.25;const b=bump(t,FALL,.35);P.hip-=.12*b;P.hit=.5*Math.max(0,b);if(t<FALL+.45)P.f=F({mouth:-.3,oh:.5,up:.2,blink:.12});if(t>SHOW)P.f=F({mouth:.0,lx:-.6,ly:.3,up:.8,brow:Math.sin(t*4)>0?.2:-.1,blink:bl(t,1)});
  const l=ss(LOOK-.1,LOOK+.15,t)*(1-ss(AHA,AHA+.2,t));P.lean=.3*l;P.head=M3(P.head,[.3,-.6,.3],l);if(l>.4)P.f=F({mouth:-.1,lx:-.7,ly:-.4,up:.5,brow:.3});
  const p=ss(AHA-.2,AHA,t)*(1-ss(LEG-.15,LEG+.02,t));P.hl=M3(P.hl,[-.75,1.35,1.35],p);if(t>AHA-.1&&t<LEG)P.f=F({mouth:.6,oh:t<AHA+.2?.7:0,lx:-.7,up:1,big:1.25});
  const g=ss(LEG-.15,LEG+.02,t)*(1-ss(FIT+.15,FIT+.4,t)),h=ss(FIT-.14,FIT,t);P.hl=M3(P.hl,M3([-.5,2.1,1.0],[-1.05,1.15,1.05],h),g);P.lean+=.3*h*g;if(t>=LEG)P.f=F({mouth:t>FIT?1:.5,lx:-.6,up:.6,blink:t>FIT-.08&&t<FIT+.1?.15:bl(t,1)});
  const st=eio((t-FIT-.35)/.4);if(st>0){const j=hopv((t-10.0)/.45,.35);const K={...BASE,hl:[-.6,2.5,1.1],hr:[.85,1.7,.6],head:[0,-.3,0],f:F({mouth:1,lx:t<12?-.5:0,up:.5,blink:t>12.4&&t<13.1?.2:bl(t,1)})};P=mixP(P,K,st);pos=[mix(.95,1.05,st),j,mix(.55,.45,st)];yaw=mix(-.25,-.4,st)}}
 return{P,pos,yaw,rot}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.yaw=R.reduce((s,r)=>s+r.yaw,0)/5;o.rot=R.reduce((s,r)=>s+(r.rot||0),0)/5;return o};
const W2=(m,x,y,z)=>m.g.localToWorld(v(x,y,z)),arc=(a,b,u,h)=>{const p=a.clone().lerp(b,u);p.y+=hopv(u,h);return p};
const EP=v(1.95,0,1.0);
function pose(t){for(const[m,fn]of[[DA,daP],[NE,neP]]){const o=sm(fn,t);m.g.position.set(...o.pos);m.g.rotation.set(0,o.yaw,o.rot);m.set(o.P);m.g.updateWorldMatrix(true,true)}
 // Hocker kippt um die linken Beine (z-Achse), das fehlende Bein ist vorne rechts
 const a=[-.02,-.01,0,.01,.02].reduce((s,d)=>s+tilt(Math.max(0,t+d)),0)/5,px=a<0?.0:0;const lie=t>TIP&&t<SHOW-.02;ST.position.set(SX+(lie?.1:0),a<-.3?.12*Math.min(1,(-a-.3)):0,SZ0);const piv=a<0?-.44*0+.0:0;SB.position.set(-piv,0,0);SB.rotation.y=.45;ST.rotation.set(-a*.35*(Math.abs(a)<.3?1:.2),0,a);
 ST.updateWorldMatrix(true,true);LG[3].visible=false;
 // grünes Bein, dann wird der ganze Hocker grün
 const lp=SB.localToWorld(v(.44,0,.36)),hd=NE.HL.getWorldPosition(v());NL.visible=t>LEG-.12;{const u=ss(FIT-.14,FIT,t),pp=back((t-LEG+.12)/.25);NL.position.copy(hd.clone().add(v(0,-.35,.2)).lerp(lp,u));NL.rotation.set(0,0,mix(.7,ST.rotation.z,u));NL.scale.setScalar(Math.max(.01,pp)*(t<FIT?1.15:1))}
 const gr=t>FIT+.1;stA.color.set(gr?GR:BL);stW.color.set(gr?GR:AP);for(const m of[stA,stW]){m.emissive.set(gr?GR:0);m.emissiveIntensity=.2}const sb=bump(t,FIT+.1,.35);SB.scale.set(1+.1*sb,1-.1*sb,1+.1*sb);
 // Punkte zeigen das fehlende Bein
 GH.forEach((o,i)=>{const k=ss(LOOK+.25+.07*i,LOOK+.35+.07*i,t)*(1-ss(FIT-.1,FIT,t));o.visible=k>.01;o.position.copy(SB.localToWorld(v(.44,.76-.17*i,.36)));o.scale.setScalar(.068*k*(1+.25*Math.sin(t*12-i))+.001)});
 // Mappe
 {const h=NE.HL.getWorldPosition(v()).add(v(.0,.12,.12)),fl=v(2.55,.06,1.35),u=cl((t-SIT+.4)/.45);MA.position.copy(arc(h,fl,t<SIT-.4?0:u,.7));if(u>0&&u<1)MA.position.copy(arc(v(1.0,1.3,1.1),fl,u,.7));MA.rotation.set(t<SIT-.4?-.1:-.1-1.45*u,t<SIT-.4?NE.g.rotation.y:0,t<SIT-.4?.08:.5*u)}
 // Eimer: Aufprall wirft ihn hoch, Blumen landen auf dem Kopf
 {const u=(t-FALL)/.75;EI.position.copy(EP);EI.rotation.set(0,0,0);if(u>0){const k=cl(u);EI.position.set(EP.x+.35*k,hopv(k,1.5),EP.z+.1*k);EI.rotation.z=k<1?-k*6.28*.76:-1.5;if(k>=1){EI.position.y=.3;EI.position.x=2.1;EI.rotation.z=-1.5}}for(const c of EI.children)if(c.isGroup)c.visible=t<FALL+.32;
  HF.forEach((g,i)=>{const w=(t-FALL-.3-.05*i)/.4;g.visible=w>0;g.position.y=.68-.05*Math.abs(i-2)+3*(1-cl(w))*(1-cl(w));g.scale.setScalar(1+.15*bump(t,FALL+.7+.05*i,.3))})}
 PE.forEach((o,i)=>{const[a1,b1,c1]=o.userData,u=(t-FALL-.25)/(.9+.6*b1);o.visible=u>0;if(u<=0)return;const k=cl(u);o.position.set(mix(1.6,-1.6+4.6*a1,eo(k))+.12*Math.sin(t*5+i)*(1-k),mix(1.4,.03,k*k)+hopv(k,1.6+b1),mix(1,.5+1.6*c1,k));o.scale.set(.09,.025,.07);o.rotation.set((1-k)*5,a1*6,(1-k)*7)});
 // Tassen
 const c1=back((t-TST+.45)/.3);TC[0].visible=TC[1].visible=t>TST-.45;[DA.HR,NE.HL].forEach((h,i)=>{TC[i].position.copy(h.getWorldPosition(v())).add(v(0,.17,.08));TC[i].scale.setScalar(Math.max(.01,c1))});
 let q=0;DUu.forEach((o,i)=>{const u=(t-FALL)/.5;o.visible=u>0&&u<1;const an=i/14*6.283;o.position.set(.95+Math.cos(an)*1.1*eo(u),.1+.4*Math.abs(Math.sin(an*2.3))*eo(u),.9+Math.sin(an)*.5*eo(u));o.scale.setScalar(.14*(1-u)+.001)});
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,200,.1,1500],[2.6,200,.1,1500],[3.7,192,-.25,1500],[4.4,192,-.1,1500],[5.1,190,.0,1500],[6.9,190,.0,1500],[7.5,203,-.05,1500],[8.9,203,-.05,1500],[9.6,196,.05,1500],[END-.2,196,.05,1500],[END+.6,166,.05,1310],[99,166,.05,1310]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[SEE,.04],[FALL,.24],[FIT,.12],[TRY+.05,.04]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.1,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.75,['Würdest du deinen','Job nochmals nehmen?'],84],[3.8,7.0,['Ans Wackeln','gewöhnt man sich.'],108],[7.05,11.05,['Frische Augen','sehen, was fehlt.'],108],[END,99,['Frag dich heute:','Was fehlt zum Ja?'],104]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:330)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
