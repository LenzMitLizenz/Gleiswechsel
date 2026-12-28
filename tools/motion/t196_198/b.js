// Eingestellt für einen: sieben Hüte, eine Person. Zurückspulen: am Morgen war es einer.
function createFilm(THREE,W,H,canvas){const DUR=13.2,w=world(THREE,W,H,canvas,SO),{M,C,add,person,s}=w;const r={};
const cG=C(G),cW=C(WH),cM=C(MU),cR=C(RA),cI=C(IN),cGr=C(GR),cH=C(HI);
const cS=C(SO),PS=1.25;

const box=(w,h,d,m,x,y,z,p=s)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
// Theke mit Kasse und Scanner
const thM=M(WH,{emissive:WH,emissiveIntensity:.14}),toM=M(G);box(5.7,1.5,1.0,thM,0,.75,1.0);box(5.95,.16,1.25,toM,0,1.58,1.0);
const kaM=M(RA);box(.8,.12,.55,kaM,-1.12,1.72,1.05);const sc=box(.84,.56,.1,kaM,-1.12,2.05,1.0);sc.rotation.x=-.2;const dis=new THREE.Mesh(new THREE.PlaneGeometry(.7,.42),new THREE.MeshBasicMaterial({color:HI}));dis.position.z=.056;sc.add(dis);box(.12,.3,.12,kaM,-1.12,1.83,.97);
// Regal
const reM=M(WH,{emissive:WH,emissiveIntensity:.1}),SY=4.3;for(const y of[2.45,SY])box(6.6,.14,1.1,reM,0,y,-2.4);for(const x of[-3.25,3.25])box(.14,SY+.07,1.0,reM,x,SY/2,-2.4);
const wA=M(IN),wB=M(MU),wC=M(HI);[[-2.75,.7,.8,wA],[-2.0,.6,1.1,wB],[-1.35,.55,.6,wC],[1.35,.6,.9,wB],[2.05,.65,.6,wA],[2.75,.6,1.05,wC]].forEach(([x,w,h,m])=>box(w,h,.6,m,x,2.52+h/2,-2.3));
[[-2.6,.9,1.0,wB],[-1.5,.8,.7,wA],[1.4,.8,.9,wC],[2.5,.9,.7,wB]].forEach(([x,w,h,m])=>box(w,h,.6,m,x,h/2,-2.3));
// Personen: Hauptfigur Himmel, zwei Kolleginnen

const P=person(HI,WH,IN,RA);P.g.scale.setScalar(PS);const kp=[new THREE.Plane(new THREE.Vector3(0,1,0),-.02)];P.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.clippingPlanes=kp;o.material.clipShadows=true}});// was unter den Boden sinkt, ist weg
const K=[-1,1].map(q=>{const p=person(MU,WH,q<0?IN:RA,IN);p.g.scale.setScalar(1.12);p.mood(1);return p});
// Hüte: Ursprung an der Unterkante, H = Höhe bis zum nächsten Hut
const hat=(H,f)=>{const g=new THREE.Group();s.add(g);f(g);return{g,H}};
const cyl=(a,b,h,m,y,g)=>add(new THREE.CylinderGeometry(a,b,h,44),m,0,y,0,g),dome=(rr,sy,m,y,g)=>{const d=add(new THREE.SphereGeometry(rr,40,24,0,Math.PI*2,0,Math.PI/2),m,0,y,0,g);d.scale.y=sy;return d};
const mCap=M(HI,{emissive:HI,emissiveIntensity:.12}),mW=M(WH,{emissive:WH,emissiveIntensity:.12}),mG=M(G),mI=M(IN),mH=M(HI,{emissive:HI,emissiveIntensity:.1}),mMu=M(MU);
const HU=[
 hat(.5,g=>{dome(.66,.85,mCap,0,g);const v=cyl(.52,.52,.08,mCap,.04,g);v.position.z=.5;v.scale.z=.95;add(new THREE.SphereGeometry(.08,16,12),mCap,0,.57,0,g)}),
 hat(.56,g=>{dome(.7,.9,mW,.06,g);cyl(.86,.86,.08,mW,.05,g);const k=box(.2,.14,1.2,mW,0,.62,0,g);k.scale.z=.8}),
 hat(.92,g=>{cyl(.5,.72,.92,mH,.46,g);cyl(.76,.76,.1,mH,.05,g);const b=add(new THREE.TorusGeometry(.66,.035,10,40,Math.PI),mG,0,.12,.0,g);b.rotation.x=.95;b.rotation.z=Math.PI}),
 hat(.46,g=>{cyl(.5,.56,.34,mG,.17,g);const b=box(1.5,.1,1.5,mG,0,.39,0,g);b.rotation.y=Math.PI/4;cyl(.05,.05,.52,mW,.16,g).position.set(.72,.16,.45);const q=add(new THREE.SphereGeometry(.1,14,10),mW,.72,-.12,.45,g);q.scale.y=1.4}),
 hat(.86,g=>{box(1.25,.86,1.0,mMu,0,.43,0,g);box(.24,.88,1.02,mW,0,.43,0,g)}),
 hat(.92,g=>{cyl(.92,.92,.08,mI,.04,g);cyl(.6,.54,.86,mI,.5,g);cyl(.565,.555,.2,mW,.2,g)}),
 hat(1.1,g=>{box(1.15,.1,1.15,mW,0,.05,0,g);cyl(.09,.48,1.05,mH,.6,g);cyl(.235,.335,.26,mW,.58,g)})];

