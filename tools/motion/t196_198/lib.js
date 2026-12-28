const G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',HI='#8EC5FF',SO='#FFD166',AP='#FFB38A',WH='#ffffff';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const back=(x,c=1.4)=>{x=clamp(x);return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const wob=(t,f,p=0)=>Math.sin(t*f+p)*.6+Math.sin(t*f*1.7+p*2.3)*.4;
const boing=(d,a=8,w=24)=>d>0?Math.exp(-d*a)*Math.sin(d*w):0;
function world(THREE,W,H,canvas,bg0){
 const gl=document.createElement('canvas');gl.width=W;gl.height=H;
 const r=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.outputColorSpace=THREE.SRGBColorSpace;r.localClippingEnabled=true;
 const s=new THREE.Scene(),bg=new THREE.Color(bg0);s.background=bg;const cam=new THREE.PerspectiveCamera(30,W/H,1,140);
 s.add(new THREE.HemisphereLight(0xffffff,0xa9bcd0,1.75));
 const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(-6,16,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:12,bottom:-9,near:1,far:60});sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;s.add(sun);
 const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.65,...o}),C=x=>new THREE.Color(x);
 const add=(g,m,x,y,z,p=s)=>{const b=new THREE.Mesh(g,m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
 const shM=new THREE.ShadowMaterial({color:G,opacity:.2}),gr=new THREE.Mesh(new THREE.PlaneGeometry(120,80).rotateX(-Math.PI/2),shM);gr.receiveShadow=true;s.add(gr);
 function rg(w,h,d,rad=.1){const v=.045,a=w/2-v,b=h/2-v,q=new THREE.Shape();q.moveTo(-a+rad,-b);q.lineTo(a-rad,-b);q.quadraticCurveTo(a,-b,a,-b+rad);q.lineTo(a,b-rad);q.quadraticCurveTo(a,b,a-rad,b);q.lineTo(-a+rad,b);q.quadraticCurveTo(-a,b,-a,b-rad);q.lineTo(-a,-b+rad);q.quadraticCurveTo(-a,-b,-a+rad,-b);
  const g=new THREE.ExtrudeGeometry(q,{depth:d-2*v,bevelEnabled:true,bevelSize:v,bevelThickness:v,bevelSegments:3,curveSegments:6});g.translate(0,h/2,-d/2+v);return g}
 const kn=M(G);
 function person(body,skin,hair,leg){const g=new THREE.Group(),up=new THREE.Group();s.add(g);g.add(up);const bM=M(body),sM=M(skin,{roughness:.8}),lM=M(leg);
  const legs=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.2,.62,0);g.add(a);add(new THREE.CapsuleGeometry(.15,.32,8,16),lM,0,-.28,0,a);return a});
  add(new THREE.CapsuleGeometry(.42,.55,10,32),bM,0,1.12,0,up);const hd=new THREE.Group();hd.position.set(0,1.82,0);up.add(hd);add(new THREE.SphereGeometry(.4,36,28),sM,0,.3,0,hd);add(new THREE.SphereGeometry(.43,32,22,0,Math.PI*2,0,Math.PI*.42),M(hair),0,.33,-.02,hd);
  const eyes=[-.14,.14].map(q=>add(new THREE.SphereGeometry(.055,14,12),kn,q,.32,.375,hd));
  const sm=add(new THREE.TorusGeometry(.12,.024,10,24,Math.PI),kn,0,.2,.37,hd);const oh=add(new THREE.SphereGeometry(.085,18,14),kn,0,.13,.37,hd);oh.scale.z=.3;
  const arm=[-1,1].map(q=>{const a=new THREE.Group();a.position.set(q*.46,1.5,0);up.add(a);add(new THREE.CapsuleGeometry(.125,.5,8,16),bM,0,-.3,0,a);add(new THREE.SphereGeometry(.135,18,14),sM,0,-.66,0,a);return a});
  // mood: 1 froh, 0 müde, 2 erschrocken
  const mood=m=>{sm.visible=m!=2;oh.visible=m==2;sm.rotation.z=m==1?Math.PI:0;sm.position.y=m==1?.2:.08;eyes.forEach(e=>e.scale.setScalar(m==2?1.55:1))};
  const walk=(t,w,ph=0)=>{const q=Math.sin(t*13+ph)*.8*w;legs[0].rotation.x=q;legs[1].rotation.x=-q};
  return{g,up,hd,arm,legs,bM,lM,mood,walk}}
 const c=canvas.getContext('2d');
 function text(t,P,BT){c.textAlign='left';c.textBaseline='alphabetic';const n=P.length-1;
  P.forEach(([a,b,l,col],i)=>{if(t<a||t>=b)return;let fs=150;c.letterSpacing='0px';const fit=()=>Math.max(...l.map(x=>c.measureText(x).width));c.font=`800 ${fs}px Inter`;fs=Math.min(150,fs*890/(fit()*.955));
   const k=i==0?1:back((t-a)/.3),o=(i==0?1:clamp((t-a)/.12))*(i==n?1:clamp((b-t)/.08));c.globalAlpha=o;c.fillStyle=col;c.font=`800 ${fs}px Inter`;c.letterSpacing=(-fs*.035)+'px';l.forEach((x,j)=>c.fillText(x,92,250+fs*.86+j*fs*1.06+(1-k)*40));c.globalAlpha=1});
  if(t>BT){const k=back((t-BT)/.35),y=1336+(1-k)*30;c.globalAlpha=clamp((t-BT)/.2);c.fillStyle=GR;c.beginPath();c.roundRect(96,y,888,108,18);c.fill();c.fillStyle=G;c.font='800 42px Inter';c.letterSpacing='-1px';c.fillText('Link in der Bio',136,y+69);c.strokeStyle=G;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(876,y+54);c.lineTo(938,y+54);c.moveTo(920,y+36);c.lineTo(938,y+54);c.lineTo(920,y+72);c.stroke();c.globalAlpha=1}}
 function rew(t,a,b,col){if(t<a||t>b)return;c.globalAlpha=.9*Math.min(1,(t-a)/.06,(b-t)/.06);c.fillStyle=col;for(const x of[0,96]){c.beginPath();c.moveTo(452+x,1545);c.lineTo(452+x+88,1493);c.lineTo(452+x+88,1597);c.closePath();c.fill()}c.globalAlpha=1}
 function look(D,cy,az,el,dy,sh=[0,0]){cam.position.set(Math.sin(az)*Math.cos(el)*D,cy+Math.sin(el)*D,Math.cos(az)*Math.cos(el)*D);cam.lookAt(0,cy,0);cam.setViewOffset(W,H,sh[0],dy+sh[1],W,H)}
 const puffs=[...Array(16)].map((_,i)=>{const m=new THREE.MeshStandardMaterial({color:WH,roughness:1,transparent:true});const p=add(new THREE.SphereGeometry(1,20,14),m,0,0,0);p.castShadow=false;p.visible=false;return{p,m,a:(i%2?1:-1)*(1+.6*((i*7)%5)/5),z:((i*3)%5-2)*.7,r:.35+.3*((i*5)%4)/4}});
 const dust=(d,X=1.6,y=0,Z=1)=>puffs.forEach((q,i)=>{q.p.visible=d>0&&d<1.1;if(!q.p.visible)return;const e=1-Math.pow(1-clamp(d/1.1),3);q.p.position.set(q.a*(X+2.4*e),y+q.r*.7+e*.5*(1+i%3*.5),q.z+.8);q.p.scale.setScalar(Z*q.r*(.4+1.3*e)*(1-.9*clamp((d-.35)/.75)));q.m.opacity=.9*(1-clamp((d-.5)/.6))});
 const go=()=>{r.render(s,cam);c.drawImage(gl,0,0)};
 return{s,bg,cam,M,C,add,rg,person,text,rew,look,dust,go,shM,c,THREE}}
