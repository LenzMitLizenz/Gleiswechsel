import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t145 Jede Woche neu. Szene als draw(t). Technik (limb, face, Staub) von t140/t143/t144, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.5;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CR=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const SW=4.2,G=9.35,HOP=9.6,LAND=10.1,CAP=6.95,STARE=7.75,ASK=8.25;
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
function mkMan(o){const g=new THREE.Group();scene.add(g);g.scale.setScalar(.68);const SK=M(AP,{emissive:AP,emissiveIntensity:.12}),SH=M(o.shirt),PA=M(o.pants),HA=M(o.hair),SO=M(o.shoe);
 const ll=limb(.27,PA,.25,g),lr=limb(.27,PA,.25,g),al=limb(.2,SH,.18,g),ar=limb(.2,SH,.18,g),sl=sph(SO,g,[.29,.2,.46],[0,0,0]),sr=sph(SO,g,[.29,.2,.46],[0,0,0]),HL=sph(SK,g,[.25,.25,.25],[0,0,0]),HR=sph(SK,g,[.25,.25,.25],[0,0,0]);
 const tor=new THREE.Group();g.add(tor);const b=mesh(new THREE.CapsuleGeometry(.6,.75,10,28),SH,tor);b.position.y=.78;sph(PA,tor,[.64,.46,.63],[0,.24,0]);const apr=new THREE.Group();tor.add(apr);{const a=mesh(new THREE.CylinderGeometry(.625,.7,1.1,40,1,true,-.85,1.7),M(o.apron,{side:THREE.DoubleSide}),apr);a.position.set(0,.5,.02);box(M(WH),apr,.5,.32,.06,0,.42,.7,.04)}
 const head=new THREE.Group();g.add(head);sph(SK,head,[.74,.76,.72],[0,0,0]);for(const s of[-1,1])sph(SK,head,[.12,.17,.14],[s*.73,-.05,0]);sph(SK,head,[.12,.11,.13],[0,-.12,.72]);
 {const c=mesh(new THREE.SphereGeometry(.8,36,20,0,7,0,1.2),HA,head);c.rotation.x=-.45;c.position.y=.03;if(o.bun){sph(HA,head,[.3,.28,.3],[0,o.cap?.1:.92,o.cap?-.85:-.3]);sph(HA,head,[.2,.42,.2],[0,-.3,-.72])}else if(!o.cap)for(const[x,r]of[[-.25,.2],[.05,.26],[.32,.18]])sph(HA,head,[r,r*.8,r],[x,.72,.2]);}
 const f=face(head,.63,.26,.17);
 
 const cap=new THREE.Group();head.add(cap);if(o.cap){const cm=M(YE);const c=mesh(new THREE.SphereGeometry(.85,36,18,0,7,0,1.25),cm,cap);c.position.y=.1;c.rotation.x=-.12;const r=sph(cm,cap,[.5,.06,.42],[0,.34,.82]);r.rotation.x=.12}
 return{g,head,HL,HR,cap,ap:apr,set(p){const hip=v(0,p.hip-(p.hit||0)*.35,p.hz||0),FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);const kb=v(0,p.sit*1.2,1);
  ll.set(hip.clone().add(v(-.27,.02,0)),FL.clone().add(v(0,.18,-.1)),.84,.8,kb);lr.set(hip.clone().add(v(.27,.02,0)),FR.clone().add(v(0,.18,-.1)),.84,.8,kb);const lean=p.lean||0,roll=p.roll||0;tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,roll);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(roll),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62-(p.hit||0)*.15).add(v(0,0,.06));head.rotation.set(...p.head);const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.78,.78,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.78,.78,v(1,-.7,-.3)));f(p.f)}}}
const mixP=(a,b,k)=>{const o={};for(const q in a){o[q]=q=='f'?(k<.5?a.f:b.f):Array.isArray(a[q])?a[q].map((x,i)=>mix(x,b[q][i],k)):mix(a[q],b[q],k)}return o};

