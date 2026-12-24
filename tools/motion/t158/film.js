import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t158 Seifenblase: jedes Lob ist eine Seifenblase, «War doch nichts» bringt sie zum Platzen, «Danke.» macht sie fest. Hotelflur. Szene als draw(t). Technik (limb, face, mkMan, smo) von t140 bis t157, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const P1=.62,P2=2.75,D1=4.72,D2=5.12,BANG=5.72,SIT=6.05,TINY=6.35,ASK=7.45,GRN=8.35,UPT=8.75,HOP=[10.3,10.95],END=11.25;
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
const WZ=-2.2,WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);
box(M(WH),scene,18,.24,8,0,-.12,1.0);box(WM,scene,18,4.72,.2,0,2.36,WZ-.1,.005);box(M(WH),scene,18,.26,.08,0,.13,WZ+.05,.02);
box(M(BL),scene,18,.05,2.5,0,.0,.35,.02);for(const z of[-.72,1.42])box(M(YE),scene,18,.055,.09,0,.002,z,.02);
// Hotelflur: Türen, Lampe, Bild
const numT=n=>{const c=document.createElement('canvas');c.width=256;c.height=160;const q=c.getContext('2d');q.fillStyle=WH;q.fillRect(0,0,256,160);q.fillStyle=NB;q.font='800 110px Inter';q.textAlign='center';q.fillText(n,128,120);const T=new THREE.CanvasTexture(c);T.colorSpace=THREE.SRGBColorSpace;return T};
const HS=[];for(const[x,n]of[[-2.05,'12'],[2.15,'14']]){box(M(WH),scene,1.75,3.75,.12,x,1.87,WZ+.02,.03);box(M(BD),scene,1.5,3.6,.14,x,1.8,WZ+.07,.03);for(const[y,h]of[[.85,1.1],[2.55,1.6]])box(M(BL),scene,1.1,h,.05,x,y,WZ+.15,.03);sph(M(YE),scene,[.09,.09,.09],[x-.58,1.55,WZ+.25]);const s=new THREE.Group();scene.add(s);s.position.set(x,2.95,WZ+.22);box(M(WH),s,.56,.36,.05,0,0,0,.03);const p=mesh(new THREE.PlaneGeometry(.46,.29),new THREE.MeshBasicMaterial({map:numT(n)}),s);p.position.z=.03;HS.push(s)}
{const l=mesh(new THREE.CylinderGeometry(.2,.34,.42,36),M(YE,{emissive:YE,emissiveIntensity:.25}),scene);l.position.set(.05,3.75,WZ+.35);box(M(S1),scene,.08,.3,.3,.05,3.5,WZ+.15,.02)}
// Wäschewagen
const CA=new THREE.Group();scene.add(CA);CA.position.set(.05,0,-1.25);
box(M(AP),CA,1.5,.12,.8,0,.42,0,.04);box(M(AP),CA,1.5,.12,.8,0,1.2,0,.04);for(const x of[-.7,.7])for(const z of[-.34,.34]){box(M(AP),CA,.08,1.3,.08,x,.75,z,.02);const w=sph(M(S1),CA,[.1,.1,.06],[x,.12,z])}
for(const[x,k]of[[-.35,3],[.35,2]])for(let i=0;i<k;i++)box(M(i%2?YE:WH),CA,.6,.15,.62,x,.57+i*.16,0,.06);
const TWL=[[-.38,0,WH],[-.38,1,YE],[-.38,2,WH],[-.38,3,BL],[.36,0,WH],[.36,1,BL],[.36,2,WH]].map(([x,i,c],j)=>{const o=box(M(c),CA,.62,.17,.62,x,1.35+i*.175,0,.07);o.userData=[x,1.35+i*.175,j];return o});
// Leute
const ms=.7,YOU=mkMan({shirt:YE,trim:0xffffff,pants:BD,hair:S1,shoe:0xffffff,bun:1}),GU=mkMan({shirt:0xffffff,trim:BL,pants:S2,hair:S2,shoe:BD});for(const p of[YOU,GU])p.g.scale.setScalar(ms);
const YY=.72,GY=-.62;YOU.g.rotation.y=YY;GU.g.rotation.y=GY;
{const s=new THREE.Group();scene.add(s);s.position.set(2.85,0,-.35);box(M(BL),s,.75,.95,.36,0,.55,0,.08);for(const x of[-.2,.2])box(M(WH),s,.06,.97,.38,x,.55,0,.02);const h=mesh(new THREE.TorusGeometry(.14,.035,10,24,Math.PI),M(S1),s);h.position.y=1.02;}
const GLV=M(WH,{emissive:0xffffff,emissiveIntensity:.12});YOU.HL.material=YOU.HR.material=GLV;const FIN=mesh(new THREE.CapsuleGeometry(.085,.3,6,14),GLV,YOU.g);
// Seifenring
const WD=new THREE.Group();GU.g.add(WD);{const r=mesh(new THREE.TorusGeometry(.26,.055,14,40),M(YE),WD);const s=mesh(new THREE.CapsuleGeometry(.05,.62,6,12),M(YE),WD);s.position.y=-.6}
// Blasen mit Gesicht
const FR=o=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color(BL)},k:{value:1}},vertexShader:'varying vec3 n,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 c;uniform float k;varying vec3 n,p;void main(){float f=1.-abs(dot(normalize(n),normalize(-p)));vec3 b=mix(vec3(.5,.66,1.),vec3(.16,.27,.95),smoothstep(.35,1.,f));float a=.5+.47*pow(f,1.6);gl_FragColor=vec4(b,a*k);}'});
function mkBub(){const g=new THREE.Group();scene.add(g);const b=mesh(SPH,FR(),g);b.castShadow=true;b.receiveShadow=false;b.renderOrder=3;const so=mesh(SPH,M(GR,{roughness:.35,emissive:GR,emissiveIntensity:.18}),g);const hl=new THREE.MeshBasicMaterial({color:0xffffff});const h1=mesh(SPH,hl,g),h2=mesh(SPH,hl,g);h1.scale.set(.17,.1,.05);h1.position.set(-.5,.66,.6);h1.rotation.z=.65;h2.scale.set(.06,.06,.04);h2.position.set(-.7,.42,.62);[h1,h2].forEach(o=>o.castShadow=o.receiveShadow=false);
 const f=face(g,.93,.33,.2,.02);g.traverse(o=>{if(o!==b&&o!==so)o.renderOrder=4});return{g,b,so,f}}
