import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t150 Immer so gemacht: Die Gewohnheit ist ein Dino im Lager. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t149, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const ST1=1.05,OUT1=1.7,IN2=2.75,SIT=3.3,UP2=4.15,OUT2=4.0,IN3=5.0,TAIL=5.45,HIT=5.66,BONK=6.35,QU=6.65,LOOK=7.65,ASK=7.95,POP=8.4,BOXT=8.75,LANE=8.6,FOOT=9.45,RIDE=9.9,STOP=12.1;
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
 
 const cap=new THREE.Group();head.add(cap);if(o.cap){const cm=M(YE);const c=mesh(new THREE.SphereGeometry(.85,36,18,0,7,0,1.25),cm,cap);c.position.y=.1;c.rotation.x=-.12;const r=sph(cm,cap,[.5,.06,.42],[0,.34,.82]);r.rotation.x=.12}
 return{g,head,HL,HR,cap,ap:apr,set(p){const hip=v(0,p.hip-(p.hit||0)*.35,p.hz||0),FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);const kb=v(0,p.sit*1.2,1);
  ll.set(hip.clone().add(v(-.27,.02,0)),FL.clone().add(v(0,.18,-.1)),.84,.8,kb);lr.set(hip.clone().add(v(.27,.02,0)),FR.clone().add(v(0,.18,-.1)),.84,.8,kb);const lean=p.lean||0,roll=p.roll||0;tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,roll);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(roll),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62-(p.hit||0)*.15).add(v(0,0,.06));head.rotation.set(...p.head);const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.78,.78,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.78,.78,v(1,-.7,-.3)));f(p.f)}}}
const mixP=(a,b,k)=>{const o={};for(const q in a){o[q]=q=='f'?(k<.5?a.f:b.f):Array.isArray(a[q])?a[q].map((x,i)=>mix(x,b[q][i],k)):mix(a[q],b[q],k)}return o};

