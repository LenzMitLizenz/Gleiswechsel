// t120 Pause zerlegt. Ein Sandwich geht auf, die Schichten sind Unterbrüche und fliegen weg, übrig bleibt trockenes Brot. Wende: Käse und grüner Salat fallen hinein, es wird gegessen. v2: Brot weiss ab der Wendung.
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
// Sandwich in Schichten. w = Breite, d = Tiefe
const DUR=15,SW=3.5,SD=2.5;
const ta=new THREE.Mesh(new THREE.PlaneGeometry(90,60).rotateX(-Math.PI/2),new THREE.ShadowMaterial({color:'#0B1A2E',opacity:.22}));ta.position.y=-.22;ta.receiveShadow=true;s.add(ta);
function sh(w,d,rad,bite=0){const a=w/2,b=d/2,q=new THREE.Shape();q.moveTo(-a+rad,-b);
 // Biss vorne rechts: drei Bögen
 if(bite){const R=bite;for(let i=0;i<=48;i++){const f=Math.PI-i/48*Math.PI/2,rr=R*(1-.09*Math.pow(Math.abs(Math.sin(i/48*Math.PI*3)),.7));q.lineTo(a+Math.cos(f)*rr,-b+Math.sin(f)*rr)}}
 else{q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad)}
 q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);return q}
