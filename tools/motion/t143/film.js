import * as THREE from './node_modules/three/build/three.module.js';
// t143 Eine von vier. Szene als draw(t). Technik (limb, face, Staub) von t140, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const BG='#FFD166',HI=0x8ec5ff,NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP='#FFB38A',S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const TURN=7.8,THUNK=4.55;
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.localClippingEnabled=true;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.9);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:60});key.position.set(-4,9,19);key.target.position.set(0,0,0);scene.add(key,key.target);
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

// Vier Räume, 2 x 2. Oben: Werkstatt, Paketband. Unten: Küche, Pflege
const RW=3.6,RH=3.95,GX=1.92,GY=2.12,ROOM=[[-GX,GY],[GX,GY],[-GX,-GY],[GX,-GY]].map(([x,y])=>v(x,y-RH/2,0));
const MW=M(WH),MB=M(NB,{roughness:.95}),FL=[],clip=[new THREE.Plane(v(-1,0,0),GX+RW/2-.08),new THREE.Plane(v(1,0,0),-(GX-RW/2+.08))];
const box=(m,p,w,h,d,x,y,z)=>{const o=mesh(new THREE.BoxGeometry(w,h,d),m,p);o.position.set(x,y,z);return o};
ROOM.forEach((c,i)=>{const g=new THREE.Group();g.position.copy(c);scene.add(g);box(MB,g,RW,RH,.1,0,RH/2,-1.45);const f=M(S1);box(f,g,RW,.16,2.9,0,.0,0);FL.push(f);box(MW,g,RW+.3,.15,3.0,0,-.12,0);box(MW,g,RW+.3,.15,3.0,0,RH-.02,0);if(i!=1)box(MW,g,.15,RH,3.0,-RW/2-.07,RH/2-.05,0);if(i!=0)box(MW,g,.15,RH,3.0,RW/2+.07,RH/2-.05,0)});
box(MB,scene,.6,RH,.1,0,GY,-1.46);{const f=M(S1);box(f,scene,.3,.16,2.9,0,ROOM[0].y,0);FL.push(f)}box(MW,scene,.5,.15,3.0,0,ROOM[0].y+RH-.02,0);
const wall=box(MW,scene,.24,RH,3.0,0,GY-.05,0);
function mkMan(o){const g=new THREE.Group();scene.add(g);g.scale.setScalar(.66);const cp=o.clip?{clippingPlanes:clip}:{},SK=M(S3,{emissive:S3,emissiveIntensity:.18,...cp}),SH=M(o.shirt,cp),PA=M(o.pants,cp),AC=M(o.acc,cp),HA=M(o.hair,cp);
 const ll=limb(.27,PA,.25,g),lr=limb(.27,PA,.25,g),al=limb(.2,SH,.18,g),ar=limb(.2,SH,.18,g),sl=sph(SH,g,[.29,.2,.46],[0,0,0]),sr=sph(SH,g,[.29,.2,.46],[0,0,0]),HL=sph(SK,g,[.24,.24,.24],[0,0,0]),HR=sph(SK,g,[.24,.24,.24],[0,0,0]);
 const tor=new THREE.Group();g.add(tor);const b=mesh(new THREE.CapsuleGeometry(.6,.75,10,28),SH,tor);b.position.y=.78;sph(PA,tor,[.635,.46,.62],[0,.24,0]);if(o.apron){const a=mesh(new THREE.CylinderGeometry(.625,.7,1.12,40,1,true,-.85,1.7),M(o.acc,{side:THREE.DoubleSide,...cp}),tor);a.position.set(0,.5,.02)}
 const head=new THREE.Group();g.add(head);sph(SK,head,[.74,.76,.72],[0,0,0]);for(const s of[-1,1])sph(SK,head,[.12,.17,.14],[s*.73,-.05,0]);sph(SK,head,[.12,.11,.13],[0,-.12,.72]);
 if(o.hat=='chef'){const c=mesh(new THREE.CylinderGeometry(.64,.6,.5,36),AC,head);c.position.y=.72;for(const[x,z]of[[-.35,.1],[.35,.1],[0,.3],[0,-.3]])sph(AC,head,[.4,.32,.4],[x,1.05,z])}
 else if(o.hat=='helm'){const c=mesh(new THREE.SphereGeometry(.84,36,18,0,7,0,1.5),AC,head);c.position.y=.12;const r=mesh(new THREE.CylinderGeometry(.95,.95,.08,40),AC,head);r.position.set(0,.2,.12)}
 else if(o.hat=='bun'){const c=mesh(new THREE.SphereGeometry(.8,36,20,0,7,0,1.25),HA,head);c.rotation.x=-.4;sph(HA,head,[.3,.28,.3],[0,.95,-.25])}
 else{const c=mesh(new THREE.SphereGeometry(.8,36,20,0,7,0,1.2),HA,head);c.rotation.x=-.45;c.position.y=.03;for(const[x,r]of[[-.25,.2],[.05,.26],[.32,.18]])sph(HA,head,[r,r*.8,r],[x,.72,.2])}
 let mark=null;if(o.mark){mark=new THREE.Group();head.add(mark);const d=new THREE.Mesh(new THREE.CircleGeometry(.2,30),new THREE.MeshBasicMaterial({color:HI,...cp,side:2}));d.position.set(0,.47,.66);d.rotation.x=-.62;mark.add(d);const e=new THREE.Mesh(new THREE.RingGeometry(.1,.14,30),new THREE.MeshBasicMaterial({color:NB,...cp,side:2}));e.position.set(0,.473,.668);e.rotation.x=-.62;mark.add(e)}
 const n0=head.children.length,f=face(head,.63,.26,.16);if(o.clip)head.children.slice(n0).forEach(m=>{m.material=m.material.clone();m.material.clippingPlanes=clip});
 return{g,head,HL,HR,mark,set(p){const hp=(p.hip??1.95)-(p.hit||0)*.4,lean=p.lean||0,hip=v(0,hp,p.hz||0);sl.position.set(-.38,.16+(p.fl||0),.15);sr.position.set(.38,.16+(p.fr||0),.15);
  ll.set(hip.clone().add(v(-.27,.02,0)),v(-.38,.34+(p.fl||0),.05),1.0,.9,v(-.2,0,1));lr.set(hip.clone().add(v(.27,.02,0)),v(.38,.34+(p.fr||0),.05),1.0,.9,v(.2,0,1));tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,p.roll||0);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(p.roll||0),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62).add(v(0,0,.06));head.rotation.set(...(p.head||[0,0,0]));const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.76,.76,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.76,.76,v(1,-.7,-.3)));f(p.f||{});g.updateMatrixWorld()}}}
