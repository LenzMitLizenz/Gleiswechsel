import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t146 Der Elefant im Raum. Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t145, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=14.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const G1=1.9,G2=3.3,G3=4.7,STILL=5.95,ASK=6.7,HAPPY=7.4,CRASH=7.85,CHEERS=10.9;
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

// Raum: Rückwand (heil / mit Loch), Seitenwände, Boden, draussen Grün
const WZ=-1.9,WHT=5.35,WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.82);
const ES=1.2; // Grösse des Lochs
function inEl(x,y){const e=(cx,cy,a,b)=>((x-cx)/a)**2+((y-cy)/b)**2<1;return e(0,1.55,1.28,1.2)||e(0,2.35,1.0,.95)||e(-1.45,2.45,.95,1.12)||e(1.45,2.45,.95,1.12)||(Math.abs(Math.abs(x)-.66)<.42&&y>.02&&y<1.4)||(y>3.1&&y<3.72&&Math.abs(x)<.62-(y-3.1)*.6)}
const wallG=h=>{const s=new THREE.Shape();s.moveTo(-3.2,0);s.lineTo(3.2,0);s.lineTo(3.2,WHT);s.lineTo(-3.2,WHT);s.lineTo(-3.2,0);if(h){const p=new THREE.Path(),n=420;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),q=Math.sin(a);let r=3.4;while(r>.2&&!inEl(c*r,1.75+q*r))r-=.02;const j=.03*Math.sin(i*.42)+.025*Math.sin(i*.19+1);const X=cl(c*(r+j)*ES,-2.9,2.9),Y=Math.max(.03,(1.75+q*(r+j))*ES);i?p.lineTo(X,Y):p.moveTo(X,Y)}p.closePath();s.holes.push(p)}
 return new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false})};