const BU=[0,1,2,3].map(mkBub);
// Schaum
const FM=M(WH,{emissive:0xffffff,emissiveIntensity:.22,roughness:.5});
const fo=(p,L)=>L.map(([x,y,z,r],i)=>{const o=mesh(SPH,FM,p);o.position.set(x,y,z);o.userData=[r,i];return o});
const NOSE=fo(YOU.head,[[0,-.1,.86,.15],[.1,-.02,.84,.09],[-.09,-.03,.84,.08]]);
const BRD=fo(YOU.head,[[0,-.62,.55,.27],[-.27,-.5,.52,.22],[.27,-.5,.52,.22],[-.48,-.3,.42,.17],[.48,-.3,.42,.17],[0,-.92,.5,.2],[.12,-1.12,.46,.13]]);
const HAT=fo(YOU.head,[[0,.82,.1,.36],[-.34,.72,.1,.26],[.34,.74,.1,.28],[.05,1.12,.05,.27],[-.05,1.38,.05,.17],[.0,.66,.45,.24]]);
const GHT=fo(GU.head,[[0,.84,.1,.34],[-.36,.7,.12,.26],[.33,.74,.1,.25],[.08,1.13,.05,.22],[0,.68,.45,.22]]);
const rn=(i,k)=>Math.abs(Math.sin(i*12.9898+k*78.233)*43758.5453)%1;
const PF=[...Array(64)].map((_,i)=>{const o=mesh(SPH,FM);o.userData=[rn(i,1),rn(i,2),rn(i,3),rn(i,4)];return o});
const DR=[...Array(70)].map(()=>{const o=mesh(SPH,M(BL,{emissive:BL,emissiveIntensity:.2}));o.castShadow=o.receiveShadow=false;o.visible=false;return o});
const RGm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true}),RNG=mesh(new THREE.TorusGeometry(1,.05,10,60),RGm);RNG.castShadow=RNG.receiveShadow=false;
const YX=-1.75,GX=1.95;
const bl=(t,o=0)=>Math.abs(((t+o)%2.7)-1.3)<.06?.1:1;
function youP(t){let pos=[YX,0,.25],P={sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.85,1.7,.6],hr:[.85,1.7,.6],head:[-.05,.1,0],lean:0,roll:0,hit:0,f:F({mouth:.7,up:.4,lx:.3,blink:bl(t)})},fin=0;
 const poke=(t0,h,far=1)=>{const k=ss(t0-.3,t0-.12,t)*(1-ss(t0+.25,t0+.5,t));if(k<=0)return;const j=ss(t0-.1,t0,t)*(1-ss(t0+.02,t0+.18,t));P.hr=P.hr.map((x,i)=>mix(x,[.7,h,mix(.75,1.45*far,j)][i],k));fin=Math.max(fin,k);P.lean+=.1*j;P.f=F({mouth:.6,up:.5,lx:.4,blink:j>.4?.25:1})};
 if(t<BANG){if(t<P1)P.f=F({mouth:.6,up:.45,lx:.4});poke(P1,2.75);
  const sh=ss(P1+.35,P1+.5,t)*(1-ss(1.7,1.85,t));P.hl=P.hl.map((x,i)=>mix(x,[-1.15,2.35,.7][i],sh));P.hr=P.hr.map((x,i)=>mix(x,[1.15,2.35,.7][i],sh));P.head[1]+=.18*Math.sin((t-P1)*13)*sh;P.head[2]=.1*sh;if(sh>.4)P.f=F({mouth:.4,lx:0,up:.7,blink:.22,oh:Math.sin(t*22)>0?.4:0});
  poke(P2,2.75);const s2=ss(P2+.3,P2+.45,t)*(1-ss(3.75,3.9,t));P.head[1]+=.1*Math.sin((t-P2)*12)*s2*tw(t,P2,3.45);if(s2>.4)P.f=F({mouth:.15,lx:0,ly:-.7,up:.6,blink:bl(t)});
  if(t>3.75)P.f=F({mouth:-.3,oh:.5,lx:.4,ly:.35,up:.95,big:1.15}),P.head[0]=-.12;
  poke(D1,2.8,.95);poke(D2,2.8,1.0);
  const w=ss(D2+.2,BANG-.1,t);if(w>0){const hit=ss(BANG-.09,BANG-.01,t);P.lean=mix(-.2*w,.35,hit);P.hr=[.7,mix(2.75,2.8,hit),mix(mix(.75,.1,w),1.5,hit)];P.hl=[-.95,2.6,.5];P.roll=-.12*w*(1-hit);fin=1;P.f=F({mouth:-.5,lx:.4,up:.1,brow:.45})}}
 else{const d=cl((t-BANG)/(SIT-BANG)),SI={sit:1,hip:.5,hz:-.1,FL:[-.42,.2,1.35],FR:[.42,.2,1.35],hl:[-.95,.35,.25],hr:[.95,.35,.25],head:[-.05,.1,.04],lean:-.06,roll:0,hit:0,f:F({mouth:-.2,lx:0,up:.5,blink:t>6.55&&t<6.62||t>6.72&&t<6.79?.1:1,big:1.1})},FLY={...P,FL:[-.5,.7,1.1],FR:[.5,.9,1.0],hl:[-1.3,3.2,.3],hr:[1.3,3.2,.3],hip:1.3,lean:-.35,f:F({oh:1,up:1,big:1.25})};
  P=mixP(FLY,SI,ss(.35,.95,d));P.f=d<1?FLY.f:SI.f;pos=[mix(YX,-2.0,d),hopv(d,.75),.25];const b=bump(t,SIT,.35);if(d>=1){P.hip-=.12*b;P.hit=.5*Math.max(0,b);if(t<SIT+.35)P.f=F({mouth:-.3,oh:.5,up:.2,blink:.12})}
  const lk=ss(6.75,7.0,t);P.head=[mix(-.05,-.32,lk*(1-ss(7.2,7.9,t))),.1+.08*lk,.04];if(t>6.8)P.f=F({mouth:-.15,lx:.35,ly:.5*(1-ss(7.2,7.7,t)),up:.75,blink:bl(t,.3)});
  const fg=ss(7.1,7.4,t)*(1-ss(7.55,7.8,t));P.hr=P.hr.map((x,i)=>mix(x,[.55,1.55,1.1][i],fg));fin=fg;
  const c=ss(7.65,7.95,t);P.hl=P.hl.map((x,i)=>mix(x,[-.26,1.0,1.42][i],c));P.hr=P.hr.map((x,i)=>mix(x,[.26,1.0,1.42][i],c));
  if(t>7.9)P.f=F({mouth:.5,lx:.1,ly:-.25,up:.5,oh:t<8.35&&Math.sin((t-7.9)*15)>-.2?.6:0,blink:bl(t)});
  const st=eio((t-UPT)/.45);if(st>0){const j=HOP.reduce((s,a)=>s+hopv((t-a)/.5,.38),0),K={sit:0,hip:1.6,hz:0,FL:[-.4,.16,.1],FR:[.4,.16,.1],hl:[-.95,1.95,1.2],hr:[.95,1.95,1.2],head:[.04,.0,0],lean:-.08,roll:0,hit:0,f:F({mouth:1,ly:t<9.6?-.5:.1,lx:t<9.6?0:.45,up:.55,blink:t>12.1&&t<12.9?.2:bl(t)})};P=mixP(P,K,st);pos=[mix(-2.0,-1.5,st),j,.25];const sq=HOP.reduce((s,a)=>s+Math.max(0,bump(t,a+.5,.3)),0);P.hip-=.1*sq;P.hit=.3*sq;P.roll=.07*Math.sin(t*3.2)*ss(11.5,12,t);P.head[2]=.16*ss(12,12.3,t)*(1-ss(13.1,13.4,t));P.head[0]+=.1*ss(12,12.3,t)*(1-ss(13.1,13.4,t))}}
 return{P,pos,fin,avg:['fin']}}
