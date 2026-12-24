// t118 v2 (Kritik 24.12.: Figur ab der Wendung weiss, kein Apricot auf dem grünen Tisch; Ball im Schlussbild weiss, damit nur Tisch und Knopf grün sind). Mitten im Spiel. Pingpong mit einem Freund: er legt den Schläger hin und geht. Kamera fährt weiter: gleicher Tisch, Bewerbungsgespräch, drei Ballwechsel, dann bleibt der Platz leer. Wende: eine Frage, und der Ball kommt grün zurück.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const kf=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],io(t,k[i][0],k[i+1][0]));return k[k.length-1][1]};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(26,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(7,14,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:11,bottom:-8,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
function rg(w,h,d,rad=.05){const v=.025,a=w/2-v,b=h/2-v,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:d-2*v,bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:3,curveSegments:5});g.translate(0,h/2,-d/2+v);return g}
const La=c=>new THREE.MeshLambertMaterial({color:c}),flM=La(PU);add(new THREE.BoxGeometry(90,.4,60),flM,0,-.2,0,s);const wM=La(PU);add(new THREE.BoxGeometry(90,20,.4),wM,0,10,-4.2,s);
const TX=11; // zweiter Tisch
const LT=2.0,TH=1.5;
function table(x,cT,cN){const g=new THREE.Group();g.position.x=x;s.add(g);const m=M(cT),l=M(WH),k=M(IN);add(rg(LT*2,.14,2.3,.03),m,0,TH-.14,0,g);add(new THREE.BoxGeometry(LT*2-.05,.012,.06),l,0,TH+.004,0,g);for(const z of[-1.08,1.08])add(new THREE.BoxGeometry(LT*2-.05,.012,.06),l,0,TH+.004,z,g);
 add(new THREE.BoxGeometry(.05,.34,2.5),M(cN),0,TH+.17,0,g);for(const q of[-1,1])for(const z of[-.85,.85])add(new THREE.BoxGeometry(.13,TH-.14,.13),k,q*1.55,(TH-.14)/2,z,g);return{g,m}}
const T1=table(0,RA,WH),T2=table(TX,RA,WH);
const Z=1.3;function fig(cb,ch,cl,cap){const g=new THREE.Group();g.scale.setScalar(Z);s.add(g);const up=new THREE.Group();g.add(up);const b=M(cb),h=M(ch),l=M(cl);
 add(new THREE.CapsuleGeometry(.32,.6,8,28),b,0,1.05,0,up);const hd=new THREE.Group();hd.position.y=1.86;up.add(hd);add(new THREE.SphereGeometry(.27,30,22),h,0,0,0,hd);const hm=M(cap);const hr=add(new THREE.SphereGeometry(.29,30,16,0,7,0,Math.PI*.45),hm,0,.02,0,hd);hr.rotation.x=-.25;
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.38,1.36,0);up.add(a);add(new THREE.CapsuleGeometry(.1,.56,6,14),b,0,-.33,0,a);add(new THREE.SphereGeometry(.12,16,12),h,0,-.7,0,a);return a});
 const bat=new THREE.Group();const bm=M(G),hl=M(MU);add(new THREE.CylinderGeometry(.27,.27,.06,30).rotateX(Math.PI/2),bm,0,-1.12,0,bat);add(new THREE.BoxGeometry(.09,.24,.07),hl,0,-.8,0,bat);bat.position.y=-.70;bat.rotation.y=1.05;bat.position.y=0;arm[1].add(bat);
 const leg=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.17,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.12,.42,6,14),l,0,-.3,0,a);return a});return{g,up,hd,arm,leg,bat,bm,b,h,l,hm}}
