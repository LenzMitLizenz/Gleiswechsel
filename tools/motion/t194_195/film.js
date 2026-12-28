const N='#0B1A2E',W='#FFFFFF',H='#EEF2F6',B='#A9BCD0',G='#39E06A',S='#4D5F78',T='#33465F',P='#24364F',A='#FFB38A';
const DUR=13.4;let c;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pr=(t,a,d)=>cl((t-a)/d),out=x=>1-(1-x)**3,io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,back=x=>{const k=1.9;return 1+(k+1)*(x-1)**3+k*(x-1)**2},mix=(a,b,x)=>a+(b-a)*x;
const R=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const O=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill()};
const L=(pts,f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
const F=(z,w=800)=>c.font=`${w} ${z}px ${z>70?'"Inter Display"':'Inter'}`;
function X(s,x,y,z,f,al='left',w=800){F(z,w);c.letterSpacing=(-.03*z)+'px';c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=f;c.fillText(s,x,y)}
const at=(x,y,s,r,fn)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);fn();c.restore()};
const fade=(a,fn)=>{c.save();c.globalAlpha*=cl(a);fn();c.restore()};
function hook(l1,l2,col){X(l1,96,352,94,col);X(l2,96,456,94,col)}
function bubble(s,x,y,bg,fg,tx,k=1,z=52){if(k<=0)return;F(z,800);c.letterSpacing=(-.03*z)+'px';const w=c.measureText(s).width+76;at(x,y,k,0,()=>{const l=tx>0?-w+90:-90;c.fillStyle=bg;c.beginPath();c.roundRect(l,-150,w,112,30);c.fill();c.beginPath();c.moveTo(-22,-46);c.lineTo(24,-46);c.lineTo(0,0);c.fill();X(s,l+38,-76,z,fg)})}
// Figur: Kopf bei (x,y)
function kopf(x,y,s,o){at(x,y,s,o.r||0,()=>{R(-150,120,300,1200,90,o.body);R(-34,70,68,90,20,o.skin);O(0,0,104,o.skin);
 c.fillStyle=o.hair;c.beginPath();if(o.lang){c.arc(0,-8,114,Math.PI,0);c.lineTo(114,96);c.quadraticCurveTo(84,110,78,40);c.quadraticCurveTo(60,-46,-30,-52);c.quadraticCurveTo(-80,-40,-80,50);c.quadraticCurveTo(-90,110,-114,96);c.closePath()}else{c.arc(0,-8,108,Math.PI*1.02,-.06);c.quadraticCurveTo(40,-62,-104,-26);c.closePath()}c.fill();
 const l=o.look||0;[-36,40].forEach(e=>{if(o.blink)L([[e-14,8],[e+14,8]],N,7);else O(e+l*13,6+(o.ly||0)*8,11,N)});
 const m=o.mund||0;c.strokeStyle=N;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(-28+l*8,52);c.quadraticCurveTo(l*8,52+m*26,28+l*8,52);c.stroke()})}
function punkte(t,y,on,off){for(let i=0;i<5;i++){const k=pr(t,2.8+i,.25);O(150+i*92,y,26,off);if(k>0)O(150+i*92,y,26*back(k),on)}}
const blink=t=>((t+2)%2.7)<.12;
const logo=new Image();
function schluss(t,z1,z2){const k=out(pr(t,9.5,.45));if(k<=0)return;c.save();c.beginPath();c.rect(0,1920*(1-k),1080,1920);c.clip();R(0,0,1080,1920,0,N);
 const a=out(pr(t,9.8,.4)),b=out(pr(t,10.35,.4)),d=out(pr(t,11.1,.4));
 fade(a,()=>{X('Zahl sagen.',96,470,124,W)});fade(b,()=>{X('Fünf Sekunden',96,606,124,W);X('nichts.',96,738,124,W)});
 for(let i=0;i<5;i++)O(122+i*92,850,26,pr(t,10.4+i*.14,.1)>0?G:P);
 fade(d,()=>{X('Heute Abend einmal laut üben.',96,1000,50,W,'left',700);X(z1,96,1190,42,B,'left',500);X(z2,96,1248,42,B,'left',500);if(logo.complete&&logo.width)c.drawImage(logo,96,1322,96,96);X('Gleiswechsel',216,1386,44,W)});c.restore()}
