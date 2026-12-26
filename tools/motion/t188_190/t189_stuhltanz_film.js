// Stuhltanz. 20.8 s
const END=20.8,ST1=4.0,GO2=7.6,ST2=13.3,CUT=15.1,RX=10,LOS=3,HERO=5;
function person(col,skin,hair,par=S,style=0){const g=grp(par),b=grp(g,0,.55,0);g.up=b;mesh(cap(.21,.34),mat(col),0,.32,0,b);const h=grp(b,0,.86,0);g.hd=h;mesh(sph(.235,26),mat(skin),0,0,0,h);
 const hm=mat(hair);const k=mesh(new THREE.SphereGeometry(.255,24,14,0,7,0,1.45),hm,0,.02,-.03,h);k.rotation.x=-.3;if(style==1)mesh(sph(.12),hm,0,.25,-.1,h);if(style==2)mesh(rbox(.42,.42,.16,.08),hm,0,-.08,-.17,h);
 for(const s of[-1,1]){mesh(sph(.032,10),flat(NA),s*.085,.0,.222,h,false)}g.mo=mesh(new THREE.TorusGeometry(.05,.013,8,14,Math.PI),mat(NA),0,-.075,.215,h,false);g.mo.rotation.z=Math.PI;
 g.leg=[-1,1].map(s=>{const l=grp(g,s*.1,.55,0);mesh(cap(.075,.32),mat('#26357d'),0,-.24,0,l);mesh(rbox(.14,.1,.26,.04),mat('#fff'),0,-.49,.05,l);return l});g.arm=[-1,1].map(s=>{const a=grp(b,s*.25,.55,0);mesh(cap(.06,.3),mat(col),0,-.2,0,a);mesh(sph(.07,12),mat(skin),0,-.41,0,a);return a});return g}
const pose=(g,o)=>{const {w=0,sit=0,ph=0,happy=1,arms=0,look=0,nod=0}=o;g.leg.forEach((l,i)=>{l.rotation.x=mix(Math.sin(ph+i*Math.PI)*.75*w,-1.45,sit);l.position.z=0});g.arm.forEach((a,i)=>{a.rotation.x=mix(-Math.sin(ph+i*Math.PI)*.7*w,-.5,sit)-arms*2.6;a.rotation.z=(i?1:-1)*(.12+arms*.35)});g.up.position.y=.55+Math.abs(Math.sin(ph))*.07*w;g.hd.rotation.set(nod,look,0);g.mo.rotation.z=happy>0?Math.PI:0;g.mo.position.y=happy>0?-.075:-.1;g.up.rotation.x=w*.08};
function chair(par,x,z,ry,col,s=1){const g=grp(par,x,0,z);g.rotation.y=ry;g.scale.setScalar(s);const m=mat(col);mesh(rbox(.56,.09,.52,.04),m,0,.46,0,g);mesh(rbox(.56,.62,.08,.1),m,0,.82,-.25,g);for(const a of[-.22,.22])for(const b of[-.19,.19])mesh(cyl(.03,.026,.44,10),mat(NA),a,.22,b,g);return g}
const PC=[['#ffc93c','#f2b48c','#3b2a4a',0],['#24ccb6','#b9744f','#2b1b3d',1],['#8ea2ff','#ffd0a8','#c9853a',2],['#ff7a3d','#f2b48c','#2b1b3d',0],['#b08cff','#8d5636','#1f1630',1],['#ffffff','#b9744f','#6a2c1c',2],['#5fd38a','#ffd0a8','#5a1f3d',2],['#ff6f91','#f2b48c','#e8b04a',1]];
const mod=(a,b)=>((a%b)+b)%b,near=(a,b)=>{let d=mod(a-b+Math.PI,2*Math.PI)-Math.PI;return d};
// Runde: wer geht wohin
function round(ids,nc,t0,ts){const n=ids.length,om=1.0,ang=(i,t)=>2*Math.PI*i/n+om*(t-t0);const ch=[...Array(nc).keys()].map(k=>2*Math.PI*k/nc+.2),free=new Set(ch.keys()),to={};const li=ids.indexOf(LOS);
 ids.map((id,i)=>i).filter(i=>i!=li).sort((a,b)=>mod(ang(a,ts)-ang(li,ts),2*Math.PI)-mod(ang(b,ts)-ang(li,ts),2*Math.PI)).forEach((i,q)=>{let best=null,bd=9;for(const k of free){const d=Math.abs(near(ch[k],ang(i,ts)));if(d<bd){bd=d;best=k}}free.delete(best);to[ids[i]]=best});return {ids,ch,ang,to,ts,t0,li}}
