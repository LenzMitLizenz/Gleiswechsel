import * as THREE from './node_modules/three/build/three.module.js';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
// t144 Passt schon. Szene als draw(t). Technik (limb, face, Staub) von t140/t143, Bildidee neu.
const W=1080,H=1920,V=THREE.Vector3,DUR=15.5;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
const NB='#0B1A2E',WH='#FFFFFF',GR='#39E06A',AP=0xffb877,CR=0xffe3c7,YE=0xffc533,BL=0x5b7cff,BD=0x3c57c9,S1=0x33465f,S2=0x4d5f78,S3=0xa9bcd0;
const L1=.35,POP=3.3,L2=4.1,UPL=4.95,HOP=5.55,L3=6.7,FALL=7.3,ASK=8.15,FING=8.75,GREEN=9.3,ASM=9.75,DONE=10.85,HOP2=10.95,SIT2=11.4;
const bump=(t,t0,d=.5)=>t<t0||t>t0+d*3?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,W/H,.5,200);
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.setClearColor(0,0);ren.localClippingEnabled=true;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0006;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:60});key.position.set(-4,9,19);key.target.position.set(0,0,0);scene.add(key,key.target);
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
// Werkstatt: helle Bühne auf Nachtblau
const RW=6.1,RH=5.0;const WM=M(CR,{roughness:.95});WM.color.multiplyScalar(.8);box(WM,scene,RW,RH,.2,0,RH/2-.1,-1.9);box(M(CR),scene,.2,RH,4.0,-RW/2-.02,RH/2-.1,0);box(M(CR),scene,.2,RH,4.0,RW/2+.02,RH/2-.1,0);box(M(WH),scene,RW+.24,.24,4.2,0,-.12,.05);
{const r=mesh(new THREE.CylinderGeometry(1.45,1.45,.05,60),M(BD,{roughness:.9}));r.position.set(-.25,.02,.25);const q=mesh(new THREE.CylinderGeometry(1.2,1.2,.055,60),M(BL,{roughness:.9}));q.position.set(-.25,.024,.25)}
{const g=new THREE.Group();scene.add(g);g.position.set(-1.75,3.55,-1.75);box(M(WH),g,1.7,1.5,.1,0,0,0);box(new THREE.MeshBasicMaterial({color:0xcfe0ff}),g,1.5,1.3,.1,0,0,.02).castShadow=false;box(M(WH),g,.08,1.4,.1,0,0,.05);box(M(WH),g,1.6,.08,.1,0,0,.05);box(M(AP),g,1.95,.12,.3,0,-.82,.1)}
{const g=new THREE.Group();scene.add(g);g.position.set(1.55,3.6,-1.75);box(M(AP),g,2.0,.1,.24,0,.62,.06);
 const saw=new THREE.Group();g.add(saw);saw.position.set(-.55,-.05,.1);box(M(S3),saw,.3,.95,.05,0,-.12,0,.02);box(M(BL),saw,.4,.3,.1,0,.42,0);
 const ham=new THREE.Group();g.add(ham);ham.position.set(.05,-.1,.1);box(M(AP),ham,.1,1.0,.1,0,0,0);box(M(S2),ham,.46,.2,.18,0,.46,0);
 const sq=new THREE.Group();g.add(sq);sq.position.set(.62,0,.1);box(M(S3),sq,.09,.95,.05,-.2,0,0,.02);box(M(BD),sq,.5,.12,.08,0,-.45,0)}
