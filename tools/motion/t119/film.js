// t119 Zu salzig. Zwei Köche versalzen denselben Teller. Einer fragt nach dem ersten nach, beim anderen wächst zwölf Monate lang ein Stapel voller Teller. Wende: rechts wird der Pass grün.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(-6,14,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cGr=C(GR),cA=C(AP);
const c=canvas.getContext('2d');
function text(t,PAN,BT){c.textAlign='left';c.textBaseline='alphabetic';const n=PAN.length-1;
 PAN.forEach(([a,b,l,col,fs,tag],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==n?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.08+(1-k)*36));
  if(tag){const w=c.measureText(l[l.length-1]).width;c.fillStyle=MU;c.font='500 34px Inter';c.letterSpacing='0px';c.fillText(tag,92+w+24,350+(l.length-1)*fs*1.08)}c.globalAlpha=1});
 if(t>BT){const k=back((t-BT)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-BT)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
// Zwei Köche hinter einem Pass, x = -1.4 und 1.4. Theke oben bei y = 0
const X=1.42;
const wallM=M(PU,{roughness:.95}),flM=M(RA,{roughness:.95});const wall=add(new THREE.BoxGeometry(40,24,.4),wallM,0,5,-2.6,s);wall.castShadow=false;const fl=add(new THREE.BoxGeometry(40,.4,24),flM,0,-1.9,4,s);
const cM1=M(IN),cM2=M(IN),tM=M(WH);
add(new THREE.BoxGeometry(12,1.7,1.9),cM1,-6.03,-.95,.35,s);const cR2=add(new THREE.BoxGeometry(12,1.7,1.9),cM2,6.03,-.95,.35,s);
add(new THREE.BoxGeometry(12,.16,2.1),tM,-6.03,-.08,.35,s);add(new THREE.BoxGeometry(12,.16,2.1),tM,6.03,-.08,.35,s);
// Pfannen an der Wand
const pM=M(IN),raM=M(MU),pan=new THREE.Group();s.add(pan);add(new THREE.CylinderGeometry(.04,.04,30,10).rotateZ(Math.PI/2),raM,0,4.0,-2.2,pan);
for(const[x,R]of[[-2.75,.42],[-1.75,.32],[1.75,.32],[2.75,.42]]){add(new THREE.CylinderGeometry(R,R,.14,40).rotateX(Math.PI/2),pM,x,2.75-R*.3,-2.25,pan);add(new THREE.BoxGeometry(.12,1.0,.08),pM,x,3.5,-2.25,pan)}
// Kalender
const kal=new THREE.Group();kal.position.set(0,3.05,-1.95);s.add(kal);add(new THREE.BoxGeometry(1.25,1.45,.12),M(WH),0,0,0,kal);add(new THREE.BoxGeometry(1.25,.36,.16),M(G),0,.56,0,kal);
const kt=[];const mk=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.fillStyle=bgc;x.fillRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};
const lab=add(new THREE.PlaneGeometry(1.1,.3),new THREE.MeshBasicMaterial({map:mk('Monat',330,90,66,WH,G)}),0,.56,.09,kal);lab.castShadow=false;
for(let i=1;i<=12;i++)kt.push(mk(''+i,440,400,290,G,WH));
const num=add(new THREE.PlaneGeometry(1.1,1.0),new THREE.MeshBasicMaterial({map:kt[0]}),0,-.14,.07,kal);num.castShadow=false;
const leafP=new THREE.Group();leafP.position.set(0,.38,.1);kal.add(leafP);const leaf=add(new THREE.PlaneGeometry(1.1,1.0),new THREE.MeshBasicMaterial({map:kt[0],side:THREE.FrontSide}),0,-.52,0,leafP);leaf.castShadow=false;const lbk=add(new THREE.PlaneGeometry(1.1,1.0).rotateY(Math.PI),new THREE.MeshBasicMaterial({color:LI}),0,-.52,-.01,leafP);lbk.castShadow=false;
// Teller
const pg=new THREE.LatheGeometry([[0,0],[.34,0],[.38,.05],[.5,.2],[.74,.27],[.75,.31],[.5,.255],[.36,.1],[0,.08]].map(p=>new THREE.Vector2(...p)),56);
const sg=new THREE.CylinderGeometry(.47,.4,.12,48);const cone=(()=>{const g=new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2);return g})();
const plM=M(WH,{side:THREE.DoubleSide,roughness:.4}),soM=M(MU,{roughness:.4}),saM=M(WH,{roughness:1});
function plate(){const g=new THREE.Group();s.add(g);add(pg,plM,0,0,0,g);const so=add(sg,soM,0,.17,0,g);so.castShadow=false;const sa=add(cone,saM,0,.225,0,g);return{g,sa}}
// Koch
function cook(x){const g=new THREE.Group();g.position.set(x,0,-1.15);s.add(g);const up=new THREE.Group();g.add(up);const ja=M(WH),sk=M(AP,{roughness:.8}),kn=M(G);
 add(new THREE.CapsuleGeometry(.62,1.0,10,36),ja,0,.35,0,up);for(const q of[-.17,.17])for(let i=0;i<3;i++)add(new THREE.SphereGeometry(.055,16,12),kn,q,.95-i*.3,.585+(i?.03:0),up);
 const hd=new THREE.Group();hd.position.set(0,1.62,0);up.add(hd);add(new THREE.SphereGeometry(.5,40,30),sk,0,.05,.03,hd);for(const q of[-.16,.16])add(new THREE.SphereGeometry(.05,16,12),kn,q,.1,.5,hd);
 const br=add(new THREE.CapsuleGeometry(.035,.16,4,10).rotateZ(Math.PI/2),kn,0,-.1,.5,hd);const sm=add(new THREE.TorusGeometry(.13,.035,10,24,Math.PI).rotateZ(Math.PI),kn,0,-.05,.5,hd);const oh=add(new THREE.SphereGeometry(.1,20,16).scale(.8,1,.4),kn,0,-.14,.49,hd);sm.visible=oh.visible=false;
 const hM=M(LI);add(new THREE.CylinderGeometry(.46,.47,.34,40),hM,0,.52,0,hd);for(const[a,b,R]of[[-.27,.82,.31],[.27,.82,.31],[0,.93,.36],[0,.8,-.0]])if(R)add(new THREE.SphereGeometry(R,28,20),hM,a,b,0,hd);
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.62,1.0,.05);up.add(a);const f=add(new THREE.CapsuleGeometry(.17,.62,8,18),ja,0,-.38,0,a);add(new THREE.SphereGeometry(.17,20,16),hM,0,-.82,0,a);return a});return{g,up,hd,arm,sk,br,sm,oh}}
const SZ=mk('Salz',240,120,96,G,LI);const shG=()=>{const g=new THREE.Group();s.add(g);add(new THREE.CylinderGeometry(.2,.27,.62,32),M(LI),0,0,0,g);add(new THREE.SphereGeometry(.21,28,14,0,Math.PI*2,0,Math.PI/2).scale(1,.8,1),M(IN),0,.31,0,g);const l=add(new THREE.PlaneGeometry(.4,.2),new THREE.MeshBasicMaterial({map:SZ,transparent:true}),0,.0,.25,g);l.rotation.x=-.1;l.castShadow=false;return g};
const A=cook(-X),B=cook(X),SA=shG(),SB=shG(),PA=plate(),PB=plate(),good=[plate(),plate(),plate(),plate(),plate()];const tow=[];for(let i=0;i<12;i++)tow.push(plate());
// Salzkörner
const gn=new THREE.InstancedMesh(new THREE.BoxGeometry(.05,.05,.05),new THREE.MeshBasicMaterial({color:WH}),160);s.add(gn);const O=new THREE.Object3D();
// Fragezeichen
const qb=new THREE.Group();s.add(qb);const qs=new THREE.Shape();qs.absarc(0,0,.62,0,Math.PI*2);const qd=add(new THREE.ExtrudeGeometry(qs,{depth:.1,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:40}),M(G),0,0,0,qb);
const qt=add(new THREE.PlaneGeometry(.95,.95),new THREE.MeshBasicMaterial({map:mk('?',300,300,270,WH,G)}),0,0,.14,qb);qt.castShadow=false;add(new THREE.SphereGeometry(.12,20,14),M(G),-.5,-.62,.05,qb);
const PAN=[[0,3.5,['Zu salzig.','Wann willst du','das wissen?'],WH,102],[3.6,7.1,['Einer fragt nach','dem ersten Teller.'],G,102],[7.2,11.05,['Der andere erfährt','es nach zwölf','Monaten.'],G,100],[11.2,15.1,['Frag heute: «Was kann','ich anders machen?»'],WH,82]];
const DUR=15,FL=i=>7.35+i*.27; // Blatt i=0..10 -> Monat i+2
const v=new THREE.Vector3();
function draw(t){
 const lite=io(t,3.4,3.85)*(1-io(t,10.95,11.35));bg.copy(cP).lerp(cL,lite);wallM.color.copy(cG).lerp(cW,lite);flM.color.copy(cP).lerp(cM,lite);pM.color.copy(cR).lerp(cM,lite);raM.color.copy(cI).lerp(cM,lite);tM.color.copy(cM).lerp(cW,Math.max(lite,io(t,11,11.5)));
 cM1.color.copy(cR).lerp(cI,lite);const gq=io(t,5.75,6.35);cM2.color.copy(cR).lerp(cI,lite).lerp(cGr,gq);cM2.emissive.copy(cGr);cM2.emissiveIntensity=.22*gq;
 const end=io(t,10.9,11.5);A.sk.color.copy(cA).lerp(cM,end);B.sk.color.copy(cA).lerp(cW,end);
 // Salzen: beide 0..2.0, links weiter in jedem Monat
 const s1=1-io(t,1.95,2.15),sL=Math.max(s1,io(t,4.5,4.7)*(1-io(t,10.25,10.4))),sR=s1;
 const sh=(S,x,q,on,put)=>{const w=Math.sin(t*30)*.16*on;const p=1-put;S.position.set(x+q*mix(.0,.98,put),mix(1.02+w,.31,put),mix(.62,.55,put));S.rotation.z=mix(Math.PI*.86,0,put);S.rotation.x=.25*p};
 const putL=Math.max(io(t,2.05,2.35)*(1-io(t,4.2,4.5)),io(t,10.3,10.6)),putR=io(t,2.05,2.35);sh(SA,-X,-1,sL,putL);sh(SB,X,1,sR,putR);
 // Körner
 let k=0;[[-X,sL],[X,sR]].forEach(([x,on])=>{for(let i=0;i<80;i++,k++){const u=(t*2.1+i*.6180339)%1,a=i*2.4,rr=.04+.16*u*((i%5)/5);O.position.set(x+Math.cos(a)*rr,.78-u*u*.5-.05,.62+Math.sin(a)*rr);O.rotation.set(i,t*6+i,0);O.scale.setScalar(on>.5?1:.0001);O.updateMatrix();gn.setMatrixAt(k,O.matrix)}});gn.instanceMatrix.needsUpdate=true;
 // Teller: hinaus und voll zurück
 const go=io(t,2.3,2.8)*(1-io(t,3.0,3.5));const h1=.3*clamp(t/1.9)+.06;
 const setP=(P,x,y,z,h,vis=true)=>{P.g.visible=vis;P.g.position.set(x,y,z);const q=Math.max(.001,h);P.sa.visible=h>.002;P.sa.scale.set(Math.min(.4,.18+q*.75),q,Math.min(.4,.18+q*.75))};
 setP(PB,X,0,.62+go*7,h1*(1-io(t,5.3,5.7)),t<6.25);if(t>=5.75)PB.g.position.z=.62+7*io(t,5.75,6.25);
 // links: Teller wandert auf den Stapel, neuer kommt
 const TX=-X-.02,first=io(t,4.0,4.45);
 const n=t<4?0:1+clamp(Math.floor((t-FL(0))/.27)+1,0,11)*(t>=FL(0)?1:0);
 setP(PA,-X,0,.62+go*7,h1,t<4.0);
 const sway=(t>7.4?1:0)*Math.sin(t*3.1)*.012*(n/12);
 tow.forEach((P,i)=>{const at=i==0?4.0:FL(i-1);if(t<at){P.g.visible=false;return}const u=clamp((t-at)/(i==0?.45:.2)),e=ez(u);const y=i*.2;P.g.visible=true;const jx=Math.sin(i*2.3)*.05;
  if(i==0){setP(P,-X-0*e,0,.62+Math.sin(0),h1)}else{setP(P,-X+jx+sway*i*i*.35,y+(1-u*u)*1.1,.62,.16)}P.g.rotation.z=i?Math.sin(i*1.7)*.02:0});
 // Salz über dem Stapel ausblenden, Streuer steigt mit
 if(t>4){const top=.2*(n-1);if(putL<1)SA.position.y+=top*(1-putL)*.0;}
 const hid=t>7.3;for(let i=0;i<80;i++)if(hid){O.scale.setScalar(.0001);O.updateMatrix();gn.setMatrixAt(i,O.matrix)}
 if(hid){const u=io(t,7.2,7.45);SA.position.set(mix(-X,-X-1.0,u),mix(1.02,.31,u),.55);SA.rotation.z=mix(Math.PI*.86,0,u)*1;SA.rotation.x=0}
 // rechts: gute Teller gehen raus, keiner kommt zurück
 good.forEach((P,i)=>{const a=6.35+i*.98;const b=clamp((t-a)/.25),o=io(t,a+.45,a+.98);const last=i==4;setP(P,X,(1-back(b))*.0,.62+(last?0:o*7),0,t>a&&(last||o<1));P.g.scale.setScalar(Math.max(.01,back(b)))});
 // Köche
 const nod=on=>Math.sin(t*15)*.03*on;
 A.up.position.y=nod(sL*(t<7.2?1:0));B.up.position.y=nod(sR)+Math.abs(Math.sin((t-5.8)*7))*.12*io(t,5.75,5.9)*(1-io(t,6.7,7.1));
 const ax=(o,i,x,z)=>{o.arm[i].rotation.x=x;o.arm[i].rotation.z=z};
 // Arm zur Streudose: nach vorn gebeugt
 const la=1-putL,ra=1-putR;ax(A,0,-.5,-.12);ax(A,1,-.5,.12);ax(B,0,-.5,-.12);ax(B,1,-.5,.12);
 if(!hid)ax(A,0,mix(-.5,-1.75+Math.sin(t*30)*.1*sL,la),mix(-.12,.5,la));ax(B,1,mix(-.5,-1.75+Math.sin(t*30)*.1*sR,ra),mix(.12,-.5,ra));
 const ask=io(t,4.05,4.35)*(1-io(t,5.3,5.6));ax(B,0,mix(-.5,-.2,ask),mix(-.12,-2.5+Math.sin(t*9)*.12,ask));
 const see=io(t,3.3,3.6);B.hd.rotation.x=.18*(1-see)+.3*see*(1-io(t,3.9,4.1));A.hd.rotation.x=.18;B.hd.rotation.z=.12*ask;
 const jolt=hid?Math.exp(-(((t-FL(0))%.27+.27)%.27)*12)*(t<FL(11)?1:0):0;A.up.position.y-=jolt*.05;
 const peek=io(t,10.2,10.6);A.g.position.x=-X-.0-peek*.0;A.hd.rotation.x-=.45*peek;A.hd.position.x=mix(0,-.0,peek);A.hd.rotation.z=.0;
 const upA=io(t,8.6,9.6);ax(A,0,mix(A.arm[0].rotation.x,-.3,peek),mix(-.12,-2.6,peek));ax(A,1,mix(-.5,-.3,peek),mix(.12,2.6,peek));
 const smi=t>5.8;B.sm.visible=smi;B.br.visible=!smi;const ohh=t>10.2;A.oh.visible=ohh;A.br.visible=!ohh;
 // Frage
 const qk=back((t-4.15)/.35,2)*(t>4.15?1:0)*(1-io(t,5.35,5.6));qb.visible=qk>.01;qb.scale.setScalar(Math.max(.01,qk)*1.05);qb.position.set(X+.62,3.0+Math.sin(t*3)*.03,-.6);
 // Kalender
 let mo=0,fr=1;if(t>=FL(0)){const f=(t-FL(0))/.27;mo=Math.min(11,Math.floor(f)+1);fr=mo<11||f<11?clamp((f-Math.floor(f))/.85):1}
 num.material.map=kt[mo];leaf.material.map=kt[Math.max(0,mo-1)];leafP.visible=mo>0&&fr<1&&t<FL(11);leafP.rotation.x=-fr*2.6;kal.visible=t<11.3;kal.scale.setScalar((1-io(t,10.95,11.3))*1.12+.001+.16*Math.exp(-Math.max(0,t-FL(10))*5)*(t>FL(10)?1:0));
 pan.position.y=9*io(t,10.8,11.5);pan.visible=t<11.5;
 // Kamera
 const e=io(t,10.95,11.9);const D=mix(mix(19.4,18.6,io(t,0,3.4)),19.2,io(t,3.4,4.4))+e*5.6,az=mix(.05,-.05,io(t,0,10.8)),cx=mix(0,X*.62,e),cy=1.3;
 cam.position.set(cx+Math.sin(az)*D,cy+3.9,Math.cos(az)*D);cam.lookAt(cx,cy,0);cam.setViewOffset(W,H,0,mix(-205,130,e),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,12.4)}
return{draw,DUR}}