const ready=(async()=>{await start('#ffb7cf',40);
 mesh(new THREE.PlaneGeometry(60,40),mat('#ffe1e8'),4,0,0,S).rotation.x=-Math.PI/2;mesh(box(60,12,.4),mat('#ff9dbd'),4,6,-4.6,S);
 mesh(cyl(3.25,3.25,.03,64),mat('#3450ff'),0,.015,0);mesh(cyl(2.95,2.95,.032,64),mat('#5b73ff'),0,.018,0);mesh(cyl(1.75,1.75,.034,64),mat('#3450ff'),0,.02,0);
 // Trennwand mit Tür
 for(const [z,d] of[[-3.2,2.6]])mesh(box(.3,2.7,d),mat('#fff4f7'),5,1.35,z);
 // Grammophon
 const G=grp(S,-1.9,0,-3.3);mesh(cyl(.55,.62,1.0,28),mat('#8a4a2c'),0,.5,0,G);mesh(rbox(1.1,.34,.9,.08),mat('#b2643a'),0,1.17,0,G);O.disc=mesh(cyl(.4,.4,.04,40),mat(NA),0,1.37,.05,G);mesh(cyl(.13,.13,.045,24),mat('#ff7a59'),.0,.003,0,O.disc);mesh(box(.5,.05,.02),mat('#33438f'),.1,.0,.26,O.disc);
 O.horn=grp(G,.25,1.5,-.2);const pr=[];for(let i=0;i<=16;i++){const k=i/16;pr.push(new THREE.Vector2(.06+Math.pow(k,2.6)*.72,k*1.35))}const hn=mesh(new THREE.LatheGeometry(pr,36),mat(YE,{side:2,roughness:.4}),0,0,0,O.horn);O.horn.rotation.set(.95,0,-.25);
 O.nt=[];const nt=k=>new THREE.MeshBasicMaterial({transparent:true,map:tex(128,128,(x)=>{x.fillStyle=k;x.beginPath();x.ellipse(44,96,22,17,-.4,0,7);x.fill();x.fillRect(58,18,9,80);x.beginPath();x.moveTo(58,18);x.quadraticCurveTo(108,30,96,66);x.quadraticCurveTo(92,44,58,42);x.fill()})});const nm=[nt(NA),nt(EN),nt('#ffffff')];for(let i=0;i<9;i++)O.nt.push(mesh(new THREE.PlaneGeometry(.62,.62),nm[i%3],0,0,0,S,false));
 O.R1=round([0,1,2,3,4,5,6,7],7,-.477,ST1);O.R2=round([0,1,2,3,4,6,7],6,GO2-3.67,ST2);
 for(const k of['R1','R2']){const g=O['c'+k]=grp();O[k].ch.forEach((a,i)=>chair(g,Math.sin(a)*1.15,Math.cos(a)*1.15,a,YE))}
 O.pp=PC.map(q=>person(q[0],q[1],q[2],S,q[3]));
 // Nebenan
 const N=grp(S,RX,0,0);mesh(cyl(2.7,2.7,.03,56),mat('#24ccb6'),0,.015,0,N);mesh(cyl(2.4,2.4,.032,56),mat('#4fe0cb'),0,.018,0,N);O.h1=chair(N,-1.45,-.5,.25,'#8ea2ff',.62);O.h2=chair(N,.0,-1.0,0,'#ff7a59',1.0);
 const A=O.sofa=grp(N,1.45,0,-.35);A.rotation.y=-.25;const gm=O.gm=mat('#ffc93c');mesh(rbox(1.15,.42,.95,.14),gm,0,.3,0,A);mesh(rbox(1.2,1.05,.3,.14),gm,0,.75,-.42,A);for(const s of[-1,1])mesh(rbox(.26,.68,.95,.12),gm,s*.58,.42,0,A);
 const L=grp(N,2.5,0,-1.6);L.scale.setScalar(.8);mesh(cyl(.04,.04,2.5,12),mat(NA),0,1.25,0,L);mesh(cyl(.3,.55,.6,28),mat('#fff2c4',{emissive:'#ffdf8a',emissiveIntensity:.6}),0,2.6,0,L);mesh(cyl(.3,.32,.06),mat(NA),0,.03,0,L);
 const P=grp(N,-2.5,0,-1.7);mesh(cyl(.35,.27,.6),mat('#fff'),0,.3,0,P);for(let i=0;i<9;i++){const l=mesh(sph(.2,14),mat('#2fae74'),Math.sin(i*2.4)*.28,.95+i*.14,Math.cos(i*2.4)*.28,P);l.scale.set(.75,1.8,.4);l.rotation.set(rnd(i)-.5,i*2.4,.5)}
 O.cup=grp();mesh(cyl(.09,.075,.15,20),mat('#fff'),0,0,0,O.cup);mesh(new THREE.TorusGeometry(.05,.014,8,14),mat('#fff'),.1,0,0,O.cup);return 1})();
