import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t148 Einen Pilz bekommen. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t147, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const LID=.45,HOP=1.9,JOB=3.55,M1=4.25,M2=5.15,M3=6.05,LAND=6.8,BLOW=7.25,ASK=7.8,DROP=8.4,OPEN=8.9,LEAP=10.15,JOIN=10.7,EAT=11.6;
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
const tw=(t,a,b)=>t>=a&&t<b?1:0;
const TY=1.1;// Tischhöhe
const WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.86);
box(M(WH),scene,4.5,.24,4.4,0,-.12,.35);box(WM,scene,4.5,3.55,.2,0,1.77,-1.55);
// Tisch
box(M(WH),scene,3.9,.12,1.75,0,TY-.06,.82,.05);box(M(BD),scene,3.6,TY-.1,1.35,0,(TY-.1)/2,.75,.04);
// zu Hause
const HOME=new THREE.Group();scene.add(HOME);{box(M(WH),HOME,1.25,1.35,.1,-1.35,2.35,-1.42,.04);box(M(BL),HOME,1.05,1.15,.1,-1.35,2.35,-1.4,.03);box(M(WH),HOME,.07,1.15,.12,-1.35,2.35,-1.38,.02);sph(M(YE),HOME,[.2,.2,.04],[-1.08,2.6,-1.35]);
 const l=new THREE.Group();HOME.add(l);l.position.set(1.35,0,-.95);cyl(M(S1),l,.3,.32,.08,.04);cyl(M(S1),l,.03,.03,2.4,1.2);const c=mesh(new THREE.CylinderGeometry(.25,.46,.55,40),M(YE,{emissive:YE,emissiveIntensity:.25}),l);c.position.y=2.55}
