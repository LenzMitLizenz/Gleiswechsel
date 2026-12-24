import * as THREE from './node_modules/three/build/three.module.js';
// t141 Das schüchterne Nein. Szene als draw(t). Technik (limb, face, Staub) von t140, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=17;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const BG='#C9B6FF',NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP='#FFB38A',S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const POT=.55,SACK=2.0,TREE=3.85,GNOME=5.6,JUMP=8.72,CATCH=9.42,HITS=[POT,SACK,TREE,GNOME];
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.9);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-9,right:9,top:11,bottom:-7,near:1,far:60});key.position.set(-6,14,17);key.target.position.set(.5,2,0);scene.add(key,key.target);
const hemi=new THREE.HemisphereLight(0xffffff,0xc9b6ff,2.5);scene.add(hemi);const rim=new THREE.DirectionalLight(0xffffff,1.1);rim.position.set(8,7,-9);scene.add(rim);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.62,metalness:0,...o});
const SPH=new THREE.SphereGeometry(1,36,26),CYL=new THREE.CylinderGeometry(1,1,1,22,1,true),INK=new THREE.MeshBasicMaterial({color:NB});
const mesh=(g,m,p=scene)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const sph=(m,p,s,q)=>{const o=mesh(SPH,m,p);o.scale.set(...s);o.position.set(...q);return o};
const cyl=(m,p,r1,r2,h,y)=>{const o=mesh(new THREE.CylinderGeometry(r1,r2,h,40),m,p);o.position.y=y;return o};
const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.ShadowMaterial({color:NB,opacity:.3}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const UP=v(0,1,0);
function limb(r,mat,r2=r,par=scene){const g=new THREE.Group();par.add(g);const a=mesh(SPH,mat,g),b=mesh(SPH,mat,g),k=mesh(SPH,mat,g),c1=mesh(CYL,mat,g),c2=mesh(CYL,mat,g);const put=(c,p,q,rr)=>{const d=q.clone().sub(p),l=d.length()||.001;c.position.copy(p).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(UP,d.divideScalar(l));c.scale.set(rr,l,rr)};
 return{g,set(p,q,l1,l2,bend,sc=1){const d=q.clone().sub(p);let L=d.length();const mx=(l1+l2)*.999;if(L>mx){d.multiplyScalar(mx/L);q=p.clone().add(d);L=mx}const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),u=d.clone().normalize();const bb=bend.clone().addScaledVector(u,-bend.dot(u)).normalize();const j=p.clone().addScaledVector(u,x).addScaledVector(bb,h);
  a.position.copy(p);a.scale.setScalar(r*sc);k.position.copy(j);k.scale.setScalar(r*sc);b.position.copy(q);b.scale.setScalar(r2*sc);put(c1,p,j,r*sc);put(c2,j,q,(r+r2)/2*sc);return q}}}
function face(par,r,sp,sz,ey=.05){const E=[],B=[];for(const s of[-1,1]){const w=mesh(SPH,new THREE.MeshBasicMaterial({color:0xffffff}),par);w.scale.set(sz,sz*1.12,sz*.45);w.position.set(s*sp,ey,r);const p=mesh(SPH,INK,par);p.scale.set(sz*.5,sz*.56,sz*.3);p.position.set(s*sp,ey,r+sz*.32);E.push([w,p]);const b=mesh(new THREE.CapsuleGeometry(sz*.17,sz*1.3,4,10),INK,par);b.position.set(s*sp,ey+sz*1.7,r+sz*.2);b.rotation.z=Math.PI/2;B.push(b);[w,p,b].forEach(o=>{o.castShadow=o.receiveShadow=false})}
 const mo=mesh(new THREE.TorusGeometry(sz*.8,sz*.15,8,20,Math.PI),INK,par);mo.castShadow=false;mo.position.set(0,-sz*1.75,r+sz*.38);const oh=mesh(SPH,INK,par);oh.castShadow=false;oh.position.set(0,ey-sz*1.9,r+sz*.1);
 return o=>{E.forEach(([w,p],i)=>{const s=i?1:-1,bl=o.blink??1,bg=o.big??1;w.scale.set(sz*bg,sz*1.12*bl*bg,sz*.45);p.scale.y=sz*.56*bl;p.position.x=s*sp+(o.lx||0)*sz*.42;p.position.y=ey+(o.ly||0)*sz*.45});B.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=Math.PI/2+s*(o.brow||0);b.position.y=ey+sz*(1.7+(o.up||0))});const m=o.mouth??-1;mo.rotation.z=m>0?Math.PI:0;mo.scale.set(1,Math.max(.12,Math.abs(m)),1);mo.position.y=ey-sz*(m>0?1.45:2);mo.visible=!o.oh;oh.visible=!!o.oh;oh.scale.set(sz*.42,sz*.55*(o.oh||1),sz*.3)}}