const SPN=[];for(let i=0;i<16;i++){const o=mesh(new THREE.TorusGeometry(.09,.028,6,14,4.2),M(AP));const a=i*2.4;SPN.push([o,(i%2?1:-1)*(1.0+(i*.37)%1.7),(i*.53)%1.9-.4,a]);}
// Person
function mkMan(o){const g=new THREE.Group();scene.add(g);g.scale.setScalar(.68);const SK=M(AP,{emissive:AP,emissiveIntensity:.12}),SH=M(o.shirt),PA=M(o.pants),HA=M(o.hair),SO=M(o.shoe);
 const ll=limb(.27,PA,.25,g),lr=limb(.27,PA,.25,g),al=limb(.2,SH,.18,g),ar=limb(.2,SH,.18,g),sl=sph(SO,g,[.29,.2,.46],[0,0,0]),sr=sph(SO,g,[.29,.2,.46],[0,0,0]),HL=sph(SK,g,[.25,.25,.25],[0,0,0]),HR=sph(SK,g,[.25,.25,.25],[0,0,0]);
 const tor=new THREE.Group();g.add(tor);const b=mesh(new THREE.CapsuleGeometry(.6,.75,10,28),SH,tor);b.position.y=.78;sph(PA,tor,[.64,.46,.63],[0,.24,0]);{const a=mesh(new THREE.CylinderGeometry(.625,.7,1.1,40,1,true,-.85,1.7),M(o.apron,{side:THREE.DoubleSide}),tor);a.position.set(0,.5,.02);box(M(WH),tor,.5,.32,.06,0,.42,.7,.04)}
 const head=new THREE.Group();g.add(head);sph(SK,head,[.74,.76,.72],[0,0,0]);for(const s of[-1,1])sph(SK,head,[.12,.17,.14],[s*.73,-.05,0]);sph(SK,head,[.12,.11,.13],[0,-.12,.72]);
 {const c=mesh(new THREE.SphereGeometry(.8,36,20,0,7,0,1.2),HA,head);c.rotation.x=-.45;c.position.y=.03;for(const[x,r]of[[-.25,.2],[.05,.26],[.32,.18]])sph(HA,head,[r,r*.8,r],[x,.72,.2]);}
 const f=face(head,.63,.26,.17);
 return{g,head,HL,HR,set(p){const hip=v(0,p.hip-(p.hit||0)*.35,p.hz||0),FL=v(...p.FL),FR=v(...p.FR);sl.position.copy(FL);sr.position.copy(FR);const kb=v(0,p.sit*1.2,1);
  ll.set(hip.clone().add(v(-.27,.02,0)),FL.clone().add(v(0,.18,-.1)),1.0,.9,kb);lr.set(hip.clone().add(v(.27,.02,0)),FR.clone().add(v(0,.18,-.1)),1.0,.9,kb);const lean=p.lean||0,roll=p.roll||0;tor.position.copy(hip).add(v(0,-.18,0));tor.rotation.set(lean,0,roll);tor.scale.y=1-(p.hit||0)*.2;
  const ax=v(-Math.sin(roll),Math.cos(lean),Math.sin(lean)),nk=hip.clone().addScaledVector(ax,1.42);head.position.copy(nk).addScaledVector(ax,.62-(p.hit||0)*.15).add(v(0,0,.06));head.rotation.set(...p.head);const ls=nk.clone().addScaledVector(ax,-.3).add(v(-.6,0,0)),rs=nk.clone().addScaledVector(ax,-.3).add(v(.6,0,0));
  HL.position.copy(al.set(ls,v(...p.hl),.78,.78,v(-1,-.7,-.3)));HR.position.copy(ar.set(rs,v(...p.hr),.78,.78,v(1,-.7,-.3)));f(p.f)}}}
