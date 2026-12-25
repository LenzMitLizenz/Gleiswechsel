import {THREE,W,H,PI,v,cl,ss,mix,eo,eio,back,el,key,rnd,M,F,SPH,CYL,CONE,BOX,rb,mesh,grp,stage,INK,eye,sticker,button,grad,hex,run,person} from './lib.js';
// Der Sitzungsdschungel. Eine Tierdoku: die gute Idee ist scheu, der Laute vertreibt sie, jemand fragt nach.
const {scene,cam,ren,sun,hemi,c,x}=stage(34,10);const HOP=5.55,LOUD=8.55,ROAR=9.05,GONE=10.5,ASK=15.9,OUT=17.35,CTA=18.35;
sun.position.set(-5,13,12);
// ---- leaves: flat, two tones, drawn once per kind
const DS=THREE.DoubleSide,mat=(c)=>new THREE.MeshBasicMaterial({color:c,side:DS});
function half(s){const g=new THREE.Shape();g.moveTo(0,0);g.bezierCurveTo(s*.62,.25,s*.62,1.35,0,2.5);g.lineTo(0,0);return new THREE.ShapeGeometry(g,18)}
function mon(s){const g=new THREE.Shape();g.moveTo(0,0);g.bezierCurveTo(s*.4,-.35,s*1.0,-.1,s*1.05,.45);const n=[[.55,.62],[1.08,.85],[.5,1.02],[.98,1.32],[.4,1.4],[.72,1.78],[.25,1.75]];n.forEach(([a,b],i)=>g.quadraticCurveTo(s*(a+(i%2?-.02:.1)),b-.12,s*a,b));g.lineTo(0,2.25);g.lineTo(0,0);return new THREE.ShapeGeometry(g,10)}
const G1=[half(1),half(-1)],G2=[mon(1),mon(-1)];const leaves=[];
function leaf(p,X,Y,Z,s,rot,col,kind=0,sway=1){const g=grp(p,X,Y,Z),c1=new THREE.Color(col),c2=c1.clone().multiplyScalar(.78);const G=kind?G2:G1;mesh(G[0],mat(c1),g);mesh(G[1],mat(c2),g);const m=mesh(BOX,mat(c1.clone().lerp(new THREE.Color(0xffffff),.35)),g,0,1.1,.01,[.045,2.2,.01]);g.scale.setScalar(s);g.rotation.z=rot;leaves.push({g,rot,sw:sway,i:leaves.length,s});return g}
function palm(p,X,Y,Z,s,rot,col){const g=grp(p,X,Y,Z);for(let i=0;i<9;i++){const u=i/8;for(const q of[-1,1]){const l=grp(g,0,.3+u*2.4,0);mesh(G1[0],mat(col),l,0,0,0,[.42,.52*(1-u*.45),1]);mesh(G1[1],mat(new THREE.Color(col).multiplyScalar(.8)),l,0,0,0,[.42,.52*(1-u*.45),1]);l.rotation.z=q*(1.25-u*.75)}}mesh(BOX,mat(col),g,0,1.4,0,[.06,2.8,.01]);g.scale.setScalar(s);g.rotation.z=rot;leaves.push({g,rot,sw:1,i:leaves.length,s});return g}
// far wall
[[-4.4,2,2.6,.5,0x7a2bbf],[-2.6,3.5,2.7,.15,0x9b35d6],[-.6,4.2,2.9,-.1,0x7a2bbf],[1.6,3.8,2.8,.1,0xa63fe0],[3.8,2.6,2.7,-.4,0x7a2bbf],[-3.4,6.8,2.4,2.7,0x9b35d6],[2.8,7.6,2.6,-2.6,0x8a30c8]].forEach((q,i)=>leaf(scene,q[0]*1.25,q[1]-1,-9+i*.05,q[2],q[3],q[4],i%2));
for(const [X,w,cc] of[[-3.6,.5,0x5a1f9e],[3.1,.62,0x5a1f9e],[.6,.35,0x6a26b3]]){const t=mesh(CYL,M(cc),scene,X,6,-8.2,[w,16,w]);t.castShadow=false}
[[-4.6,.2,2.3,.55,0x0aa58c],[-3.0,1.2,2.2,.2,0x12c7a0],[-1.2,1.7,2.0,.05,0x0aa58c],[.8,1.8,2.1,-.1,0x12c7a0],[2.6,1.3,2.3,-.25,0x0aa58c],[4.5,.4,2.4,-.6,0x12c7a0]].forEach((q,i)=>leaf(scene,q[0],q[1],-5+i*.04,q[2],q[3],q[4],(i+1)%2));
palm(scene,-3.4,3.4,-4.2,1.5,1.0,0x2fd36b);palm(scene,3.6,3.8,-4.1,1.55,-1.05,0x2fd36b);palm(scene,-3.8,6.2,-4.4,1.4,1.75,0x18b77a);palm(scene,3.9,6.8,-4.3,1.45,-1.8,0x18b77a);
const ground=mesh(new THREE.PlaneGeometry(60,30).rotateX(-PI/2),M(0x0b7a68),scene,0,0,0);ground.castShadow=false;
// table: a giant log
const tab=grp(scene,0,1.55,.2);const lg=mesh(CYL,M(0xc9743a),tab,0,0,0,[.62,6.6,.62]);lg.rotation.z=PI/2;mesh(rb(6.7,.16,1.75,.07),M(0xffa45c),tab,0,.62,0);for(const X of[-2.3,2.3])mesh(CYL,M(0x9a4f22),tab,X,-.95,0,[.28,1.5,.28]);for(const s of[-1,1])mesh(CYL,M(0xffc48a),tab,s*3.32,0,0,[.5,.04,.5]).rotation.z=PI/2;
function lap(X,rot,col){const g=grp(tab,X,.71,.2);g.rotation.y=rot;mesh(rb(1.0,.06,.68,.03),M(0xffffff),g,0,.03,0);const s=grp(g,0,.05,.33);s.rotation.x=.28;mesh(rb(1.0,.7,.05,.03),M(col),s,0,.36,0);mesh(SPH,F(0xffffff),s,0,.36,.03,[.1,.1,.02])}lap(-2.05,.35,0xff5fa2);lap(2.05,-.35,0x2a4bff);
// people
const A=person(scene,{coat:0xffc21f,skin:0xb9774a,hair:0x2b1233,legs:0x2b1233,long:1}),B=person(scene,{coat:0x2a6bff,skin:0xffd0a8,hair:0xff7a3d,legs:0x2b1233,stripe:0xffffff});A.g.position.set(-2.05,-.15,-1.45);B.g.position.set(2.1,-.15,-1.5);
// hiding bush
const bush=grp(scene,.15,1.6,-1.0),bl=[];[[-.75,-.1,.95,.75,0x35e06a],[.8,-.1,.95,-.75,0x35e06a],[-.4,.1,1.05,.35,0x18b77a],[.45,.1,1.05,-.35,0x18b77a],[0,.1,1.1,0,0x2fd36b],[-1.0,-.3,.8,1.15,0x18b77a],[1.05,-.3,.8,-1.15,0x18b77a]].forEach((q,i)=>{const l=leaf(bush,q[0]*.8,q[1],i*.03+(i<5?.25:.3),q[2]*.78,q[3],q[4],i%2,.5);bl.push([l,q[3]])});
const dark=mesh(SPH,F(0x07362f),bush,0,.75,-.1,[.95,.95,.2]);
// ---- the good idea
const I=grp(scene),Ib=grp(I);const haloC=document.createElement('canvas');haloC.width=haloC.height=256;{const q=haloC.getContext('2d'),g=q.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'rgba(255,240,150,1)');g.addColorStop(.35,'rgba(255,210,80,.55)');g.addColorStop(1,'rgba(255,190,60,0)');q.fillStyle=g;q.fillRect(0,0,256,256)}const halo=mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(haloC),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),I,0,.6,-.35);
mesh(SPH,M(0xffd21f),Ib,0,.58,0,[.6,.56,.54]);for(let i=0;i<9;i++){const a=-.9+i*.225,q=mesh(CONE,M(0xffd21f),Ib,Math.sin(a)*.5,.58+Math.cos(a)*.5,0,[.1,.24,.1]);q.rotation.z=-a}for(const s of[-1,1]){const e=mesh(SPH,M(0xff8a3d),Ib,s*.42,1.08,-.05,[.15,.3,.08]);e.rotation.z=-s*.5;mesh(SPH,M(0xff8a3d),Ib,s*.24,.06,.12,[.17,.1,.24])}
mesh(CYL,M(0x7a3b1d),Ib,0,1.25,0,[.025,.4,.025]);const bulb=mesh(SPH,F(0xfffbd0),Ib,0,1.52,0,.15);const ie=[-1,1].map(s=>eye(Ib,.2,0xffd21f,s*.22,.68,.4));const im=mesh(new THREE.TorusGeometry(.09,.025,8,18,PI),F(0x0b1437),Ib,0,.42,.54);for(const s of[-1,1])mesh(SPH,F(0xff9a5c),Ib,s*.42,.48,.36,[.09,.06,.03]);
// ---- the loud one
const LO=grp(scene),LB=grp(LO);const PK=M(0xff3f8e),PD=M(0xd6236f);mesh(SPH,PK,LB,1.75,1.75,-1.7,[2.2,2.1,1.6]);mesh(SPH,M(0xffa0c8),LB,.6,1.1,.35,[1.35,1.2,.75]);
const jaw=grp(LB,.35,2.75,-.5),hv=(a,b)=>new THREE.SphereGeometry(1,44,20,0,PI*2,a,b);const low=grp(jaw),upp=grp(jaw);
mesh(hv(PI/2,PI/2),PK,low,0,0,1.0,[1.75,.95,1.6]);mesh(new THREE.CircleGeometry(1,44).rotateX(-PI/2),F(0x4a0a35),low,0,.0,1.0,[1.68,1,1.53]);mesh(SPH,M(0xff8a5c),low,0,.02,1.25,[1.0,.2,1.05]);
mesh(hv(0,PI/2),PK,upp,0,0,1.0,[1.75,1.0,1.6]);mesh(new THREE.CircleGeometry(1,44).rotateX(PI/2),F(0x6b1048),upp,0,0,1.0,[1.68,1,1.53]);for(const s of[-1,1]){mesh(SPH,PD,upp,s*.5,.72,2.1,[.2,.13,.14]);mesh(rb(.42,.42,.2,.08),M(0xffffff),low,s*.85,.16,2.1);mesh(rb(.36,.34,.2,.07),M(0xffffff),upp,s*.4,-.12,2.42)}
const le=[-1,1].map(s=>{const g=grp(upp,s*.72,.98,.55);mesh(SPH,PK,g,0,0,-.05,.46);return eye(g,.36,0xff3f8e,0,.1,.22)});for(const s of[-1,1])mesh(SPH,PD,upp,s*1.3,1.0,-.1,[.3,.4,.15]);
// flowers for the finale, fireflies
const fw=[],FC=[0xff5fa2,0xffffff,0xff8a3d,0xffd257,0x8fe3ff];for(let i=0;i<44;i++){const s=i%2?1:-1,g=grp(scene,s*(1.3+rnd(i)*2.4),.4+rnd(i+9)*8.6,-3.2+rnd(i+4)*1.6);for(let k=0;k<6;k++)mesh(SPH,F(FC[i%5]),g,Math.cos(k*1.047)*.26,Math.sin(k*1.047)*.26,0,[.17,.17,.06]);mesh(SPH,F(i%5==3?0xff8a3d:0xffd257),g,0,0,.06,.14);fw.push([g,rnd(i+60)])}
const ff=[];for(let i=0;i<26;i++)ff.push(mesh(SPH,F(0xfff3a0),scene,0,0,0,.05));
// front curtain
const FR=[[-3.3,-1.2,2.0,.35,0x0b8f86,0],[-2.5,-1.8,1.9,-.05,0x0fae9c,1],[3.3,-1.2,2.0,-.35,0x0b8f86,1],[2.5,-1.9,1.9,.05,0x0fae9c,0],[-3.6,8.6,1.9,-2.2,0x0b8f86,1],[3.6,8.8,1.9,2.2,0x0fae9c,0],[-.9,-2.2,1.75,.2,0x0b8f86,1],[1.0,-2.3,1.7,-.2,0x13b9a4,0]].map((q,i)=>leaf(scene,q[0],q[1],5.2+i*.05,q[2],q[3],q[4],q[5],.6));const FX=FR.map(g=>g.position.x);
function draw(t){const loud=t>LOUD,fin=ss(OUT,OUT+.7,t),sad=ss(ROAR+.2,GONE+.2,t)*(1-ss(14.8,16.4,t)),roar=t>ROAR&&t<GONE?ss(ROAR,ROAR+.15,t)*(1-ss(GONE-.2,GONE,t)):0;
 grad(x,[[0,hex(hex('#FF5FA2','#5A2BB8',sad),'#FF7AB8',fin)],[.45,hex(hex('#FF9A3D','#A63FC8',sad),'#FFC83D',fin)],[1,hex('#FFD257','#D66BD0',sad)]]);
 const wind=roar*1.0;leaves.forEach(o=>{o.g.rotation.z=o.rot+Math.sin(t*1.3+o.i*1.7)*.035*o.sw+wind*(.10*Math.sin(t*38+o.i)-.16*Math.sign(1))*o.sw});
 // curtain opens at the start, slightly closes again as frame
 const op=eio((t+.35)/2.6);FR.forEach((g,i)=>{g.position.x=mix(FX[i]*.38,FX[i]*(i>5?2.3:1.08),op);g.position.y+=0});
 // table shakes with steps
 const st=[LOUD-.55,LOUD-.2,LOUD+.15].reduce((a,q)=>a+el(t,q,34,7)*.09,0);tab.position.y=1.55+st*.6;
 // idea path
 const flee=eio((t-ROAR-.12)/.42);let ix,iy,iz,ry=0,sq=0;const hop=(u,n)=>Math.abs(Math.sin(u*PI*n));
 if(t<HOP){const pk=ss(3.55,4.25,t);ix=.15;iy=1.35+.95*back(pk);iz=-1.05}
 else if(t<ROAR+.12){const u=cl((t-HOP)/.55),w=cl((t-HOP-.8)/1.0);ix=mix(.15,-.12,u)+mix(0,-.55,ss(0,1,w));iy=mix(2.3,2.26,u)+Math.sin(PI*u)*1.0+hop(w,3)*.22*(w<1&&w>0?1:0);iz=mix(-1.05,.55,u);sq=el(t,HOP+.55,22,7)*.22}
 else if(t<OUT){ix=mix(-.67,.15,flee);iy=mix(2.26,1.05,flee)+Math.sin(PI*flee)*.9;iz=mix(.55,-1.05,flee);const p2=ss(16.35,16.8,t);iy=mix(iy,2.25,p2)}
 else{const u=cl((t-OUT)/.6);ix=mix(.15,0,u);iy=mix(2.25,2.26,u)+Math.sin(PI*u)*1.8+(t>OUT+.6?Math.abs(Math.sin((t-OUT-.6)*5.2))*.35:0);iz=mix(-1.05,.6,u);sq=el(t,OUT+.6,22,7)*.2}
 const gs=t<OUT?1:mix(1,1.55,back((t-OUT)/.7));I.position.set(ix,iy,iz);Ib.scale.set(gs*(1+sq*.6),gs*(1-sq),gs*(1+sq*.6));Ib.rotation.z=t>HOP&&t<LOUD?Math.sin(t*9)*.05:0;I.visible=!(t>ROAR+.62&&t<16.3);
 halo.scale.setScalar((t<OUT?2.9:mix(2.9,5.6,fin))*(1+.06*Math.sin(t*7)));halo.material.opacity=t<3.5?0:1-.35*fin;halo.position.y=.6*gs;halo.position.z=-.35-3*fin;bulb.scale.setScalar(.15*(1+.15*Math.sin(t*9)));
 const scare=loud&&t<OUT-.6;ie.forEach((q,i)=>q(key(t,[[0,0],[4.3,-.9],[4.8,.9],[5.4,0],[6.6,-.9],[7.2,.9],[7.9,.4],[8.5,1],[16.3,-.9],[17.2,-.5],[17.7,0]]),scare?.9:t>16&&t<17.3?.3:.05,(t%2.3)<.09?0:scare?1.2:1.05,0,fin*.7));im.rotation.z=scare?0:PI;im.position.y=scare?.36:.44;
 bl.forEach(([l,r],i)=>{const part=ss(15.0,15.8,t)*(1-ss(19,19.5,t)*0);l.rotation.z+=Math.sign(r||(.01))*part*.42+(t>3.2&&t<4.2?Math.sin(t*30+i)*.05:0)+(t>16.2&&t<16.7?Math.sin(t*34+i)*.05:0)});dark.visible=true;
 // the loud one
 const inn=back(cl((t-LOUD+.25)/.65)),lx=mix(7.5,1.62,inn)+ss(GONE+.3,12.4,t)*1.75;LO.position.set(lx,-.1+st*1.4+Math.abs(Math.sin(t*8))*.0,.9);LO.visible=t>LOUD-.3;LO.rotation.y=-.34;LB.scale.set(1.04,1.04+el(t,LOUD+.35,18,6)*.09,1.04);const mo=roar*(.92+.14*Math.sin(t*46))+ (t>LOUD&&t<ROAR?.08:0);upp.rotation.x=-mo*.6;low.rotation.x=mo*.34;LB.rotation.z=roar*.03*Math.sin(t*52);
 const calm=t>GONE+.3;le.forEach((q,i)=>q(calm?(t>15.4?-1:.0):-.7,calm?0:-.2,roar>.2?.35:calm?((t%3.1)<.1?0:.95):.9,(i?-1:1)*(calm?0:.35),fin*.6));
 // people
 const lean=ss(14.0,15.2,t);A.g.position.x=mix(-2.05,-1.35,lean);A.set({hl:v(-.72,2.35,1.0),hr:lean>.02?v(mix(.72,1.0,lean),mix(2.35,2.75,lean),mix(1.0,.75,lean)):v(.72,2.35,1.0+Math.sin(t*13)*.04*(t<8?1:0)),turn:key(t,[[0,.15],[8.3,.15],[8.7,1.0],[10.6,1.0],[12,.2],[13.3,.5],[14.2,.75],[17.4,.8],[18.0,.55]]),nod:key(t,[[0,.28],[8.3,.28],[8.7,0],[12,0],[14,.1],[15,.24],[17.6,.0]]),tilt:-lean*.16,ht:lean*-.12,up:key(t,[[0,0],[8.5,0],[8.8,.12],[11,.05],[15,.08]]),oh:roar>.3?.7:t>ASK&&t<17.7?.25+.5*Math.abs(Math.sin(t*11)):0,mouth:key(t,[[0,.15],[8.5,.1],[11,-.6],[13,-.3],[14.2,.7],[17.6,1.3]]),y:t>OUT+.4?Math.abs(Math.sin(t*6))*.14:0,blink:(t%2.7)<.1?.1:1});
 B.set({hl:v(-.72,2.35,1.0+Math.sin(t*14)*.04*(t<8?1:0)),hr:v(.72,2.35,1.0),turn:key(t,[[0,-.15],[8.2,-.15],[8.6,.9],[9.2,.2],[12,-.2],[15.8,-.2],[16.2,-.8],[18,-.7]]),nod:key(t,[[0,.28],[8.2,.28],[8.6,0],[15.8,.1],[16.2,0]]),oh:roar>.3?.9:0,mouth:key(t,[[0,.1],[8.5,0],[11,-.5],[16,.4],[17.5,1.2]]),up:key(t,[[0,0],[8.4,0],[8.7,.12],[11,0],[17,.08]]),y:t>OUT+.4?Math.abs(Math.sin(t*6+1))*.14:0,tilt:-roar*.12,blink:(t%3.3)<.1?.1:1});B.g.position.x=2.1-ss(LOUD-.1,LOUD+.3,t)*.65;B.g.position.z=-1.5-ss(LOUD-.1,LOUD+.3,t)*.6;
 fw.forEach(([g,d],i)=>{const s=back(cl((t-OUT-.05-d*.75)/.4));g.visible=s>.01;g.scale.setScalar(Math.max(.01,s*(.9+d*.5)));g.rotation.z=t*.4+i});
 ff.forEach((m,i)=>{const a=t*.4+i*2.1;m.position.set(Math.sin(a+i)*2.7,1.5+rnd(i)*7+Math.sin(a*1.7)*.4,-2+rnd(i+3)*4.5);m.visible=Math.sin(t*2.4+i*1.9)>-.2&&(roar<.1)});
 hemi.intensity=1.5-sad*.45;sun.intensity=2.4-sad*.7;
 const shk=roar*.07,z=key(t,[[0,21],[2.6,17.5],[4.0,12.6],[5.3,12.2],[7.6,14],[8.5,16.2],[10.4,17.2],[11.7,13.6],[14,14],[15.8,12],[17.3,12.4],[18.1,17.2],[21,16.6]]);
 cam.position.set(key(t,[[0,-.6],[4,.15],[8,0],[11.6,.1],[15.8,-.35],[18.1,0]])+Math.sin(t*61)*shk,4.1+Math.cos(t*57)*shk,z);cam.lookAt(key(t,[[0,0],[4,.1],[7.6,-.15],[8.7,.25],[11.6,.1],[15.8,-.35],[18.1,0]]),key(t,[[0,3.9],[4,3.45],[8,3.7],[9,4.0],[11.6,3.6],[15.8,3.7],[18.1,3.55]]),0);
 ren.render(scene,cam);x.drawImage(ren.domElement,0,0);
 // binocular vignette of the film crew
 const vg=(1-ss(6.0,6.5,t))*ss(2.6,3.4,t);if(vg>.01){x.save();x.globalAlpha=vg;x.strokeStyle='#fff';x.lineWidth=9;x.lineCap='round';const p=[[70,640,1,1],[1010,640,-1,1],[70,1420,1,-1],[1010,1420,-1,-1]];p.forEach(([a,b,s,q])=>{x.beginPath();x.moveTo(a+s*90,b);x.lineTo(a,b);x.lineTo(a,b+q*90);x.stroke()});if(Math.floor(t*2)%2==0){x.fillStyle='#FF3F8E';x.beginPath();x.arc(120,1380,17,0,7);x.fill()}x.fillStyle='#fff';x.font='800 40px P';x.letterSpacing='0px';x.textAlign='left';x.fillText('REC',150,1394);x.restore()}
 // the noise
 if(roar>.02){x.save();x.textAlign='center';for(let i=0;i<9;i++){const u=((t-ROAR)*1.5+i/9*1.5)%1.5/1.5;if(t-ROAR<(i%9)*.09)continue;const an=PI*(1.08+.62*rnd(i+4)),R=140+u*980;x.save();x.translate(690+Math.cos(an)*R,1000+Math.sin(an)*R*.95);x.rotate((rnd(i+8)-.5)*.7);x.globalAlpha=roar*Math.min(1,(1-u)*2.2);x.font=`800 ${70+u*170}px P`;x.letterSpacing='-5px';x.fillStyle=['#fff','#FFD257','#FF9ACB'][i%3];x.strokeStyle='#4A0A35';x.lineWidth=16;x.lineJoin='round';x.strokeText('BLA',0,0);x.fillText('BLA',0,0);x.restore()}x.restore()}
 sticker(x,t,{a:-1,b:3.45,l:['Expedition','in die Sitzung'],Y:270,fs:140,bg:['#FFD257','#fff']});
 sticker(x,t,{a:4.0,b:7.6,l:['Die gute Idee'],Y:270,fs:132,bg:'#fff'});sticker(x,t,{a:4.45,b:7.6,l:['sehr scheu'],Y:440,fs:88,bg:'#0FAE9C',fg:'#fff',rot:.03});
 sticker(x,t,{a:LOUD+.05,b:ROAR+.05,l:['Der Laute'],Y:270,fs:150,bg:'#FF3F8E',fg:'#fff'});
 sticker(x,t,{a:GONE+.12,b:12.2,l:['Weg.'],Y:270,fs:190,bg:'#fff'});
 sticker(x,t,{a:12.5,b:15.6,l:['Dann passiert','etwas Seltenes'],Y:270,fs:122,bg:['#fff','#FFD257']});
 if(t>=ASK&&t<CTA-.25){const k=back((t-ASK)/.32);x.save();x.translate(330,640);x.scale(k,k);x.translate(-330,-640);x.fillStyle='#fff';x.beginPath();x.roundRect(84,270,912,318,64);x.fill();x.beginPath();x.moveTo(250,570);x.lineTo(300,690);x.lineTo(400,570);x.fill();x.fillStyle=INK;x.font='800 112px P';x.letterSpacing='-4.5px';x.textAlign='left';x.fillText('«Was wolltest',134,412);x.fillText('du sagen?»',134,532);x.restore()}
 sticker(x,t,{a:CTA,l:['Frag das heute','jemanden.'],Y:270,fs:140,bg:['#fff','#FFD257'],rot:-.015});button(x,t,CTA+.7,1330)}
run(draw,c);