// Person in der Gärtnerei: weisser Hut, Schürze, Stiefel
const man=new THREE.Group();scene.add(man);const SK=M(0xa9bcd0,{emissive:0xa9bcd0,emissiveIntensity:.16}),SH=M(WH),PA=M(S1),AP1=M(S2),BO=M(S2),HT=M(WH);
const ll=limb(.27,PA,.25,man),lr=limb(.27,PA,.25,man),al=limb(.2,SH,.18,man),ar=limb(.2,SH,.18,man);
const mkS=()=>{const g=new THREE.Group();man.add(g);sph(BO,g,[.28,.24,.46],[0,.22,.17]);cyl(BO,g,.3,.27,.6,.45);const s=sph(SH,g,[.3,.08,.48],[0,.07,.17]);return g},sl=mkS(),sr=mkS();
const HL=sph(SK,man,[.24,.24,.24],[0,0,0]),HR=sph(SK,man,[.24,.24,.24],[0,0,0]);
const tor=new THREE.Group();man.add(tor);{const o=mesh(new THREE.CapsuleGeometry(.6,.75,10,28),SH,tor);o.position.y=.78;const a=mesh(new THREE.CylinderGeometry(.625,.7,1.12,40,1,true,-.85,1.7),M(S2,{side:THREE.DoubleSide}),tor);a.position.set(0,.5,.02);for(const q of[-1,1]){const st=mesh(new THREE.CapsuleGeometry(.05,.42,6,12),AP1,tor);st.position.set(q*.36,1.2,.47);st.rotation.x=-.42}const p=mesh(new THREE.BoxGeometry(.5,.32,.08),SH,tor);p.position.set(0,.55,.68)}
const head=new THREE.Group();man.add(head);{const h=sph(SK,head,[.74,.76,.72],[0,0,0]);for(const s of[-1,1])sph(SK,head,[.12,.17,.14],[s*.73,-.05,0]);sph(SK,head,[.13,.12,.14],[0,-.12,.72]);
 const g=new THREE.Group();head.add(g);g.position.y=.36;g.rotation.x=-.16;const b=mesh(new THREE.CylinderGeometry(1.08,1.12,.09,48),HT,g);const c=mesh(new THREE.SphereGeometry(.72,36,20,0,7,0,1.57),HT,g);c.scale.y=.85;const d=mesh(new THREE.CylinderGeometry(.735,.745,.16,40,1,true),M(S1),g);d.position.y=.12;
 const hr=mesh(new THREE.SphereGeometry(.8,40,24,Math.PI-.1,Math.PI+.2,.8,1.05),M(S1),head);hr.position.set(0,.0,-.06);hr.scale.set(1,1,.98)}
const hf=face(head,.63,.26,.16);
// das Nein
const cAP=new THREE.Color(AP),cGR=new THREE.Color(GR),NM=M(AP,{roughness:.5});const nb=new THREE.Group();scene.add(nb);
{const g=new THREE.SphereGeometry(1,72,54),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),e=3.6,l=Math.pow(Math.abs(x)**e+Math.abs(y)**e+Math.abs(z)**e,1/e);p.setXYZ(i,x/l*.98,y/l*1.05,z/l*.72)}g.computeVertexNormals();mesh(g,NM,nb);
 const q=document.createElement('canvas');q.width=512;q.height=256;window._lab=q;const tx=new THREE.CanvasTexture(q);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;window._labT=tx;const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.85),new THREE.MeshBasicMaterial({map:tx,transparent:true}));pl.position.set(0,-.5,.735);nb.add(pl)}
