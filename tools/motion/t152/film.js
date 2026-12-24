import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t152 Applaus: Du baust, er steckt seine Fahne «ICH» hinein und bekommt den Applaus. Erst als jemand fragt, wie es geht, gehst du vor. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t151, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const H1=.27,TIER=1.95,H2=2.55,PAN=3.3,LAST=4.35,H3=4.9,B1=5.25,B2=5.5,B3=5.75,ASK=6.15,SNAP=7.3,FLG=8.35,JOIN=9.95,J1=10.1,J2=10.25,J3=10.4,END=10.95;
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



const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k)),SX=14,PH=.24;
const WZ=-3.0,WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.94);
box(M(WH),scene,34,.24,7,7,-.12,-.4);box(WM,scene,34,4.7,.2,7,2.35,WZ-.1,.005);
const flat=(sh,c,x,y,z,r=0)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false});const o=mesh(g,M(c));o.position.set(x,y,z);o.rotation.z=r;return o};
const tri=new THREE.Shape();tri.moveTo(-.24,0);tri.lineTo(.24,0);tri.lineTo(0,-.5);tri.closePath();
const PC=[YE,BL,0xffffff,AP];for(let i=0;i<13;i++){const x=-3.6+i*.6,u=((i%6)/6);flat(tri,PC[i%4],x,4.35-.42*Math.sin(Math.PI*u),WZ+.06)}
// Zaun am Fest, Theke im Laden: dahinter schaut das Publikum herüber
for(let i=0;i<14;i++){const b=box(M(i%2?0xffffff:0xffffff),scene,.5,2.15,.12,-3.7+i*.57,1.07,-1.45,.12)}box(M(BL),scene,8.2,.16,.08,0,1.6,-1.36,.03);box(M(BL),scene,8.2,.16,.08,0,.55,-1.36,.03);
box(M(BL),scene,8,2.0,.5,SX,1.0,-1.55,.03);box(M(WH),scene,8.2,.18,.7,SX,2.07,-1.5,.05);for(let i=0;i<8;i++)box(M(BD),scene,.08,1.8,.05,SX-3.5+i,.98,-1.28,.02);
for(let i=0;i<14;i++)box(M(i%2?0xffffff:YE),scene,.6,.62,.12,SX-3.9+i*.6,4.42,WZ+.3,.08).rotation.x=-.3;
// zwischen Fest und Laden, damit der Schwenk nie leer ist: Kistenstapel, Ballone
for(const[x,n]of[[5.4,3],[6.9,4],[8.4,3]])for(let i=0;i<n;i++)box(M([BL,0xffffff,YE,BL][(i+Math.round(x))%4]),scene,1.25,.66,.9,x+.05*(i%2),.34+i*.68,-1.4,.06);for(const[x,y,c]of[[5.1,3.3,YE],[6.0,3.75,BL],[7.0,3.45,AP],[7.9,3.8,YE],[8.9,3.35,BL]]){sph(M(c),scene,[.38,.46,.36],[x,y,-1.9]);box(M(S3),scene,.02,1.3,.02,x,y-1.0,-1.9,.005)}
// Tisch
const TB=new THREE.Group();scene.add(TB);{const w=M(AP);const a=mesh(new THREE.CylinderGeometry(1.28,1.28,.12,60),w,TB);a.position.y=.9;const l=mesh(new THREE.CylinderGeometry(.16,.16,.85,24),w,TB);l.position.y=.43;const f=mesh(new THREE.CylinderGeometry(.62,.7,.1,40),w,TB);f.position.y=.05;const p=mesh(new THREE.CylinderGeometry(1.08,1.0,.06,60),M(WH),TB);p.position.y=.99}
// Kuchen
const tier=(r,h,c,c2,n)=>{const g=new THREE.Group();scene.add(g);const b=mesh(new THREE.CylinderGeometry(r,r,h,60),M(c),g);b.position.y=h/2;const top=mesh(new THREE.CylinderGeometry(r+.04,r+.04,.1,60),M(c2),g);top.position.y=h;for(let i=0;i<n;i++){const a=i/n*6.283;sph(M(c2),g,[.13,.13+.1*Math.abs(Math.sin(i*2.1)),.08],[Math.sin(a)*(r+.02),h-.08,Math.cos(a)*(r+.02)])}for(let i=0;i<n*.6;i++){const a=i/(n*.6)*6.283;sph(M(c2),g,[.1,.1,.1],[Math.sin(a)*(r-.1),h+.09,Math.cos(a)*(r-.1)])}return g};
const K1=tier(.92,.62,BL,0xffffff,18),K2=tier(.68,.56,YE,0xffffff,14),K3=tier(.44,.48,BL,0xffffff,10);
{const P=[new THREE.Plane(v(0,-1,0),4.68)];[K2,K3].forEach(k=>k.traverse(o=>{if(o.material)o.material.clippingPlanes=P}))}
// Zitronenturm: drei Kisten, Zitronen, in der Mitte der grüne Mast
const LG=new THREE.SphereGeometry(1,22,16);const lemon=(p,x,y,z,r)=>{const g=new THREE.Group();p.add(g);const m=LM;const a=mesh(LG,m,g);a.scale.set(.2,.16,.16);const b=mesh(LG,m,g);b.scale.set(.06,.05,.05);b.position.x=.2;const c=b.clone();c.position.x=-.2;g.add(c);g.position.set(x,y,z);g.rotation.set(r*.7,r,r*1.3);return g},LM=M(YE,{emissive:YE,emissiveIntensity:.1});
box(M(S3),scene,2.7,.2,1.9,SX,.1,0,.03);
const CR=[[2.3,1.6],[1.75,1.3],[1.2,1.0]].map(([w,d],i)=>{const g=new THREE.Group();scene.add(g);const m=M(i%2?0xffffff:BL),m2=M(i%2?0xffffff:BL);for(const y of[.14,.42]){box(m,g,w,.23,.07,0,y,d/2,.03);box(m,g,w,.23,.07,0,y,-d/2,.03);box(m2,g,.07,.23,d,w/2,y,0,.03);box(m2,g,.07,.23,d,-w/2,y,0,.03)}for(const a of[-1,1])for(const b of[-1,1])box(M(i%2?BL:0xffffff),g,.12,.6,.12,a*(w/2-.05),.3,b*(d/2-.03),.03);box(m,g,w,.05,d,0,.03,0,.02);
 const L=[];const nx=Math.round(w/.36);for(let k=0;k<nx;k++)for(const zz of[d/2-.2,-(d/2-.2)])L.push(lemon(g,-w/2+.2+k*(w-.4)/(nx-1),.6+.04*Math.sin(k*3),zz,k*1.7+i));for(const s of[-1,1])L.push(lemon(g,s*(w/2-.2),.6,0,s));L.forEach(l=>l.userData={p:l.position.clone(),r:l.rotation.clone()});return{g,L,w,d}});