function guP(t){let P={sit:0,hip:1.6,hz:0,FL:[-.34,.16,.1],FR:[.34,.16,.1],hl:[-.3,2.95,1.15],hr:[.85,1.7,.5],head:[0,-.1,0],lean:0,roll:0,hit:0,f:F({mouth:.8,lx:-.3,up:.45,blink:bl(t,1.1)})},w=0,x=GX,y=0;
 const blow=(a,b,big)=>{const inh=ss(a-.4,a-.05,t)*(1-ss(a,a+.1,t)),o=ss(a,a+.1,t)*(1-ss(b,b+.1,t));w=Math.max(w,ss(a-.45,a-.15,t)*(1-ss(b+.05,b+.3,t)));P.lean+=-.14*inh*big+.13*o*big;P.hip-=.12*o*(big-1);P.head[0]-=.12*inh;if(inh>.3)P.f=F({mouth:0,oh:.8*big,up:.8,lx:-.2});if(o>.3)P.f=F({mouth:0,oh:.45,up:.2,brow:.2*big,blink:big>1.5?.2:.7,lx:-.1});if(o>.3&&big>1.5)P.head[1]+=.03*Math.sin(t*50)};
 blow(1.4,1.95,1);blow(3.45,4.3,2);w=Math.max(w,1-ss(.05,.3,t));
 const sad=ss(P1+.1,P1+.25,t)*(1-ss(1.0,1.15,t))+ss(P2+.1,P2+.25,t)*(1-ss(3.0,3.1,t));if(sad>.4)P.f=F({mouth:-.6,lx:-.4,up:.7,brow:-.3,big:1.1});if(t>4.4&&t<BANG)P.f=F({mouth:-.3,oh:t>5.3?.7:0,lx:-.4,up:.8,brow:-.3,big:1.15});
 P.hl=[mix(-.55,-.12,w),mix(2.35,2.78,w),mix(1.0,1.2,w)];
 if(t>=BANG){const k=ss(BANG,BANG+.12,t)*(1-ss(6.15,6.5,t));P.roll=.0;P.lean=-.3*k;P.hl=P.hl.map((q,i)=>mix(q,[-1.2,3.4,.4][i],k));P.hr=P.hr.map((q,i)=>mix(q,[1.2,3.4,.4][i],k));x=GX+.22*ss(BANG,BANG+.25,t)*(1-ss(8.7,9.2,t));y=hopv((t-BANG)/.35,.35);P.f=t<6.3?F({mouth:0,oh:1,up:1,big:1.2}):F({mouth:-.15,lx:-.5,ly:.4*tw(t,7,20),up:.6,blink:t>6.5&&t<6.57||t>6.66&&t<6.73?.1:bl(t,1.1)});
  if(t>8.0)P.f=F({mouth:.3,lx:-.5,ly:.2,up:.7,blink:bl(t,1.1)});const c=ss(9.0,9.3,t);if(c>0){const r=ss(12.2,12.6,t),cp=.16+.26*Math.abs(Math.sin(t*10.5));const a=[-1.0,3.5,.5],b=[1.0,3.5,.5];P.hl=P.hl.map((q,i)=>mix(q,mix(a[i]+(i==0?.1*Math.sin(t*9):0),[-.7,2.0,.8][i],r),c));P.hr=P.hr.map((q,i)=>mix(q,mix(b[i]+(i==0?.1*Math.sin(t*9):0),[.8,1.8,.6][i],r),c));P.f=F({mouth:1,lx:-.4,up:.5,blink:bl(t,1.1)});y=.2*Math.abs(Math.sin((t-10.3)*Math.PI/.65))*tw(t,10.3,11.6)}}
 return{P,pos:[x,y,.25],w,avg:['w']}}