const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k)),rnd=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)};
// Lager: Boden, Wand, Regale, Rolltor
const WZ=-2.5,X0=-6,X1=17,XM=(X0+X1)/2,XL=X1-X0;const WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.9);
box(M(WH),scene,XL,.24,5.6,XM,-.12,.1);box(WM,scene,XL,4.5,.2,XM,2.25,WZ-.1,.005);box(M(AP),scene,XL,.5,.1,XM,.25,WZ+.02,.02);
const CB=(p,w,h,d,x,y,z)=>{const g=new THREE.Group();p.add(g);g.position.set(x,y,z);box(M(AP),g,w,h,d,0,0,0,.04);box(M(WH),g,w*.2,h+.012,d+.012,0,0,0,.02);return g};
for(const x of[-3.6,1.2,6.0,10.8,15.6]){for(const s of[-1,1])box(M(BD),scene,.12,3.7,.7,x+s*1.25,1.85,WZ+.45,.03);[.75,1.95,3.15].forEach((y,j)=>{box(M(BL),scene,2.6,.12,.75,x,y,WZ+.45,.03);[-.8,0,.8].forEach((q,i)=>{const k=(i+j*2+Math.round(x*3))%4;if(k!==1){const h=.55+.2*rnd(i+j*3+x);k===2?box(M(YE),scene,.6,h,.5,x+q,y+.06+h/2,WZ+.45,.05):CB(scene,.62,h,.5,x+q,y+.06+h/2,WZ+.45)}})})}
for(const x of[-1.2,3.6,8.4,13.2]){box(M(WH),scene,1.5,1.3,.1,x,3.3,WZ+.02,.05);box(M(YE,{emissive:YE,emissiveIntensity:.25}),scene,1.3,1.1,.1,x,3.3,WZ+.05,.03);box(M(WH),scene,.08,1.1,.12,x,3.3,WZ+.07,.02);box(M(WH),scene,1.3,.08,.12,x,3.3,WZ+.07,.02)}
// grüne Spur
const lane=box(M(GR,{emissive:GR,emissiveIntensity:.14}),scene,1,.03,1.7,0,.02,.25,.01);
// Wagen: flach drückbar
function mkCart(c1,c2){const g=new THREE.Group();scene.add(g);box(M(c1),g,2.4,.14,1.25,0,.42,0,.05);for(const s of[-1,1])box(M(c2),g,.1,1.5,.1,-1.12,1.15,s*.5,.04);box(M(c2),g,.13,.13,1.2,-1.12,1.92,0,.05);const wh=[];for(const X of[-.85,.85])for(const s of[-1,1]){const w=new THREE.Group();g.add(w);w.position.set(X,.2,s*.5);const m=mesh(new THREE.CylinderGeometry(.2,.2,.14,28),M(S1),w);m.rotation.x=Math.PI/2;const n=mesh(new THREE.CylinderGeometry(.09,.09,.16,20),M(WH),w);n.rotation.x=Math.PI/2;box(M(WH),w,.3,.05,.15,0,0,0,.01);wh.push(w)}return{g,wh}}
const C1=mkCart(BL,BD),C2=mkCart(0xffffff,BL),C3=mkCart(BL,0xffffff);
const L1=CB(C1.g,.75,.6,.7,.3,.8,0),L2=[CB(C2.g,.8,.65,.75,-.35,.82,0),CB(C2.g,.7,.5,.65,.5,.75,0)],L3=[CB(C3.g,.85,.65,.8,-.4,.82,0),CB(C3.g,.75,.6,.7,.5,.8,0),CB(C3.g,.7,.55,.65,-.1,1.42,0)];
const flat=(C,k,j)=>{C.g.scale.set(1+.1*k,mix(1,.045,k),1+.12*k)};
const WHL=new THREE.Group();scene.add(WHL);{const m=mesh(new THREE.CylinderGeometry(.24,.24,.15,28),M(S1),WHL);m.rotation.x=Math.PI/2;const n=mesh(new THREE.CylinderGeometry(.11,.11,.18,20),M(WH),WHL);n.rotation.x=Math.PI/2;box(M(WH),WHL,.36,.06,.16,0,0,0,.01)}
const KB=CB(scene,.62,.5,.55,0,0,0),BX=[0,1,2].map(i=>CB(scene,.72-.04*i,.55,.65,0,0,0));
// Dino
const DI=(()=>{const g=new THREE.Group();scene.add(g);const S=.92,Y=M(YE,{emissive:YE,emissiveIntensity:.1}),C=M(CM),B=M(BL),W=M(WH);
 const ll=limb(.36,Y,.3,g),lr=limb(.36,Y,.3,g),mkF=()=>{const f=new THREE.Group();g.add(f);sph(Y,f,[.42,.24,.6],[0,0,.12]);for(const q of[-.22,0,.22])sph(W,f,[.1,.1,.13],[q,-.04,.66]);return f},fl=mkF(),fr=mkF();
 const bd=new THREE.Group();g.add(bd);sph(Y,bd,[1.08,1.28,1.02],[0,0,0]);sph(C,bd,[.86,1.02,.85],[0,-.1,.27]);
 const bc=document.createElement('canvas');bc.width=512;bc.height=220;const q=bc.getContext('2d');q.fillStyle=WH;q.fillRect(0,0,512,220);q.fillStyle=NB;q.font='800 104px Inter';q.letterSpacing='-4px';q.textAlign='center';q.fillText('Immer so',254,146);const mkT=c=>{const x=new THREE.CanvasTexture(c);x.colorSpace=THREE.SRGBColorSpace;x.anisotropy=8;return x},tx=mkT(bc);const b2=document.createElement('canvas');b2.width=512;b2.height=220;{const q=b2.getContext('2d');q.fillStyle=WH;q.fillRect(0,0,512,220);q.fillStyle=NB;q.font='800 116px Inter';q.letterSpacing='-4px';q.textAlign='center';q.fillText('Mal so',254,150)}const tx2=mkT(b2);const bg=new THREE.Group();bd.add(bg);bg.position.set(0,-.12,1.14);bg.rotation.x=.08;box(M(BD),bg,1.12,.52,.06,0,0,0,.05);const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.02,.438),new THREE.MeshBasicMaterial({map:tx}));pl.position.z=.034;bg.add(pl);const pl2=new THREE.Mesh(pl.geometry,new THREE.MeshBasicMaterial({map:tx2}));pl2.position.z=-.034;pl2.rotation.y=Math.PI;bg.add(pl2);
 const al=limb(.13,Y,.12,bd),ar=limb(.13,Y,.12,bd),HL=sph(Y,bd,[.15,.15,.15],[0,0,0]),HR=sph(Y,bd,[.15,.15,.15],[0,0,0]);
 const nk=limb(.52,Y,.5,g);const h=new THREE.Group();g.add(h);sph(Y,h,[.86,.84,.8],[0,.05,0]);sph(Y,h,[.74,.44,.62],[0,-.24,.62]);sph(C,h,[.66,.3,.54],[0,-.42,.6]);for(const s of[-1,1])sph(INK,h,[.05,.06,.04],[s*.2,-.02,1.17]);
 const f0=face(h,.66,.31,.24,.24),f=o=>f0({...o,up:(o.up||0)*.7-.45});const kids=h.children.slice(-2);const mt=new THREE.Group();h.add(mt);mt.position.set(0,-.33,1.21);const mo=mesh(new THREE.TorusGeometry(.26,.035,8,24,Math.PI),INK,mt),oh=mesh(SPH,INK,mt);const tt=[-1,1].map(s=>{const c=mesh(new THREE.ConeGeometry(.06,.14,14),W,mt);c.rotation.x=Math.PI;c.position.set(s*.2,-.1,.02);return c});
 const cone=(p,r,l)=>mesh(new THREE.ConeGeometry(r,l,18),B,p);const sp=[];for(let i=0;i<3;i++){const c=cone(h,.17,.42);c.position.set(0,.98-.2*i*i*.6,-.12-.33*i);c.rotation.x=-.25-.55*i;sp.push(c)}for(let i=0;i<3;i++){const c=cone(bd,.2,.46);const a=.95+.42*i;c.position.set(0,Math.cos(a)*1.4,-Math.sin(a)*1.2);c.rotation.x=-a}
 const N=16,T=[],TS=[];for(let i=0;i<N;i++){T.push(mesh(SPH,Y,g));if(i%3==1&&i<15)TS.push([i,cone(g,.17-.008*i,.4-.014*i)])}
 return{g,h,bd,bg,set(p){bg.rotation.y=p.flip||0;bg.position.z=1.14+.45*Math.abs(Math.sin(p.flip||0));g.position.set(p.x,p.y||0,p.z||0);g.rotation.set(0,p.yaw,0);const q=p.sq||0;g.scale.set(S*(1+q*.14),S*(1-q*.16),S*(1+q*.14));
  const by=1.72-(p.dn||0),ln=p.lean||0,ro=p.roll||0;bd.position.set(0,by,0);bd.rotation.set(ln,0,ro);fl.position.set(...p.fl);fr.position.set(...p.fr);fl.rotation.x=p.flr||0;fr.rotation.x=p.frr||0;
  for(const[L,F,s]of[[ll,fl,-1],[lr,fr,1]])L.set(v(s*.55,by-.6,0),F.position.clone().add(v(0,.12,0)),.62,.62,v(s*.3,.1,1));
  const up=v(-Math.sin(ro)*1.0,Math.cos(ln)*Math.cos(ro),Math.sin(ln)).multiplyScalar(1);const hp=v(0,by,0).addScaledVector(up,1.62+(p.hu||0)).add(v(0,0,.42));nk.set(v(0,by,0).addScaledVector(up,.7),hp.clone().add(v(0,-.25,-.2)),.6,.6,v(0,0,-1));h.position.copy(hp);h.rotation.set(...p.head);
  HL.position.copy(al.set(v(-.72,.62,.62),v(...p.al),.34,.34,v(-1,-.6,0)));HR.position.copy(ar.set(v(.72,.62,.62),v(...p.ar),.34,.34,v(1,-.6,0)));
  let a=p.tw||0,px=0,py=by-.62,pz=-.62;const pr=[];for(let i=0;i<N;i++){const k=i/(N-1),r=mix(.66,.1,Math.pow(k,.8));T[i].position.set(px,py,pz);T[i].scale.setScalar(r);pr.push([px,py,pz,r,a]);a+=(p.tc||0)/N;px+=Math.sin(a)*.17;pz-=Math.cos(a)*.17;py+=mix(-.075,.075,k)+(p.tu||0)*k*.05;if(py<r)py=r}
  TS.forEach(([i,c])=>{const[x,y,z,r]=pr[i];c.position.set(x,y+r+.12,z)});
  f(p.f);kids.forEach(o=>o.visible=false);const m=p.f.mouth??0;mo.visible=!p.f.oh;oh.visible=!!p.f.oh;mo.rotation.z=m>0?Math.PI:0;mo.scale.set(1.05,Math.max(.1,Math.abs(m)*.75),1);mo.position.y=m>0?.08*m:-.12*Math.abs(m);oh.scale.set(.2,.2*(p.f.oh||1),.08);oh.position.y=-.06;tt.forEach(c=>c.visible=!p.f.oh&&m>-.05);tt.forEach((c,i)=>{c.position.y=-.1-(m>0?.0:.0)})}}})();
