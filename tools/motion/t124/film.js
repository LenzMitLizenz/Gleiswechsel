// t124 Wir nehmen das mal mit. Das Haus brennt, die Feuerwehr notiert und fährt weg. In der Backstube raucht der Ofen, jede Meldung wird ein Zettel. Wende: jemand fragt «Wer macht es, und bis wann?», der Ofen wird repariert und grün.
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
function sh(w,d,rad,bite=0){const a=w/2,b=d/2,q=new THREE.Shape();q.moveTo(-a+rad,-b);
 // Biss vorne rechts: drei Bögen
 if(bite){const R=bite;for(let i=0;i<=48;i++){const f=Math.PI-i/48*Math.PI/2,rr=R*(1-.09*Math.pow(Math.abs(Math.sin(i/48*Math.PI*3)),.7));q.lineTo(a+Math.cos(f)*rr,-b+Math.sin(f)*rr)}}
 else{q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad)}
 q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);return q}
function ex(w,h,d,rad,bite=0,v=.08){const g=new THREE.ExtrudeGeometry(sh(w-2*v,d-2*v,rad,bite),{depth:Math.max(.01,h-2*v),bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:14});g.rotateX(-Math.PI/2);g.translate(0,v,0);return g}
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};const kn=M(G);function person(body,skin,hairC,leg){const g=new THREE.Group(),up=new THREE.Group();s.add(g);g.add(up);const bM=M(body),sM=M(skin,{roughness:.8}),lM=M(leg);const legs=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.2,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.15,.32,8,16),lM,0,-.28,0,a);return a});
 add(new THREE.CapsuleGeometry(.42,.55,10,32),bM,0,1.12,0,up);const hd=new THREE.Group();hd.position.set(0,1.82,0);up.add(hd);add(new THREE.SphereGeometry(.4,36,28),sM,0,.3,0,hd);const hM=M(hairC);add(new THREE.SphereGeometry(.43,32,22,0,Math.PI*2,0,Math.PI*.45),hM,0,.33,-.02,hd);
 const eyes=[-.13,.13].map(q=>add(new THREE.SphereGeometry(.05,14,12),kn,q,.32,.375,hd));
 const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.5,0);up.add(a);add(new THREE.CapsuleGeometry(.125,.5,8,16),bM,0,-.3,0,a);add(new THREE.SphereGeometry(.135,18,14),sM,0,-.66,0,a);return a});return{g,up,hd,arm,legs,bM,sM,hM,lM}}const DUR=14.5;
