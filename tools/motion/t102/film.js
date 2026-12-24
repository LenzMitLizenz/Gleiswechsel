// t102 Die untere Zahl (v2: Unterzeile und Schilder wechseln 1 s vor dem Titel, Tafel 3 steht 2.85 s). Rampe = Lohnspanne, Kugel = das Angebot. Sie rollt immer nach unten. Wende: die ganze Rampe hebt sich.
function createFilm(THREE,W,H,canvas){
const DUR=15, G='#0B1A2E', MU='#A9BCD0', GR='#39E06A', LI='#EEF2F6', RA='#33465F', IN='#4D5F78';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ez=x=>{x=clamp(x);return x*x*(3-2*x)}, io=(t,a,b)=>ez((t-a)/(b-a));
const back=x=>{x=clamp(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const gl=document.createElement('canvas');gl.width=W;gl.height=H;
const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);
r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;
const s=new THREE.Scene();s.background=new THREE.Color('#0F1C5C');
const cam=new THREE.PerspectiveCamera(34,W/H,.5,60);
s.add(new THREE.HemisphereLight(0xffffff,0x33465f,1.7));
const sun=new THREE.DirectionalLight(0xffffff,2.6);sun.position.set(-5,11,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-9,right:9,top:11,bottom:-5,near:1,far:32});sun.shadow.radius=6;sun.shadow.bias=-.0006;s.add(sun);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,...o});
const box=(w,h,d,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.castShadow=b.receiveShadow=true;return b};
const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.ShadowMaterial({opacity:.45}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;s.add(floor);
// ramp profile: high left (x=-2.6,y=2.5) curving to flat low right, with end stop
const prof=x=>{const u=clamp((x+2.75)/4.1);return .55+2.1*Math.pow(1-u,1.75)};
const sh=new THREE.Shape();sh.moveTo(-3.3,0);sh.lineTo(-3.3,prof(-3.3));for(let x=-3.3;x<=2.6;x+=.06)sh.lineTo(x,prof(x));sh.lineTo(2.6,0);sh.closePath();
const ramp=new THREE.Group();s.add(ramp);
const body=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1.7,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),M('#4F6BFF'));
body.position.z=-.85;body.castShadow=body.receiveShadow=true;ramp.add(body);
const stop=box(.28,.95,1.8,M('#FF9A5C'));stop.position.set(2.62,.95,0);ramp.add(stop);
const lift=box(5.95,1,1.75,M('#2A3FC0'));s.add(lift);
// number plates
function plate(txt,bg,fg){const c=document.createElement('canvas');c.width=640;c.height=300;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,640,300);
 x.fillStyle=fg;x.font='800 190px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,320,162);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const side=M(bg),f=new THREE.MeshStandardMaterial({map:t,roughness:.8});const m=new THREE.Mesh(new THREE.BoxGeometry(1.75,.82,.14),[side,side,side,side,f,side]);m.castShadow=true;return m}
const hi1=plate("6'400",LI,G),lo1=plate("6'000",LI,G),lo1r=plate("6'000",G,'#ffffff'),hi2=plate("6'800",LI,G),lo2=plate("6'400",LI,G),lo2w=plate("6'400",'#ffffff',G);
[hi1,lo1,lo1r,hi2,lo2,lo2w].forEach(p=>ramp.add(p));
const R=.42, ball=new THREE.Group(), bm=new THREE.Mesh(new THREE.SphereGeometry(R,48,32),M('#FFD257',{roughness:.35}));bm.castShadow=true;ball.add(bm);
const band=new THREE.Mesh(new THREE.TorusGeometry(R*.985,.035,12,60),M(RA));ball.add(band);ramp.add(ball);
// rolling path: x(t) by simple physics, pre-integrated from the profile
const X0=-2.55,X1=2.62-.14-R; const path=[];{let x=X0,v=.12;const dt=1/600;for(let i=0;i<600*6;i++){path.push(x);const k=(prof(x+.01)-prof(x-.01))/.02;const a=-9.5*k/(1+k*k)-.12*v;v+=a*dt;if(x>.9)v=Math.max(v-1.1*dt,.05);x+=v*dt;if(x>X1){x=X1;v=-v*.3}if(x>=X1-.001&&Math.abs(v)<.08)v=0}}
const hitT=path.findIndex(x=>x>=X1-.002)/600;
const roll=u=>path[Math.min(path.length-1,Math.max(0,Math.floor(u*600)))];
const T1=1.7,T2=7.4;   // Kugel losgelassen
const L0=4.65,L1=5.85;    // Rampe hebt sich
const HIT1=T1+hitT,HIT2=T2+hitT;
const PAN=[ // [von, bis, Zeilen, Farbe]
 [0,3.55,['Welche Zahl','hört dein Chef?'],'#fff'],
 [3.55,6.1,['Die untere.'],'#fff'],
 [6.1,8.95,['Also: Wunschzahl','nach unten.'],'#fff'],
 [8.95,11.55,['Gleiche Kugel.','Andere Landung.'],'#fff'],
 [11.55,15.1,['Schreib heute','deine untere Zahl auf.'],'#fff']];
