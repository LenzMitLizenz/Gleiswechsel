import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t155 Bumerang: Deine Idee kommt zurück, jedes Mal grösser. Eine Frage macht sie gerade. Prinzip map-route (Weg zwischen zwei Stationen). Szene als draw(t). Technik (limb, face, mkMan, Staub) von t140 bis t154, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CM=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const T1=.3,H1=1.45,GR1=1.85,T2=2.45,H2=3.6,GR2=4.05,T3=4.6,H3=6.5,STILL=6.95,ASK=7.7,STR=8.65,UPP=9.05,T4=9.75,CAT=10.1,WAL=11.15,END=11.35,HF=12.0;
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






const tw=(t,a,b)=>t>=a&&t<b?1:0,hopv=(k,h)=>h*4*cl(k)*(1-cl(k));
const WM=M(CM,{roughness:.95});WM.color.multiplyScalar(.95);const WZ=-2.7;
box(M(WH),scene,16,.24,7.4,0,-.12,-.1);box(WM,scene,16,4.75,.2,0,2.37,WZ-.1,.005);box(M(WH),scene,16,.26,.06,0,.13,WZ+.05,.02);
// Coiffeursalon: Spiegel, Ablagen mit Flaschen, Stuhl, Pflanze
for(const s of[-1,1]){const g=new THREE.Group();scene.add(g);g.position.set(s*2.0,0,WZ);box(M(BL),g,1.75,2.5,.12,0,3.1,.08,.3);box(M(WH,{emissive:0xffffff,emissiveIntensity:.22,roughness:.3}),g,1.5,2.25,.1,0,3.1,.12,.24);for(const[a,b]of[[-.25,.12],[.02,.05]]){const o=box(M(S3,{transparent:true,opacity:.45}),g,b,1.5,.02,a+.1,3.2,.175,.01);o.rotation.z=-.45;o.castShadow=false}box(M(AP),g,2.0,.13,.7,0,1.55,.35,.04);const bt=[[YE,.34],[BD,.5],[0xffffff,.4],[BL,.3]];bt.forEach(([c,h],i)=>{const o=mesh(new THREE.CylinderGeometry(.09,.1,h,20),M(c),g);o.position.set(-.72+i*.27+(s>0?.62:0),1.62+h/2,.4);const k=mesh(new THREE.CylinderGeometry(.045,.045,.12,14),M(S1),g);k.position.set(o.position.x,1.66+h,.4)})}
{const g=new THREE.Group();scene.add(g);g.position.set(.05,0,-1.75);g.rotation.y=-.25;g.scale.setScalar(.95);const m=M(BD),c=M(S3);cyl(c,g,.5,.55,.1,.05);cyl(c,g,.1,.1,.7,.4);box(m,g,1.15,.28,1.0,0,.85,0,.12);box(m,g,1.1,1.15,.25,0,1.5,-.45,.12);box(m,g,.6,.34,.2,0,2.25,-.47,.1);for(const s of[-1,1]){box(m,g,.16,.12,.85,s*.62,1.25,0,.05);box(c,g,.07,.4,.07,s*.62,1.05,.1,.02)}box(c,g,.7,.08,.35,0,.35,.75,.03)}
// Zwei Stationen am Boden
const ST=[-1.75,1.85].map(x=>{const o=mesh(new THREE.CylinderGeometry(.92,.92,.05,60),M(BL));o.position.set(x,.025,.1);const i=mesh(new THREE.CylinderGeometry(.78,.78,.055,60),M(CM));i.position.set(x,.03,.1);return[o,i]});
const YOU=mkMan({shirt:YE,trim:0xffffff,pants:BD,hair:S1,shoe:0xffffff}),SHE=mkMan({shirt:BL,trim:0xffffff,pants:S2,hair:S2,shoe:BD,bun:1}),SC=.84;YOU.g.scale.setScalar(SC);SHE.g.scale.setScalar(SC);
for(const p of[YOU,SHE]){const m=M(S3);for(const s of[-1,1]){const o=mesh(new THREE.TorusGeometry(.07,.022,8,20),m,p.ap);o.position.set(-.27+s*.07,.5,.76)}box(M(S1),p.ap,.07,.3,.05,.27,.48,.76,.02)}
const FIN=mesh(new THREE.CapsuleGeometry(.075,.28,6,14),M(AP,{emissive:AP,emissiveIntensity:.12}),YOU.g);
const CLP=new THREE.Group();scene.add(CLP);{box(M(BD),CLP,.75,1.0,.06,0,0,0,.05);const pg=box(M(WH),CLP,.64,.84,.03,0,-.03,-.04,.02);for(let i=0;i<4;i++)box(M(S3),CLP,.45,.05,.02,0,.2-i*.16,-.06,.01)}
// Bumerang mit Gesicht
const BO=new THREE.Group();scene.add(BO);const ym=M(YE,{emissive:YE,emissiveIntensity:.14}),gm=M(GR,{emissive:GR,emissiveIntensity:.16});const BS=new THREE.Group();BO.add(BS);const AR=[-1,1].map(s=>{const g=new THREE.Group();BS.add(g);const o=mesh(new THREE.CapsuleGeometry(.2,.72,10,24),ym,g);o.rotation.z=Math.PI/2;o.position.x=s*.42;o.scale.z=.62;const w=mesh(new THREE.CylinderGeometry(.203,.203,.13,28),M(WH),g);w.rotation.z=Math.PI/2;w.position.x=s*.62;w.scale.z=.64;return[g,o,w]});const TIP=new THREE.Group();BS.add(TIP);for(const s of[-1,1]){const o=mesh(new THREE.CapsuleGeometry(.17,.5,10,20),gm,TIP);o.scale.z=.62;o.rotation.z=s*(Math.PI/4);o.position.set(-.2,-s*.2*-1,0)}
const BF=new THREE.Group();BO.add(BF);const bf=face(BF,.11,.125,.1,.03);
// Spuren: drei Bögen, dann eine gerade Linie
const A0=v(-.55,2.35,.75),FH=v(-1.35,2.8,.5);
const C1=new THREE.CatmullRomCurve3([A0,v(.6,3.55,.9),v(1.7,3.98,.6),v(2.75,3.5,.1),v(2.3,2.7,-.9),v(.9,2.75,-.7),v(-.4,3.2,0),FH]);
const C2=new THREE.CatmullRomCurve3([A0,v(.6,2.2,1.3),v(1.7,2.0,1.35),v(2.85,2.4,.4),v(2.7,3.4,-.7),v(1.6,3.95,-.9),v(.1,3.6,-.3),FH]);
const C3=new THREE.CatmullRomCurve3([A0,v(.6,3.7,1.0),v(1.7,4.05,.8),v(2.9,3.3,.1),v(2.3,2.5,-1.0),v(.7,2.9,-.7),v(-1.75,2.75,.35),v(-3.6,2.3,.2),v(-4.4,2.7,-.1),v(-3.6,3.1,-.2),v(-2.2,2.75,-.25)]);
const CS=[[C1,T1,H1],[C2,T2,H2],[C3,T3,H3]];const DN=54,DT=CS.map(([c],j)=>[...Array(DN)].map((_,i)=>{const o=sph(M(BL),scene,[.055,.055,.055],[0,0,0]);o.position.copy(c.getPointAt((i+.5)/DN));o.castShadow=false;return o}));
const GL=[-.13,.13].map(z=>{const o=mesh(new THREE.CylinderGeometry(.04,.04,1,12),gm);o.rotation.z=Math.PI/2;o.userData.z=z;return o}),GS=[...Array(10)].map(()=>box(gm,scene,.09,.05,.42,0,0,0,.02));
const DU=[];for(let i=0;i<90;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.3}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const STR3=[...Array(5)].map(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.06:.14,a=i*Math.PI/5;s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}const o=mesh(new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}),M(YE,{emissive:YE,emissiveIntensity:.3}));o.castShadow=false;return o});
const F=o=>({mouth:.8,lx:0,ly:0,up:.3,...o});
const g2w=(p,l,o=[0,0,0])=>p.g.localToWorld(l.clone().add(v(...o)));
const AP3=v(-1.95,2.95,.4),GA=v(-.75,2.3,.7),GB=v(1.02,2.3,.7);
function bpos(t){// Ort, Drehung, Grösse, Biegung
 for(const[j,[c,a,b]]of CS.entries())if(t>=a&&t<b){const k=(t-a)/(b-a);return{p:c.getPointAt(cl(k)),r:-(t-a)*17,fly:1,k,j}}return null}