const EDGE=M(WH),wallA=mesh(wallG(0),[WM,EDGE]),wallB=mesh(wallG(1),[WM,EDGE]);wallA.position.z=wallB.position.z=WZ-.3;
box(M(WH),scene,6.7,.24,4.6,0,-.12,.1);const SKI=[box(M(AP),scene,6.4,.2,.08,0,.1,WZ+.04)];const skB=[-1,1].map(s=>box(M(AP),scene,.75,.2,.08,s*2.8,.1,WZ+.04));
for(const s of[-1,1]){box(WM,scene,.2,WHT,3.6,s*3.25,WHT/2,WZ+1.65)}
const OUT=new THREE.Group();scene.add(OUT);const gm=M(GR,{emissive:GR,emissiveIntensity:.42});{const b=new THREE.Mesh(new THREE.PlaneGeometry(8.2,5.1),new THREE.MeshBasicMaterial({color:GR}));b.position.set(0,2.45,-8);OUT.add(b);const f=mesh(new THREE.PlaneGeometry(6.6,5.8),gm,OUT);f.rotation.x=-Math.PI/2;f.position.set(0,-.02,-5.1)}
// Dienstplan, Uhr, Lampe, Infusionsständer
const PLAN=new THREE.Group();scene.add(PLAN);PLAN.position.set(-2.2,5.0,WZ+.06);{const g=new THREE.Group();PLAN.add(g);g.position.y=-.45;box(M(WH),g,1.25,.86,.08,0,0,0,.04);for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(M([BL,YE,S3,AP][(i*2+j*3)%4]),g,.2,.15,.05,-.42+i*.28,.24-j*.23,.05,.03)}
const CLK=new THREE.Group();scene.add(CLK);CLK.position.set(2.3,4.65,WZ+.08);{const c=mesh(new THREE.CylinderGeometry(.42,.42,.1,40),M(BD),CLK);c.rotation.x=Math.PI/2;const d=mesh(new THREE.CylinderGeometry(.35,.35,.12,40),M(WH),CLK);d.rotation.x=Math.PI/2}const HA1=new THREE.Group(),HA2=new THREE.Group();CLK.add(HA1,HA2);box(M(NB),HA1,.05,.27,.03,0,.12,.09,.01);box(M(NB),HA2,.05,.18,.03,0,.08,.09,.01);
const LAMP=new THREE.Group();scene.add(LAMP);{const c=mesh(new THREE.CylinderGeometry(.24,.62,.52,40,1,true),M(YE,{side:2,emissive:YE,emissiveIntensity:.15}),LAMP);c.position.y=.26;const k=sph(M(YE),LAMP,[.24,.07,.24],[0,.52,0])}const CAB=box(M(S2),scene,.035,1,.035,0,0,0,.01);
const INF=new THREE.Group();scene.add(INF);INF.position.set(1.75,0,-1.25);{const m=M(S3);box(m,INF,.06,3.2,.06,0,1.6,0,.02);box(m,INF,.7,.06,.06,0,3.15,0,.02);for(const a of[0,1,2]){const l=box(m,INF,.5,.06,.06,Math.cos(a*2.1)*.2,.08,Math.sin(a*2.1)*.2,.02);l.rotation.y=-a*2.1}box(M(WH),INF,.34,.52,.12,.3,2.78,0,.08);box(M(BL),INF,.24,.2,.13,.3,2.66,.01,.04)}
// Elefant, Ursprung am Boden, Blick nach vorn
const EL=new THREE.Group();scene.add(EL);const EM=M(BL),EA=M(AP,{emissive:AP,emissiveIntensity:.1}),ED=M(BD);const EB=new THREE.Group();EL.add(EB);sph(EM,EB,[1.22,1.12,1.25],[0,1.62,-.25]);
const LG=[];for(const[x,z]of[[-.62,.35],[.62,.35],[-.62,-.85],[.62,-.85]]){const g=new THREE.Group();EL.add(g);g.position.set(x,0,z);const c=mesh(new THREE.CylinderGeometry(.36,.4,1.1,30),EM,g);c.position.y=.57;const f=sph(EM,g,[.42,.2,.44],[0,.18,.03]);if(z>0)for(const q of[-.2,0,.2])sph(M(WH),g,[.09,.09,.05],[q,.14,.42-Math.abs(q)*.3]);LG.push(g)}
const EH=new THREE.Group();EL.add(EH);sph(EM,EH,[.95,.92,.85],[0,0,0]);const EAR=[-1,1].map(s=>{const g=new THREE.Group();EH.add(g);g.position.set(s*.72,.1,-.15);sph(EM,g,[.88,1.05,.15],[s*.68,0,0]);sph(EA,g,[.66,.8,.12],[s*.7,-.03,.08]);return g});for(const[x,r]of[[-.14,.15],[.05,.2],[.2,.13]])sph(ED,EH,[r*.7,r*1.5,r*.7],[x,.98,0]);
const EF=face(EH,.72,.4,.2,.2);const smL=[-1,1].map(s=>{const m=mesh(new THREE.TorusGeometry(.17,.035,8,20,Math.PI*.8),INK,EH);m.castShadow=false;m.position.set(s*.44,-.3,.72);return m});
const TR=[];for(let i=0;i<30;i++)TR.push(sph(EM,EH,[1,1,1],[0,0,0]));
const hero=mkMan({shirt:YE,trim:0xffffff,pants:S1,hair:S1,shoe:0xffffff,bun:1}),mate=mkMan({shirt:0xffffff,trim:BL,pants:BD,hair:S2,shoe:0xffffff,steth:1});hero.cap.visible=mate.cap.visible=false;
const mkCup=c=>{const g=new THREE.Group();scene.add(g);const a=mesh(new THREE.CylinderGeometry(.16,.13,.28,30),M(c),g),h=mesh(new THREE.TorusGeometry(.08,.026,8,20),M(c),g);h.position.set(.18,0,0);const k=mesh(new THREE.CylinderGeometry(.14,.14,.02,30),M(S1),g);k.position.y=.135;return g};const CU=[mkCup(BL),mkCup(AP)];
const DU=[];for(let i=0;i<70;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const DB=[];{const r=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5;return x-Math.floor(x)};for(let i=0;i<26;i++){const o=box(i%3?WM:EDGE,scene,.16+.26*r(i,1),.14+.2*r(i,2),.12+.1*r(i,3),0,0,0,.02);o.userData={a:r(i,4)*6.28,d:.4+r(i,5)*1.7,vx:(r(i,6)-.5)*3.4,vy:2+r(i,7)*3.6,vz:1.6+r(i,8)*2.9,w:(r(i,9)-.5)*12};DB.push(o)}}
const SZ=[.84,1.02,1.2,1.38];
const hopY=t=>{const k=cl((t-CRASH+.32)/.32);return t<CRASH?Math.sin(Math.PI*k)*.35:0};
function pose(t){
 const bl=Math.abs((t%2.9)-1.3)<.06,out=t>=CRASH;
 // Elefant
 const s=mix(mix(mix(SZ[0],SZ[1],back((t-G1)/.4)),SZ[2],back((t-G2)/.4)),SZ[3],back((t-G3)/.45));const k=cl((t-CRASH+.06)/.75),sc=mix(s,1.06,ss(CRASH-.05,CRASH+.5,t));
 const jel=[G1,G2,G3].reduce((q,a)=>q+bump(t,a+.1)*.09,0),ant=ss(HAPPY,HAPPY+.12,t)*(1-ss(CRASH-.32,CRASH-.2,t)),land=bump(t,CRASH+.72)*.1;
 const wob=t>9?Math.sin((t-9)*5.2)*(1-ss(13.2,13.9,t)):0;
 EL.position.set(0,hopY(t)+(out?Math.sin(Math.PI*k)*.3:0)+Math.abs(wob)*.05,mix(-.2,-5.5,eo(k)));EL.scale.set(sc*(1+jel*.8),sc*(1-jel-ant*.1-land),sc*(1+jel*.8));EL.rotation.z=wob*.035;
 LG.forEach((g,i)=>g.position.y=(out&&t>9?Math.max(0,(i%2?1:-1)*wob)*.18:0)+(out&&k<1?.12:0));
 EB.scale.y=1+.012*Math.sin(t*3);
 const sad=ss(STILL,STILL+.25,t)*(1-ss(HAPPY-.05,HAPPY+.1,t)),joy=ss(HAPPY-.05,HAPPY+.12,t);
 let hx=0,hy=0,lx=0,ly=0;if(t<G1){hy=-.22;lx=-.9;ly=-.1}else if(t<G2){const q=ss(G1+.25,G1+.45,t);hy=mix(-.22,.24,q);lx=mix(-.9,.9,q)}else if(t<G3){const w=Math.sin((t-G2)*5);hy=.22*w;lx=.8*w}else if(t<STILL){hy=0;lx=t<5.4?-.8:.8;ly=-.55}else if(t<HAPPY){const q=ss(STILL,STILL+.25,t);hy=-.28*q;lx=-.95;ly=-.45;hx=.1*q}else{hx=-.08;lx=out?.55*Math.sin((t-8)*1.5):-.4;ly=.1}
 EH.position.set(0,2.35-sad*.08+.02*Math.sin(t*3+1),.75);EH.rotation.set(hx,hy,.05*Math.sin(t*1.7)*(1-sad));
 const fl=.3*Math.sin(t*(joy?11:2.6))*(joy?.7:.25)-(sad*.0);EAR.forEach((g,i)=>{const q=i?1:-1;g.rotation.set(0,-q*(.25+fl)-(q*sad*.35),-q*(sad*.55-joy*.18))});
 EF({brow:-sad*.5-(1-joy)*.18,up:.15+.35*joy,lx,ly,blink:bl?.1:1,big:1+.12*joy});EH.children.forEach(c=>{if(c.geometry?.type=='TorusGeometry'&&!smL.includes(c))c.visible=false});smL.forEach((m,i)=>{const q=i?1:-1;m.rotation.z=joy>.5?Math.PI+q*.25+.3:.3-q*.2;m.position.y=joy>.5?-.22:-.42;m.scale.setScalar(joy>.5?1.15:.75)});
 // Rüssel: Ziel je nach Moment (Kopf-lokal)
 const T=[[0,-1.25,1.25]];let tip=v(.05*Math.sin(t*2.2),-1.45,1.15);const blend=(q,p)=>tip.lerp(p,q);
 const tap=(a,b)=>ss(a,a+.3,t)*(1-ss(b-.25,b,t));blend(tap(.35,G1+.15),v(-1.45,-.35+.16*Math.sin(t*9),1.35));blend(tap(G1+.5,G2+.15),v(1.45,-.2+.16*Math.sin(t*10),1.35));
 blend(tap(G2+.35,G3+.1),v(.9*Math.sin(t*7),.75,1.5));blend(ss(CRASH-.4,CRASH-.2,t),v(.8*Math.sin(t*5.2)*(out?1:.3)+(out?0:.9),out?.85:.7,1.5));
 const p0=v(0,-.12,.68),p1=v(tip.x*.15,tip.y>0?-.75:-.55,1.55);TR.forEach((o,i)=>{const u=i/29,a=(1-u)*(1-u),b=2*u*(1-u),c=u*u;o.position.set(p0.x*a+p1.x*b+tip.x*c,p0.y*a+p1.y*b+tip.y*c,p0.z*a+p1.z*b+tip.z*c);const r=mix(.33,.17,u)*(i%5==4?1.06:1);o.scale.setScalar(r)});
 // Lampe: hängt, wird zum Hut
 const top=2.35+.86,hat=t>=G3+.09;CAB.visible=!hat;if(!hat){const sw=.05*Math.sin(t*2)+bump(t,G2+.1)*.12;LAMP.position.set(0,4.35,.4);LAMP.rotation.set(0,0,sw);CAB.position.set(0,5.1,.4);CAB.scale.y=.55;LAMP.scale.setScalar(.95)}
 else{EL.updateMatrixWorld();const q=v(0,.84,-.05);EH.localToWorld(q);const j=bump(t,G3+.12)*.25+bump(t,CRASH+.72)*.2;LAMP.position.copy(q);LAMP.rotation.set(0,0,.14+.1*Math.sin(t*4)*(t>CRASH?1:.3)+j);LAMP.scale.setScalar(sc*.9)}
 // Ständer kippt
 {const f=ss(G2+.05,G2+.5,t);INF.rotation.z=-f*f*.27+bump(t,G2+.5)*.06;INF.position.x=1.75+.2*f;INF.visible=true}
 PLAN.rotation.z=t<CRASH?bump(t,G3)*.08:.2*Math.cos((t-CRASH)*8)*Math.exp(-(t-CRASH)*2.2)-.2;HA1.rotation.z=-t*1.6;HA2.rotation.z=-t*.13-1;
 wallA.visible=!out;wallB.visible=out;OUT.visible=out;SKI[0].visible=!out;skB.forEach(b=>b.visible=out);
 // Menschen
 const p1x=back((t-G1)/.35),p2x=back((t-G2)/.35),p3x=back((t-G3)/.35),rel=back((t-CRASH-.15)/.5),meet=eio((t-9.3)/.9);
 [hero,mate].forEach((m,i)=>{const q=i?1:-1;let x=1.72+.16*p1x+.16*p2x+.42*p3x;x=mix(x,1.95,t>CRASH?rel:0);x=mix(x,1.86,meet);
  const sq=cl(p3x)*(1-(t>CRASH?cl(rel):0));const out1=t<ASK;
  const cupH=i?'hr':'hl',freeH=i?'hl':'hr';const L=(X,Y,Z)=>[q*X,Y,Z];
  // Ruhe: Tasse vor der Brust, Blick nach aussen
  let sip=0;for(const[a,b]of i?[[.2,1.0],[2.5,3.1],[5.05,5.75]]:[[.0,.75],[2.2,2.85],[5.05,5.75]])sip=Math.max(sip,ss(a-.2,a+.05,t)*(1-ss(b-.1,b+.15,t)));
  let ry=q*.42,P={sit:0,hip:1.95+.02*Math.sin(t*3+i),FL:[-.36,.2,.1],FR:[.36,.2,.1],hl:[-.82,1.75,.5],hr:[.82,1.75,.5],head:[0,q*.25,0],lean:0,roll:0,hit:(bump(t,G1+.05)+bump(t,G2+.05)+bump(t,G3+.05))*.35,f:{mouth:-.12,lx:q*.7,ly:.15,up:.25,brow:0,blink:bl?.1:1}};
  P[cupH]=L(mix(.62,.12,sip),mix(2.45,3.5,sip),mix(.95,1.02,sip));P.head[0]=-.12*sip;
  // Blicke zum Elefanten und schnell wieder weg
  const peek=i?tw(t,2.55-.2,G2-.35)*0+tw(t,G1+.95,G2-.05):tw(t,.95,1.6);if(peek>.5){P.head=[0,-q*.75,0];P.f.lx=-q*.8;P.f.ly=.3;P.f.up=.6;P.f.oh=.4}
  const wh=i?tw(t,G2,G2+1.0):tw(t,1.6,2.15);if(wh>.5){P.f.oh=.45;P.f.ly=.8;P.f.up=.5;P.head=[-.15,q*.4,.05*q]}
  if(t>=G2&&t<G3){P.f.blink=bl?.1:.8;P.f.brow=-.15}
  if(t>=G3&&t<CRASH){P.roll=q*-.06;P.lean=-.05;P.head=[-.1*sip,q*.1,-q*.12];P.f={mouth:-.35,lx:q*.8*(Math.sin(t*3)>-.6?1:-1),ly:0,up:.3,brow:-.3,blink:bl?.1:.85};P[freeH]=L(-.75,3.0,.75)}
  if(t>=STILL&&t<ASK){if(!i){const h=ss(STILL+.2,STILL+.45,t);P.head=[.0,mix(q*.1,.85,h),0];P.f={mouth:-.25,lx:mix(-.8,.7,h),ly:.45*h,up:.4,brow:-.25,blink:bl?.1:1}}}
  if(t>=ASK&&t<CRASH){if(!i){P.head=[-.05,.55,.0];P.f={oh:t<HAPPY+.05?.35+.6*Math.abs(Math.sin(t*10)):0,mouth:.6,lx:.7,ly:.2,up:.5,brow:-.15,blink:1};P[freeH]=[1.15,3.0+.1*Math.sin(t*9),.95]}else{const h=ss(ASK+.15,ASK+.35,t),nd=t>HAPPY-.25?.2*Math.max(0,Math.sin((t-HAPPY+.25)*14)):0;P.head=[nd,mix(.1,-.7,h),0];P.f={mouth:mix(-.3,.7,ss(HAPPY-.3,HAPPY-.2,t)),lx:-.7,ly:.1,up:.5,brow:-.15,blink:1}}}
  if(t>=CRASH){const c=t-CRASH,lk=tw(t,CRASH+.15,9.2);ry=mix(q*.42,-q*.62,ss(CRASH+.1,CRASH+.5,t));P.roll=0;P.f={mouth:1,lx:-q*.5,ly:.05,up:.45,blink:bl?.1:1};P.head=[0,-q*.1,.04*q*Math.sin(t*4)];P.hit+=bump(t,CRASH+.35)*.3;
   if(lk>.5){ry=-q*1.35;P.head=[-.05,-q*.55,0];P.f={oh:.9,big:1.15,lx:-q*.6,ly:.2,up:.8};P[freeH]=L(-1.05,3.2,.5)}
   if(meet>0&&meet<1){const w=meet*Math.PI*3;P.FL=[-.32,.2+.22*Math.max(0,Math.cos(w)),.1+.4*Math.sin(w)];P.FR=[.32,.2+.22*Math.max(0,-Math.cos(w)),.1-.4*Math.sin(w)]}
   const ch=ss(CHEERS-.35,CHEERS,t)*(1-ss(CHEERS+1.0,CHEERS+1.3,t)),talk=t>CHEERS+1.3;P[cupH]=L(mix(.62,.35,ch),mix(2.45,3.5,ch),mix(.95,1.35,ch));if(t>9.2){P.head[1]=-q*.05;P.f.lx=-q*.55}
   if(talk){const me=(Math.sin((t-CHEERS)*2.4)>0)==!i;if(me&&t<13.6){P.f.oh=.3+.5*Math.abs(Math.sin(t*9));P[freeH]=L(-.75,2.7+.15*Math.sin(t*6),1.0)}}}
  m.g.position.set(q*x,0,1.15);m.g.rotation.y=ry;m.g.scale.set(.6*(1-.2*sq),.6*(1+.03*sq),.6);m.set(P);
  const h=i?m.HR:m.HL;m.g.updateMatrixWorld();const w=v(0,.12,.2);h.localToWorld(w);CU[i].position.setFromMatrixPosition(h.matrixWorld).add(v(-q*.02,.12,.16));CU[i].rotation.set(-.9*(P.head[0]<-.06&&sip>.5?1:0),i?0:Math.PI,0);
 })}