const ctx=canvas.getContext('2d');
function text(t){
 ctx.textAlign='left';ctx.letterSpacing='-1px';ctx.textBaseline='alphabetic';
 ctx.font='700 46px Inter';ctx.fillStyle=MU;ctx.fillText(t<L0+.45?"Du sagst zum Beispiel «6'000 bis 6'400»":"Du sagst zum Beispiel «6'400 bis 6'800»",96,330);
 PAN.forEach(([a,b,l,c],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.35),o=(i==0?1:clamp((t-a)/.2))*(i==4?1:clamp((b-t)/.12));
  ctx.globalAlpha=o;ctx.fillStyle=c;ctx.font='800 90px Inter';ctx.letterSpacing='-3.15px';l.forEach((x,j)=>ctx.fillText(x,93,450+j*106+(1-k)*36));ctx.globalAlpha=1});
 if(t>12.3){const k=back((t-12.3)/.4),y=1336+(1-k)*30;ctx.globalAlpha=clamp((t-12.3)/.25);ctx.fillStyle=GR;ctx.beginPath();ctx.roundRect(96,y,888,108,18);ctx.fill();
  ctx.fillStyle=G;ctx.font='800 40px Inter';ctx.letterSpacing='-1px';ctx.fillText('Link in der Bio',136,y+68);ctx.strokeStyle=G;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(880,y+54);ctx.lineTo(938,y+54);ctx.moveTo(922,y+38);ctx.lineTo(938,y+54);ctx.lineTo(922,y+70);ctx.stroke();ctx.globalAlpha=1}
}
function draw(t){
 const cw=new THREE.Color('#FFD257'),cg=new THREE.Color(GR);bm.material.color.copy(cw.lerp(cg,io(t,T2-.35,T2)));bm.material.emissive.set(GR);bm.material.emissiveIntensity=.35*io(t,T2-.35,T2);
 const up=1.25*back((t-L0)/(L1-L0));                          // Hub
 const y=t<L0?0:up; ramp.position.y=y;
 lift.scale.y=Math.max(.001,y);lift.position.set(-.35,y/2,0);lift.visible=y>.02;
 // Kugel
 let x;
 if(t<T1)x=X0+.05*Math.sin(t*7)*Math.min(1,t*3+.3); else if(t<L0+.1)x=roll(t-T1);
 else {const b=io(t,L0+.1,6.95);x=t<T2?X1+(X0-X1)*b:roll(t-T2)}
 // auf dem Rückweg wird die Kugel im Bogen gehoben
 const arc=(t>L0+.1&&t<6.95)?Math.sin(Math.PI*io(t,L0+.1,6.95))*1.5:0;
 const k=(prof(x+.02)-prof(x-.02))/.04,n=Math.hypot(1,k);
 ball.position.set(x-k/n*R*(arc?0:1),prof(x)+R/(arc?1:n)+.05+arc,.1);ball.rotation.z=-(x-X0)/R;
 // Schilder
 const pos=(p,x0,y0,v,dy=0,rz=0)=>{p.visible=v;p.position.set(x0,y0+dy,1.0);p.rotation.set(-.06,0,rz)};
 const hit=t>=HIT1, fall=clamp((t-HIT1-.12)/.9), swap=t>=L0+.45;
 const bump=(h)=>t>h?.16*Math.exp(-(t-h)*6)*Math.sin((t-h)*24):0;
 pos(hi1,-2.35,1.55,!swap&&fall<1,-1.35*fall*fall,.9*fall);hi1.position.z=1.0+fall*.7;
 pos(lo1,1.55,.36,!hit);pos(lo1r,1.55,.36,hit&&!swap,bump(HIT1));
 const f2=back((t-L0-.45)/.45);
 pos(hi2,-2.35,1.55,swap);pos(lo2,1.55,.36,swap&&t<HIT2);pos(lo2w,1.55,.36,t>=HIT2,bump(HIT2));
 [hi2,lo2].forEach(p=>p.scale.set(1,Math.max(.01,f2),1));
 stop.rotation.z=-(t>HIT1&&t<L0?.12*Math.exp(-(t-HIT1)*7)*Math.cos((t-HIT1)*22):t>HIT2?.12*Math.exp(-(t-HIT2)*7)*Math.cos((t-HIT2)*22):0);
 // Kamera
 const a=io(t,0,6),b=io(t,L0,6.05),c=io(t,11,13);
 cam.position.set(2.2-1.9*a+1.6*b-.9*c,5.2+.4*b,23.4-1.0*a+.9*b);cam.lookAt(-.33,1.8+.25*b,0);
 r.render(s,cam);ctx.drawImage(gl,0,0);text(t);
}
return {draw,HIT1,HIT2,DUR}}