// Haltung über 0.1 s gemittelt: keine Sprünge zwischen zwei Posen
const smo=(fn,t,ts=[-.05,-.025,0,.025,.05])=>{const R=ts.map(d=>fn(Math.max(0,t+d))),o={...R[2]},P={...R[2].P};for(const q in P){if(q=='f')continue;P[q]=Array.isArray(P[q])?P[q].map((_,i)=>R.reduce((s,r)=>s+r.P[q][i],0)/ts.length):R.reduce((s,r)=>s+(r.P[q]||0),0)/ts.length}for(const q of o.avg||[])o[q]=R.reduce((s,r)=>s+r[q],0)/ts.length;o.P=P;return o};
function youP(t){const bl=Math.abs((t%2.7)-1.3)<.06,bl2=Math.abs((t%3.1)-2.2)<.06;
 const stand={sit:0,hip:1.62,hz:0,FL:[-.33,.16,-.05],FR:[.33,.16,.25],hl:[-.95,1.45,.35],hr:[1.0,1.45,.35],head:[0,.0,0],lean:.02,roll:0,hit:0,f:F({mouth:.8,lx:.6,blink:bl?.1:1})};
 let P={...stand},yx=-1.75,yy=0,yr=.62;
 const arm=(T,on)=>{// Ausholen und Werfen
  const w=ss(T-.45,T-.1,t),k=ss(T-.1,T+.03,t),z=1-ss(T+.15,T+.45,t);P.hr=[mix(mix(1.0,1.05,w),mix(1.0,.75,z),k),mix(mix(1.6,2.75,w),mix(1.45,2.3,z),k),mix(mix(.9,-.3,w),mix(.35,1.45,z),k)];P.lean=-.12*w*(1-k)+.16*k*z;P.f=F({mouth:1,lx:.6,ly:.1,up:.35})};
 const hold=k=>{P.hr=[mix(1.0,.75,k),mix(1.45,1.95,k),mix(.35,1.05,k)]};
 if(t<H1){arm(T1);if(t>T1+.35){P.f=F({mouth:1,lx:t<1.05?.8:.5,ly:.45,up:.55});P.head=[-.1,0,0];P.hl=[-.9,1.7,.7];P.hr=[.9,1.7,.7]}}
 else if(t<T2-.45){const b=bump(t,H1,.45);P.lean=-.22*b;P.hit=.4*Math.max(0,b);P.head=[-.25*b,0,.0];hold(ss(H1+.1,H1+.35,t));P.f=t<H1+.28?F({mouth:0,oh:.8,up:.7,big:1.1,blink:t<H1+.1?.1:1}):F({mouth:-.3,lx:.55,ly:-.3,up:.1,brow:.1})}
 else if(t<H2){arm(T2);if(t>T2+.35){P.f=F({mouth:.6,lx:t<3.1?.8:.4,ly:.5,up:.5});P.head=[-.12,0,0];P.hl=[-.9,1.8,.75];P.hr=[.9,1.8,.75]}}
 else if(t<T3-.5){const b=bump(t,H2,.5);P.lean=-.34*b;P.hit=.6*Math.max(0,b);P.head=[-.3*b,0,.1*b];hold(ss(H2+.12,H2+.4,t));P.f=t<H2+.32?F({mouth:0,oh:.95,up:.8,big:1.15,blink:t<H2+.12?.1:1}):F({mouth:-.6,lx:.5,ly:-.2,up:-.05,brow:.28})}
 else if(t<H3){arm(T3);if(t>T3+.35){const dk=ss(5.4,5.58,t)*(1-ss(5.92,6.1,t));P.f=t<5.3?F({mouth:.3,lx:.8,ly:.5,up:.3}):F({mouth:0,oh:.9,lx:.6,ly:.6,up:.9,big:1.18});P.hl=[-.9,1.75,.7];P.hr=[.9,1.75,.7];if(dk>0){P.hip-=.75*dk;P.sit=.5*dk;P.lean=.45*dk;P.head=[.15*dk,0,0];P.hl=[mix(-.9,-.6,dk),mix(1.75,2.35,dk),.6];P.hr=[mix(.9,.6,dk),mix(1.75,2.35,dk),.6];if(dk>.5)P.f=F({mouth:-.2,up:-.1,blink:.1})}
   if(t>6.0){const q=ss(6.0,6.15,t);P.f=F({mouth:1,lx:.2,up:.5});P.hl=[mix(-.9,-1.05,q),mix(1.75,2.9,q),.4];P.hr=[mix(.9,1.05,q),mix(1.75,2.9,q),.4];P.roll=.06*Math.sin(t*18)*q}}}
 else{const fl={sit:.75,hip:.5,hz:-.25,FL:[-.42,.24,1.25],FR:[.42,.24,1.2],hl:[-.95,.45,.3],hr:[.95,.45,.3],head:[.1,0,0],lean:0,roll:0,hit:0,f:F({mouth:-.2})};
  const k=cl((t-H3)/.32),u=ss(UPP-.05,UPP+.35,t);if(t<UPP){P=mixP({...stand,lean:.3},fl,k*k);P.hit=.5*Math.max(0,bump(t,H3+.32,.4));const mb=bump(t,H3,.3);P.head[0]+=.35*Math.max(0,mb);P.f=t<H3+.42?F({mouth:0,oh:.9,up:.8,big:1.15,blink:t<H3+.1?.1:1}):F({mouth:-.45,lx:.65,ly:-.75,up:.25,brow:-.3,blink:tw(t,7.25,7.33)?.1:1});P.head[1]=.1;
   if(t>ASK-.2){const q=ss(ASK-.2,ASK+.05,t),d=1-ss(8.6,8.8,t);P.head=[-.1*q,.1,0];P.f=F({mouth:.7,lx:.65,ly:.15,up:.45,oh:t>ASK&&t<8.5&&Math.sin((t-ASK)*15)>-.1?.6:0,blink:bl?.1:1});P.hr=[mix(.95,.85,q*d),mix(.45,1.75,q*d),mix(.3,.75,q*d)];if(t>STR)P.f=F({mouth:1,oh:t<STR+.35?.7:0,lx:.6,ly:-.6,up:.7,big:1.08})}}
  else{P=mixP(fl,stand,u);P.f=F({mouth:1,lx:.65,up:.45,blink:bl?.1:1});if(t>T4-.45&&t<CAT+.3)arm(T4);else if(t<T4)hold(1);
   if(t>CAT+.25){const h=ss(CAT+.25,CAT+.45,t)*(1-ss(10.75,10.95,t));P.hl=[mix(-.95,-1.1,h),mix(1.45,2.9,h),.4];P.hr=[mix(1.0,1.1,h),mix(1.45,2.9,h),.4];yy=.22*Math.abs(Math.sin((t-CAT-.25)*9))*h;P.f=F({mouth:1,lx:.5,up:.6})}
   if(t>10.9){const q=ss(10.9,11.1,t)*(1-ss(HF-.35,HF-.2,t));P.head=[-.2*q,.1,0];P.f=F({mouth:1,lx:.4,ly:.6*q,up:.55,blink:bl?.1:1})}}}
 // Zusammenkommen und einschlagen
 const m=eio((t-END+.1)/.6),wa=tw(t,END-.1,END+.5),hf=ss(HF-.2,HF,t)*(1-ss(HF+.35,HF+.7,t));yx=mix(yx,-1.22,m);if(m>0){const s=Math.sin(t*13);P.FL=[-.33,.16+.28*Math.max(0,s)*wa,-.05];P.FR=[.33,.16+.28*Math.max(0,-s)*wa,.2]}
 if(hf>0){P.hr=[mix(1.0,1.05,hf),mix(1.45,2.75,hf),mix(.35,.72,hf)];yy+=.12*Math.sin(Math.PI*cl((t-HF+.2)/.4))}if(t>HF+.6){P.f=F({mouth:1,lx:.6*(Math.sin(t*1.3)>-.3?1:0),up:.45,blink:bl?.1:1});P.hip+=.02*Math.sin(t*5)}
 return{P,yx,yy,yr,m,wa,hf}}
