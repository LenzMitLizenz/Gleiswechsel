// t106 In Sand geschrieben. «Machen wir.» steht im Sand, die Welle nimmt es mit. Wende: dasselbe Versprechen aus Steinen bleibt liegen.
function createFilm(W,H,cv){
const DUR=15,G='#0B1A2E',MU='#A9BCD0',GR='#39E06A',LI='#EEF2F6',RA='#33465F',IN='#4D5F78',PU='#24364F',WH='#FFFFFF';
const x=cv.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=v=>{v=clamp(v);return v*v*v*(v*(6*v-15)+10)},io=(t,a,b)=>ez((t-a)/(b-a)),out=(t,a,b)=>1-Math.pow(1-clamp((t-a)/(b-a)),2.6);
const back=v=>{v=clamp(v);const c=1.5;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
// Buchstaben als Fingerspur (x-Höhe 1, Versalhöhe 1.5)
const arc=(cx,cy,rx,ry,a,b,n=26)=>Array.from({length:n+1},(_,i)=>{const w=(a+(b-a)*i/n)*Math.PI/180;return[cx+rx*Math.cos(w),cy+ry*Math.sin(w)]});
const arch=(w,h=1)=>[...arc(w/2,h-w/2*1.05,w/2,w/2*1.05,180,0,20),[w,0]];
const GL={M:[1.16,[[0,0],[.06,1.5],[.58,.55],[1.1,1.5],[1.16,0]]],a:[.9,arc(.47,.5,.47,.5,48,312),[[.9,1],[.9,0]]],c:[.8,arc(.46,.5,.46,.5,48,312)],
 h:[.8,[[0,1.55],[0,0]],arch(.8)],e:[.9,[[.02,.52],[.89,.52],...arc(.45,.5,.45,.5,4,305)]],n:[.8,[[0,1],[0,0]],arch(.8)],
 w:[1.3,[[0,1],[.33,0],[.65,.85],[.97,0],[1.3,1]]],i:[.0,[[0,1],[0,0]],[[0,1.45],[.01,1.45]]],r:[.5,[[0,1],[0,0]],[[0,.5],...arc(.42,.5,.42,.5,170,75,12)]],'.':[0,[[0,.02],[.01,.02]]]};
const U=119,strokes=[];
[['Machen',112,985],['wir.',112,1262]].forEach(([w,x0,y0])=>{let p=x0;for(const ch of w){const g=GL[ch];g.slice(1).forEach(s=>strokes.push({dot:ch=='.',p:s.map(([a,b])=>[p+a*U,y0-b*U])}));p+=(g[0]+(ch=='i'?.36:.4))*U}});
const len=s=>{let l=0;for(let i=1;i<s.length;i++)l+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);return l};
strokes.forEach(s=>s.l=len(s.p));const TOT=strokes.reduce((a,s)=>a+s.l+40,0);
const at=(p,d)=>{for(let i=1;i<p.length;i++){const q=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=q||i==p.length-1){const u=q?Math.min(1,d/q):0;return[p[i-1][0]+(p[i][0]-p[i-1][0])*u,p[i-1][1]+(p[i][1]-p[i-1][1])*u]}d-=q}};
// Steine entlang derselben Spur
const st=[];strokes.forEach(s=>{const n=Math.max(1,Math.round(s.l/24.5));if(s.l<3){st.push({x:s.p[0][0],y:s.p[0][1],dot:s.dot,r:s.dot?26:15});return}for(let k=0;k<=n;k++){const q=at(s.p,s.l*k/n);if(st.some(o=>Math.hypot(o.x-q[0],o.y-q[1])<18.5))continue;st.push({x:q[0],y:q[1],r:11.4+rnd(st.length)*2.2})}});
const S0=6.9,S1=8.7;st.forEach((o,i)=>{o.t=o.dot?8.95:S0+(S1-S0)*i/st.length;o.a=rnd(i+9)*6.28;o.k=.8+rnd(i+77)*.2;o.c=[G,PU,RA,G,IN][Math.floor(rnd(i+33)*5)]});
// Höhenkarte
const hc=document.createElement('canvas');hc.width=W;hc.height=H;const h=hc.getContext('2d',{willReadFrequently:false});
function groove(u){h.filter='none';h.fillStyle='#000';h.fillRect(0,0,W,H);h.lineCap=h.lineJoin='round';
 for(const[w,b,c]of[[58,9,'#555'],[34,6,'#fff']]){h.filter=`blur(${b}px)`;h.strokeStyle=c;h.lineWidth=w;h.beginPath();let d=u*TOT;for(const s of strokes){if(d<=0)break;const m=Math.min(d,s.l);h.moveTo(...s.p[0]);let a=0;for(let i=1;i<s.p.length;i++){const q=Math.hypot(s.p[i][0]-s.p[i-1][0],s.p[i][1]-s.p[i-1][1]);if(a+q>=m){h.lineTo(...at(s.p,m));break}h.lineTo(...s.p[i]);a+=q}d-=s.l+40}h.stroke()}
 h.filter='none'}