const sm=(fn,t)=>{const T=[-.034,-.017,0,.017,.034],R=T.map(d=>fn(Math.max(0,t+d))),o=smo(fn,t,T);o.pos=[0,1,2].map(i=>R.reduce((s,r)=>s+r.pos[i],0)/5);return o};
const L2W=(m,x,y,z)=>m.g.localToWorld(v(x,y,z));
function pose(t){
 const Y=sm(youP,t);YOU.g.position.set(...Y.pos);YOU.set(Y.P);const G=sm(guP,t);GU.g.position.set(...G.pos);GU.set(G.P);
 FIN.visible=Y.fin>.15;FIN.position.copy(YOU.HR.position).add(v(0,.05,.3*Y.fin));FIN.rotation.x=Math.PI/2;
 WD.position.copy(GU.HL.position).add(v(.02,.83,.05));WD.rotation.set(t>BANG+.2&&t<9?.5:0,0,t>BANG?.25:0);WD.visible=t<9.05;
 YOU.g.updateWorldMatrix(true,true);GU.g.updateWorldMatrix(true,true);const ring=WD.getWorldPosition(v());
 BU.forEach(b=>b.g.visible=false);const T0=-.45;const wob=(s,a)=>[s*(1+a),s*(1-a),s*(1+a)];
 const put=(i,p,s,f,ry=-.25,a=0,sol=0)=>{const b=BU[i];if(s<=.002)return;b.g.visible=true;b.g.position.copy(p);b.g.scale.set(...wob(s,a+.025*Math.sin(t*9+i)*(1-sol)));b.g.rotation.set(0,ry,.06*Math.sin(t*5+i));b.b.visible=sol<.5;b.so.visible=sol>=.5;b.f(f)};
 // 1: klein, 2: mittel
 if(t<P1){const u=cl((t+.25)/(P1+.25));put(0,v(mix(1.0,-.08,u),mix(2.5,2.02,u)+.08*Math.sin(t*8),.75),.42,F({mouth:1,lx:-.6,up:.4}))}
 if(t>1.4&&t<P2){const g=cl((t-1.42)/.53),r=.62*(g<1?eo(g):1),u=eio((t-1.98)/.6);const p0=ring.clone().add(v(-r*.9,0,.12)),p=p0.lerp(v(.14,2.05,.75),u);p.y+=.12*Math.sin(u*Math.PI);put(1,p,r,F({mouth:t>2.45?-.4:1,oh:t>2.6?.6:0,lx:-.7,up:t>2.45?.9:.4,big:t>2.45?1.12:1,brow:t>2.45?-.3:0}),-.25,.07*bump(t,1.95,.4))}
 // 3: riesig, wehrt sich
 if(t>3.45&&t<BANG){const g=cl((t-3.47)/.85),r=1.08*Math.pow(g,.8)*(1+.03*Math.sin(t*40)*(g<1)),u=eio((t-4.3)/.35);const p=ring.clone().add(v(-r*.92,-.0,.1)).lerp(v(.5,1.95,.75),u);const d1=bump(t,D1,.4),d2=bump(t,D2,.4);const s=1-.0*d1;p.x+=.1*Math.max(0,d1)+.14*Math.max(0,d2);const pr=ss(D2+.2,BANG,t);
  let f=F({mouth:.9,lx:-.3,up:.4});if(t>4.3)f=F({mouth:-.4,lx:-.8,up:.9,brow:-.35,big:1.1});if(t>D1&&t<D1+.25||t>D2&&t<D2+.22)f=F({mouth:-.6,lx:-.4,up:.3,brow:.3,blink:.18});if(t>D2+.25)f=F({oh:1.1,lx:-.8,up:1,brow:-.4,big:1.25});put(2,p,r,f,-.3,-.09*d1-.13*d2+.03*pr*Math.sin(t*55))}
 // 4: die letzte
 if(t>TINY){const hands=L2W(YOU,0,1.0,1.42),u=cl((t-TINY)/1.0),q=eio((t-7.75)/.45);const tr=tw(t,7.1,7.95);const fl=v(mix(.1,-.62,eo(u)),mix(3.7,1.72,u*(2-u))+.05*Math.sin(t*4),.95);fl.x+=.015*Math.sin(t*60)*tr;fl.lerp(hands.clone().add(v(0,.36,0)),q);const sol=t>GRN?1:0,gk=t>GRN?back((t-GRN)/.35):0,g2=back((t-UPT-.1)/.5);const r=mix(mix(.3,.42,gk),.72,g2);const st=eio((t-UPT)/.45),hg=L2W(YOU,0,1.95,1.5);const p=fl.lerp(hg,st);if(sol&&st<1)p.y+=(r-.3)*(1-st)*.8;
  let f=F({mouth:-.2,lx:-.5,ly:.1,up:.9,brow:-.35,big:1.25,blink:bl(t,.9)});if(t>7.2)f=F({mouth:-.4,lx:-.4,up:.5,brow:-.35,blink:.14});if(t>7.95)f=F({mouth:.3,lx:-.4,up:.9,big:1.2});if(t>GRN)f=F({mouth:1.1,lx:t<9.6?-.5:.1,ly:t<9.6?.3:0,up:.6,blink:t>12.1&&t<12.9?.2:bl(t,.5)});
  const b=bump(t,GRN+.02,.4)+HOP.reduce((s,a)=>s+bump(t,a+.5,.3)*.7,0);put(3,p,r,f,mix(-.35,.3,st),.12*b,sol)}
 // Schaum am Körper
 const melt=1-ss(9.4,10.4,t);const app=(L,t0,k=1)=>L.forEach(o=>{const[r,i]=o.userData,a=back((t-t0-.03*i)/.2);o.visible=t>t0+.03*i&&k>.01;o.scale.setScalar(Math.max(.001,r*a*k))});
 app(NOSE,P2+.05,1-ss(5.6,5.7,t));app(BRD,BANG+.12,melt);app(HAT,BANG+.2,1);app(GHT,BANG+.16,1);
 // Schaum fliegt und bleibt liegen
 PF.forEach((o,i)=>{const[a,b,c,d]=o.userData,u=t-BANG-.02*d;o.visible=u>0;if(!o.visible)return;const T=.55+.45*b,k=cl(u/T),an=a*Math.PI*2,R=.8+2.4*c;const x=.45+Math.cos(an)*R*1.05*eo(k),z=.5+Math.sin(an)*R*.55*eo(k)+(Math.sin(an)<0?-.1:.3),r=(.12+.2*d);const y0=2;o.position.set(x,mix(y0,r*.5,k*k)+hopv(k,1.1+1.1*b),Math.max(-1.9,Math.min(2.1,z)));const sq=k>=1?.75:1;o.scale.set(r*(k<1?1:1.15),r*sq,r*(k<1?1:1.15));o.scale.multiplyScalar(Math.min(1,u*14)*(1-ss(8.9+1.6*a,9.7+1.6*a,t))+.0001)});
 const rk=(t-BANG)/.35;RNG.visible=rk>0&&rk<1;if(RNG.visible){RNG.position.set(.5,1.95,.8);RNG.scale.setScalar(1+2.2*eo(rk));RGm.opacity=1-rk}
 // Tropfen
 let q=0;DR.forEach(o=>o.visible=false);const pop=(t0,X,Yy,Z,n,s)=>{const u=(t-t0)/.5;if(u<0||u>1){q+=n;return}for(let i=0;i<n;i++){const o=DR[q++],an=i/n*6.283+.3,m=.6+.5*rn(i,t0);o.visible=true;o.position.set(X+Math.cos(an)*s*m*eo(u),Yy+Math.sin(an)*s*m*eo(u)-.9*u*u,Z+.2);o.scale.setScalar(.085*Math.sqrt(s)*(1-u)+.001)}};pop(P1,-.08,2.02,.75,12,.9);pop(P2,.14,2.05,.75,16,1.25);pop(BANG,.5,1.95,.9,26,2.6);
 // Umgebung reagiert
 HS.forEach((s,i)=>{s.rotation.z=(i?-1:1)*.7*(t>BANG?Math.exp(-(t-BANG)*1.4)*Math.cos((t-BANG)*9):0)});const c=t-BANG;CA.position.x=.05+(c>0?.25*eo(c/.5):0);CA.rotation.z=c>0?-.12*Math.exp(-c*5)*Math.sin(c*14):0;
 TWL.forEach(o=>{const[x,y,j]=o.userData;if(c<=0||j%4==0){o.position.set(x,y,0);o.rotation.set(0,.05*(j%3-1),0);return}const k=cl(c/(.75+.05*j)),X=[0,-.95,1.0,-.35,0,1.2,.6][j],Z=[0,.7,.55,1.0,0,.4,1.2][j];o.position.set(mix(x,X,k),mix(y,.09,k*k)+hopv(k,1.0+.12*j),mix(0,Z,k));o.rotation.set((1-k)*6*(j%2?1:-1)*k,.6*j*k,(1-k)*5*k)});
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,186,.08,1500],[1.6,184,.1,1500],[3.4,184,.1,1500],[4.4,180,.12,1500],[5.55,184,.05,1500],[5.75,176,.1,1500],[6.9,178,.05,1500],[7.6,205,-.45,1520],[8.6,205,-.45,1520],[9.3,182,.08,1500],[END-.3,182,.08,1500],[END+.6,160,.1,1310],[99,160,.1,1310]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[P1,.03],[P2,.05],[D1,.04],[D2,.05],[BANG,.3],[SIT,.12],[GRN,.05],[10.8,.06],[11.45,.06]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*6)*(1-Math.exp(-(t-a)*45)):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.1,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,4.0,['«War doch nichts.»','Sagst du das auch?'],99],[4.05,7.4,['So verpufft','jedes gute Wort.'],112],[7.45,11.15,['Ein Wort hält es','fest: «Danke.»'],112],[END,99,['Sag heute einmal','nur «Danke.»'],108]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?344:330)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