const TL=[0,1,2,3].map(i=>lemon(scene,0,0,0,i));
// Fahnen
const mkFlag=(c,tx,dir)=>{const g=new THREE.Group();scene.add(g);const m=M(c==GR?GR:0xffffff,c==GR?{emissive:GR,emissiveIntensity:.14}:{});const pl=mesh(new THREE.CylinderGeometry(.045,.045,1,20),m,g);const kn=sph(m,g,[.085,.085,.085],[0,1,0]);const cv=document.createElement('canvas');cv.width=768;cv.height=480;const q=cv.getContext('2d');q.fillStyle=c==GR?GR:'#3C57C9';q.fillRect(0,0,768,480);q.fillStyle=c==GR?NB:WH;q.font='800 290px Inter';q.letterSpacing='-8px';q.textAlign='center';q.fillText(tx,384,344);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const ge=new THREE.PlaneGeometry(1.12,.7,24,6);const cl0=mesh(ge,new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.7,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.22}),g);const P0=ge.attributes.position.array.slice();
 return{g,set(o){g.visible=o.v!==false;if(!g.visible)return;const L=o.L||1.3;g.position.set(o.x,o.y,o.z||0);g.rotation.set(0,0,o.r||0);g.scale.setScalar(o.s||1);pl.scale.y=L;pl.position.y=L/2;kn.position.y=L+.04;const w=o.w??1,A=ge.attributes.position;for(let i=0;i<A.count;i++){const u=(P0[i*3]+.56)/1.12,uu=dir>0?u:1-u;A.array[i*3]=dir*.04+(dir>0?u:u-1)*1.12*w;A.array[i*3+1]=P0[i*3+1]+.05*Math.sin(uu*5-o.t*9)*uu*w;A.array[i*3+2]=.13*Math.sin(uu*6.5-o.t*9)*uu*w+(1-w)*.05*Math.sin(uu*40)}A.needsUpdate=true;ge.computeVertexNormals();cl0.position.set(0,L-.4,0)}}};