// Bühne: Raum über die ganze Breite
const WM=M(CR,{roughness:.95});WM.color.multiplyScalar(.8);box(WM,scene,16,5.15,.2,0,5.15/2-.1,-1.9);box(M(WH),scene,16,.24,4.3,0,-.12,.15);box(M(AP),scene,16,.22,.08,0,.12,-1.78);
// Privat: Bild, Lampe. Job: Markise und Tafel
const PRI=new THREE.Group(),JOB=new THREE.Group();scene.add(PRI,JOB);
{const g=new THREE.Group();PRI.add(g);g.position.set(-1.75,3.55,-1.75);box(M(BL),g,1.5,1.2,.1,0,0,0);box(M(WH),g,1.28,.98,.1,0,0,.03);sph(M(YE),g,[.22,.22,.05],[.25,.18,.08]);const m=mesh(new THREE.ConeGeometry(.42,.6,4),M(S3),g);m.scale.z=.1;m.position.set(-.18,-.16,.09);
 const l=new THREE.Group();PRI.add(l);l.position.set(1.55,0,-.9);box(M(S2),l,.03,1.2,.03,0,4.9,0,.01);const c=mesh(new THREE.ConeGeometry(.5,.42,36,1,true),M(BL,{side:2}),l);c.position.y=4.2;sph(new THREE.MeshBasicMaterial({color:0xfff2c4}),l,[.16,.16,.16],[0,4.02,0])}
{for(let i=0;i<22;i++){const o=box(M(i%2?WH:BL),JOB,.6,.75,.9,-5.7+i*.6,4.62,-1.35,.08);o.rotation.x=.35}
 const g=new THREE.Group();JOB.add(g);g.position.set(-1.5,3.2,-1.72);box(M(AP),g,1.6,1.3,.08,0,0,0);box(M(NB),g,1.42,1.12,.08,0,0,.02);for(let i=0;i<3;i++){box(M(WH),g,.55,.07,.04,-.3,.26-i*.27,.08,.02);box(M(YE),g,.2,.07,.04,.45,.26-i*.27,.08,.02)}}
