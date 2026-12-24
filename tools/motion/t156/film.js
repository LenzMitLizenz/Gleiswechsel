import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t156 Hast du kurz?: In der kleinen Puppe «Kurz» steckt eine grössere, darin eine noch grössere. Szene als draw(t). Technik (limb, face, mkMan, smo, Staub) von t140 bis t155, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const LND=.3,P1=1.8,P2=3.6,P3=5.35,SLAM=5.6,GRAB=6.12,BUK=6.45,STILL=6.6,ASK=7.6,OPN=8.55,LEV=8.95,LET=9.2,FEET=9.55,HOP=9.95,END=11.3;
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

const WZ=-1.75,WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);
box(M(WH),scene,16,.24,7.4,0,-.12,1.2);box(WM,scene,16,5.1,.2,0,2.55,WZ-.1,.005);box(M(WH),scene,16,.24,.9,0,5.2,WZ+.4,.04);box(M(WH),scene,16,.22,.08,0,.11,WZ+.05,.02);
// Malerarbeit: Streifen
const ST=[];const sw=.47;for(let i=0;i<18;i++){const o=box(M(BL),scene,sw+.004,1,.03,-3.99+i*sw,0,WZ+.012,.004);o.castShadow=false;ST.push(o)}
const strip=(i,k)=>{const o=ST[i];k=cl(k);o.visible=k>.01;const top=2.75,h=2.55*k;o.scale.y=h;o.position.y=top-h/2};
box(M(WH),scene,16,.05,.05,0,2.77,WZ+.03,.01);
// Bock und Brett
{const m=M(AP);for(const z of[-.42,.42])for(const s of[-1,1]){const o=box(m,scene,.12,1.02,.1,s*.24,.46,z,.03);o.rotation.z=s*.46}box(m,scene,.16,.14,1.1,0,.87,0,.04);box(m,scene,.62,.08,.08,0,.36,.42,.02)}
const PY=1.0,PL=new THREE.Group();scene.add(PL);PL.position.set(0,PY,0);box(M(AP),PL,4.7,.12,.86,0,0,0,.04);for(const x of[-2.2,2.2])box(M(BD),PL,.14,.14,.88,x,0,0,.03);
// Lampe
const LA=new THREE.Group();scene.add(LA);LA.position.set(-1.3,5.1,.1);{const c=mesh(new THREE.CylinderGeometry(.03,.03,.5,10),M(S1),LA);c.position.y=-.2;const h=mesh(new THREE.CylinderGeometry(.16,.52,.42,40),M(BL),LA);h.position.y=-.55;const b=sph(M(YE,{emissive:YE,emissiveIntensity:.6}),LA,[.2,.2,.2],[0,-.74,0]);b.castShadow=false}
// Eimer
const BU=new THREE.Group();scene.add(BU);{const m=M(YE);const a=mesh(new THREE.CylinderGeometry(.25,.2,.42,36),m,BU);a.position.y=.21;const p=mesh(new THREE.CylinderGeometry(.225,.225,.02,36),M(BL),BU);p.position.y=.415;const r=mesh(new THREE.TorusGeometry(.25,.025,10,36),M(WH),BU);r.rotation.x=Math.PI/2;r.position.y=.42;const h=mesh(new THREE.TorusGeometry(.25,.016,8,30,Math.PI),M(S1),BU);h.position.y=.42;h.rotation.x=.9}
// Farbroller
const mkRoll=()=>{const g=new THREE.Group();scene.add(g);const r=mesh(new THREE.CylinderGeometry(.115,.115,.5,26),M(BL),g);r.rotation.z=Math.PI/2;r.position.y=.52;const m=M(S1);box(m,g,.03,.03,.03,0,0,0);const a=box(m,g,.035,.2,.035,.3,.44,0,.015),b=box(m,g,.32,.035,.035,.15,.34,0,.015),c=box(m,g,.035,.2,.035,0,.25,0,.015);const h=mesh(new THREE.CapsuleGeometry(.055,.3,6,14),M(YE),g);h.position.y=0;return g},R1=mkRoll(),R2=mkRoll();
// Puppe, Höhe 1, wird skaliert
const lath=(p)=>new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(q[0],q[1])),56);
const curve=p=>new THREE.CatmullRomCurve3(p.map(q=>v(q[0],q[1],0))).getPoints(40).map(q=>[Math.max(0,q.x),q.y]);
const GL=lath([[0,0],[.2,0],...curve([[.24,.012],[.3,.1],[.342,.27],[.335,.45]])]),GU=lath(curve([[.335,.45],[.31,.55],[.268,.64],[.272,.76],[.245,.88],[.14,.975],[0,1]]));
const txt=(s,c)=>{const k=document.createElement('canvas');k.width=640;k.height=260;const q=k.getContext('2d');q.fillStyle='#fff';q.beginPath();q.roundRect(0,0,640,260,60);q.fill();q.fillStyle=NB;q.font=`800 ${s.length>4?168:206}px Inter`;q.textAlign='center';q.letterSpacing='-7px';q.fillText(s,316,s.length>4?190:200);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
function mkDoll(c,band,s){const g=new THREE.Group(),U=new THREE.Group(),L=new THREE.Group();g.add(L,U);const m=M(c,{side:THREE.DoubleSide,emissive:c,emissiveIntensity:.1}),bm=M(band);mesh(GL,m,L);mesh(GU,m,U);const r=mesh(new THREE.TorusGeometry(.337,.017,12,60),bm,L);r.rotation.x=Math.PI/2;r.position.y=.45;
 const T=txt(s);const pg=new THREE.PlaneGeometry(.46,.187,20,6),p=pg.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/.345;p.setXYZ(i,.348*Math.sin(a),p.getY(i)+.245,.348*Math.cos(a)-.004+(p.getY(i))*.04)}pg.computeVertexNormals();const o=mesh(pg,new THREE.MeshStandardMaterial({map:T,transparent:true,roughness:.8,emissive:0xffffff,emissiveMap:T,emissiveIntensity:.3}),L);o.castShadow=false;
 sph(M(CM,{emissive:CM,emissiveIntensity:.15}),U,[.2,.165,.14],[0,.755,.15]);const h=new THREE.Group();U.add(h);h.position.set(0,.77,0);const f=face(h,.268,.082,.048,.02);for(const q of[-1,1]){const k=sph(M(AP),U,[.026,.018,.01],[q*.135,.715,.262]);k.castShadow=false}
 return{g,U,L,f,m}}
