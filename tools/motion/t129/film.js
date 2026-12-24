// t129 Pfanne bitte mitbringen. Zerlegt schwebt ein Gedeck in der Luft, in der Mitte fehlt die Pfanne: Der Gast zieht seine eigene hervor. In der Pflege schwebt genauso die Ausrüstung, es fehlt das Handy: Sie gibt ihr eigenes. Wende: Sie fragt, aus der Kiste kommt ein Gerät vom Betrieb und rastet ein, ihr Handy geht zurück in die Tasche.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',RA='#33465F',IN='#4D5F78',AP='#FFB38A',HI='#8EC5FF',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(AP);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(-5,13,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:8,bottom:-7,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.6,...o}),C=x=>new THREE.Color(x),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const cG=C(G),cA=C(AP);const c=canvas.getContext('2d');
function text(t,PAN,BT){c.textAlign='left';c.textBaseline='alphabetic';const n=PAN.length-1;
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==n?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.08+(1-k)*36));c.globalAlpha=1});
 if(t>BT){const k=back((t-BT)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-BT)/.25);c.fillStyle=G;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=WH;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=GR;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(872,y+54);c.lineTo(938,y+54);c.moveTo(918,y+34);c.lineTo(938,y+54);c.lineTo(918,y+74);c.stroke();c.globalAlpha=1}}
const kn=M(G),wM=M(WH),nM=M(G),mM=M(MU),hM=M(HI),iM=M(IN);
function person(body,hairC,leg){const g=new THREE.Group(),up=new THREE.Group();s.add(g);g.add(up);const bM=M(body),sM=M(WH,{roughness:.8}),lM=M(leg);const legs=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.2,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.15,.32,8,16),lM,0,-.28,0,a);return a});
 add(new THREE.CapsuleGeometry(.42,.55,10,32),bM,0,1.12,0,up);const hd=new THREE.Group();hd.position.set(0,1.82,0);up.add(hd);add(new THREE.SphereGeometry(.4,36,28),sM,0,.3,0,hd);const hm=M(hairC);add(new THREE.SphereGeometry(.43,32,22,0,Math.PI*2,0,Math.PI*.45),hm,0,.33,-.02,hd);
 [-.13,.13].forEach(q=>add(new THREE.SphereGeometry(.05,14,12),kn,q,.32,.375,hd));
 const flat=add(new THREE.CapsuleGeometry(.026,.13,4,10).rotateZ(Math.PI/2),kn,0,.14,.385,hd),sm=add(new THREE.TorusGeometry(.1,.027,10,24,Math.PI).rotateZ(Math.PI),kn,0,.19,.38,hd);sm.visible=false;
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.5,0);up.add(a);add(new THREE.CapsuleGeometry(.125,.5,8,16),bM,0,-.3,0,a);add(new THREE.SphereGeometry(.135,18,14),sM,0,-.66,0,a);return a});return{g,up,hd,arm,legs,bM,hm,lM,flat,sm}}
const DUR=15;
const shM=new THREE.ShadowMaterial({color:G,opacity:.2}),ground=new THREE.Mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),shM);ground.receiveShadow=true;s.add(ground);
const rbox=(w,h,d,R)=>{const q=new THREE.Shape(),x=-w/2,y=-h/2;q.moveTo(x+R,y);q.lineTo(x+w-R,y);q.quadraticCurveTo(x+w,y,x+w,y+R);q.lineTo(x+w,y+h-R);q.quadraticCurveTo(x+w,y+h,x+w-R,y+h);q.lineTo(x+R,y+h);q.quadraticCurveTo(x,y+h,x,y+h-R);q.lineTo(x,y+R);q.quadraticCurveTo(x,y,x+R,y);const g=new THREE.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:12});g.translate(0,0,-d/2);return g};
const TS=1.02; // Oberkante Tisch und Tasche
// Tisch
const tab=new THREE.Group();s.add(tab);add(new THREE.CylinderGeometry(1.22,1.22,.12,64),wM,0,TS-.06,0,tab);add(new THREE.CylinderGeometry(1.2,1.34,.42,64,1,true),M(WH,{side:THREE.DoubleSide}),0,TS-.3,0,tab);add(new THREE.CylinderGeometry(.13,.13,.9,24),nM,0,.45,0,tab);add(new THREE.CylinderGeometry(.55,.62,.1,40),nM,0,.05,0,tab);
// Teile Szene 1: Teller, Glas, Besteck, Serviette
const P1=[],P2=[];const grp=(L)=>{const g=new THREE.Group();s.add(g);L.push(g);return g};
{let g=grp(P1);add(new THREE.LatheGeometry([[0,0],[.2,0],[.24,.04],[.44,.1],[.45,.13],[.22,.07],[0,.05]].map(p=>new THREE.Vector2(...p)),48).rotateX(1.15),M(WH,{side:THREE.DoubleSide}),0,0,0,g);
 g=grp(P1);add(new THREE.LatheGeometry([[0,-.42],[.2,-.42],[.21,-.39],[.035,-.36],[.035,-.05],[.19,.08],[.24,.25],[.2,.45],[.17,.45],[.2,.25],[.15,.1],[0,.02]].map(p=>new THREE.Vector2(...p)),40),M(WH,{side:THREE.DoubleSide,roughness:.25}),0,0,0,g);add(new THREE.CylinderGeometry(.2,.15,.18,32),hM,0,.2,0,g);
 g=grp(P1);const f=new THREE.Group();f.position.x=-.13;g.add(f);add(new THREE.BoxGeometry(.07,.55,.04),nM,0,-.2,0,f);add(new THREE.BoxGeometry(.24,.08,.04),nM,0,.1,0,f);for(const x of[-.09,0,.09])add(new THREE.BoxGeometry(.045,.28,.04),nM,x,.25,0,f);add(new THREE.BoxGeometry(.08,.4,.04),nM,.18,-.27,0,g);add(rbox(.13,.5,.03,.06),nM,.19,.18,0,g)}