const nf=face(nb,.66,.33,.23,.38),na=limb(.12,NM,.17),nc=limb(.12,NM,.17),n1=limb(.13,NM,.13),n2=limb(.13,NM,.13),f1=sph(NM,scene,[.2,.12,.28],[0,0,0]),f2=sph(NM,scene,[.2,.12,.28],[0,0,0]);
// Dinge
const mkPot=(g,m,r,h)=>{const o=mesh(new THREE.CylinderGeometry(r,r*.74,h,44),m,g);o.position.y=h/2;const k=mesh(new THREE.CylinderGeometry(r*1.1,r*1.1,h*.24,44),m,g);k.position.y=h*.88;const e=mesh(new THREE.CylinderGeometry(r*.95,r*.95,.04,40),M(S1),g);e.position.y=h*1.005};
const IT=[0,1,2,3].map(()=>{const g=new THREE.Group();scene.add(g);return g});const IH=[.85,.62,2.1,1.0];
mkPot(IT[0],M(WH),.55,.85);{const a=sph(M(S1),IT[1],[.95,.34,.62],[0,.32,0]);for(const s of[-1,1]){const e=sph(M(S1),IT[1],[.16,.2,.34],[s*.9,.36,0])}const l=mesh(new THREE.BoxGeometry(.8,.3,.06),M(WH),IT[1]);l.position.set(0,.34,.6)}
{const g=IT[2];mkPot(g,M(WH),.52,.62);cyl(M(S1),g,.09,.12,.7,.9);const L=M(S2),L2=M(S3);[[0,1.55,0,.55],[-.42,1.3,.1,.38],[.42,1.32,0,.4],[.1,1.3,.38,.38]].forEach(([x,y,z,r],i)=>sph(i%2?L2:L,g,[r,r*.92,r],[x,y,z]))}
{const g=IT[3];sph(M(S1),g,[.36,.32,.32],[0,.3,0]);const bl=mesh(new THREE.TorusGeometry(.345,.045,10,34),M(WH),g);bl.rotation.x=Math.PI/2;bl.position.y=.24;for(const q of[-1,1]){sph(M(S2),g,[.14,.09,.2],[q*.17,.07,.12]);sph(SK,g,[.09,.09,.09],[q*.36,.3,.1])}
 sph(SK,g,[.27,.25,.25],[0,.7,0]);for(const[a,b,c]of[[0,.5,.2],[-.13,.56,.18],[.13,.56,.18],[0,.38,.24]])sph(M(WH),g,[c,c*.95,c*.8],[a,b,.17]);sph(SK,g,[.09,.085,.1],[0,.69,.29]);for(const q of[-1,1]){const e=mesh(SPH,INK,g);e.scale.set(.042,.052,.03);e.position.set(q*.11,.77,.235);e.castShadow=false}
 const br=mesh(new THREE.TorusGeometry(.26,.07,12,34),M(S2),g);br.rotation.x=Math.PI/2;br.position.y=.86;const h=mesh(new THREE.ConeGeometry(.26,.42,30),M(S2),g);h.position.y=1.06;const h2=sph(M(WH),g,[.09,.09,.09],[.05,1.28,0]);g.children.forEach(o=>o)}
const CT=new THREE.Group();scene.add(CT);{mkPot(CT,M(WH),.8,.8);const c=M(S3);const s=mesh(new THREE.CapsuleGeometry(.42,.9,10,28),c,CT);s.position.y=1.4;for(const k of[-1,1]){const a=mesh(new THREE.CapsuleGeometry(.17,.35,8,18),c,CT);a.position.set(k*.72,1.55+k*.12,0);const h=mesh(new THREE.CapsuleGeometry(.16,.3,8,18),c,CT);h.rotation.z=Math.PI/2;h.position.set(k*.5,1.32+k*.12,0)}
 for(let i=0;i<34;i++){const a=i*2.4,y=.95+i*.032,o=mesh(new THREE.ConeGeometry(.022,.13,6),M(WH),CT);o.castShadow=false;o.position.set(Math.cos(a)*.44,y,Math.sin(a)*.44);o.quaternion.setFromUnitVectors(UP,v(Math.cos(a),0,Math.sin(a)))}}