// im Laden
const SHOP=new THREE.Group();scene.add(SHOP);{for(const y of[1.35,2.2,3.05])box(M(WH),SHOP,4.1,.08,.5,0,y,-1.2,.03);const C=[BL,AP,YE,BD,0xffffff,AP,BL,YE,AP,BD,BL,YE,0xffffff,BL];let i=0;for(const y of[1.39,2.24])for(let k=0;k<7;k++){const h=.36+.24*Math.abs(Math.sin(i*4.7+1));box(M(C[i%14]),SHOP,.42,h,.36,-1.75+k*.585,y+h/2,-1.2,.04);i++}for(const q of[-2.05,2.05])box(M(S3),SHOP,.07,3.3,.45,q,1.65,-1.2,.02)}
// Pizzaschachtel
const PB=new THREE.Group();scene.add(PB);{const w=M(WH);box(w,PB,1.3,.05,1.2,0,.03,0,.02);for(const q of[-1,1]){box(w,PB,.05,.26,1.2,q*.63,.13,0,.02);box(w,PB,1.3,.26,.05,0,.13,q*.58,.02)}box(M(BL),PB,1.22,.1,.06,0,.13,.59,.02)}
const PL=new THREE.Group();scene.add(PL);{box(M(WH),PL,1.36,.1,1.26,0,0,0,.03);const d=mesh(new THREE.CylinderGeometry(.42,.42,.03,40),M(YE),PL);d.position.y=.05;for(const[a,b]of[[.15,.1],[-.17,.12],[.02,-.2]]){const e=mesh(new THREE.CylinderGeometry(.08,.08,.03,20),M(BL),PL);e.position.set(a,.065,b)}}
const CR=sph(M(AP),scene,[.05,.05,.05],[0,0,0]);
// Pilz
const MU=new THREE.Group();scene.add(MU);const MB=new THREE.Group();MU.add(MB);const mstem=mesh(new THREE.CapsuleGeometry(.23,.26,8,24),M(WH),MB);mstem.position.y=.34;
const MC=new THREE.Group();MB.add(MC);MC.position.y=.6;{const c=mesh(new THREE.SphereGeometry(.5,40,24,0,7,0,Math.PI/2),M(AP),MC);c.scale.y=.85;const u=mesh(new THREE.CylinderGeometry(.5,.4,.08,40),M(CM),MC);u.position.y=-.03;for(const[a,e,r]of[[1.57,.55,.1],[.7,.75,.075],[2.5,.8,.085],[1.2,1.15,.06],[-.5,.6,.1],[-2.2,.6,.1]]){const p=sph(M(WH),MC,[r,r,r*.4],[.5*Math.cos(a)*Math.cos(e),.425*Math.sin(e),.5*Math.sin(a)*Math.cos(e)]);p.lookAt(p.position.clone().multiplyScalar(2).applyMatrix4(MC.matrixWorld))}}
const MF=(()=>{const g=new THREE.Group();MB.add(g);g.position.y=.36;return face(g,.215,.1,.07)})();
const MA=[-1,1].map(s=>{const g=new THREE.Group();MB.add(g);g.position.set(s*.2,.3,.03);const a=mesh(new THREE.CapsuleGeometry(.05,.2,6,14),M(WH),g);a.position.y=-.14;return g});for(const s of[-1,1])sph(M(WH),MU,[.1,.07,.14],[s*.12,.06,.05]);
// Geschenkkarton
function mkBox(w,h,d){const g=new THREE.Group();scene.add(g);const m=M(BL),y=M(YE);box(m,g,w,h,d,0,h/2,0,.03);box(y,g,.16,h+.01,d+.03,0,h/2,0,.01);box(M(BD),g,w-.1,.02,d-.1,0,h+.002,0,.005);const l=new THREE.Group();scene.add(l);box(m,l,w+.08,.14,d+.08,0,0,0,.03);box(y,l,.17,.15,d+.11,0,0,0,.01);box(y,l,w+.11,.15,.17,0,0,0,.01);for(const s of[-1,1]){const b=mesh(new THREE.TorusGeometry(.15,.045,10,26),y,l);b.scale.x=1.35;b.position.set(s*.19,.17,0);b.rotation.z=s*.35}return{g,l,h}}
const B1=mkBox(.95,.6,.8),B2=mkBox(1.25,.72,.9),B3=mkBox(1.6,.8,1.0);
// Mopp
function strands(g,n,r,L,th,dr){const A=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,p=new THREE.Group();g.add(p);p.rotation.y=-a+Math.PI/2;const q=new THREE.Group();p.add(q);const len=L*(.88+.2*Math.abs(Math.sin(i*7.3)));const c=mesh(new THREE.CapsuleGeometry(th,len,5,10),M(i%3?WH:S3),q);q.position.z=r*.72;c.position.y=-len/2;q.rotation.x=-dr;A.push({q,a})}return A}
function mkMop(s){const g=new THREE.Group();scene.add(g);const i=new THREE.Group();g.add(i);i.scale.setScalar(s);const h=mesh(new THREE.CylinderGeometry(.05,.05,1.9,16),M(AP),i);h.position.y=-.95;const c=mesh(new THREE.SphereGeometry(.24,24,14),M(BL),i);c.scale.y=.6;c.position.y=.05;strands(i,16,.24,.5,.055,.45);return g}
const Q1=mkMop(.95),Q2=mkMop(1.2);
const WG=new THREE.Group();scene.add(WG);{const h=mesh(new THREE.CylinderGeometry(.075,.075,.55,18),M(AP),WG);h.position.y=.52;const c=mesh(new THREE.CylinderGeometry(.2,.36,.22,30),M(BL),WG);c.position.y=.2;const d=mesh(new THREE.SphereGeometry(.53,36,18,0,7,0,1.35),M(WH),WG);d.position.y=-.35}
const WS=strands(WG,28,.64,.72,.078,.12);WS.forEach(o=>o.q.position.y=-.12);
// Karton, der aufklappt
const gm2=M(GR);gm2.color.multiplyScalar(.72);const FB=new THREE.Group();scene.add(FB);const gm=M(GR,{emissive:GR,emissiveIntensity:.1}),FW=1.9,FD=1.36,FH=.5;const WL=[];{const fl=box(gm,FB,FW,.04,FD,0,.02,0,.01);WL.fl=fl;const om=M(BL),y=M(YE);
 for(const[w,px,pz,ry]of[[FW,0,FD/2,0],[FW,0,-FD/2,Math.PI],[FD,FW/2,0,Math.PI/2],[FD,-FW/2,0,-Math.PI/2]]){const p=new THREE.Group();FB.add(p);p.position.set(px,.02,pz);p.rotation.y=ry;const q=new THREE.Group();p.add(q);box(om,q,w,FH,.04,0,FH/2,.0,.01);box(ry==0?gm2:gm,q,w-.02,FH-.02,.03,0,FH/2,-.025,.01);box(y,q,.17,FH,.03,0,FH/2,.02,.005);WL.push(q)}}