const finger=u=>{let d=u*TOT;for(const s of strokes){if(d<=s.l+40){if(d<=s.l)return[...at(s.p,d),0];const n=strokes[strokes.indexOf(s)+1];const e=s.p[s.p.length-1];if(!n)return[...e,1];const k=(d-s.l)/40;return[e[0]+(n.p[0][0]-e[0])*k,e[1]+(n.p[0][1]-e[1])*k,Math.sin(Math.PI*k)]}d-=s.l+40}return[0,0,1]};
const gc=document.createElement('canvas');gc.width=W;gc.height=H;const g=gc.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});
const FS=`precision highp float;uniform sampler2D T;uniform float t,run,amt,wy,wa;const vec2 R=vec2(${W}.,${H}.);
vec3 hx(float r,float g,float b){return vec3(r,g,b)/255.;}
float ha(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .5*no(p)+.27*no(p*2.1+7.)+.15*no(p*4.3+3.)+.08*no(p*8.7);}
float front(float x,float r){return 700.+r*665.+(18.+26.*r)*sin(x*.0052+t*.55+r*1.7)+14.*sin(x*.013-t*.8)+(1.-r)*13.*sin(t*1.5)+34.*(no(vec2(x*.009,t*.35))-.5);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 vec3 N=hx(11.,26.,46.),RA=hx(51.,70.,95.),IN=hx(77.,95.,120.),MU=hx(169.,188.,208.),LI=hx(238.,242.,246.);
 vec2 e=vec2(2.5,0.);vec2 uv=p/R;
 #define HH(q) texture2D(T,(q)/R).r
 float hC=HH(p),gx=HH(p+e.xy)-HH(p-e.xy),gy=HH(p+e.yx)-HH(p-e.yx);
 float rip=sin((p.y+22.*fb(p*.004)*6.+p.x*.12)*.085)*.5+.5;
 vec3 sand=mix(MU,LI,.42+.16*fb(p*.006)+.05*rip);
 sand*=.965+.07*ha(floor(p/2.)); 
 float li=(gx*.55+gy*.85)*amt*4.2; sand=mix(sand,LI,clamp(-li,0.,1.)*.95);sand=mix(sand,IN,clamp(li,0.,1.)*.9);sand=mix(sand,IN,hC*amt*.62);
 float wet=smoothstep(8.,-8.,p.y-wy-24.*(no(vec2(p.x*.008,3.))-.5))*wa; sand=mix(sand,sand*vec3(.70,.755,.82),wet);
 float F=front(p.x,run),d=F-p.y; float k=1.+3.2*run;
 float n1=fb(p*.011+vec2(0.,-t*.25));
 vec3 c=sand;
 float sh=smoothstep(-26.,0.,d)*(1.-step(0.,d))*.16;c*=1.-sh;
 float w0=smoothstep(-1.,1.,d);
 float b1=smoothstep(0.,3.,d-(58.*k+70.*(n1-.5)*k)),b2=smoothstep(0.,3.,d-(125.*k+90.*(n1-.5)*k));
 vec3 wa1=mix(sand,RA,.52);wa1=mix(wa1,RA,b1*.8);wa1=mix(wa1,N,b2);
 c=mix(c,wa1,w0);
 vec2 q=p*.021+vec2(.3*sin(t*.7),-F*.021);float cell=abs(fb(q)-.47);float lace=1.-smoothstep(.012,.032,cell);
 float zone=smoothstep(0.,20.,d)*(1.-smoothstep(40.*k,95.*k,d));c=mix(c,LI,lace*zone*.8);
 float ed=1.-smoothstep(9.+13.*n1,12.+16.*n1,abs(d-10.));c=mix(c,vec3(1.),ed);
 float l2=1.-smoothstep(1.5,4.,abs(d-(125.*k+90.*(n1-.5)*k)));c=mix(c,MU,l2*.45);
 gl_FragColor=vec4(c,1.);}`;