// Teile Szene 2: Stethoskop, Klemmbrett, Verbandrolle
{let g=grp(P2);const cv=new THREE.CatmullRomCurve3([V(-.24,.42,0),V(-.24,.1,0),V(0,-.12,0),V(.24,.1,0),V(.24,.42,0)]);add(new THREE.TubeGeometry(cv,40,.04,10),nM,0,0,0,g);const c2=new THREE.CatmullRomCurve3([V(0,-.12,0),V(.02,-.34,.02),V(.2,-.46,.02),V(.34,-.32,.02)]);add(new THREE.TubeGeometry(c2,30,.04,10),nM,0,0,0,g);add(new THREE.CylinderGeometry(.14,.14,.08,30).rotateX(Math.PI/2),wM,.36,-.2,.03,g);for(const x of[-.24,.24])add(new THREE.SphereGeometry(.065,16,12),wM,x,.45,0,g);
 g=grp(P2);add(rbox(.72,.95,.05,.06),nM,0,0,0,g);add(rbox(.6,.76,.02,.03),wM,0,-.05,.05,g);add(new THREE.BoxGeometry(.3,.12,.1),mM,0,.42,.05,g);for(let i=0;i<4;i++)add(new THREE.BoxGeometry(i==3?.26:.42,.05,.02),mM,i==3?-.08:0,.18-i*.15,.085,g);
 g=grp(P2);const ro=new THREE.Group();ro.rotation.set(.35,-.5,0);g.add(ro);add(new THREE.CylinderGeometry(.3,.3,.42,44).rotateX(Math.PI/2),wM,0,0,0,ro);for(const q of[.27,.2,.13])add(new THREE.TorusGeometry(q,.014,8,40),mM,0,0,.215,ro);add(new THREE.BoxGeometry(.3,.03,.42),wM,.2,-.3,0,ro)}
