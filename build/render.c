// Kichik nur-izlash renderi: quti, silindr, prizma, shar. Kirish: sahna matni, chiqish: BMP
// cc -O3 -ffast-math -o render render.c -lm
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
typedef struct{double x,y,z;}V;
static V v(double x,double y,double z){V a={x,y,z};return a;}
static V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static V mul(V a,double k){return v(a.x*k,a.y*k,a.z*k);} static double dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static V norm(V a){return mul(a,1/sqrt(dot(a,a)));}
enum{BG,AIR,RC,RCS,BRICK,SIL,BLOCK,INS,EPS,XPS,SOIL,FROZEN,GRAVEL,WOOD,OSB,STEEL,MEM,MEMW,PLASTER,SCREED,GLASS,FOAM,IMPR,BAR,RUBBER,DARK,BLUE,RED,MAN,WHITE,SEAT,FLOOR,SIDING,BR1,BR2,TILE,CAR,GREEN,FIRE,EARTH,NM};
static const char*MN[]={"bg","air","rc","rcs","brick","sil","block","ins","eps","xps","soil","frozen","gravel","wood","osb","steel","mem","memw","plaster","screed","glass","foam","impr","bar","rubber","dark","blue","red","man","white","seat","floor","siding","br1","br2","tile","car","green","fire","earth"};
typedef struct{int k,m,ax,n;V a,b;double r,*u;V lo,hi;}P; // k: 0 quti 1 silindr 2 prizma 3 shar
static P pr[4000];static int np;static double px; // px: bir pikseldagi mm
static uint32_t H(int x,int y,int z){uint32_t h=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;h=(h^(h>>13))*1274126177u;h^=h>>16;h*=2246822519u;return h^(h>>13);}
static double h1(int x,int y,int z){return H(x,y,z)/4294967296.0;}
static double sm(double t){return t*t*(3-2*t);} static double mix(double a,double b,double t){return a+(b-a)*t;}
static double cl(double x,double a,double b){return x<a?a:x>b?b:x;}
static double ss(double a,double b,double x){return sm(cl((x-a)/(b-a),0,1));}
static double noise(V p){int x=floor(p.x),y=floor(p.y),z=floor(p.z);double a=sm(p.x-x),b=sm(p.y-y),c=sm(p.z-z);
 #define L(j,k) mix(h1(x,y+j,z+k),h1(x+1,y+j,z+k),a)
 return mix(mix(L(0,0),L(1,0),b),mix(L(0,1),L(1,1),b),c);}
static double fbm(V p){return .5*noise(p)+.27*noise(mul(p,2.1))+.15*noise(mul(p,4.3))+.08*noise(mul(p,8.7));}
static double worley(V p,double*id,double*f2){int X=floor(p.x),Y=floor(p.y),Z=floor(p.z);double a=9,b=9;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){int x=X+i,y=Y+j,z=Z+k;V q=v(x+h1(x,y,z)-p.x,y+h1(x+91,y,z)-p.y,z+h1(x,y+57,z)-p.z);double d=dot(q,q);if(d<a){b=a;a=d;*id=h1(x,y,z+33);}else if(d<b)b=d;}*f2=sqrt(b);return sqrt(a);}
static V C(int h){return v((h>>16&255)/255.,(h>>8&255)/255.,(h&255)/255.);}
static V mx(V a,V b,double t){t=cl(t,0,1);return add(mul(a,1-t),mul(b,t));}
static V masonry(V p,V n,double len,double hh,double wid,double j,V A,V B,V M,double*gr){
 double q,w;int row;if(fabs(n.y)>.7){row=floor(p.x/wid);q=p.z+(row&1?len/2:0);w=p.x-row*wid;hh=wid;}
 else{row=floor(p.y/hh);q=(fabs(n.x)>.7?p.z:p.x)+(row&1?len/2:0);w=p.y-row*hh;}
 int c=floor(q/len);double e=q-c*len,jj=fmax(j,px*1.1),d=fmin(fmin(e,len-e),fmin(w,hh-w));*gr=ss(jj*.35,jj*.75,d);
 double t=h1(row,c,7);V b=mx(A,B,t);b=mul(b,(A.y>.6?.95:.86)+(A.y>.6?.1:.28)*fbm(mul(p,1/fmax(14,px*3))));return mx(mul(M,.9+.2*noise(mul(p,1/fmax(3,px*2)))),b,*gr);}
