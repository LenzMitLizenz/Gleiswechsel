import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t151 Zehn: Die Null blockiert den Weg, mit der Erfahrung davor wird sie zur Zehn. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t150, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const DROP=.32,BMP=2.35,RUN=3.05,SPL=3.5,ROL=3.8,BACK=4.6,OFF=5.05,END0=5.45,LAND=5.55,UPP=7.05,LIFT=7.6,ONE=7.65,NUD=8.55,GRN=8.7,HOP=9.75,STOP=11.05;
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


const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k)),MOVE=7.2;
const X0=-7,X1=16,XM=(X0+X1)/2,XL=X1-X0,WZ=-2.4,WM=M(CM,{roughness:.95}),HM=M(CM,{roughness:.95});WM.color.multiplyScalar(.92);HM.color.multiplyScalar(.74);
box(M(WH),scene,XL,.24,5.4,XM,-.12,.1);box(WM,scene,XL,4.5,.2,XM,2.25,WZ-.1,.005);
for(const[x,w,h]of[[-4.6,2.2,1.2],[.6,2.6,1.5],[3.4,2.0,1.0],[9.6,2.4,1.35],[13,2.6,1.6]]){const o=sph(HM,scene,[w,h,.25],[x,0,WZ+.05])}
for(const x of[1.2,10.6]){const o=mesh(new THREE.CylinderGeometry(.52,.52,.1,48),M(YE,{emissive:YE,emissiveIntensity:.3}));o.rotation.x=Math.PI/2;o.position.set(x,3.35,WZ+.05)}
for(const[x,y]of[[2.6,3.7],[-.2,3.1],[12.2,3.5],[9.2,3.7]])for(const[a,r]of[[-.32,.2],[0,.3],[.34,.22]])sph(M(WH),scene,[r*1.25,r,.12],[x+a,y,WZ+.12]);
// Häuser: links die Küche, rechts der neue Ort
const sign=(w,txt,x,y,z)=>{const c=document.createElement('canvas');c.width=512;c.height=170;const q=c.getContext('2d');q.fillStyle=NB;q.fillRect(0,0,512,170);q.fillStyle=WH;q.font='800 104px Inter';q.letterSpacing='-3px';q.textAlign='center';q.fillText(txt,256,121);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;box(M(WH),scene,w+.1,w*.332+.1,.1,x,y,z,.04);const p=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.332),new THREE.MeshBasicMaterial({map:tx}));p.position.set(x,y,z+.056);scene.add(p)};
{const x=-2.75,z=WZ+.45;box(M(AP),scene,2.5,3.3,.8,x,1.65,z,.04);box(M(BD),scene,.85,1.75,.1,x-.65,.88,z+.4,.03);box(M(WH),scene,1.05,.95,.08,x+.55,1.35,z+.4,.03);box(M(YE,{emissive:YE,emissiveIntensity:.25}),scene,.92,.82,.1,x+.55,1.35,z+.41,.02);for(let i=0;i<7;i++){const b=box(M(i%2?0xffffff:BL),scene,2.7/7,.09,.75,x-1.35+2.7/14+i*2.7/7,2.2,z+.68,.02);b.rotation.x=.42}sign(1.25,'Küche',x,2.85,z+.42)}
{const x=MOVE+.9,z=WZ+.45;box(M(WH),scene,3.6,3.5,.8,x,1.75,z,.04);box(M(YE,{emissive:YE,emissiveIntensity:.3}),scene,2.3,2.1,.1,x,1.05,z+.38,.02);for(const s of[-1,1])box(M(BL),scene,.62,2.2,.12,x+s*1.45,1.1,z+.46,.04);box(M(BD),scene,3.9,.2,1.0,x,3.55,z+.05,.05);sign(.98,'Neu',MOVE+1.22,1.72,z+.5)}
// Kochmütze
const mkHat=p=>{const g=new THREE.Group();p.add(g);const w=M(WH,{emissive:0xffffff,emissiveIntensity:.08});const b=mesh(new THREE.CylinderGeometry(.62,.62,.5,40),w,g);b.position.y=.25;for(let i=0;i<7;i++){const a=i/7*6.283;sph(w,g,[.34,.32,.34],[Math.cos(a)*.42,.66,Math.sin(a)*.42])}sph(w,g,[.5,.42,.5],[0,.78,0]);const r=mesh(new THREE.CylinderGeometry(.64,.64,.14,40),M(BL),g);r.position.y=.09;return g};
// Null
class El extends THREE.Curve{getPoint(t,o=new V()){const a=t*Math.PI*2;return o.set(.92*Math.sin(a),1.22*Math.cos(a),0)}}
const TB=.4,HH=1.22+TB;const zm=M(BL,{emissive:BL,emissiveIntensity:.05});
const Z=(()=>{const g=new THREE.Group();scene.add(g);const r=new THREE.Group();g.add(r);mesh(new THREE.TubeGeometry(new El(),110,TB,26,true),zm,r);const fg=new THREE.Group();r.add(fg);fg.position.set(0,1.12,.02);const f=face(fg,TB-.04,.27,.2,.0);const k=fg.children.slice(-2);const mt=new THREE.Group();r.add(mt);mt.position.set(0,-1.2,TB-.0);const mo=mesh(new THREE.TorusGeometry(.24,.045,8,24,Math.PI),INK,mt),oh=mesh(SPH,INK,mt);return{g,r,set(p){f(p.f);k.forEach(o=>o.visible=false);const m=p.f.mouth||0;mo.visible=!p.f.oh;oh.visible=!!p.f.oh;mo.rotation.z=m>0?Math.PI:0;mo.scale.set(1,Math.max(.12,Math.abs(m)),1);mo.position.y=m>0?.12:-.1;oh.scale.set(.15,.16*(p.f.oh||1),.07);
 const s=p.s,q=p.sq||0,a=p.rot||0,sup=Math.sqrt((.92*Math.sin(a))**2+(1.22*Math.cos(a))**2)+TB;g.scale.set(s*(1+q*.2),s*(1-q*.25),s);g.position.set(p.x,sup*s*(1-q*.25)+(p.y||0),p.z||0);g.rotation.set(0,p.yaw||0,p.tilt||0);r.rotation.z=a}}})();