function ex(w,h,d,rad,bite=0,v=.08){const g=new THREE.ExtrudeGeometry(sh(w-2*v,d-2*v,rad,bite),{depth:Math.max(.01,h-2*v),bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:4,curveSegments:14});g.rotateX(-Math.PI/2);g.translate(0,v,0);return g}
const tex=(txt,w,h,fs,col,bgc)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.clearRect(0,0,w,h);x.fillStyle=col;x.font=`800 ${fs}px Inter`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(-fs*.03)+'px';x.fillText(txt,w/2,h/2+fs*.04);const T=new THREE.CanvasTexture(q);T.colorSpace=THREE.SRGBColorSpace;T.anisotropy=8;return T};
const S=new THREE.Group();s.add(S);
const plM=M(WH,{roughness:.4,side:THREE.DoubleSide});const pl=add(new THREE.LatheGeometry([[0,0],[1.7,0],[2.0,.06],[2.7,.26],[2.72,.32],[2.0,.14],[0,.1]].map(p=>new THREE.Vector2(...p)),80),plM,0,-.1,0,S);
const trM=M(GR,{emissive:GR,emissiveIntensity:.2});const tr=add(ex(6.0,.12,4.6,.35,0,.05),trM,0,-.21,0,S);
const brM=M(AP,{roughness:.9});const kM=M(WH,{roughness:.9});
function bread(top){const g=new THREE.Group();S.add(g);g.v=[0,1.05,1.65].map(b=>{const q=new THREE.Group();g.add(q);add(ex(SW,.52,SD,.42,b,.13),brM,0,0,0,q);return q});return g}
const b0=bread(0),b1=bread(1);
// Unterbrüche
const LAB=[['Telefon',WH,G],['Kasse 2',IN,WH],['Kurze Frage',MU,G]],H3=.62;
const La=LAB.map(([t,col,tc],i)=>{const g=new THREE.Group();S.add(g);add(ex(SW+.22,H3,SD+.16,.3,0,.1),M(col),0,0,0,g);const p=add(new THREE.PlaneGeometry(3.2,.56),new THREE.MeshBasicMaterial({map:tex(t,1280,224,176,tc),transparent:true}),0,H3/2,SD/2+.095,g);p.castShadow=p.receiveShadow=false;g.lab=p;return g});
// Salat: gewellt
const saM=M(GR,{side:THREE.DoubleSide,roughness:.55,emissive:GR,emissiveIntensity:.42});
function salad(h,ph,bite){const n=260,m=10,pos=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;const ca=Math.cos(a),sa=Math.sin(a),p=5;const rr=1/Math.pow(Math.pow(Math.abs(ca)/(SW/2+.16),p)+Math.pow(Math.abs(sa)/(SD/2+.14),p),1/p);
  for(let j=0;j<=m;j++){const u=j/m,f=Math.pow(u,2.2);let R=rr*(u*.98)+f*.09*Math.sin(a*14+ph);let x=ca*R,z=sa*R;const y=f*h*.34*(Math.sin(a*14+ph+1.2)+.35*Math.sin(a*31+ph))-f*.04;
   if(bite){const cx=SW/2,cz=SD/2,dd=Math.hypot(x-cx,z-cz),q=bite*.93;if(dd<q){const e=q/Math.max(.05,dd);const nx=Math.min(x,cx-(cx-x)*e),nz=Math.min(z,cz-(cz-z)*e);x=nx;z=nz}}
   pos.push(x,y,z);if(i<n&&j<m){const k=i*(m+1)+j;ix.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return g}
const SAL=[0,1.05,1.65].map(b=>{const q=new THREE.Group();S.add(q);[.55,.5,.5].forEach((h,i)=>add(salad(h,i*2.1,b),saM,0,.18+i*.17,0,q));return q});
const kv=[0,1].map(k=>[0,1.05,1.65].map(b=>{const m=add(ex(SW+.1,.24,SD+.08,.2,b,.07),kM,0,0,0,S);return m}));
const PAN=[[0,4.15,['30 Minuten Pause.','Wie viele isst du?'],WH,104,0],[4.25,7.45,['Der Rest gehört','allen anderen.'],G,104],[7.6,10.9,['«Wer übernimmt,','wenn ich esse?»'],G,104],[11.05,15.1,['Frag das heute','dein Team.'],WH,108]];
// v2: Zeit zwischen 2.0 und 4.2 gedehnt, damit Tafel 1 und 2 länger stehen (Lesetempo mit Reserve)
const warp=t=>t<2.2?t:t<4.2?2.2+(t-2.2)*1.55/2:t-.45;
function draw(T){const t=warp(T);
 const lite=io(t,3.75,4.15)*(1-io(t,10.3,10.75));bg.copy(cG).lerp(cP,0).lerp(cL,lite);ta.material.opacity=mix(.55,.2,lite);trM.color.copy(cGr).lerp(cR,io(t,10.3,10.9));trM.emissiveIntensity=.2*(1-io(t,10.3,10.9));
 brM.color.copy(cA).lerp(cW,io(t,6.45,6.95));// v2: Brot wird weiss, bevor Grün kommt
 const op=[1.0,1.35,1.7].map(a=>back((t-a)/.55,1.1)*(t>a?1:0));
 // Schichten
 const by=.02;const gap=.28;
 const full=by+.52;const outT=[4.75,5.35,5.95];// oberste zuerst
 const res=[0,1,2].map(i=>1-io(t,outT[2-i]+.05,outT[2-i]+.45)); // Platz schliesst sich
 let y=full;
 La.forEach((g,i)=>{const e=op[2-i],a=outT[2-i],u=clamp((t-a)/.5);y+=gap*e*res[i];const q=i==1?-1:1;const an=Math.sin(clamp((t-a+.22)/.22)*Math.PI)*(t<a?1:0);
  g.visible=t<a+.5;g.position.set(q*(u*u*7-an*.18),y+u*.35,0);g.rotation.y=q*u*.5;g.rotation.z=0;
  g.lab.material.opacity=1;y+=H3*res[i]});
 // Wende: Salat und Käse fallen hinein
 const T0=7.2,k0=back((t-T0)/.45,1.2)*(t>T0?1:0);
 const lift=Math.sin(clamp((t-6.95)/.75)*Math.PI)*2.0*(t<7.7?1:0);
 const bs=t<8.75?0:t<9.45?1:2;
 const f=(a)=>t>a?Math.pow(1-clamp((t-a)/.26),2)*-0+ (1-Math.pow(clamp((t-a)/.26),2))*3.2:9;
 const sq=(a,w)=>t>a?Math.exp(-(t-a)*7)*Math.sin((t-a)*26)*w:0;
 const hgt=.24+.62+.24;const kk=io(t,7.0,7.3);
 const sl=(a,q)=>q*7*(1-ez((t-a+.0)/.4));
 const u6=clamp((t-6.95)/.7),lf=t<6.95?0:(u6<1?Math.sin(Math.PI*Math.pow(u6,.8))*1.15:0);const tyT=full+hgt*ez(u6*1.6)+lf+(t>7.65?Math.abs(sq(7.65,.16)):0);
 kv[0].forEach((m,b)=>{m.visible=b==bs&&t>6.98;m.position.set(sl(6.98,-1),full,0)});
 SAL.forEach((m,b)=>{m.visible=b==bs&&t>7.1;m.position.set(sl(7.1,1),full+.2,0);m.scale.set(1.03,1+.25*sq(7.65,1),1.03)});
 kv[1].forEach((m,b)=>{m.visible=b==bs&&t>7.0;m.position.set(sl(6.98,-1),tyT-.24,0)});
 const topY=t<6.95?y+gap*op[0]*res[2]*1:0;
 const clap=t>6.4&&t<7?Math.abs(Math.sin((t-6.4)*16))*.12*Math.exp(-(t-6.4)*7):0;
 let ty=t<6.95?topY+clap:mix(full,full+hgt+0,1)+0;
 if(t>=6.95)ty=tyT;
 b1.position.y=ty;b1.rotation.z=.05*Math.sin(t*2)*op[0]*(t<6.4?1:0);
 [b0,b1].forEach((g,n)=>g.v.forEach((q,b)=>q.visible=b==bs));b0.position.y=by;
 const gt=back((t-7.6)/.5,.8)*(t>7.6?1:0);tr.visible=gt>.01;tr.scale.set(Math.max(.01,gt),1,Math.max(.01,gt));
 // Biss-Ruck
 const bj=[8.75,9.45].reduce((a,h)=>a+(t>h?Math.exp(-(t-h)*8)*Math.sin((t-h)*24)*.06:0),0);
 S.rotation.y=mix(mix(-.32,.0,io(t,0,1.6)),0,0)+.05*Math.sin(t*.9)*io(t,1.5,3)*(t<7?1:1)+bj+.22*io(t,7.9,8.7)*-1;S.position.y=.06*Math.abs(Math.sin(t*4.2))*(1-io(t,.7,1.1))-sq(7.65,.05);
 // Kamera
 const cy=mix(mix(mix(.9,1.9,io(t,1.0,2.2)),.7,io(t,5.2,6.6)),1.0,io(t,7.0,7.7)),D=mix(mix(mix(17.2,20.5,io(t,1.0,2.2)),16.2,io(t,5.2,6.6)),19.4,io(t,7.0,7.7)),en=io(t,10.4,11.4);
 const el=mix(.36,.42,io(t,7,8)),dd=D+en*2.4;cam.position.set(0,cy+Math.sin(el)*dd,Math.cos(el)*dd);cam.lookAt(0,cy,0);cam.setViewOffset(W,H,0,mix(-130,70,en),W,H);
 r.render(s,cam);c.drawImage(gl,0,0);text(T,PAN,12.35);
 if(T<4.15){c.globalAlpha=clamp((4.15-T)/.12);c.fillStyle=MU;c.font='500 34px Inter';c.letterSpacing='0px';c.fillText('Beispiel',96,530);c.globalAlpha=1}}
return{draw,DUR}}