const BP=new THREE.Group();scene.add(BP);const BX=-2.95,BZ=-1.1;BP.position.set(BX,0,BZ);{const m=M(S1,{side:THREE.DoubleSide}),o=mesh(new THREE.CylinderGeometry(.98,.72,1.35,48,1,true),m,BP);o.position.y=.675;const k=mesh(new THREE.TorusGeometry(1.0,.11,14,48),m,BP);k.rotation.x=Math.PI/2;k.position.y=1.35}
const DU=[];for(let i=0;i<64;i++){const o=mesh(SPH,M(WH,{transparent:true}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
// Ablauf
const arc=(a,b,k,h)=>a.clone().lerp(b,k).add(v(0,Math.sin(Math.PI*k)*h,0));
const PSI=1.02;
function load(t){let L=.12*eo((t-POT)/.12)+.26*eo((t-SACK)/.14)+.37*eo((t-TREE)/.16)+.25*ss(GNOME+.15,GNOME+.85,t);L-=.4*ss(10.15,10.4,t)+.35*ss(10.4,10.65,t)+.2*ss(10.7,10.95,t);return Math.max(.03,L)}
let P={},cz=[],wipe=[540,900];
function pose(t){const L=load(t),hit=bump(t,POT)*.12+bump(t,SACK)*.2+bump(t,TREE)*.34+bump(t,GNOME)*.04;const strain=L>.6&&t<10.2?Math.sin(t*41)*.012*(L-.5)*2:0;
 const end=ss(11.2,12.0,t),bumpF=Math.sin(Math.PI*cl((t-12.95)/.5)),nod=t>7.55&&t<8.45?Math.sin((t-7.55)*Math.PI*2/.45)*.16:0;
 man.rotation.y=mix(PSI,.62,end);man.position.set(0,0,0);
 const hp=1.98-1.0*L-hit*.8+strain+(t<POT?Math.sin(t*5)*.03:0)+.04*Math.sin(t*3)*end,hz=-.5*L,lean=-.06-.3*L-hit*.2;
 const hip=v(0,hp,hz);sl.position.set(-.42,0,.1);sr.position.set(.42,0,.1);sl.rotation.y=-.25;sr.rotation.y=.25;
 ll.set(hip.clone().add(v(-.27,.02,0)),v(-.42,.62,.1),.88,.82,v(-.35,0,1));lr.set(hip.clone().add(v(.27,.02,0)),v(.42,.62,.1),.88,.82,v(.35,0,1));
 tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,strain);tor.scale.set(1+hit*.16,1-hit*.2,1+hit*.16);
 const ax=v(0,Math.cos(lean),Math.sin(lean)),neck=hip.clone().addScaledVector(ax,1.42-hit*.25);const calm=ss(6.7,7.15,t)*(1-ss(9.3,9.55,t)),up=ss(9.45,9.7,t)*(1-ss(10.3,10.7,t));
 head.position.copy(neck).addScaledVector(ax,.62).add(v(0,0,.06));
 const seeN=ss(11.4,12,t),hy=mix(mix(mix(-.62,-1.72,calm),-.15,up),-.05,seeN);head.rotation.set(-lean*.4+.08*L+nod+calm*.12-up*.2+hit*.35,hy,strain*2+calm*.08+hit*.1);
 const bl=Math.abs((t%2.6)-1.2)<.06?.12:1;const hap=ss(10.4,10.9,t);
 hf({blink:L>.9&&t<6.6?.3:bl,brow:mix(-.1-.42*L,.05,hap),up:hit*1.5+up*.7,mouth:hap>.5?.95:up>.5?-.2:t<1.9?.55-.25*ss(.5,.9,t):-(.35+L*.6),oh:up>.5&&hap<.5?1.2:0,big:1+up*.25+.25*Math.max(0,hit),lx:t<POT?.3:up>.5?.5:.15,ly:t<POT?.7:up>.5?.6:-.1});
 const hyy=hip.y+.62-.52*L-hit*.35,HZ=1.12;const lsh=neck.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rsh=neck.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
 let hl=v(-.52,hyy,HZ-.12),hr=v(.52,hyy,HZ-.12);if(t>12.3){const w=ss(12.5,12.95,t);hl.lerp(v(.62,neck.y+.05+Math.sin(t*4)*.02,1.12+bumpF*.1),0);hr.lerp(v(.95,neck.y-.5,1.45),w)}
 HL.position.copy(al.set(lsh,hl,.74,.74,v(-.7,-1,-.4)));HR.position.copy(ar.set(rsh,hr,.74,.74,v(.7,-1,-.4)));man.updateMatrixWorld();
 // Stapel in den Armen
 const base=man.localToWorld(v(0,hyy-.08,HZ)),tilt=strain*3+.09*Math.sin(t*2.2)*ss(TREE,TREE+.5,t)*(1-ss(10,10.4,t))+.12*bump(t,TREE,.8)+.05*bump(t,SACK)+.05*Math.sin(t*5.1)*ss(GNOME,GNOME+.4,t)*(1-ss(6.5,7,t));
 let h=0;const slot=[];for(let i=0;i<4;i++){slot.push(base.clone().add(v(h*tilt,h,0)));h+=IH[i]*(i==1?.93:1)}
 const N=nein(t,L);const nTop=N.p.clone().add(v(0,N.s*1.03*N.sy,0));
 const rel=[null,[10.62,.5,v(1.05,0,-2.1)],[10.36,.58,v(BX,.78,BZ)],[10.08,.62,nTop]];
 IT.forEach((g,i)=>{const t0=HITS[i],dt=t0-t;let p=slot[i].clone(),rz=-tilt,rx=0,sq=0;g.visible=dt<.62;if(dt>0){p.y+=13*dt+9*dt*dt;rz=dt*(i%2?-1.1:.9)}
  for(let j=i;j<4;j++)sq+=bump(t,HITS[j])*[.1,.16,.22,.02][j]*(i==1?1.4:1);
  if(rel[i]){const[a,d,q]=rel[i],k=cl((t-a)/d);if(k>0){p=arc(p,q,k,i==3?1.5:2.6);if(i==2)p.z-=Math.sin(Math.PI*k)*1.9;rz=mix(rz,i==2?Math.PI*2:i==3?-Math.PI*2:0,k);sq=k>=1?bump(t,a+d)*.25:-.12*Math.sin(Math.PI*k);if(i==3&&k>=1)rz=N.rz}}
  g.position.copy(p);g.rotation.set(rx,i==1?.35:i==3?.1:0,rz);g.scale.set(1+sq*.5,1-sq,1+sq*.5)});
 // Kaktus
 const cs=ss(8.62,9.0,t);const hold=v(1.75,5.15,.5),fd=v(4.5,0,-.6);let cp=hold.clone(),cr=0,csq=bump(t,CATCH)*.2;const d=CATCH-t;CT.visible=d<.62;if(d>0){cp.y+=11*d+6*d*d;cr=d*.5}else{cp.y-=.32*bump(t,CATCH);const k=eio((t-11.0)/.7);cp=arc(hold.clone().add(v(0,-.32*bump(t,CATCH),0)),fd,k,.5);csq+=bump(t,11.7)*.18}
 CT.position.copy(cp);CT.rotation.z=cr+Math.sin(t*3)*.03*(t>CATCH&&t<11?1:0);CT.scale.set(1+csq*.4,1-csq,1+csq*.4);
 narms(t,N,cp,base);BP.scale.setScalar(1);const bq=bump(t,4.55)*.12+bump(t,10.94)*.16;BP.scale.set(1+bq*.5,1-bq,1+bq*.5);P={hit,L,N}}
function nein(t,L){const A=v(-1.72,0,.1),B=v(-1.55,0,1.25),C=v(-1.2,0,-.35),D=v(BX,.02,BZ),E=v(3.05,0,.75);let p,s=.74,sq=0,rz=0,ry=.25,o={lx:.5,ly:.3,brow:-.4,mouth:-.5};
 if(t<1.15){p=A.clone();rz=.14+.05*Math.sin(t*6);p.x-=.06*Math.sin(t*3);sq=bump(t,POT)*.22;p.y+=t>POT?Math.max(0,Math.sin((t-POT)/.28*Math.PI))*(t<POT+.28?.35:0):0;o.ly=.5}
 else if(t<SACK){const k=ss(1.15,1.6,t);p=A.clone().lerp(B,k);p.y+=Math.abs(Math.sin(k*Math.PI*3))*.16;ry=.3;o={lx:.3,ly:.7,brow:.05,up:.3,mouth:-.4,oh:t>1.72?1:0};sq=-.1*ss(1.65,1.85,t)}
 else if(t<2.95){const j=cl((t-SACK)/.32),k=ss(2.34,2.85,t);p=B.clone().lerp(C,k);p.y+=Math.sin(j*Math.PI)*.9+Math.abs(Math.sin(k*Math.PI*4))*.14;ry=mix(.3,-1.2,ss(2.3,2.45,t))*(1-ss(2.75,2.95,t));o={big:1.35,brow:-.5,up:.7,oh:1.5,lx:.2,ly:.3};sq=j<1?-.15*Math.sin(j*Math.PI):0}
 else if(t<TREE){p=C.clone();p.x-=.4*ss(3.05,3.4,t);rz=.2*ss(3.05,3.4,t);p.x+=Math.sin(t*46)*.015;o={lx:.6,ly:.7,brow:-.5,up:.2,mouth:-.8}}
 else if(t<4.55){const k=cl((t-TREE-.02)/.68);p=arc(C.clone().add(v(-.4,0,0)),D.clone(),eo(k*.8)/eo(.8),3.0);p.z+=Math.sin(k*Math.PI)*.9;rz=-k*Math.PI*2;o={big:1.4,brow:-.5,up:.8,oh:1.7};sq=-.18*Math.sin(k*Math.PI)}
 else if(t<JUMP){p=D.clone();const duck=.55*(1-ss(4.95,5.3,t))+.5*ss(GNOME,GNOME+.1,t)*(1-ss(6.25,6.75,t));p.y+=.62-duck*1.35+.16*ss(7.0,7.4,t)-.5*ss(8.5,8.66,t);ry=.35;p.x+=t<6.4?Math.sin(t*46)*.012:0;const me=t>7.1&&t<8.45;o={lx:.75,ly:.25,brow:mix(-.5,-.15,ss(7.2,7.8,t)),up:me?.5:.1,big:me?1.15:1,mouth:t>8.0?.6:-.4,blink:t>7.45&&t<7.57||t>5.0&&t<5.1?.1:1};if(t>8.4){o={lx:.4,ly:.95,brow:.3,up:.3,mouth:-.2}}sq=.28*ss(8.5,8.68,t)}
 else{const k=cl((t-JUMP)/(CATCH-.08-JUMP));p=arc(D.clone().add(v(0,.2,0)),E,k,3.1);p.z+=Math.sin(k*Math.PI)*1.6;rz=-(1-eo(1-k))*0-eio(k)*Math.PI*2;const g=back((t-CATCH+.02)/.32);s=mix(.74,1.12,t>CATCH-.02?g:0);sq=k<1?-.2*Math.sin(k*Math.PI):bump(t,CATCH)*.24;ry=mix(.1,-.28,ss(9.4,9.7,t));if(k>=1)rz=0;const fin=ss(11.7,12.2,t);p.x-=.55*fin;p.y+=k>=1?Math.max(0,Math.sin(cl((t-12.2)/.3)*Math.PI))*.12:0;o={lx:mix(-.5,-.6,fin),ly:t<11?.5:.25,brow:t<11.3?.32:0,up:.1+fin*.4,mouth:t<CATCH?-.2:t<10.6?.3:.95,blink:Math.abs((t%2.9)-1.9)<.06?.12:1};if(t>12.4)o.lx=t>14.3?0:-.5}
 const sy=1-sq,cy=p.y+(.34+1.05*sy)*s;const c=v(p.x,cy,p.z);NM.color.copy(cAP).lerp(cGR,ss(CATCH-.03,CATCH+.12,t));
 nb.position.copy(c);nb.rotation.set(0,ry,rz);nb.scale.set(s*(1+sq*.5),s*sy,s*(1+sq*.5));nf(o);
 // Beine
 const inPot=t>4.4&&t<JUMP+.05,air=p.y>.2&&!inPot;[[n1,f1,-1],[n2,f2,1]].forEach(([l,f,q])=>{const a=c.clone().add(v(q*.36*s,-.92*s*sy,0).applyEuler(nb.rotation));const wk=(t>1.15&&t<1.6)||(t>2.34&&t<2.85)?Math.sin(t*34+q*1.57)*.22:0;let b=air?a.clone().add(v(q*.16*s+Math.sin(t*30+q)*.1,-.42*s,.1).applyEuler(nb.rotation)):v(p.x+q*.4*s,p.y+.1*s+Math.max(0,wk)*.5,p.z+.08+wk);l.set(a,b,.3*s,.3*s,v(q*.3,0,1),s);f.position.copy(b).add(v(0,0,.08*s));f.scale.set(.21*s,.13*s,.3*s);f.rotation.y=ry;l.g.visible=f.visible=!inPot});
 return{p:c,s,sy,rz,ry,g:p}}
function narms(t,N,cp){const{p:c,s,sy}=N,R=(x,y,z)=>c.clone().add(v(x*s,y*s*sy,z*s).applyEuler(nb.rotation)),sL=R(-.93,-.1,.1),sR=R(.93,-.1,.1);let a=R(-1.25,-.75,.35),b=R(1.25,-.75,.35);const wv=q=>R(q*1.45,.75+Math.sin(t*28+q)*.35,.4);let bl=v(-1,-.4,.2),br=v(1,-.4,.2);
 if(t<1.15){b=R(1.15,.0,.6);a=R(-1.2,-.7,.4)}
 else if(t<SACK){const k=ss(1.5,1.8,t);b=R(1.2,-.75,.35).lerp(R(1.3,1.15+Math.sin(t*20)*.06,.45),k)}
 else if(t<2.95){a=wv(-1);b=wv(1)}
 else if(t<TREE){a=R(-.4,-.12,.95);b=R(.4,-.12,.95)}
 else if(t<4.55){a=wv(-1);b=wv(1)}
 else if(t<JUMP){const me=ss(7.35,7.6,t)*(1-ss(8.35,8.5,t));a=v(BX-.5,1.46,BZ+.86);b=v(BX+.5,1.46,BZ+.86).lerp(R(.3,-.1+Math.sin(t*16)*.04*me,1.0),me);const lo=c.y<1.15;na.g.visible=nc.g.visible=!lo;}
 else if(t<CATCH-.1){a=wv(-1);b=wv(1)}
 if(t>4.4&&t<JUMP){}else na.g.visible=nc.g.visible=true;
 if(t>CATCH-.22){const k=ss(CATCH-.22,CATCH-.05,t),dn=ss(11.65,12.0,t);const palm=cp.clone().add(v(0,-.12,.1));a=R(-1.2,.2,.4).lerp(palm,k);if(dn>0)a.lerp(R(-1.25,-.5,.5),dn);b=R(1.35,-.45,.3);const hipb=R(1.02,-.5,.45);b.lerp(hipb,1);br=v(1,.2,0);
  if(t>12.3){const w=ss(12.5,12.95,t);const q=man.localToWorld(HR.position.clone()),x=q.clone().add(v(.36,.0,.0));a.lerp(x,w);bl=v(0,-1,.4)}}
 const la=q=>Math.max(.55*s,q*.51);na.set(sL,a,la(sL.distanceTo(a)),la(sL.distanceTo(a)),bl,s);nc.set(sR,b,la(sR.distanceTo(b)),la(sR.distanceTo(b)),br,s)}
const KA=[[0,182,-.4,1470],[1.9,176,-.4,1475],[3.7,160,-.35,1490],[4.6,150,-.5,1495],[6.5,150,-.5,1495],[7.4,158,-.85,1495],[8.5,156,-.8,1495],[9.2,126,.72,1510],[11.2,126,.75,1500],[12.6,115,1.08,1262],[17,117,1.08,1262]];
function camAt(t){let i=1;while(i<KA.length-1&&t>KA[i][0])i++;const a=KA[i-1],b=KA[i],k=ss(a[0],b[0],t);return[1,2,3].map(j=>mix(a[j],b[j],k))}
function draw3d(t){pose(t);let[pp,cx,gy]=camAt(t);const im=[.05,.1,.3,.03].reduce((s,a,i)=>s+(t>HITS[i]?a*Math.exp(-(t-HITS[i])*8):0),0)+(t>CATCH?.22*Math.exp(-(t-CATCH)*8):0);
 const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(gy-960)/pp;const sx=Math.sin(t*71)*im,sy=Math.cos(t*63)*im;cam.position.set(cx+sx,cy+sy+d*.10,d*.995);cam.lookAt(cx+sx*.5,cy+sy*.4,0);cam.updateMatrixWorld();
 const nk=ss(CATCH,CATCH+.5,t);hemi.groundColor.set(BG).lerp(new THREE.Color(S3),nk);floor.material.opacity=mix(.3,.65,nk);floor.material.color.set(nk>.5?0x000814:NB);
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,x,y,z,n,s)=>{const a=(t-t0)/.6;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,r=eo(a)*s;o.visible=true;o.position.set(x+Math.cos(an)*r*1.4,y+.12+Math.abs(Math.sin(an*2.3))*r*.4,z+Math.sin(an)*r*.8);o.scale.setScalar(.13*s*(1-a)+.001)}};
 puff(SACK,.2,0,.4,12,1.2);puff(TREE,.2,0,.4,18,2.0);puff(CATCH,3.05,0,.75,14,1.7);puff(11.7,4.5,0,-.6,10,1.1);puff(11.12,1.05,0,-2.1,10,1.0);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
const pj=p=>{const q=p.clone().project(cam);return[(q.x+1)/2*W,(1-q.y)/2*H]};
function comp(t){draw3d(t);y.fillStyle=BG;y.fillRect(0,0,W,H);if(t>CATCH){const[X,Y]=pj(v(1.75,5.0,.5));y.fillStyle=NB;y.beginPath();y.arc(X,Y,eio((t-CATCH)/.42)*1750,0,7);y.fill()}y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.45,['Wo versteckt sich','dein Nein?']],[3.45,6.6,['«Kannst du das','auch noch?»']],[6.6,9.44,['Es ist nur','schüchtern.']],[9.6,12.72,['«Heute nicht.','Morgen gern.»']],[12.76,99,['Sag heute','einmal Nein.']]];
const LG=new Image();
function draw2d(t){TX.forEach(([a,b,l],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1,Y=i==4?470:360,fs=112;x.globalAlpha=o;x.fillStyle=i>2?WH:NB;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,Y+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const e=ss(12.76,13.0,t);if(e>0){x.globalAlpha=e;x.drawImage(LG,92,254,84,84);x.fillStyle=WH;x.font='800 44px Inter';x.letterSpacing='-1.3px';x.fillText('Gleiswechsel',196,312);x.globalAlpha=1}
 const k=t>13.2?back((t-13.2)/.35):0;if(k>0){x.save();x.translate(92+340,1384);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-340,-58,680,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.textAlign='left';x.fillText('Link in der Bio',-296,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(222,0);x.lineTo(290,0);x.moveTo(268,-21);x.lineTo(290,0);x.lineTo(268,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await Promise.all([800].map(w=>document.fonts.load(w+' 80px "Inter"')));{const c=window._lab.getContext('2d');c.fillStyle=NB;c.font='800 178px Inter';c.letterSpacing='-7px';c.textAlign='center';c.textBaseline='middle';c.fillText('Nein',253,134);window._labT.needsUpdate=true}
LG.src='data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="168" height="168" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#0B1A2E" stroke="#39E06A" stroke-width="5"/><path d="M42 12V88M54 12V88" stroke="#5B6F8C" stroke-width="3"/><path d="M38 22H58M38 32H58M38 42H58M38 52H58M38 62H58M38 72H58M38 82H58" stroke="#33465F" stroke-width="3"/><path d="M48 72C50 52 62 40 74 22" fill="none" stroke="#39E06A" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="72" r="3.5" fill="#FFF"/></svg>`);await LG.decode();window.ready=true;