const wallM=new THREE.MeshLambertMaterial({color:G}),flM=M(PU,{roughness:.9});const wall=add(new THREE.PlaneGeometry(120,60),wallM,0,18,-7,s);wall.castShadow=false;const fl=add(new THREE.PlaneGeometry(120,80).rotateX(-Math.PI/2),flM,0,0,20,s);fl.castShadow=false;
const B3=(w,h,d,m,x,y,z,p)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
// Szene 1: Haus und Feuerwehr
const S1=new THREE.Group();s.add(S1);const HS=new THREE.Group();S1.add(HS);HS.position.set(-1.15,0,-2.2);
B3(3.5,2.7,2.6,M(WH),0,1.35,0,HS);const rf=new THREE.Shape();rf.moveTo(-2.1,0);rf.lineTo(0,1.55);rf.lineTo(2.1,0);rf.lineTo(-2.1,0);const rg=new THREE.ExtrudeGeometry(rf,{depth:3,bevelEnabled:false});rg.translate(0,0,-1.5);add(rg,M(IN),0,2.7,0,HS);
B3(.75,1.5,.1,M(RA),-.95,.75,1.32,HS);const winM=M(AP,{emissive:AP,emissiveIntensity:.55});B3(1.1,.95,.1,winM,.7,1.45,1.32,HS);B3(1.1,.08,.14,M(WH),.7,1.45,1.34,HS);B3(.08,.95,.14,M(WH),.7,1.45,1.34,HS);
// Flammen: weiche Zungen aus dem Dach und dem Fenster
const fM=M(AP,{emissive:AP,emissiveIntensity:.4,roughness:1});const fp=[];for(let i=0;i<=20;i++){const u=i/20;fp.push(new THREE.Vector2(Math.max(.001,.42*Math.pow(Math.sin(Math.PI*Math.pow(u,.55)),.9)*(1-u*.25)),u*1.5))}const fG=new THREE.LatheGeometry(fp,20);
const FL=[[-1.0,3.3,.5,1.0],[-.35,3.75,.2,1.35],[.3,3.75,.3,1.55],[.95,3.35,.5,1.1],[-.65,3.4,.95,.8],[.62,3.4,.95,.9],[.7,1.6,1.4,.5],[.35,1.6,1.4,.35],[1.05,1.6,1.4,.38]].map(([x,y,z,k])=>{const m=add(fG,fM,x,y,z,HS);m.userData=[y,k];return m});
// Wagen, neutral
const TK=new THREE.Group();S1.add(TK);TK.scale.setScalar(.82);const wT=M(WH),dT=M(IN);B3(3.6,1.35,1.5,wT,0,1.15,0,TK);B3(1.25,1.0,1.5,wT,2.35,.98,0,TK);B3(.9,.62,1.54,M(G),2.55,1.35,0,TK);B3(3.62,.26,1.54,dT,0,.85,0,TK);B3(5,.2,1.4,dT,.55,.42,0,TK);
const ld=new THREE.Group();ld.position.set(-.1,2.0,.2);ld.rotation.z=.09;TK.add(ld);for(const z of[-.25,.25])B3(3.9,.1,.08,M(MU),0,0,z,ld);for(let i=0;i<9;i++)B3(.08,.08,.5,M(MU),-1.7+i*.43,0,0,ld);
const blM=M(WH,{emissive:WH,emissiveIntensity:0});add(new THREE.SphereGeometry(.2,20,14),blM,2.3,1.55,.2,TK);const whe=[-1.2,1.0,2.4].map(x=>{const g=new THREE.Group();g.position.set(x,.42,.72);TK.add(g);add(new THREE.CylinderGeometry(.42,.42,.3,28).rotateX(Math.PI/2),M(G),0,0,0,g);add(new THREE.CylinderGeometry(.2,.2,.34,20).rotateX(Math.PI/2),M(MU),0,0,0,g);B3(.08,.3,.36,M(IN),0,0,0,g);return g});
// Klemmbrett
function clip(p){const g=new THREE.Group();p.up.add(g);g.position.set(0,1.28,.68);g.rotation.x=-.55;B3(.82,1.02,.06,M(IN),0,0,0,g);B3(.7,.86,.03,M(WH),0,-.03,.05,g);B3(.3,.12,.08,M(MU),0,.48,.05,g);const ls=[.22,.04,-.14].map(y=>{const q=new THREE.Group();q.position.set(-.27,y,.08);g.add(q);B3(.54,.06,.02,M(G),.27,0,0,q);return q});const pen=new THREE.Group();g.add(pen);add(new THREE.CylinderGeometry(.035,.035,.42,10).rotateX(.7),M(G),.06,.1,.2,pen);return{g,ls,pen}}
const FW=person(IN,WH,MU,RA);add(new THREE.CylinderGeometry(.56,.56,.06,36),FW.hM,0,.42,-.02,FW.hd);const FC=clip(FW);
const OW=person(MU,WH,IN,RA);
// Szene 2: Backstube
const S2=new THREE.Group();s.add(S2);const OV=new THREE.Group();S2.add(OV);OV.position.set(-1.0,0,-2.6);const ovM=M(MU,{emissive:GR,emissiveIntensity:0}),dM=M(G);B3(4.0,4.1,2,ovM,0,2.05,0,OV);B3(3.4,1.2,.12,M(WH),0,2.75,1.0,OV);const glM=M(G,{emissive:WH,emissiveIntensity:0});B3(3.05,.88,.12,glM,0,2.75,1.05,OV);B3(3.4,1.0,.12,M(WH),0,1.25,1.0,OV);B3(3.05,.7,.12,dM,0,1.25,1.05,OV);
for(const y of[3.55])for(let i=0;i<3;i++)add(new THREE.CylinderGeometry(.14,.14,.14,24).rotateX(Math.PI/2),M(G),-.5+i*.5,y+.12,1.05,OV);for(const y of[2.02,.62])B3(2.4,.1,.16,M(IN),0,y,1.12,OV);
// Notizzettel am Ofen
const NT=[[-1.05,2.8,-.08],[.05,2.6,.07],[1.05,2.95,-.05],[-.6,1.5,.09],[.55,1.35,-.07]].map(([x,y,a])=>{const g=new THREE.Group();OV.add(g);g.position.set(x,y,1.2);g.rotation.z=a;B3(.92,.92,.04,M(WH),0,0,0,g);for(const[yy,w]of[[.2,.6],[.02,.5],[-.16,.62]])B3(w,.07,.02,M(IN),-.02,yy,.03,g);return{g,x,y,a}});
const T0=[4.45,5.0,5.5,5.95,6.35];
// Rauch
const sG=new THREE.SphereGeometry(.42,20,14),SM=[...Array(26)].map((_,i)=>add(sG,M(i%3?IN:MU,{roughness:1,transparent:true}),0,0,0,S2));
const BK=person(AP,WH,WH,IN);add(new THREE.CylinderGeometry(.47,.4,.5,32),BK.hM,0,.72,-.02,BK.hd);add(new THREE.SphereGeometry(.5,28,16),BK.hM,0,.95,-.02,BK.hd).scale.y=.45;
const TB=new THREE.Group();BK.up.add(TB);TB.position.set(0,1.05,.72);B3(1.35,.07,.7,M(IN),0,0,0,TB);const lv=[-.42,0,.42].map(x=>{const m=add(new THREE.CapsuleGeometry(.17,.26,8,18).rotateX(Math.PI/2),M(WH),x,.16,0,TB);return m});
const PL=person(IN,WH,MU,RA);const PC=clip(PL);
// Schraubenschlüssel
const WR=new THREE.Group();PL.arm[0].add(WR);WR.position.set(0,-.78,.1);B3(.12,.75,.1,M(WH),0,-.3,0,WR);add(new THREE.TorusGeometry(.17,.07,12,24,Math.PI*1.5).rotateZ(-Math.PI*.25+Math.PI),M(WH),0,-.8,0,WR);
const stM=M(GR,{emissive:GR,emissiveIntensity:.22});const strip=B3(4.0,.05,1,stM,-1.0,.02,0,S2);strip.castShadow=false;
const PAN=[[0,3.6,['Feuerwehr:','«Wir nehmen','das mal mit.»'],WH,112],[3.8,7.0,['Im Job ist','das normal.'],G,120],[7.15,10.6,['«Wer macht es,','und bis wann?»'],G,112],[10.8,14.6,['Frag das heute','bei einer Sache.'],WH,108]];
const wr=(a,b,u)=>a+(b-a)*u;
function walk(P,t,on,sp=12){P.legs[0].rotation.x=Math.sin(t*sp)*.55*on;P.legs[1].rotation.x=-Math.sin(t*sp)*.55*on;P.g.position.y=Math.abs(Math.sin(t*sp))*.06*on}
function draw(t){
 const lite=t<3.7?0:1-io(t,10.6,11.05),en=io(t,10.6,11.6),one=t<3.7;S1.visible=one;S2.visible=!one;FW.g.visible=OW.g.visible=one;BK.g.visible=PL.g.visible=!one;
 bg.copy(cG).lerp(cW,lite);wallM.color.copy(cG).lerp(cW,lite);flM.color.copy(cP).lerp(cL,lite);
 let cx,cy,cz,D,el,az,off;
 if(one){
  const gr=.68+io(t,1.7,3.5)*.24;FL.forEach((m,i)=>{const[y,k]=m.userData,f=1+.16*Math.sin(t*13+i*2.1)+.1*Math.sin(t*23+i);m.scale.set(k*gr*(1.05-.08*Math.sin(t*11+i)),k*gr*f,k*gr);m.rotation.z=.12*Math.sin(t*9+i*1.7);m.position.y=y});
  winM.emissiveIntensity=.5+.25*Math.sin(t*17);
  const dr=Math.pow(clamp((t-1.75)/1.75),1.9)*13;TK.position.set(1.35+dr,Math.abs(Math.sin(t*16))*.03,1.0);TK.rotation.z=t>1.7&&t<2.3?.03*Math.sin((t-1.7)/.6*Math.PI):0;whe.forEach(w=>w.rotation.z=-dr/.42);blM.emissiveIntensity=Math.sin(t*14)>0?.9:0;blM.color.copy(Math.sin(t*14)>0?cW:cM);
  // Feuerwehr notiert, nickt, steigt ein
  const go=io(t,1.15,1.7);FW.g.visible=t<1.72;FW.g.position.set(mix(.35,1.6,go),0,mix(2.7,2.35,go));FW.g.rotation.y=mix(-.35,Math.PI*.5,io(t,1.05,1.3));walk(FW,t,go>0&&go<1?1:0,15);FW.hd.rotation.x=.22+(t>.75&&t<1.15?.25*Math.sin((t-.75)/.4*Math.PI*2):0);FW.arm[0].rotation.x=FW.arm[1].rotation.x=-.95;
  FC.ls.forEach((l,i)=>l.scale.x=Math.max(.01,io(t,-.2+i*.32,.12+i*.32)));FC.pen.position.set(-.27+.5*((t*3)%1),.2-Math.min(2,Math.floor(t*3))*.17,.05);
  // Bewohner
  const pn=io(t,1.9,2.3);OW.g.position.set(-1.9,Math.max(0,Math.sin(t*13))*.22*pn,1.7);OW.g.rotation.y=mix(.75,1.15,pn)-.5*pn;OW.legs.forEach(l=>l.rotation.x=0);OW.arm[0].rotation.set(-.3*(1-pn),0,-.25-pn*(2.3+.4*Math.sin(t*15)));OW.arm[1].rotation.set(-1.45*(1-pn)*io(t,-.2,.3),0,.25+pn*(2.3+.4*Math.cos(t*15)));OW.hd.rotation.y=pn*.5;
  cx=mix(.05,-.15,io(t,1.8,3.2));cy=1.7;cz=-.4;D=mix(24.5,22.5,clamp(t/3.7));el=.2;az=mix(-.12,.1,clamp(t/3.7));off=-345;
 }else{
  const g=io(t,8.75,9.25),fix=t>8.0;
  ovM.color.copy(cM).lerp(cGr,g);ovM.emissiveIntensity=.2*g;glM.emissiveIntensity=0;
  const jig=(1-io(t,8.4,8.8));OV.rotation.z=Math.sin(t*38)*.006*jig;
  NT.forEach((n,i)=>{const k=back((t-T0[i])/.28,1.6)*(t>T0[i]?1:0),f=clamp((t-8.85-i*.06)/.8);n.g.visible=k>.01&&f<1;n.g.scale.setScalar(Math.max(.01,k));n.g.position.set(n.x+f*(n.x*1.4+.4),n.y+f*2.2-f*f*6,1.2+f*3.2);n.g.rotation.set(-f*4,f*3,n.a+f*2)});
  // Rauch wächst mit jeder Notiz
  const am=mix(.35,1.15,io(t,4.2,6.8))*(1-io(t,8.5,9.0));SM.forEach((m,i)=>{const u=((t*.55+i/26)%1);m.position.set(-1.0+Math.sin(i*2.4)*(.7+u*1.1)+u*.5,3.95+u*1.45,-2.2+Math.cos(i*1.7)*.6);m.scale.setScalar(Math.max(.001,am*(.35+u*1.0)));m.material.opacity=.95*(1-u*u);m.visible=am>.02});
  // Bäcker
  const say=io(t,7.0,7.25)*(1-io(t,8.3,8.6)),be=io(t,9.3,9.9),wv=io(t,11.5,11.9);BK.g.position.set(mix(-2.35,-2.1,be),0,mix(1.4,1.5,be));BK.g.rotation.y=mix(mix(.35+.35*Math.sin(t*3.2)*(t<7?1:0),1.15,io(t,6.95,7.2)),.2,io(t,9.0,9.4));walk(BK,t,0);BK.g.position.y=(t>9.3&&t<10.0)?Math.abs(Math.sin((t-9.3)/.7*Math.PI))*.35:0;BK.arm[0].rotation.set(-1.05,0,0);BK.arm[1].rotation.set(mix(-1.05,-2.55,Math.max(say,wv)),0,wv*(.3+.2*Math.sin(t*7)));BK.hd.rotation.x=t<7&&t>4?.12:0;lv.forEach((m,i)=>{const k=back((t-9.35-i*.13)/.35,2)*(t>9.35+i*.13?1:0);m.visible=k>.01;m.scale.setScalar(Math.max(.01,k))});TB.position.set(-.05,1.05,.72);
  BK.bM.color.copy(cA).lerp(cW,io(t,8.35,8.75));
  // Person mit Klemmbrett: notiert fünfmal, will gehen, dreht um und repariert
  const wri=io(t,6.75,7.1),bk=io(t,7.55,8.05);let x=mix(1.15+.0,2.75,wri);x=mix(x,1.25,bk);x=mix(x,1.6,io(t,9.5,10.2));let z=mix(1.1,1.3,wri);z=mix(z,-.45,bk);z=mix(z,1.2,io(t,9.5,10.2));PL.g.position.set(x,0,z);const mv=(wri>0&&wri<1)||(bk>0&&bk<1)||(t>9.5&&t<10.2)?1:0;walk(PL,t,mv,14);
  let ry=mix(-2.5+.0,1.5,io(t,6.65,6.85));ry=mix(ry,-2.35,io(t,7.3,7.6));ry=mix(ry,-.25,io(t,9.35,9.8));if(t<6.6)ry=mix(-.55,-2.3,Math.pow(Math.max(0,Math.sin((t-3.95)*Math.PI*2/.95)),.6));PL.g.rotation.y=ry;
  const hasC=1-io(t,7.5,7.75);PC.g.visible=hasC>.02;PC.g.scale.setScalar(Math.max(.01,hasC));PC.ls.forEach((l,i)=>l.scale.x=Math.max(.01,clamp(((t*2.1)%1)*3-i)));PC.pen.position.set(-.27+.5*((t*5)%1),.1,.05);
  WR.visible=t>7.7&&t<9.6;const tw=io(t,8.0,8.2)*(1-io(t,9.1,9.4));PL.arm[0].rotation.set(mix(-.95*hasC,-1.75+.45*Math.sin((t-8.05)*15)*(t<8.75?1:0),tw),0,0);PL.arm[1].rotation.set(-.95*hasC-wv*0,0,.0+(1-hasC)*.15);PL.hd.rotation.x=.18*hasC;
  strip.visible=g>0;const Ls=mix(8.6,2.75,en)*io(t,8.85,9.6);strip.scale.z=Math.max(.01,Ls);strip.position.z=-1.6+Ls/2;
  cx=mix(-.25,-.3,en);cy=1.95;cz=-.8;D=mix(mix(23.5,22,io(t,3.7,7)),mix(22,28,en),io(t,7,8));el=mix(.2,.24,en);az=mix(mix(.2,.08,io(t,3.7,7)),mix(-.12,.12,en),io(t,7,9.5));off=mix(-265,-8,en);
 }
 cam.position.set(cx+Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,cz+Math.cos(az)*Math.cos(el)*D);cam.lookAt(cx,cy,cz);cam.setViewOffset(W,H,0,off,W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t,PAN,11.9);
}
return{draw,DUR}}
