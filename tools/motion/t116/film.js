// t116 Ein Wort fehlt (v2: Hook mit Folge, Tafel 2 steht 3.75 s). Hände halten ein Zeugnis, es geht in seine Teile auf. Übrig bleibt ein Satz mit einer Lücke, ohne das Wort sackt er ab. Wende: «stets» fällt hinein, der Satz richtet sich auf und wird Block um Block grün.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene();const bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
s.add(new THREE.HemisphereLight(0xffffff,0xc8d4e2,1.9));
const sun=new THREE.DirectionalLight(0xffffff,1.9);sun.position.set(-5,9,14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});sun.shadow.radius=7;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.7,...o});
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
function rg(w,h,d,rad=.12){const v=Math.min(.05,d/3),a=w/2-v,b=h/2-v,q=new THREE.Shape();rad=Math.min(rad,b*.98);q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:d-2*v,bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:8});g.translate(0,0,-d/2+v);return g}
function lab(txt,w,h,fs,col,p,z){const k=document.createElement('canvas');k.width=w*180;k.height=h*180;const x=k.getContext('2d');x.fillStyle=col;x.font=`800 ${fs*180}px Inter`;x.letterSpacing=(-fs*180*.03)+'px';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(txt,k.width/2,k.height/2+fs*180*.33);const T=new THREE.CanvasTexture(k);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;
 const b=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:T,transparent:true}));b.position.z=z;p.add(b);return b}
// Wand
const waM=M(G,{roughness:1});const wand=add(new THREE.PlaneGeometry(80,80),waM,0,0,-1.5,s);wand.castShadow=false;
// Zeugnis: Blatt und Teile, [b,h,x,y,Farbe,Ebene,Fluchtrichtung x,y]
const zg=new THREE.Group();s.add(zg);const blatt=add(rg(4.7,6.3,.1,.14),M(WH),0,0,0,zg);
const T=[[1.0,.42,-1.6,2.6,IN,1,-1.3,-.35],[3.9,.62,0,1.85,G,2.2,1.5,-.3],[3.9,.2,0,1.05,MU,1.2,-1.4,-.2],[3.4,.2,-.25,.7,MU,1.5,1.4,-.25],[3.9,.2,0,.35,MU,1.8,-1.4,-.3],[3.9,.46,0,-.35,G,3.2,0,0],[3.9,.2,0,-1.0,MU,1.8,1,-.2],[3.1,.2,-.4,-1.35,MU,1.5,-1,-.5],[1.5,.62,1.1,-2.35,IN,2.2,1,-1]];
const tei=T.map(p=>{const g=new THREE.Group();zg.add(g);const m=M(p[4]);const b=add(rg(p[0],p[1],.14,.07),m,0,0,0,g);return{g,m,b,p}});
lab('Arbeitszeugnis',3.9,.62,.44,WH,tei[1].g,.075);
// Hände
const aM=M(AP,{roughness:.85});const hand=[-1,1].map(q=>{const h=new THREE.Group();s.add(h);const f=(rr,l,x,y,z,rz)=>{const b=add(new THREE.CapsuleGeometry(rr,l,8,20),aM,x,y,z,h);b.rotation.z=rz;return b};
 f(.3,.75,-q*.38,.42,.34,q*.95);f(.62,.55,q*.42,-.35,-.15,q*.35);for(let i=0;i<4;i++)f(.22,.8,-q*.1,.55-i*.42,-.34,Math.PI/2);f(.5,2.6,q*1.25,-2.0,-.25,q*.5);return h});