const sh=(ty,s)=>{const o=g.createShader(ty);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');g.vertexAttribPointer(g.getAttribLocation(P,'a'),2,g.FLOAT,false,0,0);
g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);
const un=(n,v)=>g.uniform1f(g.getUniformLocation(P,n),v);
const wave=(t,a)=>out(t,a,a+1.15)*(1-io(t,a+1.15,a+2.75));
const A1=3.35,A2=9.15,run=t=>Math.max(wave(t,A1),wave(t,A2));
const wetA=t=>t<A2+1?io(t,A1+1.1,A1+1.2)*(1-.75*io(t,A1+2.4,A1+4.6)):1-.6*io(t,A2+2.6,A2+4.6);
let lu=-1;
const PAN=[[0,3.7,['Was bleibt vom','Lohngespräch?']],[3.7,6.6,['Drei Monate','später: weg.']],[6.6,10.8,['Jetzt hältst du','es schriftlich fest.']],[10.8,15.1,['Schick heute:','«Abgemacht ist ...»']]];
function text(t){x.textAlign='left';x.textBaseline='alphabetic';
 PAN.forEach(([a,b,l],i)=>{if(t<a||t>=b)return;const k=i==0?1:back((t-a)/.4),o=(i==0?1:clamp((t-a)/.22))*(i==3?1:clamp((b-t)/.12));
  x.globalAlpha=o;x.fillStyle=WH;x.font='800 94px Inter';x.letterSpacing='-3.3px';l.forEach((s,j)=>x.fillText(s,92,350+j*104+(1-k)*36));x.globalAlpha=1});
 if(t>12.0){const k=back((t-12.0)/.4),y=1336+(1-k)*30;x.globalAlpha=clamp((t-12.0)/.25);x.beginPath();x.roundRect(96,y,888,108,18);x.fillStyle=GR;x.fill();
  x.fillStyle=G;x.font='800 40px Inter';x.letterSpacing='-1px';x.fillText('Link in der Bio',136,y+68);x.strokeStyle=G;x.lineWidth=7;x.lineCap='butt';x.lineJoin='miter';x.beginPath();x.moveTo(880,y+54);x.lineTo(938,y+54);x.moveTo(922,y+38);x.lineTo(938,y+54);x.lineTo(922,y+70);x.stroke();x.globalAlpha=1}}
function draw(t){
 const u=t<5?clamp(.10+.90*(t-.05)/2.1):1;if(u!=lu){groove(u);lu=u;g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,hc)}
 const r=run(t);un('t',t);un('run',r);un('amt',1-io(t,A1+.75,A1+1.9));un('wy',1362);un('wa',wetA(t));g.drawArrays(g.TRIANGLES,0,3);x.drawImage(gc,0,0);
 // Stock, der schreibt
 if(t<2.6){const f=finger(u),of=io(t,2.15,2.6),px=f[0]+of*700,py=f[1]-f[2]*26-of*160;x.save();x.lineCap='round';x.globalAlpha=.22;x.strokeStyle=G;x.lineWidth=26;x.beginPath();x.moveTo(px+14,py+16);x.lineTo(px+330,py+330);x.stroke();x.globalAlpha=1;x.strokeStyle=RA;x.lineWidth=26;x.beginPath();x.moveTo(px+4,py-4);x.lineTo(px+430,py+190);x.stroke();x.strokeStyle=IN;x.lineWidth=9;x.beginPath();x.moveTo(px+8,py-10);x.lineTo(px+430,py+181);x.stroke();x.restore()}
 // Steine
 for(const o of st){const a=(t-o.t)/.26;if(a<=-1)continue;const q=clamp(a+1),f=1-q*q,s=(1+f*.9)*(a>0?1-.12*Math.exp(-a*3)*Math.sin(a*9):1);
  const under=r>.02&&(700+r*665-o.y)>0;
  if(under){x.globalAlpha=.5;x.strokeStyle=WH;x.lineWidth=2.5;x.beginPath();x.ellipse(o.x,o.y+3,o.r+4+1.5*Math.sin(t*7+o.a),o.r*.9+4,0,0,7);x.stroke()}
  x.globalAlpha=.34*(1-f*.8)*(under?.3:1);x.fillStyle=G;x.beginPath();x.ellipse(o.x+5+f*50,o.y+8+f*70,o.r*1.04*s,o.r*.92*s,0,0,7);x.fill();
  x.globalAlpha=clamp(q*3);x.save();x.translate(o.x,o.y-f*60);x.rotate(o.a);x.scale(s,s);x.beginPath();
  if(o.dot)x.arc(0,0,o.r,0,7);else x.ellipse(0,0,o.r*1.08,o.r*o.k,0,0,7);x.fillStyle=o.dot?GR:o.c;x.fill();x.restore();
  if(!o.dot){x.globalAlpha=.32*clamp(q*3);x.fillStyle=MU;x.beginPath();x.ellipse(o.x-o.r*.3,o.y-f*60-o.r*.36,o.r*.36*s,o.r*.17*s,-.5,0,7);x.fill()}x.globalAlpha=1}
 text(t)}
return{draw,DUR}}
