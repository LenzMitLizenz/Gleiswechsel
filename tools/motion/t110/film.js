// t110 Der ganze Job? Eine Kaffeemaschine stottert, geht in fünf Teile auf, ein Teil klemmt. Wende: nur dieses Teil wird getauscht, der Kaffee läuft.
function createFilm(THREE,W,H,canvas){
const DUR=14.5,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene();const bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,120);
const hemi=new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.7);s.add(hemi);
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(6,15,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:12,bottom:-6,near:1,far:50});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.55,...o});
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
// abgerundeter Quader, y = Unterkante
function rb(w,h,d,rad,m,x,y,z,p){const a=w/2-.05,b=d/2-.05,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:h-.1,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:10});g.rotateX(-Math.PI/2);g.translate(0,.05,0);return add(g,m,x,y,z,p)}
const cyl=(a,b,h,m,x,y,z,p,n=48)=>add(new THREE.CylinderGeometry(a,b,h,n),m,x,y+h/2,z,p);
// Theke
const cM=M(PU,{roughness:.9});add(new THREE.BoxGeometry(60,1.2,7),cM,0,-.6-.1,1,s);
const world=new THREE.Group();s.add(world);
const WD=4.5,DP=2.7,body=()=>M(WH),dark=M(G,{roughness:.4}),mid=M(MU,{roughness:.4,metalness:.1});
const L=[];const mk=(y,ex)=>{const g=new THREE.Group();world.add(g);const o={g,y,ex};L.push(o);return g};
function label(txt,w,h,fs,x,y,z,p){const q=document.createElement('canvas');q.width=1024;q.height=Math.round(1024*h/w);const k=q.getContext('2d');k.fillStyle=G;k.font=`800 ${fs}px Inter`;k.letterSpacing=(-fs*.035)+'px';k.textBaseline='middle';k.fillText(txt,10,q.height*.53);
 const tx=new THREE.CanvasTexture(q);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const m=new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0,depthWrite:false});const e=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);e.position.set(x,y,z);p.add(e);return m}
// 0 Sockel
const g0=mk(0,0);rb(WD,.72,DP,.16,body(),0,0,0,g0);rb(3.0,.08,1.5,.1,dark,.55,.70,.42,g0);for(let i=0;i<9;i++)add(new THREE.BoxGeometry(.06,.03,1.3),mid,-.65+i*.3,.795,.42,g0);
const lb=[];lb[4]=label('Lohn',3,.62,150,-.55,.36,DP/2+.012,g0);
// 1 Rücken
const g1=mk(.72,.42);rb(WD,1.85,1.0,.12,body(),0,0,-.8,g1);lb[3]=label('Team',2.6,.7,190,-.72,1.32,-.8+.5+.012,g1);
// 2 Brüheinheit (alt und neu)
function brew(col){const g=new THREE.Group();const m=M(col,col==GR?{emissive:GR,emissiveIntensity:.28}:{});rb(WD,.95,DP,.16,m,0,0,0,g);cyl(.5,.44,.3,mid,.75,-.28,.42,g);cyl(.55,.5,.22,dark,.75,-.48,.42,g);const h=cyl(.12,.15,1.35,dark,.75,-.38,1.0,g);h.rotation.x=Math.PI/2-.08;h.position.set(.75,-.36,1.55);cyl(.12,.07,.2,dark,.75,-.66,.42,g);
 const l=label('Zeiten',3,.72,190,-.55,.49,DP/2+.012,g);return{g,m,l}}
