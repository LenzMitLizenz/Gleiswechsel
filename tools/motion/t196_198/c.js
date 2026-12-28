// Tag 1 deiner Ferien: das Haus fällt. Zurückspulen: nur eine Person hielt es.
function createFilm(THREE,W,H,canvas){const DUR=13.6,w=world(THREE,W,H,canvas,AP),{M,C,add,rg,person}=w;
const cA=C(AP),cG=C(G),cW=C(WH),cGr=C(GR),cI=C(IN),cM=C(MU);
const S=1.36,HY=2.5*S,slM=M(G),roM=M(G),waM=M(WH);
const part=(x,y,z,f)=>{const g=new THREE.Group();w.s.add(g);f(g);return{g,h:[x,y,z]}};
const roof=()=>{const q=new THREE.Shape();q.moveTo(-2.05,0);q.lineTo(2.05,0);q.lineTo(0,1.35);q.closePath();const g=new THREE.ExtrudeGeometry(q,{depth:2.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3});g.translate(0,0,-1.15);return g};
const doorM=M(HI),kM=M(SO),kN=M(HI);
// Ruhelage nach dem Fall: x,y,z,rz,ry
const PT=[[part(-1.6,0,0,g=>add(rg(3.2,.55,2.7,.1),slM,0,0,0,g)),[-1.9,0,0,-.05,.12]],[part(1.6,0,0,g=>add(rg(3.2,.55,2.7,.1),slM,0,0,0,g)),[1.75,.02,.1,.12,-.18]],
 [part(0,.55,-.1,g=>{add(rg(3.3,1.6,2,.06),waM,0,0,0,g);add(rg(.72,1.1,.1,.05),doorM,-.85,.02,1,g);for(const x of[.35,1.1])add(rg(.56,.6,.1,.05),M(G),x,.55,1,g)}),[-.35,.5,0,-.24,.1]],
 [part(0,2.15,-.1,g=>add(roof(),roM,0,0,0,g)),[-1.35,2.05,.9,.62,.35]],[part(.95,2.75,-.3,g=>add(new THREE.BoxGeometry(.45,1.1,.45),waM,0,.3,0,g)),[1.7,.25,2.3,1.5,.6]],
 [part(-2.45,.55,.3,g=>add(rg(.95,.85,1,.06),kM,0,0,0,g)),[-3.9,0,1.5,.0,.7]],[part(2.45,.55,.3,g=>add(rg(.8,.7,.85,.06),kN,0,0,0,g)),[2.1,0,2.9,0,-.5]]];
const me=person(HI,WH,RA,RA),o=[person(WH,WH,IN,IN),person(WH,WH,RA,IN)];[me,...o].forEach(p=>p.g.scale.setScalar(S));
const kf=new THREE.Group();w.s.add(kf);add(rg(1.05,1.2,.45,.14),M(SO),0,.12,0,kf);for(const y of[.45,.75,1.05])add(new THREE.BoxGeometry(.95,.035,.03),M(WH),0,y,.235,kf);add(new THREE.TorusGeometry(.2,.05,12,24,Math.PI),M(G),0,1.32,0,kf);for(const x of[-.35,.35])add(new THREE.SphereGeometry(.09,16,12),M(G),x,.08,.05,kf);
const PA=[[0,2.65,['Tag 1','deiner Ferien.'],G],[2.8,5.75,['Nur du kennst','jeden Handgriff.'],G],[5.95,8.35,['Und jetzt','zu dritt.'],WH],[8.4,10.55,['Du gehst.','Nichts kippt.'],WH],[10.65,13.7,['Zeig heute jemandem','einen Handgriff.'],WH]];
const Gv=24,TG=Math.sqrt(2*HY/Gv);// Aufprall
const tau=t=>t<2.65?TG-.2+t:t<3.35?mix(TG+2.45,-.75,io(t,2.65,3.35)):-.75;
const fall=(d,y0,y1,j)=>{if(d<=0)return y0;const tg=Math.sqrt(2*(y0-y1)/Gv);if(d<tg)return y0-.5*Gv*d*d;let e=d-tg,vv=Gv*tg*(.26+.05*(j%3));for(let k=0;k<3;k++){const T=2*vv/Gv;if(e<T)return y1+vv*e-.5*Gv*e*e;e-=T;vv*=.38}return y1};
function draw(t){const u=tau(t),nt=io(t,5.8,6.1),back2=t>5.9;w.bg.copy(cA).lerp(cG,nt);w.shM.opacity=.2+.25*nt;
 const gq=clamp((t-8.95)/.15);slM.color.copy(cG).lerp(cI,nt).lerp(cGr,gq);slM.emissive.copy(cGr);slM.emissiveIntensity=.22*gq;roM.color.copy(cG).lerp(cM,nt);
 const hold=u<=0,settle=back2?1-io(t,6.5,7.2):1,hs=hold?settle:0;
 const th=hold?(.1*Math.sin(t*2.6)+.03*wob(t,9))*hs+boing(t-7.1,6,18)*.05:0,sx=hold?-.35*Math.sin(t*2.6)*hs:0,sg=hold?.12*Math.abs(wob(t,3.2,1))*hs+wob(t,33)*.012*hs:0;
 const hop=back2?.16*Math.sin(Math.PI*clamp((t-9.0)/.35)):0;const ph=clamp(u/TG),d=u-TG;
 PT.forEach(([p,R],j)=>{const[x,y,z]=p.h;if(hold){const c=Math.cos(th),s=Math.sin(th);p.g.position.set(sx+x*c-y*s,HY-sg+hop+x*s+y*c,z);p.g.rotation.set(0,0,th)}
  else{const k=d>0?1-Math.exp(-d*7):0,tl=.3*ph*ph,cx=Math.cos(tl),s=Math.sin(tl);const X0=x*cx-y*s,Y0=HY+x*s+y*cx;const yy=fall(u-(j>1?.035*j:0),Y0,R[1],j);p.g.position.set(mix(X0,R[0],k),Math.max(yy,R[1]),mix(z,R[2],k));p.g.rotation.set(0,mix(0,R[4],k),mix(tl,R[3],k)+boing(d-.12,5,20)*.12*(j%2?1:-1))}});
 // Hauptfigur
 const lv=io(u,-.55,.12),st=io(t,8.45,8.95),off=Math.pow(clamp((t-9.35)/1.15),1.5);let x=sx*.9,z=0,run=0,mood=0,arms=1,sq=sg*.35,jump=0;
 if(!back2){x=mix(sx*.9,3.1,lv);z=2.1*lv*(1-.0);run=lv>0&&lv<1?1:0;arms=1-io(u,-.5,-.25);mood=u>-.1?2:0;jump=d>0?.55*Math.sin(Math.PI*clamp(d/.35)):0;if(u>-.75&&u<0)sq=0;me.g.rotation.y=u>.05?-.55*io(u,.05,.3):1.2*Math.sin(Math.PI*lv)}
 else{x=mix(0,2.6,st)+6.5*off;z=2.1*st;run=(st>0&&st<1)||off>0?1:0;arms=1-io(t,8.45,8.65);mood=t>6.9?1:0;sq=sg*.35;me.g.rotation.y=run?1.1:.0}
 me.g.position.set(x,jump+(run?Math.abs(Math.sin(t*13))*.1:0),z);me.g.scale.set(S*(1+sq*.4),S*(1-sq*.3),S);me.g.visible=x<7;me.mood(mood);me.walk(t,run);
 me.arm.forEach((a,k)=>{const s=k?1:-1;a.scale.y=arms>.5?1.22:1;a.rotation.set(0,0,arms>.5?s*2.8:(mood==2&&d>-.15?s*(2.3+.25*Math.sin(t*24)):s*(.25+(back2&&!k&&off>0?1.9+.4*Math.sin(t*14):0))))});
 const kx=!back2?mix(3.35,4.3,lv):3.55+6.5*off;kf.position.set(kx,(off>0?Math.abs(Math.sin(t*13))*.1:0)+(d>0&&!back2?.4*Math.sin(Math.PI*clamp(d/.3)):0),2.1);kf.rotation.z=d>0&&!back2?-.1*boing(d,4,20):0;kf.visible=kx<7.5&&t<10.6;
 o.forEach((p,i)=>{const q=i?1:-1,a=6.15+i*.12,e=io(t,a,a+.75);p.g.visible=t>a&&back2;const w2=e>0&&e<1?1:0;p.g.position.set(q*mix(7,2.35,e),w2?Math.abs(Math.sin(t*13+i))*.1:0,-.1);p.g.rotation.y=-q*1.1*(w2?1:0);p.walk(t,w2,i);p.mood(1);const r=io(t,a+.55,a+.85);p.arm.forEach((m,k)=>{const s=k?1:-1;m.scale.y=1+.22*r;m.rotation.set(0,0,s*mix(.3,2.8,r))})});
 const hit=back2?0:boing(d,4.5,40);w.dust(back2?-1:d,2.3,0,1.7);
 const end=io(t,10.5,11.1);w.look(mix(mix(35,33.5,t<2.6?io(t,.2,2.5):1),34.5,end),mix(4.1,3.8,nt),mix(-.1,.1,clamp(t/10)),.09,mix(-30,55,end),[hit*26,hit*52]);w.go();w.rew(t,2.65,3.35,G);w.text(t,PA,11.35)}
return{draw,DUR,fast:t=>t<.9||(t>2.6&&t<3.4)||(t>9.3&&t<10.6)}}
