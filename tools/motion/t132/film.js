// t132 Sieben Hüte. An der Kasse fliegen einer Person immer mehr Hüte auf den Kopf, sie versinkt hinter der Theke. Wende: sie fragt nach dem Vorrang, die Hüte verteilen sich auf Team und Regal, der eigene wird grün und sie steht wieder.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',HI='#8EC5FF',SO='#FFD166',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(SO);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(-6,14,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cGr=C(GR),cH=C(HI);
const c=canvas.getContext('2d');

function text(t,PAN,BT){c.textAlign='left';c.textBaseline='alphabetic';const n=PAN.length-1;
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==n?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.08+(1-k)*36));c.globalAlpha=1});
 if(t>BT){const k=back((t-BT)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-BT)/.25);c.fillStyle=G;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=WH;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=GR;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(872,y+54);c.lineTo(938,y+54);c.moveTo(918,y+34);c.lineTo(938,y+54);c.lineTo(918,y+74);c.stroke();c.globalAlpha=1}}
const kn=M(G);function person(body,skin,hairC,leg){const g=new THREE.Group(),up=new THREE.Group();s.add(g);g.add(up);const bM=M(body),sM=M(skin,{roughness:.8}),lM=M(leg);const legs=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.2,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.15,.32,8,16),lM,0,-.28,0,a);return a});
 add(new THREE.CapsuleGeometry(.42,.55,10,32),bM,0,1.12,0,up);const hd=new THREE.Group();hd.position.set(0,1.82,0);up.add(hd);add(new THREE.SphereGeometry(.4,36,28),sM,0,.3,0,hd);const hM=M(hairC);add(new THREE.SphereGeometry(.43,32,22,0,Math.PI*2,0,Math.PI*.45),hM,0,.33,-.02,hd);
 const eyes=[-.13,.13].map(q=>add(new THREE.SphereGeometry(.05,14,12),kn,q,.32,.375,hd));
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.5,0);up.add(a);add(new THREE.CapsuleGeometry(.125,.5,8,16),bM,0,-.3,0,a);add(new THREE.SphereGeometry(.135,18,14),sM,0,-.66,0,a);return a});return{g,up,hd,arm,legs,bM,sM,hM,lM}}
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};const DUR=15;
const cS=C(SO),PS=1.25;
const shM=new THREE.ShadowMaterial({color:G,opacity:.2}),ground=new THREE.Mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),shM);ground.receiveShadow=true;s.add(ground);
const box=(w,h,d,m,x,y,z,p=s)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
// Theke mit Kasse und Scanner
const thM=M(WH,{emissive:WH,emissiveIntensity:.14}),toM=M(G);box(5.7,1.5,1.0,thM,0,.75,1.0);box(5.95,.16,1.25,toM,0,1.58,1.0);
const kaM=M(RA);box(.8,.12,.55,kaM,-1.12,1.72,1.05);const sc=box(.84,.56,.1,kaM,-1.12,2.05,1.0);sc.rotation.x=-.2;const dis=new THREE.Mesh(new THREE.PlaneGeometry(.7,.42),new THREE.MeshBasicMaterial({color:HI}));dis.position.z=.056;sc.add(dis);box(.12,.3,.12,kaM,-1.12,1.83,.97);
// Regal
const reM=M(WH,{emissive:WH,emissiveIntensity:.1}),SY=4.3;for(const y of[2.45,SY])box(6.6,.14,1.1,reM,0,y,-2.4);for(const x of[-3.25,3.25])box(.14,SY+.07,1.0,reM,x,SY/2,-2.4);
const wA=M(IN),wB=M(MU),wC=M(HI);[[-2.75,.7,.8,wA],[-2.0,.6,1.1,wB],[-1.35,.55,.6,wC],[1.35,.6,.9,wB],[2.05,.65,.6,wA],[2.75,.6,1.05,wC]].forEach(([x,w,h,m])=>box(w,h,.6,m,x,2.52+h/2,-2.3));
[[-2.6,.9,1.0,wB],[-1.5,.8,.7,wA],[1.4,.8,.9,wC],[2.5,.9,.7,wB]].forEach(([x,w,h,m])=>box(w,h,.6,m,x,h/2,-2.3));
// Personen: Hauptfigur Himmel, zwei Kolleginnen
const smile=p=>{const q=add(new THREE.TorusGeometry(.12,.022,10,24,Math.PI),kn,0,.2,.37,p.hd);q.rotation.z=Math.PI;return q};
const P=person(HI,WH,IN,RA);P.g.scale.setScalar(PS);const mu=smile(P);r.localClippingEnabled=true;const kp=[new THREE.Plane(new THREE.Vector3(0,1,0),-.02)];P.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.clippingPlanes=kp;o.material.clipShadows=true}});// was unter den Boden sinkt, ist weg
const K=[-1,1].map(q=>{const p=person(MU,WH,q<0?IN:RA,IN);p.g.scale.setScalar(1.12);smile(p);return p});
// Hüte: Ursprung an der Unterkante, H = Höhe bis zum nächsten Hut
const hat=(H,f)=>{const g=new THREE.Group();s.add(g);f(g);return{g,H}};
const cyl=(a,b,h,m,y,g)=>add(new THREE.CylinderGeometry(a,b,h,44),m,0,y,0,g),dome=(rr,sy,m,y,g)=>{const d=add(new THREE.SphereGeometry(rr,40,24,0,Math.PI*2,0,Math.PI/2),m,0,y,0,g);d.scale.y=sy;return d};
const mCap=M(HI,{emissive:HI,emissiveIntensity:.12}),mW=M(WH,{emissive:WH,emissiveIntensity:.12}),mG=M(G),mI=M(IN),mH=M(HI,{emissive:HI,emissiveIntensity:.1}),mMu=M(MU);
const HU=[
 hat(.5,g=>{dome(.66,.85,mCap,0,g);const v=cyl(.52,.52,.08,mCap,.04,g);v.position.z=.5;v.scale.z=.95;add(new THREE.SphereGeometry(.08,16,12),mCap,0,.57,0,g)}),
 hat(.56,g=>{dome(.7,.9,mW,.06,g);cyl(.86,.86,.08,mW,.05,g);const k=box(.2,.14,1.2,mW,0,.62,0,g);k.scale.z=.8}),
 hat(.92,g=>{cyl(.5,.72,.92,mH,.46,g);cyl(.76,.76,.1,mH,.05,g);const b=add(new THREE.TorusGeometry(.66,.035,10,40,Math.PI),mG,0,.12,.0,g);b.rotation.x=.95;b.rotation.z=Math.PI}),
 hat(.46,g=>{cyl(.5,.56,.34,mG,.17,g);const b=box(1.5,.1,1.5,mG,0,.39,0,g);b.rotation.y=Math.PI/4;cyl(.05,.05,.52,mW,.16,g).position.set(.72,.16,.45);const q=add(new THREE.SphereGeometry(.1,14,10),mW,.72,-.12,.45,g);q.scale.y=1.4}),
 hat(.86,g=>{box(1.25,.86,1.0,mMu,0,.43,0,g);box(.24,.88,1.02,mW,0,.43,0,g)}),
 hat(.92,g=>{cyl(.92,.92,.08,mI,.04,g);cyl(.6,.54,.86,mI,.5,g);cyl(.565,.555,.2,mW,.2,g)}),
 hat(1.1,g=>{box(1.15,.1,1.15,mW,0,.05,0,g);cyl(.09,.48,1.05,mH,.6,g);cyl(.235,.335,.26,mW,.58,g)})];