const A=mkMan({shirt:HI,pants:S1,acc:0xffffff,hair:S2,hat:'helm'}),Bm=mkMan({shirt:0xffffff,pants:S1,acc:HI,hair:S2,clip:1,mark:1,apron:1}),Cm=mkMan({shirt:0xffffff,pants:S1,acc:0xffffff,hair:S2,hat:'chef'}),Dm=mkMan({shirt:HI,pants:S2,acc:0xffffff,hair:S2,hat:'bun'});
const pin=(o,i,x,z=-.35,y=.08)=>o.g.position.copy(ROOM[i]).add(v(x,y,z));
// Werkstatt: Zahnrad mit Ständer, Schraubenschlüssel
const GM=M(WH),gear=new THREE.Group();scene.add(gear);{const s=new THREE.Shape(),n=10;for(let i=0;i<n*4;i++){const a=i/(n*4)*Math.PI*2,r=(i%4<2)?.72:.55;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}s.closePath();const h=new THREE.Path();h.absarc(0,0,.2,0,7);s.holes.push(h);const o=mesh(new THREE.ExtrudeGeometry(s,{depth:.24,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),GM,gear);o.position.z=-.12}
const stand=box(M(S2),scene,.22,1.5,.22,0,0,0);
const wrench=()=>{const g=new THREE.Group();scene.add(g);box(M(S3),g,.13,.75,.09,0,.3,0);const t=mesh(new THREE.TorusGeometry(.15,.065,10,24,4.6),M(S3),g);t.position.y=.78;t.rotation.z=2.4;return g},w1=wrench(),w2=wrench();
// Paketband
const BY=ROOM[1].y+1.12,BZ=.75;box(M(S2),scene,RW-.02,.2,.95,GX,BY-.1,BZ);box(M(S1),scene,.2,1.05,.6,GX-1.2,BY-.65,BZ);box(M(S1),scene,.2,1.05,.6,GX+1.2,BY-.65,BZ);const rib=[];for(let i=0;i<9;i++)rib.push(box(M(S3,{clippingPlanes:clip}),scene,.05,.012,.94,0,BY+.005,BZ));
const PK=[];for(let i=0;i<9;i++){const g=new THREE.Group();scene.add(g);box(M(HI,{clippingPlanes:clip}),g,.5,.42,.5,0,.21,0);box(M(WH,{clippingPlanes:clip}),g,.12,.43,.51,0,.211,0);PK.push(g)}
const stamp=new THREE.Group();scene.add(stamp);{cyl(MW,stamp,.17,.2,.12,.06);cyl(MW,stamp,.05,.07,.26,.24);sph(MW,stamp,[.1,.1,.1],[0,.42,0])}
const pis=new THREE.Group();scene.add(pis);{const cy=[new THREE.Plane(v(0,-1,0),GY+RH/2-.1)];cyl(M(WH,{clippingPlanes:cy}),pis,.24,.24,.14,.07);cyl(M(S3,{clippingPlanes:cy}),pis,.07,.07,2.4,1.3)}
// Küche und Pflege
const pan=new THREE.Group();scene.add(pan);{const d=cyl(M(S2),pan,.46,.38,.12,0);const h=mesh(new THREE.CapsuleGeometry(.05,.5,6,12),M(S2),pan);h.rotation.z=Math.PI/2;h.position.set(-.62,0,0)}const cake=cyl(M(0xffd166),scene,.34,.34,.07,0);
const herd=box(MW,scene,1.5,1.0,.8,ROOM[2].x+.95,ROOM[2].y+.55,.75);[-.35,.1,.55].forEach(q=>{const o=sph(M(HI),scene,[.07,.07,.05],[ROOM[2].x+.85+q,ROOM[2].y+.85,1.16])});
const baby=new THREE.Group();scene.add(baby);{const a=mesh(new THREE.CapsuleGeometry(.24,.42,10,24),MW,baby);a.rotation.z=Math.PI/2;sph(M(S3,{emissive:S3,emissiveIntensity:.2}),baby,[.2,.2,.18],[-.34,.05,.1]);for(const q of[-1,1]){const e=mesh(SPH,INK,baby);e.scale.set(.035,.012,.02);e.position.set(-.35+q*.07,.08,.27);e.castShadow=false}}
const bed=box(MW,scene,1.0,.5,.9,ROOM[3].x+1.2,ROOM[3].y+.35,.5);box(M(HI),scene,1.0,.14,.92,ROOM[3].x+1.2,ROOM[3].y+.65,.5);
const DU=[];for(let i=0;i<40;i++){const o=mesh(SPH,M(WH));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const L2=(m,p)=>m.g.localToWorld(v(...p)),INV=(m,p)=>m.g.worldToLocal(p.clone());
function pose(t){const SP=.9,per=.8,beat=(t-.4)/per,ph=beat-Math.floor(beat),down=Math.pow(Math.max(0,1-Math.min(ph,1-ph)*5),1.0);const go=ss(TURN,TURN+.35,t),end=ss(11.0,12,t);
 // Küche
 const kp=(t%1.2)/1.2,kc=ROOM[2];pin(Cm,2,-.55);const flick=Math.max(0,Math.sin(kp*Math.PI*2))*.16;Cm.set({hip:1.95+.03*Math.sin(t*5),head:[-.12*Math.sin(kp*Math.PI),.3,.05*Math.sin(t*3)],hl:[-.75,1.9,.35],hr:[.85,2.35+flick,1.0],f:{mouth:.8,lx:.5,ly:kp<.6?.6:-.1,brow:.0,blink:Math.abs((t%3.1)-2)<.06?.1:1}});const pw=L2(Cm,[1.75,2.38+flick,1.05]);pan.position.copy(pw);pan.rotation.z=flick*.5;const ck=cl((kp-.12)/.7);cake.position.copy(pw).add(v(0,.1+Math.sin(Math.PI*ck)*.95,0));cake.rotation.z=ck*Math.PI*2;
 // Pflege
 const sw=Math.sin(t*2.6);pin(Dm,3,-.35);Dm.set({hip:1.95+.03*sw,roll:sw*.06,head:[.28,.05,sw*.1],hl:[-.42+sw*.12,2.45,.95],hr:[.5+sw*.12,2.5,.95],f:{mouth:.8,lx:0,ly:-.8,blink:Math.abs((t%2.8)-1.4)<.06?.1:.75}});baby.position.copy(L2(Dm,[sw*.12+.02,2.72,1.12]));baby.rotation.z=sw*.1;
 // Werkstatt
 const join=ss(9.05,9.6,t),gx=mix(ROOM[0].x+.85,0,ss(TURN+.2,TURN+.75,t)),gy=ROOM[0].y+1.95;const ga=t<9.5?(Math.floor(t/.6)+eio(((t%.6)/.6-.3)/.5))*.45:7.3+(t-9.5)*2.2;gear.position.set(gx,gy,.35);gear.rotation.z=-ga;stand.position.set(gx,ROOM[0].y+1.0,.1);
 const wk=t<9.5?Math.sin(t*10.4)*.18:Math.sin((t-9.5)*6)*.2,hi=Math.sin(Math.PI*cl((t-12.1)/.55)),toss=cl((t-8.4)/.5),ax=mix(-.75,.15,ss(TURN+.2,TURN+.75,t));pin(A,0,ax);const lookB=ss(7.6,7.9,t)*(1-ss(9.2,9.5,t))+ss(11.9,12.1,t);
 const aw=L2(A,[.95,2.35+wk,1.0]);let ahr=[.95,2.35+wk,1.05],ahl=[-.8,1.75,.3];if(t>7.9&&t<9.2){const k=ss(8.15,8.38,t)*(1-ss(8.42,8.6,t));ahl=[-.8+1.3*k,1.75+1.6*k,.5+.5*k]}if(t>11.9)ahr=[mix(.95,1.25,ss(11.9,12.1,t)),mix(2.35+wk,3.1,ss(11.9,12.1,t)),.9];
 A.set({hip:1.95+.02*Math.sin(t*6),head:[.05,mix(.35,.75,lookB),0],hl:ahl,hr:ahr,f:{mouth:.85,lx:.6,ly:mix(-.1,.05,lookB),up:lookB*.5,blink:Math.abs((t%2.7)-.9)<.06?.1:1}});w1.position.copy(L2(A,ahr));w1.rotation.z=-.9+wk*.5;
 wall.position.y=GY-.05-(RH+.4)*0;wall.scale.y=Math.max(.001,1-eio((t-TURN)/.45));wall.position.y=GY-.05+RH/2*(1-wall.scale.y);wall.visible=t<TURN+.45;
 // Paketband: die Hauptperson
 const beltT=t;rib.forEach((r,i)=>{r.position.x=GX-1.8+((i*.4+beltT*SP)%3.6)});
 const asleep=t>THUNK-.05&&t<6.95,yawn=ss(1.05,1.25,t)*(1-ss(1.7,1.85,t)),self=ss(1.95,2.12,t)*(1-ss(2.45,2.65,t)),tilt=ss(3.95,4.4,t),drop=t<THUNK?Math.pow(cl((t-4.35)/.2),2):1;
 const stand0=t<THUNK||t>7.3;let x=0,z=-.35;const bx=mix(0,-.62,join);pin(Bm,1,bx);Bm.g.rotation.set(0,0,0);
 const sy=1.98+(1-down)*.55;let hr=[.35,sy,1.55],hl=[-.7,1.85,.75],hd=[.12,0,.04*Math.sin(t*2)],f={mouth:.25,blink:.55,lx:.1,ly:-.5,brow:-.1},hip=1.95,lean=.12,hit=0,arc1=0;
 if(yawn>0){hd=[-.25*yawn,.1,.1*yawn];f={oh:1+1.4*yawn,blink:.12,up:.6*yawn,brow:-.2};hl=[mix(-.7,-.2,yawn),mix(1.85,3.35,yawn),1.2]}
 if(t>1.85&&t<4.6){hl=[-.75,1.85,.75];f={mouth:-.12,blink:.5,lx:0,ly:-.3,brow:-.05}}
 if(self>0){hr=[mix(.35,.12,self),mix(sy,4.42-.35*bump(t,2.3),self),mix(1.5,1.02,self)];hd=[-.1*self+bump(t,2.3)*.2,0,0];f={mouth:-.1,blink:1,lx:0,ly:.95,up:.4,brow:0}}
 if(t>2.65&&t<3.9){f={mouth:.12,blink:.6,lx:.0,ly:.7,up:.2}}
 if(t>2.7&&t<4.4){const k1=Math.sin(Math.PI*cl((t-2.7)/.35)),k2=Math.sin(Math.PI*cl((t-3.2)/.35)),k=Math.max(k1,k2);hl=[mix(-.75,-.35,k),mix(1.85,4.4,k),.8]}
 if(tilt>0&&t<THUNK){hd=[.25*tilt,0,.18*Math.sin(t*3)*tilt];f={mouth:-.05,blink:mix(.6,.08,tilt)};lean=.12+drop*.9;hr=[.45,1.95,1.45]}
 let mode=0;if(t>=THUNK&&t<7.35){mode=1}
 if(mode){// liegt auf dem Band, faehrt rechts hinaus und links wieder herein
  const tr=t-THUNK;let px=.0+tr*2.0;if(px>3.0)px-=6.0;px=t>6.85?mix(px,0,0):px;const xs=t<6.85?(()=>{const p=(t-THUNK-.15);const q=p<0?0:p*2.55;return q>2.95?Math.min(0,q-5.87):q})():0;
  const up=back(cl((t-6.98)/.36)),ly=1-up;const wob=bump(t,THUNK)*.25;Bm.g.position.set(GX+xs+1.35*ly,mix(ROOM[1].y+.08,BY+.42,ly)+Math.sin(Math.PI*cl((t-6.98)/.36))*.12,mix(-.35,BZ+.02,ly));Bm.g.rotation.set(0,0,Math.PI/2*ly*1.0);
  hl=[mix(-.9,-.75,ly),mix(1.6,2.6,ly),.6];hr=[.75,mix(1.8,1.5,ly),.5];hd=[mix(0,.0,ly),ly*.35,wob*.4+Math.sin(t*2.2)*.05*ly];lean=0;hip=1.95;hit=wob;
  const wake=ss(6.72,6.82,t);f=wake>.5?{big:1.3,up:.8,oh:1.1,lx:0,ly:0}:{blink:.07,mouth:.18,brow:0};if(t>4.7&&t<6.7)f.oh=.6+.5*Math.sin(t*5)}
 if(t>=7.35){const ask=ss(7.4,7.6,t)*(1-ss(8.35,8.6,t));const cat=ss(8.62,8.85,t);hd=[0,-.75,0];f={mouth:.8,lx:-.6,ly:.1,up:.5,brow:0,blink:Math.abs((t%2.4)-1.1)<.06?.1:1};hl=[-.8,1.8,.4];hr=[mix(.75,.95,ask),mix(1.8,4.25+Math.sin(t*14)*.08,ask),.5];
  if(cat>0)hl=[mix(-.8,-.55,cat),mix(1.8,3.3,cat)-ss(8.95,9.3,t)*.9,mix(.4,1.1,cat)];if(t>9.5){hl=[-.85,2.35-wk,1.05]}if(t>11.9){hl=[mix(-.85,-1.25,ss(11.9,12.1,t)),mix(2.35-wk,3.1,ss(11.9,12.1,t)),.9];hr=[.8,1.8+.0,.4]}
  const wl=ss(9.05,9.1,t)*(1-ss(9.55,9.6,t));hip=1.95+.04*Math.abs(Math.sin(t*6));Bm._w=wl;hit=0}
 Bm.set({hip,lean,hit,hl,hr,head:hd,f,fl:Bm._w&&t>9?Math.max(0,Math.sin(t*22))*.18:0,fr:Bm._w&&t>9?Math.max(0,-Math.sin(t*22))*.18:0});Bm.mark.visible=t>2.31;
 // Stempel in der Hand, später Kolben
 if(t<THUNK){stamp.position.copy(L2(Bm,hr)).add(v(0,-.42,.05));stamp.rotation.set(self*(-Math.PI/2.4),0,0);if(self>.05)stamp.position.copy(L2(Bm,hr)).add(v(0,-.28*(1-self)-.02,-.16*self))}else{const k=cl((t-THUNK)/.3);stamp.position.set(GX+.62+.3*k,BY+.0+Math.sin(Math.PI*k)*.5,BZ+.2);stamp.rotation.set(0,0,-1.4*k)}stamp.visible=t<5.2;
 const pd=ss(9.6,10,t),pb=down;pis.visible=t>9.55;pis.position.set(GX+.55,BY+.44+(1-pb)*.5+(1-pd)*2.4,BZ);
 // Pakete: stehen bei jedem Schlag genau unter dem Stempel
 PK.forEach((g,i)=>{const sx=t>9?.55:.23;let q=((i*.72+t*SP-.36)%6.48+6.48)%6.48-2.88;g.rotation.set(0,0,0);g.position.set(GX+q+.23,BY,BZ);g.visible=Math.abs(q)<2.3;if(t>THUNK-.1&&t<7.4&&Math.abs(q+.23-(Bm.g.position.x-GX-.7))<1.7)g.visible=false});
 const top=n=>{Bm.head.updateWorldMatrix(true,false);return Bm.head.localToWorld(v(0,.82+n*.62,.02))};[0,1].forEach(n=>{const g=HP[n],a=2.7+n*.5,k=cl((t-a)/.35);g.visible=t>a&&t<5.1;if(!g.visible)return;let p=v(GX-.9,BY,BZ).lerp(top(n),k).add(v(0,Math.sin(Math.PI*k)*.35,0)),rz=k*Math.PI*0;if(k>=1){Bm.head.getWorldQuaternion(g.quaternion);p=top(n)}else g.rotation.set(0,0,0);const d=t-THUNK+.06;if(d>0){p=FP[n].clone().add(v((n?1.2:-1.3)*d,2.2*d-9*d*d,1.1*d));g.rotation.set(d*5,0,d*(n?-6:6))}else FP[n]=p.clone();g.position.copy(p)});
 // Wurf des Schlüssels
 const from=L2(A,[.5,3.35,1.0]),to=L2(Bm,hl);w2.visible=t>8.15&&t<99;w2.position.copy(t<8.4?L2(A,ahl):from.lerp(to,toss)).add(v(0,Math.sin(Math.PI*toss)*.75,0));w2.rotation.z=toss<1?-toss*Math.PI*4:(t>9.5&&t<11.95?.9-wk*.5:.2);if(t<7.95)w2.visible=false;
 const g1=new THREE.Color(S1).lerp(new THREE.Color(GR),go);GM.color.set(WH).lerp(new THREE.Color(GR),go);GM.emissive.set(GR).multiplyScalar(.12*go);[0,1,4].forEach(i=>{FL[i].color.copy(g1);FL[i].emissive.set(GR).multiplyScalar(.25*go)});return{hi}}
const HP=[0,1].map(()=>{const g=new THREE.Group();scene.add(g);box(M(HI),g,.5,.42,.5,0,.21,0);box(MW,g,.12,.43,.51,0,.211,0);g.scale.setScalar(.92);return g}),FP=[v(0,0,0),v(0,0,0)];
// Kamera: [Zeit, Pixel pro Einheit, Mitte x, Weltpunkt y, Bildpunkt y]
const KA=[[0,117,0,0,1040],[3.75,121,0,0,1040],[4.4,214,GX,GY,1035],[6.9,222,GX,GY,1040],[7.7,125,0,GY,880],[10.9,128,0,GY,885],[11.9,85,0,0,962],[15,86,0,0,962]];
function camAt(t){let i=1;while(i<KA.length-1&&t>KA[i][0])i++;const a=KA[i-1],b=KA[i],k=eio(cl((t-a[0])/(b[0]-a[0])));return[1,2,3,4].map(j=>mix(a[j],b[j],i==1||i==3||i==5||i==7?cl((t-a[0])/(b[0]-a[0])):k))}
function draw3d(t){pose(t);const[pp,cx,wy,sy0]=camAt(t);const im=[[2.3,.03],[THUNK,.09],[TURN+.42,.06],[8.9,.02]].reduce((s,[a,k])=>s+(t>a?k*Math.exp(-(t-a)*8):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=wy+(sy0-960)/pp,sx=Math.sin(t*71)*im,sy=Math.cos(t*63)*im;const yw=.0+.10*Math.sin(t*.5+.6)*(1-ss(11,12,t));
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy,Math.cos(yw)*d+.6);cam.lookAt(cx+sx,cy+sy,.6);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,Z,n,s)=>{const a=(t-t0)/.55;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,r=eo(a)*s;o.visible=true;o.position.set(X+Math.cos(an)*r*1.3,Y+.08+Math.abs(Math.sin(an*2.3))*r*.5,Z+Math.sin(an)*r*.5);o.scale.setScalar(.11*s*(1-a)+.001)}};puff(THUNK,GX,BY,BZ+.2,12,.9);puff(TURN+.4,0,ROOM[0].y+.1,.6,12,1.1);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=BG;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.85,['Wer von den vier','langweilt sich?'],108],[3.85,7.35,['Fast ein Viertel.','Mindestens manchmal.'],84],[7.45,10.95,['«Was kann ich','Neues lernen?»'],112],[11.0,99,['Frag das heute','dein Team.'],100]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=NB;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i==3?402:345)+j*fs*1.06+(1-k)*30));if(i==1){x.font='700 30px Inter';x.letterSpacing='-.3px';x.fillText('Angestellte in der Schweiz. Quelle: HR-Barometer 2024',94,496)}x.globalAlpha=1});
 const e=ss(11.0,11.25,t);if(e>0){x.globalAlpha=e;x.drawImage(LG,92,246,72,72);x.fillStyle=NB;x.font='800 40px Inter';x.letterSpacing='-1.2px';x.fillText('Gleiswechsel',182,296);x.globalAlpha=1}
 const k=t>11.9?back((t-11.9)/.35):0;if(k>0){x.save();x.translate(540,1392);x.scale(k,k);x.fillStyle=NB;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=WH;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=WH;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
const LG=new Image();
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await Promise.all([800].map(w=>document.fonts.load(w+' 80px "Inter"')));LG.src='data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="168" height="168" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#0B1A2E" stroke="#39E06A" stroke-width="5"/><path d="M42 12V88M54 12V88" stroke="#5B6F8C" stroke-width="3"/><path d="M38 22H58M38 32H58M38 42H58M38 52H58M38 62H58M38 72H58M38 82H58" stroke="#33465F" stroke-width="3"/><path d="M48 72C50 52 62 40 74 22" fill="none" stroke="#39E06A" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="72" r="3.5" fill="#FFF"/></svg>`);await LG.decode();window.ready=true;