const SLP=[[-1.17,3.25],[0,3.8],[1.17,3.25]],SC=V(0,2.38,.35);
// Lücke: gestrichelter Umriss
function dash(pts,n){const g=new THREE.Group();s.add(g);const m=new THREE.MeshStandardMaterial({color:G,roughness:.6});for(let i=0;i<n;i++){const[x,y,a]=pts(i/n);const d=add(new THREE.CapsuleGeometry(.036,.13,6,10),m,x,y,0,g);d.rotation.z=a}g.position.copy(SC);return{g,m}}
const D1=dash(u=>{const a=u*Math.PI*2;return[Math.cos(a)*.72,Math.sin(a)*.72,a]},18);
const PW=.86,PH=1.42;const D2=dash(u=>{const w=PW+.16,h=PH+.16,L=2*(w+h);let d=u*L;if(d<w)return[-w/2+d,h/2,Math.PI/2];d-=w;if(d<h)return[w/2,h/2-d,0];d-=h;if(d<w)return[w/2-d,-h/2,Math.PI/2];d-=w;return[-w/2,-h/2+d,0]},18);
// Pfanne des Gastes
const pan=new THREE.Group();s.add(pan);{const g=new THREE.Group();g.rotation.x=1.12;pan.add(g);add(new THREE.LatheGeometry([[0,0],[.5,0],[.6,.2],[.64,.2],[.54,-.05],[0,-.05]].map(p=>new THREE.Vector2(...p)),56),M(RA,{side:THREE.DoubleSide}),0,0,0,g);add(new THREE.CylinderGeometry(.5,.5,.02,48),nM,0,.015,0,g);const h=add(new THREE.CapsuleGeometry(.085,.62,8,16).rotateZ(Math.PI/2),hM,-1.0,.14,0,g)}
// Handys: ihres in ihrer Farbe, das vom Betrieb grün
function phone(col,em){const g=new THREE.Group();s.add(g);const bm=M(col,em?{emissive:col,emissiveIntensity:.25}:{});add(rbox(PW,PH,.12,.15),bm,0,0,0,g);const sc=add(rbox(PW-.16,PH-.2,.02,.09),nM,0,0,.09,g);return{g,bm,sc}}
const own=phone(HI),dev=phone(GR,1);dev.sc.material=dev.bm;
// Bildschirm eigenes Handy: Herz (privat). Gerät: Haken
{const h=new THREE.Shape();h.moveTo(0,-.2);h.bezierCurveTo(-.34,.03,-.2,.27,0,.1);h.bezierCurveTo(.2,.27,.34,.03,0,-.2);add(new THREE.ExtrudeGeometry(h,{depth:.03,bevelEnabled:false}),wM,0,0,.11,own.g);
 const k=new THREE.CatmullRomCurve3([V(-.2,.02,0),V(-.06,-.14,0),V(-.055,-.14,0),V(.22,.2,0)],false,'catmullrom',.02);add(new THREE.TubeGeometry(k,40,.065,10),kn,0,0,.13,dev.g)}
