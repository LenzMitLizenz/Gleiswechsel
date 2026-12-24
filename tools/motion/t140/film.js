import * as THREE from './node_modules/three/build/three.module.js';
const W=1080,H=1920,R=1.15,Q=.66,V=THREE.Vector3;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)};
const v=(x,y,z=0)=>new V(x,y,z);
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const LAND=[1.0,3.6,5.3,7.0],TURN=10.2,OFF=[11.7,11.42,11.18,10.92],TOP=13.75,POST=14.3;
// progress in steps
const VK=[[0,2.1],[.95,2.1],[1.1,.4],[1.6,1.5],[3.55,1.5],[3.7,.3],[4.1,1.05],[5.25,1.05],[5.4,.15],[5.9,.62],[6.95,.62],[7.1,0],[10.2,0],[10.45,1.9],[10.75,.9],[11.0,1.8],[11.7,5.6],[13.0,6.2],[13.55,2.2],[13.75,0],[30,0]];
const VV=t=>{for(let i=1;i<VK.length;i++)if(t<=VK[i][0])return mix(VK[i-1][1],VK[i][1],(t-VK[i-1][0])/(VK[i][0]-VK[i-1][0]));return 0};
const UT=[.35];for(let i=1;i<=2000;i++)UT.push(UT[i-1]+VV(i/100)*.01);const uRaw=t=>{const q=cl(t*100,0,1999),i=Math.floor(q);return mix(UT[i],UT[i+1],q-i)};
const UE=Math.floor(uRaw(20)),N=UE;const uAt=t=>mix(uRaw(t),N+1,ss(12.9,13.75,t)); // last step = platform
const stepY=i=>Math.min(i,N)*Q;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,W/H,.5,900);
const ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H,false);ren.setPixelRatio(1);ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
const key=new THREE.DirectionalLight(0xffffff,2);key.castShadow=true;key.shadow.mapSize.set(1536,1536);key.shadow.bias=-.0008;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});scene.add(key,key.target);
const rim=new THREE.DirectionalLight(0x7f97ff,2.2);scene.add(rim,rim.target);const hemi=new THREE.HemisphereLight(0x9fb4ff,0x1a2560,1.2);scene.add(hemi);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.62,metalness:0,...o});
const SPH=new THREE.SphereGeometry(1,36,26),CYL=new THREE.CylinderGeometry(1,1,1,22,1,true);
const mesh=(g,m,p=scene)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
// sky
const U={k:{value:0},t:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(400,40,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:U,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float k,t;varying vec3 d;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);float y=v.y;vec3 n=mix(vec3(.115,.17,.50),vec3(.043,.078,.216),smoothstep(-.12,.28,y));vec3 g=v*120.,c=floor(g),f=fract(g)-.5;float s=h(c);n+=vec3(.8,.87,1.)*step(.985,s)*smoothstep(.3,0.,length(f))*(.4+.4*sin(t*2.+s*800.));
vec3 q=mix(vec3(.93,.96,1.),vec3(.60,.73,1.),smoothstep(-.12,.35,y));float a=max(0.,dot(v,normalize(vec3(.30,.10,-1.))));q=mix(q,vec3(1.,.86,.72),.8*pow(a,14.));q+=vec3(.3,.22,.12)*smoothstep(.9945,.9955,a);
float e=smoothstep(-.25,.0,k*1.0-.35-y);gl_FragColor=vec4(mix(n,q,e),1.);}`}));sky.renderOrder=-2;scene.add(sky);
// ridges
const ridges=[];[[-95,7,0x2338a0,0xa9b8f0,17],[-70,3,0x1a2a80,0x86b7b4,13],[-48,-2,0x12205f,0x5fb08a,9]].forEach(([z,b,cn,cd,a],j)=>{const s=new THREE.Shape();s.moveTo(-140,-120);for(let x=-140;x<=220;x+=2){let y=0,f=.028+j*.012;for(let o=0;o<4;o++)y+=Math.abs(Math.sin(x*f*Math.pow(2.1,o)+j*7+o*1.7))*a/Math.pow(2.1,o);s.lineTo(x,b+y*(.8))}s.lineTo(220,-120);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color:cn}));m.position.z=z;m.userData={cn:new THREE.Color(cn),cd:new THREE.Color(cd)};scene.add(m);ridges.push(m)});
// stairs
const stepM=[],DW=5.4;for(let i=-9;i<=N;i++){const last=i==N,w=last?16:R,g=new THREE.BoxGeometry(w-.03,30,DW),m=M(0x1c2b80);const o=mesh(g,m);o.position.set(i*R+w/2,stepY(i)-15,0);o.castShadow=false;const n=mesh(new THREE.BoxGeometry(w-.02,.12,DW+.12),M(0x5b74e0));n.position.set(i*R+w/2+.0,stepY(i)-.05,0);n.castShadow=false;stepM.push([i,m,n.material])}
const cSN=new THREE.Color(0x15216a),cSD=new THREE.Color(0xc9d7ff),cNN=new THREE.Color(0x3348b4),cND=new THREE.Color(0xffffff),cG=new THREE.Color(0x35e06a);
// limbs
function limb(r,mat,r2=r){const g=new THREE.Group();scene.add(g);const a=mesh(SPH,mat,g),b=mesh(SPH,mat,g),k=mesh(SPH,mat,g),c1=mesh(CYL,mat,g),c2=mesh(CYL,mat,g);const up=v(0,1,0);const put=(c,p,q,rr)=>{const d=q.clone().sub(p),l=d.length()||.001;c.position.copy(p).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(up,d.divideScalar(l));c.scale.set(rr,l,rr)};
 return{g,set(p,q,l1,l2,bend){const d=q.clone().sub(p);let L=d.length();const mx=(l1+l2)*.999;if(L>mx){d.multiplyScalar(mx/L);q=p.clone().add(d);L=mx}const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),u=d.clone().normalize();const bb=bend.clone().addScaledVector(u,-bend.dot(u)).normalize();const j=p.clone().addScaledVector(u,x).addScaledVector(bb,h);
  a.position.copy(p);a.scale.setScalar(r);k.position.copy(j);k.scale.setScalar(r);b.position.copy(q);b.scale.setScalar(r2);put(c1,p,j,r);put(c2,j,q,(r+r2)/2);return q}}}
// hero
const SK=M(0xffc49c),TOPM=M(0xffffff),PAN=M(0x3a59ff),SHOE=M(0x0b1437),HAIR=M(0x1b2560),INK=new THREE.MeshBasicMaterial({color:0x0b1437});
const he={ll:limb(.27,PAN,.23),lr:limb(.27,PAN,.23),al:limb(.2,TOPM,.18),ar:limb(.2,TOPM,.18)};
const mkShoe=()=>{const g=new THREE.Group();scene.add(g);const a=mesh(SPH,SHOE,g);a.scale.set(.44,.22,.27);a.position.set(.16,.2,0);const b=mesh(SPH,TOPM,g);b.scale.set(.46,.09,.28);b.position.set(.16,.09,0);return g};he.sl=mkShoe();he.sr=mkShoe();
he.hl=mesh(SPH,SK);he.hr=mesh(SPH,SK);he.hl.scale.setScalar(.23);he.hr.scale.setScalar(.23);
const tor=new THREE.Group();scene.add(tor);{const g=new THREE.CapsuleGeometry(.56,.75,10,28),o=mesh(g,TOPM,tor);o.position.y=.78;o.scale.set(.95,1,1.02);const h=mesh(new THREE.TorusGeometry(.36,.15,14,30),TOPM,tor);h.rotation.x=Math.PI/2;h.position.set(.02,1.55,0);const b=mesh(new THREE.TorusGeometry(.5,.09,10,30),M(0xc3d6ff),tor);b.rotation.x=Math.PI/2;b.position.y=.24}
const head=new THREE.Group();scene.add(head);const hd=mesh(SPH,SK,head);hd.scale.set(.72,.74,.7);{const h=mesh(new THREE.SphereGeometry(1,36,20,0,7,0,1.45),HAIR,head);h.scale.set(.78,.8,.77);h.rotation.set(-.38,0,0);h.position.y=.04;const t=mesh(SPH,HAIR,head);t.scale.set(.3,.2,.28);t.position.set(.12,.74,.12);for(const s of[-1,1]){const e=mesh(SPH,SK,head);e.scale.set(.1,.16,.13);e.position.set(s*.71,-.04,0)}}
function face(par,r,sp,sz){const E=[],B=[];for(const s of[-1,1]){const w=mesh(SPH,new THREE.MeshBasicMaterial({color:0xffffff}),par);w.castShadow=false;w.scale.set(sz,sz*1.12,sz*.45);w.position.set(s*sp,.05,r);const p=mesh(SPH,INK,par);p.castShadow=false;p.scale.set(sz*.5,sz*.56,sz*.3);p.position.set(s*sp,.05,r+sz*.32);E.push([w,p]);const b=mesh(new THREE.CapsuleGeometry(sz*.17,sz*1.3,4,10),INK,par);b.castShadow=false;b.position.set(s*sp,.05+sz*1.7,r+sz*.2);b.rotation.z=Math.PI/2;B.push(b)}
 const mo=mesh(new THREE.TorusGeometry(sz*.8,sz*.15,8,20,Math.PI),INK,par);mo.castShadow=false;mo.position.set(0,-sz*1.75,r+sz*.38);
 return(o)=>{E.forEach(([w,p],i)=>{const s=i?1:-1,bl=o.blink??1;w.scale.y=sz*1.12*bl;p.scale.y=sz*.56*bl;p.position.x=s*sp+(o.lx||0)*sz*.42;p.position.y=.05+(o.ly||0)*sz*.45});B.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=Math.PI/2+s*(o.brow||0);b.position.y=.05+sz*(1.7+(o.up||0))});const m=o.mouth??-1;mo.rotation.z=m>0?Math.PI:0;mo.scale.set(1,Math.max(.12,Math.abs(m)),1);mo.position.y=-sz*(m>0?1.4:1.95);mo.visible=!o.nomouth}}
const hf=face(head,.62,.25,.15);
// letter
const env=new THREE.Group();scene.add(env);{const b=mesh(new THREE.BoxGeometry(1.55,1.08,.1),M(0xffffff),env);const lm=new THREE.LineBasicMaterial({color:0x9fb2ea});for(const z of[.056,-.056]){const s=new THREE.Shape([new THREE.Vector2(-.76,.53),new THREE.Vector2(0,-.08),new THREE.Vector2(.76,.53)]),f=mesh(new THREE.ShapeGeometry(s),M(0xdde6ff,{side:THREE.DoubleSide}),env);f.position.z=z*1.05;f.castShadow=false;const d=mesh(new THREE.CircleGeometry(.13,24),new THREE.MeshBasicMaterial({color:0x2a4bff,side:THREE.DoubleSide}),env);d.position.set(0,-.02,z*1.1);d.castShadow=false}}
// the four that hang on you
function blob(c,shape,sz){const g=new THREE.Group();scene.add(g);const m=M(c,{roughness:.5});let geo;if(shape=='drop'){geo=new THREE.SphereGeometry(1,40,30);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=y>0?1-.62*Math.pow(y,1.6):1.05;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);if(y>0)p.setY(i,y*1.45)}}
 else if(shape=='star'){geo=new THREE.SphereGeometry(1,80,56);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(y,x),k=1+.13*Math.cos(a*9)*Math.pow(Math.hypot(x,y),2);p.setXYZ(i,x*k,y*k,z*.92)}}
 else if(shape=='egg'){geo=new THREE.SphereGeometry(1,40,30);geo.scale(.86,1.28,.86)}
 else{geo=new THREE.SphereGeometry(1,60,44);const p=geo.attributes.position,e=.42;for(let i=0;i<p.count;i++){const f=q=>Math.sign(q)*Math.pow(Math.abs(q),e);const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=Math.pow(Math.pow(Math.abs(x),4.5)+Math.pow(Math.abs(y),4.5)+Math.pow(Math.abs(z),4.5),1/4.5);p.setXYZ(i,x/l*1.25,y/l*.92,z/l*.85)}}
 geo.computeVertexNormals();mesh(geo,m,g);const f=face(g,shape=='block'?.84:shape=='egg'?.8:.93,shape=='block'?.4:.32,shape=='block'?.23:.21);
 const al=limb(.13*sz+.03,m,.17*sz+.03),ar=limb(.13*sz+.03,m,.17*sz+.03);return{g,f,al,ar,sz}}
const C=[blob(0xb39bff,'drop',.72),blob(0xffd257,'star',.8),blob(0xb9cdf5,'egg',.86),blob(0xff8f4f,'block',1.28)];
C[0].name='Selbstzweifel';C[1].name='Perfektion';C[2].name='Funkstille';C[3].name='Absage';
// post box with the logo
const PX=(N+4.5)*R,PY=N*Q;const box=new THREE.Group();scene.add(box);box.position.set(PX,PY,0);{const leg=mesh(new THREE.CylinderGeometry(.2,.2,1.6,20),M(0x0b1437),box);leg.position.y=.8;const s=new THREE.Shape(),w=1.35,h=1.35,r=.67;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.absarc(w-r,-h+r,r,-Math.PI/2,0);s.lineTo(w,h-r);s.absarc(w-r,h-r,r,0,Math.PI/2);s.lineTo(-w+r,h);s.absarc(-w+r,h-r,r,Math.PI/2,Math.PI);s.lineTo(-w,-h+r);s.absarc(-w+r,-h+r,r,Math.PI,Math.PI*1.5);const o=mesh(new THREE.ExtrudeGeometry(s,{depth:2,bevelEnabled:false,curveSegments:16}),M(0x2a4bff),box);o.position.set(0,2.95,-1);const sl=mesh(new THREE.BoxGeometry(.06,.24,1.45),INK,box);sl.position.set(-1.36,3.45,0)}
const lc=document.createElement('canvas');lc.width=lc.height=512;function logoTo(x,X,Y,S){x.save();x.beginPath();x.roundRect(X,Y,S,S,S*.25);x.clip();x.translate(X,Y);x.scale(S/100,S/100);x.fillStyle='#2a4bff';x.fillRect(-1,-1,102,102);x.lineWidth=17;x.strokeStyle='#8fa3ff';x.beginPath();x.moveTo(-6,73);x.lineTo(106,73);x.stroke();x.lineWidth=18;x.strokeStyle='#35e06a';x.beginPath();x.moveTo(-6,73);x.lineTo(18,73);x.bezierCurveTo(52,73,46,32,80,32);x.lineTo(106,32);x.stroke();x.restore()}
logoTo(lc.getContext('2d'),0,0,512);const lt=new THREE.CanvasTexture(lc);lt.colorSpace=THREE.SRGBColorSpace;lt.anisotropy=8;const lp=new THREE.Mesh(new THREE.PlaneGeometry(2.7,2.7),new THREE.MeshBasicMaterial({map:lt,transparent:true}));lp.position.set(0,2.95,1.012);box.add(lp);
// dust & paper
const DU=[];for(let i=0;i<70;i++){const o=mesh(SPH,M(0xc3d6ff,{transparent:true,opacity:.8}));o.castShadow=false;o.visible=false;DU.push(o)}
const CO=[];const cols=[0xffffff,0x35e06a,0x8fa3ff,0xffd257,0xb39bff];for(let i=0;i<90;i++){const o=mesh(new THREE.PlaneGeometry(.28,.18),M(cols[i%5],{side:THREE.DoubleSide}));o.visible=false;o.userData=[rnd(),rnd(),rnd(),rnd(),rnd()];CO.push(o)}
const SN=new THREE.BufferGeometry(),sn=new Float32Array(260*3).map(()=>rnd());SN.setAttribute('position',new THREE.BufferAttribute(new Float32Array(780),3));const snow=new THREE.Points(SN,new THREE.PointsMaterial({color:0xdfe8ff,size:.09,transparent:true,opacity:.65}));snow.frustumCulled=false;scene.add(snow);
function foot(u,p){const c=(u-p)/2,n=Math.floor(c),f=c-n,k=ss(.5,1,f),a=p+2*n,b=a+2,s=mix(a,b,k),lift=Math.sin(Math.PI*k)*.42;return[(s+.42)*R,mix(stepY(a),stepY(b),ss(0,.7,k))+lift,Math.sin(Math.PI*k)]}
const bump=(t,t0,d=.5)=>t<t0?0:Math.exp(-(t-t0)*7)*Math.cos((t-t0)*17)*(t-t0<d*3?1:0);
let heroP={},proj={};
function pose(t){const u=uAt(t),sp=VV(t);let load=0;LAND.forEach((l,i)=>load+=ss(l,l+.25,t)*[.14,.17,.2,.3][i]);const down=ss(7.0,7.35,t)*(1-ss(TURN-.15,TURN+.55,t));OFF.forEach((o,i)=>load-=ss(o-.05,o+.15,t)*[.14,.17,.2,.3][i]);load=Math.max(0,load);
 const hit=LAND.reduce((s,l,i)=>s+bump(t,l)*[.3,.32,.36,.55][i],0),run=ss(3,5.5,sp),jump=t>POST-.38?Math.sin(cl((t-POST+.38)/.62)*Math.PI)*1.25:0;
 const shake=t>10.85&&t<11.85?Math.sin(t*38)*.1:0;
 const bx=(u+.5)*R+load*.1,by=Math.min(u,N)*Q; let hy=by+1.86-load*.52-down*.62-Math.max(-.25,hit)*.6+Math.abs(Math.sin(u*Math.PI))*(.06+.16*run)*(1-down)+jump;
 const hip=v(bx-down*.25,hy,0),lean=-(.1+load*.72+run*.22+down*.42)+(t>POST-.3?.25*ss(POST-.3,POST,t):0);
 const Fl=foot(u,0),Fr=foot(u,1);const fl=v(Fl[0],Fl[1]+jump*.9,.3),fr=v(Fr[0],Fr[1]+jump*.7,-.3);
 for(const [f,s,L,z] of[[fl,he.sl,he.ll,.26],[fr,he.sr,he.lr,-.26]]){s.position.copy(f);s.rotation.z=-(jump>0?.5*jump:0);const an=f.clone().add(v(0,.34,0));L.set(hip.clone().add(v(0,0,z)),an,1.02,1.0,v(1,.35,0))}
 tor.position.copy(hip).add(v(0,-.12,0));tor.rotation.set(shake,0,lean);tor.scale.set(1+hit*.12,1-hit*.12,1+hit*.12);
 const ax=v(-Math.sin(lean),Math.cos(lean),0),fw=v(Math.cos(lean),Math.sin(lean),0);const neck=hip.clone().addScaledVector(ax,1.52);
 const lift=ss(9.0,9.6,t),hp=neck.clone().addScaledVector(ax,.58).add(v(.08+load*.12,-down*.12*(1-lift),0));head.position.copy(hp);head.rotation.set((load*.42+down*.3)*(1-lift*.95)-run*.08+hit*.3,.82-.2*run+shake*2,-load*.12+down*.1*(1-lift));
 const bl=(Math.abs((t%2.7)-1.3)<.06)?.12:1;hf({blink:down*(1-lift)>.5?.28:bl,brow:mix(-.12-load*.45,.12,ss(TURN,TURN+.4,t)),up:run*.2+hit*.5,mouth:t>TURN+.3?.9:-(.35+load*.75),lx:t<1.9?-.2:.35,ly:load>.3&&t<9?-.5:.15});
 // arms & letter
 const sh=neck.clone().addScaledVector(ax,-.28),ls=sh.clone().add(v(0,0,.5)),rs=sh.clone().add(v(0,0,-.5));let ep=hip.clone().addScaledVector(ax,.78).addScaledVector(fw,1.0),er=lean*.7-.05,ez=0;
 const lay=ss(7.05,7.4,t)*(1-ss(TURN+.1,TURN+.5,t)),li=Math.ceil(uAt(8))+1,lpz=v((li+.75)*R,stepY(li)+.42,.35);ep.lerp(lpz,lay);er=mix(er,-.75,lay);
 const rn=run*(1-ss(13.3,13.7,t));let hl=ep.clone().add(v(-.15,-.4,.32)),hr=ep.clone().add(v(-.2,-.38,-.3));
 if(rn>0){const s=Math.sin(u*Math.PI);hl.lerp(ls.clone().add(v(.5+s*.85,-.55+Math.max(0,s)*.7,.12)),rn)}
 if(down>.01){hl.lerp(v((li-.35)*R,stepY(li-1)+.2,.75),down);hr.lerp(v((li-.3)*R,stepY(li-1)+.2,-.7),down)}
 const push=ss(TURN-.2,TURN+.1,t)*(1-ss(TURN+.35,TURN+.7,t));
 const fly=cl((t-POST+.05)/.3);if(t>POST-.45){const w=ss(POST-.45,POST-.2,t)*(1-ss(POST-.12,POST,t));ep.add(v(-.7*w,.95*w,0));hl.add(v(-.7*w,.95*w,0));hr.add(v(-.7*w,.95*w,0))}
 env.visible=fly<1;const sl=v(PX-1.25,PY+3.45,0);if(fly>0){const p0=ep.clone().add(v(.4,.8,0));ep=p0.lerp(sl,fly).add(v(0,Math.sin(fly*Math.PI)*.35,0));er=mix(er,-Math.PI*2,fly);env.scale.set(1,1,1);const ww=t<POST+.5?1:0;hl=ls.clone().add(v(1.15,.75,.1));hr=rs.clone().add(v(1.1,.9,0))}
 if(t>POST+.35){const c=ss(POST+.35,POST+.6,t);hl.lerp(ls.clone().add(v(-.25,1.45,.35)),c);hr.lerp(rs.clone().add(v(.35,1.45,-.35)),c)}
 env.position.copy(ep);env.rotation.set(0,.28*(1-lay)*(1-fly),er);if(lay>0)env.rotation.x=-.25*lay;
 he.hl.position.copy(he.al.set(ls,hl,.72,.72,v(-.5,-1,.5)));he.hr.position.copy(he.ar.set(rs,hr,.72,.72,v(-.5,-1,-.5)));
 // hangers on
 const at=[hip.clone().add(v(-1.35,-.62+Math.sin(t*5)*.05,.45)),hp.clone().add(v(-.15-load*.1,1.38,0)),neck.clone().addScaledVector(fw,-1.28).add(v(0,-.25,0)),hp.clone().add(v(-.05,3.05,0))];
 const from=[v(-6,1.2,3),v(3.5,6.5,1),v(-6,4,-1),v(-.6,10,0)];
 C.forEach((c,i)=>{const a=(t-(LAND[i]-.55))/.55,o=(t-OFF[i]);const vis=a>0&&o<1.15;c.g.visible=c.al.g.visible=c.ar.g.visible=vis;c.vis=vis&&t>LAND[i]-.05&&o<.05;if(!vis)return;let p=at[i].clone(),rz=0,sc=c.sz,sq=0;if(a<1){const s0=at[i].clone().add(from[i]);p=s0.lerp(at[i],i==3?a*a:a);if(i<3)p.y+=Math.sin(a*Math.PI)*1.5;rz=(1-a)*(i==3?0:2.4)}
  const over=i<3?LAND.slice(i+1).reduce((s,l)=>s+bump(t,l)*.18,0):0;sq=bump(t,LAND[i])*.36+over;if(i==1&&t>LAND[3]-.02&&o<0){sq+=.26*ss(LAND[3],LAND[3]+.1,t);p.y-=.18}if(i==3&&a>=1)p.y-=.32;
  if(o>0){const k=o;const d=[[-7,3.5],[8,3],[-8,4],[11,1.2]][i];p.x+=d[0]*k;p.y+=d[1]*k-13*k*k;p.z+=[2,3,-1,3][i]*k;rz+=[7,-8,8,6][i]*k;sc*=1-ss(.75,1.15,k)}
  c.g.position.copy(p);c.g.rotation.set(0,[.75,.55,.7,.4][i],rz+(o<0&&a>1?Math.sin(t*4+i*2)*.05:0)+shake*1.5);c.g.scale.set(sc*(1+sq*.55),sc*(1-sq),sc*(1+sq*.55));c.p=p;
  const loose=t>TURN;c.f({blink:Math.abs(((t+i*.7)%2.3)-1.1)<.06?.15:1,brow:i==0?-.5:i==1?.42:i==2?0:.35,mouth:loose?-.9:i==0?-.7:i==1?-.25:.55,nomouth:i==2,up:loose?.6:i==2?.4:0,lx:.3,ly:loose?-.2:-.35});
  const sd=c.sz*.8;const g=[[hip.clone().add(v(-.1,-.35,.42)),hip.clone().add(v(.1,-.75,.4))],[hp.clone().add(v(-.35,.45,.66)),hp.clone().add(v(.45,.6,-.5))],[neck.clone().add(v(.42,-.25,.5)),neck.clone().add(v(.42,-.25,-.5))],[p.clone().add(v(-1.75,-1.15,.9)),p.clone().add(v(1.8,-1.15,.9))]][i];
  const free=a<1||o>0,wv=s=>p.clone().add(v(s*1.5*c.sz,Math.sin(t*26+s)*.7+.7,.7));
  c.al.set(p.clone().add(v(-sd*.3,-.1,sd*.75)),free?wv(-1):g[0],.95*c.sz+.2,.95*c.sz+.2,v(0,-1,.6));c.ar.set(p.clone().add(v(sd*.45,-.1,sd*.55)),free?wv(1):g[1],.95*c.sz+.2,.95*c.sz+.2,v(0,-1,.6))});
 heroP={x:bx,y:by,hip,hp,hit,load,run};return u}
function draw3d(t){U.t.value=t;const u=pose(t),D=ss(TURN+.35,13.4,t);U.k.value=mix(-.2,1.4,D);
 ridges.forEach(r=>r.material.color.copy(r.userData.cn).lerp(r.userData.cd,D));
 key.color.set(0xfff0e2).lerp(new THREE.Color(0xfff0dd),D);key.intensity=mix(3.3,2.6,D);hemi.intensity=mix(1.9,1.75,D);hemi.color.set(0xb9c6ff).lerp(new THREE.Color(0xe6eeff),D);hemi.groundColor.set(0x3a489c).lerp(new THREE.Color(0xb9cdf5),D);rim.intensity=mix(2.6,.8,D);
 const gi=t<TURN?-99:Math.max(u+1.15,-9);stepM.forEach(([i,m,n])=>{const q=gi-i,g=t<TURN||i<Math.floor(uAt(TURN))?0:ss(0,.55,q);m.color.copy(cSN).lerp(cSD,D);n.color.copy(cNN).lerp(cND,D).lerp(cG,g);n.emissive.copy(cG).multiplyScalar(g*.42);m.emissive.copy(cG).multiplyScalar(g*.05*(1-D))});
 // camera
 const w=ss(1.2,7.2,t)*(1-ss(TURN+.2,TURN+1.6,t)),dn=ss(8.0,9.4,t)*(1-ss(TURN+.1,TURN+1.0,t));let d=mix(15.2,22,w);d=mix(d,19,dn);const e=ss(13.2,14.2,t);d=mix(d,18.5,ss(11.4,12.6,t));
 const sm=(()=>{let a=0,b=0,c=0;for(let k=-6;k<=6;k++){const q=uAt(Math.max(0,t+k*.06));a+=q*R;b+=Math.min(q,N)*Q;c++}return[a/c,b/c]})();
 const tg=v(sm[0]+mix(.55,.2,w)+dn*1.0+e*1.75,sm[1]+mix(3.0,4.3,w)-dn*.1,0);let ps=tg.clone().add(v(mix(4.2,3.4,w)-dn*1.5-e*2.6,mix(.6,1.2,w)-e*.3,d));const im=LAND.reduce((s,l,i)=>s+(t>l?Math.exp(-(t-l)*9)*[.1,.12,.15,.42][i]:0),0)+(t>POST+.25?Math.exp(-(t-POST-.25)*9)*.16:0);
 const z=eio((t-15.0)/.85);if(z>0){const lw=v(PX,PY+2.95,1.02);tg.lerp(lw,z);ps.lerp(lw.clone().add(v(0,0,9.4)),z)}
 cam.position.copy(ps).add(v(Math.sin(t*71)*im,Math.cos(t*63)*im,0));cam.lookAt(tg.clone().add(v(0,Math.sin(t*57)*im*.7,0)));cam.updateMatrixWorld();sky.position.copy(cam.position);ridges.forEach((r,i)=>{r.position.x=tg.x*[.92,.85,.75][i];r.position.y=tg.y*[.95,.9,.84][i]-7});
 key.target.position.set(sm[0]+1,sm[1]+2,0);key.position.copy(key.target.position).add(v(9,19,15));rim.target.position.copy(key.target.position);rim.position.copy(key.target.position).add(v(-14,8,-13));
 const bp=t>POST+.25?Math.exp(-(t-POST-.25)*6)*Math.sin((t-POST-.25)*26)*.13:0;box.scale.set(1+bp,1-bp,1+bp);
 DU.forEach(o=>o.visible=false);let q=0;const puff=(t0,x,y,n,s)=>{const a=(t-t0)/.6;if(a<0||a>1){q+=n;return}for(let i=0;i<n;i++){const o=DU[q++],an=i/n*Math.PI*2+t0,rr=eo(a)*s;o.visible=true;o.position.set(x+Math.cos(an)*rr*1.3,y+.2+Math.abs(Math.sin(an*2.3))*rr*.45,.9+Math.sin(an)*rr);o.scale.setScalar(.24*s*.7*(1-a)+.001);o.material.opacity=.75*(1-a)}};
 LAND.forEach((l,i)=>puff(l,(uAt(l)+.4)*R,Math.floor(uAt(l))*Q,12,[1,1.1,1.2,2.1][i]));puff(TURN,(uAt(TURN)+1.3)*R,Math.ceil(uAt(TURN))*Q,10,1.2);
 CO.forEach((o,i)=>{const a=t-POST-.28;o.visible=a>0&&a<2;if(!o.visible)return;const [r1,r2,r3,r4,r5]=o.userData,an=r1*6.28,sp=2+r2*5;o.position.set(PX-.6+Math.cos(an)*sp*eo(a)*.9,PY+4.2+(3+r3*5)*a-5.2*a*a,Math.sin(an)*sp*eo(a)*.6+.5);o.rotation.set(a*9*r4+i,a*7*r5,i)});
 const ar=SN.attributes.position.array;for(let i=0;i<260;i++){const wr=(q,c,L)=>c-L/2+(((q*L-c)%L)+L)%L;ar[i*3]=wr(sn[i*3]+t*.012,cam.position.x-2,26);ar[i*3+1]=wr(sn[i*3+1]-t*.045,cam.position.y,26);ar[i*3+2]=wr(sn[i*3+2],-4,20)}SN.attributes.position.needsUpdate=true;snow.material.opacity=.65*(1-D);
 ren.render(scene,cam)}
const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.append(cv);const x=cv.getContext('2d');
for(const [n,f] of [['Park','park800.ttf'],['Int','Inter-Medium.otf']]){const a=new FontFace(n,`url(${f})`);await a.load();document.fonts.add(a)}
function line(txt,X,Y,size,t,t0,t1,o={}){x.font=`${size}px ${o.font||'Park'}`;x.letterSpacing=(o.ls??-.045)*size+'px';let cx=X;txt.split(' ').forEach((w,i)=>{const a=t0<=0?1:eo((t-t0-i*.05)/.28),z=1-ss(t1-.15,t1,t),k=a*z;if(k>0){x.save();x.globalAlpha=k;x.fillStyle=o.c||'#fff';x.beginPath();x.rect(0,Y-size*1.08,W,size*1.42);x.clip();x.fillText(w,cx,Y+(1-a)*size*.9);x.restore()}cx+=x.measureText(w+' ').width})}
const pj=p=>{const q=p.clone().project(cam);return[(q.x+1)/2*W,(1-q.y)/2*H]};
function draw2d(t){const N1='#0b1437';
 line('Bewerben zieht',90,370,126,t,0,1.85);line('dich runter?',90,500,126,t,0,1.88);
 const qs=[['«Das kann','ich nicht.»'],['«Noch nicht','gut genug.»'],['«Wieder keine','Antwort.»'],['«Leider','nein.»']],en=[3.55,5.25,6.95,8.3];
 qs.forEach((q,i)=>{line(q[0],90,370,126,t,i?LAND[i]-.02:1.92,en[i]);line(q[1],90,500,126,t,i?LAND[i]+.08:2.02,en[i])});
 line('Das geht vielen so.',90,370,106,t,8.55,10.1);
 line('Ein Schritt',90,370,132,t,10.25,12.05,{c:t>11.75?N1:'#fff'});line('reicht.',90,506,132,t,10.4,12.08,{c:t>11.75?N1:'#fff'});
 line('Schick heute',90,370,126,t,12.45,15.0,{c:N1});line('eine ab.',90,500,126,t,12.6,15.05,{c:N1});
 // name tags
 C.forEach((c,i)=>{if(!c.vis)return;const k=back((t-LAND[i])/.25);const off=[v(-.4,-1.35,.6),v(2.15,.1,.3),v(-.9,1.35,.4),v(0,-.02,0)][i];let [X,Y]=pj(c.p.clone().add(off));if(i==3)[X,Y]=pj(c.p.clone().add(v(0,1.75,0)));x.save();x.font='44px Park';x.letterSpacing='-1.2px';const w=x.measureText(c.name).width+48;X=cl(X,w/2+30,W-w/2-30);x.translate(X,Y);x.scale(k,k);x.fillStyle='#fff';x.beginPath();x.roundRect(-w/2,-36,w,72,36);x.fill();x.fillStyle=N1;x.textAlign='center';x.fillText(c.name,0,15);x.restore()});
 // end card grows out of the post box logo
 const m=eio((t-15.55)/.6);if(t>15.45){const a=pj(v(PX-1.35,PY+4.3,1.012)),b=pj(v(PX+1.35,PY+1.6,1.012)),S=b[0]-a[0],L=mix(a[0],90,m),TT=mix(a[1],300,m),Z=mix(S,230,m);x.globalAlpha=ss(15.45,15.8,t);x.fillStyle=N1;x.fillRect(0,0,W,H);x.globalAlpha=1;logoTo(x,L,TT,Z);
  const n=eo((t-16.05)/.4);x.save();x.globalAlpha=ss(16.05,16.3,t);x.font='78px Park';x.letterSpacing=-.045*78+'px';x.fillStyle='#fff';const yy=441,xx=358;x.fillText('Gleis',xx-(1-n)*40,yy);const wd=x.measureText('Gleis').width;x.fillText('wechsel',xx+wd-(1-n)*40,yy-9*back((t-16.3)/.35));x.restore();
  line('Eine Bewerbung.',90,770,112,t,16.1,99);line('Der Rest hat',90,892,112,t,16.25,99);line('bis morgen Zeit.',90,1014,112,t,16.4,99);
  const k=back((t-16.9)/.4);if(t>16.9){x.save();const bw=560,bh=128;x.translate(90+bw/2,1118+bh/2);const pr=t>18.1?1-.03*Math.sin(cl((t-18.1)/.35)*Math.PI):1;x.scale(k*pr,k*pr);x.fillStyle='#1fb04e';x.beginPath();x.roundRect(-bw/2,-bh/2+9,bw,bh,64);x.fill();x.fillStyle='#35e06a';x.beginPath();x.roundRect(-bw/2,-bh/2,bw,bh,64);x.fill();x.fillStyle=N1;x.font='52px Park';x.letterSpacing='-1px';x.textAlign='center';x.fillText('Link in der Bio',0,18);x.restore()}
  line('@gleis.wechsel',92,1336,40,t,17.1,99,{font:'Int',ls:-.01,c:'#b9c8ff'})}}
window.frame=(t,sub=1)=>{x.globalAlpha=1;if(t<16.3)for(let i=0;i<sub;i++){draw3d(Math.max(0,t+(i-(sub-1)/2)*(.45/30)/sub));x.globalAlpha=1/(i+1);x.drawImage(ren.domElement,0,0)}else draw3d(16.3);x.globalAlpha=1;if(sub>1)pose(t);draw2d(t)};
window.jpg=(q=.93)=>cv.toDataURL('image/jpeg',q);window.ready=true;