const LA=[-9,-9,-9,.72,2.1,3.35,5.45],FL=.5;// Landezeiten
const AB=[99,8.42,8.29,8.16,8.03,7.9,7.77],FD=.52;// Abflug
const ZI=[null,['K',0],['K',1],[-2.12,SY+.07],[-.68,SY+.07],[.86,SY+.07],[2.4,SY+.07]];
const PAN=[[0,3.85,['Wie viele Hüte','trägst du heute?'],G,112],[4.0,7.4,['Eingestellt wurdest','du für einen.'],G,98],[7.65,11.15,['«Was davon hat','heute Vorrang?»'],WH,112],[11.35,15.1,['Frag das heute','deine Teamleitung.'],G,100]];
const sinkAt=t=>{let v=.12;[[.72,.22],[2.1,.27],[3.35,.33],[5.45,.36]].forEach(([a,d])=>{if(t>a)v+=d*back((t-a)/.38,1.8)});return v+(t>6.1?.12*io(t,6.1,7.2):0)};
function draw(t){
 const nt=io(t,7.4,7.68)*(1-io(t,11.12,11.4)),end=io(t,11.0,11.7);
 bg.copy(cS).lerp(cG,nt);shM.opacity=.2+.2*nt;
 const gk=(t>8.95?1:0)*(1-io(t,11.12,11.36)),gt=clamp((t-8.95)/.12)*gk;
 mCap.color.copy(cH).lerp(cGr,gt);mCap.emissive.copy(cH).lerp(cGr,gt);mCap.emissiveIntensity=.12+.2*gt;
 const th=io(t,8.95,9.35)*(1-io(t,11.12,11.36));thM.color.copy(cW).lerp(cGr,th);thM.emissive.copy(cW).lerp(cGr,th);thM.emissiveIntensity=.14+.1*th;
 toM.color.copy(cG).lerp(cW,nt);reM.color.copy(cW).lerp(cI,nt);reM.emissiveIntensity=.1*(1-nt);wA.color.copy(cI).lerp(cR,nt);wB.color.copy(cM).lerp(cI,nt);wC.color.copy(cH).lerp(cI,nt);
 mG.color.copy(cG).lerp(cI,nt*.9);mI.color.copy(cI).lerp(cM,nt);kaM.color.copy(cR).lerp(cM,nt);
 // Hauptfigur: sinkt mit jedem Hut, federt nach der Wende hoch
 const up=t>8.5?back((t-8.5)/.5,2.4):0,sink=sinkAt(Math.min(t,8.5))*(1-up);
 const load=1-clamp(up),j=t>11.5?Math.abs(Math.sin((t-11.5)*4.6))*.14*(1-io(t,12.7,13.3)):0;
 const px=.05*Math.sin(t*1.7)*load,PZ=-.35;P.g.position.set(px,-sink+j,PZ);P.g.rotation.y=t>9?.16*Math.sin((t-9)*1.3):0;
 P.hd.rotation.set(-.06*load,0,.05*Math.sin(t*2.1)*load);P.hd.position.y=1.82-.1*load;mu.rotation.z=t>8.6?Math.PI:0;mu.position.y=t>8.6?.2:.08;
 const wv=io(t,11.6,12.0);[0,1].forEach(i=>{const q=i?1:-1;P.arm[i].rotation.set(0,0,q*(.16+load*(2.35+.12*Math.sin(t*9+i))+(i?wv*(2.4+.25*Math.sin(t*9)):0)))});
 // Team
 K.forEach((p,i)=>{const q=i?1:-1,a=io(t,7.45,8.05);p.g.visible=a>0;const w=t>7.45&&t<8.05?Math.abs(Math.sin(t*16))*.1:0,ld=t-AB[i+1]-FD,sq=ld>0?Math.exp(-ld*8)*Math.sin(ld*24)*.1:0;p.g.position.set(q*mix(5.2,2.08,a),w-sq,-.55);p.g.rotation.y=-q*.28;p.hd.rotation.set(0,0,0);
  const r=clamp((t-7.95)/.25)*(1-io(t,9.0,9.4));p.arm[0].rotation.set(0,0,-.16-2.5*r);p.arm[1].rotation.set(0,0,.16+2.5*r)});
 // Hüte
 const HS=1.04,hx=px,hy=-sink+j+(P.hd.position.y+.30+.14)*PS;let y=hy;
 const amp=mix(.16,.62,clamp(t/7.2))*(t<7.75?1:Math.exp(-(t-7.75)*4));
 const slot=[];HU.forEach((h,i)=>{const u=i/6,sw=amp*Math.pow(u,1.5)*Math.sin(t*2.3-u*.9),k=Math.pow(u,1.2)*amp*.42*Math.cos(t*2.3-u*.9+1.2);slot.push([hx+sw+(i%2?.05:-.05)*(i?1:0),y,k*-1+(i%2?.05:-.06)*(i?1:0)]);y+=h.H*HS});
 HU.forEach((h,i)=>{const g=h.g,[sx,sy,sr]=slot[i];let bump=0;[.72,2.1,3.35,5.45].forEach((a,n)=>{if(t>a&&i<=n+3){const d=t-a;bump+=Math.exp(-d*8)*Math.sin(d*26)*.05*(i/6)}});
  g.visible=true;let sc=i==0?1.14:HS;
  const l=LA[i];if(t<l-FL){g.visible=false;return}
  if(t<l){const u=(t-l+FL)/FL,q=i%2?-1:1;g.position.set(mix(q*5.4,sx,u),mix(sy-1.5,sy,u)+Math.sin(u*Math.PI)*.55,PZ);g.rotation.set(0,0,mix(q*2.4,sr,u))}
  else if(t<AB[i]){g.position.set(sx,sy+bump,PZ);g.rotation.set(0,0,sr)}
  else{const u=clamp((t-AB[i])/FD),e=u*u*(3-2*u),z=ZI[i];const s0=slot[i];let tx,ty,tz;if(z[0]=='K'){const p=K[z[1]];tx=p.g.position.x;ty=p.g.position.y+(1.82+.42)*1.12+(z[1]?.1:0);tz=-.55}else{tx=z[0];ty=z[1];tz=-2.3}
   const d=t-AB[i]-FD,b=d>0?Math.exp(-d*9)*Math.abs(Math.sin(d*18))*.14:0;g.position.set(mix(s0[0],tx,e),mix(s0[1],ty,e)+Math.sin(u*Math.PI)*.5+b,mix(PZ,tz,e));g.rotation.set(0,z[0]=='K'?-(z[1]?1:-1)*.28*e:0,mix(sr,0,e)+(i%2?1:-1)*Math.PI*2*e)}
  if(i==0){const pu=t>8.95&&t<9.6?1+.22*Math.exp(-(t-8.95)*6)*Math.sin((t-8.95)*22+1.2):1;sc*=pu;g.rotation.y=P.g.rotation.y}
  g.scale.setScalar(sc)});
 // Kamera
 const zo=io(t,.6,5.6),D=mix(mix(19.4,22.6,zo),28.4,end),cy=mix(mix(3.75,4.5,zo),2.68,end),az=mix(mix(-.13,.1,clamp(t/7.4)),mix(-.06,.04,end),io(t,7.4,9)),el=.12;
 cam.position.set(Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,Math.cos(az)*Math.cos(el)*D);cam.lookAt(0,cy,0);
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,12.2);
}
return{draw,DUR}}