static V tex(P*o,V p,V n,double*spec){double f,id,g;*spec=0;double s;
 switch(o->m){
 case RC:if(n.z<-.7||(o->ax&8&&n.y<-.7)){ // kesilgan yuza: shag'al donalari
   s=fmax(26,px*7);double w=worley(mul(p,1/s),&id,&f);V m=mul(C(0xb4b6b5),.86+.28*noise(mul(p,1/fmax(2,px*1.4))));double r=.27+.2*id;V st=mx(mx(C(0x8f8a82),C(0xcfc8bb),fmod(id*7,1)),C(0x6d7276),fmod(id*13,1)*.5);return mx(mul(st,.88+.24*noise(mul(p,5/s))),m,ss(r-.05,r+.03,w));}
 case RCS:{g=fbm(mul(p,1/fmax(160,px*30)));double po=worley(mul(p,1/fmax(45,px*14)),&id,&f);V c=mul(C(0xbfc1bf),.84+.3*g);c=mul(c,.96+.08*noise(mul(p,1/fmax(2,px*1.5))));return po<.07&&id>.5?mul(c,.7):c;}
 case BRICK:return masonry(p,n,260,75,130,10,C(0xa84f33),C(0xc97452),C(0xcfc9be),&g);
 case SIL:return masonry(p,n,250,125,175,8,C(0xdedbd0),C(0xcfcbbf),C(0xb3b0a8),&g);
 case BLOCK:{V c=masonry(p,n,600,200,300,3,C(0xdcdbd3),C(0xd2d1c9),C(0xa9a79f),&g);double w=worley(mul(p,1/fmax(5,px*3)),&id,&f);return w<.3?mul(c,.88):c;}
 case INS:{double a=fbm(v(p.x/fmax(30,px*9),p.y/fmax(9,px*3),p.z/fmax(30,px*9))),b=noise(v(p.x/fmax(14,px*5)+a*5,p.y/fmax(2.2,px*1.2)+a*7,p.z/fmax(14,px*5)));return mul(mx(C(0xb98f35),C(0xf3dc8c),.15+.55*b+.5*(a-.2)),.8+.4*a);}
 case EPS:{double w=worley(mul(p,1/fmax(5,px*4)),&id,&f);return mul(C(0xf4f5f3),.86+.14*ss(0,.22,f-w));}
 case XPS:return mul(C(0x9fc6dc),.92+.12*noise(mul(p,1/fmax(2.5,px*1.5)))+.05*fbm(mul(p,1/fmax(60,px*20))));
 case EARTH:case SOIL:{double a=fbm(mul(p,1/fmax(120,px*26))),b=noise(mul(p,1/fmax(7,px*2)));V c=mul(mx(C(0x6b4d33),C(0xa88359),a*1.15),.78+.42*b);double w=worley(mul(p,1/fmax(90,px*20)),&id,&f);if(id>.55&&w<.2)c=mul(C(0xa59a89),.8+.4*b);
   if(n.y<-.5&&!(o->ax&8)&&o->m!=EARTH){double q=noise(v(p.x/fmax(9,px*1.6),0,p.z/fmax(22,px*3.5)));c=mul(mx(C(0x4d6b2c),C(0x93a955),q),.8+.4*a);}
   else if(!(o->ax&8)&&o->m!=EARTH&&p.y-o->lo.y<px*9*(.6+.8*noise(mul(p,1/(px*6)))))c=mul(C(0x4b3a28),.8+.5*b);return c;}
 case FROZEN:{double a=fbm(mul(p,1/fmax(140,px*26))),b=noise(mul(p,1/fmax(8,px*2)));V c=mul(mx(C(0x55656f),C(0x93a7b3),a*1.1),.82+.36*b);double k=noise(v(p.x/(px*60),p.y/(px*7)+a*3,p.z/(px*60)));return mx(c,C(0xe4f2fa),ss(.68,.8,k));}
 case GRAVEL:{s=fmax(34,px*9);double w=worley(mul(p,1/s),&id,&f);V c=mx(mx(C(0x857f76),C(0xc9c0b0),id),C(0x9a7f66),fmod(id*17,1)*.4);double e=f-w;return mul(c,(.45+.55*ss(.02,.22,e))*(1.12-.45*w)*(.9+.2*noise(mul(p,1/fmax(4,px*1.5)))));}
 case WOOD:{V d=sub(o->hi,o->lo);int ax=o->ax&3;if(ax==3||!(o->ax&4))ax=d.x>=d.y&&d.x>=d.z?0:d.y>=d.z?1:2;double a=ax==0?p.x:ax==1?p.y:p.z,b=ax==0?p.y:p.x,c=ax==2?p.y:p.z;int no=(o-pr);double na=ax==0?fabs(n.x):ax==1?fabs(n.y):fabs(n.z);
   b+=h1(no,1,1)*200-100;c+=h1(no,2,1)*90+25;double wob=noise(v(b/60,c/60,a/900))*14;double R=sqrt(b*b+c*c)+wob,rs=fmax(7,px*4.2);double q=R/rs+(na>.7?0:noise(v(a/fmax(260,px*50),b/25,c/25))*1.6);q-=floor(q);
   V w=mx(C(0xe3bf86),C(0xb27f45),q*q*q*.85);if(na>.7){double an=atan2(c,b)*24;w=mul(w,.88+.05*(an-floor(an)));}else w=mul(w,.92+.14*noise(v(a/fmax(120,px*30),b/fmax(2,px),c/fmax(2,px))));return mul(w,.93+.14*h1(no,5,5));}
 case OSB:{V q=v(p.x/fmax(30,px*6),p.y/fmax(55,px*9),p.z/fmax(26,px*6));double w=worley(q,&id,&f);return mul(mx(C(0xb98a4e),C(0xe6c68c),id),.86+.16*ss(0,.15,f-w)+.08*noise(mul(p,1/fmax(3,px))));}
 case STEEL:*spec=.35;return mul(C(0x9aa3aa),.93+.12*noise(v(p.x/fmax(40,px*20),p.y/fmax(3,px*1.5),p.z/fmax(40,px*20))));
 case BAR:*spec=.2;return mul(C(0x9b5a3a),.85+.3*noise(mul(p,1/fmax(6,px*2))));
 case MEM:*spec=.12;return mul(C(0x33373b),.85+.35*noise(mul(p,1/fmax(2,px*1.3))));
 case MEMW:return mul(C(0xdfe7ee),.95+.08*noise(mul(p,1/fmax(5,px*2))));
 case PLASTER:return mul(C(0xefebe1),.94+.09*noise(mul(p,1/fmax(2.5,px*1.4)))+.04*fbm(mul(p,1/fmax(90,px*30))));
 case SCREED:return mul(C(0xa9a8a2),.84+.3*noise(mul(p,1/fmax(2.2,px*1.4))));
 case FOAM:{double w=worley(mul(p,1/fmax(7,px*4)),&id,&f);return mul(C(0xf0d98f),.8+.25*ss(0,.4,f-w));}
 case IMPR:{double a=fbm(mul(p,1/fmax(70,px*14)));return mul(mx(C(0x8b8474),C(0xbdb8aa),a*1.1),.86+.28*noise(mul(p,1/fmax(5,px*1.6))));}
 case RUBBER:*spec=.1;return C(0x2f3134);case DARK:return C(0x24272a);case BLUE:return C(0x2f86c4);case RED:return C(0xb8431f);
 case MAN:return C(0xc9ced2);case WHITE:*spec=.1;return C(0xeeeeea);case SEAT:return mul(C(0x3f5f86),.92+.14*noise(mul(p,1/fmax(5,px))));
 case FLOOR:{int a=floor(p.x/300),b=floor(p.z/300);double u=p.x-a*300.,w=p.z-b*300.,d=fmin(fmin(u,300-u),fmin(w,300-w));return mul(C(0xe2ddd3),(d<px*.8?.86:1)*(.96+.06*h1(a,b,3)));}
 case SIDING:return mul(C(0x7f98a3),.95+.08*noise(v(p.x/9,p.y/fmax(2,px),p.z/fmax(200,px*40))));
 case BR1:return mul(C(0xb55a3c),(.8+.3*h1(o-pr,3,3))*(.86+.28*fbm(mul(p,1/fmax(14,px*3)))));
 case BR2:return mul(C(0xdba27c),(.88+.2*h1(o-pr,3,3))*(.86+.28*fbm(mul(p,1/fmax(14,px*3)))));
 case TILE:{double u=fabs(n.x)>.7?p.z:p.x,w=fabs(n.y)>.7?p.z:p.y;u-=floor(u/150)*150;w-=floor(w/150)*150;double d=fmin(fmin(u,150-u),fmin(w,150-w));*spec=.08;return mul(C(0xdfe9ec),d<fmax(2,px*.8)?.78:1);}
 case CAR:*spec=.3;return C(0xb9c3c9);
 case GREEN:return mul(mx(C(0x4d6b2c),C(0x93a955),noise(mul(p,1/fmax(9,px*2)))),.8+.4*fbm(mul(p,1/fmax(120,px*20))));
 case FIRE:return mul(C(0xe9c9b4),.92+.14*noise(mul(p,1/fmax(4,px*1.5))));
 case GLASS:return C(0xa9d0e4);}
 return C(0xffffff);}