const LA=[-9,.32,.62,.9,1.16,1.4,1.78],FL=.3,AB=[99,8.5,8.4,8.3,8.2,8.1,8.0],FD=.45;
const ZI=[null,['K',0],['K',1],[-2.12,SY+.07],[-.68,SY+.07],[.86,SY+.07],[2.4,SY+.07]];
const PA=[[0,2.58,['Eingestellt','für einen Job.'],G],[2.62,5.2,['Am Morgen:','ein Hut.'],G],[5.25,7.8,['«Kannst du','noch kurz?»'],G],[7.85,10.2,['«Welcher Hut','zuerst?»'],WH],[10.25,13.3,['Frag das heute','deine Teamleitung.'],WH]];
const T0=5.1,tau=t=>t<2.5?1.5+t:t<3.15?mix(4.0,0,io(t,2.5,3.15)):t<T0?0:Math.min(2.6,t-T0);
const sinkAt=u=>{let v=.05;LA.slice(1).forEach((a,i)=>{if(u>a)v+=(i==5?.62:.215)*back((u-a)/.16,2.2)});return v};
function draw(t){const u=tau(t),nt=io(t,7.55,7.85),K2=t>7.7;w.bg.copy(cS).lerp(cG,nt);w.shM.opacity=.2+.25*nt;
 const gt=clamp((t-8.95)/.12);mCap.color.copy(cH).lerp(cGr,gt);mCap.emissive.copy(cH).lerp(cGr,gt);mCap.emissiveIntensity=.12+.2*gt;
 toM.color.copy(cG).lerp(cW,nt);reM.color.copy(cW).lerp(cI,nt);reM.emissiveIntensity=.1*(1-nt);wA.color.copy(cI).lerp(cR,nt);wB.color.copy(cM).lerp(cI,nt);wC.color.copy(cH).lerp(cI,nt);mG.color.copy(cG).lerp(cI,nt*.9);mI.color.copy(cI).lerp(cM,nt);kaM.color.copy(cR).lerp(cM,nt);
 const up=t>8.55?back((t-8.55)/.45,2.4):0,sink=sinkAt(u)*(1-up),ld=clamp(sink/1.2),PZ=-.35;const n=LA.filter(a=>a>0&&u>a).length;
 const j=t>10.6?Math.abs(Math.sin((t-10.6)*5))*.16*(1-io(t,12.4,13)):0;P.g.position.set(.05*wob(t,3)*ld,-sink+j,PZ);
 P.mood(t>8.6?1:n==0?1:n<3?2:0);P.hd.position.y=1.82-.1*ld;const wv=io(t,10.5,10.9);
 [0,1].forEach(i=>{const q=i?1:-1;P.arm[i].scale.y=1+.55*ld;P.arm[i].rotation.set(0,0,q*(.2+(n>0||ld>.3?1:0)*(1-clamp(up))*(2.45+.4*Math.sin(t*17+i*2))+(i?wv*(2.4+.3*Math.sin(t*10)):0)))});
 K.forEach((p,i)=>{const q=i?1:-1,a=io(t,7.6,8.2);p.g.visible=t>7.6;const run=t<8.2&&t>7.6;p.g.position.set(q*mix(6.2,2.08,a),run?Math.abs(Math.sin(t*16))*.1:0,-.55);p.g.rotation.y=-q*.28;const rr=clamp((t-8.05)/.2)*(1-io(t,9.0,9.4));p.arm[0].rotation.set(0,0,-.2-2.5*rr);p.arm[1].rotation.set(0,0,.2+2.5*rr)});
 const HS=1.12,hx=P.g.position.x,hy=-sink+j+(P.hd.position.y+.44)*PS;let y=hy;const amp=(.25+.45*clamp(n/6))*(t<8?1:Math.exp(-(t-8)*4)),slot=[];
 HU.forEach((h,i)=>{const k=i/6,sw=amp*Math.pow(k,1.5)*Math.sin(t*3.6-k*.9)*1.25,ro=Math.pow(k,1.2)*amp*.5*Math.cos(t*3.6-k*.9+1.2);slot.push([hx+sw+(i%2?.05:-.05)*(i?1:0),y,-ro+(i%2?.05:-.06)*(i?1:0)]);y+=h.H*HS});
 let hit=0;LA.slice(1).forEach((a,i)=>hit+=boing(u-a,9,40)*(i==5?1.5:.55));if(K2)hit=0;
 HU.forEach((h,i)=>{const g=h.g,[sx,sy,sr]=slot[i],l=LA[i];g.visible=true;let sc=i==0?1.18:HS;
  if(u<l-FL){g.visible=false;return}
  if(u<l){const k=(u-l+FL)/FL,q=i%2?-1:1;if(i==6){g.position.set(sx+.4*(1-k),sy+7*(1-k*k),PZ);g.rotation.set(0,0,sr+1.2*(1-k))}else{g.position.set(mix(q*5.6,sx,k),mix(sy-1.2,sy,k)+Math.sin(k*Math.PI)*.6,PZ);g.rotation.set(0,0,mix(q*2.6,sr,k))}}
  else if(t<AB[i]){g.position.set(sx,sy+hit*.05*(i/6),PZ);g.rotation.set(0,0,sr)}
  else{const k=clamp((t-AB[i])/FD),e=k*k*(3-2*k),z=ZI[i];let tx,ty,tz;if(z[0]=='K'){const p=K[z[1]];tx=p.g.position.x;ty=p.g.position.y+2.24*1.12+(z[1]?.1:0);tz=-.55}else{tx=z[0];ty=z[1];tz=-2.3;sc=mix(HS,1.0,e)}
   const d=t-AB[i]-FD,b=d>0?Math.exp(-d*9)*Math.abs(Math.sin(d*18))*.14:0;g.position.set(mix(sx,tx,e),mix(sy,ty,e)+Math.sin(k*Math.PI)*.5+b,mix(PZ,tz,e));g.rotation.set(0,0,mix(sr,0,e)+(i%2?1:-1)*Math.PI*2*e)}
  if(i==0)sc*=1+.25*boing(t-8.95,6,22);g.scale.setScalar(sc)});
 const end=io(t,10.1,10.8);w.dust(-1);w.look(mix(mix(26.5,25.5,t<2.5?io(t,.3,2.5):1),30.5,Math.max(end,nt*.35)),mix(4.05,3.3,nt),mix(-.13,.1,clamp(t/7.5)),.12,mix(-10,70,end),[hit*10,hit*26]);w.go();w.rew(t,2.5,3.15,G);w.text(t,PA,10.9)}
return{draw,DUR,fast:t=>t<.7||(t>2.45&&t<3.2)||(t>4.9&&t<7.0)||(t>7.9&&t<9.0)}}
