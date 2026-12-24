// t115 Zwei Stunden früher. Die Anzeige springt von 07:00 auf 05:00, der Zug fährt ohne die Person ab. Dann dasselbe im Job: ihre Schicht springt auf dem Dienstplan hin und her, sie rennt nach. Wende: der Plan rastet ein und wird grün.
function createFilm(THREE,W,H,canvas){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene();const bg=new THREE.Color(G);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,160);
s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.8));
const sun=new THREE.DirectionalLight(0xffffff,2.0);sun.position.set(-5,16,11);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-14,right:14,top:12,bottom:-10,near:1,far:60});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o});
const add=(g,m,x,y,z,p)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
function rg(w,h,d,rad=.12){const v=Math.min(.05,d/3),a=w/2-v,b=h/2-v,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
 const g=new THREE.ExtrudeGeometry(q,{depth:d-2*v,bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:8});g.translate(0,0,-d/2+v);return g}
function tex(txt,w,h,fs,col){const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+fs*.05);const T=new THREE.CanvasTexture(k);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T}
const lab=(T,w,h,x,y,z,p)=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:T,transparent:true}));b.position.set(x,y,z);p.add(b);return b};
// Perron, Gleis
const flM=M(PU,{roughness:.95});add(new THREE.BoxGeometry(120,1,9),flM,0,-.5,3,s);
const kante=M(WH,{roughness:.9});add(new THREE.BoxGeometry(120,.03,.22),kante,0,.015,-1.05,s).castShadow=false;
const bedM=M(RA,{roughness:.95});add(new THREE.BoxGeometry(120,.2,30),bedM,0,-1.05,-16.5,s);
const gleis=new THREE.Group();s.add(gleis);const schw=M(PU);for(let i=-40;i<40;i++)add(new THREE.BoxGeometry(.42,.1,2.6),schw,i*1.1,-.92,-3.1,gleis);
const railM=M(MU,{roughness:.4});for(const z of[-2.3,-3.9])add(new THREE.BoxGeometry(120,.18,.14),railM,0,-.8,z,gleis);
const grM=M(GR,{emissive:GR,emissiveIntensity:.35});const weg=add(new THREE.BoxGeometry(60,.06,.62),grM,0,.03,-.86,s);weg.castShadow=false;
// Zug
const zug=new THREE.Group();s.add(zug);const zM=M(WH,{roughness:.45}),wM=M(G,{roughness:.25}),tM=M(MU,{roughness:.5}),uM=M(IN);
for(let k=0;k<2;k++){const X=-k*10.3;add(rg(10,3.3,2.5,.5),zM,X,1.45,-3.1,zug);add(rg(9.4,.5,2.3,.1),uM,X,-.4,-3.1,zug);
 for(let j=0;j<4;j++)add(rg(1.25,1.05,.08,.16),wM,X+[-4,-1.05,1.05,4][j]*.98,2.0,-1.84,zug);for(const x of[-2.55,2.55]){add(rg(1.3,2.45,.08,.1),tM,X+x,1.25,-1.84,zug);add(rg(.95,1.05,.09,.1),wM,X+x,1.95,-1.82,zug);add(new THREE.BoxGeometry(.03,2.4,.1),uM,X+x,1.25,-1.81,zug)}
 add(new THREE.BoxGeometry(9.7,.2,.06),uM,X,.62,-1.84,zug)}