// Theke, Maschine, Tasse
const CTB=M(AP),CTT=M(WH),CT=new THREE.Group();scene.add(CT);CT.position.set(.62,0,.35);box(CTB,CT,3.1,1.12,.85,0,.56,0,.08);box(CTT,CT,3.3,.14,1.0,0,1.17,0,.06);for(let i=0;i<4;i++)box(CTB,CT,.62,.8,.06,-1.14+i*.76,.56,.44,.03);
const MC=new THREE.Group();scene.add(MC);MC.position.set(1.56,1.24,.3);{const m=M(YE);box(m,MC,1.05,.3,.75,0,.15,0,.08);box(m,MC,1.05,.62,.4,0,.55,-.17,.08);box(m,MC,1.1,.32,.8,0,.98,0,.1);box(M(S2),MC,.3,.14,.24,0,.77,.14,.04);box(M(S2),MC,.62,.05,.5,0,.31,.06,.02);for(const q of[-.3,0,.3])sph(M(q?WH:BL),MC,[.075,.075,.05],[q,.98,.41])}
const cup=new THREE.Group();scene.add(cup);{const c=mesh(new THREE.CylinderGeometry(.15,.11,.22,30),M(WH),cup);c.position.y=.11;const h=mesh(new THREE.TorusGeometry(.07,.022,8,20),M(WH),cup);h.position.set(.17,.12,0)}
// Pflanze auf Hocker
const PL=new THREE.Group();scene.add(PL);PL.position.set(2.7,0,.75);{const st=M(AP);const s=mesh(new THREE.CylinderGeometry(.42,.42,.12,36),st,PL);s.position.y=.86;for(const[x,z]of[[-.24,.2],[.24,.2],[0,-.26]]){const l=mesh(new THREE.CylinderGeometry(.05,.05,.82,12),st,PL);l.position.set(x,.42,z);}}
const LV=new THREE.Group();PL.add(LV);{const p=mesh(new THREE.CylinderGeometry(.36,.27,.5,36),M(WH),LV);p.position.y=1.17;const r=mesh(new THREE.CylinderGeometry(.4,.4,.1,36),M(WH),LV);r.position.y=1.4}
const LF=[];for(let i=0;i<9;i++){const g=new THREE.Group();LV.add(g);g.position.y=1.42;const l=sph(M(i%2?BL:BD),g,[.15,.52,.05],[0,.5,0]);const a=i/8*Math.PI*2;g.userData=[a,i==8?0:.32+.12*(i%3)];LF.push(g)}
const PC=new THREE.Group();scene.add(PC);{const cm=M(YE);const c=mesh(new THREE.SphereGeometry(.58,36,18,0,7,0,1.25),cm,PC);const r=sph(cm,PC,[.34,.045,.29],[0,.15,.56]);r.rotation.x=.12}
const hero=mkMan({shirt:BL,apron:BD,pants:S1,hair:S1,shoe:0xffffff});
const NEW=[{shirt:YE,pants:S1,hair:S2,k:[-9,-8,1.1,2.1]},{shirt:0xffffff,pants:BD,hair:S1,bun:1,k:[1.05,1.8,2.5,3.3]},{shirt:S3,pants:S1,hair:0xffffff,k:[2.55,3.2,3.75,4.4]},{shirt:0xffffff,pants:S1,hair:S1,cap:1,k:[4.35,4.9,5.3,5.95]},{shirt:YE,pants:BD,hair:S2,cap:1,k:[5.1,5.55,5.85,6.4]},{shirt:0xffffff,pants:S2,hair:S1,cap:1,k:[5.75,6.1,6.3,6.85]},{shirt:0xffffff,pants:BD,hair:S1,cap:1,bun:1,k:[7.95,8.6,99,99]}].map(o=>({...o,m:mkMan({apron:o.cap?BL:0xffffff,shoe:S1,...o})}));NEW.forEach(o=>{o.m.ap.visible=!!o.cap});hero.cap.visible=false;
const DU=[];for(let i=0;i<40;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const X0=-1.72;
function pose(t){
 const bl=Math.abs((t%3.1)-1.2)<.06;
 // Umbau
 const d=back((t-SW)/.38),u=ss(SW-.25,SW,t);PRI.position.y=u*3.4;PRI.visible=t<SW;JOB.position.y=(1-d)*2.2;JOB.visible=t>SW;hero.ap.scale.setScalar(t<SW?.001:Math.max(.001,d));
 // Neue
 let act=null;NEW.forEach((o,i)=>{const[a,b,c,e]=o.k,vis=t>a&&t<e+.05;o.m.g.visible=vis;if(!vis)return;let x,z=.55,ry,P;const std={sit:0,hip:1.95+.02*Math.sin(t*4+i),FL:[-.38,.2,.12],FR:[.38,.2,.12],hl:[-.85,1.5,.35],hr:[.85,1.5,.35],head:[0,0,0],lean:0,roll:0,hit:0,f:{mouth:.85,lx:.4,ly:.2,up:.3,blink:bl?.1:1}};
  const walk=(k,n)=>{const ph=k*Math.PI*n;return{...std,hip:1.9+.07*Math.abs(Math.sin(ph)),lean:.12,FL:[-.3,.2+.28*Math.max(0,Math.cos(ph)),.1+.62*Math.sin(ph)],FR:[.3,.2+.28*Math.max(0,-Math.cos(ph)),.1-.62*Math.sin(ph)],hl:[-.8,1.6,.25-.6*Math.sin(ph)],hr:[.8,1.6,.25+.6*Math.sin(ph)]}};
  if(t<b){const k=cl((t-a)/(b-a));x=mix(-4.0,X0,1-Math.pow(1-k,1.6));ry=1.05;P=mixP(walk(k,3.2),std,ss(.85,1,k));if(o.cap&&i==6)P.f={mouth:.6,lx:.4,ly:.1,up:.4}}
  else if(t<c){act=[o,i,cl((t-b)/(c-b))];x=X0;ry=mix(1.05,.6,ss(b,b+.15,t));P={...std};const nod=Math.max(0,Math.sin((t-b)*13));P.head=[.18*nod,.45,0];P.f={mouth:.75,lx:.6,ly:.0,up:.5,blink:bl?.1:1};
   if(i==6){const q=t-ASK,on=q>.5&&t<G,yes=ss(G-.05,G+.1,t);P.head=[t<G?0:.22*Math.max(0,Math.sin((t-G)*18))*(t<G+.45?1:0),.45,on?.12:0];P.f=t<ASK+.2?P.f:t<G?{oh:.5,big:1.15,lx:.35,ly:t<G-.45?.5:-.85,up:.8}:{mouth:1,lx:.45,ly:.2,up:.6,blink:1};if(on&&t<G)P.hr=[.35,2.75,1.0]}}
  else{const k=cl((t-c)/(e-c));x=mix(X0,4.2,Math.pow(k,1.25));z=mix(.55,1.55,ss(0,.35,k));ry=mix(.6,1.45,ss(0,.2,k));P=mixP(std,walk(k,5.2),ss(0,.15,k));if(i==5&&t<CAP-.2){P.hl=[-.2,4.2,.6]}}
  if(i==6&&t>HOP-.15){const k=cl((t-HOP)/(LAND-HOP));if(t<HOP)P.hip=mix(1.95,1.6,ss(HOP-.15,HOP,t));else{x=mix(X0,-.68,k);z=mix(.55,-.6,k);const gy=Math.sin(Math.PI*k)*1.9;ry=.6*(1-k)+(.35)*k;P={...std,hip:1.95+.03*Math.sin(t*7),hit:bump(t,LAND)*.6,head:[0,.2,.05*Math.sin(t*3)],f:{mouth:1,lx:.4,ly:.1,up:.4,blink:bl?.1:1}};
    const hf=ss(10.45,10.65,t)*(1-ss(10.95,11.2,t)),wv=ss(11.4,11.7,t);P.hr=[mix(.85,1.02,hf),mix(1.9,3.35,hf),mix(.7,.6,hf)];P.hl=[mix(-.85,-1.1,wv),mix(1.9,3.5+.12*Math.sin(t*9)*(1-ss(13,13.6,t)),wv),.6];if(k<1){P.hl=[-1.1,3.6,.3];P.hr=[1.1,3.6,.3];P.FL=[-.38,.75,.5];P.FR=[.38,.75,.5]}o.m.g.position.set(x,gy,z);o.m.g.rotation.y=ry;o.m.set(P);return}}
  o.m.cap.visible=!!o.cap&&!(i==5&&t>=CAP-.55);o.m.g.position.set(x,0,z);o.m.g.rotation.y=ry;o.m.set(P)});
 // Hauptperson hinter der Theke: erklärt, wird schneller und müder
 const tir=cl(t/7),H0={sit:0,hip:1.95+.02*Math.sin(t*3),FL:[-.38,.2,.1],FR:[.38,.2,.1],hl:[-.8,1.95,.75],hr:[.85,1.95,.75],head:[.02,-.5,0],lean:0,roll:0,hit:0,f:{mouth:.6-tir*.75,lx:-.6,ly:.1,brow:-.35*tir,up:.2,blink:bl?.1:1-.3*tir}};let P=H0;
 const talk=(w,to,sgn)=>{const m=Math.sin(w)>0;return{...H0,head:m?[.1,.65,.05]:[.04,to,-.05],hr:m?[1.42,2.35+.35*Math.max(0,Math.sin(w*2)),.95]:[1.25,2.75,.75],hl:m?[-.8,1.95,.75]:[-.95,2.9,.75],f:{oh:.35+.75*Math.abs(Math.sin(w*2.6)),lx:m?.6:.6*sgn,ly:m?.3:.05,up:.35,brow:-.3*tir,blink:bl?.1:1}}};
 if(act&&act[1]<6){const sp=[7.5,9,11,13,16,19][act[1]];P=talk((t-act[0].k[1])*sp*(act[1]?1:.85)+.6,-.6,-1);if(act[1]==0)P=talk(t*6+.6,-.6,-1)}
 if(t>=CAP&&t<STARE){P=talk((t-CAP)*9+.5,.95,1);P.f.lx=.7}
 if(t>=6.35&&t<CAP){const k=ss(6.35,6.7,t);P={...H0,head:[.02,mix(-.5,.85,k),0],f:{mouth:-.1,lx:.6,ly:-.1,up:.3,blink:.7,brow:-.3}}}
 if(t>=STARE&&t<ASK){const c=t-STARE;P={...H0,hr:[1.1,2.1,.9],head:c<.28?[.05,.95,0]:[.06,mix(.95,0,ss(.28,.4,c)),0],f:c<.28?{oh:.3,lx:.7,ly:-.1,up:.2}:{mouth:-.3,lx:0,ly:0,up:.1,brow:.0,blink:c>.42&&c<.48?.1:.8}}}
 if(t>=ASK){const as=ss(ASK,ASK+.2,t)*(1-ss(G-.1,G+.15,t)),hf=ss(10.45,10.65,t)*(1-ss(10.95,11.2,t));P={...H0,hl:[mix(-.8,-1.15,as),mix(1.95,3.0+.08*Math.sin(t*8),as),mix(.75,.9,as)],head:[.0,-.55,0],f:t<G?{oh:t<G-.35?.35+.5*Math.abs(Math.sin(t*11)):0,mouth:.4,lx:-.6,ly:.1,up:.45,brow:-.15}:{mouth:1,lx:-.5,ly:.05,up:.5,blink:bl?.1:1}};
  if(hf>0)P.hl=[mix(-.8,-.92,hf),mix(1.95,3.35,hf),.65];if(t>11.2){const wv=ss(11.4,11.7,t);P.head=[0,mix(-.55,.05,wv),.04*Math.sin(t*3)];P.f.lx=mix(-.5,0,wv);P.hr=[mix(.85,1.0,wv),mix(1.95,3.5+.12*Math.sin(t*8.3+1)*(1-ss(13,13.6,t)),wv),.6]}P.hit=bump(t,LAND)*.25}
 P.hit+=bump(t,SW+.1)*.3;hero.g.position.set(.5+(.08)*ss(HOP,LAND,t),0,-.6);hero.set(P);
 // Theke wird grün
 const g=ss(G,G+.18,t);CTB.color.set(AP).lerp(new THREE.Color(GR),g);CTB.emissive.set(GR);CTB.emissiveIntensity=.16*g;const cs=bump(t,G)*.07+bump(t,LAND)*.05;CT.scale.set(1+cs*.4,1-cs,1);
 const mb=[.35,1.95,3.35,5.0,5.65,6.2,7.2].reduce((s,q)=>s+bump(t,q)*.07,0);MC.scale.set(1+mb*.6,1-mb,1+mb*.6);MC.position.y=1.24-cs*1.2;cup.position.set(1.56,1.58-cs*1.2,.38);
 // Pflanze mit Mütze
 const w=.05*Math.sin(t*2.2)+bump(t,CAP)*.35+.12*Math.sin(t*9)*(t>11.4?1-ss(13,13.6,t):0),dr=ss(STARE,STARE+.4,t)*(1-ss(G,G+.3,t))*.4;LF.forEach(l=>{const[a,q]=l.userData;l.rotation.set(0,a,0);l.children[0].position.y=.5;l.rotation.order='YXZ';l.rotation.x=q+(q?dr:0)+w*Math.cos(a);l.rotation.z=w*Math.sin(a)});LV.scale.y=1-bump(t,CAP)*.2;
 PC.visible=t>=CAP-.55;const k=cl((t-CAP+.55)/.55),top=v(2.7+w*.8,2.16-bump(t,CAP)*.25-dr*.2,.75),fr=v(.7,3.25,1.4);PC.position.copy(fr.lerp(top,k)).add(v(0,Math.sin(Math.PI*k)*.85,0));PC.rotation.set(0,k*Math.PI*2-.35,k<1?0:.12-w)}
const KA=[[0,166,-.0,1500],[4.0,170,.0,1505],[6.6,170,.0,1505],[7.25,186,.95,1550],[8.2,190,1.0,1555],[8.7,172,-.02,1505],[10.9,174,-.02,1505],[11.9,138,.32,1262],[15.5,140,.32,1262]];
function camAt(t){let i=1;while(i<KA.length-1&&t>KA[i][0])i++;const a=KA[i-1],b=KA[i],k=cl((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>mix(a[j],b[j],i==1||i==2||i==4||i==6||i==8?k:eio(k)))}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);const im=[[SW+.12,.08],[CAP,.05],[G,.05],[LAND,.09]].reduce((s,[a,k])=>s+(t>a?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im,pt=.075,yw=.05*Math.sin(t*.45+.2)*(1-ss(11,12,t));
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*d+.3);cam.lookAt(cx+sx,cy+sy,.3);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,Z,n,s,up=0)=>{const a=(t-t0)/.6;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,r=eo(a)*s;o.visible=true;o.position.set(X+Math.cos(an)*r*(up?.5:1.3),Y+.08+Math.abs(Math.sin(an*2.3))*r*.45+up*a,Z+Math.sin(an)*r*.5);o.scale.setScalar(.13*s*(1-a)+.001)}};
 [.35,1.95,3.35,5.0,5.65,6.2,7.2].forEach((h,i)=>{if(t>=h&&t<h+.6){q=0;puff(h,1.56,2.35,.3,5,.8,.9)}});q=10;puff(LAND,-.68,1.25,.3,12,1.0);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.9,['Jede Woche neue','Mitbewohner?'],104],[4.25,7.72,['Im Job ist','das normal.'],112],[8.12,11.6,['«Was würde dich','hier halten?»'],108],[11.68,99,['Frag heute die','neue Person.'],112]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i==3?380:368)+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1412);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