// Meldungen, die aus dem Handy springen
const MS=[[.86,.62],[-.92,.25],[.95,-.2],[-.88,-.5]].map(([x,y],i)=>{const g=new THREE.Group();s.add(g);add(rbox(.62,.42,.08,.13),wM,0,0,0,g);for(let k=0;k<3;k++)add(new THREE.SphereGeometry(.05,14,10),nM,-.16+k*.16,0,.08,g);return{g,x,y,at:5.35+i*.42}});
// Tasche der Pflege
const bag=new THREE.Group();s.add(bag);add(rbox(2.0,.86,.9,.16),wM,0,.45,0,bag);const lid=new THREE.Group();lid.position.set(0,.9,-.42);bag.add(lid);add(rbox(2.04,.92,.12,.12).rotateX(Math.PI/2),hM,0,.05,.45,lid);add(new THREE.BoxGeometry(1.7,.06,.02),mM,0,.62,.48,bag);add(rbox(1.0,.4,.06,.08),hM,0,.32,.5,bag);const han=add(new THREE.TorusGeometry(.32,.06,12,30,Math.PI),nM,0,.95,.0,bag);
// Kiste vom Betrieb
const box=new THREE.Group();s.add(box);{const m=M(MU);add(new THREE.BoxGeometry(1.15,.08,.8),m,0,.04,0,box);for(const z of[-.38,.38])add(new THREE.BoxGeometry(1.15,.75,.06),m,0,.38,z,box);for(const x of[-.55,.55])add(new THREE.BoxGeometry(.06,.75,.8),m,x,.38,0,box);add(new THREE.BoxGeometry(.5,.12,.02),nM,0,.48,.42,box)}
// Sprechblase mit Fragezeichen
const qb=new THREE.Group();s.add(qb);{const q=document.createElement('canvas');q.width=q.height=300;const x=q.getContext('2d');x.fillStyle=G;x.font='800 270px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText('?',150,162);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;add(rbox(1.05,.95,.1,.3),wM,0,0,0,qb);const p=add(new THREE.PlaneGeometry(.8,.8),new THREE.MeshBasicMaterial({map:T,transparent:true}),0,0,.09,qb);p.castShadow=p.receiveShadow=false;add(new THREE.SphereGeometry(.1,18,12),wM,.2,-.66,0,qb)}
// Personen: links Gast, dann Pflegerin. rechts Kellner, dann Teamleitung
const A=person(HI,G,G),B=person(WH,IN,G);const SZ=1.02;[A,B].forEach(p=>p.g.scale.setScalar(SZ));
const apron=add(new THREE.CylinderGeometry(.44,.47,.62,32,1,true,-1.2,2.4),M(G,{side:THREE.DoubleSide}),0,.98,.015,B.up),fly=new THREE.Group();fly.position.set(0,1.62,.4);B.up.add(fly);for(const q of[-1,1]){const k=add(new THREE.ConeGeometry(.09,.17,16).rotateZ(q*Math.PI/2),nM,q*.09,0,0,fly)}
const badge=add(rbox(.2,.26,.03,.04),nM,.18,1.25,.41,A.up),badge2=add(rbox(.2,.26,.03,.04),nM,-.18,1.25,.41,B.up);
const PAN=[[0,3.7,['Im Restaurant:','«Pfanne bitte','mitbringen.»'],G,116],[3.85,7.55,['Und im Job?','Dein eigenes','Handy.'],G,118],[7.7,11.35,['«Gibt es dafür','eins vom','Betrieb?»'],WH,118],[11.5,15.1,['Frag heute nach','einem Gerät.'],G,112]];
const arc=(o,a,b,u,h)=>o.position.set(mix(a.x,b.x,u),mix(a.y,b.y,u)+h*Math.sin(Math.PI*u),mix(a.z,b.z,u));
const AX=-1.93,BX=1.93;
function draw(t){
 const nt=io(t,7.45,7.75)*(1-io(t,11.35,11.6)),en=io(t,11.3,11.8);bg.copy(cA).lerp(cG,nt);shM.opacity=.2+.25*nt;nM.color.copy(cG).lerp(C(IN),nt);A.lM.color.copy(nM.color);B.lM.color.copy(nM.color);A.hm.color.copy(cG).lerp(C(IN),nt);
 const j=t>=3.72; // Szene 2 ab hier
 const fl=(i)=>.05*Math.sin(t*2.2+i*1.7);
 // Szene 1: Gedeck steigt vom Tisch auf, Lücke blinkt, Pfanne kommt
 const out1=io(t,3.4,3.72);tab.visible=!j;tab.scale.setScalar(Math.max(.001,1-out1));
 const L=1.9;P1.forEach((g,i)=>{g.visible=!j;const u=back((t+.32-i*.07)/.75,1.2),p=SLP[i];g.position.set(p[0]*mix(1.0,1,u),mix(TS+.25,p[1],u)+fl(i),.1);const h=t>L?.12*Math.exp(-(t-L)*5)*Math.sin((t-L)*24):0;g.position.y+=h;g.rotation.y=.35*Math.sin(t*1.3+i);g.scale.setScalar(1.12*Math.max(.001,1-out1))});
 const d1=(t<L?1:0)*back((t+.2)/.4);D1.g.visible=t<L;D1.g.scale.setScalar(Math.max(.01,d1)*(1+.05*Math.sin(t*9)));D1.g.rotation.z=-t*.5;D1.g.position.y=SC.y;
 {const a=V(AX-.1,1.0,-.7),u=ez((t-.95)/(L-.95)),k=back((t-.75)/.3);pan.visible=t>.75&&!j;const ho=V(AX+.72,2.25,.8);const e1=io(t,.75,1.25),e2=clamp((t-1.45)/(L-1.45));if(t<1.45)arc(pan,a,ho,e1,.5);else arc(pan,ho,SC,e2*e2*(3-2*e2),.5);pan.rotation.z=mix(-.5,0,io(t,1.4,L));pan.scale.setScalar(Math.max(.01,k)*(1-out1)*(1+(t>L?.1*Math.exp(-(t-L)*6)*Math.cos((t-L)*22):0))+.001);if(t>L)pan.position.y+=fl(4)*.6}
 // Szene 2: Ausrüstung steigt aus der Tasche
 bag.visible=t>=3.72;bag.scale.setScalar(Math.max(.01,back((t-3.72)/.35)));const T0=3.95,LO=5.15,sw=io(t,8.95,9.3);
 const co=i=>io(t,10.0+i*.17,10.4+i*.17);
 P2.forEach((g,i)=>{g.visible=j&&t>T0-.1&&co(i)<1;const u=back((t-T0-i*.08)/.5,1.2),p=SLP[i];g.position.set(p[0]*mix(.4,1,u),mix(.8,p[1],u)+fl(i),.1);const q=co(i);g.position.lerp(V(p[0]*.35,.75,0),q);g.rotation.y=.3*Math.sin(t*1.3+i);g.scale.setScalar(1.12*Math.max(.01,clamp(u))*(1-.45*q))});
 const vis=(t>T0&&t<LO)||(t>8.35&&t<8.95);D2.g.visible=vis;D2.m.color.set(t>7.5?WH:G);D2.g.scale.setScalar(Math.max(.01,back((t-(t>7?8.35:T0+.15))/.3))*(1+.04*Math.sin(t*9)));
 // ihr Handy: aus der Hosentasche in die Lücke, später zurück
 const po=V(AX+.35,.85,.6);{const e=io(t,4.55,LO),b=io(t,8.05,8.65);own.g.visible=t>4.5&&b<1;arc(own.g,po,SC,e*(1-b),.55);const sh=t>5.3&&t<7.5?Math.exp(-((t-5.35)%.42)*9)*Math.sin(t*60)*.05:0;own.g.rotation.z=mix(-.7,0,e)*(1-b)-.7*b+sh;own.g.scale.setScalar(mix(.3,1,e)*mix(1,.3,b)*(1+(t>LO?.08*Math.exp(-(t-LO)*6)*Math.cos((t-LO)*22):0)));if(e==1&&b==0)own.g.position.y+=fl(4)*.6}
 MS.forEach((m,i)=>{const u=back((t-m.at)/.3,1.8),of=io(t,7.55+i*.05,7.8+i*.05);m.g.visible=t>m.at&&of<1;m.g.position.set(SC.x+m.x*mix(.3,1,u),SC.y+m.y*mix(.3,1,u),SC.z+.35);m.g.scale.setScalar(Math.max(.01,u*(1-of)));m.g.rotation.z=.08*Math.sin(t*7+i)});
 // Kiste rechts vorn, Gerät steigt auf und rastet ein
 const bx=back((t-7.95)/.35)*(1-io(t,9.6,9.9));box.visible=t>7.95&&bx>.01;box.scale.setScalar(Math.max(.01,bx));box.position.set(1.62,0,1.35);
 {const e=clamp((t-8.35)/.6),ee=e*e*(3-2*e),q=io(t,10.55,11.0);dev.g.visible=t>8.35&&q<1;arc(dev.g,V(1.62,.5,1.35),SC,ee,.5);dev.g.position.lerp(V(0,.9,.05),q);const pop=t>8.95?.16*Math.exp(-(t-8.95)*5)*Math.cos((t-8.95)*20):0;dev.g.scale.setScalar(mix(.4,1.22,ee)*(1+pop)*(1-.62*q));dev.g.rotation.y=(1-ee)*Math.PI*2;if(e==1)dev.g.position.y+=fl(4)*.6*(1-q)}
 // Tasche schliesst, am Schluss nimmt sie sie mit
 lid.rotation.x=-1.9*io(t,3.8,4.1)*(1-io(t,10.95,11.25));han.visible=t>11.2||t<3.7;const tk=io(t,11.55,12.0);bag.position.set(mix(0,.27,tk),mix(0,.12,tk)+.1*Math.abs(Math.sin(t*4.5))*tk*(1-io(t,13.5,14.2)),mix(0,.35,tk));bag.scale.multiplyScalar(mix(1,.92,tk));
 // Personen
 const sB=io(t,3.5,3.72)*(1-io(t,3.75,4.0));apron.visible=fly.visible=!j;badge.visible=badge2.visible=j;B.bM.color.set(j?IN:WH);B.hm.color.set(j?G:IN);if(nt>.5)B.hm.color.set(RA);if(j)B.bM.color.set(nt>.5?MU:IN);
 A.g.position.set(AX+.55*en,0,.15);B.g.position.set(BX-.3*en,0,.15);const hop=(p,a,n)=>{if(t>a&&t<a+n*.42)p.g.position.y=.22*Math.abs(Math.sin((t-a)*Math.PI/.42))};
 A.g.rotation.y=.42-.2*en;B.g.rotation.y=-.42;A.g.scale.setScalar(SZ*(1-.9*sB));B.g.scale.setScalar(SZ*(1-.9*sB));
 const bow=io(t,2.0,2.4)*(1-io(t,3.2,3.5))+io(t,5.5,6.0)*(1-io(t,7.45,7.7));A.hd.rotation.x=.24*bow;A.up.rotation.x=.05*bow;A.hd.rotation.z=.12*Math.sin(t*3)*bow*.6;B.hd.rotation.x=0;
 const arm=(p,i,x,z)=>p.arm[i].rotation.set(x,0,z);const br=.04*Math.sin(t*2.4);arm(A,0,br,-.14);arm(A,1,br,.14);arm(B,0,br,-.14);arm(B,1,br,.14);
 // Kellner zeigt auf die Lücke, Teamleitung ebenso
 const pt=Math.max(io(t+.5,0,.3)*(1-io(t,1.9,2.3)),io(t,4.0,4.3)*(1-io(t,5.3,5.6)),io(t,8.2,8.45)*(1-io(t,9.0,9.3)));arm(B,0,mix(br,-.5,pt),mix(-.14,-1.75+.1*Math.sin(t*10),pt));
 const g1=io(t,1.0,1.3)*(1-io(t,2.0,2.3)),g2=io(t,4.5,4.8)*(1-io(t,5.3,5.6)),g3=io(t,8.1,8.3)*(1-io(t,8.8,9.1)),gg=Math.max(g1,g2,g3*.5);arm(A,1,mix(br,-.6,gg),mix(.14,1.6,gg));
 // Schultern: Ratlos nach der Pfanne
 const shr=io(t,2.3,2.55)*(1-io(t,3.0,3.3));A.arm[0].rotation.z-=.45*shr;A.arm[1].rotation.z+=.45*shr;A.up.position.y=.07*shr;
 // Frage
 const ask=io(t,7.55,7.75)*(1-io(t,8.3,8.55));A.arm[0].rotation.z=mix(A.arm[0].rotation.z,-2.95+.1*Math.sin(t*11),ask);
 const qk=back((t-7.6)/.3,2)*(t>7.6?1:0)*(1-io(t,8.75,8.95));qb.visible=qk>.01;qb.scale.setScalar(Math.max(.01,qk)*.82);qb.position.set(AX-.12,3.42+fl(2)*.6,.5);
 const joy=io(t,9.05,9.3)*(1-io(t,9.95,10.2));A.arm[0].rotation.z-=2.75*joy;A.arm[1].rotation.z=mix(A.arm[1].rotation.z,2.6,joy);hop(A,9.1,2);
 const hold=tk;A.arm[1].rotation.set(mix(A.arm[1].rotation.x,-.35,hold),0,mix(A.arm[1].rotation.z,.95,hold));const wv=io(t,12.1,12.4);A.arm[0].rotation.z=mix(A.arm[0].rotation.z,-2.85+.16*Math.sin(t*8),wv*(1-.0));B.arm[1].rotation.z=mix(B.arm[1].rotation.z,2.6-.2*Math.sin(t*8+1),io(t,12.4,12.7));hop(A,12.1,2);
 if(t>12.0){A.g.updateMatrixWorld(true);own.g.visible=true;own.g.position.copy(A.arm[0].localToWorld(V(0,-.86,.12)));own.g.rotation.z=.12*Math.sin(t*8);own.g.scale.setScalar(.5*Math.max(.02,back((t-12.05)/.35)))}
 const hap=t>8.95;A.sm.visible=hap;A.flat.visible=!hap;B.sm.visible=hap||t<3.72;B.flat.visible=!B.sm.visible;
 // Kamera
 const kick=t>L&&t<L+.5?.05*Math.exp(-(t-L)*8)*Math.sin((t-L)*40):0,D=mix(mix(18.6,17.9,io(t,0,3.6)),17.6,io(t,3.7,9))+1.2*en,az=mix(-.1,.1,io(t,0,7.4))-.14*io(t,7.4,11.3),cy=1.9+kick;
 cam.position.set(Math.sin(az)*D,cy+2.1,Math.cos(az)*D);cam.lookAt(0,cy,0);cam.setViewOffset(W,H,0,mix(-240,20,en),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,12.1)}
return{draw,DUR}}