// Satz aus vier Blöcken
const sz=new THREE.Group();s.add(sz);const X0=-2.75,BL=[['stets',3.0,2.3],['zu unserer',4.5,.77],['vollen',3.0,-.77],['Zufriedenheit',5.7,-2.3]];
const blo=BL.map(([w,b,y],i)=>{const g=new THREE.Group();sz.add(g);const m=M(i?G:GR,{emissive:GR,emissiveIntensity:0});const inn=new THREE.Group();inn.position.x=b/2;g.add(inn);add(rg(b,1.36,.5,.16),m,0,0,0,inn);const lw=lab(w,b,1.36,.78,i?WH:G,inn,.256),ld=lab(w,b,1.36,.78,G,inn,.258);return{g,m,lw,ld,b,y,i}});
// Lücke: Rahmen aus Strichen
const lu=new THREE.Group();sz.add(lu);const lM=M(IN);{const w=3.0,h=1.36;for(let i=0;i<8;i++)for(const y of[-h/2,h/2])add(new THREE.BoxGeometry(.24,.07,.07),lM,.18+i*(w-.36)/7,y,-.1,lu);for(let i=0;i<3;i++)for(const x of[0,w])add(new THREE.BoxGeometry(.07,.24,.07),lM,x,-.4+i*.4,-.1,lu)}
const PAN=[[0,3.65,['Ein Wort weniger,','eine Note tiefer.'],WH,112],[3.95,7.7,['Ohne «stets» klingt','Lob schwächer.'],G,96],[8.02,11.0,['«Können wir ‹stets›','ergänzen?»'],G,94],[11.2,15.1,['Lies heute diesen','einen Satz.'],WH,104]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==3?1:clamp((b-t)/.12));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,345+j*fs*1.08+(1-k)*36));c.globalAlpha=1});
 if(t>12.4){const k=back((t-12.4)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.4)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const C=x=>new THREE.Color(x),cG=C(G),cL=C(LI),cGr=C(GR),cI=C(IN),cW=C(WH);
function draw(T0){let t=T0<5.9?T0:T0<7.45?5.9+(T0-5.9)*1.2/1.55:T0-.35;// Mitte gedehnt, damit Tafel 2 lange genug steht
 const lite=io(t,3.5,3.8)*(1-io(t,10.58,10.85));bg.copy(cG).lerp(cL,lite);waM.color.copy(cG).lerp(cW,lite);wand.visible=lite>.02;
 // Zeugnis
 const ex=io(t,.75,2.0),wg=io(t,2.75,3.5),zu=t>10.6;const e=zu?1-io(t,10.7,11.8):ex,w=zu?1-io(t,10.6,11.5):wg;
 zg.visible=t<3.62||zu;zg.rotation.set(mix(-.06,-.28,e)+.02*Math.sin(t*1.7),mix(.1,-.62,e)+(zu?-.18*(1-e):.12*io(t,2,3.5))+.02*Math.sin(t*1.3),mix(-.05,.03,e));const ein=1;
 zg.position.set(0,mix(-1.05,-.95,e)+.05*Math.sin(t*2)+(zu?1.15:0),-.5);
 blatt.position.set(0,-w*9,-e*.7);zg.scale.setScalar(zu?.7:mix(.93,.8,e));
 tei.forEach(({g,m,p},i)=>{const d=clamp(e*1.25-(i%3)*.08),z=.1+p[5]*.85*ez(d);const f=i==5&&!zu?0:w;g.position.set(p[2]+p[6]*f*7,p[3]+p[7]*f*6,z);g.scale.setScalar(i==5&&!zu?1+.0*w:1);g.rotation.z=Math.sign(p[6])*f*.35;
  if(i==5){m.color.copy(cG).lerp(cGr,zu?1:0);m.emissive.copy(cGr);m.emissiveIntensity=zu?.3:0;const q=zu?0:wg;g.scale.set(1+q*.6,1+q*2,1+q);g.position.z=z;}});
 hand.forEach((h,k)=>{const q=k?1:-1;const u=io(t,.7,1.5);h.visible=t<1.7;h.position.set(q*(2.25+u*5),-2.15-u*3+.05*Math.sin(t*2),-.35);h.rotation.z=0});
 // Satz
 sz.visible=t>3.36&&t<10.95;const sag=io(t,5.2,6.0)*(1-back((t-7.5)/.45,2.2)*(t>7.5?1:0));const aus=io(t,10.5,10.9);
 sz.position.set(0,-1.35,0);sz.scale.setScalar(Math.max(.01,1-aus));sz.rotation.set(-.08,.16*Math.sin(t*.55-2.4),0);
 const hit=t>7.5?Math.exp(-(t-7.5)*6)*Math.sin((t-7.5)*24):0;
 blo.forEach(({g,m,lw,ld,b,y,i})=>{
  if(i){const a=3.36+i*.05,k=back((t-a)/.28)*(t>a?1:0);g.visible=k>.01;g.scale.set(Math.max(.01,k),Math.max(.01,k),1);
   g.position.set(X0+sag*.12*(i-1),y-sag*[0,.1,.26,.42][i]-hit*.16*(4-i)*.5,-sag*.3);g.rotation.z=-sag*[0,.05,-.035,.06][i]+Math.sin(t*2.3+i)*.006*sag;g.rotation.x=-.35*sag;
   const gu=t>7.7+i*.2?1:0,pu=Math.sin(Math.PI*clamp((t-7.55-i*.2)/.4));g.position.z+=pu*.45;m.color.copy(cG).lerp(cI,sag*.85*(1-gu)).lerp(cGr,gu);m.emissiveIntensity=.3*gu;lw.visible=gu<.5;ld.visible=gu>=.5}
  else{const v=clamp((t-7.08)/.42);g.visible=t>7.08;g.position.set(X0,y+(1-v*v)*8,(1-v)*2.2);g.rotation.z=(1-v)*.35;m.emissiveIntensity=.3;lw.visible=false;const sq=hit*.12;g.scale.set(1+sq,1-sq,1)}});
 lu.visible=t>3.45&&t<7.5;lu.position.set(X0,BL[0][2],0);const pl=1+.035*Math.sin((t-3.7)*6)*(t>4.4?1:0);lu.scale.set(back((t-3.45)/.3)*pl,pl,1);
 const D=mix(mix(22.5,21.6,io(t,0,3.4)),22.2,io(t,3.4,4))-.7*io(t,7.4,9)+.9*io(t,10.5,11.5);const cx=.25*Math.sin(t*.4);
 cam.position.set(cx,1.2,D);cam.lookAt(0,-.2,0);r.render(s,cam);c.drawImage(gl,0,0);text(T0)}
return{draw,DUR}}