const A=mkMan({shirt:BL,trim:0xffffff,pants:S1,hair:S1,shoe:0xffffff,bun:1});A.cap.visible=A.ap.visible=false;
const DU=[];for(let i=0;i<90;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const hand=(m,p)=>{const q=m.g.worldToLocal(p.clone());return[q.x,q.y,q.z]},wl=(o,x,y,z)=>o.localToWorld(v(x,y,z));
const SX=-.55,MX=-2.3,DX=1.75,KX=.35;
const cart4=t=>{const k=cl((t-RIDE)/(STOP-RIDE));return SX+8.2*(k<.75?k*k*(1.35-.3*k):0||mix(.75*.75*(1.35-.225),1,1-Math.pow(1-(k-.75)/.25,1.55)))};
let AX=0;
function pose(t){const bl=Math.abs((t%2.9)-1.5)<.06,bl2=Math.abs((t%2.3)-.7)<.06;
 // Wagen
 const RX=cart4(t),roll=(C,x)=>C.wh.forEach(w=>w.rotation.z=-x/.2);
 const x1=t<POP?mix(-1.4,SX,eo(t/.75)):RX;C1.g.visible=true;C1.g.position.set(x1,0,.25);roll(C1,x1);let k1=t<ST1?0:t<POP?1:0;C1.g.rotation.set(0,0,0);if(t>=POP){k1=1-back((t-POP)/.3);C1.g.position.y=hopv((t-POP)/.3,.5)}flat(C1,Math.min(1,k1));L1.visible=t<POP;
 const x2=t<SIT?mix(-5.6,SX,eo((t-IN2+.62)/.62)):SX;C2.g.visible=t>IN2-.62&&t<POP+.25;C2.g.position.set(x2,t>=SIT?.07:0,.25);roll(C2,x2);flat(C2,t>=SIT?1:0);if(t>=POP){const k=(t-POP)/.25;C2.g.position.set(SX-k*4.5,.07+hopv(k,1.6)+k*1.2,.25);C2.g.rotation.z=k*2.2}else C2.g.rotation.z=0;
 C3.g.visible=t>IN3-.62&&t<HIT+.75;{const x=mix(-5.6,SX,eo((t-IN3+.62)/.62)),k=Math.max(0,t-HIT);C3.g.position.set(x-1.2*k*2,.14*ss(IN3-.2,IN3,t)+25*k,.25+1.2*k);C3.g.rotation.set(k*2,0,k*9);roll(C3,x);L3.forEach((b,i)=>{b.position.set([-.4,.5,-.1][i]-(i-1)*k*2.2,[.82,.8,1.42][i]+k*(1+i),k*1.5);b.rotation.z=k*(i-1)*6})}
 // ---- Dino
 let D={x:DX,y:0,z:0,yaw:-.62,dn:0,lean:.04,roll:0,sq:0,fl:[-.55,.24,.1],fr:[.55,.24,.1],al:[-.3,.12,1.28],ar:[.3,.12,1.28],head:[.1,-.12,0],tw:.5,tc:.9+.25*Math.sin(t*2.2),tu:.2,f:{mouth:-.35,lx:-.5,ly:-.3,up:-.05,brow:.12,blink:bl?.1:.8}};
 const carry=[0,.18,1.36];
 if(t<OUT1+.6){const li=ss(.35,.8,t),dn=t>=ST1?1:cl((t-ST1+.12)/.12)**2,bk=ss(1.75,2.15,t),fw=li*(1-bk);D.x=mix(DX,.95,ss(.35,ST1,t)*(1-bk));D.yaw=mix(-.62,-.95,fw);const h=t<ST1?mix(.24+1.15*li,.3,dn):.3;D.fl=[-.35,mix(h,.24,bk),.1+1.05*fw];D.flr=t<ST1?-.35*li*(1-dn):0;D.lean=.04-.16*li*(t<ST1?1-dn:0)+.1*(t>=ST1?1-bk:0);D.sq=bump(t,ST1)*.9;D.roll=.06*fw;D.f={mouth:t<ST1?-.3:-.2,lx:-.3,ly:-.6,up:.1,brow:.22,blink:bl?.1:t>ST1&&t<ST1+.12?.2:.85};D.head=[.22*fw+.1,-.05,.16*Math.sin((t-1.3)*13)*tw(t,1.3,1.8)];if(t<.42)D.f.lx=-.5}
 if(t>=IN2-.35&&t<UP2+.5){const k=cl((t-2.72)/(SIT-2.72)),b=cl((t-UP2)/.45),a=k*(1-b);D.x=mix(DX,SX+.15,eio(k)*(1-eio(b)));D.y=(t<SIT?hopv(k,1.25):0)+(t>UP2?hopv(b,.7):0)+.1*a;D.yaw=mix(-.62,.0,ss(0,.7,k)*(1-b));const s=ss(.5,1,k)*(1-ss(0,.5,b));D.dn=.62*s-.25*ss(2.55,2.72,t)*0;D.fl=[mix(-.55,-.78,s),mix(.24,.42,s),mix(.1,1.15,s)];D.fr=[mix(.55,.78,s),mix(.24,.42,s),mix(.1,1.15,s)];D.flr=D.frr=-.95*s;D.sq=bump(t,SIT)*1.2+.8*ss(2.5,2.7,t)*(1-ss(2.7,2.8,t));D.z=.2*a;
  if(t>SIT-.05){D.f={mouth:.0,lx:t<SIT+.45?0:-.9,ly:t<SIT+.45?.1:-.05,up:.35,brow:0,blink:bl2||tw(t,SIT,SIT+.12)?.1:.75};D.head=[.02,t<SIT+.45?0:-.35*ss(SIT+.4,SIT+.6,t),0]}else D.f={mouth:-.1,lx:-.5,ly:-.5,up:.3,brow:0}}
 if(t>=IN3-.3&&t<BONK+.3){const w=ss(IN3+.05,TAIL-.03,t),k=cl((t-TAIL)/.62);D.yaw=-.62-.45*w*(1-ss(0,.2,k))+Math.PI*2*(k<.45?k*1.05*(1+k*.2):mix(.515,1,eo((k-.45)/.55)));D.tw=mix(.5,-.1,w);D.tc=mix(.9,-1.0,w)*(1-ss(.5,1,k))+.9*ss(.5,1,k);D.tu=.9*w;D.x=DX-.5*Math.sin(Math.PI*k);D.dn=.18*w*(1-k);D.f={mouth:-.3,lx:-.7,ly:-.2,up:-.1,brow:.3,blink:.8};if(k>=1)D.f={mouth:0,lx:.0,ly:.6*0,up:.4,blink:bl?.1:1};D.sq=.4*bump(t,TAIL+.62)}
 // stiller Moment: die Arme sind zu kurz
 const fall=TAIL+.25;KB.visible=true;KB.rotation.set(0,0,0);let kb=null;
 if(t>=QU&&t<ASK+1.6){const r=ss(QU,QU+.3,t)*(1-ss(LOOK-.15,LOOK+.12,t)),st=Math.max(0,Math.sin((t-QU-.2)*11))*r;const s2=Math.max(0,-Math.sin((t-QU-.2)*11))*r;D.lean=.4*r+.07*st;D.dn=.3*r;D.yaw=mix(-.62,-1.12,r);D.head=[-.02*r+.05,mix(-.1,-.45,ss(LOOK,LOOK+.2,t)),0];D.hu=.12*r;D.al=[-.62,mix(.05,.38,r)-.55*st*r+.1,mix(1.12,1.35,r)];D.ar=[.66,mix(.05,.38,r)-.55*s2*r+.1,mix(1.12,1.35,r)];
  D.f=t<LOOK?{mouth:-.25,lx:-.25,ly:-.95,up:.25,brow:-.12-.12*st,blink:st>.7?.45:.9}:{mouth:-.55,lx:-.75,ly:-.35,up:.45,brow:-.42,blink:tw(t,LOOK+.12,LOOK+.2)?.1:1,big:1.08};if(t>=POP-.02)D.f={mouth:0,oh:.55,lx:-.6,ly:-.5,up:.8,big:1.12};if(t>=BOXT+.2)D.f={mouth:.15,lx:-.5,ly:-.7,up:.6,brow:-.1,blink:bl2?.1:1};D.sq=.25*bump(t,POP+.3)}
 else if(t>=fall){D.al=[-.42,.05,1.12];D.ar=[.42,.05,1.12]}
 if(t>=BONK-.35&&t<QU){D.head=[.35*ss(BONK,QU,t),-.1,0];D.f={mouth:-.1,lx:-.2,ly:-.8*ss(BONK,BONK+.15,t),up:.3,blink:1}}
 // Fuss auf den Wagen, dann rollt er
 const DK=.49/1,gx=RX-.42;
 if(t>=FOOT-.15&&t<RIDE){const k=eio(cl((t-FOOT+.15)/.3)),on=eio(cl((t-FOOT-.18)/.27));D.x=mix(DX,SX-.42,on);D.x=mix(mix(DX,1.05,k),SX-.42,on);D.y=mix(0,DK,on)+hopv(on,.55);D.yaw=mix(mix(-.62,-.95,k),.5,on);D.fl=[mix(-.55,-.4,k),mix(.24+hopv(k,.4),.62,k)*(1-on)+.22*on,mix(.1,.95,k)*(1-on)+.1*on];D.head=[.25*k*(1-on),-.1,0];D.f={mouth:0,oh:.5,lx:-.3,ly:-.7,up:.8,brow:-.25,big:1.1};D.z=.25*on;D.al=[-.7-.1*on,.4,1.05];D.ar=[.7+.1*on,.4,1.05]}
 if(t>=RIDE){const e=ss(RIDE+.1,RIDE+.5,t),sw=1-ss(STOP,STOP+.5,t),wv=Math.sin(t*8.5)*sw,en=ss(STOP+.1,STOP+.5,t);D.x=gx;D.y=DK+Math.abs(Math.sin((t-RIDE)*17))*.025*sw+.0;D.z=.25;D.yaw=mix(.5,.25,en);D.roll=(-.13*e*sw+.09*wv*e);D.lean=-.05*e*sw;D.dn=.16*sw*e+.05*Math.max(0,Math.sin(t*6))*en;D.fl=[-.5,.22,.05];D.fr=[.5,.22,.15];const up=.45+.3*Math.sin(t*13);D.al=[-1.1,.75+up*.35,.85];D.ar=[1.1,.75+(1-up)*.35,.85];D.head=[-.1*e,mix(.15,-.22,en),.09*Math.sin(t*6)*(1-en*.4)];D.tw=.3+.5*Math.sin(t*7)*.5;D.tc=.8*Math.sin(t*7+1)*.6+.5;D.tu=1.1;D.flip=Math.PI*eio((t-RIDE-1.05)/.45);D.sq=.35*bump(t,STOP);D.f={mouth:mix(0,1,e),oh:t<RIDE+.28?.8:0,lx:mix(.4,0,en),ly:0,up:.65,blink:bl?.1:1,big:1.05}}
 DI.set(D);DI.g.updateMatrixWorld(true);
 // die Kiste, die er immer so trägt
 const floorB=v(.12,.25,1.3);if(t<fall){const p=DI.bd.localToWorld(v(0,.2,1.46));KB.position.copy(p);KB.rotation.set(DI.bd.rotation.x,D.yaw,D.roll,'YXZ')}
 else if(t<BOXT){const k=(t-fall)/.55,s=v(.6,1.9,.9);KB.position.copy(s.lerp(floorB,cl(k)));KB.position.y=mix(1.9,.25,cl(k)**2)+hopv((t-fall-.55)/.22,.18);KB.rotation.set(0,mix(2.5,-.35,cl(k)),0);if(t>QU&&t<LOOK){const st=Math.max(0,Math.sin((t-QU-.2)*11));KB.rotation.z=.07*st}}
 const slot=(i)=>[[.78,.78,.0],[.76,1.36,.02],[.8,1.94,-.02],[.77,2.52,0]][i];
 if(t>=BOXT){const k=cl((t-BOXT)/.32),s=slot(0);const to=v(RX+s[0],s[1]-.02,.25);KB.position.copy(floorB.clone().lerp(to,k));KB.position.y+=hopv(k,1.0);KB.rotation.set(0,-.35*(1-k),k<1?-k*Math.PI*2:0);if(k>=1)KB.rotation.z=.05*bump(t,BOXT+.32)}
 BX.forEach((b,i)=>{const t0=RIDE+.55+i*.42,k=cl((t-t0)/.42);b.visible=t>=t0-.0;const s=slot(i+1),to=v(RX+s[0],s[1],.25),fr=v(cart4(t0+.2)+2.4,3.6,WZ+.6);b.position.copy(fr.lerp(to,k));b.position.y+=hopv(k,.7);b.rotation.set(0,0,k<1?(1-k)*5:.04*Math.sin(t*9+i)*(1-ss(STOP,STOP+.4,t)))});
 // Rad fällt auf den Kopf
 WHL.visible=t>BONK-.4&&t<QU+1.4;{const h=2.98;if(t<BONK){const k=1-(BONK-t)/.4;WHL.position.set(MX,h+9*(1-k*k),.3);WHL.rotation.z=t*9}else{const k=(t-BONK),y0=k<.45?h+hopv(k/.45,.8)-(h-.24)*(k/.45)**2:.24;WHL.position.set(MX-k*1.3,y0,.3+Math.min(k,.45)*2.2);WHL.rotation.z=k*6}}
 // ---- Person
 const cxOf=t<ST1+.65?x1:0;let x=MX,wk=0,moving=0,yaw=.95,P={sit:0,hip:1.95+.02*Math.sin(t*3),FL:[-.32,.2,.1],FR:[.32,.2,.1],hl:[-.8,1.8,.5],hr:[.8,1.8,.5],head:[0,-.2,0],lean:0,roll:0,hit:0,f:{mouth:.8,lx:.7,ly:.25,up:.35,blink:bl2?.1:1}};let hold=null;
 if(t<ST1){x=x1-1.75;hold=C1;moving=1-ss(.55,.75,t);P.f={mouth:1,lx:.6,ly:.35,up:.45,blink:1}}
 else if(t<IN2-.62){const o=ss(OUT1,OUT1+.42,t);x=MX-3.4*o;yaw=mix(.95,-1.3,ss(OUT1-.1,OUT1+.1,t));moving=tw(t,OUT1,2.2)}
 else if(t<SIT){x=x2-1.75;hold=C2;moving=1-ss(IN2-.15,IN2,t)}
 else if(t<IN3-.62){const o=ss(OUT2,OUT2+.38,t);x=MX-3.4*o;yaw=mix(.95,-1.3,ss(OUT2-.1,OUT2+.08,t));moving=tw(t,OUT2,4.4)}
 else if(t<HIT){x=C3.g.position.x-1.75;hold=C3;moving=1-ss(IN3-.15,IN3,t)}
 else if(t>=RIDE-.35){x=RX-1.8;hold=C1;moving=ss(RIDE,RIDE+.15,t)*(1-ss(STOP-.15,STOP,t));yaw=1.05}
 let yy=0;
 if(tw(t,ST1,OUT1)){const e=Math.exp(-(t-ST1)*5);yy=hopv((t-ST1)/.36,.55);P.hit=bump(t,ST1+.36)*.5;P.f={mouth:-.4,oh:t<ST1+.42?.9:0,lx:.55,ly:t<ST1+.3?0:-.8,up:.7};P.hl=[-1.0-.3*e,2+1.4*e,.5];P.hr=[1+.3*e,2+1.4*e,.5]}
 if(tw(t,SIT,OUT2)){const e=Math.exp(-(t-SIT)*4);yy=hopv((t-SIT)/.5,1.15);P.roll=.35*Math.sin(Math.PI*cl((t-SIT)/.5));P.hit=bump(t,SIT+.5)*.6;P.f={mouth:-.7,oh:t<SIT+.52?1:0,lx:.7,ly:.2,up:.6,brow:-.2,blink:tw(t,SIT+.55,SIT+.62)?.1:1};P.hl=[-1.0-.5*e,1.8+1.9*e,.5];P.hr=[1+.5*e,1.8+1.9*e,.5]}
 if(tw(t,IN3-.62,HIT)){P.lean=.05;P.head=[.0,-.1,.12*Math.sin(t*3)];P.f={mouth:.3,lx:.8,ly:.5,up:.5,brow:-.2}}
 if(tw(t,HIT,ASK)){const e=Math.exp(-(t-HIT)*4),b=t>=BONK;P.lean=-.4*e;P.hl=[-1.0-.3*e,1.75+1.7*e,.5];P.hr=[1+.3*e,1.75+1.7*e,.5];const u=ss(HIT+.08,HIT+.25,t)*(1-tw(t,BONK,99));P.head=[-.5*u,-.25,0];P.f={mouth:-.3,oh:u>.5?.7:0,lx:.1,ly:.9*u,up:.6};if(b){P.hit=bump(t,BONK)*.9;P.head=[.25*Math.exp(-(t-BONK)*5),-.05,.18*bump(t,BONK+.1)];P.f=t<BONK+.32?{mouth:-.8,lx:0,ly:0,up:.0,brow:-.35,blink:.12}:{mouth:-.45,lx:.75,ly:-.1,up:.2,brow:-.25,blink:bl2?.1:1};if(t>QU+.55)P.f={mouth:-.12,lx:.8,ly:-.35,up:.5,brow:-.32,blink:bl2?.1:1};if(t>QU+.55)P.head=[.05,-.05,.14*ss(QU+.55,QU+.85,t)]}}
 if(t>=ASK&&t<RIDE-.35){const k=ss(ASK,ASK+.2,t);P.head=[-.02,-.1,.1];P.hr=[mix(.8,.75,k),mix(1.8,3.0,k)+.1*Math.sin(t*14)*tw(t,ASK,POP),1.0*k+.3];P.f={mouth:.5,oh:tw(t,ASK+.05,POP)*(.35+.35*Math.abs(Math.sin(t*13))),lx:.75,ly:.35,up:.5};if(t>POP){P.f={mouth:1,lx:.7,ly:.1,up:.6,blink:bl?.1:1};P.hr=[.8,1.9,.9]}
  if(t>POP-.12&&t<POP+.35){const q=ss(POP-.12,POP-.02,t)*(1-ss(POP+.1,POP+.35,t));P.hl=[-.4,1.9+1.6*(1-q),1.1];P.hip-=.25*q}}
 A.g.position.set(x,yy,.25);A.g.rotation.y=yaw;A.g.updateMatrixWorld();AX=x;
 if(moving>0){const ph=t*17;P.FL=[-.3,.2+.45*Math.max(0,Math.sin(ph))*moving,.1+.75*Math.cos(ph)*moving];P.FR=[.3,.2+.45*Math.max(0,-Math.sin(ph))*moving,.1-.75*Math.cos(ph)*moving];P.hip-=.12*moving-.07*Math.abs(Math.sin(ph))*moving;P.lean=.24*moving;if(!hold){P.hl=[-.8,2.0,.1+.8*Math.cos(ph)];P.hr=[.8,2.0,.1-.8*Math.cos(ph)]}}
 if(hold){hold.g.updateMatrixWorld();P.hl=hand(A,wl(hold.g,-1.14,1.92,-.42));P.hr=hand(A,wl(hold.g,-1.14,1.92,.42))}
 if(t>=RIDE-.35){P.f={mouth:1,lx:.6,ly:.35,up:.55,blink:bl2?.1:1};P.head=[-.05,-.15,.06*Math.sin(t*8)];const w=ss(STOP+.25,STOP+.55,t);if(w>0){P.hl=[mix(P.hl[0],-1.15-.12*Math.sin(t*12),w),mix(P.hl[1],3.75,w),mix(P.hl[2],.7,w)];P.head=[-.05,mix(-.15,-.65,w),.06];P.f.lx=mix(.6,.1,w);P.f.ly=.1}}
 A.set(P);
 lane.visible=t>=LANE;{const a=SX-1.5,b=mix(a+.1,11.2,Math.pow(cl((t-LANE)/1.7),1.5));lane.scale.x=b-a;lane.position.x=(a+b)/2}}
const KA=[[0,170,-.42,1532],[ST1,168,-.1,1532],[SIT,172,-.15,1536],[TAIL,168,-.1,1532],[BONK,170,-.15,1534],[LOOK,186,-.05,1552],[POP,180,-.1,1545],[RIDE,172,-.1,1535]];
const KE=[RIDE+1.6,202,1225];
function camAt(t){if(t<RIDE){let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const a=KA[i-1],b=KA[i],k=cl((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>mix(a[j],b[j],eio(k)))}const k=eio((t-RIDE)/1.9);const f=ss(RIDE,RIDE+.9,t);return[mix(172,166,k),mix(-.1,cart4(t)-.55,f),mix(1535,1232,k)]}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);key.position.x=cx-4;key.target.position.x=cx;key.target.updateMatrixWorld();const im=[[ST1,.12],[SIT,.24],[HIT,.12],[BONK,.05],[POP+.28,.05],[STOP,.05]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im,pt=.13,yw=.03*Math.sin(t*.6);
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1);cam.lookAt(cx+sx,cy+sy,.1);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,Z,n,s,up=0,dur=.6)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),Z+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.17*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(ST1,SX+.3,0,.5,11,1.5);puff(SIT,SX,0,.5,14,2.1);puff(HIT,SX,1,.4,9,1.2,1);puff(BONK,MX,2.9,.4,6,.6,1);puff(TAIL+.8,.55,0,1.3,6,.6);puff(POP+.05,SX,.3,.4,10,1.3);puff(RIDE,SX-1,0,.6,8,1.0);puff(STOP,cart4(STOP)+1,0,.6,8,.9);for(let i=0;i<4;i++)puff(RIDE+.4+i*.35,cart4(RIDE+.4+i*.35)-1.3,0,.6,4,.6);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.75,['«Das haben wir','immer so gemacht.»'],96],[3.8,6.65,['Jede neue Idee:','platt.'],116],[6.7,10.05,['Er kennt es','nicht anders.'],116],[10.1,99,['Sag heute: «Testen','wir es zwei Wochen?»'],90]];
function bub(t){const o=back((t-ASK)/.25)*(1-ss(POP+.55,POP+.7,t));if(t<ASK||o<=.01)return;const p=A.head.getWorldPosition(v(0,0,0)).project(cam),X=(p.x+1)/2*W+205,Y=(1-p.y)/2*H-150;x.save();x.translate(X,Y);x.scale(o,o);x.fillStyle=WH;x.beginPath();x.roundRect(-135,-80,270,160,44);x.fill();x.beginPath();x.moveTo(-95,60);x.lineTo(-128,128);x.lineTo(-30,72);x.fill();x.strokeStyle=x.fillStyle=NB;x.lineWidth=12;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-92,-42);x.lineTo(-76,-42);x.lineTo(-76,28);x.lineTo(30,28);x.stroke();x.fillRect(-52,-22,56,38);for(const q of[-54,8]){x.beginPath();x.arc(q,46,12,0,7);x.fill()}x.font='800 118px Inter';x.fillText('?',52,42);x.restore()}
function draw2d(t){bub(t);TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?424:334)+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const k=t>12.35?back((t-12.35)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