const FL=mkBox(FW-.02,.1,FD);FL.g.visible=false;
// Pizza in Schichten, zwei Stücke lösbar
const PZ=new THREE.Group();scene.add(PZ);const plate=mesh(new THREE.CylinderGeometry(.99,.92,.06,60),M(WH),PZ);plate.position.y=.07;
const LAY=[],TAKE=[[],[]],SA=.42;const sect=(a0,a1,r,h,m,p)=>{const s=new THREE.Shape();s.moveTo(0,0);s.absarc(0,0,r,a0,a1,false);s.lineTo(0,0);const o=mesh(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:40}),m,p);o.rotation.x=-Math.PI/2;return o};
const PART=[[-SA,SA,1],[SA,Math.PI-SA,-1],[Math.PI-SA,Math.PI+SA,0],[Math.PI+SA,Math.PI*2-SA,-1]];
for(let k=0;k<4;k++){const g=new THREE.Group();PZ.add(g);LAY.push(g);for(const[a,b,w]of PART){const q=new THREE.Group();g.add(q);if(w>=0)TAKE[w].push(q);
 if(k==0){sect(a,b,.86,.08,M(AP),q);const r=mesh(new THREE.TorusGeometry(.83,.085,12,40,b-a),M(AP),q);r.rotation.x=-Math.PI/2;const w2=new THREE.Group();q.add(w2);w2.add(r);w2.rotation.y=a;r.position.y=.07}
 if(k==1)sect(a,b,.76,.05,M(YE),q);
 if(k==2)for(let i=0;i<12;i++){const an=i*2.4+.2,rr=.18+.48*Math.sqrt(i/12),A=((an%6.283)+6.283)%6.283;const A2=A>Math.PI*2-SA?A-Math.PI*2:A;if(A2>=a&&A2<b)sph(M(WH),q,[.13,.045,.12],[Math.cos(an)*rr,.03,-Math.sin(an)*rr])}
 if(k==3)for(let i=0;i<10;i++){const an=i*2.4+1.3,rr=.28+.36*Math.sqrt(i/10),A=((an%6.283)+6.283)%6.283;const A2=A>Math.PI*2-SA?A-Math.PI*2:A;if(A2>=a&&A2<b){const t=mesh(new THREE.TorusGeometry(.065,.03,10,20),M(BD),q);t.rotation.x=Math.PI/2;t.position.set(Math.cos(an)*rr,.03,-Math.sin(an)*rr)}}}}