const F1=mkFlag(BD,'ICH',1),FG=mkFlag(GR,'ICH',-1);
// Publikum
const mkFan=(sh,ha,sty)=>{const g=new THREE.Group();scene.add(g);const SK=M(AP,{emissive:AP,emissiveIntensity:.12});const b=mesh(new THREE.CapsuleGeometry(.36,.7,8,24),M(sh),g);b.position.y=-.85;const h=new THREE.Group();g.add(h);sph(SK,h,[.42,.43,.41],[0,0,0]);for(const s of[-1,1])sph(SK,h,[.07,.1,.08],[s*.42,-.02,0]);const c=mesh(new THREE.SphereGeometry(.455,30,18,0,7,0,1.15),M(ha),h);c.rotation.x=-.42;c.position.y=.02;if(sty==1)sph(M(ha),h,[.2,.2,.2],[0,.53,-.1]);if(sty==2)for(const s of[-1,1])sph(M(ha),h,[.15,.3,.15],[s*.42,-.15,-.12]);const f=face(h,.36,.15,.1,.03);const hl=sph(SK,g,[.14,.16,.1],[0,0,0]),hr=sph(SK,g,[.14,.16,.1],[0,0,0]);const al=limb(.1,M(sh),.09,g),ar=limb(.1,M(sh),.09,g);return{g,h,f,hl,hr,al,ar}};
const FAN=[mkFan(0xffffff,S1,1),mkFan(BD,S2,0),mkFan(0xffffff,S2,2),mkFan(BL,S1,0)],FX=[-2.55,-1.28,1.28,2.55];
const YOU=mkMan({shirt:YE,trim:0xffffff,pants:BD,hair:S1,shoe:0xffffff,cap:true}),HE=mkMan({shirt:0xffffff,trim:BL,pants:S1,hair:S2,shoe:BL});HE.ap.children.slice(1,3).forEach(o=>o.visible=false);
const SPLAT=new THREE.Group();YOU.head.add(SPLAT);for(const[x,y,r]of[[0,-.12,.3],[-.26,-.2,.2],[.27,-.22,.2],[.1,-.36,.2],[-.12,.1,.14],[-.4,-.02,.12]])sph(M(WH,{emissive:0xffffff,emissiveIntensity:.1}),SPLAT,[r,r*.85,r*.45],[x,y,.72-Math.abs(x)*.35]);
const HL0=lemon(YOU.head,0,0,0,.3);HL0.scale.setScalar(1.75);
// Frageblase
const QB=(()=>{const g=new THREE.Group();scene.add(g);const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle=NB;q.font='800 210px Inter';q.textAlign='center';q.fillText('?',128,204);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const w=new THREE.MeshBasicMaterial({color:0xffffff});sph(w,g,[.5,.46,.12],[0,0,0]);sph(w,g,[.12,.11,.06],[.05,-.56,0]);const p=new THREE.Mesh(new THREE.PlaneGeometry(.72,.72),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.z=.14;g.add(p);return g})();
const SW=sph(new THREE.MeshBasicMaterial({color:0xffffff}),HE.head,[.09,.14,.07],[.62,.3,.42]);
const DU=[];for(let i=0;i<110;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const CO=[];for(let i=0;i<90;i++){const o=mesh(new THREE.BoxGeometry(.13,.2,.02),M(PC[i%3],{emissive:PC[i%3],emissiveIntensity:.25}));o.castShadow=o.receiveShadow=false;CO.push(o)}
const PT=.14,CH0=.62;const top3=.2+3*CH0;
// Höhe der Kiste i: auseinander und wieder zusammen
const lift=(i,t)=>[.3,1.0,1.72][i]*back((t-SNAP-.12*(2-i))/.55)*(1-eio((t-JOIN+.05*(2-i))/(.15+.0)-.0+0))*(t<JOIN?1:0)+(t>=JOIN?[.3,1.0,1.72][i]*(1-cl((t-JOIN)/([J1,J2,J3][i]-JOIN))**2):0);
function flagFly(t,hit,ty,s,off){const d=.5,k=cl((t-hit+d)/d);const p={x:off+mix(3.3,0,k),y:mix(2.6,ty,k)+hopv(k,.9),r:mix(-.95,.0,k*k)};if(t>hit){const e=t-hit;p.r=.34*Math.exp(-e*4.2)*Math.cos(e*19);p.y-=.12*s}return p}
const CL1=(t)=>tw(t,.5,1.7)+tw(t,2.7,3.6)+tw(t,5.05,6.0)+tw(t,10.35,99);
function pose(t){const O=t<PAN+.32?0:SX,shop=O>0;const bl=Math.abs((t%2.7)-1.35)<.06,bl2=Math.abs((t%3.1)-2.2)<.06;
 // Kuchen
 const kq=(h)=>1-.18*bump(t,h);K1.scale.set(1,kq(H1)*kq(TIER)*kq(H2),1);K1.position.set(0,1.02,0);
 const y2=1.02+.66,fa=(t0,h)=>h*(1-cl((t-t0+.3)/.3)**2);K2.visible=K3.visible=t>TIER-.35;K2.position.set(0,y2+fa(TIER,4),0);K3.position.set(0,y2+.6+fa(TIER+.13,4),0);K2.scale.y=1-.2*bump(t,TIER);K3.scale.y=1-.2*bump(t,TIER+.13);
 // Turm
 const LY=[0,1,2].map(i=>t<SNAP?0:lift(i,t));CR.forEach((c,i)=>{const sh=bump(t,H3)*.05*(i+1);c.g.position.set(SX+sh,.2+i*CH0+LY[i],0);c.g.rotation.set(0,LY[i]>.02?.16*Math.sin((t-SNAP)*1.6+i*1.3)*cl(LY[i]*3):0,sh*.5);const o=cl((t-SNAP-.15)/.5)*(1-cl((t-JOIN+.25)/.3)),e=eio(o);c.L.forEach((l,k)=>{const a=k/c.L.length*6.283+(t-SNAP)*1.5*(i%2?-1:1),R=c.w/2+.18;const q=l.userData;l.position.set(mix(q.p.x,Math.cos(a)*R,e),mix(q.p.y,.92+.07*Math.sin(t*4+k),e),mix(q.p.z,Math.sin(a)*R*.85,e));l.rotation.set(q.r.x+e*t*2,q.r.y+e*t,q.r.z)})});
 // lose Zitronen: 0 legst du oben hin, 1 bis 3 fallen dir auf den Kopf
 const hx=SX-2.13,hy=2.98;TL.forEach((l,i)=>{const bt=[LAST,B1,B2,B3][i];l.visible=shop;l.scale.setScalar(1.1);const bx=SX+[0,-.32,.05,-.1][i],by=top3+[.32,.3,.42,.5][i],bz=[.12,.3,.36,.3][i];
  if(i==0){const k=cl((t-LAST+.25)/.25);l.position.set(mix(SX-1.0,SX-.05,eio(k)),mix(3.05,by,k)+hopv(k,.3),bz);l.visible=shop&&t<H3;return}
  if(t<bt-.3){l.position.set(bx,by,bz);return}const k=(t-bt+.3)/.3;if(k<1)l.position.set(mix(bx,hx,k),mix(by,hy+.1,k*k)+hopv(k,.35),mix(bz,.62,k));else{const e=t-bt;l.position.set(hx-(i==2?-.9:1.5)*e*1.1,hy+3.2*e-9*e*e,.7+1.2*e);if(i==3||l.position.y<-.6)l.visible=false}l.rotation.set(t*9,t*7,i)});
 HL0.visible=shop&&t>B3;{const e=t-B3;HL0.position.set(0,1.03+(e<.3?hopv(e/.3,.4):0)+(t>SNAP&&t<SNAP+.4?hopv((t-SNAP)/.4,.5):0)+(t>END?.06*Math.abs(Math.sin(t*9)):0),.0);HL0.rotation.set(0,.4,.08*Math.sin(t*6))}
 // Fahnen
 let f={v:false};
 if(t<TIER+.7){const s=1.0;f={...flagFly(t,H1,1.72,s,0),s};if(t>TIER-.05){const e=t-TIER+.05;f.x=2.6*e;f.y=1.6+7.5*e-6*e*e;f.r=-9*e}}
 if(t>=H2-.5&&t<PAN+.32){const s=1.3;if(t>TIER+.1)f={...flagFly(t,H2,2.76,s,0),s}}
 if(shop){const s=1.5;f=t<H3-.5?{v:false}:{...flagFly(t,H3,top3+.05,s,SX),s};if(t>SNAP){const k=cl((t-SNAP)/.6);f.x=SX+mix(0,2.66,eio(k));f.y=mix(top3-.1,.0,k*k)+hopv(k,1.9);f.r=k<1?-6.283*eio(k):.0;f.s=mix(1.5,1.35,k);f.w=mix(1,.12,ss(.35,1,k));f.z=.55*k;f.r+=k>=1?-.05-.0*t:0}}
 F1.set({...f,t,L:1.35});
 const gk=back((t-FLG)/.45);{const base=.2,tp=t<JOIN?mix(top3-.3,4.92,eio((t-SNAP-.25)/.75)):mix(4.92,4.42,cl((t-JOIN)/(J3-JOIN))**2)-.08*bump(t,J3);FG.set({v:shop&&t>SNAP+.1,x:SX,y:base,L:tp-base,w:Math.max(.02,gk),t,s:1});}
 // Frageblase
 const qk=back((t-ASK)/.3)*(1-ss(SNAP-.05,SNAP+.1,t));QB.visible=qk>.01;QB.scale.setScalar(Math.max(.01,qk)*1.12);QB.position.set(SX-1.42,4.0+.05*Math.sin(t*5),-1.2);QB.rotation.z=.1*Math.sin(t*6);
 // Publikum
 FAN.forEach((p,i)=>{const cp=CL1(t),toYou=t>JOIN+.25,ph=t*24+i*1.3,hop=cp?.12*Math.abs(Math.sin(t*(toYou?9:7)+i*1.1)):0;let lx=.6,ly=-.15,mo=.9,oh=0,up=.4,head=0;if(t<.45){lx=-.2;mo=.6}
  if(tw(t,1.75,H2)){lx=(0-FX[i])*.3;ly=.1;oh=t>TIER?.7:0;up=.7}if(tw(t,PAN,H3)){lx=-FX[i]*.35;ly=.1;mo=.6}
  if(tw(t,6.0,SNAP)){lx=t<6.45?-FX[i]*.3:.9;ly=t<6.45?.1:-.1;mo=-.05;up=.5;head=i==1?.16:-.08}if(tw(t,SNAP,JOIN+.25)){lx=-FX[i]*.33;ly=.45*Math.sin((t-SNAP)*1.3);oh=.9;up=.9}
  if(toYou){lx=-.85;ly=-.2;mo=1;up=.5}
  p.g.position.set(O+FX[i]+(i==0||i==3?0:0),3.0+hop+(i%2?.12:0),-1.95);p.g.rotation.z=head;p.h.rotation.set(tw(t,SNAP,JOIN)?-.12:0,lx*.35,0);p.f({mouth:mo,oh,lx,ly,up,blink:(i%2?bl:bl2)?.1:1});
  const c=cp?.13+.2*Math.abs(Math.sin(ph)):0;const hy=cp?-.42:-.72,hz=.52;for(const[s,h,a]of[[-1,p.hl,p.al],[1,p.hr,p.ar]]){h.position.set(s*(cp?c:.3),hy,cp?hz:.42);a.set(v(s*.34,-.62,.05),h.position.clone(),.3,.3,v(s,-.6,0))}});
 // Du
 const ns=.02*Math.sin(t*3);let P={sit:0,hip:1.95+ns,FL:[-.32,.2,.1],FR:[.32,.2,.1],hl:[-.9,1.75,.35],hr:[.9,1.75,.35],head:[0,0,0],lean:0,roll:0,hit:0,f:{mouth:.9,lx:.6,ly:-.05,up:.35,blink:bl?.1:1}},x=-2.13,y=0,yw=.55;
 const up=(k,a=4.4)=>{P.hl=[mix(P.hl[0],-1.2,k),mix(P.hl[1],a,k),mix(P.hl[2],.4,k)];P.hr=[mix(P.hr[0],1.2,k),mix(P.hr[1],a,k),mix(P.hr[2],.4,k)]};
 if(t<TIER-.45){P.hl=[-.3,2.5,1.3];P.hr=[1.1,2.3,1.1];if(t>H1){const e=Math.exp(-(t-H1)*4);P.lean=-.22*e;P.hl=[mix(-.85,-1.3,e),mix(1.75,3.4,e),.4];P.hr=[mix(.85,1.3,e),mix(1.75,3.4,e),.4];y=hopv((t-H1)/.3,.22);P.f=t<.95?{mouth:0,oh:.9,lx:.8,ly:-.0,up:.9,big:1.1}:{mouth:-.45,lx:.85,ly:t<1.25?-.1:.4,up:.2,brow:-.25,blink:bl?.1:1};if(t>1.25)P.head=[-.1,.1,-.08]}}
 else if(t<H2){const k=ss(TIER-.45,TIER-.2,t);up(k*(1-ss(TIER+.05,TIER+.3,t)));P.f={mouth:t<TIER?.3:1,lx:.7,ly:t<TIER?.5:.1,up:.2,brow:t<TIER?.3:0};y=hopv((t-TIER)/.35,.2);if(t>TIER+.3){P.hl=[-.95,2.0,.5];P.hr=[.95,2.0,.5];P.lean=-.12}}
 else if(!shop){const e=Math.exp(-(t-H2-.12)*5)*(t>H2+.12?1:0);P.lean=-.3*e;P.head=[-.25*e,-.45,0];P.f={mouth:-.05,lx:t<3?0:0,ly:0,up:-.05,blink:t<H2+.35?.1:tw(t,2.98,3.08)?.1:.75};P.hl=[-.8-.4*e,1.7+1.2*e,.35];P.hr=[.8+.4*e,1.7+1.2*e,.35]}
 else if(t<H3){const k=ss(PAN+.32,LAST-.35,t)*(1-ss(LAST+.02,LAST+.3,t));P.hip+=.2*k;P.FL=[-.32,.2+.2*k,.1];P.FR=[.32,.2+.2*k,.1];P.hr=[mix(.9,1.55,k),mix(1.75,4.5,k),mix(.35,.7,k)];P.roll=-.12*k;P.f={mouth:t<LAST?.15:1,lx:.8,ly:t<LAST?.6:.2,up:.4,brow:t<LAST?.15:0};x+=.2*k;if(t>LAST+.25){P.hl=[-.95,2.05,.4];P.hr=[.95,2.05,.4];P.lean=-.1;P.head=[-.1,-.1,0]}}
 else if(t<SNAP){const e=Math.exp(-(t-H3)*5);P.f={mouth:0,oh:t<B1?.9:0,lx:.7,ly:.4,up:.8};P.lean=-.18*e;P.hit=[B1,B2,B3].reduce((s,b)=>s+Math.max(0,bump(t,b,.3))*.75,0);
  if(t>B1)P.f={mouth:-.35,lx:.2*Math.sin(t*19),ly:0,up:0,brow:-.15,blink:[B1,B2,B3].some(b=>t>b&&t<b+.12)?.1:.7};if(t>6.05){P.f={mouth:-.3,lx:t<6.55?0:.75,ly:t<6.55?-.0:.05,up:.1,brow:-.22,blink:tw(t,6.3,6.4)?.1:.85};P.head=[.05,t<6.55?-.5:mix(-.5,.1,ss(6.55,6.7,t)),0]}if(t>6.92){const k=ss(6.92,7.1,t);P.f={mouth:.7,lx:.6,ly:.1,up:.9,big:1.12};P.hip-=.25*k;P.lean=.12*k}}
 else{const k=ss(SNAP-.02,SNAP+.14,t);if(t<SNAP+.45)y=hopv((t-SNAP)/.45,.42);const q=t-SNAP;up(k,4.3);P.hr[1]+=.28*Math.sin(q*6);P.hl[1]+=.28*Math.sin(q*6+2);P.hr[0]+=.12*Math.cos(q*6);P.f={mouth:1,lx:t<9.2?.7:.4,ly:.35,up:.55,blink:bl?.1:1};P.roll=.05*Math.sin(q*6);if(t>JOIN){P.hr[1]=mix(4.3,2.2,ss(JOIN,J1,t)*(1-ss(J3,J3+.2,t)));P.hl[1]=P.hr[1]}
  if(t>J3+.1){const w=ss(J3+.1,J3+.4,t);yw=mix(.55,.22,w);P.f={mouth:1,lx:.15,ly:.05,up:.5,blink:bl?.1:1};P.hl=[-1.15-.14*Math.sin(t*11),4.25,.5];P.hr=[mix(1.2,.95,w),mix(4.3,1.95,w),.4];y=.14*Math.abs(Math.sin(t*5.5))*(1-ss(12.6,13.2,t));P.head=[-.05,0,.07*Math.sin(t*5.5)]}}
 SPLAT.visible=t>H2+.14&&!shop;SPLAT.scale.setScalar(Math.max(.01,back((t-H2-.14)/.18)));
 YOU.g.position.set(O+x,y,.55);YOU.g.rotation.set(0,yw,0);YOU.set(P);
 // Er
 P={sit:0,hip:1.95+ns,FL:[-.32,.2,.1],FR:[.32,.2,.1],hl:[-.9,1.75,.35],hr:[.9,1.75,.35],head:[0,0,0],lean:0,roll:0,hit:0,f:{mouth:1,lx:0,ly:.05,up:.5,blink:bl2?.1:1}};x=2.13;y=0;yw=-.45;
 const thr=h=>{const q=t-h;if(q<-.75||q>.5)return 0;const w=ss(-.75,-.52,q),r=ss(-.5,-.36,q);x=mix(3.9,2.13,eo((q+.75)/.6));P.hl=[mix(-.9,-.6,w),mix(1.75,mix(4.4,2.6,r),w),mix(.35,mix(-.3,1.4,r),w)];P.lean=mix(0,mix(-.25,.3,r),w)*(1-ss(-.1,.2,q));P.f={mouth:1,lx:-.6,ly:.2,up:.3};return 1};
 const proud=(a,b)=>{const k=ss(a,a+.2,t)*(1-ss(b-.2,b,t));if(k<=0)return;const bw=Math.max(0,Math.sin((t-a)*5.2-.6));up(k,4.35);P.lean=.45*bw*k;P.hl[1]-=1.4*bw*k;P.hr[1]-=1.4*bw*k;P.head=[.2*bw*k,.1,0];yw=mix(-.45,-.1,k);P.f={mouth:1,lx:.1,ly:.1,up:.5,blink:.0+(bw>.2?.12:.9)}};
 if(t<H1+.3){thr(H1);x=mix(2.6,2.13,eo((t+.15)/.4))}proud(.55,1.9);if(tw(t,1.75,1.9)||tw(t,1.9,H2-.7)){P.f={mouth:0,oh:.6,lx:-.7,ly:.4,up:.8}}if(tw(t,H2-.75,H2+.2)){thr(H2);x=2.13+.35*hopv((t-H2+.75)/.5,1)*.6}proud(H2+.2,PAN+.6);
 if(shop&&t<H3+.2){if(!thr(H3))x=4.6}if(shop)proud(H3+.25,6.2);
 if(tw(t,6.2,SNAP)){const k=ss(6.45,6.65,t);P.hl=[mix(-.9,-1.45,k),mix(1.75,2.75,k),.8];P.hr=[mix(.9,1.45,k),mix(1.75,2.75,k),.8];P.hip+=.06*k;P.head=[0,.1*Math.sin(t*7)*k,.14*k];P.f={mouth:-.25,lx:t<6.45?-.2:.7*Math.sin(t*8),ly:.1,up:.75,brow:-.25,blink:1}}
 if(t>=SNAP){const g=ss(SNAP+.45,SNAP+.6,t);P.f={mouth:0,oh:t<9.0?1:.0,lx:-.7,ly:.45,up:.9,big:1.1};P.hr=[1.3,2.6,.45];P.hl=[mix(-1.2,-.7,g),mix(3.2,1.9,g),.5];P.head=[-.15,0,0];P.lean=-.08;if(t>9.0)P.f={mouth:.7,lx:-.7,ly:.3,up:.6,blink:bl2?.1:1};if(t>J3+.1){const w=ss(J3+.1,J3+.4,t);P.f={mouth:1,lx:-.85,ly:.0,up:.45,blink:bl2?.1:1};P.head=[0,-.3,.05*Math.sin(t*6)];P.hl=[mix(-.7,-1.35,w),mix(1.9,3.0+.12*Math.sin(t*9),w),mix(.5,1.0,w)];P.lean=.02}}
 SW.visible=tw(t,6.6,SNAP)>0;SW.position.y=.45-.5*((t*1.6)%1);
 HE.g.position.set(O+x,y,.55);HE.g.rotation.set(0,yw,0);HE.set(P)}
const KA=[[0,172,0,1532],[H2,172,0,1532],[PAN,178,-.12,1538]];
function camAt(t){const p=eio((t-PAN)/.64);if(t<PAN)return t<H2?KA[0].slice(1):[1,2,3].map(j=>mix(KA[1][j],KA[2][j],eio((t-H2)/.7)));let r=[mix(178,170,p),mix(-.12,SX,p),1534];const s=ss(6.0,6.9,t)*(1-ss(SNAP,SNAP+.3,t));r[0]+=9*s;r[1]-=.05*s;const k=eio((t-END+.3)/.8);return[mix(r[0],161,k),mix(r[1],SX,k),mix(r[2],1290,k)]}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);key.position.x=cx-4;key.target.position.x=cx;key.target.updateMatrixWorld();const im=[[H1,.07],[TIER,.08],[TIER+.13,.05],[H2,.1],[H3,.16],[B1,.04],[B2,.04],[B3,.05],[SNAP,.06],[J1,.06],[J2,.07],[J3,.12]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im,pt=.1,yw=.03*Math.sin(t*.6);
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1);cam.lookAt(cx+sx,cy+sy,.1);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,ZZ,n,s,up=0,dur=.6)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),ZZ+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.17*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(H1,0,1.75,.3,10,.8,1);puff(TIER,0,1.75,.7,10,1.1);puff(H2,-.1,2.7,-.2,14,1.3,1);puff(H3,SX-.1,top3+.1,-.4,12,1.3,1);puff(SNAP,SX,1.3,.9,14,2.0,1);puff(J1,SX,.2,.9,10,1.5);puff(J3,SX,1.5,.8,10,1.4,1);
 // Konfetti: bei ihm, am Schluss bei dir
 const C=[[H1+.2,0,12,2.2,2.9],[H2+.2,0,16,2.2,2.9],[H3+.2,SX,20,2.2,2.9],[J3+.08,SX,42,-2.0,3.1]];let j=0;for(const[t0,o,n,X,Y]of C)for(let i=0;i<n;i++){const m=CO[j++],a=t-t0,r1=Math.sin(i*12.9)*.5+.5,r2=Math.sin(i*7.7+2)*.5+.5;m.visible=a>0&&a<(n>40?3.4:1.25);if(!m.visible)continue;const e=1-Math.exp(-a*3.2);m.position.set(o+X+(r1-.5)*3.6*e+(X>0?-.3:.5)*e+.12*Math.sin(a*4+i),Math.max(.03,Y+(1.0+1.2*r2)*e-1.25*a*a*.9*(.5+r1*.4)),.2+r2*1.0);m.rotation.set(a*6+i,a*5*(r1+.3),i);m.scale.setScalar(n>40?ss(3.4,2.8,a):ss(1.25,1.0,a))}
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.35,['Dein Kuchen.','Sein Applaus.'],124],[3.75,7.2,['Im Job heisst','das Teamarbeit.'],116],[7.35,11.1,['Wie es geht,','weisst nur du.'],116],[11.2,99,['Sag heute einmal:','«Das war ich.»'],108]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?384:346)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.3?back((t-12.3)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