// Eins
const om=M(GR,{emissive:GR,emissiveIntensity:.14});const S1Y=HH*2*1.2;
const O=(()=>{const g=new THREE.Group();scene.add(g);const s=new THREE.Shape();const h=S1Y-.16;[[-.5,.0],[.5,0],[.5,.5],[.36,.5],[.36,h],[-.12,h],[-.56,h-.62],[-.56,h-1.12],[-.3,h-.95],[-.3,.5],[-.5,.5]].forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));s.closePath();const e=mesh(new THREE.ExtrudeGeometry(s,{depth:.55,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:5}),om,g);e.position.set(0,.08,-.28);const fg=new THREE.Group();g.add(fg);fg.position.set(.05,h-.62,.36);const f=face(fg,.0,.19,.15,0);const hat=mkHat(g);hat.position.set(.1,S1Y-.06,0);hat.rotation.z=-.08;hat.scale.setScalar(.72);return{g,hat,f}})();
{const P0=[new THREE.Plane(v(0,1,0),0)];O.g.traverse(o=>{if(o.material)o.material.clippingPlanes=P0})}
const A=mkMan({shirt:0xffffff,trim:BL,pants:BD,hair:S1,shoe:YE});A.cap.visible=A.ap.visible=false;{const t=A.g.children.find(o=>o.type=='Group'&&o.children.some(c=>c.geometry&&c.geometry.type=='CapsuleGeometry'));const n=mesh(new THREE.TorusGeometry(.33,.11,12,30),M(BL),t);n.rotation.x=Math.PI/2;n.position.y=1.42;for(const s of[-1,1])for(const y of[.75,1.02])sph(M(BL),t,[.055,.055,.04],[s*.14,y,.6])}
const HA=mkHat(A.head);HA.position.set(0,.5,-.08);HA.rotation.x=-.12;HA.scale.setScalar(1.02);const HF=mkHat(scene);
const DU=[];for(let i=0;i<90;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const ZX=1.15,OX=-1.05,PX=-2.35,HX=-1.05;
const go=t=>MOVE*eio((t-HOP)/(STOP-HOP));
const hops=(t,ph)=>{const k=cl((t-HOP)/(STOP-HOP));return k>0&&k<1?Math.abs(Math.sin(Math.PI*4*k+ph))*.55*Math.min(1,k*6,(1-k)*6):0};
let AX=0;
function pose(t){const bl=Math.abs((t%2.9)-1.5)<.06,bl2=Math.abs((t%2.3)-.6)<.06,G=go(t);
 // ---- Null
 let z={x:.75,s:.8,y:0,rot:0,f:{mouth:.35,lx:-.7,ly:-.15,up:.1,brow:.15,blink:bl2?.1:.8}};
 if(t<DROP){const k=t/DROP;z.y=1.35*(1-k*k);z.f={mouth:.2,lx:-.4,ly:-.8,up:.3}}
 z.sq=bump(t,DROP)*1.0;if(t>.75&&t<1.6)z.tilt=.17*Math.sin((t-.86)*8.5)*ss(.75,.9,t)*(1-ss(1.4,1.55,t));
 const g1=back((t-BMP)/.3),g2=back((t-OFF-.1)/.35);z.s=mix(z.s,1.0,t>BMP?g1:0);if(t>OFF+.1)z.s=mix(1,1.2,g2);
 if(tw(t,1.55,3.0)){const k=ss(1.6,1.95,t),h=Math.max(0,1-Math.abs(t-BMP)/.2);z.x=.75-.45*h;z.tilt=.0+.28*ss(BMP-.35,BMP-.12,t)*(-1)*(1-ss(BMP-.1,BMP,t))+.3*h;z.f={mouth:t<BMP-.1?-.2:.8,lx:-.6*(1-k*.2),ly:-.5,up:.1,brow:.28,blink:t>BMP&&t<BMP+.15?.2:.8}}
 if(tw(t,RUN-.05,SPL))z.f={mouth:.3,lx:-.9,ly:0,up:.6};
 if(tw(t,SPL,ROL)){z.sq=-.35*bump(t,SPL);z.tilt=-.12*Math.exp(-(t-SPL)*6);z.x=.75+.15*eo((t-SPL)/.2);z.f={mouth:.9,lx:0,ly:-.7,up:.2,brow:.25}}
 if(tw(t,ROL,BACK)){const k=(t-ROL)/(BACK-ROL);z.x=.9+5.2*k*k;z.rot=-(z.x-.9)/1.42;z.f={mouth:.9,ly:-.4,up:.3}}
 if(tw(t,BACK,END0)){const k=eo((t-BACK)/(END0-BACK));z.x=mix(-6.2,ZX,k);z.rot=(ZX-z.x)/((ZX+6.2)/(Math.PI*2));z.f={mouth:.9,ly:-.4,up:.3}}
 if(t>=END0){z.x=ZX;z.tilt=-.12*bump(t,END0);z.f={mouth:t<6.6?.5:-.05,lx:-.75,ly:-.45,up:t<6.6?.1:.4,brow:t<6.6?.15:-.08,blink:bl2?.1:t<6.6?.75:1}}
 if(t>=LIFT){z.f={mouth:0,oh:tw(t,ONE,GRN)?.9:0,lx:-.9,ly:.2,up:.8,big:1.08}}
 if(t>=GRN){z.sq=.5*bump(t,GRN);z.f={mouth:1,lx:t<9.5?-.6:.35,ly:.05,up:.5,blink:bl2?.1:1};if(t>STOP)z.f.lx=0;z.x=ZX-.0+G;z.y=hops(t,.9);z.tilt=-.07*Math.sin((t-HOP)*9)*tw(t,HOP,STOP)+.04*Math.sin(t*5)*ss(STOP,STOP+.4,t)}
 Z.set(z);Z.g.updateMatrixWorld(true);zm.color.set(BL).lerp(new THREE.Color(GR),ss(GRN,GRN+.18,t));zm.emissive.copy(zm.color);zm.emissiveIntensity=mix(.05,.14,ss(GRN,GRN+.18,t));
 // ---- Eins
 O.g.visible=t>=ONE;{const k=back((t-ONE)/.5),n=bump(t,NUD);const nx=.22*ss(NUD-.2,NUD,t)*(1-ss(NUD,NUD+.25,t));O.g.position.set(OX+nx+G,-S1Y*(1-Math.min(1,k))+(k>1?(k-1)*1.2:0)+hops(t,0),0);O.g.rotation.z=-nx*.5+.05*Math.sin(t*5+1)*ss(STOP,STOP+.4,t)-.05*Math.sin((t-HOP)*9)*tw(t,HOP,STOP);O.f({mouth:1,lx:t<8.2?-.6:t<9.5?.8:t<STOP?.6:0,ly:.0,up:.5,blink:bl?.1:1})}
 // ---- Person
 let x=PX,y=0,zz=.55,yaw=.85,rz=0,mv=0,P={sit:0,hip:1.95+.02*Math.sin(t*3),FL:[-.32,.2,.1],FR:[.32,.2,.1],hl:[-.85,1.75,.35],hr:[.85,1.75,.35],head:[0,-.15,0],lean:0,roll:0,hit:0,f:{mouth:.8,lx:.6,ly:.1,up:.35,blink:bl?.1:1}};
 if(t<1.55){x=mix(-2.15,-1.35,eo(t/.3));mv=1-ss(.2,.3,t);if(t>=DROP){const e=Math.exp(-(t-DROP)*5);y=hopv((t-DROP)/.32,.4);P.lean=-.25*e;P.hl=[-1-.3*e,1.75+1.6*e,.4];P.hr=[1+.3*e,1.75+1.6*e,.4];P.f={mouth:-.2,oh:t<DROP+.5?.8:0,lx:.7,ly:t<DROP+.45?.2:-.1,up:.7}}const w=ss(.75,.9,t)*(1-ss(1.45,1.6,t)),q=Math.sin((t-.8)*8.5);if(w>0){P.roll+=-.26*q*w;P.head=[0,-.15,-.3*q*w];if(t>.85)P.f={mouth:.1,lx:.7,ly:.25*q,up:.55,brow:-.1,blink:1}}}
 else if(t<BMP){const k=eio((t-1.55)/.7);x=mix(-1.25,-.55,k);zz=mix(.55,1.0,k);mv=.5*Math.sin(Math.PI*k);P.roll=-.12*k;P.f={mouth:.25,lx:.8,ly:.2,up:.4,brow:-.1,blink:1};P.hr=[.9,2.2,.9*k+.3]}
 else if(t<RUN){const k=eo((t-BMP)/.45);x=mix(-.55,PX-.25,k);zz=mix(1.0,.55,k);const e=Math.exp(-(t-BMP)*4);y=hopv((t-BMP)/.4,.5);P.lean=-.35*e;P.head=[-.2*e,-.15,.2*e];P.hl=[-1-.4*e,1.75+1.5*e,.4+.5*e];P.hr=[1+.4*e,1.75+1.5*e,.4+.5*e];P.FL=[-.32,.2,.1+.7*e];P.FR=[.32,.2,.1+.7*e];P.f=t<2.65?{mouth:-.5,oh:.8,lx:.5,up:.6}:{mouth:-.4,lx:.8,ly:.1,up:0,brow:.3,blink:1};if(t>2.8){P.hip-=.25*ss(2.8,2.95,t);P.lean=.2*ss(2.8,2.95,t)}}
 else if(t<SPL){const k=(t-RUN)/(SPL-RUN);x=mix(PX-.25,.85,k*k*.4+k*.6);mv=1-ss(.55,.65,k);y=hopv((k-.55)/.8,1.0)*(k>.55?1:0);yaw=mix(1.2,Math.PI,ss(.6,1,k));P.lean=.25*(1-ss(.6,.9,k));P.f={mouth:-.2,lx:.4,up:.1,brow:.35};if(k>.55){P.hl=[-1.3,3.2,.5];P.hr=[1.3,3.2,.5]}}
 let on=0;if(t>=SPL&&t<OFF){on=1;yaw=0;P.FL=[-.95,.45,.0];P.FR=[.95,.45,.0];P.hl=[-1.5,3.5,.1];P.hr=[1.5,3.5,.1];P.hip=1.85;P.f={mouth:-.9,oh:.9,lx:.3*Math.sin(t*20),ly:.3*Math.cos(t*20),up:.8,big:1.15,blink:t<SPL+.12?.1:1};P.head=[0,0,.1*Math.sin(t*23)]}
 if(on){const a=z.rot+(z.tilt||0),c=2.0*.6;A.g.rotation.set(0,0,a);x=z.x+Math.sin(a)*c;y=Z.g.position.y-Math.cos(a)*c;zz=.72}
 let sat=0;
 if(t>=OFF&&t<UPP+.35){const k=(t-OFF)/(LAND-OFF),r=ss(UPP,UPP+.32,t);sat=1-r;x=mix(-1.6,PX,eo(k));y=k<1?mix(1.6,0,k*k)+hopv(k,.5):0;rz=k<1?(1-k)*-5.2:0;yaw=.55;P.hip=mix(.62,1.95,r);P.sit=.5*(1-r);P.FL=[-.42,.2,mix(1.35,.1,r)];P.FR=[.42,.2,mix(1.35,.1,r)];P.hit=k>=1?bump(t,LAND)*.7*(1-r):0;P.lean=mix(-.12,0,r)+.2*Math.sin(Math.PI*r);P.hl=[mix(-1.0,-.85,r),mix(.45,1.75,r),mix(-.2,.35,r)];P.hr=[mix(1.0,.85,r),mix(.45,1.75,r),mix(-.2,.35,r)];
  const dz=Math.exp(-Math.max(0,t-LAND)*2.2);P.head=[.1,.05+.0*r,.22*Math.sin(t*9)*dz];P.f=t<6.2?{mouth:-.35,lx:Math.sin(t*9)*.8*dz,ly:Math.cos(t*9)*.7*dz,up:.2,brow:-.25,blink:.7}:{mouth:-.15,lx:.85,ly:-.55,up:.35,brow:-.25,blink:tw(t,6.35,6.43)?.1:1};if(t>6.2)P.head=[.18,.35*ss(6.2,6.4,t),.12*ss(6.2,6.4,t)];if(t>6.8)P.f={mouth:.6,lx:.85,ly:-.4,up:.7,blink:1}}
 if(t>=UPP+.32){x=PX;yaw=.9}
 // Mütze
 HA.visible=t<OFF;HF.visible=t>=OFF&&t<ONE+.02;{const k=cl((t-OFF)/.6),k2=cl((t-OFF-.6)/.2);HF.scale.setScalar(.72);HF.position.set(mix(-1.6,HX,k),mix(2.8,.0,k*k)+hopv(k,.7)+hopv(k2,.18),mix(.9,.25,k));HF.rotation.set(0,0,k<1?-k*6.283:0);if(t>6.6)HF.rotation.z=.1*Math.sin(t*26)*ss(6.7,7.0,t)*(1-tw(t,LIFT,99));if(t>6.7)HF.position.y+=.05*Math.abs(Math.sin(t*20))}
 if(t>=UPP+.32&&t<HOP){const r=ss(UPP+.3,LIFT,t)*(1-ss(LIFT,LIFT+.2,t));P.hip-=.75*r;P.sit=.4*r;P.lean=.45*r;P.hr=[mix(.85,.55,r),mix(1.75,1.0,r),mix(.35,1.35,r)];P.head=[.1*r,-.05,0];P.f={mouth:.6,lx:.8,ly:-.4*r,up:.5};if(t>=LIFT){const e=ss(LIFT,LIFT+.25,t),d=1-ss(8.9,9.2,t);P.f={mouth:1,oh:t<8.35?.8:0,lx:.6,ly:t<8.6?.7:.4,up:.9,blink:1};P.head=[-.28,-.1,0];y=.12*Math.abs(Math.sin(t*9))*ss(8.7,8.9,t);const u=ss(GRN,GRN+.2,t);P.hl=[mix(-1.0,-1.6,u),mix(1.8,3.3,u),.3];P.hr=[mix(1.0,1.6,u),mix(1.8,3.3,u),.3]}}
 if(t>=HOP){x=PX+G;y=hops(t,-.9);mv=.8*tw(t,HOP+.05,STOP-.1);yaw=mix(.9,.25,ss(STOP,STOP+.4,t));P.f={mouth:1,lx:mix(.6,.1,ss(STOP,STOP+.4,t)),ly:.05,up:.5,blink:bl?.1:1};const w=ss(STOP+.1,STOP+.4,t);P.hr=[mix(.9,1.2,w),mix(2.2,2.55,w),mix(.6,.35,w)];P.hl=[mix(-.9,-1.2,w)-.16*Math.sin(t*12)*w,mix(2.2,3.6,w),.6];P.head=[-.05,-.05,.06*Math.sin(t*5)];P.hip-=.05*Math.abs(Math.sin(t*5))*w}
 if(!on)A.g.rotation.set(0,yaw,rz,'YXZ');A.g.position.set(x,y,zz);A.g.updateMatrixWorld();AX=x;
 if(mv>0){const ph=t*17;P.FL=[-.3,.2+.45*Math.max(0,Math.sin(ph))*mv,.1+.75*Math.cos(ph)*mv];P.FR=[.3,.2+.45*Math.max(0,-Math.sin(ph))*mv,.1-.75*Math.cos(ph)*mv];P.hip-=.12*mv-.07*Math.abs(Math.sin(ph))*mv;P.lean+=.14*mv;P.hl=[-.85,1.95,.2+.7*Math.cos(ph)*mv];P.hr=[.85,1.95,.2-.7*Math.cos(ph)*mv]}
 A.set(P)}
const KA=[[0,186,-.35,1532],[DROP,186,-.35,1532],[SPL,178,-.1,1534],[ROL,170,-.1,1532],[OFF,170,-.1,1532],[6.2,188,-.6,1545],[LIFT,188,-.6,1545],[GRN,176,-.35,1545],[HOP,172,-.3,1540]];
function camAt(t){if(t<HOP){let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const a=KA[i-1],b=KA[i],k=cl((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>mix(a[j],b[j],eio(k)))}const k=eio((t-HOP-.8)/.95);return[mix(172,160,k),-.3+go(t-.06)+.1*k,mix(1540,1236,k)]}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);key.position.x=cx-4;key.target.position.x=cx;key.target.updateMatrixWorld();const im=[[DROP,.14],[BMP,.08],[SPL,.12],[LAND,.07],[ONE+.2,.05],[GRN,.05],[STOP,.05]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im,pt=.12,yw=.03*Math.sin(t*.6);
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1);cam.lookAt(cx+sx,cy+sy,.1);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,ZZ,n,s,up=0,dur=.6)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),ZZ+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.17*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(DROP,.75,0,.4,12,1.6);puff(BMP,-.3,1.3,.9,9,.9,1);puff(SPL,.8,1.6,.5,11,1.6,1);puff(ROL,.6,0,.5,7,1);puff(END0,ZX+.8,0,.5,8,1);puff(LAND,PX,0,.6,10,1.1);puff(ONE+.1,OX,0,.4,11,1.2);puff(GRN,.1,1.8,.6,12,1.5,1);puff(STOP,G0,0,.6,9,1.4);
 ren.render(scene,cam)}
const G0=MOVE+.1;
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,4.1,['Quereinstieg? Da','fängst du bei null an.'],88],[4.15,7.45,['Echt? Nach zehn','Jahren Küche?'],108],[7.5,10.75,['Deine zehn Jahre','kommen mit.'],108],[10.8,99,['Frag heute jemanden:','«Was kann ich gut?»'],92]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?424:334)+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const k=t>12.6?back((t-12.6)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