const bubbleMid=(x,k)=>at(560,1385,back(k),0,()=>{F(56,800);c.letterSpacing='-1.7px';const w=c.measureText(x).width+80;R(-w/2,-74,w,112,30,W);X(x,0,0,56,N,'center')});
const beispiel=(f)=>X('Zahl als Beispiel',96,1440,28,f,'left',500);
// V1: Die Zahl steht im Raum
function block(s,x,y,z,f,side,sc,rot){at(x,y,sc,rot,()=>{F(z,900);c.letterSpacing=(-.04*z)+'px';c.textAlign='center';for(let i=30;i>0;i-=2){c.fillStyle=side;c.fillText(s,i,-i*.55)}c.fillStyle=f;c.fillText(s,0,0)})}
function v1(t){const im=t>.42?Math.exp(-(t-.42)*7)*Math.sin((t-.42)*50)*20:0;c.save();c.translate(0,im);R(0,-40,1080,1300,0,H);R(0,1240,1080,760,0,B);R(0,1228,1080,18,0,W);
 R(96,620,250,300,10,W);R(108,632,226,276,6,B);L([[221,632],[221,908]],W,12);R(800,540,190,700,8,W);R(816,556,158,684,4,S);O(948,910,12,H);
 const sek=t-2.8,ruhe=t>7.8,s=cl(Math.floor(sek),-1,4);
 const drang=t>3&&t<6.6?Math.max(0,Math.sin((t-3)*Math.PI/1.2)):0; // sie will die Zahl zurückziehen
 const px=540-drang*70,sc=1-drang*.17+(ruhe?.1*back(pr(t,7.8,.35)):0);
 const fall=pr(t,0,.42);const y=mix(800,1440,fall*fall);c.fillStyle='rgba(11,26,46,.16)';c.beginPath();c.ellipse(px+12,1450,330*fall*sc,26,0,0,7);c.fill();
 kopf(880,985,1.05,{skin:B,body:S,hair:T,look:t<.42?0:-1,ly:t<.42?-1:.2,blink:blink(t+1),mund:ruhe?.7:-.05,r:ruhe?-.05:0});
 kopf(190,1000,1.05,{skin:A,body:N,hair:N,lang:1,look:t>.42?1:0,ly:t<.42?-1:.2,blink:blink(t),mund:ruhe?1:t>6.7?.15:-.5,r:drang*-.09});
 block('+300',px,y,310,ruhe?G:W,N,sc,drang*-.05);
 if(drang>.03){L([[270,1290],[px-285*sc,1345]],A,38)}
 c.restore();hook('Deine Zahl steht','im Raum. Und jetzt?',N);
 if(t>2.6&&t<7.8)punkte(t,548,N,B);
 const zs=[[3.05,'Oder 200?'],[4.25,'Oder nächstes Jahr?'],[5.45,'Vergiss es!']];zs.forEach(([a,x])=>{const k=back(pr(t,a,.25))*(1-pr(t,a+.98,.16));bubble(x,190,870,W,S,-1,k,48)});
 bubble('Okay. Warum 300?',870,850,N,W,1,back(pr(t,7.9,.3)),56);if(t<9.5)X('Zahl als Beispiel',96,1560,28,N,'left',500)}
// V2: Vier Wörter
function v2(t){R(0,0,1080,1920,0,N);const w=['Aber','ich','bin','flexibel.'],rew=pr(t,3.9,.8),v=[300,220,150,90,40];
 const ts=[.35,1.05,1.75,2.45];let n=ts.filter(a=>t>a+.22).length;if(rew>0)n=Math.max(0,Math.round(4*(1-rew)));
 const ruhe=t>8.6,hit=ts.reduce((q,a)=>q+(t>a+.22?Math.exp(-(t-a-.22)*8):0),0)*(rew>0?0:1);
 const sw=Math.sin(t*2.1)*.02+Math.sin((t)*24)*hit*.05;
 const pos=[[110,1330,-.05],[350,1345,.04],[520,1325,-.03],[690,1340,.05]];
 w.forEach((x,i)=>{const a=pr(t,ts[i],.24);if(a<=0||rew>=1)return;const q=io(cl(rew*1.6-(3-i)*.2)),y=mix(mix(rew>0?1330:1190,pos[i][1],a*a),700,q);fade(1-q*.6,()=>at(pos[i][0],y,1,pos[i][2]*a,()=>{F(74,800);c.letterSpacing='-2px';const m=c.measureText(x).width;R(-24,-78,m+48,108,20,B);X(x,0,0,74,N)}))});
 at(560,610,1,sw,()=>{L([[0,-90],[0,70]],B,8);const sc=(1-n*.045)*(ruhe?1+.05*back(pr(t,8.6,.3)):1);at(0,60,sc,0,()=>{c.fillStyle=ruhe?G:W;c.beginPath();c.moveTo(-110,0);c.lineTo(110,0);c.lineTo(390,150);c.lineTo(390,560);c.arcTo(390,600,350,600,40);c.lineTo(-350,600);c.arcTo(-390,600,-390,560,40);c.lineTo(-390,150);c.closePath();c.fill();O(0,70,28,N);X('+'+v[n],0,390,225,N,'center',900);X('Franken im Monat',0,500,48,ruhe?N:S,'center',700)})});
 if(t<3.9)hook('Vier Wörter, die','Lohn kosten können.',W);else hook('Nochmals.',t>4.9?'Diesmal: still.':'',W);
 if(ruhe)bubbleMid('Okay. Warum 300?',pr(t,8.65,.3));else if(t>4.7)at(0,0,1,0,()=>{for(let i=0;i<5;i++){const k=pr(t,5+i*.72,.22);O(376+i*92,1345,26,P);if(k>0)O(376+i*92,1345,26*back(k),W)}});
 if(t<9.5)X('Zahl als Beispiel',96,1530,28,B,'left',500)}