const man=mkMan({shirt:BL,apron:BD,pants:S1,hair:S1,shoe:0xffffff});
const mixP=(a,b,k)=>{const o={};for(const q in a){o[q]=q=='f'?(k<.5?a.f:b.f):Array.isArray(a[q])?a[q].map((x,i)=>mix(x,b[q][i],k)):mix(a[q],b[q],k)}return o};
// Der Daumen
const TH=new THREE.Group();scene.add(TH);const YM=M(YE,{roughness:.5,emissive:YE,emissiveIntensity:.1}),tb=new THREE.Group();TH.add(tb);
const TF=[-1,1].map(s=>sph(M(S1),TH,[.21,.13,.3],[s*.25,.12,.1]));{const c=mesh(new THREE.CylinderGeometry(.44,.5,.5,40),M(BL),tb);c.position.y=.42;const w=mesh(new THREE.CylinderGeometry(.5,.5,.14,40),M(WH),tb);w.position.y=.68}
box(YM,tb,1.12,1.06,.92,.05,1.25,0,.3);const FI=[.36,.12,-.12,-.36].map((y,i)=>{const o=new THREE.Group();tb.add(o);o.position.set(-.38,1.25+y,.12);const a=mesh(SPH,YM,o),c=mesh(CYL,YM,o),b=mesh(SPH,YM,o);c.rotation.z=Math.PI/2;const r=.15;a.scale.setScalar(r);b.scale.setScalar(r);return{o,set(l){a.position.x=0;b.position.x=-l;c.position.x=-l/2;c.scale.set(r,l,r)}}});
const thb=limb(.23,YM,.2,tb),fg=new THREE.Group();tb.add(fg);fg.position.set(.12,1.36,0);const tf=face(fg,.46,.24,.17,0);
// Stuhl: Sitz, vier Beine, Lehne
const CH=new THREE.Group();scene.add(CH);const PT=[];const part=(mk)=>{const g=new THREE.Group();CH.add(g);const m=M(AP,{emissive:AP,emissiveIntensity:.06});mk(g,m);PT.push({g,m});return g};
part((g,m)=>box(m,g,1.5,.17,1.12,0,0,0,.07));const LX=.62,LZ=.42;for(const[x,z]of[[-1,1],[-1,-1],[1,-1],[1,1]])part((g,m)=>{const o=mesh(new THREE.CylinderGeometry(.115,.085,1,24),m,g);o.position.y=-.5});
part((g,m)=>box(m,g,.15,1.5,.15,0,.75,0));part((g,m)=>box(m,g,.15,1.5,.15,0,.75,0));part((g,m)=>box(m,g,1.42,.26,.1,0,0,0));part((g,m)=>box(m,g,1.42,.26,.1,0,0,0));
const SEAT=v(-.25,0,.25);
const EX=[[-.3,3.3,.3,.5,.4,.25],[-1.35,3.95,.2,.3,0,.9],[-2.35,3.3,.2,-.3,0,-.7],[.55,3.95,.2,.2,0,-.5],[-.28,2.5,.7,.0,0,.0],[-2.1,3.7,.1,.1,.2,1.3],[-.5,3.55,.1,.2,0,-1.0],[-1.3,2.75,.3,.3,.3,-.35],[-.9,3.95,.4,-.4,.2,.5]];
const DU=[];for(let i=0;i<54;i++){const o=mesh(SPH,M(WH,{emissive:0xffffff,emissiveIntensity:.25}));o.castShadow=o.receiveShadow=false;o.visible=false;DU.push(o)}
const LEN=t=>t<L3?.85+1.0*back((t-UPL)/.4)*(t>UPL?1:0):.85;
const TS=[[L1,1.3],[L2,1.6],[L3,1.92]];
function pose(t){
 const L=LEN(t),shortK=t<GREEN?.64:mix(.64,1,back((t-GREEN)/.35)),hasB=t>POP;
 // Wackeln: Stuhl kippt zur kurzen Ecke und zurück
 const amp=Math.min(.3*L/.85,.44);let rock=t<L3?.72+.28*Math.sin(t*4.4)+.5*bump(t,L1)+.6*bump(t,L2)+.5*bump(t,UPL+.2)+.35*bump(t,HOP+.5):0;const tz=-.115*amp/.2*rock,tx=.12*amp/.2*rock;
 CH.position.copy(SEAT);const M0=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tx,0,tz));
 const asm=[[0,L,0],[-LX,L-.02,LZ],[-LX,L-.02,-LZ],[LX,L-.02,-LZ],[LX,L-.02,LZ],[-.63,L+.05,-.47],[.63,L+.05,-.47],[0,L+.85,-.45],[0,L+1.36,-.45]];
 const ex=t<L3+.03?0:eo((t-L3-.03)/.5);const ORD=[0,1,2,3,4,5,6,7,8];
 PT.forEach(({g,m},i)=>{const a=v(...asm[i]).applyMatrix4(M0),e=v(EX[i][0],EX[i][1],EX[i][2]).sub(SEAT);const fl=Math.sin(t*1.7+i*1.9)*.07;e.y+=fl-(i==4?0:0);const j=t<ASM?0:eio((t-ASM-ORD[i]*.085)/.38),k=ex*(1-j);
  g.position.lerpVectors(a,e,k);if(j>0&&j<1)g.position.y+=Math.sin(Math.PI*j)*.25;const spin=(t-L3)*(i%2?.5:-.45)*(i==4?0:1);g.rotation.set(tx*(1-k)+(EX[i][3]+spin*.6)*k,(EX[i][4]+spin)*k,tz*(1-k)+(EX[i][5])*k);
  let sc=1;if(i>=5){const q=back((t-POP-(i-5)*.05)/.3);sc=t<POP?0:q;if(i==7)g.rotation.z+=t<L3?.09:0}g.visible=sc>.01;if(i>=1&&i<=4){const l=(i==4?shortK:1);g.scale.set(1,L*l,1);g.scale.x=g.scale.z=i==4&&t>L3?1+.5*ss(L3,L3+.4,t)*(1-j):1}else g.scale.setScalar(Math.max(.001,sc));
  const gr=i==4?ss(GREEN,GREEN+.12,t):ss(.75,1,j);m.color.set(AP).lerp(new THREE.Color(GR),gr);m.emissive.set(AP).lerp(new THREE.Color(GR),gr);m.emissiveIntensity=mix(.06,.2,gr)});
 const jd=bump(t,DONE)*.12;CH.scale.set(1+jd*.6,1-jd,1+jd*.6);
 // Daumen: jeder Sprung landet grösser
 let s=TS[0][1],y=0,sq=0;const hop=(t0,a,b)=>{const u=(t-(t0-.62))/.62;if(u>=0&&u<1){s=mix(a,b,ss(.1,.8,u));y=4*u*(1-u)*1.15+(1-u)*0}else if(t>=t0){s=b}};
 if(t<L1){y=Math.pow(1-t/L1,1)*.75}hop(L2,TS[0][1],TS[1][1]);hop(L3,TS[1][1],TS[2][1]);
 for(const[a]of TS){sq+=bump(t,a)*.26;sq+=(a>1?Math.sin(Math.PI*cl((t-a+.85)/.25))*.16:0)}
 const shr=eio((t-ASK-.15)/.55);s=mix(s,1.38,shr);const fin=ss(FING,FING+.3,t)*(1-ss(DONE+.05,DONE+.35,t)),fb=t<DONE?back((t-FING)/.34):1-ss(DONE+.05,DONE+.35,t),poke=Math.sin(Math.PI*cl((t-GREEN+.1)/.25))*.25;
 sq+=bump(t,FING+.05)*.1+bump(t,DONE+.35)*.12;
 TH.position.set(mix(1.95,2.05,ss(L1,L3,t))-shr*.02-poke*.8,y,.25);TH.scale.set(s*(1+sq*.5),s*(1-sq),s*(1+sq*.5));const br=Math.sin(t*2.6);TH.rotation.y=-.12;tb.rotation.z=.03*br+(t>L3+.35&&t<ASK?.05*Math.sin(t*9)*(1-ss(7.2,7.9,t)):0)+fin*.05;
 FI.forEach((q,i)=>q.set(i==0?.2+Math.max(0,fb*(t>FING?1:0))*1.0:.2));
 const tw=t<FING?1:Math.max(.0,1-back((t-FING)/.3))+ss(DONE+.05,DONE+.35,t);const wag=t>12?Math.sin((t-12)*5)*.06*(1-ss(13.2,13.8,t)):0;thb.set(v(.12,1.62,-.05),v(mix(-.28,.02+wag,cl(tw)),mix(1.86,2.55,cl(tw)),mix(.25,-.05,cl(tw))),.5,.46,v(1,0,0));
 const bl=Math.abs((t%2.9)-1.7)<.06;let F;
 if(t<L3)F={blink:bl?.1:.55,mouth:.95,lx:-.55,ly:-.1,brow:-.12,up:.25};else if(t<ASK)F=t<7.45?{big:1.2,oh:1.1,lx:-.3,ly:.75,up:.8}:{blink:1,mouth:-.35,lx:.6,ly:.1,up:.5,brow:-.35};else if(t<FING)F={blink:1,big:1.1,mouth:.08,lx:-.2,ly:.85,up:.7,brow:-.1};else F={blink:bl?.1:1,mouth:.95,lx:-.65,ly:t<DONE?.1:.2,up:.4};tf(F);
 // Person
 const sp=v(0,L,0).applyMatrix4(M0),seatY=((t<L3?sp.y:.85)+.09)/.68+.36;const look=[.02,.62,0];
 const std={sit:0,hip:1.95+.025*Math.sin(t*3),FL:[-.38,.2,.12],FR:[.38,.2,.12],hl:[-.85,1.55,.35],hr:[1.15,1.75,.75],head:[...look],lean:0,roll:0,hit:0,f:{mouth:.55,lx:.7,ly:.15,up:.35,brow:-.3,blink:bl?.1:1}};
 const hope=ss(.5,.9,t)*(1-ss(2.6,3.0,t));std.hit=bump(t,L1)*.18+bump(t,L2)*.45;
 if(t>1.3&&t<POP-.35){const d=ss(1.3,1.6,t);std.f={mouth:mix(.55,-.12,d),lx:t<2.2?.75:.55,ly:t<2.2?.2:-.75,brow:-.35,up:.3,blink:bl?.1:1};std.head=[t<2.2?.02:.22,.6,0]}
 if(t>=POP-.35&&t<L2){const k=ss(POP-.35,POP-.1,t),d=ss(POP-.1,POP+.04,t)*(1-ss(POP+.15,POP+.4,t));std.hr=[1.25,mix(1.75,3.2,k)-1.0*d-.45*ss(POP+.1,POP+.4,t),.7];std.hl=[mix(-.85,.35,k),mix(1.55,2.9,k)-.9*d-.5*ss(POP+.1,POP+.4,t),.95];std.f={mouth:.5,lx:.6,ly:-.2,up:.2}}
 if(t>=L2&&t<HOP){const d=ss(L2+.45,L2+.7,t);std.f=d<.5?{big:1.15,oh:.8,lx:.7,ly:.4,up:.7}:{mouth:-.3,lx:.6,ly:t<UPL?-.5:.35,brow:-.45,up:.3};std.hl=[-.9,1.9,.6];std.hr=[1.0,2.0,.8]}
 const wob=t<L3?rock-.7:0,sitT={sit:1,hip:seatY,FL:[-.34,seatY-.95,1.02],FR:[.34,seatY-.95+.1*Math.sin(t*7),1.0],hl:[-1.35,seatY+1.25+.35*Math.sin(t*8),.3],hr:[1.35,seatY+1.15-.35*Math.sin(t*8),.3],head:[.05,.35,.12*Math.sin(t*6)],lean:0,roll:tz*.8+.08*Math.sin(t*6),hit:0,f:{big:1.1,mouth:-.5,lx:.2,ly:-.7,brow:-.5,up:.4}};
 const flo={sit:1,hip:.5,FL:[-.55,.22,1.5],FR:[.55,.22,1.55],hl:[-.95,.3,-.1],hr:[.95,.3,-.1],head:[-.32,.3,0],lean:-.12,roll:0,hit:bump(t,FALL)*.7,f:{big:1.15,oh:.7,lx:.3,ly:.9,up:.7}};
 if(t>FALL+.3&&t<ASK)flo.f={blink:Math.abs(t-7.85)<.07?.1:1,mouth:-.12,lx:.3,ly:.85,brow:-.25,up:.3},flo.head=[-.3,mix(.1,.45,ss(7.6,7.8,t)),.06*Math.sin(t*3)];
 const aq=ss(ASK-.12,ASK+.12,t);if(t>=ASK-.12){flo.hr=[mix(.95,.95,aq),mix(.3,3.35,aq)+.05*Math.sin(t*9),mix(-.1,.55,aq)];flo.head=[-.12,.62,0];flo.f={oh:t<FING?.55+.4*Math.abs(Math.sin(t*11)):0,mouth:.8,lx:.7,ly:.35,up:.4,blink:bl?.1:1};if(t>FING)flo.f.oh=0;
  if(t>FING+.1){const dn=ss(FING+.1,FING+.4,t);flo.hr=[mix(.95,.8,dn),mix(3.35,1.4,dn),mix(.55,.9,dn)];flo.head=[-.18,.5,0]}if(t>GREEN){flo.f={mouth:1,big:1.1,lx:.45,ly:.6,up:.7}}}
 const hap={sit:1,hip:seatY,FL:[-.36,.2,1.0],FR:[.36,.2+.16*Math.max(0,Math.sin(t*6))*(1-ss(13.2,13.7,t)),1.0],hl:[-.95,seatY+.75,.75],hr:[1.15,seatY+2.0+.12*Math.sin(t*9)*(1-ss(13.2,13.7,t)),.6],head:[0,.25+.2*ss(12,12.4,t),.05*Math.sin(t*3)],lean:0,roll:.03*Math.sin(t*3),hit:bump(t,SIT2)*.4,f:{mouth:1,lx:.3,ly:.1,up:.4,blink:bl?.1:1}};
 const FX=-2.05;let P,gx,gy,gz=.35;
 if(t<HOP){P=std;gx=FX;gy=0;if(t>HOP-.2)P=mixP(std,{...std,hip:1.55},ss(HOP-.2,HOP,t))}
 else if(t<L3+.04){const k=cl((t-HOP)/.45);P=mixP(std,sitT,ss(.2,1,k));gx=mix(FX,sp.x+SEAT.x,k);gy=Math.sin(Math.PI*k)*1.0;P.hit=bump(t,HOP+.45)*.35}
 else if(t<HOP2){const k=cl((t-L3-.04)/(FALL-L3-.04));P=mixP({...sitT,hip:(1.94)/.68+.36,FL:[-.6,2.4,1.2],FR:[.6,2.5,1.1],f:{big:1.25,oh:1.3,lx:.2,ly:.6,up:.9},hl:[-1.3,5,.3],hr:[1.3,5,.3]},flo,k*k);gx=mix(sp.x+SEAT.x,-1.75,eo(k));gy=Math.sin(Math.PI*k)*.35;if(t>HOP2-.15)P.hip-=.0}
 else{const k=cl((t-HOP2)/(SIT2-HOP2));P=mixP(flo,hap,ss(.1,.9,k));gx=mix(-1.75,SEAT.x,k);gy=Math.sin(Math.PI*k)*1.1;gz=mix(.35,.28,k)}
 man.g.position.set(gx,gy,gz);man.g.rotation.y=t<HOP?.18:0;man.set(P);
 SPN.forEach(([o,x,z,a],i)=>{const h=[L1,L2,L3].reduce((s,q,j)=>{const u=(t-q)/.4;return s+(u>0&&u<1?4*u*(1-u)*(.12+.16*j)*(1+(i%3)*.4):0)},0);o.position.set(x,.04+h,z);o.rotation.set(1.3+h*4,a,h*6)})}
