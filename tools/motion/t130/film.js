// t130 Der Joghurt. Ein Joghurt verschwindet aus dem Kühlschrank: Alarm, alle suchen. Der Ferienantrag fällt vom Brett: Alle rennen vorbei. Wende: Sie stellt den Antrag auf den Platz des Joghurts, alle schauen hin, er wird grün.
function createFilm(THREE,W,H,canvas){
const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',FL='#C9B6FF',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene(),bg=new THREE.Color(LI);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(-6,14,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
const cG=C(G),cL=C(LI),cW=C(WH),cM=C(MU),cR=C(RA),cP=C(PU),cI=C(IN),cGr=C(GR),cF=C(FL),cA=C(AP);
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
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};
const DUR=15,H_=H;
const shM=new THREE.ShadowMaterial({color:G,opacity:.2}),ground=new THREE.Mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),shM);ground.receiveShadow=true;s.add(ground);
const kf=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],io(t,k[i][0],k[i+1][0]));return k[k.length-1][1]};
const lin=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],(t-k[i][0])/(k[i+1][0]-k[i][0]));return k[k.length-1][1]};
function rbox(w,h,d,rad,m,x,y,z,p){const v=.06,a=w/2-v,b=h/2-v,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:Math.max(.01,d-2*v),bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:10});g.translate(0,0,-(d-2*v)/2);return add(g,m,x,y,z,p)}
// Kühlschrank im Pausenraum
const FW=2.9,FH=4.7,FD=1.7,FZ=-1.6;const fr=new THREE.Group();fr.position.set(0,0,FZ);s.add(fr);
const fM=M(AP,{roughness:.45}),inM=M(WH,{emissive:WH,emissiveIntensity:.42}),nM=M(G),shelfM=M(MU);fM.emissive.set(AP);fM.emissiveIntensity=.1;
rbox(FW,FH,.3,.22,fM,0,FH/2+.15,-FD/2,fr);for(const q of[-1,1])add(new THREE.BoxGeometry(.2,FH-.3,FD),fM,q*(FW/2-.1),FH/2+.15,0,fr);add(new THREE.BoxGeometry(FW-.1,.2,FD),fM,0,FH+.03,0,fr);add(new THREE.BoxGeometry(FW-.1,.2,FD),fM,0,.27,0,fr);for(const q of[-1,1])add(new THREE.CylinderGeometry(.12,.1,.18,16),nM,q*1.1,.09,.5,fr);
const bk=add(new THREE.PlaneGeometry(FW-.4,FH-.3),inM,0,FH/2+.15,-FD/2+.2,fr);bk.castShadow=false;
const SH=[1.35,3.35];for(const y of SH){const b=add(new THREE.BoxGeometry(FW-.4,.08,FD-.35),shelfM,0,y,.02,fr)}
// Inhalt: Milch, Dosen, Boxen. Der Platz in der Mitte gehört dem Joghurt.
const lM=M(MU),rM=M(RA),iM=M(IN),wM=M(WH);
rbox(.5,.62,.5,.06,iM,-.85,3.72,.1,fr);rbox(.7,.4,.55,.08,lM,-.1,3.62,.1,fr);for(let i=0;i<2;i++)add(new THREE.CylinderGeometry(.19,.19,.55,24),rM,.55+i*.42,3.67,.1,fr);
rbox(.85,.42,.6,.08,rM,-.75,.62,.1,fr);rbox(.75,.62,.6,.08,lM,.65,.72,.1,fr);rbox(.45,.3,.4,.06,wM,-.7,.98,.1,fr);
const milk=new THREE.Group();milk.position.set(-.95,1.39,.1);fr.add(milk);rbox(.42,.85,.42,.05,lM,0,.43,0,milk);add(new THREE.CylinderGeometry(.1,.1,.1,16),nM,0,.9,0,milk);
const jar=new THREE.Group();jar.position.set(.95,1.39,.1);fr.add(jar);add(new THREE.CylinderGeometry(.22,.22,.55,24),iM,0,.28,0,jar);add(new THREE.CylinderGeometry(.24,.24,.12,24),nM,0,.6,0,jar);
const ring=new THREE.Group();ring.position.set(0,1.42,.2);fr.add(ring);for(let i=0;i<10;i++){const a=i/10*Math.PI*2,d=add(new THREE.BoxGeometry(.17,.03,.06),nM,Math.cos(a)*.42,0,Math.sin(a)*.34,ring);d.rotation.y=-a+Math.PI/2;d.castShadow=false}
const door=new THREE.Group();door.position.set(-FW/2,0,FD/2);fr.add(door);rbox(FW,FH,.26,.22,fM,FW/2,FH/2+.15,.1,door);rbox(FW-.5,FH-.5,.1,.1,inM,FW/2,FH/2+.15,-.08,door);for(const y of[1.2,2.7]){rbox(FW-.8,.4,.3,.08,shelfM,FW/2,y,-.25,door);for(let i=0;i<4;i++)add(new THREE.CylinderGeometry(.13,.13,.62,18),i%2?iM:rM,.75+i*.45,y+.35,-.25,door)}
const han=rbox(.12,1.1,.14,.04,nM,FW-.35,2.9,.32,door);
// Alarmlampe
const la=new THREE.Group();la.position.set(0,FH+.13,.1);fr.add(la);add(new THREE.CylinderGeometry(.42,.48,.2,30),nM,0,.1,0,la);const laM=M(WH,{emissive:WH,emissiveIntensity:.2}),dome=add(new THREE.SphereGeometry(.36,30,20,0,Math.PI*2,0,Math.PI/2),laM,0,.2,0,la);dome.scale.y=1.25;const rays=[...Array(5)].map((_,i)=>{const a=(i-2)*.62,g=new THREE.Group();g.position.set(0,.3,0);g.rotation.z=-a;la.add(g);const b=add(new THREE.CapsuleGeometry(.065,.3,6,12),nM,0,.95,0,g);return g});
// Joghurt
const jo=new THREE.Group();s.add(jo);add(new THREE.CylinderGeometry(.36,.27,.62,32),wM,0,.31,0,jo);add(new THREE.CylinderGeometry(.39,.39,.06,32),nM,0,.65,0,jo);const jl=add(new THREE.CylinderGeometry(.345,.3,.3,32,1,true),M(IN),0,.33,0,jo);
const thief=new THREE.Group();s.add(thief);const thM=M(RA),thS=M(AP);add(new THREE.CapsuleGeometry(.2,3.4,8,18).rotateZ(Math.PI/2),thM,2.2,0,0,thief);add(new THREE.SphereGeometry(.27,24,18),thS,.2,0,0,thief);
// Anschlagbrett mit Ferienantrag, daneben Abreisskalender
const BX=7.4;const bo=new THREE.Group();bo.position.set(BX,0,-1.4);s.add(bo);rbox(3.5,2.9,.2,.12,rM,0,3.3,0,bo);rbox(3.2,2.6,.06,.06,lM,0,3.3,.1,bo);for(const q of[-1,1])add(new THREE.CylinderGeometry(.08,.08,3.6,14),nM,q*1.4,1.8,-.15,bo);
const cal=new THREE.Group();cal.position.set(.98,3.45,.2);bo.add(cal);rbox(.95,1.1,.12,.06,wM,0,0,0,cal);rbox(.95,.3,.14,.06,nM,0,.46,.02,cal);
const leaf=[...Array(6)].map(()=>{const m=new THREE.Group();cal.add(m);const l=add(new THREE.BoxGeometry(.86,.74,.015),wM,0,-.1,0,m);for(let i=0;i<6;i++){const d=add(new THREE.BoxGeometry(.13,.13,.02),i==4?nM:lM,-.24+(i%3)*.24,.02-Math.floor(i/3)*.24,.01,m);d.castShadow=false}return m});
const pinM=M(AP),pin=add(new THREE.SphereGeometry(.1,18,14),pinM,-.55,4.35,.32,bo);
// Der Antrag
const PW=1.45,PH=1.85;const pa=new THREE.Group();s.add(pa);const paM=M(WH,{emissive:WH,emissiveIntensity:.15});rbox(PW,PH,.14,.06,paM,0,0,0,pa);const pt=add(new THREE.PlaneGeometry(PW*.92,.46),new THREE.MeshBasicMaterial({map:tex('Ferien',480,166,132,G),transparent:true}),0,.6,.09,pa);pt.castShadow=pt.receiveShadow=false;
const ln=[0,1,2].map(i=>{const b=add(new THREE.BoxGeometry(i==2?.7:1.1,.09,.02),lM,i==2?-.2:0,.16-i*.26,.08,pa);b.castShadow=false;return b});
const ck=new THREE.Group();ck.position.set(-.02,-.22,.13);pa.add(ck);{const a=add(new THREE.CapsuleGeometry(.1,.36,8,14),nM,-.3,-.03,0,ck);a.rotation.z=.8;const b=add(new THREE.CapsuleGeometry(.1,.85,8,14),nM,.17,.14,0,ck);b.rotation.z=-.65}
// Leute
const Q=person(WH,AP,G,G);const T=[person(RA,AP,G,G),person(MU,AP,WH,G),person(IN,AP,G,G),person(RA,AP,WH,G)];const all=[Q,...T];const SC=.98;all.forEach((p,i)=>{p.g.scale.setScalar(SC);if(i==0||i==2)add(new THREE.SphereGeometry(.2,18,14),p.hM,i?0:.18,.75,-.12,p.hd)});
const apM=M(G);{const a=add(new THREE.CylinderGeometry(.445,.47,.62,30,1,true,-.95,1.9),apM,0,1.0,0,Q.up);a.material.side=THREE.DoubleSide}
const lup=new THREE.Group();T[2].arm[1].add(lup);lup.position.set(0,-.95,.05);add(new THREE.TorusGeometry(.27,.06,12,32),nM,0,-.25,0,lup);add(new THREE.CylinderGeometry(.055,.055,.35,12),nM,0,.15,0,lup);
let exM;const ex=T.map(()=>{const g=new THREE.Group();s.add(g);add(new THREE.CapsuleGeometry(.12,.45,8,16),nM2(),0,.5,0,g);add(new THREE.SphereGeometry(.13,18,14),nM2(),0,0,0,g);return g});
function nM2(){return exM||(exM=M(G))}
const suit=new THREE.Group();s.add(suit);rbox(1.0,.95,.42,.1,nM,0,.62,0,suit);for(const q of[-1,1])add(new THREE.BoxGeometry(.08,.97,.44),wM,q*.27,.62,0,suit);add(new THREE.TorusGeometry(.2,.05,10,24,Math.PI),nM,0,1.1,0,suit);
const PAN=[[0,3.7,['Joghurt weg: Alle','wissen es sofort.'],G,106],[3.8,7.1,['Ferienantrag weg:','Keiner merkt es.'],G,104],[7.2,10.85,['Also kommt er','in den Kühlschrank.'],WH,94],[10.95,15.1,['Frag heute: «Bis wann','weiss ich Bescheid?»'],G,86]];
function run(p,t,k,f=10){p.g.position.y=Math.abs(Math.sin(t*f))*.13*k;const w=Math.sin(t*f)*.85*k;p.legs[0].rotation.x=w;p.legs[1].rotation.x=-w;p.arm[0].rotation.set(-w*.95,0,-.14);p.arm[1].rotation.set(w*.95,0,.14);p.up.rotation.set(.12*k,0,0);p.hd.rotation.set(0,0,0)}
const spot=new THREE.Vector3(0,1.42+PH/2*.72,FZ+.35);
function draw(t){
 const nt=io(t,7.0,7.25)*(1-io(t,10.78,11.0)),en=io(t,10.78,11.0);
 bg.copy(cL).lerp(cG,nt);shM.opacity=.2+.25*nt;
 // Apricot wird im Nachtbild weiss, damit es nie neben Grün liegt
 const ap=(m,e)=>{m.color.copy(cA).lerp(cW,nt);if(e)m.emissive.copy(m.color)};ap(fM,1);ap(pinM);ap(thS);all.forEach(p=>ap(p.sM));T.forEach(p=>{});exM.color.copy(cG).lerp(cW,nt);Q.lM.color.copy(cG).lerp(cI,nt);T.forEach(p=>p.lM.color.copy(cG).lerp(cI,nt));
 // Alarm und Kühlschrank
 const al=io(t,.55,.7)*(1-io(t,3.7,4.0)),fl=.5+.5*Math.sin(t*16);laM.color.copy(cW).lerp(cA,al*fl);laM.emissive.copy(laM.color);dome.scale.set(1+.1*al*fl,1.25+.15*al*fl,1+.1*al*fl);rays.forEach((g,i)=>{const k=al*(.45+.55*fl);g.scale.setScalar(Math.max(.001,k));g.visible=k>.02});
 fr.rotation.z=.012*Math.sin(t*34)*al;fr.position.y=.03*Math.abs(Math.sin(t*17))*al;
 const shut=io(t,10.95,11.5);door.rotation.y=-1.95*(1-shut)-.05*Math.sin(t*20)*al;
 // Joghurt wird weggeschnappt, am Schluss steht er wieder da
 const sn=clamp((t-.12)/.42),sx=5.2*sn*sn;jo.position.set(sx,1.4+.45*Math.sin(Math.min(1,sn*1.6)*Math.PI/2),FZ+.45+.6*Math.min(1,sn*2));thief.position.set(sx+.36,jo.position.y+.34,jo.position.z+.1);thief.visible=t<.6;jo.visible=t<.6;
 const jb=t>12.6;ring.visible=t>.3&&t<8.0;
 // Kamera-Mitte: Kühlschrank, Brett, Kühlschrank
 const cx=kf(t,[[0,0],[3.45,0],[4.2,BX-.1],[6.7,BX-.1],[7.75,0],[15,0]]);
 // Team: rennt herbei, sucht, rennt am Brett vorbei, schaut zuletzt auf den Antrag
 const IN0=[[-2.3,1.5],[-1.0,2.5],[2.25,1.2],[1.15,2.7]],from=[-6,-7,6,7],FIN=[[-2.35,.9],[-1.55,2.3],[2.35,.7],[1.75,2.35]];
 T.forEach((p,i)=>{let x,z,k=0,ry=0;const a=.5+i*.17,b=1.25+i*.17;
  if(t<4.4){x=lin(t,[[a,from[i]],[b,IN0[i][0]]]);z=IN0[i][1];k=t>a&&t<b?1:0;ry=k?(from[i]<0?1.5:-1.5):0}
  else if(t<7.3){const q=4.75+i*.22;x=lin(t,[[q,BX-6],[q+1.35,BX+6.5]]);z=1.1+(i%2)*1.1;k=1;ry=1.5}
  else{const q=8.35+i*.1;x=lin(t,[[q,FIN[i][0]<0?-6:6],[q+.55,FIN[i][0]]]);z=FIN[i][1];k=t>q&&t<q+.55?1:0;ry=k?(FIN[i][0]<0?1.5:-1.5):0}
  if(t>10.9&&i>1)x+=(i==3?.75:.45)*io(t,11.0,11.5);p.g.position.set(x,0,z);run(p,t+i*.3,k,k&&t>4.4&&t<7.3?13:11);
  if(t<4.4&&!k&&t>b){const u=t-b,w=io(u,0,.25);   // suchen
   if(i==0){p.g.rotation.y=mix(1.5,2.2,w);p.up.rotation.x=.75*w;p.hd.rotation.y=.6*Math.sin(u*7);p.arm[0].rotation.x=p.arm[1].rotation.x=-1.1*w}
   else if(i==1){p.g.rotation.y=mix(1.5,.4,w)+.9*Math.sin(u*4.2);p.arm[0].rotation.set(-2.2*w,0,.35*w);p.arm[1].rotation.set(-2.2*w,0,-.35*w);p.g.position.y=.12*Math.abs(Math.sin(u*9))}
   else if(i==2){p.g.rotation.y=mix(-1.5,-.7,w);p.arm[1].rotation.set(-1.5+.25*Math.sin(u*6),0,.5*Math.sin(u*3.1));p.up.rotation.x=.25*w;p.hd.rotation.y=.4*Math.sin(u*3.1)}
   else{p.g.rotation.y=mix(-1.5,-.3,w)+1.0*Math.sin(u*5.1);p.arm[0].rotation.z=-1.2-.5*Math.sin(u*9);p.arm[1].rotation.z=1.2-.5*Math.sin(u*9)}}
  else if(t>8.9+i*.1){const u=t-(8.9+i*.1),w=io(u,0,.25),f=io(t,11.0,11.5);const to=Math.atan2(-p.g.position.x,FZ+.6-p.g.position.z);p.g.rotation.y=mix(mix(FIN[i][0]<0?1.5:-1.5,FIN[i][0]<0?to+0:to,w),FIN[i][0]<0?.45:-.45,f);p.up.rotation.x=.18*w*(1-f);
   const j=io(t,9.35+i*.08,9.5+i*.08)*(1-io(t,10.6,10.9))+io(t,12.2+i*.12,12.4+i*.12);p.arm[0].rotation.z=-.14-2.5*j-.2*Math.sin(t*11+i)*j;p.arm[1].rotation.z=.14+2.5*j+.2*Math.sin(t*11+i)*j;p.arm[0].rotation.x=p.arm[1].rotation.x=0;p.g.position.y=.2*Math.abs(Math.sin(t*7+i))*j*(t<13.6?1:Math.max(0,1-(t-13.6)*2))}
  else p.g.rotation.y=ry;
  p.g.visible=!(t>4.4&&t<4.7)&&Math.abs(p.g.position.x-cx)<5.5;
  // Ausrufezeichen
  const e=ex[i],e1=back((t-(b+.05))/.3)*(1-io(t,3.3,3.5))*(t>b?1:0),e2=t>8.85+i*.08?back((t-8.85-i*.08)/.3)*(1-io(t,9.9,10.1)):0,es=Math.max(e1,e2,.001);e.visible=es>.02;e.scale.setScalar(es*.95);e.position.set(p.g.position.x+(i==0&&t<4?.75:0),p.g.position.y+(i==0&&t<4?2.3:2.95)+.06*Math.sin(t*10+i),p.g.position.z);e.rotation.z=.12*Math.sin(t*12+i)});
 lup.visible=t<4.4||(t>4.4&&t<7.3);
 // Hauptfigur: staunt, hängt am Brett, hebt den Antrag auf, trägt ihn zum Kühlschrank
 const FX=BX-.55;let hx=lin(t,[[0,3.3],[1.3,3.3],[6.45,BX+1.75],[6.62,BX+1.75],[6.75,BX+.75],[6.95,BX+.75],[7.85,1.3],[11.0,1.3]]);if(t<4)hx=BX+1.75;const hz=lin(t,[[6.6,.35],[6.95,.95],[7.85,.55],[11.0,.55],[11.45,1.5]]);if(t>11)hx=mix(1.3,0,io(t,11.0,11.45));
 const hr=(t>6.6&&t<6.76)||(t>6.95&&t<7.85)?1:0;Q.g.position.set(hx,0,hz);run(Q,t,hr,12);let hry=-.55;
 if(t<6.6){Q.hd.rotation.y=-.5+.12*Math.sin(t*2);const w=io(t,4.4,4.7)*(1-io(t,6.2,6.4));Q.legs[1].rotation.x=-.28*w*Math.abs(Math.sin(t*8));const see=io(t,5.0,5.2)*(1-io(t,5.95,6.1));Q.hd.rotation.y+=see*.9*Math.sin((t-5)*4);const dn=io(t,6.1,6.3);Q.hd.rotation.x=.4*dn;const cal2=io(t,5.1,5.3)*(1-io(t,6.0,6.2));Q.arm[0].rotation.z=-.14-2.3*cal2;Q.arm[0].rotation.x=-.2*Math.sin(t*14)*cal2}
 else if(t<6.95){hry=-1.2;const w=io(t,6.72,6.82)*(1-io(t,6.88,6.98));Q.up.rotation.x=.9*w;Q.arm[0].rotation.x=Q.arm[1].rotation.x=-1.4*io(t,6.7,6.85)}
 else if(t<7.85){hry=-1.5;Q.arm[0].rotation.x=Q.arm[1].rotation.x=-1.5}
 else{const f=io(t,8.3,8.6);hry=mix(-2.45,-.35,f);const put=1-io(t,8.15,8.4);Q.arm[0].rotation.x=Q.arm[1].rotation.x=-1.5*put;const j=io(t,9.35,9.5);if(t>9.3){const e2=t<13.8?1:Math.max(0,1-(t-13.8)*2);Q.arm[0].rotation.z=-.14-2.5*j-.2*Math.sin(t*11)*j*e2;Q.arm[1].rotation.z=.14+(2.5+.2*Math.sin(t*11)*e2)*j*(1-io(t,11.3,11.6));Q.g.position.y=.32*Math.abs(Math.sin(t*7))*j*e2*(t>11&&t<11.5?0:1)}hry=mix(hry,0,io(t,11.0,11.4))}
 Q.g.rotation.y=hry;Q.g.visible=t>3.4;
 // Antrag
 const fall=clamp((t-5.72)/.55),p0=[BX-.55,3.3,-1.15];let x=p0[0],y=p0[1],z=p0[2],rx=0,rz=.04*Math.sin(t*2),rry=0,sc=1,g=0;
 const wob=t>4.95?.1*Math.sin(t*17)*io(t,4.95,5.2)*(1-fall):0;rz+=wob;
 if(t>5.72&&t<6.85){const e=fall*fall;x+=.35*Math.sin(fall*7)*(1-fall);y=mix(3.3,.12,e);z=mix(-1.15,1.0,fall);rx=-Math.PI/2*Math.pow(fall,1.6)*.93;rz=.5*Math.sin(fall*5)*(1-fall)+.12*fall}
 else if(t>=6.85&&t<8.0){const u=io(t,6.85,7.0),h=Q.g.position;x=mix(p0[0],h.x-.72,u);y=mix(.12,1.55,u)+Q.g.position.y;z=mix(1.0,h.z+.15,u);rx=-1.46*(1-u);rry=0;sc=mix(1,.8,u)}
 if(t>=7.8){const u=io(t,7.8,8.2),w=back((t-9.1)/.45,2.2);const x1=x,y1=y,z1=z;if(t<8.0||u<1){const hh=[1.3-.72,1.55,.7];x=mix(hh[0],spot.x,u);y=mix(hh[1],spot.y+.12,u)+.3*Math.sin(Math.PI*u);z=mix(hh[2],spot.z,u);sc=mix(.8,.72,u)}else{x=spot.x;y=spot.y+.12;z=spot.z;sc=.72}rx=0;rz=0;rry=0;
  if(t>9.1){const o=io(t,9.1,9.45);z=mix(spot.z,.35,o);y=mix(spot.y+.12,3.15,o);sc=mix(.72,1.5,w);g=io(t,9.1,9.3);rz=.05*Math.sin(t*3)}
  if(t>10.95){const o=io(t,10.85,11.1),q=io(t,11.42,11.8);z=mix(mix(.35,2.95,o),FZ+FD/2+.38,q);y=mix(mix(3.15,3.75,o),3.45,q);sc=mix(1.5,1.12,o);rz*=1-o}}
 pa.position.set(x,y,z);pa.rotation.set(rx,rry,rz);pa.scale.setScalar(sc);paM.color.copy(cW).lerp(cGr,g*(1-en));paM.emissive.copy(paM.color);paM.emissiveIntensity=.15+.2*g;const cs=back((t-9.25)/.35,2);ck.visible=t>9.25;ck.scale.setScalar(Math.max(.001,cs));ln.forEach(l=>l.visible=t<9.25);
 pa.visible=true;
 // Kalenderblätter reissen ab
 leaf.forEach((m,i)=>{const a=4.15+i*.3,u=clamp((t-a)/.9);m.visible=u<1;m.position.set(.5*u*Math.sin(i*2.1)+.9*u*u,-.0-3.6*u*u+.55*Math.sin(Math.PI*Math.min(1,u*1.3)),.075-.006*i+1.6*u);m.rotation.set(-1.9*u,.8*u*Math.sin(i),1.2*u*Math.sin(i*1.7))});
 // Koffer am Schluss
 const su=back((t-11.75)/.4,2);suit.visible=t>11.75;suit.position.set(1.12,0,2.2);suit.scale.setScalar(Math.max(.001,su)*.95);
 // Kamera
 const D=kf(t,[[0,20.5],[3.4,21.5],[4.2,20.5],[6.9,20.5],[7.75,22],[9.1,21],[10.9,21],[11.5,26.5]]),el=kf(t,[[0,.16],[3.4,.2],[4.2,.13],[7.2,.16],[11,.17],[15,.15]]),az=kf(t,[[0,.12],[3.4,-.05],[4.2,.1],[6.9,-.04],[7.75,.05],[15,-.04]]),cy=2.35;
 cam.position.set(cx+Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,-.4+Math.cos(az)*Math.cos(el)*D);cam.lookAt(cx,cy,-.4);cam.setViewOffset(W,H_,0,kf(t,[[0,-215],[10.9,-215],[11.5,42]]),W,H_);
 sun.position.set(cx-6,14,11);sun.target.position.set(cx,0,0);sun.target.updateMatrixWorld();
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,12.1);
}
return{draw,DUR}}