// Anzeige am Mast
const anz=new THREE.Group();s.add(anz);add(new THREE.CylinderGeometry(.09,.09,4.6,16),M(MU),0,2.3,0,anz);const tafel=new THREE.Group();tafel.position.set(0,4.35,.12);anz.add(tafel);add(rg(3.5,1.45,.26,.14),M(WH),0,0,0,tafel);
const klapp=new THREE.Group();klapp.position.z=.17;tafel.add(klapp);add(rg(3.1,1.08,.06,.08),M(G),0,0,0,klapp);const t7=lab(tex('07:00',620,216,200,WH),3.1,1.08,0,0,.045,klapp),t5=lab(tex('05:00',620,216,200,WH),3.1,1.08,0,0,.045,klapp);
// Dienstplan
const plan=new THREE.Group();s.add(plan);const pM=M(G);add(rg(5.9,4.0,.24,.2),pM,0,0,0,plan);
const COL=[-2.16,-1.08,0,1.08,2.16],ROW=[1.2,0,-1.2];const L={F:0,S:0,N:0};for(const k in L)L[k]={w:tex(k,160,160,112,WH),d:tex(k,160,160,112,G)};
const zelle=M(PU);ROW.forEach(y=>COL.forEach(x=>{const b=add(rg(.98,1.04,.05,.1),zelle,x,y,.14,plan);b.castShadow=false}));
const nebM=M(RA);const neb=[];[[0,0,'S'],[2,0,'N'],[3,0,'F'],[1,2,'N'],[3,2,'S'],[4,2,'F'],[0,2,'F']].forEach(([c,q,k],i)=>{const g=new THREE.Group();plan.add(g);add(rg(.86,.92,.14,.1),nebM,0,0,0,g);lab(L[k].w,.62,.62,0,0,.08,g);neb.push({g,c,q,i})});
const mein=new THREE.Group();plan.add(mein);add(rg(.94,1.0,.22,.12),M(WH),0,0,0,mein);lab(L.F.d,.78,.78,0,0,.12,mein);
const band=add(rg(5.74,3.84,.06,.18),grM,0,0,.2,plan);band.castShadow=false;
const riegel=[-1,1].map(q=>add(rg(.34,4.3,.5,.1),M(WH),q*2.98,0,.1,plan));
// Person
const fg=new THREE.Group();s.add(fg);const up=new THREE.Group();fg.add(up);const aM=M(AP,{roughness:.8}),lM=M(G);const lM2=lM;
const kM=M(MU,{roughness:.85});add(new THREE.CapsuleGeometry(.375,.62,8,30),kM,0,1.12,0,up);for(const q of[-1,1])add(new THREE.SphereGeometry(.17,20,16),kM,q*.38,1.46,0,up);add(new THREE.SphereGeometry(.33,32,24),aM,0,2.08,.02,up);
const haar=add(new THREE.SphereGeometry(.355,32,20,0,6.3,0,1.45),lM,0,2.12,-.03,up);haar.rotation.x=-.45;add(new THREE.SphereGeometry(.16,20,16),lM,0,2.42,-.26,up);
const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.42,1.5,0);up.add(a);add(new THREE.CapsuleGeometry(.105,.66,6,14),aM,0,-.36,0,a);return a});
const leg=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.18,.66,0);fg.add(a);add(new THREE.CapsuleGeometry(.125,.42,6,14),lM2,0,-.32,0,a);return a});
const tas=new THREE.Group();tas.position.set(0,-.78,0);arm[1].add(tas);add(rg(.7,.5,.26,.1),M(WH),0,-.28,0,tas);add(new THREE.TorusGeometry(.17,.035,8,20,3.15),M(MU),0,-.03,0,tas);
const PAN=[[0,4.12,['Was wäre, wenn','dein Zug','früher fährt?'],WH,100],[4.12,7.5,['Beim Dienstplan','heisst das','«flexibel».'],G,100],[7.5,11.25,['«Ab wann ist','der Plan fix?»'],G,110],[11.25,15.1,['Frag das vor dem','nächsten Plan.'],WH,100]];
const c=canvas.getContext('2d');
function text(t){c.textAlign='left';c.textBaseline='alphabetic';
 PAN.forEach(([a,b,l,col,fs],i)=>{if(t<a||t>=b)return;const k=i==0||i==3?1:back((t-a)/.4),o=(i==0||i==3?1:clamp((t-a)/.12))*(i==3?1:clamp((b-t)/(i==2?.001:.1)));
  c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,345+j*fs*1.08+(1-k)*36));c.globalAlpha=1});
 if(t>12.2){const k=back((t-12.2)/.4),y=1336+(1-k)*30;c.globalAlpha=clamp((t-12.2)/.25);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();
  c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=7;c.beginPath();c.moveTo(880,y+54);c.lineTo(938,y+54);c.moveTo(922,y+38);c.lineTo(938,y+54);c.lineTo(922,y+70);c.stroke();c.globalAlpha=1}}