const place=(g,x,y,z,r)=>{g.position.set(x,y,z);g.rotation.set(0,r,0)};
function ring(Q,t,skip){Q.ids.forEach((id,i)=>{if(id===skip)return;const g=O.pp[id],a=Q.ang(i,Math.min(t,Q.ts)),x=Math.sin(a)*2.3,z=Math.cos(a)*2.3,ph=(Math.min(t,Q.ts))*8.6+i;g.scale.set(1,1,1);
 if(t<Q.ts){place(g,x,0,z,a+Math.PI/2);pose(g,{w:1,ph});return}const u=t-Q.ts-.1-rnd(id)*.08;
 if(id===LOS){const k=io(p(u,.05,.55)),b=a-.2*k,r=mix(2.3,2.7,k);const lk=u>1?Math.sin((u-1)*2.6)*.8:0;place(g,Math.sin(b)*r,0,Math.cos(b)*r,mix(a+Math.PI/2+near(0,a+Math.PI/2)*0,(a+Math.PI/2)+near(0,a+Math.PI/2),k));pose(g,{w:k<1&&u>0?1:0,ph:t*16,happy:-1,look:lk,arms:u>.6&&u<1.0?Math.sin((u-.6)/.4*Math.PI)*.45:0});return}
 const c0=Q.ch[Q.to[id]],k=io(p(u,0,.45)),s=io(p(u,.36,.22));let b=a+near(c0,a)*k;const r=mix(mix(2.3,1.72,k),1.2,s);place(g,Math.sin(b)*r,Math.sin(s*Math.PI)*.22-.04*s,Math.cos(b)*r,mix(a+Math.PI/2+near(b-Math.PI/2,a)*0,b,s)+(1-s)*k*.0);pose(g,{w:u>0?(1-s):0,ph:t*17,sit:s,happy:1,nod:s*.0});const sq=u>.58&&u<.85?Math.sin((u-.58)/.27*Math.PI)*.16:0;g.scale.set(1+sq*.6,1-sq,1+sq*.6)})}