const me=fig(AP,MU,IN,G),fr=fig(WH,MU,IN,IN),me2=fig(AP,MU,IN,G),bo=fig(WH,MU,IN,IN);
const lay=()=>{const g=new THREE.Group();const bm=M(G);add(new THREE.CylinderGeometry(.35,.35,.07,30),bm,0,0,0,g);add(new THREE.BoxGeometry(.32,.08,.11),M(MU),.46,0,0,g);s.add(g);return g};const l1=lay(),l2=lay();
const baM=M(WH,{roughness:.4}),ba=add(new THREE.SphereGeometry(.17,26,20),baM,0,0,0,s),ba2M=M(WH,{roughness:.4}),ba2=add(new THREE.SphereGeometry(.17,26,20),ba2M,0,0,0,s);
// Freund: Pflanze und Lampe. Schreinerei: Werkbank mit Brettern, Säge an der Wand, Zeugnis auf dem Tisch
const wd=M(WH),pl=M(MU);{const g=new THREE.Group();g.position.set(TX,0,-3.1);s.add(g);for(let i=0;i<5;i++)add(new THREE.BoxGeometry(.42,3.7-(i%3)*.45,.12),i%2?pl:wd,-2.9+i*.5,1.85-(i%3)*.225,-.6,g).rotation.z=(i-2)*.012;
 const pg=M(IN);add(new THREE.BoxGeometry(3.0,1.9,.08),pg,1.9,2.72,-.8,g);for(let i=0;i<4;i++){add(new THREE.BoxGeometry(.1,.62,.09),wd,.85+i*.68,2.47,-.7,g);add(i%2?new THREE.BoxGeometry(.4,.2,.12):new THREE.CylinderGeometry(.17,.17,.1,20).rotateX(Math.PI/2),pl,.85+i*.68,2.9,-.7,g)}}
{const g=new THREE.Group();g.position.set(0,0,-3.2);s.add(g);add(new THREE.BoxGeometry(3.0,.2,.7),pl,0,.72,0,g);add(rg(3.0,.6,.2,.08),pl,0,.85,-.35,g);for(const x of[-1.2,1.2])add(new THREE.BoxGeometry(.15,.65,.5),wd,x,.33,0,g);const fr_=M(IN);for(const[x,y,w,h]of[[-.75,2.75,1.0,1.1],[.6,2.85,.8,.8]]){add(new THREE.BoxGeometry(w,h,.06),wd,x,y,-.7,g);add(new THREE.BoxGeometry(w-.24,h-.24,.07),pl,x,y,-.69,g)}}
// grünes Tischfeld
const gT=new THREE.Mesh(new THREE.PlaneGeometry(1,2.3),new THREE.MeshBasicMaterial({color:GR}));gT.rotation.x=-Math.PI/2;s.add(gT);
const PAN=[[0,4.12,['Er geht mitten','im Spiel.','Wartest du?'],0,108],[4.22,7.3,['Nach drei','Gesprächen:','Funkstille.'],1,104],[7.4,11.12,['«Bis wann höre ich','von Ihnen?»'],1,104],[11.2,15.1,['Frag heute nach,','statt zu warten.'],0,104]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,hell,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=hell?G:WH;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,350+j*fs*1.1+(1-k)*36));c.globalAlpha=1});
 if(t>12.3){const k=back((t-12.3)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.3)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cA=C(AP),cGr=C(GR),cN=C('#0a182b');
// Ballwechsel: [Zeit, x] an den Schlägern, Aufprall auf dem Tisch dazwischen
const EX=1.38,R1=[[-.45,-EX],[.05,EX],[.6,-EX],[1.15,EX],[1.7,-EX]],R2=[[4.0,-EX],[4.45,EX],[4.9,-EX],[5.35,EX],[5.8,-EX]],R3=[[8.35,EX],[9.15,-EX]];
function rally(b,R,t,x0,end){ // end: letzter Schlag, Ball rollt danach aus
 const n=R.length;if(t<R[0][0]){b.visible=false;return}b.visible=true;
 for(let i=0;i<n-1;i++)if(t<R[i+1][0]){const u=(t-R[i][0])/(R[i+1][0]-R[i][0]),x=mix(R[i][1],R[i+1][1],u),ub=.68;let y;if(u<ub){const v=u/ub;y=mix(TH+.75,TH+.17,v)+1.5*v*(1-v)}else{const v=(u-ub)/(1-ub);y=mix(TH+.17,TH+.75,v)+.5*v*(1-v)}b.position.set(x0+x,y,.35*Math.sin(i*2.1+u*1.5));return}
 if(!end)return;const e=t-R[n-1][0],u=clamp(e/1.5);let x=mix(-EX,1.2,1-Math.pow(1-u,1.7)),y=TH+.17+Math.abs(Math.sin(e*5.2))*.62*Math.exp(-e*2.2)+(e<.12?.4*(1-e/.12):0);b.position.set(x0+x,y,.25+.3*u)}
function hitS(R,t,x){let k=0;R.forEach(([a,q])=>{if(Math.sign(q)==x)k=Math.max(k,Math.exp(-Math.pow((t-a)/.11,2)))});return k}
function pose(f,t,x,z,face,wk,ready,hit,sit){f.g.position.set(x,Math.abs(Math.sin(t*9.5))*.07*wk+.04*ready*Math.abs(Math.sin(t*5.5)),z);f.g.rotation.y=face;const sw=Math.sin(t*9.5)*.75*wk;f.leg.forEach((l,k)=>{const q=k?1:-1;l.rotation.x=q*sw;l.rotation.z=q*.16*ready});
 f.arm[0].rotation.x=mix(sw*.8,-.7,ready);f.arm[0].rotation.z=-.16;f.arm[1].rotation.x=mix(-sw*.8,-1.82-.5*hit,ready);f.arm[1].rotation.z=.16+.25*ready-.6*hit;f.up.rotation.x=.12*ready+.1*hit;f.up.rotation.y=.5*hit}
const RT=Math.PI/2;
function draw(t){
 const lite=io(t,3.95,4.35)*(1-io(t,10.98,11.35)),L=(m,a,b)=>m.color.copy(a).lerp(b,lite);bg.copy(cG).lerp(cL,lite);L(flM,cN,cW);L(wM,cN,cL);
 // Tisch 1: Freund legt den Schläger hin und geht
 rally(ba,R1,t,0,1);const g1=io(t,1.25,1.6),wk1=t>1.55&&t<4.6?clamp((t-1.55)/.2):0,fx=2.55+Math.max(0,t-1.6)*1.25;
 pose(fr,t,wk1?fx:2.55,mix(0,.9,io(t,1.5,2.1)),mix(-RT,RT,io(t,1.25,1.65)),wk1,1-g1,hitS(R1.slice(0,4),t,1),0);fr.g.visible=t<4.4;fr.bat.visible=t<1.42;l1.visible=!fr.bat.visible;l1.position.set(1.62,TH+.05,-.55);
 const w1=io(t,2.0,2.4);pose(me,t,-2.55,0,RT,0,1-w1*.85,hitS(R1,t,-1),0);me.hd.rotation.y=-.25*w1+.35*Math.sin((t-2.4)*2.6)*w1;me.arm[0].rotation.z-=1.0*io(t,2.6,2.9);me.g.visible=t<5;
 // Tisch 2: drei Runden, dann leer
 const run=t<7.6?1:0;if(t<7.95)rally(ba2,R2,t,TX,1);else if(t<8.35){ba2.visible=false}else rally(ba2,R3,t,TX,0);
 if(t>=9.15){const e=t-9.15;ba2.visible=true;ba2.position.set(TX-1.38,TH+.95+Math.abs(Math.sin(e*4.4))*.75*Math.exp(-e*.25),.05)}
 const gr=t>8.3?1-io(t,10.98,11.35):0;ba2M.color.copy(cW).lerp(cGr,gr);ba2M.emissive.copy(cGr);ba2M.emissiveIntensity=.3*gr;const zz=t>9?1+.9*io(t,9.1,9.4):1;ba2.scale.setScalar(zz);
 const gone=io(t,5.3,6.2),came=io(t,7.55,8.15),bx=TX+mix(2.55+4.2*Math.pow(clamp((t-5.55)/1.0),1.3),2.55,came),bw=(t>5.55&&t<6.6)||(t>7.55&&t<8.1)?1:0;
 pose(bo,t,bx,mix(.9*io(t,5.45,5.9),0,came),t<7.4?mix(-RT,RT,io(t,5.38,5.65)):-RT,bw,(t<5.4?1:io(t,8.0,8.25)),Math.max(hitS(R2.slice(0,4),t,1),hitS(R3,t,1)),0);bo.bat.visible=t<5.48||t>8.05;l2.visible=!bo.bat.visible;l2.position.set(TX+1.62,TH+.05,-.55);
 const w2=io(t,6.0,6.4)*(1-io(t,7.2,7.45)),ask=io(t,7.3,7.6)*(1-io(t,8.4,8.7)),nite=io(t,10.85,11.3);pose(me2,t,TX-2.55,0,RT,0,1-w2*.85,hitS(R2,t,-1),0);me2.hd.rotation.y=.35*Math.sin((t-6.4)*3)*w2;me2.arm[0].rotation.x=mix(me2.arm[0].rotation.x,-2.7,ask);if(t>9.1){me2.arm[1].rotation.x=-1.85;me2.arm[1].rotation.z=.1;me2.g.position.y=.35*Math.sin(Math.PI*clamp((t-9.2)/.4))}
 me2.g.visible=t>3.2;
 for(const f of[me,fr,me2,bo]){f.l.color.copy(cM).lerp(cI,lite);f.bm.color.copy(cM).lerp(cG,lite);f.hm.color.copy(cI).lerp(cG,lite)}bo.b.color.copy(cW).lerp(cI,lite);me2.b.color.copy(cA).lerp(cW,io(t,8.0,8.4));
 for(const x of[T1,T2])x.m.color.copy(cR);[l1,l2].forEach(l=>l.children[0].material.color.copy(cM).lerp(cG,lite));
 // Grün läuft vom Gegenüber über den Tisch
 const gw=io(t,8.4,9.2);gT.visible=gw>.001;gT.scale.x=Math.max(.001,gw*LT*1.72);gT.position.set(TX+LT-gw*LT*.86,TH+.012,0);
 const D=kf(t,[[0,22.2],[3.3,22.6],[4.1,23.2],[5.4,22.8],[7,22.4],[8.6,22.8],[11,23.6],[15,22.8]]),cx=kf(t,[[0,0],[3.15,0],[4.05,TX],[5.4,TX],[6.8,TX-.35],[8.2,TX],[15,TX]]),ang=kf(t,[[0,.22],[3.2,.05],[4.1,-.14],[7,.08],[9.5,-.06],[15,.05]]),h=kf(t,[[0,5.4],[3.4,5.2],[8,5.4],[9.4,6.8],[15,6.0]]);
 cam.position.set(cx+Math.sin(ang)*D,h,Math.cos(ang)*D);cam.lookAt(cx,1.9,0);cam.setViewOffset(W,H,0,kf(t,[[0,-50],[3.6,-40],[10.8,-40],[11.6,25]]),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw,DUR}}