const C=x=>new THREE.Color(x),cG=C(G),cL=C(LI),cP=C(PU),cW=C(WH),cR=C(RA),cM=C(MU);
// Sprünge der Schicht: [Zeit, von, nach]
const HOP=[[4.35,1,4],[5.35,4,0],[6.35,0,3]];
// v2 (Kritiker 24.12.): harter Schnitt ins Schlussbild bei 11.25 s, längere Tafeln, Haut ab der Wendung weiss, im Schlussbild steht die Person ruhig am Perron
const TM=[[0,0],[4.05,3.7],[7.45,7.0],[11.25,10.4],[15,14.15]],CUT=11.25;
const map=t=>{for(let i=1;i<TM.length;i++)if(t<=TM[i][0]){const[a,p]=TM[i-1],[b,q]=TM[i];return p+(q-p)*(t-a)/(b-a)}return 14.15};
const cAP=C(AP);
function draw(T0){const zu=T0>=CUT-1e-6;const t=zu?Math.max(10.4,map(T0)):Math.min(10.399,map(T0));
 aM.color.copy(cAP).lerp(cW,io(t,6.7,7.0));
 const lite=io(t,3.7,4.0)*(zu?0:1);bg.copy(cG).lerp(cL,lite);flM.color.copy(cP).lerp(cW,lite);bedM.color.copy(cR).lerp(cL,lite);kante.color.copy(cW).lerp(cM,lite);
 // Zug: weg 0.7 bis 3.6, zurück 10.4 bis 12.0
 const u=Math.max(0,t-.75);let zx=t<6?5.5+.35*u*u*1.0+1.9*u*u*u*.55:mix(-34,5.5,1-Math.pow(1-clamp((t-10.2)/2.0),3));
 zug.visible=t<4.2||zu;zug.position.set(zx,Math.sin(t*23)*.012*clamp(u)*(t<6?1:0),0);
 gleis.visible=true;
 // Anzeige
 const as=1-io(t,3.45,3.8)+(zu?1:0);anz.visible=as>.01;anz.scale.setScalar(Math.max(.01,as));anz.position.set(t<6?-1.1:0,0,t<6?-.75:-.75);
 const fl=clamp((t-.45)/.3);klapp.rotation.x=t<6?(fl<.5?fl*Math.PI:(fl-1)*Math.PI):0;const f5=fl>=.5&&t<6;t5.visible=f5;t7.visible=!f5;
 const ws=t<1.6&&t>.7?Math.sin((t-.7)*26)*.05*Math.exp(-(t-.7)*4):0;tafel.rotation.z=ws;
 weg.visible=zu;const wu=io(t,10.6,11.9);weg.scale.x=Math.max(.001,wu);weg.position.x=-30+30*wu;
 // Plan
 const ps=back((t-3.6)/.55,1.1)*(t>3.6?1:0)*(zu?0:1);plan.visible=ps>.01;plan.scale.setScalar(Math.max(.01,ps*.93));
 let ruck=0;HOP.forEach(h=>{const q=t-h[0]-.42;if(q>0)ruck+=Math.exp(-q*8)*Math.sin(q*30)*.05});const kl=t-7.25;if(kl>0)ruck+=Math.exp(-kl*7)*Math.sin(kl*28)*.09;
 plan.position.set(0,4.27+ruck,-.6);plan.rotation.z=ruck*.25*(t<7.2?1:0);
 let mx=COL[1],my=0,mz=.28,mr=0;HOP.forEach(([a,p,q])=>{if(t>a){const v=io(t,a,a+.42);mx=mix(COL[p],COL[q],v);mz=.28+Math.sin(Math.PI*v)*1.0;my=Math.sin(Math.PI*v)*.55;mr=-Math.sin(Math.PI*2*v)*.25*Math.sign(q-p)}});
 mein.position.set(mx,my,mz+.06*io(t,7.0,7.3));mein.rotation.z=mr+Math.sin(t*34)*.03*io(t,4,4.3)*(1-io(t,7,7.2));mein.scale.setScalar(1.06+.14*io(t,7.2,7.6));
 neb.forEach(n=>{const a=3.95+n.i*.05;const j=Math.floor((t-4.3)/1.0),f=clamp(((t-4.3)-j)/.35),sh=t<4.3?0:Math.min(j+1,3);let col=n.c;const pr=k=>(n.c+(n.q==0?1:-1)*k+10)%5;const A=pr(Math.max(0,sh-1)),B=pr(sh);const w=t>4.3&&j<3?ez(f):1;n.g.position.set(mix(COL[A],COL[B],w),ROW[n.q],.24+Math.sin(Math.PI*w)*.35);n.g.scale.setScalar(Math.max(.01,back((t-a)/.3)*(t>a?1:0)))});
 const bu=io(t,7.12,7.75);band.visible=bu>.001;band.scale.x=Math.max(.001,bu);band.position.x=-2.87*(1-bu);
 riegel.forEach((b,i)=>{const v=clamp((t-7.0-i*.0)/.25),o=t>7.0;b.visible=o;b.position.x=(i?1:-1)*(2.98+(1-v*v)*3)});
 // Person
 const ziel=[[0,-.1],[.2,-1.6]];let px=mix(-1.35,1.25,io(t,.95,3.1)),run=0,face=0,arr=0,pz=1.1;
 const vel=(a,b)=>Math.sin(Math.PI*clamp((t-a)/(b-a)));
 if(t<3.7){run=vel(.95,3.1);face=mix(.35,Math.PI/2*.85,io(t,.8,1.1))*(1-.55*io(t,3.0,3.4));arr=io(t,.95,1.3)*(1-io(t,2.9,3.4))}
 else{px=mix(1.25,COL[1]*.92,io(t,3.65,4.25));run=vel(3.65,4.25);let d=-1;pz=mix(1.1,2.1,io(t,3.65,4.25));
  HOP.forEach(([a,p,q])=>{const A=a+.22,B=a+.86;if(t>A){px=mix(COL[p]*.92,COL[q]*.92,io(t,A,B));run=vel(A,B);d=Math.sign(q-p)}});
  face=d*Math.PI/2*.85*clamp(run*2.5)+Math.PI*.9*(d>0?1:-1)*(1-clamp(run*2.5))*(t<7?1:1-io(t,7.9,8.5));arr=clamp(run*2)*(1);
  if(t>7){face=mix(Math.PI*.9,.15,io(t,7.7,8.3));if(t>8.8){const v=t-8.8;face=mix(.15,-Math.PI/2*.8,io(t,8.7,9.1));px-=v*v*1.1+v*.8;run=.55*clamp(v*2)}}}
 if(zu){px=-1.35;pz=1.2;run=0;arr=0;face=.35+.12*Math.sin(t*1.1)}fg.visible=px>-6.5;fg.position.set(px,Math.abs(Math.sin(t*13))*.13*run,pz);fg.rotation.y=face;up.rotation.x=.2*run*(t<8.7?1:.2);
 const seuf=io(t,7.5,7.9)*(1-io(t,8.1,8.5));up.scale.set(1+.03*seuf,1-.05*seuf,1+.03*seuf);
 const sw=Math.sin(t*13)*.95*run;leg.forEach((l,k)=>l.rotation.x=(k?1:-1)*sw);
 arm[0].rotation.set(mix(sw*.8,-2.5+Math.sin(t*20)*.2,arr),0,-.14-.1*arr);arm[1].rotation.set(-sw*.5,0,.14);tas.rotation.x=sw*.4;
 const e1=io(t,3.3,4.2),e2=zu?1:0;const ang=mix(mix(-.62,.0,e1),-.5,e2)+.05*Math.sin(t*.5),D=mix(mix(23.5,24.5,e1),25.5,e2)-.6*io(t,7,8.5)*(1-e2),cy=mix(mix(2.4,3.35,e1),2.0,e2),el=mix(mix(2.6,1.0,e1),3.4,e2),cx=mix(mix(-.1,0,e1),0,e2);
 cam.position.set(cx+Math.sin(ang)*D,cy+el,Math.cos(ang)*D);cam.lookAt(cx,cy,0);cam.setViewOffset(W,H,0,mix(mix(-90,-70,e1),0,e2),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(T0)}
return{draw,DUR}}