// Kamera: [Zeit, Pixel pro Einheit, Mitte x, Bildhöhe des Bodens]
const KA=[[0,170,.0,1500],[3.4,174,.0,1505],[6.2,172,0,1505],[7.2,172,0,1505],[8.9,176,.0,1510],[10.8,178,0,1510],[12.1,137,0,1262],[15.5,139,0,1262]];
function camAt(t){let i=1;while(i<KA.length-1&&t>KA[i][0])i++;const a=KA[i-1],b=KA[i],k=eio(cl((t-a[0])/(b[0]-a[0])));return[1,2,3].map(j=>mix(a[j],b[j],i==6?k:cl((t-a[0])/(b[0]-a[0]))))}
function draw3d(t){pose(t);const[pp,cx,fy]=camAt(t);const im=[[L1,.06],[L2,.1],[L3,.2],[FALL,.08],[DONE,.04]].reduce((s,[a,k])=>s+(t>a?k*Math.exp(-(t-a)*7):0),0);const d=H/(2*Math.tan(Math.PI/12)*pp),cy=(fy-960)/pp,sx=Math.sin(t*71)*im*.5,sy=Math.cos(t*63)*im;const yw=.07*Math.sin(t*.5+.4),pt=.07;
 cam.position.set(cx+sx+Math.sin(yw)*d,cy+sy+Math.sin(pt)*d,Math.cos(yw)*d+.3);cam.lookAt(cx+sx,cy+sy,.3);cam.updateMatrixWorld();
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,X,Y,Z,n,s)=>{const a=(t-t0)/.6;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,r=eo(a)*s;o.visible=true;o.position.set(X+Math.cos(an)*r*1.3,Y+.08+Math.abs(Math.sin(an*2.3))*r*.45,Z+Math.sin(an)*r*.5);o.scale.setScalar(.14*s*(1-a)+.001)}};puff(L1,1.95,0,.5,10,.9);puff(L2,1.98,0,.5,12,1.15);puff(L3,2.0,0,.6,14,1.5);puff(FALL,-1.75,0,.7,10,1.0);
 ren.render(scene,cam)}
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},cv=mk(),x=cv.getContext('2d'),tc=mk(),y=tc.getContext('2d');document.body.append(cv);
function comp(t){draw3d(t);y.fillStyle=NB;y.fillRect(0,0,W,H);y.drawImage(ren.domElement,0,0)}
const TX=[[0,3.45,['«Passt schon.»','Hilft dir das?'],112],[3.6,6.9,['Und was','heisst das?'],112],[8.05,11.5,['«Was würdest du','anders machen?»'],108],[11.62,99,['Frag das heute','jemanden.'],112]];
function draw2d(t){TX.forEach(([a,b,l,fs],i)=>{const o=(a?ss(a,a+.16,t):1)*(1-ss(b-.14,b,t));if(o<=0)return;const k=a?eo((t-a)/.3):1;x.globalAlpha=o;x.fillStyle=WH;x.font=`800 ${fs}px Inter`;x.letterSpacing=-fs*.035+'px';l.forEach((s,j)=>x.fillText(s,92,(i==3?380:368)+j*fs*1.06+(1-k)*30));x.globalAlpha=1});
 const k=t>12.4?back((t-12.4)/.35):0;if(k>0){x.save();x.translate(540,1412);x.scale(k,k);x.fillStyle=GR;x.beginPath();x.roundRect(-448,-58,896,116,18);x.fill();x.fillStyle=NB;x.font='800 46px Inter';x.letterSpacing='-1.2px';x.fillText('Link in der Bio',-404,16);x.strokeStyle=NB;x.lineWidth=9;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(330,0);x.lineTo(398,0);x.moveTo(376,-21);x.lineTo(398,0);x.lineTo(376,21);x.stroke();x.restore()}}
window.frame=(t,sub=1)=>{for(let i=0;i<sub;i++){comp(Math.max(0,t+(i-(sub-1)/2)*(.5/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(tc,0,0)}x.globalAlpha=1;draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);
await document.fonts.load('800 80px "Inter"');window.ready=true;