function sheP(t){const bl=Math.abs((t%2.7)-1.3)<.06,bl2=Math.abs((t%3.1)-2.2)<.06;const m=eio((t-END+.1)/.6),wa=tw(t,END-.1,END+.5),hf=ss(HF-.2,HF,t)*(1-ss(HF+.35,HF+.7,t));
 let sx=1.85,sy=0;const Q={sit:0,hip:1.62,hz:0,FL:[-.33,.16,.2],FR:[.33,.16,-.05],hl:[-.5,1.75,1.0],hr:[.5,1.75,1.0],head:[.22,.0,0],lean:.03,roll:0,hit:0,f:F({mouth:-.05,ly:-.75,up:.15,blink:bl2?.1:1})};
 const B=bpos(t);if(B&&B.k>(B.j==2?.1:.2)&&B.k<(B.j==2?.42:.62)){const e=B.p.x-1.85;Q.f=F({mouth:B.j==2?-.35:-.05,oh:B.j==2?.5:0,lx:cl(-e*1.4,-.9,.9),ly:.5,up:.55+.2*B.j});Q.head=[-.05,cl(e*-.0,-.4,.4),.06*Math.sin(t*20)];Q.roll=.05*B.j*Math.sin(t*16)}else if(t<ASK){const a=t<3?1.9:t<5?4.0:7.0;Q.hr[1]+=.16*Math.abs(Math.sin((t-a)*9))*tw(t,a,a+.35)}
 let cz=1;if(t>ASK+.1){const q=ss(ASK+.1,ASK+.4,t);Q.head=[mix(.22,.02,q),0,0];Q.f=F({mouth:t<8.3?.1:1,lx:-.65,ly:t<9.2?-.35*q:0,up:.5,blink:bl2?.1:1});if(t<8.65&&t>8.2)Q.head[0]+=.16*Math.max(0,Math.sin((t-8.2)*13));
  const dn=ss(8.75,9.05,t);cz=1-dn;Q.hl=[mix(-.5,-.9,dn),mix(1.75,1.5,dn),mix(1.0,.4,dn)];const c=ss(9.2,9.5,t)*(1-ss(WAL-.32,WAL-.02,t));Q.hr=[mix(.5,.95,dn),mix(1.75,1.5,dn),mix(1.0,.4,dn)];Q.hl=[mix(Q.hl[0],-.8,c),mix(Q.hl[1],2.35,c),mix(Q.hl[2],1.05,c)];const bb=bump(t,CAT,.45);Q.lean=.03-.24*bb;Q.hit=.2*Math.max(0,bb);if(t>CAT){Q.f=F({mouth:1,oh:t<CAT+.25?.7:0,lx:-.5,ly:t>10.9&&t<HF-.3?.6:0,up:.6,blink:bl2?.1:1});const h=ss(CAT+.3,CAT+.5,t)*(1-ss(10.75,10.95,t));Q.hr=[mix(Q.hr[0],1.1,h),mix(Q.hr[1],2.9,h),.4];sy=.18*Math.abs(Math.sin((t-CAT-.3)*9))*h;if(t>10.8&&t<WAL+.1){const w=ss(10.8,10.95,t)*(1-ss(WAL-.05,WAL+.1,t));Q.hl=[mix(Q.hl[0],-1.0,w),mix(Q.hl[1],3.0,w),.8]}}}
 sx=mix(sx,1.24,m);if(m>0){const s=Math.sin(t*13+1);Q.FL=[-.33,.16+.28*Math.max(0,s)*wa,.2];Q.FR=[.33,.16+.28*Math.max(0,-s)*wa,-.05]}if(hf>0){Q.hl=[mix(-.9,-1.05,hf),mix(1.5,2.75,hf),mix(.4,.72,hf)];sy+=.12*Math.sin(Math.PI*cl((t-HF+.2)/.4))}if(t>HF+.6){Q.f=F({mouth:1,lx:-.6*(Math.sin(t*1.3)>-.3?1:0),up:.45,blink:bl2?.1:1});Q.hip+=.02*Math.sin(t*5+1.5)}
 return{P:Q,sx,sy,cz}}