const tw=(t,a,b)=>t>=a&&t<b?1:0;
const KA=[[0,176,0,1452],[1.9,182,0,1455],[4.6,176,0,1455],[5.2,166,0,1450],[5.95,166,0,1450],[6.55,184,-.25,1500],[7.3,186,-.25,1502],[7.75,166,0,1450],[9.2,168,0,1450],[10.6,139,0,1236],[14.4,142,0,1238]];
function camAt(t){let i=1;while(i<KA.length-1&&t>KA[i][0])i++;const a=KA[i-1],b=KA[i],k=cl((t-a[0])/(b[0]-a[0]));return[1,2,3].map(j=>mix(a[j],b[j],eio(k)))}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);const im=[[G1+.08,.04],[G2+.08,.06],[G3+.1,.1],[CRASH,.17],[CRASH+.72,.05]].reduce((s,[a,k])=>s+(t>a?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im,pt=.075,yw=.035*Math.sin(t*.6);
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*d+.3);cam.lookAt(cx+sx,cy+sy,.3);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,Z,n,s,up=0,dur=.6)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),Z+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.15*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(G1+.08,0,0,1.2,9,1.3);puff(G2+.08,0,0,1.3,11,1.6);puff(G3+.1,0,0,1.5,12,2.0);puff(CRASH,0,2.4,WZ+.3,26,3.1,1,.8);puff(CRASH+.72,0,0,-3.2,10,1.6);
 DB.forEach(o=>{const u=o.userData,c=t-CRASH;o.visible=c>0;if(c<=0)return;const x0=Math.cos(u.a)*u.d*1.2,y0=2.3+Math.sin(u.a)*u.d,tf=(u.vy+Math.sqrt(u.vy*u.vy+4*7*y0))/14,k=Math.min(c,tf);o.position.set(cl(x0+u.vx*k*.6,-2.9,2.9),Math.max(.08,y0+u.vy*k-7*k*k),cl(WZ+.3+u.vz*k*.75,-1.5,1.9));o.rotation.set(u.w*k,u.w*.7*k,k<tf?u.w*k:0);const f=1-ss(9.1,9.6,t);o.scale.setScalar(Math.max(.001,f))});
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.8,['Alle sehen ihn.','Keiner sagt etwas.'],104],[3.8,6.68,['Er wird','immer grösser.'],112],[6.72,10.2,['«Können wir kurz','darüber reden?»'],108],[10.25,99,['Sprich heute','eine Sache an.'],112]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,334+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const k=t>11.2?back((t-11.2)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
