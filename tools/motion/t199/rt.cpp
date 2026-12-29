// Small path-free film renderer for one set: lamp with real shadows, baked soft light, lens blur, motion blur, satin floor, haze.
#include <cmath>
#include <cstdint>
#include <cstring>
#include <vector>
#include <thread>
#include <atomic>
#include <algorithm>
using namespace std;typedef float F;
struct V{F x,y,z;V(F a=0,F b=0,F c=0):x(a),y(b),z(c){}F operator[](int i)const{return i==0?x:i==1?y:z;}};
static inline V operator+(V a,V b){return V(a.x+b.x,a.y+b.y,a.z+b.z);}static inline V operator-(V a,V b){return V(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V operator*(V a,F s){return V(a.x*s,a.y*s,a.z*s);}static inline V operator*(V a,V b){return V(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline V cross(V a,V b){return V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline V norm(V a){return a*(1.f/sqrtf(dot(a,a)+1e-20f));}static inline V mn(V a,V b){return V(min(a.x,b.x),min(a.y,b.y),min(a.z,b.z));}static inline V mx(V a,V b){return V(max(a.x,b.x),max(a.y,b.y),max(a.z,b.z));}
struct Tri{V a,e1,e2,n,na,nb,nc;F uv[6];int m;};
struct Nd{V lo,hi;int l,r,s,c;};
struct Mesh{vector<Tri>t;vector<Nd>n;
 int build(vector<int>&ix,int s,int e,vector<V>&c){int id=n.size();n.push_back(Nd());V lo(1e9,1e9,1e9),hi(-1e9,-1e9,-1e9),cl=lo,ch=hi;
  for(int i=s;i<e;i++){Tri&q=t[ix[i]];V b=q.a+q.e1,d=q.a+q.e2;lo=mn(lo,mn(q.a,mn(b,d)));hi=mx(hi,mx(q.a,mx(b,d)));cl=mn(cl,c[ix[i]]);ch=mx(ch,c[ix[i]]);}
  Nd k;k.lo=lo;k.hi=hi;k.s=s;k.c=e-s;k.l=k.r=-1;V d=ch-cl;int ax=d.x>d.y?(d.x>d.z?0:2):(d.y>d.z?1:2);
  if(e-s>3&&d[ax]>1e-7f){const int B=12;int cnt[B]={0};V bl[B],bh[B];for(int i=0;i<B;i++){bl[i]=V(1e9,1e9,1e9);bh[i]=V(-1e9,-1e9,-1e9);}
   auto bin=[&](int i){return min(B-1,(int)((c[i][ax]-cl[ax])/d[ax]*B));};
   for(int i=s;i<e;i++){int b=bin(ix[i]);cnt[b]++;Tri&q=t[ix[i]];V p=q.a+q.e1,r=q.a+q.e2;bl[b]=mn(bl[b],mn(q.a,mn(p,r)));bh[b]=mx(bh[b],mx(q.a,mx(p,r)));}
   auto area=[](V l,V h){V d=h-l;return d.x<0?0.f:d.x*d.y+d.y*d.z+d.z*d.x;};F best=1e30;int bi=-1;
   for(int k2=1;k2<B;k2++){V l1(1e9,1e9,1e9),h1(-1e9,-1e9,-1e9),l2=l1,h2=h1;int c1=0,c2=0;for(int j=0;j<B;j++){if(j<k2){l1=mn(l1,bl[j]);h1=mx(h1,bh[j]);c1+=cnt[j];}else{l2=mn(l2,bl[j]);h2=mx(h2,bh[j]);c2+=cnt[j];}}
    if(!c1||!c2)continue;F co=area(l1,h1)*c1+area(l2,h2)*c2;if(co<best){best=co;bi=k2;}}
   if(bi>0){int m=partition(ix.begin()+s,ix.begin()+e,[&](int i){return bin(i)<bi;})-ix.begin();k.c=0;n[id]=k;int a=build(ix,s,m,c);int b=build(ix,m,e,c);n[id].l=a;n[id].r=b;return id;}}
  n[id]=k;return id;}
 void make(){n.clear();if(t.empty())return;vector<int>ix(t.size());vector<V>c(t.size());for(size_t i=0;i<t.size();i++){ix[i]=i;c[i]=t[i].a+(t[i].e1+t[i].e2)*(1/3.f);}build(ix,0,t.size(),c);vector<Tri>q(t.size());for(size_t i=0;i<t.size();i++)q[i]=t[ix[i]];t.swap(q);}
 inline bool box(const Nd&k,V o,V i,F tm,F&tn)const{F a=(k.lo.x-o.x)*i.x,b=(k.hi.x-o.x)*i.x,c=(k.lo.y-o.y)*i.y,d=(k.hi.y-o.y)*i.y,e=(k.lo.z-o.z)*i.z,f=(k.hi.z-o.z)*i.z;tn=max(max(min(a,b),min(c,d)),max(min(e,f),0.f));F tf=min(min(max(a,b),max(c,d)),min(max(e,f),tm));return tn<=tf;}
 bool hit(V o,V d,F&tm,int&id,F&u,F&v,bool any)const{if(n.empty())return false;V i(1/(fabsf(d.x)<1e-9f?1e-9f:d.x),1/(fabsf(d.y)<1e-9f?1e-9f:d.y),1/(fabsf(d.z)<1e-9f?1e-9f:d.z));int st[48],sp=0;F tn;bool h=false;if(!box(n[0],o,i,tm,tn))return false;st[sp++]=0;
  while(sp){const Nd&k=n[st[--sp]];if(!box(k,o,i,tm,tn))continue;if(k.l<0){for(int j=k.s;j<k.s+k.c;j++){const Tri&q=t[j];V p=cross(d,q.e2);F de=dot(q.e1,p);if(fabsf(de)<1e-12f)continue;F iv=1/de;V s=o-q.a;F uu=dot(s,p)*iv;if(uu<0||uu>1)continue;V r=cross(s,q.e1);F vv=dot(d,r)*iv;if(vv<0||uu+vv>1)continue;F tt=dot(q.e2,r)*iv;if(tt>1e-4f&&tt<tm){tm=tt;id=j;u=uu;v=vv;h=true;if(any)return true;}}}
   else{F t1,t2;bool a=box(n[k.l],o,i,tm,t1),b=box(n[k.r],o,i,tm,t2);if(a&&b){if(t1<t2){st[sp++]=k.r;st[sp++]=k.l;}else{st[sp++]=k.l;st[sp++]=k.r;}}else if(a)st[sp++]=k.l;else if(b)st[sp++]=k.r;}}
  return h;}};
struct Cam{V p,r,u,f;F tn,sh,fd,ap;};
struct G{Mesh st;Mesh pe[16];V pc[16];int np=0;vector<F>bk[3];int bs[3];vector<F>nz;int ns=0;V col[24];F spec[24],rough[24];
 V L,La;F Li,cO,cI,Lr;V Lc;V Fp,Fu,Fv,Fc;F yw;V amb;F haze;F bump;F gloss;}g;
struct R{uint32_t s;R(uint32_t a){s=a*747796405u+2891336453u;}F f(){s^=s<<13;s^=s>>17;s^=s<<5;return (s>>8)*(1.f/16777216.f);}};
static inline V tex(int k,F u,F v){int s=g.bs[k];F x=u*s-.5f,y=v*s-.5f;int ix=floorf(x),iy=floorf(y);F fx=x-ix,fy=y-iy;auto P=[&](int a,int b){a=min(max(a,0),s-1);b=min(max(b,0),s-1);const F*q=&g.bk[k][(b*s+a)*3];return V(q[0],q[1],q[2]);};return (P(ix,iy)*(1-fx)+P(ix+1,iy)*fx)*(1-fy)+(P(ix,iy+1)*(1-fx)+P(ix+1,iy+1)*fx)*fy;}
static inline F nz(F u,F v){int s=g.ns,m=s-1;F x=u*s,y=v*s;int ix=floorf(x),iy=floorf(y);F fx=x-ix,fy=y-iy;auto P=[&](int a,int b){return g.nz[(b&m)*s+(a&m)];};return (P(ix,iy)*(1-fx)+P(ix+1,iy)*fx)*(1-fy)+(P(ix,iy+1)*(1-fx)+P(ix+1,iy+1)*fx)*fy;}
static inline bool occ(V o,V d,F tm,int k){int id;F u,v,t=tm;if(g.st.hit(o,d,t,id,u,v,true))return true;if(g.np){t=tm;if(g.pe[k].hit(o,d,t,id,u,v,true))return true;}return false;}
static inline F spot(V d){F c=-dot(d,g.La);F s=(c-g.cO)/(g.cI-g.cO);s=min(max(s,0.f),1.f);return s*s*(3-2*s);}
struct H{F t;int m;V p,n;F u,v;int pe;};
static bool trace(V o,V d,int k,H&h,F tmax=1e9){h.t=tmax;h.m=-1;int id;F u,v;
 if(d.y>1e-6f){F t=(g.yw-o.y)/d.y;if(t>1e-4f&&t<h.t&&o.z+d.z*t>=-1e-3f){h.t=t;h.m=0;}}
 if(d.z<-1e-6f){F t=-o.z/d.z;if(t>1e-4f&&t<h.t&&o.y+d.y*t<=g.yw+1e-3f){h.t=t;h.m=1;}}
 if(g.st.hit(o,d,h.t,id,u,v,false)){const Tri&q=g.st.t[id];h.m=q.m;h.n=q.n;h.u=q.uv[0]*(1-u-v)+q.uv[2]*u+q.uv[4]*v;h.v=q.uv[1]*(1-u-v)+q.uv[3]*u+q.uv[5]*v;h.pe=0;}
 if(g.np&&g.pe[k].hit(o,d,h.t,id,u,v,false)){const Tri&q=g.pe[k].t[id];h.m=q.m;h.n=norm(q.na*(1-u-v)+q.nb*u+q.nc*v);h.pe=1;}
 if(h.m<0)return false;h.p=o+d*h.t;if(h.m==0){h.n=V(0,-1,0);h.u=(h.p.x+22)/44;h.v=h.p.z/30;h.pe=0;}if(h.m==1){h.n=V(0,0,1);h.u=(h.p.x+22)/44;h.v=(h.p.y-(g.yw-34))/34;h.pe=0;}
 if(dot(h.n,d)>0&&h.m>1)h.n=h.n*-1.f;return true;}
static inline F ggx(V n,V v,V l,F a){V h=norm(v+l);F nh=max(dot(n,h),0.f),a2=a*a,d=nh*nh*(a2-1)+1;F D=a2/(3.14159f*d*d);F vh=max(dot(v,h),0.f);F f=.04f+.96f*powf(1-vh,5);return D*f*.25f/max(.08f,max(dot(n,v),0.f));}
static void basis(V n,V&a,V&b){a=fabsf(n.x)>.7f?V(0,1,0):V(1,0,0);a=norm(cross(n,a));b=cross(n,a);}
static V shade(V o,V d,const H&h,int k,R&r,int depth){
 V c=g.col[h.m],n=h.n,out;V p=h.p+n*2e-3f;V v=d*-1.f;
 if(h.m<2){F a=h.m==0?h.p.x:h.p.x,b=h.m==0?h.p.z:h.p.y;const F s1=1/5.3f,s2=1/1.37f,e=.012f;F q=nz(a*s1,b*s1),w=nz(a*s2+.3f,b*s2+.7f);c=c*(1+.10f*(q-.5f)+.10f*(w-.5f));
  F dx=nz((a+e)*s2+.3f,b*s2+.7f)-w,dy=nz(a*s2+.3f,(b+e)*s2+.7f)-w;F bp=g.bump;if(h.m==0)n=norm(V(-dx*bp,-1,-dy*bp));else n=norm(V(-dx*bp*.5f,-dy*bp*.5f,1));}
 else if(!h.pe){F w=nz(h.p.x*.8f+h.p.y*.37f,h.p.z*.8f+h.p.y*.61f);c=c*(1+.07f*(w-.5f));}
 // lamp
 V lp=g.L;if(g.Lr>0){V a,b;basis(g.La,a,b);F q=sqrtf(r.f())*g.Lr,w=6.2831853f*r.f();lp=lp+a*(q*cosf(w))+b*(q*sinf(w));}
 V l=lp-p;F d2=dot(l,l),dl=sqrtf(d2);l=l*(1/dl);F nl=dot(n,l);
 if(nl>0&&dot(h.n,l)>0){F s=spot(l);if(s>0&&!occ(p,l,dl,k)){F E=g.Li*s/d2;out=out+c*g.Lc*(E*nl/3.14159f);if(g.spec[h.m]>0)out=out+g.Lc*(E*nl*ggx(n,v,l,g.rough[h.m])*g.spec[h.m]);}}
 if(!h.pe){V b=tex(h.m<2?h.m:2,h.u,h.v);F ao=1;
  if(h.m<2&&g.np){V q=h.p-g.pc[k];F dd=q.x*q.x+q.y*q.y+(q.z+.8f)*(q.z+.8f)*.3f;if(dd<6.f){V a,b2;basis(h.n,a,b2);F u1=r.f(),u2=6.2831853f*r.f(),s=sqrtf(u1);V w=a*(s*cosf(u2))+b2*(s*sinf(u2))+h.n*sqrtf(1-u1);int id;F t=2.2f,uu,vv;if(g.pe[k].hit(p,w,t,id,uu,vv,true))ao=.12f;}}
  out=out+c*b*ao;
  if(g.spec[h.m]>0&&h.m>=2){V fl=norm(g.Fp-h.p);F q=max(dot(n,fl),0.f);out=out+g.Fc*(q*ggx(n,v,fl,.42f)*g.spec[h.m]*1.6f);}}
 else{// figure: softbox and one real bounce from the set
  V q=g.Fp+g.Fu*(r.f()-.5f)+g.Fv*(r.f()-.5f);V fl=q-p;F f2=dot(fl,fl),fd=sqrtf(f2);fl=fl*(1/fd);F nf=dot(n,fl);if(nf>0&&!occ(p,fl,fd,k)){out=out+c*g.Fc*(nf/3.14159f);if(g.spec[h.m]>0)out=out+g.Fc*(nf*ggx(n,v,fl,.45f)*g.spec[h.m]);}
  V a,b;basis(n,a,b);F u1=r.f(),u2=6.2831853f*r.f(),s=sqrtf(u1);V w=a*(s*cosf(u2))+b*(s*sinf(u2))+n*sqrtf(1-u1);H z;
  if(depth<1&&trace(p,w,k,z,40.f)){if(z.pe)out=out+c*g.amb*.25f;else out=out+c*shade(p,w,z,k,r,2);}else out=out+c*g.amb;}
 if(h.m==1&&depth==0&&g.gloss>0){F co=max(dot(v,h.n),0.f);F f=(.03f+.97f*powf(1-co,5))*g.gloss;if(f>.004f){V rd=d-h.n*(2*dot(d,h.n));F ro=.055f;rd=norm(rd+V(r.f()+r.f()-1,r.f()+r.f()-1,r.f()+r.f()-1)*ro);if(rd.z>0.01f){H z;if(trace(p,rd,k,z,60.f))out=out*(1-f)+shade(p,rd,z,k,r,2)*f;}}}
 return out;}
static inline void ray(const Cam&c,F sx,F sy,R&r,V&o,V&d,F asp){// sx,sy in -1..1 , y up
 V q=c.f+c.r*(sx*c.tn*asp)+c.u*((sy+2*c.sh)*c.tn);o=c.p;if(c.ap>0){V fp=c.p+q*c.fd;F a=sqrtf(r.f())*c.ap,w=6.2831853f*r.f();o=c.p+c.r*(a*cosf(w))+c.u*(a*sinf(w));q=fp-o;}d=norm(q);}
extern "C"{
void set_mesh(int which,int n,const F*v,const F*nr,const F*uv,const int*m){Mesh&M=which<0?g.st:g.pe[which];M.t.resize(n);V c;for(int i=0;i<n;i++){Tri&t=M.t[i];const F*q=v+9*i;V a(q[0],q[1],q[2]),b(q[3],q[4],q[5]),d(q[6],q[7],q[8]);t.a=a;t.e1=b-a;t.e2=d-a;t.n=norm(cross(t.e1,t.e2));t.na=t.nb=t.nc=t.n;if(nr){const F*w=nr+9*i;t.na=V(w[0],w[1],w[2]);t.nb=V(w[3],w[4],w[5]);t.nc=V(w[6],w[7],w[8]);}if(uv)memcpy(t.uv,uv+6*i,24);t.m=m[i];c=c+a;}
 M.make();if(which>=0)g.pc[which]=c*(1.f/max(n,1));}
void set_np(int n){g.np=n;}
void set_bake(int k,int s,const F*d){g.bs[k]=s;g.bk[k].assign(d,d+s*s*3);}
void set_noise(int s,const F*d){g.ns=s;g.nz.assign(d,d+s*s);}
void set_mat(int i,const F*c,F sp,F ro){g.col[i]=V(c[0],c[1],c[2]);g.spec[i]=sp;g.rough[i]=ro;}
void set_light(const F*q){g.L=V(q[0],q[1],q[2]);g.La=norm(V(q[3],q[4],q[5]));g.Li=q[6];g.cO=q[7];g.cI=q[8];g.Lr=q[9];g.Lc=V(q[10],q[11],q[12]);g.Fp=V(q[13],q[14],q[15]);g.Fu=V(q[16],q[17],q[18]);g.Fv=V(q[19],q[20],q[21]);g.Fc=V(q[22],q[23],q[24]);g.yw=q[25];g.amb=V(q[26],q[27],q[28]);g.haze=q[29];g.bump=q[30];g.gloss=q[31];}
// cams: K rows of 16 floats. person mesh index = time index
void render(int w,int h,int s0,int s1,F th,int K,const F*cs,uint32_t seed,F*out,F*depth){vector<Cam>C(K);for(int i=0;i<K;i++){const F*q=cs+16*i;C[i]={V(q[0],q[1],q[2]),V(q[3],q[4],q[5]),V(q[6],q[7],q[8]),V(q[9],q[10],q[11]),q[12],q[13],q[14],q[15]};}
 F asp=(F)w/h;atomic<int>row(0);auto work=[&](){int y;while((y=row++)<h){for(int x=0;x<w;x++){R r(seed*9781u+y*w+x+1);r.f();r.f();F jx=r.f(),jy=r.f(),jt=r.f();V sum;F l1=0,l2=0;int n=0;F dsum=0;int lim=s0;
   for(;n<lim;n++){F ax=jx+n*.7548776662f,ay=jy+n*.5698402910f,at=jt+n*.6180339887f;ax-=floorf(ax);ay-=floorf(ay);at-=floorf(at);
    // tent filter
    F tx=ax<.5f?sqrtf(2*ax)-1:1-sqrtf(2-2*ax),ty=ay<.5f?sqrtf(2*ay)-1:1-sqrtf(2-2*ay);
    int k=min(K-1,(int)(at*K));F sx=2*(x+.5f+tx*.75f)/w-1,sy=1-2*(y+.5f+ty*.75f)/h;V o,d;ray(C[k],sx,sy,r,o,d,asp);H z;V c;if(trace(o,d,k,z)){c=shade(o,d,z,k,r,0);dsum+=z.t;}else{dsum+=60;c=V(.012f,.022f,.10f);}
    F m=max(c.x,max(c.y,c.z));if(m>6)c=c*(6/m);sum=sum+c;F q=sqrtf(min(.299f*c.x+.587f*c.y+.4f*c.z,1.5f));l1+=q;l2+=q*q;
    if(n==s0-1&&s1>s0){F mu=l1/s0,va=max(l2/s0-mu*mu,0.f);F er=sqrtf(va/s0)/(.05f+mu);if(er>th)lim=min(s1,s0+(int)((s1-s0)*min(1.f,(er-th)/(3*th)+.25f)));}}
   F i=1.f/n;out[3*(y*w+x)]=sum.x*i;out[3*(y*w+x)+1]=sum.y*i;out[3*(y*w+x)+2]=sum.z*i;if(depth)depth[y*w+x]=dsum*i;}}};
 thread a(work);work();a.join();}
void lit(int n,const F*p,F*out){for(int i=0;i<n;i++){V q(p[3*i],p[3*i+1],p[3*i+2]);V l=g.L-q;F d2=dot(l,l),dl=sqrtf(d2);l=l*(1/dl);F s=spot(l);out[i]=(s>0&&!occ(q,l,dl,0))?s*g.Li/max(d2,90.f):0;}}
// light in the air, low resolution
void haze(int w,int h,int N,int K,const F*cs,uint32_t seed,F*out){const F*q=cs+16*(K/2);Cam c={V(q[0],q[1],q[2]),V(q[3],q[4],q[5]),V(q[6],q[7],q[8]),V(q[9],q[10],q[11]),q[12],q[13],q[14],0};int kt=K/2;F asp=(F)w/h;atomic<int>row(0);
 auto work=[&](){int y;while((y=row++)<h)for(int x=0;x<w;x++){R r(seed*131u+y*w+x+7);r.f();r.f();V o,d;ray(c,2*(x+.5f)/w-1,1-2*(y+.5f)/h,r,o,d,asp);H z;F tm=40;if(trace(o,d,kt,z))tm=min(z.t,40.f);F t0=0;F s=0;F j=r.f();for(int i=0;i<N;i++){F t=t0+(tm-t0)*(i+j)/N;V p=o+d*t;V l=g.L-p;F d2=dot(l,l),dl=sqrtf(d2);l=l*(1/dl);F sp=spot(l);if(sp<=0||d2<.5f)continue;if(!occ(p,l,dl,kt)){F co=-dot(l,d)*-1.f;F ph=.6f+.4f*co*co;s+=sp/max(d2,90.f)*ph;}}
  out[y*w+x]=s*(tm-t0)/N*g.Li*g.haze;}};thread a(work);work();a.join();}
}