// V3: Werkstatt
function mutter(x,y,r,a){at(x,y,1,a,()=>{c.fillStyle=W;c.beginPath();for(let i=0;i<6;i++)c.lineTo(Math.cos(i*Math.PI/3)*r,Math.sin(i*Math.PI/3)*r);c.closePath();c.fill();c.strokeStyle=N;c.lineWidth=7;c.stroke();O(0,0,r*.48,T);c.beginPath();c.arc(0,0,r*.48,0,7);c.stroke()})}
function v3(t){R(0,0,1080,1920,0,H);R(0,520,1080,760,0,B);for(let y=560;y<1240;y+=52)for(let x=40;x<1080;x+=52)O(x,y,4,S);
 // Werkzeuge
 at(120,570,.75,0,()=>{R(-13,0,26,220,12,S);c.lineWidth=22;c.strokeStyle=S;c.beginPath();c.arc(0,-6,34,.75*Math.PI+1.57,.25*Math.PI+1.57+6.28-1.57);c.stroke()});
 at(235,560,.75,0,()=>{R(-14,50,28,210,10,T);R(-66,0,132,62,10,N)});at(340,562,.75,0,()=>{R(-24,0,48,110,16,N);R(-8,105,16,130,4,S)});
 // Uhr
 at(870,658,.78,0,()=>{c.translate(-800,-700);O(800,700,150,N);O(800,700,130,W);for(let i=0;i<12;i++){const a=i*Math.PI/6;L([[800+Math.sin(a)*108,700-Math.cos(a)*108],[800+Math.sin(a)*118,700-Math.cos(a)*118]],N,7)}
 const h=(16+50/60)*Math.PI/6,m=50*Math.PI/30;L([[800,700],[800+Math.sin(h)*62,700-Math.cos(h)*62]],N,15);L([[800,700],[800+Math.sin(m)*98,700-Math.cos(m)*98]],N,10);
 const se=Math.floor(t)+back(cl((t%1)/.16)),sa=(se+4)*Math.PI/30;L([[800-Math.sin(sa)*20,700+Math.cos(sa)*20],[800+Math.sin(sa)*110,700-Math.cos(sa)*110]],S,5);O(800,700,11,N);});
 const ruhe=t>7.8,roll=pr(t,.1,7.6),x=mix(312,780,roll),r=64;
 kopf(870,1010,1.02,{skin:B,body:S,hair:T,look:ruhe?-1:-.8,ly:ruhe?0:1,blink:blink(t+1.2),mund:ruhe?.8:-.05});
 kopf(200,1030,1.02,{skin:A,body:N,hair:N,look:ruhe?1:.8,ly:ruhe?0:1,blink:blink(t),mund:ruhe?1:-.15});
 R(0,1290,1080,46,0,W);R(0,1336,1080,600,0,T);R(90,1500,420,230,14,P);R(570,1500,420,230,14,P);R(240,1590,120,22,11,B);R(720,1590,120,22,11,B);
 // Hand des Chefs
 const ha=out(pr(t,7.35,.3));mutter(x,1290-r*.87,r,(x-312)/r);
 L([[205,1230],[262,1262]],A,44);L([[mix(1000,960,ha),1250],[mix(960,852,ha),mix(1262,1236,ha)]],B,46);
 if(t>7.7)O(x,1290-r*.87,27*back(pr(t,7.7,.25)),G);
 hook('Werkstatt, 16:50.',ruhe?'Der Chef antwortet.':'Der Chef schweigt.',N);
 if(t<7.7)bubble('300 mehr im Monat.',220,895,N,W,-1,1,50);bubble('Okay. Erzähl.',870,892,N,W,1,back(pr(t,7.85,.3)),58);if(t<9.5)X('Zahl als Beispiel',96,1440,28,W,'left',500)}
const V={1:[v1,'Für die Kollegin, die im Januar','nach mehr Lohn fragen will.'],2:[v2,'Für den Freund, der sich im Gespräch','immer selbst herunterhandelt.'],3:[v3,'Für den Kollegen, der alles repariert','und nie nach mehr fragt.']};
function draw(v,t){c.save();c.setTransform(cv.width/1080,0,0,cv.width/1080,0,0);V[v][0](t);schluss(t,V[v][1],V[v][2]);c.restore()}