const g2=mk(2.57,1.45),oldB=brew(WH),newB=brew(GR);g2.add(oldB.g,newB.g);
// 3 Oberteil
const g3=mk(3.52,2.05);rb(WD,.95,DP,.16,body(),0,0,0,g3);lb[1]=label('Aufgaben',3.1,.72,185,-.5,.49,DP/2+.012,g3);
const ga=cyl(.3,.3,.08,dark,0,0,0,g3);ga.rotation.x=Math.PI/2;ga.position.set(1.68,.48,DP/2+.03);const gf=cyl(.24,.24,.04,M(WH),0,0,0,g3);gf.rotation.x=Math.PI/2;gf.position.set(1.68,.48,DP/2+.08);
const nd=new THREE.Group();nd.position.set(1.68,.48,DP/2+.115);g3.add(nd);const ndl=add(new THREE.BoxGeometry(.035,.2,.02),dark,0,.07,0,nd);ndl.castShadow=false;
// 4 Deckel mit Tassen
const g4=mk(4.47,2.65);rb(WD,.68,DP,.16,body(),0,0,0,g4);lb[0]=label('Führung',3,.62,150,-.55,.35,DP/2+.012,g4);
for(const z of[-1.05,1.05])add(new THREE.CylinderGeometry(.035,.035,4,12).rotateZ(Math.PI/2),mid,0,.98,z,g4);for(const x of[-2,2])for(const z of[-1.05,1.05])cyl(.035,.035,.32,mid,x,.66,z,g4,12);
const prof=(k)=>[[0,0],[.34,0],[.4,.05],[.52,.4],[.56,.78],[.51,.78],[.46,.4],[.34,.12],[0,.1]].map(([a,b])=>new THREE.Vector2(a*k,b*k));
function cup(m,k,x,y,z,p,dir=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=dir;p.add(g);add(new THREE.LatheGeometry(prof(k),48),m,0,0,0,g);const h=add(new THREE.TorusGeometry(.2*k,.055*k,14,30),m,.62*k,.42*k,0,g);return g}
const cw=M(MU,{side:THREE.DoubleSide});[-1.35,-.2,.95].forEach((x,i)=>cup(cw,.95,x,.69,-.1,g4,.5+i*.3));
// Deine Tasse
const cA=M(AP,{side:THREE.DoubleSide,roughness:.5});const my=cup(cA,1.08,.75,.84,.42,world,-.25);
const cof=cyl(1,1,.02,M(G,{roughness:.2}),0,0,0,my);const str=cyl(.055,.055,1,M(G,{roughness:.2}),.75,0,.42,world,16);str.geometry.translate(0,0,0);
// Dampf
const puffs=[];for(let i=0;i<16;i++){const m=new THREE.MeshBasicMaterial({color:LI,transparent:true,opacity:0,depthWrite:false});const p=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),m);s.add(p);puffs.push({p,m,a:i*.19,sd:i%2?1:-1,k:i})}
const PAN=[[0,3.0,['Nervt dich','der ganze Job?'],WH],[6.4,9.4,['Oder klemmt','nur ein Teil?'],G],[9.75,14.6,['Schreib heute auf,','welches Teil klemmt.'],WH]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,col],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.2))*(i==2?1:clamp((b-t)/.12)),fs=i==2?92:112;
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,352+j*fs*1.08+(1-k)*36));c.globalAlpha=1});
 if(t>11.75){const k=back((t-11.75)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-11.75)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const cG=new THREE.Color(G),cL=new THREE.Color(LI),cP=new THREE.Color(PU),cW=new THREE.Color(WH),cS=new THREE.Color(MU);
const wob=(t,f,p)=>Math.sin(t*f+p)*.6+Math.sin(t*f*1.7+p*2.3)*.4;
function draw(t){
 const lite=io(t,3.0,3.7)*(1-io(t,9.25,9.85));bg.copy(cG).lerp(cL,lite);cM.color.copy(cP).lerp(cW,lite);
 const shake=(1-io(t,2.75,3.05))*(.45+.55*Math.pow(Math.abs(Math.sin(t*2.1+.9)),2));
 world.position.set(wob(t,41,0)*.045*shake,Math.abs(wob(t,33,1))*.05*shake,0);world.rotation.z=wob(t,37,2)*.012*shake;
 const jam=io(t,5.9,6.4)*(1-io(t,7.25,7.45));
 const hd=io(t,5.85,6.4)*(1-io(t,9.2,9.9));
 L.forEach((o,i)=>{const d=(4-i)*.05,op=back((t-3.05-d)/.75,1.1)*(t>3.05+d?1:0),cl=io(t,8.55+i*.07,9.05+i*.07);const e=o.ex*op*(1-cl)*mix(1,.58,hd);
  o.g.position.set(0,o.y+e,0);o.g.rotation.set(0,0,0);if(i!=2){o.g.position.x+=wob(t,23,i)*.03*shake*(i+1)*.5}});
 // klemmendes Teil raus, neues rein
 const out=io(t,7.25,7.8),inn=back((t-7.7)/.6,1.0);oldB.g.position.set(-11*out+wob(t,48,0)*.075*jam,wob(t,39,1)*.045*jam,0);oldB.g.rotation.z=wob(t,43,3)*.035*jam+.25*out;oldB.g.visible=out<1;oldB.m.color.copy(cW).lerp(cS,io(t,5.9,6.3));
 newB.g.visible=t>7.7;newB.g.position.x=t>7.7?mix(9,0,inn):9;
 [0,1,2,3,4].forEach(i=>{const o=clamp((t-3.35-i*.13)/.2)*(1-io(t,9.0,9.3));if(i==2){oldB.l.opacity=o;newB.l.opacity=o}else lb[i].opacity=o});
 nd.rotation.z=t<9?1.0+wob(t,30,0)*.5*shake-jam*.3:mix(.9,-.6,back((t-9.5)/.6));
 // Kaffee
 const fl=io(t,9.65,9.85),fe=io(t,10.85,11.0),top=1.92,bot=mix(.96,1.56,io(t,9.7,11));str.visible=t>9.65&&t<11.0;const y1=mix(top,bot,fl),y0=mix(top,bot,fe);str.scale.y=Math.max(.01,y0-y1);str.position.y=(y0+y1)/2;str.scale.x=str.scale.z=1+.12*Math.sin(t*30);
 const lv=io(t,9.8,11);cof.visible=lv>.02;cof.position.y=mix(.15,.72,lv);const cr=mix(.42,.54,lv);cof.scale.set(cr,1,cr);
 my.position.x=.75+wob(t,29,4)*.04*shake+9*Math.pow(io(t,11.0,11.9),1.6);my.position.y=.84+Math.abs(wob(t,31,2))*.03*shake;
 // Dampf: stotternd am Anfang
 puffs.forEach(({p,m,a,sd,k})=>{const u=((t+3-a)%3.04)/1.3;const on=u<1&&(t+3-a-u*1.3)<5.75;if(on){p.position.set(sd*(2.35+u*1.5),2.7+u*1.9+(k%3)*.3,.6);p.scale.setScalar(.12+u*.5);m.opacity=.75*(1-u)*clamp(u*8)*(1-io(t,2.8,3.1))}else m.opacity=0;p.visible=m.opacity>.01});
 const ex=io(t,3.0,3.9)*(1-io(t,8.55,9.35)),end=io(t,9.2,10.2);
 const ang=mix(.42,.30,io(t,0,9))+.12*Math.sin(t*.35)-.06*end,D=mix(mix(22.4,24.4,ex),27.2,hd)-.35*io(t,0,3)*(1-ex)+7.0*end;
 const cy=mix(2.75,3.75,ex);cam.position.set(Math.sin(ang)*D,cy+mix(4.4,3.6,ex),Math.cos(ang)*D);cam.lookAt(0,cy,0);
 cam.setViewOffset(W,H,0,mix(mix(-185,25,ex),-32,hd)+end*200,W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(t)}
return{draw,DUR}}