const HW=[[GO2+1.7,0,0],[GO2+2.6,3.4,1.5],[GO2+3.3,6.0,1.1],[GO2+3.95,8.35,.45],[GO2+4.45,8.35,.45],[GO2+4.95,9.95,.0],[GO2+5.15,9.95,0],[ST2-.15,11.35,.5],[99,11.35,.5]];
function hero(t){const g=O.pp[HERO],Q=O.R2;g.scale.setScalar(1);O.cup.visible=false;if(t<HW[0][0]){const a=1.35+1.0*(t-GO2);const x=Math.sin(a-.9)*2.75,z=Math.cos(a-.9)*2.75;place(g,x,0,z,a-.9+Math.PI/2);pose(g,{w:1,ph:t*8.6});HW[0][1]=Math.sin(HW[0][0]-GO2+.45)*2.75;HW[0][2]=Math.cos(HW[0][0]-GO2+.45)*2.75;return}
 const s=io(p(t,ST2+.05,.4));if(t<ST2){let i=0;while(t>HW[i+1][0])i++;const A=HW[i],B=HW[i+1],k=(t-A[0])/(B[0]-A[0]),x=mix(A[1],B[1],k),z=mix(A[2],B[2],k),mv=Math.hypot(B[1]-A[1],B[2]-A[2])>.05;const r=mv?Math.atan2(B[1]-A[1],B[2]-A[2]):2.9;g.ry=g.ry??r;place(g,x,0,z,r);pose(g,{w:mv?1:0,ph:t*8.6,nod:mv?0:.35,arms:0});if(i==3){O.h1.rotation.z=Math.sin(k*Math.PI*3)*.12;pose(g,{w:0,nod:.45,look:Math.sin(k*9)*.45,happy:-1})}return}
 place(g,mix(11.35,RX+1.5,s),mix(0,-.02,s)+Math.sin(s*Math.PI)*.25,mix(.5,-.18,s),-.25);const tl=t>CUT?1:0,sip=tl?io(p(t,16.1,.4))*(1-io(p(t,17.2,.4))):0;pose(g,{sit:s,ph:0,w:0,look:tl?-.75*io(p(t,18.0,.35))*(1-io(p(t,19.3,.4))):0,nod:-.18*sip});if(tl){O.cup.visible=true;const a=g.arm[1];a.rotation.set(-1.25-sip*.75,0,-.25*sip);g.updateMatrixWorld(true);const h=a.localToWorld(V(0,-.45,.05));O.cup.position.copy(h).add(V(0,.09,.02))}}
function world(t){const mu=(t<ST1)||(t>=GO2&&t<ST2),r2=t>=GO2;O.cR1.visible=!r2;O.cR2.visible=r2;O.pp[HERO].visible=true;
 if(!r2)ring(O.R1,t);else{ring(O.R2,t,HERO);hero(t)}
 O.disc.rotation.y=t<ST1?t*5:t<GO2?ST1*5:t<ST2?t*5:ST2*5;O.horn.scale.setScalar(mu?1+Math.sin(t*2*Math.PI/.4545)*.035:1);
 O.nt.forEach((n,i)=>{const u=(t*.55+i/9)%1,on=mu||(t>ST1&&t<ST1+.5)||(t>ST2&&t<ST2+.5);n.visible=on;const fall=!mu?(t<GO2?t-ST1:t-ST2):0;n.position.set(-1.4+u*1.7+Math.sin(u*7+i)*.35,2.5+u*1.25-fall*fall*9,-2.6+u*.9);n.scale.setScalar(Math.sin(u*Math.PI)*.95+.05);n.quaternion.copy(C.quaternion);n.rotateZ(Math.sin(t*4+i)*.25)});
 const fr=io(p(t,ST2+.25,.4));O.gm.color.set(YE).lerp(new THREE.Color(GR),fr);
 const A=[0,8.6,12.4,0,1.35,0,40];
 if(t<GO2)fly([[0,...A],[ST1,0,8.2,11.6,0,1.35,0,40],[ST1+.7,0,6.6,10.6,0,1.35,0,40],[GO2,0,5.8,9.9,0,1.3,0,40]],t);
 else if(t<ST2+.0){const g=O.pp[HERO].position,k=io(p(t,GO2+1.5,1.4)),e=io(p(t,GO2+4.6,1.0));const x=mix(g.x,RX+.6,e);cam([mix(0,x,k),mix(8.2,3.9,k),mix(11.8,8.2,k)],[mix(0,x,k),mix(1.35,1.75,k),0],40)}
 else if(t<CUT)cam([-.45,6.4,10.8],[-.45,1.35,0],40);
 else cam([RX+.9-.1*p(t,CUT,5),2.5,7.4-.4*p(t,CUT,5)],[RX+.95,1.2,-.2],40);
 const cx=t>=CUT?RX+1:t>=GO2+2&&t<ST2?O.pp[HERO].position.x:0;sun(cx-4,10,6,cx,0,0,6.5);R.render(S,C)}
function draw(t){world(t);c.globalAlpha=1;c.drawImage(R.domElement,0,0);
 text(t,0,3.85,['Alle warten, bis','die Musik aufhört.'],330,104,NA);text(t,4.9,7.4,['Dann wird','es eng.'],330,120,NA);text(t,7.75,9.9,['Nochmal.'],350,124,NA);text(t,10.15,13.15,['Eine schaut','sich schon um.'],330,112,NA);text(t,15.35,99,['Such, solange','die Musik spielt.'],330,108,NA);button(t,17.0)}