static double pg(V p,int ax,int i){return ax==2?(i==0?p.x:i==1?p.y:p.z):ax==1?(i==0?p.x:i==1?p.z:p.y):(i==0?p.z:i==1?p.y:p.x);}
static int inpoly(P*o,double x,double y){int c=0;for(int i=0,j=o->n-1;i<o->n;j=i++){double*a=o->u+2*i,*b=o->u+2*j;if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
static double hit(P*o,V ro,V rd,V iv,V*n,int*face){
 double t1=(o->lo.x-ro.x)*iv.x,t2=(o->hi.x-ro.x)*iv.x,t3=(o->lo.y-ro.y)*iv.y,t4=(o->hi.y-ro.y)*iv.y,t5=(o->lo.z-ro.z)*iv.z,t6=(o->hi.z-ro.z)*iv.z;
 double a=fmin(t1,t2),b=fmin(t3,t4),c=fmin(t5,t6),t0=fmax(a,fmax(b,c)),tx=fmin(fmax(t1,t2),fmin(fmax(t3,t4),fmax(t5,t6)));
 if(tx<t0||tx<=0)return -1;
 if(o->k==0){if(t0<=1e-6)return -1;if(t0==a){*n=v(rd.x>0?-1:1,0,0);*face=1;}else if(t0==b){*n=v(0,rd.y>0?-1:1,0);*face=2;}else{*n=v(0,0,rd.z>0?-1:1);*face=3;}return t0;}
 if(o->k==3){V q=sub(ro,o->a);double B=dot(q,rd),D=B*B-dot(q,q)+o->r*o->r;if(D<0)return -1;double t=-B-sqrt(D);if(t<=1e-6)return -1;*n=mul(add(q,mul(rd,t)),1/o->r);*face=0;return t;}
 if(o->k==1){V ba=sub(o->b,o->a),oc=sub(ro,o->a);double baba=dot(ba,ba),bard=dot(ba,rd),baoc=dot(ba,oc),k2=baba-bard*bard,k1=baba*dot(oc,rd)-baoc*bard,k0=baba*dot(oc,oc)-baoc*baoc-o->r*o->r*baba,h=k1*k1-k2*k0;if(h<0)return -1;h=sqrt(h);double t=(-k1-h)/k2,y=baoc+t*bard;
  if(k2>1e-9&&y>0&&y<baba){if(t<=1e-6)return -1;*n=mul(sub(add(oc,mul(rd,t)),mul(ba,y/baba)),1/o->r);*face=0;return t;}
  if(fabs(bard)<1e-9||(k2<=1e-9&&k0>0))return -1;t=((y<0||(k2<=1e-9&&bard>0)?0:baba)-baoc)/bard;if(fabs(k1+k2*t)<h||k2<=1e-9){if(t<=1e-6)return -1;*n=mul(ba,(bard>0?-1:1)/sqrt(baba));*face=4;return t;}return -1;}
 double X=pg(ro,o->ax,0),Y=pg(ro,o->ax,1),Z=pg(ro,o->ax,2),dx=pg(rd,o->ax,0),dy=pg(rd,o->ax,1),dz=pg(rd,o->ax,2),bt=1e18;int bf=-1;double nx=0,ny=0,nz=0;
 if(fabs(dz)>1e-9)for(int s=0;s<2;s++){double t=((s?o->b.x:o->a.x)-Z)/dz;if(t>1e-6&&t<bt&&inpoly(o,X+t*dx,Y+t*dy)){bt=t;bf=1+s;nx=ny=0;nz=dz>0?-1:1;}}
 for(int i=0,j=o->n-1;i<o->n;j=i++){double ax=o->u[2*j],ay=o->u[2*j+1],ex=o->u[2*i]-ax,ey=o->u[2*i+1]-ay,D=dx*ey-dy*ex;if(fabs(D)<1e-9)continue;double t=((ax-X)*ey-(ay-Y)*ex)/D,s=((ax-X)*dy-(ay-Y)*dx)/D;if(t>1e-6&&t<bt&&s>=0&&s<=1){double z=Z+t*dz;if(z<o->a.x||z>o->b.x)continue;double l=sqrt(ex*ex+ey*ey);bt=t;bf=3+i;nx=ey/l;ny=-ex/l;nz=0;if(nx*dx+ny*dy>0){nx=-nx;ny=-ny;}}}
 if(bf<0)return -1;*face=bf;*n=o->ax==2?v(nx,ny,nz):o->ax==1?v(nx,nz,ny):v(nz,ny,nx);return bt;}
static uint32_t rs=1;static double rnd(){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return rs/4294967296.0;}
static int trace(V o,V d,double*T,V*N,int*F,int skipglass){V iv=v(1/(d.x?d.x:1e-12),1/(d.y?d.y:1e-12),1/(d.z?d.z:1e-12));double best=1e18;int bi=-1;for(int i=0;i<np;i++){if(skipglass&&pr[i].m==GLASS)continue;V n;int f;double t=hit(pr+i,o,d,iv,&n,&f);if(t>0&&t<best+.05){if(t<best||bi<0||1){best=t;bi=i;*N=n;*F=f;}}}*T=best;return bi;}
static int occl(V o,V d){V iv=v(1/(d.x?d.x:1e-12),1/(d.y?d.y:1e-12),1/(d.z?d.z:1e-12));for(int i=0;i<np;i++){if(pr[i].m==GLASS)continue;V n;int f;if(hit(pr+i,o,d,iv,&n,&f)>0)return 1;}return 0;}
static double lin(double x){return pow(cl(x,0,1),2.2);} static double gam(double x){return pow(cl(x,0,1),1/2.2);}
int main(int ac,char**av){ // render sahna.txt chiqish.bmp
 FILE*f=fopen(av[1],"r");int W,HH,flat,spp;double ox,oy,az,el,gy;if(!f||fscanf(f,"%d %d %lf %lf %lf %lf %lf %lf %d %d",&W,&HH,&px,&ox,&oy,&az,&el,&gy,&flat,&spp)!=10)return 1;
 double sa=sin(az),ca=cos(az),se=sin(el),ce=cos(el);V fw=v(-sa*ce,se,ca*ce),R=v(ca,0,sa),D=v(sa*se,ce,-ca*se);char k[4],m[16];
 while(fscanf(f,"%3s",k)==1){if(k[0]=='N'){int i;V p;fscanf(f,"%d %lf %lf %lf",&i,&p.x,&p.y,&p.z);double T;V n;int F;V o=sub(p,mul(fw,1e5));int b=trace(o,fw,&T,&n,&F,1);if(b<0||fabs(T-1e5)>25)printf("%s: %d belgi yopiq (%s, %.0f mm)\n",av[1],i,b<0?"bo'sh":MN[pr[b].m],T-1e5);continue;}
  P*o=pr+np;memset(o,0,sizeof*o);fscanf(f,"%15s",m);for(o->m=0;o->m<NM&&strcmp(MN[o->m],m);o->m++);if(o->m==NM){printf("material? %s\n",m);return 1;}
  if(k[0]=='P'){fscanf(f,"%d %lf %lf %d",&o->ax,&o->a.x,&o->b.x,&o->n);o->u=malloc(16*o->n);double a=1e18,b=-1e18,c=1e18,d=-1e18;for(int i=0;i<o->n;i++){fscanf(f,"%lf %lf",o->u+2*i,o->u+2*i+1);a=fmin(a,o->u[2*i]);b=fmax(b,o->u[2*i]);c=fmin(c,o->u[2*i+1]);d=fmax(d,o->u[2*i+1]);}o->k=2;
   o->lo=o->ax==2?v(a,c,o->a.x):o->ax==1?v(a,o->a.x,c):v(o->a.x,c,a);o->hi=o->ax==2?v(b,d,o->b.x):o->ax==1?v(b,o->b.x,d):v(o->b.x,d,b);}
  else if(k[0]=='S'){fscanf(f,"%lf %lf %lf %lf",&o->a.x,&o->a.y,&o->a.z,&o->r);o->k=3;V q=v(o->r,o->r,o->r);o->lo=sub(o->a,q);o->hi=add(o->a,q);}
  else{fscanf(f,"%lf %lf %lf %lf %lf %lf",&o->a.x,&o->a.y,&o->a.z,&o->b.x,&o->b.y,&o->b.z);o->lo=v(fmin(o->a.x,o->b.x),fmin(o->a.y,o->b.y),fmin(o->a.z,o->b.z));o->hi=v(fmax(o->a.x,o->b.x),fmax(o->a.y,o->b.y),fmax(o->a.z,o->b.z));
   if(k[0]=='C'){fscanf(f,"%lf",&o->r);o->k=1;V q=v(o->r,o->r,o->r);o->lo=sub(o->lo,q);o->hi=add(o->hi,q);}else fscanf(f,"%d",&o->ax);}
  np++;}
 float*im=calloc(W*HH*3,4);int*id=malloc(W*HH*4);V Lt=norm(v(az<0?-.42:.42,-.82,-.5));V paper=v(1,1,1);
 for(int y=0;y<HH;y++)for(int x=0;x<W;x++){V acc=v(0,0,0);for(int s=0;s<=spp;s++){int ctr=s==spp;double jx=ctr?.5:rnd(),jy=ctr?.5:rnd(),U=ox+(x+jx)*px,Q=oy+(y+jy)*px;V o=add(add(mul(R,U),mul(D,Q)),mul(fw,-1e5));
   if(ctr){double T;V n;int F;int b=trace(o,fw,&T,&n,&F,0);id[y*W+x]=b<0?-1:pr[b].m==AIR?-2:b*64+F%64;break;}
   V col=v(0,0,0);double tr=1;for(int dep=0;dep<3;dep++){double T;V n;int F;int b=trace(o,fw,&T,&n,&F,dep>0);
    if(b<0||pr[b].m==AIR){V c=paper;if(!flat&&gy<1e17&&fw.y>.05&&b<0){double t=(gy-o.y)/fw.y;V p=add(o,mul(fw,t));V q=v(p.x,gy-.5,p.z);V d;do d=v(rnd()*2-1,rnd()*2-1,rnd()*2-1);while(dot(d,d)>1);d=norm(add(norm(d),v(0,-1.001,0)));double sh=(occl(q,d)?.45:1)*.7+(occl(q,norm(add(Lt,v(rnd()*.1,rnd()*.1,rnd()*.1))))?.4:1)*.3;c=mul(paper,.25+.75*sh);}col=add(col,mul(c,tr));break;}
    V p=add(o,mul(fw,T));double sp;V c=tex(pr+b,p,n,&sp);c=v(lin(c.x),lin(c.y),lin(c.z));
    if(!flat){V q=add(p,mul(n,fmax(.3,px*.05)));V d;do d=v(rnd()*2-1,rnd()*2-1,rnd()*2-1);while(dot(d,d)>1||dot(d,d)<1e-4);d=norm(add(norm(d),mul(n,1.001)));double ao=occl(q,d)?.22:1;V l=norm(add(Lt,v(rnd()*.12-.06,rnd()*.12-.06,rnd()*.12-.06)));double nl=dot(n,l),su=nl>0&&!occl(q,l)?nl:0;double hs=pow(fmax(0,dot(n,norm(sub(l,fw)))),24)*sp*(su>0);c=add(mul(c,.62*ao*(.85+.15*-n.y)+.82*su),v(hs,hs,hs));}
    if(pr[b].m==GLASS){col=add(col,mul(c,tr*.45));tr*=.55;o=add(p,mul(fw,.01));continue;}
    col=add(col,mul(c,tr));break;}
   acc=add(acc,col);}
  im[(y*W+x)*3]=gam(acc.x/spp);im[(y*W+x)*3+1]=gam(acc.y/spp);im[(y*W+x)*3+2]=gam(acc.z/spp);}
 int row=(W*3+3)&~3;uint8_t h[54]={'B','M'};*(uint32_t*)(h+2)=54+row*HH;h[10]=54;h[14]=40;*(int*)(h+18)=W;*(int*)(h+22)=HH;h[26]=1;h[28]=24;f=fopen(av[2],"wb");fwrite(h,1,54,f);uint8_t*rw=calloc(row,1);
 for(int y=HH-1;y>=0;y--){for(int x=0;x<W;x++){int d=0,t=0;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){int a=x+i,b=y+j;if(a<0||b<0||a>=W||b>=HH)continue;t++;d+=id[b*W+a]!=id[y*W+x];}
   double e=1-(flat?.95:.62)*cl(d/3.,0,1);for(int c=0;c<3;c++)rw[x*3+2-c]=(uint8_t)cl(im[(y*W+x)*3+c]*e*255+.5,0,255);}fwrite(rw,1,row,f);}
 fclose(f);return 0;}