function pose(t){const bl=Math.abs((t%2.7)-1.3)<.06,bl2=Math.abs((t%3.1)-2.2)<.06;
 const{P,yx,yy,yr,m,wa,hf}=smo(youP,t);
 YOU.g.position.set(yx,yy,.1);YOU.g.rotation.y=yr;YOU.set(P);YOU.g.updateMatrixWorld(true);FIN.visible=tw(t,ASK-.08,8.68)>0;FIN.position.copy(YOU.HR.position).add(v(0,.32,0));FIN.rotation.z=.12*Math.sin(t*14);
 // Die Person, die entscheidet
 const{P:Q,sx,sy,cz}=smo(sheP,t);
 SHE.g.position.set(sx,sy,.1);SHE.g.rotation.y=-.62;SHE.set(Q);SHE.g.updateMatrixWorld(true);
 CLP.visible=cz>.02;{const q=g2w(SHE,SHE.HL.position.clone().add(SHE.HR.position).multiplyScalar(.5),[0,.12,.14]);CLP.position.copy(q);CLP.rotation.set(-.75,-.62,0,'YXZ');CLP.scale.setScalar(Math.max(.01,cz)*.9)}
 // Bumerang
 const B=bpos(t); const hd=()=>g2w(YOU,YOU.HR.position,[.05,.3,.12]);let p,r=0,sz=.62,bend=1,gr=0,sq=0,f=F({mouth:1,lx:.5,up:.5});sz=t<GR1?.62:t<GR2?mix(.62,.88,back((t-GR1)/.3)):mix(.88,1.28,back((t-GR2)/.35));
 const he=t0=>YOU.head.localToWorld(v(.0,.35,.62));
 if(B){p=B.p;if(B.k<.08)p=p.clone().lerp(hd(),1-B.k/.08);r=B.r;f=B.k<.5?F({mouth:1,lx:.8,up:.6}):F({mouth:0,oh:.8,lx:-.8,up:.7,brow:-.2});if(B.j==2&&t>5.85)f=F({mouth:1,lx:t<6.15?-.7:.8,up:-.1,brow:.35})}
 else if(t<T1){p=hd();r=-.3}
 else if(t<T2){const k=eio((t-H1-.12)/.25);p=he().lerp(hd(),k);r=mix(.4,-.3,k);sq=bump(t,H1,.25);f=F({mouth:-.5,up:.4,brow:-.35,lx:-.3,ly:.4})}
 else if(t<T3){const k=eio((t-H2-.15)/.28);p=he().lerp(hd(),k);r=mix(.5,-.3,k);sq=bump(t,H2,.25);f=F({mouth:-.7,up:.4,brow:-.4,lx:-.3,ly:.4})}
 else{// am Boden neben dir
  const u=cl((t-H3)/.45),q=v(-.35,.62,.95);p=v(-2.2,2.75,-.2).lerp(q,u);p.y+=hopv(u,1.0);p.y=Math.max(p.y,.0);r=u<1?-u*7.5+.0:-Math.PI*0;if(u>=1)r=0;sq=bump(t,H3+.45,.3);f=F({mouth:t<ASK?-.55:.3,lx:t<ASK?-.7:-.4,ly:.5,up:.5,brow:t<ASK?-.4:-.1,blink:tw(t,7.45,7.53)?.1:1});
  if(t>STR){const k=(t-STR)/.55;bend=k>=1?0:1-back(k*1.4)+.18*Math.exp(-k*4)*Math.sin(k*30);gr=t>STR+.12;f=F({mouth:1,up:.6,lx:.6});p.y+=.45*ss(STR,STR+.2,t)+.05*Math.sin(t*6);const h=eio((t-UPP-.1)/.4);p.lerp(hd(),h);sz=mix(1.28,.95,ss(UPP,UPP+.4,t))}
  if(t>=T4){const k=cl((t-T4)/(CAT-T4));const hs=()=>g2w(SHE,SHE.HL.position,[0,.05,.2]);p=GA.clone().lerp(k<1?GB:hs(),k);if(k>=1)p.x-=.45*(1-ss(10.6,10.9,t));sq=0;const w=eio((t-WAL+.25)/.3);if(w>0){p.lerp(v(-.08,4.02,WZ+.3),w);sz=mix(.95,1.12,w);p.y+=hopv(w,.25)}sq=bump(t,WAL+.05,.3)*.6;r=t>CAT&&w<=0?.12*Math.exp(-(t-CAT)*5)*Math.sin((t-CAT)*40):0;f=F({mouth:1,lx:.3*Math.sin(t*1.5),up:.55,blink:bl?.1:1})}}
 BO.position.copy(p);BO.scale.setScalar(sz);BS.rotation.z=r;BS.scale.set(1+.15*sq,1-.3*sq,1);const be=.62*bend;AR[0][0].rotation.z=be;AR[1][0].rotation.z=-be;AR.forEach(a=>{a[1].material=gr?gm:ym});BF.rotation.z=0;BF.position.set(0,0,.0);bf(f);
 TIP.visible=t>STR+.3;TIP.position.set(1.12,0,0);TIP.scale.setScalar(Math.max(.01,back((t-STR-.3)/.3)));
 // Spuren
 DT.forEach((D,j)=>{const[,a,b]=CS[j],k=(t-a)/(b-a),out=1-ss(b+.35,b+.7,t);D.forEach((o,i)=>{o.visible=k>0&&(i+.5)/DN<k-.02&&out>.02;o.scale.setScalar(.06*out)})});
 const gk=cl((t-T4)/(CAT-T4)),go=1-ss(10.75,11.0,t);GL.forEach(o=>{o.visible=t>T4&&go>.02;const L=(GB.x-GA.x)*gk+.001;o.scale.set(go,L,go);o.position.set(GA.x+L/2,GA.y-.66,GA.z+o.userData.z)});GS.forEach((o,i)=>{const u=(i+.5)/10;o.visible=t>T4&&gk>u&&go>.02;o.position.set(mix(GA.x,GB.x,u),GA.y-.66,GA.z);o.scale.setScalar(go*back((gk-u)*6+.3)+.001)});
 // Sterne nach dem Treffer
 const hs=[[H1,3],[H2,4],[H3,5]].find(([a])=>t>a&&t<a+(a==H3?1.1:.75));STR3.forEach((o,i)=>{o.visible=!!hs&&i<hs[1];if(o.visible){const h=YOU.head.localToWorld(v(0,.95,0)),a=t*6+i*Math.PI*2/hs[1];o.position.set(h.x+Math.cos(a)*.7,h.y+.05*Math.sin(a*2),h.z+Math.sin(a)*.45);o.rotation.y=a*.5;o.scale.setScalar(1.1*Math.sin(Math.PI*cl((t-hs[0])/(hs[0]==H3?1.1:.75)))**.4)}});
}
const P0=(pp,cx,fy,pt,yw)=>{const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp;return[v(cx+Math.sin(yw)*d,cy+Math.sin(pt)*d,Math.cos(yw)*Math.cos(pt)*d+.1),v(cx,cy,.1)]};
const KA=[[0,176,0,1500],[STILL-.2,176,0,1500],[7.4,196,-.3,1470],[8.3,196,-.3,1470],[9.1,176,0,1500],[END-.2,176,0,1500],[END+.6,166,0,1306],[99,166,0,1306]];
function camSet(t){const yw=.03*Math.sin(t*.6),sh=[[H1,.09],[H2,.16],[H3,.22],[H3+.36,.2],[CAT,.1],[WAL+.05,.09],[HF,.1]].reduce((s,[a,k])=>s+(t>a&&t<a+1?k*Math.exp(-(t-a)*7):0),0),s1=v(Math.sin(t*71)*sh*.5,Math.cos(t*63)*sh,0);let i=1;while(i<KA.length-1&&t>=KA[i][0])i++;const x0=KA[i-1],x1=KA[i],k=eio((t-x0[0])/(x1[0]-x0[0])),r=[1,2,3].map(j=>mix(x0[j],x1[j],k));const[a,b]=P0(...r,.15,yw);cam.position.copy(a.add(s1));cam.lookAt(b.add(s1));cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function draw3d(t){pose(t);camSet(t);
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,ZZ,n,s,up=0,dur=.5)=>{const a=(t-t0)/dur;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rn=.55+.45*Math.abs(Math.sin(i*5.3+t0)),r=eo(a)*s*(up?rn:1);o.visible=true;o.position.set(X+Math.cos(an)*r*(up?1:1.3),Y+.08+(up?Math.sin(an)*r:Math.abs(Math.sin(an*2.3))*r*.45),ZZ+(up?.3:Math.sin(an)*r*.5));o.scale.setScalar(.13*Math.sqrt(s)*(1-a)*(.5+.8*Math.abs(Math.sin(i*2.7)))+.001)}};
 puff(H1,-1.6,2.9,-.75,9,1.25,1);puff(H2,-1.6,2.9,-.75,12,1.5,1);puff(H3,-1.8,2.8,-.75,12,1.6,1);puff(H3+.32,-1.75,0,.6,12,1.2);puff(STR+.12,-.35,1.0,1.1,12,1.1,1);puff(CAT,.9,2.3,.9,10,.9,1);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,4.1,['Wie oft kam deine','Idee schon zurück?'],104],[4.15,7.48,['Vielleicht fehlt','nur eine Frage.'],116],[7.55,11.2,['«Was fehlt dir','für ein Ja?»'],122],[11.35,99,['Schick die Frage','heute jemandem.'],108]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i<3?364:346)+j*fs*1.04+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