const D1=mkDoll(YE,BD,'Kurz'),D2=mkDoll(BL,YE,'Kurz'),D3=mkDoll(YE,BD,'Kurz'),D4=mkDoll(GR,WH,'20 Min');for(const d of[D1,D2,D3,D4])scene.add(d.g);
const H1=1.0,H2=1.72,H3=2.95,H4=1.5,DX=1.62;
const YOU=mkMan({shirt:0xffffff,trim:BL,pants:0xffffff,hair:S1,shoe:YE,bun:1}),CO=mkMan({shirt:YE,trim:0xffffff,pants:BD,hair:S2,shoe:0xffffff}),SC=.86,ms=.6*SC;YOU.g.scale.setScalar(SC);CO.g.scale.setScalar(SC);
YOU.g.scale.setScalar(ms);CO.g.scale.setScalar(ms);
const DU=[];for(let i=0;i<80;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
// Neigung des Bretts (positiv: rechts unten)
const A1=.045,A2=.135,A3=.47;
const TH=t=>{if(t<LND)return 0;if(t<P1+.1)return A1*(1-Math.exp(-(t-LND)*9)*Math.cos((t-LND)*16));if(t<P2+.1){const u=t-P1-.1;return mix(A2,A1,Math.exp(-u*7)*Math.cos(u*13))}if(t<P3+.05){const u=t-P2-.1;return mix(A2+.09,A2,Math.exp(-u*7)*Math.cos(u*13))}if(t<SLAM)return mix(A2+.09,A3,Math.pow((t-P3-.05)/(SLAM-P3-.05),1.8));if(t<OPN+.05)return A3-.03*Math.abs(Math.sin((t-SLAM)*16))*Math.exp(-(t-SLAM)*6);const u=t-OPN-.05;const b=A3*Math.exp(-u*6.5)*Math.cos(u*8);return b-(t>FEET?.1*Math.exp(-(t-FEET)*5)*Math.sin((t-FEET)*13):0)+(t>HOP?.035*Math.exp(-(t-HOP)*6)*Math.sin((t-HOP)*14):0)};
const onP=(t,x,y=.06)=>{const a=-TH(t);return v(x*Math.cos(a)-y*Math.sin(a),PY+x*Math.sin(a)+y*Math.cos(a),0)};
const LSW=t=>t<GRAB?0:t<LET?.2*Math.exp(-(t-GRAB)*.55)*Math.sin((t-GRAB)*4.1):.16*Math.exp(-(t-LET)*1.8)*Math.cos((t-LET)*7);
const YX=-1.35,HY=4.22*ms;
const lampP=t=>{const a=LSW(t);return v(-1.3+Math.sin(a)*.8,5.1-Math.cos(a)*.8,.1)};
function youP(t){const bl=Math.abs((t%2.9)-1.45)<.06,a=TH(t),sl=Math.tan(a)*.33/1;const fl=.16+sl,fr=.16-sl;
 const ph=(t%1.3)/1.3,w=ph<.5?eio(ph/.5):1-eio((ph-.5)/.5);
 let P={sit:0,hip:1.6,hz:0,FL:[-.36,fl,.1],FR:[.36,fr,.1],hl:[-1.05,mix(1.9,3.2,w),.1],hr:[.95,1.45,.45],head:[-.05,-.45,0],lean:0,roll:.04*(w-.5),hit:0,f:F({mouth:.9,lx:-.6,ly:.3*(w-.3),up:.3,blink:bl?.1:1})},pos=onP(t,YX),rot=0,rl=1;
 const wob=(t0,A)=>t>t0?A*Math.exp(-(t-t0)*2.6)*Math.sin((t-t0)*12):0;
 if(t<ASK+3){
  // schaut hin, nickt; bei jedem Aufgehen erschrickt sie
  const k1=ss(.3,.5,t)*(1-ss(1.25,1.5,t));if(k1>.02&&t<1.5){P.head=[.12+.2*Math.max(0,Math.sin((t-.6)*14))*tw(t,.6,1.1),mix(-.45,.5,k1),0];P.f=F({mouth:1,lx:.7*k1,ly:-.3,up:.45,blink:1});P.hl=[-1.05,2.5,.2]}
  if(t>P1&&t<P2+.05){const k=ss(P1,P1+.15,t),b=ss(3.0,3.3,t);P.hl=[-1.25,mix(2.6,2.4,b)+wob(P1+.1,.7),.3];P.hr=[mix(.95,1.35,k),mix(1.45,2.5,k)-wob(P1+.1,.7),.3];P.roll=wob(P1+.1,.22)+.05;P.head=[.1,.5*k,-.05];P.f=t<P1+.7?F({mouth:0,oh:.8,lx:.8,ly:-.1,up:.9,big:1.12}):F({mouth:.35,lx:.75,ly:-.1,up:.5,brow:-.12,blink:bl?.1:1})}
  if(t>=P2+.05&&t<P3+.05){const k=ss(P2+.05,P2+.2,t);P.hl=[-1.4,2.75+wob(P2+.1,1),.3];P.hr=[1.4,2.75-wob(P2+.1,1),.3];P.roll=wob(P2+.1,.32)+.16;P.head=[.05,.5,-.1];P.hip=1.6-.16*k;P.f=t<P2+.7?F({mouth:0,oh:1,lx:.8,ly:.2,up:1,big:1.2}):F({mouth:-.5,lx:.75,ly:.15,up:.55,brow:-.3,blink:bl?.1:1});const s=ss(P2+.7,P3,t);P.FL[1]+=.18*Math.max(0,Math.sin(t*17))*s;P.FR[1]+=.18*Math.max(0,-Math.sin(t*17))*s}
  if(t>=P3+.05){P.roll=0;const u=cl((t-SLAM+.03)/(GRAB-SLAM+.03)),h=lampP(t);const hang={...P,hip:1.62,FL:[-.3+.1*Math.sin(t*4),.05,.05],FR:[.3+.1*Math.sin(t*4+.8),.08,.05],hl:[-.62,4.2,.1],hr:[.62,4.2,.1],head:[.1,.45,0]};
   if(u<=0){P.hip=1.35;P.hl=[-1.3,2.4,.4];P.hr=[1.3,2.4,.4];P.f=F({mouth:0,oh:1.1,lx:.7,up:1,big:1.25})}
   else{const p0=onP(SLAM,YX),swg=LSW(t)*1.35;rot=u<1?.18*Math.sin(Math.PI*u):swg;const g=h.clone().add(v(Math.sin(rot)*HY,-Math.cos(rot)*HY,0));if(u<1){pos=v(mix(p0.x,g.x,u),mix(p0.y,g.y,eo(u))+hopv(u,.12),mix(p0.z,g.z,u))}else pos=g;P=mixP(P,hang,ss(0,.7,u));
    P.f=t<GRAB+.35?F({mouth:0,oh:1.1,lx:.3,ly:u<1?.6:-.3,up:1,big:1.25}):F({mouth:-.35,lx:.8,ly:-.45,up:.5,brow:-.12,blink:tw(t,7.0,7.09)?.08:1});
    if(t>ASK-.12){P.f=F({mouth:.6,lx:.75,ly:-.4,up:.5,oh:t>ASK&&t<8.5&&Math.sin((t-ASK)*15)>-.1?.6:0});P.head=[.12+.05*Math.sin(t*9)*tw(t,ASK,8.5),.5,0]}
    if(t>OPN)P.f=F({mouth:1,lx:.75,ly:-.5,up:.6})}}}
 if(t>=LET){const u=cl((t-LET)/(FEET-LET)),p0=lampP(LET).add(v(0,-HY,0)),q=onP(t,YX);const d=bump(t,FEET,.45);pos=u<1?v(mix(p0.x,q.x,u),mix(p0.y,q.y,u*u),mix(.1,0,u)):q;rot=0;
  const K={sit:0,hip:1.6-.3*Math.max(0,d),hz:0,FL:[-.36,.16+sl*(u>=1),.1],FR:[.36,.16-sl*(u>=1),.1],hl:[-1.35,3.0-1.0*u,.3],hr:[1.35,3.0-1.0*u,.3],head:[.05,.4,0],lean:0,roll:0,hit:.5*Math.max(0,d),f:F({mouth:1,oh:u<1?.8:0,lx:.6,up:.7})};
  P=K;if(t>FEET+.5){const k=ss(10.15,10.45,t);const wk=k*(1-ss(13.0,13.3,t));const y=mix(1.9,3.1,w);P.hl=[mix(-1.2,-1.05,k),mix(2.0,wk>0?mix(2.3,y,wk):2.3,k),.2];P.hr=[mix(1.3,.95,k),mix(2.0,1.45,k),.45];P.head=[0,mix(.4,-.4,k*(1-ss(11.4,11.7,t)+ss(12.2,12.4,t)*(1-ss(13.0,13.3,t)))),0];P.f=F({mouth:1,lx:P.head[1]>0?.6:-.6,ly:.1,up:.4,blink:bl?.1:1})}}
 return{P,pos:[pos.x,pos.y,pos.z],rot}}
const sm2=(t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>youP(Math.max(0,t+d))),o=smo(youP,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);o.rot=R.reduce((s,r)=>s+r.rot,0)/5;return o};
const setD=(d,h,x,t,sq,yaw,rz)=>{const p=onP(t,x);d.g.visible=true;d.g.position.copy(p);d.g.rotation.set(0,yaw,rz);d.g.scale.set(h*(1+sq*.22),h*(1-sq*.26),h*(1+sq*.22));d.U.position.set(0,0,0);d.U.rotation.set(0,0,0);d.L.position.set(0,0,0);d.L.rotation.set(0,0,0);d.U.visible=d.L.visible=true};
// Schalen fliegen: Ort im Raum -> Ort in der Puppe
const fly=(d,part,w,rot,h)=>{d.g.position.set(0,0,0);d.g.rotation.set(0,0,0);d.g.scale.setScalar(h);part.position.copy(w).multiplyScalar(1/h);part.rotation.set(...rot)};
const shellPath=(t,t0,p0,p1,h,tE)=>{const u=cl((t-t0)/.62);const p=p0.clone().lerp(p1,u);p.y=mix(p0.y,p1.y,u)+hopv(u,h);if(t>tE){const k=t-tE;p.x+=(p1.x<.3?-1:1)*k*9;p.y+=Math.max(0,3*k-5*k*k)}return p};
function pose(t){const bl=Math.abs((t%2.3)-1.1)<.06,a=TH(t);PL.rotation.z=-a;LA.rotation.z=LSW(t);
 // Streifen
 for(let i=0;i<18;i++)strip(i,i<4?1:0);const ph=t/1.3;strip(4,t<P1?.35+.35*t/P1:t<10.3?.7:.7+(t-10.3)/.9);{const lf=[5,6,7,8,9],rf=[17,16,15,14,13,12,11,10];lf.forEach((i,j)=>strip(i,(t-11.0-j*.48)/.42));rf.forEach((i,j)=>strip(i,(t-10.7-j*.33)/.3))}
 // Puppen
 [D1,D2,D3,D4].forEach(d=>d.g.visible=false);const shk=(t0)=>{const k=ss(t0-.42,t0-.05,t);return k*.05*Math.sin(t*75)};const lookU={lx:-.6,ly:.1};
 if(t<P1){const u=cl((t+.12)/(LND+.12));setD(D1,H1,DX,t,.55*bump(t,LND,.3)-.35*ss(P1-.35,P1,t)*Math.abs(Math.sin(t*20)),-.32,-a*.4+shk(P1)*1.4);if(u<1){D1.g.position.y+=.62*(1-u*u);D1.g.position.x+=.05*(1-u)}else if(t<1.3)D1.g.position.y+=.12*Math.abs(Math.sin((t-.5)*11))*tw(t,.5,1.36);D1.f(F({mouth:1,...lookU,up:.5,blink:bl?.1:1}))}
 else if(t<SLAM+1.2){const p=onP(P1,DX),q=v(.55,.0,1.45);D1.g.visible=true;const u=cl((t-P1)/.62);const w=shellPath(t,P1,p.clone().add(v(0,.1,.1)),v(.1,-.45*H1,1.55),2.3,SLAM);fly(D1,D1.U,w,[u<1?-u*6.283:0,-.25,0],H1);D1.U.visible=true;const w2=shellPath(t,P1,p,v(.85,0,1.5),.7,SLAM);D1.L.position.copy(w2);D1.L.rotation.set(0,-.3,u<1?-u*6.283:0);D1.f(F({mouth:.6,lx:-.3,ly:.7,up:.6,blink:bl?.1:1}))}
 if(t>=P1&&t<P2){const k=back((t-P1)/.32);setD(D2,H2*mix(.5,1,k),DX,t,.35*bump(t,P1+.25,.3)-.25*ss(P2-.35,P2,t)*Math.abs(Math.sin(t*20)),-.32,-a*.4+shk(P2)*1.4);D2.f(F({mouth:1,...lookU,up:.55,blink:bl?.1:1}))}
 else if(t>=P2&&t<SLAM+1.2){const p=onP(P2,DX),u=cl((t-P2)/.62);D2.g.visible=true;const w=shellPath(t,P2,p.clone().add(v(0,.2,.1)),v(-1.05,-.45*H2,1.45),2.2,SLAM);fly(D2,D2.U,w,[u<1?-u*6.283:0,.1,0],H2);const w2=shellPath(t,P2,p,v(2.15,0,1.75),.8,SLAM);D2.L.position.copy(w2).multiplyScalar(1/H2);D2.L.rotation.set(0,-.3,u<1?-u*6.283:0);D2.f(F({mouth:.6,lx:.3,ly:.6,up:.6,blink:bl?.1:1}))}
 if(t>=P2&&t<P3){const k=back((t-P2)/.32);const h=2.2;setD(D3,h*mix(.6,1,k),DX,t,.3*bump(t,P2+.25,.3)-.2*ss(P3-.3,P3,t)*Math.abs(Math.sin(t*20)),-.32,-a*.4+shk(P3));D3.f(F({mouth:1,...lookU,up:.5,blink:bl?.1:1}))}
 else if(t>=P3&&t<OPN){const k=back((t-P3)/.3);const om=ss(ASK+.15,ASK+.35,t);setD(D3,mix(2.2,H3,k),DX,t,.55*bump(t,SLAM,.45)+.3*bump(t,ASK+.2,.3),-.32,-a*.42+shk(OPN)*.7);D3.g.position.y+=.05;const s=t>STILL-.2;D3.f(t>ASK+.1?(t<8.15?F({mouth:0,oh:.9,lx:-.7,ly:.5,up:1,big:1.22}):F({mouth:-.3,lx:.1,ly:-.8,up:.8,brow:-.3})):F({mouth:s?.45:1,lx:-.75,ly:t>GRAB?.55:.2,up:.6,big:s?1.12:1,blink:tw(t,7.2,7.29)?.08:1}))}
 else if(t>=OPN&&t<OPN+1.3){const p=onP(OPN,DX),u=(t-OPN);D3.g.visible=true;const w=v(p.x+u*3.4,p.y+.2+u*5.2-u*u*5.5,p.z-.2);fly(D3,D3.U,w,[0,-.32,-u*2.6],H3);D3.L.position.copy(v(p.x+u*4.2,Math.max(.02,p.y+u*1.5-u*u*6),.7*cl(u*3))).multiplyScalar(1/H3);D3.L.rotation.set(0,0,-u*2.4);D3.f(F({mouth:.8,lx:-.4,up:.9}))}
 if(t>=OPN){const k=back((t-OPN)/.35),hp=cl((t-FEET)/(HOP-FEET));const x=mix(DX,.95,eio((t-FEET)/(HOP-FEET)));setD(D4,H4*mix(.7,1,k),x,t,.35*bump(t,OPN+.25,.3)+.45*bump(t,HOP,.35)+.12*Math.max(0,Math.sin(t*4.8))*tw(t,10.6,20),-.2,-a*.5);D4.g.position.y+=hopv(hp,.75);D4.g.position.z=0;const wn=tw(t,11.9,12.0);D4.f(F({mouth:1,lx:t>11.2?0:-.5,ly:.1,up:.55,oh:t<OPN+.5?.5:0,blink:wn||(bl&&t>10)?.1:1}))}
 // Eimer
 {const h0=onP(Math.min(t,SLAM),-.5),hd=()=>{D3.g.updateWorldMatrix(true,true);return D3.U.localToWorld(v(0,.985,0))};let p,r=[0,0,-a];if(t<SLAM)p=h0;else if(t<BUK){const u=(t-SLAM)/(BUK-SLAM);p=h0.clone().lerp(hd(),u);p.y+=hopv(u,1.0);r=[0,0,-u*6.283]}else if(t<OPN){p=hd();r=[0,0,D3.g.rotation.z+.1*Math.exp(-(t-BUK)*4)*Math.sin((t-BUK)*20)]}else{const u=cl((t-OPN)/.85);const s=v(1.5+.9,3.15,0);const q=onP(t,-.35);p=v(mix(1.95,q.x,u),mix(3.1,q.y,u*u),0);p.y+=hopv(u,.55);r=[0,0,u<1?u*6.283:-a]}BU.position.copy(p);BU.rotation.set(...r)}
 // Du
 const{P,pos,rot}=sm2(t);YOU.g.position.set(...pos);YOU.g.rotation.z=rot;YOU.set(P);YOU.g.updateWorldMatrix(true,true);
 {const h=YOU.HL.getWorldPosition(v());const drop=t>SLAM;if(!drop){R1.position.copy(h);R1.rotation.set(-.15,0,.12+.25*(t>P1?1:0)*Math.sin(t*9)*Math.exp(-((t-P1)%1.8)*2));}else if(t<10.0){const u=t-SLAM,q=onP(SLAM-.1,-1.9);const k=cl(u/.55);R1.position.set(mix(h.x,-2.5,0)*(0)+mix(-1.95,-2.45,k),mix(2.6,.2,k*k)+hopv(k,.7),mix(.2,.75,k));R1.rotation.set(mix(0,-1.45,k),0,mix(0,5.9,k))}else{const k=eio((t-10.0)/.3);R1.position.set(-2.45,.2,.75).lerp(h,k);R1.position.y+=hopv(k,.4);R1.rotation.set(mix(-1.45,-.15,k),0,mix(-.38,.12,k))}}
 // Kollege
 {const out=ss(.95,1.65,t),inn=ss(9.9,10.6,t);const vis=t<1.7||t>9.85;CO.g.visible=vis;R2.visible=t>9.85;if(vis){const x=t<5?mix(2.3,4.4,out):mix(4.7,2.42,inn),wa=t<5?tw(t,.95,1.65):tw(t,9.85,10.6);const ph2=((t-10.5)%1.1)/1.1,w=t<10.6?.5:ph2<.5?eio(ph2/.5):1-eio((ph2-.5)/.5),rest=ss(13.0,13.3,t);const wv=t<5?ss(.3,.5,t):0;
  const Q={sit:0,hip:1.62+.05*Math.abs(Math.sin(t*12))*wa,hz:0,FL:[-.33,.16+.3*Math.max(0,Math.sin(t*12))*wa,.1],FR:[.33,.16+.3*Math.max(0,-Math.sin(t*12))*wa,.1],hl:t<5?[-1.15+.2*Math.sin(t*17)*wv,mix(2.0,2.9,wv),.7]:[-1.0,1.5,.4],hr:t<5?[1,1.5,.4]:[1.05,mix(mix(1.7,3.1,w),2.2,rest),.2],head:[.03,t<.95?-.45:t<5?.6:t<11.2?-.5:t>13?-.35:.3,0],lean:0,roll:.03*Math.sin(t*12)*wa,hit:0,f:F({mouth:1,lx:t<.95||t>13||(t>9&&t<11.2)?-.6:.6,up:.5,blink:bl?.1:1})};
  CO.g.position.set(x,0,t<5?-.8:-.3);CO.set(Q);CO.g.updateWorldMatrix(true,true);const h=CO.HR.getWorldPosition(v());R2.position.copy(h);R2.rotation.set(-.15,0,-.1)}}
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,180,.08,1500],[P2-.2,180,.08,1500],[P2+.3,177,.05,1500],[7.3,177,.05,1500],[ASK+.2,184,.02,1512],[OPN,184,.02,1512],[OPN+.5,177,.05,1500],[END-.3,177,.05,1500],[END+.6,150,.05,1310],[99,150,.05,1310]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[LND,.04],[P1,.07],[P2,.11],[SLAM,.36],[BUK,.07],[OPN,.14],[FEET,.12],[HOP,.07]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.12,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,ZZ,n,s,up=0,dur=.5)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),ZZ+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.13*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(LND,1.6,1,.4,7,.5);puff(P1,1.6,1.5,.4,10,1.1,1);puff(P2,1.6,1.7,.5,12,1.5,1);puff(SLAM,2.0,.1,.7,18,1.7,0,.6);puff(OPN,1.6,1.4,.4,16,1.9,1,.55);puff(FEET,-1.35,1.05,.3,8,.8);puff(HOP,.95,1.05,.4,7,.6);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.75,['«Hast du kurz?»','Wie lang war’s?'],112],[3.8,7.4,['In «kurz» steckt','oft noch etwas.'],112],[7.45,11.15,['«Klar. Wie lange','dauert es denn?»'],112],[11.3,99,['Frag heute einmal:','«Wie lange?»'],106]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:330)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