const mkSl=()=>{const g=new THREE.Group();scene.add(g);const i=new THREE.Group();g.add(i);i.position.set(0,0,0);const a=sect(-SA,SA,.86,.07,M(AP),i);const r=mesh(new THREE.TorusGeometry(.83,.085,12,30,SA*2),M(AP),i);r.rotation.x=-Math.PI/2;const w=new THREE.Group();i.add(w);w.add(r);w.rotation.y=-SA;r.position.y=.06;const c=sect(-SA+.03,SA-.03,.74,.05,M(YE),i);c.position.y=.07;for(const[x,z]of[[.5,.1],[.6,-.12],[.32,-.02]])sph(M(WH),i,[.09,.04,.08],[x,.13,z]);i.scale.setScalar(.8);i.position.x=-.62;return g};const SL=[mkSl(),mkSl()];
// Leute
const hero=mkMan({shirt:YE,trim:BL,pants:S1,hair:S1,shoe:0xffffff,bun:1}),mate=mkMan({shirt:BL,trim:BL,pants:BD,hair:S2,shoe:0xffffff});hero.cap.visible=mate.cap.visible=false;for(const m of[hero,mate]){m.ap.children[0].material=M(WH);m.ap.children[0].castShadow=true}
const DU=[];for(let i=0;i<70;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const hopTo=(a,b,k,h)=>{k=cl(k);const p=a.clone().lerp(b,k);p.y+=h*4*k*(1-k);return p};
const CEIL=[new THREE.Plane(v(0,-1,0),3.68)];for(const g of[WG,FL.l,B3.l])g.traverse(o=>{if(o.material)o.material.clippingPlanes=CEIL});
function pose(t){
 const bl=Math.abs((t%2.7)-1.25)<.06,job=t>=JOB;HOME.visible=!job;SHOP.visible=job;hero.ap.visible=job;
 // Pizzaschachtel
 PB.visible=PL.visible=!job;{const k=cl((t-LID)/.75),sh=ss(2.0,2.2,t)*(1-ss(3.15,3.3,t)),w=Math.sin(t*34)*.09*sh;PB.position.set(-.3+.45*sh+w*.7,TY+.62*sh+.05*Math.abs(Math.sin(t*34))*sh,.85-.35*sh);PB.rotation.set(2.05*sh,0,w);
  const jit=t<LID?Math.max(0,Math.sin((t-.12)*30))*.03:0;PL.position.copy(hopTo(v(-.3,TY+.3+jit,.85),v(1.5,.72,1.85),k,1.15));PL.rotation.set(k*1.35,k*.5,-k*Math.PI*2);
  CR.visible=t>2.5&&t<3.5;const c=cl((t-2.5)/.3);CR.position.set(.15,Math.max(TY+.05,TY+.55-.5*c*c),.75)}
 // Pilz
 let mp,mr=0,ms=1,mo={mouth:1,ly:.3,up:.4,blink:bl?.1:1},aL=.35,aR=-.35,sq=0;const seat=v(-1.32,TY,1.15),inb=v(-.3,TY+.06,.9);
 if(!job){const k=(t-LID-.08)/.3;ms=t<LID+.08?.01:Math.max(.01,back(k));mp=inb.clone();if(t>.8&&t<HOP){aR=-(2.5+.45*Math.sin(t*17));mr=.06*Math.sin(t*8.5)}
  if(t>=HOP){mp=hopTo(inb,seat,(t-HOP)/.32,.55);sq=bump(t,HOP+.32)*.25;mr=0;mo={mouth:.12,lx:.9,ly:.4,up:.3,blink:bl?.1:1};if(t>2.75){const s=ss(2.75,2.95,t)*(1-ss(3.3,3.45,t));aR=mix(-.35,-1.7,s);aL=-aR;mo={mouth:-.2,lx:.3,ly:.1,up:.6*s,blink:1};sq=-.06*s}}}
 else{if(t>ASK)seat.copy(hopTo(v(-1.32,TY,1.15),v(-1.5,TY,1.4),(t-ASK-.05)/.3,.3));mp=seat;const h=[[M1,.5],[M2,.6],[LAND,1]].reduce((s,[a,q])=>s+(t>a&&t<a+.35?q*Math.sin((t-a)/.35*Math.PI):0),0);mp=seat.clone().add(v(0,h*.22,0));mo={mouth:t<M1?.6:-.12,lx:.8,ly:t<M1?.3:.5,up:h>0?.8:.2,oh:h>0?.8:0,blink:bl?.1:1};
  if(tw(t,LAND+.1,ASK))mo={mouth:-.05,lx:.85,ly:.55,up:.1,blink:tw(t,7.55,7.63)?.1:1};
  if(t>=ASK){mo={mouth:1,lx:.8,ly:.3,up:.4,blink:bl?.1:1};if(t>OPEN){mo.oh=t<OPEN+.5?.9:0;const j=Math.abs(Math.sin((t-OPEN)*9));if(t<LEAP)mp=seat.clone().add(v(0,j*.12,0)),aR=-2.3,aL=2.3}}
  if(t>=LEAP){const top=v(0,TY+.42,.78);mp=hopTo(seat,top,(t-LEAP)/.5,1.75);mr=-Math.PI*2*eio(cl((t-LEAP)/.5));sq=bump(t,JOIN)*.3;aR=-(2.4+.35*Math.sin(t*8));aL=2.4+.35*Math.sin(t*8+1);mo={mouth:1,lx:.0,ly:.1,up:.5,blink:bl?.1:1}}}
 MU.position.copy(mp);MU.rotation.set(0,job&&t<LEAP?.45:!job&&t>HOP?.35:0,mr);MU.scale.set(ms*1.2*(1+sq*.4),ms*1.2*(1-sq+.015*Math.sin(t*5)),ms*1.2);MF(mo);MA[0].rotation.z=-aL;MA[1].rotation.z=-aR;MC.rotation.z=.05*Math.sin(t*4);
 // Kartons mit Mopp
 [[B1,JOB-.02,M1,M2-.12],[B2,M2-.35,M2,M3-.12],[B3,M3-.35,M3,7.72]].forEach(([b,a,o,z],i)=>{const on=t>=a&&t<z+.2;b.g.visible=on;b.l.visible=t>=a&&t<o+1.0;if(!b.l.visible&&!on)return;const land=i?cl((t-a)/.22):cl((t-JOB+.1)/.2),y=TY+(1-land*land)*2.4,out=ss(z,z+.2,t),s=1-bump(t,a+.22)*.1+(t<o?.05*Math.max(0,Math.sin((o-t)*28))*tw(t,o-.35,o):0);
  b.g.position.set((i%2?1:-1)*out*3.2,y,.85);b.g.scale.set(1+(1-s)*.6,s,1);const k=(t-o)/.8;if(k<0){b.l.position.set(0,y+(b.h+.07)*s,.85);b.l.rotation.set(0,0,0)}else{b.l.position.set((i%2?-1:1)*k*2.9,y+b.h+3.3*k-3.6*k*k,.85+.4*k);b.l.rotation.set(k*2,0,(i%2?1:-1)*k*6)}});
 [[Q1,M1,M2-.2,v(-1.62,2.0,-.62),.12,.95],[Q2,M2,M3-.2,v(1.6,2.4,-.62),-.1,1.2]].forEach(([q,a,g,r,z,s],i)=>{q.visible=t>=a;if(t<a)return;const k=(t-a)/.4,up=v(i?.8:-.68,TY+.45+1.15*back(k)*(i?1.08:1),.75);const m=cl((t-g)/.32);let rr=r;if(t>8)rr=v(-1.72,r.y,-.72);if(i&&t>7.85){rr=r.clone().lerp(v(-1.42,2.4,-.95),eio(cl((t-7.85)/.4)))}q.position.copy(t<g?up:hopTo(up,rr,eio(m),.35));q.rotation.z=t<g?(i?-.32:.32)+Math.exp(-(t-a)*5)*Math.sin((t-a)*24)*.25:mix(i?-.32:.32,z,m)+bump(t,g+.32)*.1;});
 // Hauptperson
 const mv=eio(cl((t-7.95)/.42)),hx=mix(0,-1.1,mv);let P={sit:0,hip:1.95+.02*Math.sin(t*3),FL:[-.3,.2,.1],FR:[.3,.2,.1],hl:[-.95,2.0,1.0],hr:[.95,2.0,1.0],head:[.12,0,0],lean:0,roll:0,hit:0,f:{mouth:.5,lx:0,ly:-.2,up:.4,blink:bl?.1:1}},ry=0;
 if(!job){if(t<LID){const r=.12*Math.sin(t*22);P.hl=[-.2+r,2.7,1.25];P.hr=[.2-r,2.75,1.25];P.f={mouth:1,ly:-.6,lx:0,up:.6}}
  else if(t<.95){P.hl=[-1.0,3.3,.9];P.hr=[1.0,3.3,.9];P.head=[-.05,0,0];P.f={mouth:1,ly:-.3,up:.8,big:1.1}}
  else if(t<HOP){const k=ss(.95,1.25,t);P.hl=[-1.0,mix(3.3,2.0,k),.95];P.hr=[1.0,mix(3.3,2.0,k),.95];P.head=[.22,0,.1*k];P.f={mouth:mix(1,-.5,k),ly:-.8,up:mix(.8,.1,k),brow:-.1,blink:tw(t,1.45,1.53)?.1:1}}
  else if(t<3.3){const s=ss(HOP+.05,2.15,t),w=Math.sin(t*34)*.12*s;P.hl=[mix(-1.0,-.98,s)+w,mix(2.0,2.95,s),mix(.95,1.2,s)];P.hr=[mix(1.0,1.2,s)+w,mix(2.0,2.95,s),mix(.95,1.2,s)];P.head=[.2,.0,.08*Math.sin(t*17)];P.f={mouth:-.6,ly:-.7,up:0,brow:.25,blink:bl?.1:.8}}
  else{P.hl=[-1.0,2.0,.95];P.hr=[1.0,2.0,.95];P.head=[.1,-.5,0];P.f={mouth:-.4,lx:-.7,ly:-.5,up:.1,brow:-.1}}}
 else if(t<ASK){P.hit=(bump(t,JOB+.1)*.15+bump(t,LAND)*.75);
  const hap=(a)=>{P.hl=[-1.15,3.2+.1*Math.sin(t*14),.8];P.hr=[1.15,3.2+.1*Math.sin(t*14+1),.8];P.head=[.05,0,0];P.f={mouth:1,ly:-.4,up:.7,big:1.08}};
  if(t<M1+.2)hap();else if(t<M2-.3){P.head=[.0,-.1,.1];P.f={mouth:-.05,lx:-.1,ly:.35,up:.5,blink:bl?.1:1}}else if(t<M2+.15){P.f={mouth:.5,ly:-.4,up:.5}}else if(t<M3-.3){P.head=[.0,.1,-.1];P.f={mouth:-.5,lx:.1,ly:.4,up:.1,brow:-.1,blink:.75}}
  else if(t<M3+.1){P.f={mouth:-.15,ly:-.4,up:.1,blink:.7,brow:0}}else if(t<LAND){const k=ss(M3+.1,M3+.3,t);P.head=[-.3*k,0,0];P.f={mouth:-.1,oh:.7,ly:.9*k,up:.8,big:1.1}}
  else{P.hl=[-.95,2.0,1];P.head=[.08,0,0];P.f={mouth:-.35,ly:0,lx:0,up:.0,blink:.6,brow:0};if(tw(t,BLOW,BLOW+.22)){P.f.oh=1;P.f.ly=.6}const h=ss(7.42,7.56,t);P.head=[.08+.06*h,-.42*h,0];P.f.lx=-.8*h;if(h>.5){P.f.ly=-.4;P.f.blink=tw(t,7.62,7.68)?.1:.62}}}
 else{ry=.42*mv;P.head=[0,.35*mv,0];const pt=ss(ASK,ASK+.15,t)*(1-ss(8.75,8.95,t));P.hr=[mix(.95,.75,pt),mix(2.0,3.95,pt),1.0];P.hl=[-.9,2.0,.95];P.f={mouth:.5,oh:t<8.75?.3+.6*Math.abs(Math.sin(t*10.5)):0,lx:.6,ly:.1,up:.5,blink:bl?.1:1};
  if(mv>0&&mv<1){P.FL=[-.3,.2+.25*Math.max(0,Math.sin(t*30)),.1];P.FR=[.3,.2+.25*Math.max(0,-Math.sin(t*30)),.1]}
  if(t>=OPEN){const u=ss(OPEN,OPEN+.2,t)*(1-ss(10.75,11.0,t));P.hl=[mix(-.9,-1.0,u),mix(2.0,3.75+.1*Math.sin(t*11),u),.7];P.hr=[mix(.8,.9,u),mix(2.0,3.75+.1*Math.sin(t*11+1),u),.9];P.head=[-.05,.3,.05*Math.sin(t*6)];P.f={mouth:1,oh:t<OPEN+.45?.9:0,lx:.6,ly:.2,up:.8,big:1.06,blink:bl?.1:1};P.hip+=.05*Math.abs(Math.sin(t*9))*u}
  if(t>10.9){const e=ss(EAT,EAT+.4,t),b=ss(12.5,12.8,t)*(1-ss(13.5,13.8,t));P.f={mouth:1,lx:.7,ly:.1,up:.5,blink:b>.5?.15:bl?.1:1};P.hr=[.8,2.0,1.0];P.hl=[mix(-.95,mix(-1.05,-.8,b),e),mix(2.0,mix(3.2,3.6,b),e),mix(.8,mix(1.15,1.25,b),e)];P.head=[.03,.25,.05*Math.sin(t*5)];ry=mix(.42,.3,e)}}
 hero.g.position.set(job?hx:.28*(1-0),0,-.55);hero.g.rotation.y=ry;hero.set(P);
 // Kollege
 mate.g.visible=t>7.9;const ar=eo((t-7.9)/.5),mxx=mix(3.3,1.02,ar);let R={sit:0,hip:1.95+.02*Math.sin(t*3+1),FL:[-.3,.2+.25*Math.max(0,Math.sin(t*28))*(1-ar),.1],FR:[.3,.2+.25*Math.max(0,-Math.sin(t*28))*(1-ar),.1],hl:[-.9,2.0,.95],hr:[.9,2.0,.95],head:[.05,-.35,0],lean:0,roll:0,hit:bump(t,DROP)*.12,f:{mouth:1,lx:-.7,ly:.0,up:.4,blink:Math.abs((t%3.1)-.7)<.06?.1:1}};
 if(t<DROP+.05){R.hl=[-1.1,2.75,1.15];R.hr=[.5,2.75,1.25]}else if(t<OPEN){R.head=[.1+.12*Math.sin((t-DROP)*16),-.35,0]}else{const u=ss(OPEN-.05,OPEN+.12,t)*(1-ss(9.9,10.2,t));R.hl=[mix(-.9,-.75,u),mix(2.0,3.5,u),1.0];R.hr=[mix(.9,1.2,u),mix(2.0,3.5,u),.7];if(t>9.3&&t<10.6)R.f.oh=.3+.5*Math.abs(Math.sin(t*9.5));if(t>EAT+.25){const e=ss(EAT+.25,EAT+.6,t);R.hr=[mix(.9,1.05,e),mix(2.0,3.2+.12*Math.sin(t*4),e),mix(.95,1.15,e)];R.head[2]=.05*Math.sin(t*5+2)}}
 mate.g.position.set(mxx,0,-.55);mate.g.rotation.y=-.35;mate.set(R);
 // Karton klappt auf
 FB.visible=t>7.9;WL.fl.visible=t>=OPEN;const dk=ss(DROP-.12,DROP,t);FB.position.set(mix(Math.max(0,mxx-1.02)+0,0,dk),TY+(1-dk)*.42,.82);FB.scale.y=1-bump(t,DROP)*.08;WL[0].scale.y=mix(1,.45,ss(11.2,11.9,t));const ok=(d)=>{const k=cl((t-OPEN-d)/.38);return 1-Math.pow(1-k,2)+(k>=1?.0:0)};WL.forEach((q,i)=>{q.rotation.x=(i==0?Math.PI*.985:Math.PI/2)*ok([0,.05,.03,.03][i])+(t>OPEN+.38?bump(t,OPEN+.38)*.12*(i?-1:-1):0)});
 {const k=(t-OPEN)/.8;FL.g.visible=false;FL.l.visible=t>7.9&&k<1.1;if(k<0){FL.l.position.set(FB.position.x,FB.position.y+(FH+.07)*FB.scale.y,.82);FL.l.rotation.set(0,0,0)}else{FL.l.position.set(1.5*k,TY+FH+5*k,.82-1.0*k);FL.l.rotation.set(-k*2.5,0,-k*2)}}
 // Pizza
 PZ.visible=t>=OPEN-.02;PZ.position.set(0,TY,.78);PZ.scale.set(.9,1,.9);const e0=OPEN+.12;LAY.forEach((g,i)=>{const a=back((t-e0-i*.09)/.5)*.38,b=ss(JOIN-.14,JOIN,t);const yb=[.1,.19,.24,.26][i],up=[.12,.42,.72,.98][i];g.position.y=yb+up*(a/.38)*(1-b)+.02*Math.sin(t*4+i)*(1-b)*tw(t,e0+.6,99);g.rotation.y=(1-ss(9.0,JOIN-.1,t))*(i%2?1:-1)*1.6;g.scale.setScalar(ss(OPEN-.02,OPEN+.2,t)*.35+.65);g.scale.y*=1-bump(t,JOIN)*.3});
 const tk=[t>=EAT,t>=EAT+.25];TAKE.forEach((l,i)=>l.forEach(q=>q.visible=!tk[i]));
 [hero.HL,mate.HR].forEach((h,i)=>{const s=SL[i];s.visible=tk[i];const p=v(0,0,0);h.getWorldPosition(p);s.position.copy(p).add(v(0,.1,.08));const e=ss(EAT+i*.25,EAT+.3+i*.25,t);s.rotation.set(.75,i?mix(0,.4,e):mix(Math.PI,Math.PI-.4,e),0);s.scale.setScalar(.85)});
 // Riesenmopp
 WG.visible=t>=M3&&t<9.0;hero.g.updateMatrixWorld();const top=v(0,.8,0);hero.head.localToWorld(top);const wq=new THREE.Quaternion();hero.head.getWorldQuaternion(wq);
 if(t<LAND){const k=(t-M3);WG.position.set(0,k<.3?TY+.6+k*16:Math.max(top.y+.06,top.y+.06+(LAND-t)*9),k<.3?.75:top.z);WG.rotation.set(0,k*9,k<.3?Math.PI:0)}
 else if(t<ASK){WG.position.copy(top).add(v(0,.06,0));WG.quaternion.copy(wq);WG.scale.set(1+bump(t,LAND)*.25,1-bump(t,LAND)*.25,1+bump(t,LAND)*.25)}
 else{const k=t-ASK;WG.position.set(top.x*.2-4.2*k,2.9+1.3*k-3*k*k,-.55+1.2*k);WG.rotation.set(0,0,k*7);WG.scale.setScalar(1)}
 const lf=t>=BLOW?back((t-BLOW)/.25):0,sw=t>LAND?Math.exp(-(t-LAND)*3.2)*Math.sin((t-LAND)*17)*.35:t>M3?.6:0;WS.forEach(({q,a})=>{const f=Math.max(0,Math.sin(a));const side=Math.cos(a);const w=f>.62;q.scale.y=w?.62:1;q.rotation.x=-.12-sw*.6+(w?-1.95*lf*(1-Math.abs(side)*.15):0);q.rotation.z=(w?0:0)})}
const KA=[[0,300,-.02,1640],[1.2,304,-.02,1645],[1.9,308,-.05,1650],[3.5,314,-.08,1660],[3.55,284,0,1620],[6.6,290,0,1624],[7.0,292,0,1632],[7.75,326,-.14,1720],[8.1,280,0,1610],[9.3,280,0,1610],[11.0,274,0,1596],[12.0,236,0,1398],[15.2,239,0,1402]];
function camAt(t){let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const a=KA[i-1],b=KA[i],k=cl((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>mix(a[j],b[j],eio(k)))}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);const im=[[LID,.04],[JOB+.1,.07],[M1,.04],[M2,.05],[M3,.05],[LAND,.13],[DROP,.05],[OPEN,.08],[JOIN,.09]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im,pt=.2,yw=.03*Math.sin(t*.6);
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.3);cam.lookAt(cx+sx,cy+sy,.3);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,Z,n,s,up=0,dur=.6)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),Z+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.13*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(LID,-.3,TY+.3,.9,7,.8,1);puff(JOB+.1,0,TY,1.2,9,1.0);puff(M1,0,TY+.7,.9,7,.8,1);puff(M2,0,TY+.8,.9,7,.9,1);puff(M3,0,TY+.9,.9,8,1,1);puff(LAND,0,2.75,-.3,12,1.1,1);puff(DROP,0,TY,1.3,8,1.3);puff(JOIN,0,TY+.25,.9,12,1.15);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.55,['Pizza bestellt.','Einen Pilz bekommen.'],92],[3.55,7.66,['«Abwechslung»,','stand im Inserat.'],108],[7.74,11.65,['«Wie sieht ein','normaler Tag aus?»'],100],[11.7,99,['Frag heute','jemanden von dort.'],104]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,334+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const k=t>12.2?back((t-12.2)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.txt=t=>{x.globalAlpha=1;x.fillStyle=NB;x.fillRect(0,0,W,H);draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
