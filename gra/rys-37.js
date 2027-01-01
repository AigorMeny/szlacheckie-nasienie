/* Szlacheckie nasienie – silnik malowanego widoku izometrycznego.
   Teren powstaje w jednym przebiegu, a budynki, drzewa i postacie to obrazki z atlasu ułożone od tyłu do przodu. */
const E=(()=>{'use strict';
const HQ=typeof matchMedia!=='undefined'&&matchMedia('(min-width:900px) and (pointer:fine)').matches,MN=112,MG=24,VZ=54,Q2=Math.SQRT2;
let gl,cv,at,meta,pS,pT,tA,tK,tL,tM,tMx,tV,fb,tC,fw=0,fh=0,vb,ib,W=1,H=1,dpr=1,cw=1,ch=1;
const cam={x:0,y:0,U:1,K:1,c:1,s:0,r:.5,sx:0,sy:0,d:16};
const CAP=9000,ST=16,vd=new Float32Array(CAP*4*ST),shd=new Float32Array(4000*4*ST);let L=[],G=[],SH=[],np=0;
const VS=`#version 300 es
layout(location=0)in vec2 p;layout(location=1)in vec2 u;layout(location=2)in vec4 c;layout(location=3)in vec4 t;layout(location=4)in vec4 x;uniform vec2 S;out vec2 vu;out vec4 vc,vt,vx;void main(){vu=u;vc=c;vt=t;vx=x;gl_Position=vec4(p.x/S.x*2.-1.,1.-p.y/S.y*2.,0.,1.);}`;
// x: śnieg, jesień, kucie światłem (ogień), tryb: 0 obrazek, 1 dym, 2 kolor, 3 cień
const FS=`#version 300 es
precision highp float;in vec2 vu;in vec4 vc,vt,vx;uniform sampler2D A,M;uniform vec4 sw;uniform float ls;out vec4 o;
float hz(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float nz(vec2 p){p+=40.;vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1,0)),f.x),mix(hz(i+vec2(0,1)),hz(i+1.),f.x),f.y);}
void main(){float m=vx.w;if(m>.5&&m<1.5){float d=length(vu);if(d>1.)discard;float a=(1.-d*d);o=vec4(vc.rgb,1.)*(vc.a*a*a);return;}if(m>1.5&&m<2.5){o=vec4(vc.rgb,1.)*vc.a;return;}if(m>3.5){vec2 p=vu;float y=p.y,t=vt.x,sd=vt.y;p.x+=(nz(vec2(p.x*1.3+sd,y*1.5-t*1.35))-.5)*.95*y+(nz(vec2(p.x*3.1+sd,y*3.2-t*2.3))-.5)*.42*y;
float tg=nz(vec2(p.x*2.6+sd*3.,t*.9)),tp=.42+.62*tg,yy=y/tp,r=nz(vec2(p.x*4.2+sd,y*2.2-t*2.0)),q2=nz(vec2(p.x*9.3+5.,y*4.4-t*3.4)),q3=nz(vec2(p.x*19.,y*9.-t*5.2));
float w=.74*pow(max(0.,1.-y*.92),.55),e=1.-abs(p.x)/max(w,.001),v=min(e*1.5,1.)*(1.-yy)*1.25+(r-.5)*(.55+1.1*y)+(q2-.5)*.45+(q3-.5)*.20;v*=smoothstep(0.,.25,e+.06);
float a=smoothstep(.02,.24,v)*smoothstep(-.06,.13,y-.34*p.x*p.x);if(a<.01)discard;float h=clamp(v*.86+.06-y*.34,0.,1.);
vec3 c=mix(vec3(.38,.05,.01),vec3(.86,.22,.03),smoothstep(.02,.22,h));c=mix(c,vec3(1.,.52,.08),smoothstep(.20,.46,h));c=mix(c,vec3(1.,.83,.36),smoothstep(.44,.72,h));c=mix(c,vec3(1.,.97,.78),smoothstep(.70,1.,h));a*=mix(.45,.95,smoothstep(.04,.38,h));o=vec4(c*a,a*.82)*vc.a;return;}
vec4 q=texture(A,vu,ls);if(m<.5){vec2 ex=dFdx(vu)*.9,ey=dFdy(vu)*.9;vec4 q1=texture(A,vu+ex,ls),q2=texture(A,vu-ex,ls),q3=texture(A,vu+ey,ls),q4=texture(A,vu-ey,ls);float am_=min(q.a,min(min(q1.a,q2.a),min(q3.a,q4.a)));vec3 df=q.rgb-(q1.rgb+q2.rgb+q3.rgb+q4.rgb)*.25;q.rgb=clamp(q.rgb+clamp(df,-.16,.16)*1.15*smoothstep(.9,1.,am_),0.,q.a);}if(m>2.5){o=vec4(q.a*vc.a);return;}if(q.a<.012)discard;vec3 c=q.rgb/max(q.a,.001);
if(vt.w>.001||vx.x>.001){vec4 k=texture(M,vu);float l=dot(c,vec3(.3,.59,.11));c=mix(c,clamp(vt.rgb*(l*2.7+.05),0.,1.),k.r*vt.w);float sn=vx.x*k.g;q.a*=1.-k.b*smoothstep(.12,.62,vx.x);c=mix(c,vec3(.93,.955,.985)*(.70+l*.46),clamp(sn*1.25-.12,0.,.94));}
if(vx.y>.001){float l=dot(c,vec3(.3,.59,.11));float g=smoothstep(.0,.10,c.g-c.b*.98)*smoothstep(-.12,.02,c.g-c.r);vec3 au=mix(vec3(.92,.62,.20),vec3(.82,.36,.14),fract(vx.y*7.31));c=mix(c,au*(l*1.95+.02),g*min(1.,vx.y));}
c*=vc.rgb;c+=vx.z*vec3(1.,.86,.6);c=(c-.5)*sw.y+.5;c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.+sw.w);c*=sw.x*vec3(1.+sw.z,1.,1.-sw.z);o=vec4(clamp(c,0.,1.),1.)*(q.a*vc.a);}`;
const VG=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;
const FG=`#version 300 es
precision highp float;precision highp sampler2DArray;uniform sampler2DArray T;uniform sampler2D D,C,V;uniform vec2 S,ct,ctr;uniform vec4 R;uniform float tm,N,mg,kx,px;uniform vec4 se;uniform vec4 sw;uniform vec2 fl;out vec4 o;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
uniform sampler2D NZ;float f3(vec2 p){return texture(NZ,p/64.).r;}
vec4 bi(vec2 w){float Z=N+mg*2.;vec2 q=w+mg-.5,i=floor(q),f=q-i;f=f*f*(3.-2.*f);return texture(D,(i+f+.5)/Z);}
void main(){vec2 p=vec2(gl_FragCoord.x,S.y*px-gl_FragCoord.y)/px-ctr;
 vec2 r=vec2(p.x,p.y/R.w)/R.z,w=ct+vec2(r.x*R.x+r.y*R.y,-r.x*R.y+r.y*R.x);
 vec2 g=vec2(dot(w,vec2(R.x,-R.y)),dot(w,vec2(R.y,R.x)))*vec2(1.,.5)*kx; // piksele wzorca, niezależne od przybliżenia
 vec2 e=vec2(f3(w*1.7),f3(w*1.7+31.))-.5;vec4 d=bi(w+e*.75);float fn=n(w*7.),lo=f3(w*.16),lm=f3(w*.55+9.);
 vec3 a=texture(T,vec3(g/512.,0.),-1.).rgb,b=texture(T,vec3(g/512.*vec2(-1.,1.)*.93+.37,0.),-1.).rgb;a=mix(a,b,smoothstep(.44,.56,lm+(dot(b-a,vec3(.33)))*.8));
 vec3 mu=mix(texture(T,vec3(g/512.+.21,1.),-1.).rgb,texture(T,vec3(g/512.*vec2(-.9,.9)+.63,1.),-1.).rgb,smoothstep(.42,.58,f3(w*.6+70.)));float la=dot(a,vec3(.33));
 a*=.84+lo*.34;a=mix(a,a*vec3(1.10,1.02,.80),smoothstep(.5,.75,f3(w*.33+80.))*.55);a*=1.-.20*smoothstep(.30,.42,bi(w+e*.4).r);
 // jesień i śnieg
 if(se.x>.01){vec3 au=texture(T,vec3(g/512.,4.)).rgb;a=mix(a,mix(vec3(dot(au,vec3(.33))),au,.72)*(.72+lo*.45),se.x*smoothstep(.25,.6,lm+.15));}
 vec4 dr=texture(V,(w+e*.16+mg)/(N+mg*2.));float n2=n(w*15.);float bl=max(d.r,dr.r*1.02);float mud=smoothstep(.41,.55,bl+(fn-.5)*.22+(lm-.5)*.24+(.36-la)*.85),rd=dr.r;mud=max(mud,.75*smoothstep(.66,.74,f3(w*1.1+140.)+(.36-la)*.5));
 // kępki trawy między koleinami
 mud*=1.-.92*smoothstep(.60,.66,f3(w*1.9+20.)+(la-.36)*.5+(1.-smoothstep(.2,.8,bl))*.08)*(1.-smoothstep(.40,.60,dr.g)*.85);
 // koleiny i kałuże na uczęszczanych drogach
 vec2 dw=w+e*.16+mg,k4=vec2(.045,-.045);float zz=N+mg*2.,gg=(dr.g*2.+texture(V,(dw+k4.xx)/zz).g+texture(V,(dw+k4.yy)/zz).g+texture(V,(dw+k4.xy)/zz).g+texture(V,(dw+k4.yx)/zz).g)/6.,dl=(1.-gg*1.0625)+(f3(w*1.4+3.)-.5)*.13,ja=smoothstep(.15,.75,n(w*1.1+4.))*1.05,po=smoothstep(.02,.10,dr.g);
 #define KOL(q,g) (1.-smoothstep(g*.35,g,abs(dl-(q))))
 #define KOS(q,g) (1.-smoothstep(g*.35,g,abs(dl-(q)-.030)))
 float ko=po*clamp(KOL(.20,.042)*ja+KOL(.29,.026)*(1.2-ja)*.7+KOL(.42,.030)*ja*.6+KOL(.10,.020)*(1.-ja)*.7,0.,1.),ku=po*clamp(KOS(.20,.042)*ja+KOS(.29,.026)*(1.2-ja)*.7+KOS(.42,.030)*ja*.6,0.,1.);
 mu*=.93+lm*.16;ko*=1.-se.y*.85;ko*=smoothstep(.30,.62,f3(w*1.05+120.)+.12)*(1.-smoothstep(.5,.9,bl)*.45);mu*=1.-ko*.30;mu*=1.+clamp(ku*.6-ko,0.,1.)*.14;
 float pu=0.,pb=0.;a*=1.-.10*se.z;mu*=1.-.24*se.z*vec3(.85,1.,1.1);
 if(se.z>.02){float pn=f3(w*1.15+50.)+(f3(w*4.3+11.)-.5)*.13+ko*.05,th=mix(.80,.575,sqrt(se.z)),ro=smoothstep(.30,.55,rd)*smoothstep(.45,.75,mud)*(1.-smoothstep(.25,.45,bi(w).g));pu=smoothstep(th,th+.022,pn)*ro;pb=smoothstep(th-.045,th,pn)*ro*(1.-pu);}
 vec3 c=mix(a,mu,mud);
 if(pu+pb>.01){c*=1.-pb*.34;vec2 rn=vec2(0.);if(se.w>.01)for(int i=0;i<3;i++){vec2 q=w*(4.5+float(i)*1.3)+float(i)*7.3,ce=floor(q);float t0=tm*(1.15+.2*float(i))+h(ce+float(i)*3.)*9.,ft=fract(t0);vec2 cc=vec2(h(ce+floor(t0)),h(ce.yx+floor(t0)+5.))*.5+.25,v=q-ce-cc;float l=length(v);rn+=v/max(l,.01)*(smoothstep(.07,0.,abs(l-ft*.42))*(1.-ft))*se.w;}
  float gl=f3(w*.9+vec2(tm*.03,-tm*.02)+rn*.02),s1=dot(rn,vec2(R.y,R.x));vec3 wd=mix(mu*.42,vec3(.50,.53,.54)*(.66+gl*.66),.60+.06*se.w);wd+=s1*.34;wd*=1.-.28*smoothstep(.30,.0,pu-.5);c=mix(c,wd,pu*.90);}
 if(se.y>.01){vec3 s=texture(T,vec3(g/512.,3.)).rgb;s*=.90+lo*.14;s=mix(s,s*vec3(.86,.90,.97),smoothstep(.45,.7,f3(w*.8+11.))*.45);s*=1.-ko*.20;float kr=se.y*1.25-(1.-se.y)*(.55*n2+.25*fn)-mud*smoothstep(.35,.75,rd)*(.30*fn+.16)-ko*.22;c=mix(c,s,smoothstep(.10,.62,kr));}
 // skały: ciemniejsza, kamienista ziemia
 c=mix(c,mu*vec3(.92,.94,.97),smoothstep(.45,.8,d.a+(fn-.5)*.4)*step(d.a,.995)*.55*(1.-se.y*.7));
 // woda: urwisty brzeg, głębia i fala
 vec2 ew=e*.34;float wa=bi(w+ew).g;if(wa>.12){vec2 up=vec2(R.y,R.x)*.30;float back=bi(w-up+ew).g;float in_=smoothstep(.47,.53,wa);
  float dep=smoothstep(.50,1.,wa),ang=fl.x+(bi(w).b-.5)*3.14159,sp=fl.y;vec2 fd=vec2(cos(ang),sin(ang)),n0=vec2(0.),n1=vec2(0.);float h0=0.,h1=0.;
  float T1=fract(tm*.45),T2=fract(T1+.5),w1=abs(1.-2.*T1);
  #define HW(p) (f3((p)*2.1)*.62+f3((p)*2.1+fd*.42)*.38+(f3((p)*5.3+7.)-.5)*.42+(f3((p)*11.+3.)-.5)*.16)
  vec2 A=w-fd*sp*(T1-.5)*2.2,B=w-fd*sp*(T2-.5)*2.2+17.3;const float ep=.06;
  h0=HW(A);n0=vec2(HW(A+vec2(ep,0.))-h0,HW(A+vec2(0.,ep))-h0);h1=HW(B);n1=vec2(HW(B+vec2(ep,0.))-h1,HW(B+vec2(0.,ep))-h1);
  float hh=mix(h0,h1,w1);vec2 nn=mix(n0,n1,w1)/ep;vec2 ns=vec2(dot(nn,vec2(R.x,-R.y)),dot(nn,vec2(R.y,R.x)));
  vec2 bg=g/512.*1.25+ns*.0040*(.5+dep);vec3 bed=texture(T,vec3(bg,5.),-.5).rgb;
  float ca=pow(clamp(1.-abs(f3(w*3.1+fd*tm*sp*.35+nn*.05)-f3(w*3.3-fd.yx*tm*.10+5.))*5.5,0.,1.),5.);bed*=.92+ca*.75*(1.-dep*.7);
  vec3 wt=bed*exp(-dep*vec3(.95,.66,.62)-vec3(.10,.05,.05))*1.12+vec3(.085,.125,.130)*(1.-exp(-dep*1.1));
  float od=clamp(.10+ns.y*-.20+ns.x*.07,0.,1.);wt=mix(wt,vec3(.58,.68,.73),od*(.40+dep*.30));wt+=vec3(.95,.97,1.)*smoothstep(1.35,2.3,-ns.y+ns.x*.35)*.28;
  float st=smoothstep(.60,.74,hh+.10*sp)*smoothstep(.35,.75,f3(w*1.1-fd*tm*sp*.5));wt=mix(wt,vec3(.80,.86,.88),st*.34*min(1.,sp*1.4));float sh=0.;
  wt=mix(wt,vec3(.70,.78,.84),se.y*.42);
  float bank=in_*(1.-smoothstep(.44,.56,back));vec3 bk=mu*mix(.60,.92,smoothstep(.2,.9,fn));c=mix(c,mu*.80,smoothstep(.22,.48,wa)*.62*(1.-se.y*.6));c=mix(c,wt,in_);c=mix(c,bk,bank);
  float foam=smoothstep(.045,.0,abs(wa-.565+(hh-.5)*.10+sin(tm*1.1+w.x*2.+w.y*2.)*.010))*in_*(1.-bank)*smoothstep(.35,.65,hh+.12);c=mix(c,vec3(.84,.88,.88),foam*.45);}
 float fo=1.-smoothstep(.0,1.,d.a<.996?0.:1.);c*=1.;
 vec2 b2=max(-w,w-N);float ou=max(0.,max(b2.x,b2.y));c*=1.-smoothstep(2.,18.,ou)*.30;
 float sd=texture(C,gl_FragCoord.xy/(S*px)).r;c*=1.-sd*.46*(1.-se.y*.3);c=(c-.5)*sw.y+.5;c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.+sw.w);c*=sw.x*vec3(1.+sw.z,1.,1.-sw.z);o=vec4(c,1.);}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}};
const obr=src=>new Promise((r,j)=>{const i=new Image;src+='?v=37';i.onload=()=>r(i);i.onerror=()=>j(new Error('Brak pliku '+src));i.src=src});
let img=null,mapTex=null;
async function init(c){cv=c;gl=c.getContext('webgl2',{alpha:false,antialias:true,depth:true,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!gl)return false;
 const mx=gl.getParameter(gl.MAX_TEXTURE_SIZE),duzy=mx>=8192&&HQ,sredni=mx>=4096;at=duzy?ATLAS.d:ATLAS.m;meta=ATLAS.meta;const sf=duzy?'':'_m';
 pS=prog(VS,FS);pT=prog(VG,FG);
 const F=['atlas'+sf+'.webp','atlas'+sf+'m.webp','t_trawa.webp','t_bloto.webp','t_woda.webp','t_snieg.webp','t_liscie.webp','t_dno.webp'],I=await Promise.all(F.map(obr));img=I[0];
 const an=gl.getExtension('EXT_texture_filter_anisotropic');
 const tex=(i,pm)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pm);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,4);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
 tA=tex(I[0],true);tK=tex(I[1],false);
 tL=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,tL);const Z=1024;gl.texStorage3D(gl.TEXTURE_2D_ARRAY,Math.log2(Z)+1,gl.RGBA8,Z,Z,6);const cc=document.createElement('canvas');cc.width=cc.height=Z;const x=cc.getContext('2d');for(let i=0;i<6;i++){x.drawImage(I[2+i],0,0,Z,Z);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,Z,Z,1,gl.RGBA,gl.UNSIGNED_BYTE,cc)}gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameterf(gl.TEXTURE_2D_ARRAY,an.TEXTURE_MAX_ANISOTROPY_EXT,4);
 tM=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tM);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 vb=gl.createBuffer();ib=gl.createBuffer();const ix=new Uint16Array(CAP*6);for(let i=0;i<CAP;i++)ix.set([0,1,2,0,2,3].map(v=>v+i*4),i*6);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,vd.byteLength,gl.DYNAMIC_DRAW);[[0,2,0],[1,2,2],[2,4,4],[3,4,8],[4,4,12]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,ST*4,o*4)});
 fb=gl.createFramebuffer();tC=gl.createTexture();gl.bindVertexArray(null);return true}
// teren: mapa błota, wody, dróg i skał, jeden piksel na pole
let tNZ=null;
function szumy(){const N=512,d=new Float32Array(N*N),L=(per,sd)=>{const r=new Float32Array(per*per);let a=sd;for(let i=0;i<r.length;i++){a=(a*16807)%2147483647;r[i]=a/2147483647}return(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),q=(a,b)=>r[((b%per+per)%per)*per+(a%per+per)%per];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v}},a=L(64,7),b=L(128,91),c=L(256,1234);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/N*64,Y=y/N*64;d[y*N+x]=a(X,Y)*.55+b(X*2+.5,Y*2+.3)*.29+c(X*4+.2,Y*4+.7)*.16}
 tNZ=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tNZ);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,N,N,0,gl.RED,gl.FLOAT,d);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT]])gl.texParameteri(gl.TEXTURE_2D,a,b)}
function teren(d,n){if(!tNZ)szumy();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tM);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,d);tMx=n}
function drogi(c){gl.activeTexture(gl.TEXTURE0);if(!tV)tV=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tV);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}
/* kamera: rzut izometryczny; yaw obraca mapę, obrazki stoją zawsze przodem */
function camera(w,h,x,y,d,yaw,rat,cy=.5){W=w;H=h;cam.x=x;cam.y=y;cam.d=d;cam.U=Math.max(.075,h*2.7/d/128*(w<h?.62:1));cam.K=cam.U*128/Q2;cam.c=Math.cos(yaw);cam.s=Math.sin(yaw);cam.r=rat;cam.sx=w/2;cam.sy=h*cy;L.length=G.length=SH.length=0;plN=0}
const px=(x,y)=>((x-cam.x)*cam.c-(y-cam.y)*cam.s)*cam.K+cam.sx,py=(x,y,z=0)=>((x-cam.x)*cam.s+(y-cam.y)*cam.c)*cam.K*cam.r+cam.sy-z*VZ*cam.U,key=(x,y)=>x*cam.s+y*cam.c;
const proj=(x,z,y)=>[px(x,y),py(x,y,z),cam.d];
const wld=(p,q)=>{const a=(p-cam.sx)/cam.K,b=(q-cam.sy)/cam.K/cam.r;return[cam.x+a*cam.c+b*cam.s,cam.y-a*cam.s+b*cam.c]};
const wid=(x,y,m=2)=>{const a=px(x,y),b=py(x,y),k=m*cam.K;return a>-k&&a<W+k&&b>-k*.6&&b<H+k*2.2};
const B1=[1,1,1],T0=[0,0,0,0];
function quad(k,n,P,o){const s=at.s[n];if(!s)return;L.push({k,s,P,a:o.a??1,c:o.c||B1,t:o.t||T0,sn:o.sn||0,je:o.je||0,li:o.li||0,m:0,v0:o.v0||0,fx:o.fx})}
/* obrazek stojący w punkcie świata; o: skala, odbicie, kolor, zakotwiczenie */
function sp(n,x,y,z,o={}){const s=at.s[n];if(!s)return;const f=s[7]*cam.U*(o.s||1),t=s[6],w=s[2]/t*f,h=s[3]/t*f*(o.sy??1),X=px(x,y)+(o.dx||0)*cam.U,Y=py(x,y,z)+(o.dy||0)*cam.U,fl=o.f?-1:1;let l=X-s[4]*f*fl,r=l+w*fl,T=Y-s[5]*f*(o.sy??1),b=T+h;const v0=o.v0||0;const T2=T+(b-T)*v0;if(Math.max(l,r)<-60||Math.min(l,r)>W+60||b<-60||T>H+60)return;const w2=o.w||0;
 const P=o.rot?rotP([l,T2,r,T2,r,b,l,b],X,Y,o.rot):[l+w2,T2,r+w2,T2,r,b,l,b];L.push({k:key(x,y)+(o.k||0),s,P,a:o.a??1,c:o.c||B1,t:o.t||T0,sn:o.sn||0,je:o.je||0,li:o.li||0,m:0,v0});
 if(o.ci){const hh=(Y-T2),q=o.ci,bb=b-Y;SH.push({s,P:[l-hh*.62,Y-hh*.20*1+0,r-hh*.62,Y-hh*.20,r+bb*.3,Y+bb*.5,l+bb*.3,Y+bb*.5],a:q*(o.a??1),v0})}}
function kolo(x,y,f,fl,q,kat,o={}){const s=at.s.kolo,X=px(x,y)+(o.dx||0)*cam.U+q[0]*f*fl,Y=py(x,y)+(o.dy||0)*cam.U+q[1]*f,c=Math.cos(kat),d=Math.sin(kat),p=(u,v)=>{const a=c*u-d*v,b=d*u+c*v;return[X+(q[2]*a+q[4]*b)*f*fl,Y+(q[3]*a+q[5]*b)*f]},P=[...p(-1,-1),...p(1,-1),...p(1,1),...p(-1,1)];L.push({k:key(x,y)+(o.k||0),o:nrP,z:.001,s,P,a:o.a??1,c:o.c||B1,t:T0,sn:0,je:0,li:0,m:0,v0:0,uv:[0,0,1,1]})}
function plotek(n,x,y,o){const s=at.s[n];if(!s)return;const N=5,f=s[7]*cam.U*(o.s||1),fl=o.f?-1:1,X=px(x,y),Y=py(x,y)+(o.dy||0)*cam.U,l=X-s[4]*f*fl,w=s[2]/s[6]*f*fl,T=Y-s[5]*f,h=s[3]/s[6]*f,na=n==='plot'?.42:.46;if(X<-120*cam.U||X>W+120*cam.U||Y<-20||Y>H+90*cam.U)return;for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,m=((a+b)/2-.5)*Math.abs(w);L.push({k:key(x,y)-m*na/(cam.K*cam.r),s,P:[l+w*a,T,l+w*b,T,l+w*b,T+h,l+w*a,T+h],a:1,c:B1,t:T0,sn:o.sn||0,je:0,li:0,m:0,v0:0,uv:[a,0,b,1]})}}
const rotP=(P,X,Y,a)=>{const c=Math.cos(a),s=Math.sin(a),o=[];for(let i=0;i<8;i+=2){const x=P[i]-X,y=P[i+1]-Y;o.push(X+x*c-y*s,Y+x*s+y*c)}return o};
/* postać: nogi o dwóch odcinkach z kolanem, stopa w podporze stoi w miejscu; tułów to siatka, więc zgina się w pasie, a ręce i poły pracują z krokiem.
   ph faza kroku, am siła ruchu, ta skłon, D droga jednego pełnego kroku w polach, ga galop */
const gl01=v=>v<0?0:v>1?1:v*v*(3-2*v);
/* człowiek jako bryła: przód i plecy owinięte wokół walca o przekroju elipsy, obracane o kąt psi (0 do widza, + w prawo, PI tyłem).
   Sylwetka zachowuje grubosi_ć pod każdym kątem, a ręce i narzędzia krążą wokół tułowia. */
const NOG=ATLAS.nog;
/* ruchy robocze: faza 0..1, uderzenie wypada na przełomie 1 i 0 */
const KR={kamien:'skora',kowal:'skora',sadow:'skora'},SBK={kamien:[-.150,.135,.690],kowal:[-.120,.180,.690],sadow:[-.128,.160,.675]};
function ruch(t,c){const m=(a,b,k)=>a+(b-a)*k;
 if(t==='axe'||t==='pick'||t==='mlot'||t==='rab'){const r=c<.14?0:c<.58?gl01((c-.14)/.44):c<.70?1:1-Math.pow((c-.70)/.30,2),od=c<.14?Math.sin(c/.14*3.1416):0,
  q={axe:[-.22,1.95,.16,.17,.47,.72,.20,.27,.27],pick:[-.72,1.90,.17,.17,.52,.74,.20,.27,.36],mlot:[-.16,1.75,.27,.20,.37,.74,.03,.03,.25],rab:[-.80,1.90,.17,.17,.53,.74,.20,.27,.38]}[t];return{t:t==='rab'?'axe':t,th:m(q[0],q[1],r)+od*.07,u:m(q[2],q[3],r)+.06*Math.sin(3.1416*r),v:m(q[4],q[5],r),a2:m(q[6],q[7],r),ta:m(q[8],-.11,r),kn:m(.10,0,r),lu:m(.045,-.030,r)}}
 if(t==='kos'){const k=c<.08?0:c<.55?gl01((c-.08)/.47):1-gl01((c-.55)/.45);return{t,f:m(-1.0,.80,k),ta:.19,kn:.07,lu:m(.035,-.030,k),sk:m(-.9,.9,k)}}
 if(t==='pila'){const k=.5-.5*Math.cos(c*6.283);return{t,th:-.14,u:m(.13,.27,k),v:m(.49,.46,k),ta:m(.17,.29,k),kn:.06,lu:m(-.015,.035,k)}}
 if(t==='jab'){const k=c<.36?gl01(c/.36):c<.52?1:1-gl01((c-.52)/.33);return{t,u:m(.24,.25,k),v:m(.42,1.03,k)-(c>.36&&c<.52?.03*Math.sin((c-.36)/.16*3.1416):0),g:c>.45&&c<.86,sp:c>=.86?(c-.86)/.14:-1,ta:m(.10,-.03,k),kn:m(.05,0,k),lu:m(.02,.01,k)}}
 return null}
const PRAWO_=new Set(['luk','spear','bow','kamien','lowca','gosc1','pan','kup1','gornik','rolnik','rolnik0','sadow']);
let nrP=0;
function czlowiek(n,x,y,z,o,M){const f=M.s*cam.U*(o.s||1),X=px(x,y)+(o.dx||0)*cam.U,Y=py(x,y,z)+(o.dy||0)*cam.U;if(X<-90||X>W+90||Y<-40||Y>H+160)return;
 nrP++;if(!o.rot&&o.ci!==0){const R=M.s*66*cam.U*(o.s||1),X0=px(x,y),Y0=py(x,y,z);SH.push({pl:1,mm:1,P:[X0-R,Y0-R*.52,X0+R,Y0-R*.52,X0+R,Y0+R*.52,X0-R,Y0+R*.52],a:.80*(o.a??1)})}const s0=PRAWO_.has(n)?1:-1,mir=o.mi??(o.f?-1:1),k=key(x,y)+(o.k||0),ph=o.ph||0,am=o.am||0,Hh=-M.top*f,rot=o.rot||0,vx=(o.vx||0)*mir,vy=o.vy||0,D=(o.D||.42*(o.s||1))*cam.K,cy=((ph/6.28318)%1+1)%1,B=.24*s0,q0=o.q0||0,ps0=q0+B,cs=Math.cos(q0),sn=Math.sin(q0),bok=Math.sin(ps0),zn=cs<0&&Math.abs(vx)>.12?(vx<0?-1:1):bok<0?-1:1,plaski=Math.abs(sn)<.02,osx=M.o*f;
 const kol=o.c||B1;
 const add=(s,P,dk,uv,sh,sh2)=>{P=P.map((v,i)=>i&1?v+Y:X+v*mir);if(rot)P=rotP(P,X,Y,rot);L.push({k,o:nrP,z:dk,s,P,a:o.a??1,c:sh===undefined?kol:[kol[0]*sh,kol[1]*sh,kol[2]*sh],c2:sh2===undefined?0:[kol[0]*sh2,kol[1]*sh2,kol[2]*sh2],t:o.t||T0,sn:0,je:0,li:o.li||0,m:0,v0:0,uv})};
 const cien=(s,l,r,T,b,uv)=>{if(rot||o.ci===0)return;SH.push({s,uv,P:[X+l*mir+T*.62,Y+T*.22,X+r*mir+T*.62,Y+T*.22,X+r*mir+b*.62,Y+b*.22,X+l*mir+b*.62,Y+b*.22],a:(o.ci||.8)*(o.a??1),v0:0})};
 // osi_ nóg i ciała w ekranie
 const lat=(v,g=0)=>osx+(v-osx)*cs+g*sn;
 const FO=[],du=.60,LG=Hh*.47,gm=Math.hypot(vx,vy*cam.r),st=Math.min(du,LG*1.02/Math.max(1,D*gm)),pol=D*gm*st*.5*am;
 // miednica opada, gdy nogi są rozstawione, i wznosi się nad nogą podporową
 const dm=(LG-Math.sqrt(Math.max(LG*LG*.5,LG*LG-pol*pol)))*.92+Hh*.010*am,bob0=-dm*(.56+.44*Math.cos(12.566*(cy-.03))),kol_x=Hh*.011*am*Math.sin(6.283*(cy-.08))*Math.max(.25,1-Math.abs(vx));
 const RW_=[.09,.24,.42,.58,.74,.87,1],RQ=[0,.28,.54,.80,1];
 // chód na kosi_ciach: biodro, kolano i kostka liczone w płaszczyźnie marszu, potem rzut na ekran
 const Nd=NOG.k[n],NW=Nd&&NOG.w[Nd],kosc=!!NW;let bobk=0;
 if(kosc){const k=LG/NW[0],l1=NW[1]*k,l2=Math.hypot(NW[2],NW[3])*k,lt=l1+l2,zk=LG-lt,sp_=n==='sadow'?.6:1,A_=Math.min(D*.30,LG*.50)*am*sp_,RU=o.pn?ruch(o.pn,o.pr||0):null,CE=RU?1.15:o.ce||0,hz=lt-LG*(.035*CE+(RU?RU.kn||0:0))*(1-am)-am*LG*(.050-.034*Math.cos(12.566*(cy-.30))),sg=vx>=0?1:-1,avx=Math.min(1,Math.abs(vx)*1.15),avs=Math.abs(vx),pion=gl01((.52-avs)/.30),axx_=NW[2]*k,wF=Math.max(.56,.34+.70*avs),vyr=vy*cam.r,U_='nU_'+Nd,S_='nL_'+Nd,su=at.s[U_],ss=at.s[S_],fu=k/su[6],fsz=k/ss[6];bobk=hz-lt;
  const px0=osx,R1=NW[4]*k,gr=Math.atan2(NW[3],NW[2]);
  for(let i=0;i<2;i++){const c=(cy+(i?.5:0))%1,m=i?-1:1;let s,z,fi;
   if(c<.6){s=A_*(1-2*c/.6);const h=gl01((c-.33)/.27);z=h*.090*LG;fi=c<.1?-.30*(1-c/.1):h*.52}
   else{const t=(c-.6)/.4;s=A_*(-1+2*t*t*(3-2*t));z=LG*(.090*Math.pow(1-t,1.5)+.050*Math.sin(Math.PI*t));fi=t<.5?.52-.60*gl01(t/.5):-.08-.22*gl01((t-.5)/.5)}
   s+=LG*.015*am;if(CE)s+=(i?-1:1)*LG*.19*CE*(1-am);z*=am;fi*=am;let dz=hz-z,d=Math.hypot(s,dz);const mx=lt*.998;if(d>mx){dz=Math.sqrt(Math.max(1,mx*mx-s*s));z=hz-dz;d=mx}
   const cA=Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))),al=Math.atan2(s,dz)+Math.acos(cA),ks=Math.sin(al)*l1,kz=hz-Math.cos(al)*l1;
   // rozstaw nóg w poprzek marszu; w staniu stopy szerzej niż w kroku
   const sgF=am>.02&&pion>.5?(-vy*m>=0?1:-1):sg,lb=LG*(.085+.035*pion)*m,lf=LG*(.15-.075*am+.055*am*pion)*m,nach=am*cam.r*(pion>.5?vy*.40:vy*.56/Math.max(.55,avs)),cent=(ss[2]*fsz*.5-ss[4]*k-axx_)*wF*pion*.55,Pr=(s_,z_,l)=>[px0+vx*s_-vy*l,-zk-z_+vyr*s_+vx*cam.r*l],stoj=1-am,lx=stoj*(1-Math.abs(vy))*LG*.13*m;
   const Hp=Pr(0,hz,lb),Kn=Pr(ks,kz,(lb+lf)/2),An=Pr(s,z,lf);Kn[0]+=lx*.55;An[0]+=lx;Hp[0]+=lx*.3;{const l_=(o.lu||0)*mir;Hp[0]+=l_*.85;Kn[0]+=l_*.42}
   const near=(vx*m>=0)!==(cs<0&&0),dk=near?-.0003:-.0005,shd=near?1:.84,ov=NW[5]?.00004:-.00004;
   // udo
   let tx=Kn[0]-Hp[0],ty=Kn[1]-Hp[1];const lp=Math.max(1,Math.hypot(tx,ty));tx/=lp;ty/=lp;const wU=su[2]*fu,xU=-su[4]*k,hU=su[3]*fu,pu=(x,y)=>{const q=y<=l1?y*lp/l1:lp+(y-l1);return[Hp[0]+tx*q+ty*x*sg,Hp[1]+ty*q-tx*x*sg]};
   const pas=(s_,pt,x0,w,h,y0,V,z_,sh_)=>{let a=pt(x0,y0+h*V[0]),b=pt(x0+w,y0+h*V[0]);for(let j=1;j<V.length;j++){const e=pt(x0,y0+h*V[j]),g=pt(x0+w,y0+h*V[j]);add(s_,[a[0],a[1],b[0],b[1],g[0],g[1],e[0],e[1]],z_,[0,V[j-1],1,V[j]],sh_);if(!rot&&o.ci!==0){const C=p=>[X+p[0]*mir-p[1]*.0+p[1]*.62*1,Y+p[1]*.22];SH.push({s:s_,uv:[0,V[j-1],1,V[j]],P:[...C(a),...C(b),...C(g),...C(e)],a:(o.ci||.8)*(o.a??1),v0:0})}a=e;b=g}};
   pas(su,pu,xU,wU,hU,0,[0,Math.min(.95,l1/hU),1],dk,shd*.97);
   // łydka i but: do kostki sztywno z kolanem, stopa ma własny kąt
   let qx=An[0]-Kn[0],qy=An[1]-Kn[1];const lq=Math.max(1,Math.hypot(qx,qy));qx/=lq;qy/=lq;const cg=Math.cos(gr),sg_=Math.sin(gr),fa=fi*avx,cf=Math.cos(fa),sf=Math.sin(fa),ay=NW[3]*k,axx=NW[2]*k,rl=Math.max(.55,lq/l2),lyd=(x,y)=>{const u=(x*cg+y*sg_),v=(x*sg_-y*cg),u2=u<0?u:u*lq/l2;return[Kn[0]+qx*u2+qy*v*sgF,Kn[1]+qy*u2-qx*v*sgF]},stp=(x,y)=>{const a=(x-axx)*wF,b=(y-ay)*(1-.12*(1-avx));return[An[0]+(a*cf-b*sf-cent)*sgF,An[1]+a*sf+b*cf+(a-cent)*nach]},hS=ss[3]*fsz,yS=-ss[5]*k,va=(ay-yS)/hS,dl=.05*LG/hS;
   pas(ss,(x,y)=>y<ay-.01*LG?lyd(x,y):stp(x,y),-ss[4]*k,ss[2]*fsz,hS,yS,[0,-yS/hS,va-dl,va+dl*.9,1],dk+ov,shd);
   FO.push([px0+m,vx*s,vyr*s-z,px0+m])}}
 for(let i=0;i<(kosc?0:M.n.length);i++){const q=M.n[i],fy=q[3]*f,fx=lat(q[2]*f),hx=osx+(lat(q[0]*f)-osx)*(1-.16*am),c=(cy+(i?.5:0))%1;let p,up=0,pit=0;
  if(c<du){p=.5-c/du;const h=gl01((c-.40)/.20);up=h*.055;pit=h*.46;if(c<.09)pit=-.30*(1-c/.09)}
  else{const t=(c-du)/(1-du);p=-.5+t*t*(3-2*t);up=.055*(1-t)*(1-t)+.095*Math.sin(Math.PI*Math.pow(t,.72));pit=t<.45?.46-.69*gl01(t/.45):-.23-.07*(t-.45)/.55}
  const kr=1/Math.max(.001,1),ox=vx*D*st*p*am*kr,oy=vy*cam.r*D*st*p*am-up*LG*am;FO.push([hx,ox,oy,fx]);
  const s=at.s[n+'_'+i];if(!s)continue;const lf=zn===s0||Math.abs(bok)<=.38&&cs>0?1:-1,wn=.86+.14*Math.abs(cs),w=s[2]/s[6]*f*lf*wn,h=s[3]/s[6]*f,T=-s[5]*f,dk=-(q[2]*f-osx)*sn,sh=dk<-1?.88:1;
  const ry=fy-LG,ay=fy-LG*.12,H0=[hx,ry],A0=[fx,ay],H1=[hx+kol_x,ry-bob0],A1=[fx+ox,ay+oy],Lc=Math.hypot(A0[0]-H0[0],A0[1]-H0[1]),dx=A1[0]-H1[0],dy=A1[1]-H1[1],dl=Math.hypot(dx,dy),hh=Math.sqrt(Math.max(0,Lc*Lc-dl*dl))*.5,fw=Math.max(-1,Math.min(1,vx*1.25)),Kn=[(H1[0]+A1[0])/2+fw*hh,(H1[1]+A1[1])/2+Math.abs(vy)*hh*.22],mi=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const P1=mi(H1,Kn,.70),P2=mi(Kn,A1,.30),krz=v=>v<.35?mi(H1,Kn,v*2):v>.65?mi(Kn,A1,v*2-1):(()=>{const g=(v-.35)/.30,a=mi(P1,Kn,g),b=mi(Kn,P2,g);return mi(a,b,g)})(),t0=Math.atan2(A0[1]-H0[1],A0[0]-H0[0]),fk=pit*am*zn*Math.min(1,Math.abs(vx)*1.5);
  const mid=v=>{let a=0;while(a<3&&v>RQ[a+1])a++;const g=(v-RQ[a])/(RQ[a+1]-RQ[a]);return(q[4][a]+(q[4][a+1]-q[4][a])*g)*f};
  const wiersz=v=>{const yy=T+h*v,cc=mid(v),xc=lat(cc),lo=(-s[4]*f-cc)*lf*wn,s_=Math.max(0,(yy-ry)/(ay-ry)),rot_=(ox_,oy_,a,C)=>{const c=Math.cos(a),d=Math.sin(a);return[C[0]+ox_*c-oy_*d,C[1]+ox_*d+oy_*c]};
   const v1=Math.min(1,s_),a=krz(Math.max(0,v1-.03)),b=krz(Math.min(1,v1+.03)),th=Math.atan2(b[1]-a[1],b[0]-a[0])-t0,g=gl01((s_-.90)/.14),an=th*(1-g)*gl01((s_+.06)/.34)+fk*g;
   const C=s_<1?krz(v1):A1,rx=s_<1?H0[0]+(A0[0]-H0[0])*s_:A0[0],r0=xc-rx,ydl=s_<1?0:yy-ay;return[rot_(r0+lo,ydl,an,C),rot_(r0+lo+w,ydl,an,C)]};
  let W1=wiersz(.09);{const mx=(W1[0][0]+W1[1][0])/2,my=(W1[0][1]+W1[1][1])/2,hw=(W1[1][0]-W1[0][0])*.5,hx1=H1[0]+(fx-H0[0])*.12,ty=Math.min(my-2,H1[1]+LG*.02);if(my-ty>1)add(s,[hx1-hw*.92,ty,hx1+hw*.92,ty,W1[1][0],W1[1][1],W1[0][0],W1[0][1]],dk>0?-.00032:-.00052,[0,.10,1,.16],sh*.93)}for(let j=0;j<6;j++){const W2=wiersz(RW_[j+1]);add(s,[...W1[0],...W1[1],...W2[1],...W2[0]],dk>0?-.0003:-.0005,[0,RW_[j],1,RW_[j+1]],sh);W1=W2}
  const l9=fx+(-s[4]*f-q[2]*f)*lf*wn;cien(s,l9+ox*.5,l9+w+ox*.5,T,T+h+oy)}
 const bob_=kosc?bobk:bob0,nw=o.pn&&at.s[n+'_w']?n+'_w':n,s=at.s[nw],sb=at.s[nw+'_b']||s;if(!s)return[X,Y];const Wt=s[2]/s[6]*f,Ht=s[3]/s[6]*f,Lx=-s[4]*f,Ty=-s[5]*f,Wb=sb[2]/sb[6]*f,Hb=sb[3]/sb[6]*f,Lb=-sb[4]*f,Tb=-sb[5]*f,ma=Hh<44,nk=ma?4:7,RZ=ma?[0,2,4,5,8,11,14]:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14],nr=RZ.length-1,PR=o.pn?ruch(o.pn,o.pr||0):null,ta=(PR?PR.ta:o.ta||0)*zn,lu=(PR?PR.lu*Hh*(vx<0?-1:1)*1:(o.lu||0)*mir),ps=Math.sin(6.283*(cy+.05))*am,ca=Math.cos(ta),sa=Math.sin(ta),pyw=-.46*Hh,sz2=Hh*.17,FL=(()=>{if(FO.length<2)return[0,0];const a=Math.min(FO[0][3],FO[1][3]),b=Math.max(FO[0][3],FO[1][3]);return[Math.min(0,Math.min(FO[0][3]+FO[0][1],FO[1][3]+FO[1][1])-a),Math.max(0,Math.max(FO[0][3]+FO[0][1],FO[1][3]+FO[1][1])-b)]})();
 const skr=.07*Math.cos(6.283*cy)*am*(cs<0?-1:1),kol2=-Math.sin(6.283*cy+.31)*am*Hh*.005,prz=am*.030*vx*Hh;const go=(x,y)=>{const t=y/Hh,up=gl01((-.40-t)/.16);const gu=Math.max(-1,Math.min(1,(x-osx)/sz2)),gb=sz2*Math.sqrt(1-gu*gu*.96),tw=t<-.40?-skr*gl01((-.40-t)/.18)*(1-.55*gl01((-.80-t)/.08)):skr*.8*gl01((t+.62)/.2);let X1=gb*tw+kol2*(1-gl01((t+.30)/.35)*.7)+prz*gl01((-.36-t)/.6)+osx+(x-osx)*(1+(ca-1)*up)-(y-pyw)*sa*up,Y1=y+((x-osx)*sa+(y-pyw)*(ca-1))*up+(x-osx)/sz2*ps*Hh*.004*up;if(t>-.42){const g=gl01((t+.42)/.40)*.52,u=Math.max(-1,Math.min(1,(x-osx)/sz2));X1+=(u>0?FL[1]*u:FL[0]*-u)*g+Math.sin(12.566*cy-t*3)*am*Hh*.006*g}X1+=kol_x*(1-gl01((t+.35)/.35))+ps*Hh*.007*gl01((-.55-t)/.15)*zn;return[X1+lu*(1-gl01((t+.45)/.45)*.6),Y1-bob_*(1-gl01((t+.22)/.22))]};
 // światło z lewej od góry
 const swi=a=>Math.min(1.08,.80+.27*Math.max(0,Math.cos(a+.45)));
 const RW=[];for(let j=0;j<=nr;j++){const q=M.w[RZ[j]],c=q[0]*f,w=q[1]*f*1.02,hd=RZ[j]<=M.g;RW.push({c:osx+(c-osx)*cs,cx:c,w,d:Math.min(w*(hd?.96:.88),M.w[3][1]*f*[1.05,1.05,1.05,1.05,1.05,1.05,1.1,1.25,1.5,9,9,9,9,9,9][RZ[j]]),y:Ty+Ht*q[2],v:q[2],hd})}
 const strona=(tyl)=>{const S_=tyl?sb:s,L0=tyl?Lb:Lx,W0=tyl?Wb:Wt,T0_=tyl?Tb:Ty,H0=tyl?Hb:Ht,co=tyl?-1:1;
  const zak=(q,cc,ss)=>{const gr=Math.atan2(co*q.w*cc,Math.abs(q.d*ss)||1e-6);return ss>0?[-PI2,Math.max(-PI2,Math.min(PI2,gr))]:[Math.min(PI2,Math.max(-PI2,-gr)),PI2]};
  for(let j=0;j<nr;j++){const A=RW[j],C=RW[j+1],hd=A.hd&&C.hd,od=!tyl&&hd&&zn!==s0&&Math.abs(bok)>.38?-1:1,cc=od<0?Math.cos(ps0+B):cs,ss=od<0?Math.sin(ps0+B):sn,[a0,a1]=zak(A,cc,ss),[c0,c1]=zak(C,cc,ss),sze=Math.max(a1-a0,c1-c0);if(sze<.04)continue;
   const m=Math.max(1,Math.ceil(nk*sze/Math.PI)),pt=(q,a)=>{const S1=Math.sin(a),e=Math.cos(a)*co,p=go(q.c+q.w*S1*cc+q.d*e*ss,q.y);return[p[0],p[1],(q.cx+od*q.w*.95*S1-L0)/W0,swi(Math.atan2(S1*cc/q.w+e*ss/q.d,Math.max(.001,-S1*ss/q.w+e*cc/q.d)))]};
   let P1=pt(A,a0),Q1=pt(C,c0);for(let i=1;i<=m;i++){const P2=pt(A,a0+(a1-a0)*i/m),Q2=pt(C,c0+(c1-c0)*i/m);add(S_,[P1[0],P1[1],P2[0],P2[1],Q2[0],Q2[1],Q1[0],Q1[1]],0,0,(P1[3]+Q1[3])/2,(P2[3]+Q2[3])/2);L[L.length-1].uv4=[P1[2],P2[2],Q2[2],Q1[2],(A.y-T0_)/H0,(C.y-T0_)/H0];P1=P2;Q1=Q2}}
   };
 const PI2=Math.PI/2;if(plaski){const S_=cs<0?sb:s,L0=cs<0?Lb:Lx,W0=cs<0?Wb:Wt,T0_=cs<0?Tb:Ty,H0=cs<0?Hb:Ht,g=cs<0?-1:1,cx=ma?3:5,ry=ma?5:9,G2=[],zw_=cs<0?.96:1;for(let j=0;j<=ry;j++)for(let i=0;i<=cx;i++)G2.push(go(osx+(L0+W0*i/cx-osx)*g,T0_+H0*j/ry));for(let j=0;j<ry;j++)for(let i=0;i<cx;i++){const a=G2[j*(cx+1)+i],b=G2[j*(cx+1)+i+1],d=G2[(j+1)*(cx+1)+i+1],e=G2[(j+1)*(cx+1)+i];add(S_,[a[0],a[1],b[0],b[1],d[0],d[1],e[0],e[1]],0,[i/cx,j/ry,(i+1)/cx,(j+1)/ry],zw_)}}else{strona(true);strona(false)}
 // to, co wystaje poza obrys ciała (rękawy, kosa na ramieniu, pochwa szabli): płaskie skrzydła, nigdy cieńsze niż .4
 const kz=(cs<0?-1:1)*Math.max(.55,Math.abs(cs)),tyl=cs<0,S_=tyl?sb:s,L0=tyl?Lb:Lx,W0=tyl?Wb:Wt;
 if(!plaski)for(const st of[-1,1]){const z1=-st*sn;for(let j=0;j<nr;j++){const A=RW[j],C=RW[j+1],ea=A.cx+st*A.w*.96,ec=C.cx+st*C.w*.96,kr=st<0?L0:L0+W0;if((kr-ea)*st<1&&(kr-ec)*st<1)continue;const ba=A.c+st*A.w*.96*cs,bc=C.c+st*C.w*.96*cs,p=[go(ba,A.y),go(ba+(kr-ea)*kz,A.y),go(bc+(kr-ec)*kz,C.y),go(bc,C.y)];
   L.push({k,o:nrP,z:z1>.12?.00005:-.0001,s:S_,P:p.flatMap(v=>rot?(()=>{const c=Math.cos(rot),d=Math.sin(rot);return[X+v[0]*mir*c-v[1]*d,Y+v[0]*mir*d+v[1]*c]})():[v[0]*mir+X,v[1]+Y]),a:o.a??1,c:kol,t:o.t||T0,sn:0,je:0,li:o.li||0,m:0,v0:0,uv4:[(ea-L0)/W0,(kr-L0)/W0,(kr-L0)/W0,(ec-L0)/W0,A.v,C.v]})}}
 cien(s,osx-Wt*.5*Math.max(.7,Math.abs(cs)),osx+Wt*.5*Math.max(.7,Math.abs(cs)),Ty,Ty+Ht);
 const ud=o.ud||0;const ce=o.ce||0,cu=o.cu??-1,FW=PRAWO_.has(n)?1:-1,bez_=PR?(n==='kowal'?[0]:[0,1,2]):[];
 if(PR)praca_();
 function praca_(){
  // płaszczyzna ruchu: u do przodu, l w bok, v w górę (w wysokosi_ciach postaci), rzut jak dla nóg
  const vs=vx*mir,sgx=vs<0?-1:1,fx=sgx*Math.max(.62,Math.abs(vs)),fy=vy*cam.r,rz=(u,l,v)=>[osx+(u*fx-vy*l)*Hh*mir,(-v+u*fy+fx*cam.r*l)*Hh],N_=KR[n]||n,RK=n==='sadow'||n==='kamien'||n==='kowal'?'rolnik0':n,tyl=cs<0;
  const bar=m=>{const d=(m===bl)===tyl?sgx:-sgx;const B=!tyl&&SBK[n];return B?go(B[d*mir>0?1:0]*Hh,-B[2]*Hh):go(osx+d*mir*Hh*(d===sgx?.108:.092),-.700*Hh)},
   kw=(nm,A,ex,ey,z,sh=1)=>{const e=at.s[nm];if(!e)return;const q=e[7]/e[6]*cam.U*(o.s||1),x0=-e[4]*e[6]*q,y0=-e[5]*e[6]*q,x1=x0+e[2]*q,y1=y0+e[3]*q,P=(x,y)=>[A[0]+ex[0]*x+ey[0]*y,A[1]+ex[1]*x+ey[1]*y],v=[P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)].flat();add(e,v,z,[0,0,1,1],sh);if(!rot&&o.ci!==0)SH.push({s:e,uv:[0,0,1,1],P:[0,2,4,6].flatMap(i=>[X+v[i]*mir+v[i+1]*.62,Y+v[i+1]*.22]),a:(o.ci||.8)*(o.a??1),v0:0})},
   // ręka: jeden obrazek od barku do dłoni, zgięty łagodnie w łokciu
   ramie=(nm,S,E0,H,z,sh)=>{const e=at.s[nm];if(!e)return;const q=e[7]/e[6]*cam.U*(o.s||1),kk=e[6]/2.56,pd=18*kk,lu=66*kk,lf=70*kk,hp=e[3],ax=e[4]*e[6]*q,w=e[2]*q,d1=[E0[0]-S[0],E0[1]-S[1]],d2=[H[0]-E0[0],H[1]-E0[1]],n1=Math.max(1,Math.hypot(...d1)),n2=Math.max(1,Math.hypot(...d2)),T1=[d1[0]/n1,d1[1]/n1],T2=[d2[0]/n2,d2[1]/n2],b=.42,
     pt=y=>{// y: piksele obrazka od barku
      const t=y/lu,g=(y-lu)/lf;if(t<1-b)return[S[0]+d1[0]*t,S[1]+d1[1]*t,T1];if(g>b){const k=g;return[E0[0]+d2[0]*Math.min(1,k)+T2[0]*Math.max(0,k-1)*lf*q,E0[1]+d2[1]*Math.min(1,k)+T2[1]*Math.max(0,k-1)*lf*q,T2]}
      const a=[S[0]+d1[0]*(1-b),S[1]+d1[1]*(1-b)],c=[E0[0]+d2[0]*b,E0[1]+d2[1]*b],u=(y-lu*(1-b))/(lu*b+lf*b),v=1-u,k1=2*v*u,px_=v*v*a[0]+k1*E0[0]*.8+k1*.1*(a[0]+c[0])+u*u*c[0],py_=v*v*a[1]+k1*E0[1]*.8+k1*.1*(a[1]+c[1])+u*u*c[1];let tx=T1[0]*v+T2[0]*u,ty=T1[1]*v+T2[1]*u;const m=Math.max(.2,Math.hypot(tx,ty));return[px_,py_,[tx/m,ty/m]]},
     yy=[-pd,0,lu*(1-b),lu*(1-b*.6),lu*(1-b*.25),lu,lu+lf*b*.3,lu+lf*b*.65,lu+lf*b,lu+lf*.75,hp-pd],rz_=y=>{const[x0,y0,T]=pt(y),s0=-1*mir;return[x0+T[1]*-ax*-s0*-1,y0-T[0]*-ax*-s0*-1,x0+T[1]*(w-ax)*-s0*-1,y0-T[0]*(w-ax)*-s0*-1]};
     let A=rz_(yy[0]);for(let i=1;i<yy.length;i++){const B=rz_(yy[i]);add(e,[A[0],A[1],A[2],A[3],B[2],B[3],B[0],B[1]],z,[0,(yy[i-1]+pd)/hp,1,(yy[i]+pd)/hp],sh);A=B}
     if(!rot&&o.ci!==0){const C=p=>[X+p[0]*mir+p[1]*.62,Y+p[1]*.22];for(const[y0,y1]of[[0,lu],[lu,hp-pd]]){const a=rz_(y0),c=rz_(y1);SH.push({s:e,uv:[0,(y0+pd)/hp,1,(y1+pd)/hp],P:[...C(a),...C([a[2],a[3]]),...C([c[2],c[3]]),...C(c)],a:(o.ci||.8)*(o.a??1),v0:0})}}},
   reka=(m,H,z,sh)=>{const S=bar(m),L1=Hh*(SBK[n]?.150:.185),L2=Hh*.175;let dx=H[0]-S[0],dy=H[1]-S[1],D=Math.hypot(dx,dy);const k=Math.max(1,D/(L1+L2)*1.002),a=L1*k,b=L2*k,c=Math.max(-1,Math.min(1,(a*a+D*D-b*b)/(2*a*Math.max(1,D)))),f0=Math.atan2(dy,dx),g=Math.acos(c),E1=[S[0]+Math.cos(f0+g)*a,S[1]+Math.sin(f0+g)*a],E2=[S[0]+Math.cos(f0-g)*a,S[1]+Math.sin(f0-g)*a],wy=(m===bl)===tyl?sgx:-sgx,oc=e=>e[1]+e[0]*mir*wy*(PR.t==='jab'&&H[1]<S[1]?1.2:.16),E0=oc(E1)>oc(E2)?E1:E2;ramie('u_'+N_,S,E0,H,z,sh)},
   zn1=vs*1>=0?1:-1,bl=zn1,da=-bl; // ręka bliższa widza i dalsza
  const Zf=tyl?-.0004:.00010,Zb=tyl?-.00046:.00006,zT=(Zf+Zb)/2,pl=(th)=>{const c=Math.cos(th),d=Math.sin(th);return[[c*fx*mir,-d+c*fy],[d*fx*mir,c+d*fy]]};
  if(PR.t==='axe'||PR.t==='pick'||PR.t==='mlot'){const[ex,ey]=pl(PR.th),G=rz(PR.u,0,PR.v),at_=a=>[G[0]+ex[0]*a*Hh,G[1]+ex[1]*a*Hh];
   if(PR.t!=='mlot')reka(da,at_(PR.a2),Zb,.86);kw('n_'+PR.t,at_(-.05),ex,ey,zT);if(PR.t==='mlot')reka(da,at_(.03),Zf,1);else reka(bl,at_(0),Zf,1)}
  else if(PR.t==='kos'){const R=.50,hb=.05*Math.sin(PR.f),Q=rz(.15+R*Math.cos(PR.f),R*1.15*Math.sin(PR.f),.035),B=rz(.17-hb*.6,hb,.575),dx=Q[0]-B[0],dy=Q[1]-B[1],e=at.s.n_kos,q=e[7]/e[6]*cam.U*(o.s||1),Lk=306*e[7]/2.5059*cam.U*(o.s||1),D=Math.hypot(dx,dy),ex=[dx/Lk,dy/Lk],ey=[-dy/D,dx/D],na=t=>[B[0]+dx*t,B[1]+dy*t],T=rz(.15+R*1.02*Math.cos(PR.f-.72),R*1.02*Math.sin(PR.f-.72),.02),tx=T[0]-Q[0],ty=T[1]-Q[1],o2=at.s.n_ostrze,Lo=152*o2[7]/2.5059*cam.U*(o.s||1),td=Math.max(1,Math.hypot(tx,ty)),s1=(tx*(-dy)+ty*dx)>0?-1:1;
   kw('n_ostrze',Q,[tx/Lo,ty/Lo],[-ty/td*s1*.85,tx/td*s1*.85],tyl?-.00045:.00009);reka(da,na(.36),Zb,.86);kw('n_kos',B,ex,ey,zT);reka(bl,na(.05),Zf,1)}
  else if(PR.t==='pila'){const[ex,ey]=pl(PR.th),G=rz(PR.u,0,PR.v);reka(da,[G[0]+ex[0]*.12*Hh-ey[0]*.06*Hh,G[1]+ex[1]*.12*Hh-ey[1]*.06*Hh],Zb,.86);kw('n_pila',G,ex,ey,zT);reka(bl,[G[0]-ey[0]*.07*Hh,G[1]-ey[1]*.07*Hh],Zf,1)}
  else if(PR.t==='jab'){const K=rz(.33,.06*bl,.155),H=rz(PR.u,0,PR.v),pz=[[1,0],[0,1]];kw('n_kosz',K,[sgx*mir*.80,0],[0,.80],tyl?-.00050:.00003);if(PR.g)kw('n_jab',[H[0],H[1]-Hh*.03],pz[0],pz[1],Zf-.00001);if(PR.sp>=0)kw('n_jab',rz(PR.u+.06*PR.sp,0,.40-.26*PR.sp),pz[0],pz[1],Zf-.00001);reka(bl,rz(-.125,0,.355),Zf,1);reka(da,H,Zf+.00002,.95)}
 }
 // --- walka: cięcie szablą, celowanie z muszkietu, pchnięcie piką
 const mie=(a,b,t)=>a+(b-a)*t,kon=(p,V)=>add(...V),kawal=(nm,hx,hy,ang,sk,osi_,z,sh=1,al=1)=>{const e=at.s[nm];if(!e)return;const c=Math.cos(ang),d=Math.sin(ang),w=e[2]/e[6]*sk,h=e[3]/e[6]*sk*osi_,l=-e[4]*sk,t=-e[5]*sk*osi_,P=(x,y)=>[bz[0]+(hx+x*c-y*d)*kz,bz[1]+hy+x*d+y*c];const v=[P(l,t),P(l+w,t),P(l+w,t+h),P(l,t+h)].flat();add(e,v,z,[0,0,1,1],sh);if(al<1)L[L.length-1].a*=al;if(!rot&&o.ci!==0)SH.push({s:e,uv:[0,0,1,1],P:[0,2,4,6].flatMap(i=>[X+v[i]*mir+v[i+1]*.62,Y+v[i+1]*.22]),a:(o.ci||.8)*(o.a??1),v0:0})};let bz=[0,0];
 const SZ={sword:['sword_a',-3.7,59.6,150.6],zboj2:['zboj2_a',-3.8,30.9,42],pan:['pan_r0',6.1,66,150],tur:['tur_a',-7.2,43.2,133],ataman:['ataman_a',-3.1,46.3,133],ulryk:['ulryk_a',-26,42.1,94.5,'ulryk_k',1.492,119],sigvard:['sigvard_a',-6.8,35.8,62.3,'sigvard_k',2.054,66]}[n],SK=SZ&&SZ[4]||'sword_k',SA=SZ&&SZ[5]||.513,zp=cs<0?-.00015:.0001;
 if(SZ){const q=M.r[0],SZ_x=q[0],p=go(osx+(q[0]*f-osx)*cs,q[1]*f),RD=[20,-72],WD=[-78,-165],ED=[52,28],faz=u=>{if(u<0)return RD;const m=(a,b,t)=>{t=gl01(t);return[mie(a[0],b[0],t),mie(a[1],b[1],t)]};return u<.16?m(RD,WD,u/.16):u<.38?m(WD,ED,(u-.16)/.22):u<.58?ED:m(ED,RD,(u-.58)/.42)},r0=Math.atan2(SZ[2],SZ[1]),kn=g=>(FW>0?g:180-g)*.017453,wy=u=>{const w=u<0?0:u<.16?-u/.16:u<.38?mie(-1,1,gl01((u-.16)/.22)):u<.58?1:1-(u-.58)/.42,F0=faz(u);return[F0,FW*w*Hh*.025*ce+(SZ_x*FW>0?Math.sign(-SZ_x)*Hh*.052*ce:0),-Math.max(0,-w)*Hh*.022*ce-ce*Hh*.040]},poz=u=>{const[F0,dx,dy]=wy(u),mach=Math.sin(6.283*(cy+.02))*am*.42*(Math.abs(vx)>.15?1:.45)*FW*(1-ce)*12*2,idA=(FW>0?r0:Math.PI-r0)/.017453,A=mie(idA+mach,F0[0],ce),K=mie(SZ[3]+mach,F0[1],ce),aa=kn(A)-r0,hx=(SZ[1]*Math.cos(aa)-SZ[2]*Math.sin(aa))*f,hy=(SZ[1]*Math.sin(aa)+SZ[2]*Math.cos(aa))*f;return[aa,hx+dx,hy+dy,kn(K),dx,dy]};
  bz=p;const[aa,hx,hy,kk,dx,dy]=poz(cu),fb=SZ[4]?f:.3304*cam.U*(o.s||1),prz_=q[0]*FW>0,pok=n==='pan'?Math.min(1,ce*3):1;if(pok>.02)kawal(SK,hx,hy,kk-SA,fb,1,zp-.00001,1.04,pok);kawal(SZ[0],dx,dy,aa,f,1,ce>.35&&cs>0&&prz_?-.00006:zp+.00001);
  if(cu>.16&&cu<.52&&!rot){const Lb=(SZ[6]||92)*fb,pk=u=>{const w=poz(u),q=r=>[(p[0]+(w[1]+Math.cos(w[3])*Lb*r)*kz)*mir+X,p[1]+w[2]+Math.sin(w[3])*Lb*r+Y];return[q(.55),q(1)]};let a=pk(cu);for(let j=1;j<=7;j++){const u2=cu-j*.022;if(u2<.15)break;const b=pk(u2);L.push({m:2,k,o:nrP,z:.0002,P:[...a[0],...a[1],...b[1],...b[0]],c:[1,.98,.90],a:.30*(1-j/8)*(1-gl01((cu-.38)/.14)),t:T0});a=b}}
  bez_.push(0)}
 else if(n==='bow'){const q=M.r[0],p=go(osx+(q[0]*f-osx)*cs,q[1]*f),re=cu>=0?Math.exp(-cu*7):0,mach=Math.sin(6.283*(cy+.02))*am*.04;bz=p;const aa=-.46*ce+mach-re*.05,hx=(39.8*Math.cos(aa)-25.8*Math.sin(aa))*f-re*Hh*.05,hy=(39.8*Math.sin(aa)+25.8*Math.cos(aa))*f,th=1.45*ce+mach-re*.16,os_=mie(1,.68,ce),pr=30*f*ce;kawal('bow_k',hx+Math.sin(th)*pr,hy-Math.cos(th)*pr,th,f,os_,zp);kawal('bow_a',-re*Hh*.05,0,aa,f,1,zp+.00001);
  if(cu>=0&&cu<.2){const dl=(58*os_+8)*f+pr,x1=(p[0]+(hx+Math.sin(th)*dl)*kz)*mir+X,y1=p[1]+hy-Math.cos(th)*dl+Y,g=1-cu/.2;for(const[R,c,a]of[[.15,[1,.55,.16],.75],[.08,[1,.92,.62],1]]){const r=Hh*R*(.7+g*.5);L.push({m:1,k,o:nrP,z:.0003,P:[x1-r,y1-r*.8,x1+r,y1-r*.8,x1+r,y1+r*.8,x1-r,y1+r*.8],c,a:a*g,t:T0})}}
  bez_.push(0)}
 else if(n==='spear'){const q=M.r[0],p=go(osx+(q[0]*f-osx)*cs,q[1]*f),w=cu<0?0:cu<.14?-.35*gl01(cu/.14):cu<.34?mie(-.35,1,gl01((cu-.14)/.2)):cu<.48?1:1-gl01((cu-.48)/.5),mach=Math.sin(6.283*(cy+.02))*am*.03;bz=p;const th=.30*ce+.16*Math.max(0,w)+mach,kt=-.645+th,ds=Hh*.25*w,dx=Math.cos(kt)*ds+ce*Hh*.03,dy=Math.sin(kt)*ds-ce*Hh*.01,ct=Math.cos(th),st_=Math.sin(th);kawal('spear_r0',dx,dy,th,f,1,zp);
  for(const[sx,sy,hx,hy,z]of[[-42.2,-165.9,-33.4,25.5,.00012],[25,-166.5,40,-16.8,.00011]]){const s0=go(osx+(sx*f-osx)*cs,sy*f),h0=[p[0]+(dx+(hx*ct-hy*st_)*f)*kz,p[1]+dy+(hx*st_+hy*ct)*f],ex=h0[0]-s0[0],ey=h0[1]-s0[1],D_=Math.hypot(ex,ey),e=at.s.spear_s,ux=ex/D_,uy=ey/D_,W2=e[2]/e[6]*f,l=-e[4]*f,sk=(D_+4*f)/(45*f),tp=-e[5]*f,bt=tp+e[3]/e[6]*f,Q=(x,y)=>{const yy=y<0?y:y*sk;return[s0[0]+ux*yy+uy*x*Math.sign(kz),s0[1]+uy*yy-ux*x*Math.sign(kz)]};add(e,[Q(l,tp),Q(l+W2,tp),Q(l+W2,bt),Q(l,bt)].flat(),cs<0?-.00012:z,[0,0,1,1],sx>0?.86:1)}
  bez_.push(0)}
 (M.r||[]).forEach((q,i)=>{const e=at.s[n+'_r'+i];if(!e||bez_.includes(i))return;const la=q[0]*f-osx,gl=sz2*.42,p=go(osx+la*cs+(plaski?0:gl*sn*.5),q[1]*f),zz=-la*sn+gl*cs,W2=e[2]/e[6]*f*kz,H2=e[3]/e[6]*f,L2=-e[4]*f*kz,T2=-e[5]*f;let A=(la*kz<0?-1:1)*Math.sin(6.283*(cy+.02))*am*Math.max(.12,q[2])*.44*zn*(Math.abs(vx)>.15?1:.45)+ta*.9,DX=0,DY=0,sg=kz<0?-1:1;if(o.lc){A-=sg*.55;DY=-Hh*.10;DX=-sg*Hh*.02}
   if(ud&&q[3]===1){const ki=q[0]<0?1:-1;A+=n==='zboj1'?-sg*ud*1.05:ki*sg*(ud<0?ud*.5:ud*1.2)}else if(ud&&q[3]===2){DX=sg*ud*Hh*.13;DY=-ud*Hh*.09}else if(ud&&q[3]===3){DX=-sg*ud*Hh*.035;A-=sg*ud*.10}else if(ud&&q[3]===4){A-=sg*ud*.62;DX=sg*ud*Hh*.05;DY=-ud*Hh*.05}
   const c=Math.cos(A),d=Math.sin(A),R=(x,y)=>[p[0]+DX+x*c-y*d,p[1]+DY+x*d+y*c],a0=R(L2,T2),a1=R(L2+W2,T2),a2=R(L2+W2,T2+H2),a3=R(L2,T2+H2);add(e,[...a0,...a1,...a2,...a3],zz>0?.0001+i*.00001:-.00015,[0,0,1,1],zz>0?1:.9);cien(e,a0[0],a1[0],a0[1],a2[1])});
 return[X,Y+M.top*f]}
const ZL=.77;// wzrost ludzi i zwierząt względem budynków
function lalka(n,x,y,z,o){const M=meta[n];if(!M)return;o={...o,s:(o.s||1)*ZL};if(M.w)return czlowiek(n,x,y,z,o,M);const f=M.s*cam.U*(o.s||1),X=px(x,y)+(o.dx||0)*cam.U,Y=py(x,y,z)+(o.dy||0)*cam.U;if(X<-90||X>W+90||Y<-40||Y>H+160)return;
 nrP++;const wf=o.wf??1,fl=(o.f?-1:1)*wf,k=key(x,y)+(o.k||0),ph=o.ph||0,am=o.am||0,Hh=-M.top*f,N=M.n.length,zw=M.zw,rot=o.rot||0,vx=o.vx||0,vy=o.vy||0,ga=o.ga||0,D=(o.D||.519)*cam.K,SX=vx*D,SY=vy*D*cam.r,ba={c:o.c,t:o.t,li:o.li,a:o.a},cy=((ph/6.28318)%1+1)%1;
 const du=ga>.5?.42:.60,OF=N===4?(ga>.5?[.46,.58,0,.12]:[.25,.75,0,.5]):[0,.5];
 // wysokosi_ć ciała: najniżej w podwójnym podporze
 const bob=M.szt?0:am*(zw?(ga>.5?Hh*.055*(.5-.5*Math.cos(6.283*(cy+.25))):Hh*.010*Math.sin(12.566*cy)):Hh*.020*(.5-.5*Math.cos(12.566*(cy-.05))));
 const add=(s,P,dk,uv,tt)=>{if(rot)P=rotP(P.map((v,i)=>v+(i&1?Y:X)),X,Y,rot);else for(let i=0;i<8;i+=2){P[i+1]+=Y+sk*P[i];P[i]+=X}L.push({k,o:nrP,z:dk,s,P,a:ba.a??1,c:ba.c||B1,t:tt||T0,sn:0,je:0,li:ba.li||0,m:0,v0:0,uv})};
 const cienQ=(s,l,r,T,b)=>{if(rot||o.ci===0)return;const w=y=>[y*.22,-y*-.62];SH.push({s,P:[X+l+T*.62,Y+T*.22,X+r+T*.62,Y+T*.22,X+r+b*.62,Y+b*.22,X+l+b*.62,Y+b*.22],a:(o.ci||.8)*(ba.a??1),v0:0})};
 const FO=[];
 let sk=0;if(zw&&N===4&&!M.szt){const q=M.n,a=(q[0][3]+q[1][3])/2,b=(q[2][3]+q[3][3])/2,c=(q[0][2]+q[1][2])/2,d=(q[2][2]+q[3][2])/2,nat=(a-b)/((c-d)*(o.f?-1:1)*f/f),m=Math.hypot(vx,vy);if(m>.2){const ch=Math.max(-.22,Math.min(.22,vy*cam.r/Math.max(.3,Math.abs(vx))*(vx<0?-1:1)));sk=Math.max(-.05,Math.min(.05,(ch-nat)*.2))}}
 for(let i=0;i<N;i++){const q=M.n[i],hx=q[0]*f*fl,hy=q[1]*f,fx=q[2]*f*fl,fy=q[3]*f,c=(cy+OF[i])%1;let p,up=0;if(c<du)p=.5-c/du;else{const t=(c-du)/(1-du);p=-.5+gl01(t);up=Math.sin(t*3.14159)}
  const vis=Math.abs(fy-hy),leg=zw?vis:Math.max(vis,Hh*.47),st=Math.min(du,leg*(zw?1.7:1.25)/Math.max(1,Math.hypot(SX,SY)));const sz_=zw?1:Math.min(1,.42+vis/leg*1.15);let ox=SX*st*p*am*sz_,oy=SY*st*p*am*sz_;if(zw){const nx=fx-hx,mxo=leg*(ga>.5?.50:.34);ox=Math.max(-mxo,Math.min(mxo,ox));const dl_=Math.hypot(nx+ox,vis),l0_=Math.hypot(nx,vis);oy=Math.max(-leg*.07,Math.min(leg*.07,oy))-Math.max(0,dl_-l0_)}oy-=up*am*leg*(zw?(ga>.5?.22:.12):.17);FO.push([ox,oy]);
  const s=at.s[n+'_'+i];if(!s)continue;const w=s[2]/s[6]*f,h=s[3]/s[6]*f,l=-s[4]*f*fl,r=l+w*fl,T=-s[5]*f,b=T+h,fr=1-vis/leg;// fr: ile nogi chowa się pod połami
  const d0=leg,dx=(fx+ox-hx),dy=(fy+oy-(fy-leg)+bob),dl=Math.hypot(dx,dy),zg=Math.sqrt(Math.max(0,(d0*.5)**2-(Math.min(dl,d0)*.5)**2))*.75+up*am*leg*.13,kx=(Math.abs(vx)>.15?Math.sign(vx):0)*zg*(zw&&i>1?-.55:1),ky=vy*zg*.35;
  const od=t=>{// przesunięcie punktu nogi: 0 biodro, .5 kolano, 1 stopa
   const e=t<.5?gl01(t*2)*.5+t*.5:gl01((1-t)*2)*.5+(1-t)*.5;return[ox*t+kx*e*1.5,-bob*(1-t)+oy*t+ky*e*1.5]};
  const R=[0,.28,.54,.80,1],pt=R.map(v=>{const yy=T+(b-T)*v,t=Math.min(1,Math.max(0,fr+(1-fr)*(yy-hy)/Math.max(1,fy-hy-vis*.10)));return[yy,od(t)]});
  for(let j=0;j<4;j++){const[a,A]=pt[j],[e,B]=pt[j+1];add(s,[l+A[0],a+A[1],r+A[0],a+A[1],r+B[0],e+B[1],l+B[0],e+B[1]],N===4&&i%2?-.0006:-.0003+(vy>.1&&p*am>.1?.0002:0),[0,R[j],1,R[j+1]],o.t)}
  cienQ(s,l+ox*.5,r+ox*.5,T,b+oy)}
 const tyl=o.b&&at.s[n+'_b']&&!zw,tn=n+(tyl?'_b':''),s=at.s[tn];/* od tyłu prawa ręka jest po prawej: tułów i ręce odbite, nogi nie */const gf=tyl?-fl:fl;if(!s)return[X,Y];const w=s[2]/s[6]*f,h=s[3]/s[6]*f,l=-s[4]*f*gf,T=-s[5]*f,hx=M.h[0]*f*gf,ta=(o.ta||0)*(o.f?-1:1),lu=o.lu||0,ma=Hh<46*1,cx=ma?3:5,ry=ma?4:7,sz=Hh*.17,ps=Math.sin(6.283*(cy+.05))*am,BB=M.b||[-9e3,9e3],bL=Math.min(BB[0]*gf,BB[1]*gf)*f,bR=Math.max(BB[0]*gf,BB[1]*gf)*f,F0=FO[0]||[0,0],F1=FO[1]||F0,hipL=M.n.length&&!zw&&M.n[0][0]*(o.f?-1:1)<0?[F0,F1]:[F1,F0];
 const go=zw?(x,y)=>{if(M.szt)return[x,y];const u=x/Math.max(1,w*fl*.5)*Math.sign(fl),pit=am*(ga>.5?.060*Math.sin(6.283*cy):.004*Math.sin(12.566*cy+1)),nk=gl01((Math.abs(x)-w*.22)/(w*.2))*(-y/Hh);return[x,y-bob+x*pit+nk*Hh*.006*am*Math.sin(12.566*cy+.8)+(o.ta||0)*nk*Hh*.9]}
 :(x,y)=>{const t=y/Hh,up=gl01((-.40-t)/.16),an=ta*up,py0=-.46*Hh,u=(x-hx)/sz,au=Math.min(1.15,Math.abs(u)),sd=u<0?-1:1,a=Math.cos(an),b=Math.sin(an);let X1=hx+(x-hx)*a-(y-py0)*b,Y1=py0+(x-hx)*b+(y-py0)*a;
  Y1+=(x-hx)/sz*ps*Hh*.004*up;
  // tylko dół ubrania, w obrysie ciała, idzie za nogami
  if(t>-.42&&bL<bR){const g=gl01((t+.42)/.36)*.55*gl01((x-bL+sz*.25)/(sz*.25))*gl01((bR+sz*.25-x)/(sz*.25)),F=u<0?hipL[0]:hipL[1],G=u<0?hipL[1]:hipL[0],q=.5+.5*au;X1+=(F[0]*q+G[0]*(1-q))*g;Y1+=(F[1]*q+G[1]*(1-q))*g*.35}
  return[X1+lu*(1-gl01((t+.45)/.45)*.6),Y1-bob*(1-gl01((t+.30)/.30))]};
 const G2=[];for(let j=0;j<=ry;j++)for(let i=0;i<=cx;i++)G2.push(go(l+w*gf*i/cx,T+h*j/ry));
 for(let j=0;j<ry;j++)for(let i=0;i<cx;i++){const a=G2[j*(cx+1)+i],b=G2[j*(cx+1)+i+1],c=G2[(j+1)*(cx+1)+i+1],d=G2[(j+1)*(cx+1)+i];add(s,[a[0],a[1],b[0],b[1],c[0],c[1],d[0],d[1]],0,[i/cx,j/ry,(i+1)/cx,(j+1)/ry],o.t)}
 cienQ(s,l,l+w*gf,T,T+h);
 if(n==='horse'&&at.s.horse_k){const e=at.s.horse_k,ce=o.ce||0,cu=o.cu??-1,w=cu<0?0:cu<.15?-.3*gl01(cu/.15):cu<.35?-.3+1.3*gl01((cu-.15)/.2):cu<.5?1:1-gl01((cu-.5)/.5),g=fl<0?-1:1,A=(-.72*ce-.05*w)*g,p=go(-58.5*f*fl,-173.9*f),DX=-g*w*Hh*.10,DY=ce*Hh*.02,c=Math.cos(A),d=Math.sin(A),l=-e[4]*f*fl,W2=e[2]/e[6]*f*fl,t=-e[5]*f,H2=e[3]/e[6]*f,R=(x,y)=>[p[0]+DX+x*c-y*d,p[1]+DY+x*d+y*c],a0=R(l,t),a1=R(l+W2,t),a2=R(l+W2,t+H2),a3=R(l,t+H2);add(e,[...a0,...a1,...a2,...a3],-.00005,[0,0,1,1],o.t)}
 // ręce i narzędzia: sztywne części obracane w barku; zamach przy ciosie i pracy
 if(M.r){const sg=gf<0?-1:1,ud=o.ud||0;M.r.forEach((q,i)=>{const e=at.s[n+'_r'+i];if(!e)return;const p=go(q[0]*f*gf,q[1]*f),W2=e[2]/e[6]*f,H2=e[3]/e[6]*f,L2=-e[4]*f*gf,T2=-e[5]*f,strona=(q[0]*gf<0?-1:1);let A=strona*ps*q[2]*.17*(vx>=0?1:-1)*(Math.abs(vx)>.15?1:.5)+ta*.9+(o.kol||0)*q[2]*.03,DX=0,DY=0;
   if(ud&&q[3]===1){const ki=q[0]<0?1:-1;A+=ki*sg*(ud<0?ud*.5:ud*1.2)}else if(ud&&q[3]===2){DX=sg*ud*Hh*.13;DY=-ud*Hh*.09}else if(ud&&q[3]===3){DX=-sg*ud*Hh*.035;A-=sg*ud*.10}
   const c=Math.cos(A),d=Math.sin(A),R=(x,y)=>[p[0]+DX+x*c-y*d,p[1]+DY+x*d+y*c],a0=R(L2,T2),a1=R(L2+W2*gf,T2),a2=R(L2+W2*gf,T2+H2),a3=R(L2,T2+H2);add(e,[...a0,...a1,...a2,...a3],tyl?-.0001:.0001,[0,0,1,1],o.t);cienQ(e,a0[0],a1[0],a0[1],a2[1])})}
 return[X,Y+M.top*f]}
/* ---------- bryły 3D: ludzie, zwierzęta i sprzęty ze szkieletem ---------- */
const BD={};let mVA=null,mVA2=null,pM=null,pC=null,tB=null,gotB=false;
const VM=`#version 300 es
layout(location=0)in vec4 p;layout(location=1)in vec4 n;layout(location=2)in vec2 u;layout(location=3)in vec4 b;uniform vec4 B[54];uniform mat3 Q;uniform vec4 A,Z;uniform vec2 S;uniform vec3 C;out vec2 vu;out vec3 vn;out vec2 va;
vec3 k(int i,vec4 v){i*=3;return vec3(dot(B[i],v),dot(B[i+1],v),dot(B[i+2],v));}
void main(){vec4 v=vec4(p.xyz/8192.*C,1.);int i=int(b.x),j=int(b.y);float w=b.z/255.;vec3 q=Q*(k(i,v)*w+k(j,v)*(1.-w));
#ifdef CIEN
vec2 s=vec2(A.x+A.z*(q.x-.62*q.y),A.y+A.z*(q.z*A.w-.22*q.y));gl_Position=vec4(s.x/S.x*2.-1.,1.-s.y/S.y*2.,0.,1.);
#else
vec4 m=vec4(n.xyz/C,0.);vn=Q*(k(i,m)*w+k(j,m)*(1.-w));vu=u;va=vec2(n.w/100.,b.w/255.);vec2 s=vec2(A.x+A.z*q.x,A.y-A.z*(q.y*Z.w-q.z*A.w));gl_Position=vec4(s.x/S.x*2.-1.,1.-s.y/S.y*2.,(Z.x+Z.y*(.5-(q.z*.866+q.y*.5+Z.z)*.16))*2.-1.,1.);
#endif
}`;
const FM=`#version 300 es
precision highp float;in vec2 vu;in vec3 vn;in vec2 va;uniform sampler2D T;uniform vec4 t,c,sw;uniform vec2 l;out vec4 o;
void main(){vec3 n=normalize(vn);vec3 q=texture(T,vu,-.7).rgb;float y=dot(q,vec3(.3,.59,.11));q=mix(q,clamp(t.rgb*(y*2.3+.10),0.,1.),va.y*t.w);
float nv=dot(n,vec3(0.,.5,.866)),od=1.;if(nv<-.04){n=-n;nv=-nv;od=.74;}float d=max(0.,dot(n,vec3(.42,.62,.66)));q*=od;q*=(.62+.60*d+.10*n.y)*min(va.x,1.1);q*=mix(.42,1.,smoothstep(.02,.34,nv));q*=1.13;q*=1.-.17*smoothstep(.72,1.25,max(q.r,max(q.g,q.b)));
q*=c.rgb;q+=l.x*vec3(1.,.86,.6);q=(q-.5)*sw.y+.5;q=mix(vec3(dot(q,vec3(.3,.59,.11))),q,1.+sw.w);q*=sw.x*vec3(1.+sw.z,1.,1.-sw.z);o=vec4(clamp(q,0.,1.),1.)*c.a;}`;
const FC=`#version 300 es
precision mediump float;uniform float a;out vec4 o;void main(){o=vec4(a);}`;
async function brylyInit(){pM=prog(VM,FM);pC=prog(VM.replace('#version 300 es\n','#version 300 es\n#define CIEN\n'),FC);const[i,b]=await Promise.all([obr('bryly.webp'),fetch('bryly.bin?v=37').then(r=>{if(!r.ok)throw new Error('Brak pliku bryly.bin');return r.arrayBuffer()})]),g=gl,M=BRYLY;
 tB=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tB);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.generateMipmap(g.TEXTURE_2D);for(const[a,c]of[[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAX_LEVEL,3],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,c);
 const v=g.createBuffer(),x=g.createBuffer(),B=M.nv*20;mVA=g.createVertexArray();g.bindVertexArray(mVA);g.bindBuffer(g.ARRAY_BUFFER,v);g.bufferData(g.ARRAY_BUFFER,new Uint8Array(b,0,B),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,x);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint8Array(b,B),g.STATIC_DRAW);mVA2={v,x};for(let l=0;l<4;l++)g.enableVertexAttribArray(l);g.bindVertexArray(null);
 for(const n in M.m){const q=M.m[n];BD[n]={v:q[0],nv:q[1],i:q[2],n:q[3],J:q[4]||{}}}gotB=true}
// wspólny indeks 16-bitowy liczony od początku bryły: przesuwam wskaźniki atrybutów
let ostB=-1;function podepnij(q){const g=gl,o=q.v*20;if(ostB===o)return;ostB=o;g.vertexAttribPointer(0,4,g.SHORT,false,20,o);g.vertexAttribPointer(1,4,g.BYTE,false,20,o+8);g.vertexAttribPointer(2,2,g.UNSIGNED_SHORT,true,20,o+12);g.vertexAttribPointer(3,4,g.UNSIGNED_BYTE,false,20,o+16)}
/* --- mała algebra --- */
const PL=[];let plN=0;const noweB=()=>PL[plN]||(PL[plN]=new Float32Array(216)),hyp=Math.hypot;
let BB_=null;
const mrot=(x,y,z)=>{const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);/* Ry*Rx*Rz */return[c*e+d*b*f,-c*f+d*b*e,d*a,a*f,a*e,-b,-d*e+c*b*f,d*f+c*b*e,c*a]};
const mm=(A,B)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j]);return o};
const mv=(R,v)=>[R[0]*v[0]+R[1]*v[1]+R[2]*v[2],R[3]*v[0]+R[4]*v[1]+R[5]*v[2],R[6]*v[0]+R[7]*v[1]+R[8]*v[2]];
const ust=(i,R,a,p)=>{const B=BB_;i*=12;for(let r=0;r<3;r++){const x=R[r*3],y=R[r*3+1],z=R[r*3+2];B[i+r*4]=x;B[i+r*4+1]=y;B[i+r*4+2]=z;B[i+r*4+3]=p[r]-x*a[0]-y*a[1]-z*a[2]}};
const pkt=(i,a)=>{const B=BB_;i*=12;return[B[i]*a[0]+B[i+1]*a[1]+B[i+2]*a[2]+B[i+3],B[i+4]*a[0]+B[i+5]*a[1]+B[i+6]*a[2]+B[i+7],B[i+8]*a[0]+B[i+9]*a[1]+B[i+10]*a[2]+B[i+11]]};
// oś Y kości wzdłuż -d, przód Z w stronę h
const rama=(d,h)=>{const l=hyp(d[0],d[1],d[2])||1,Y=[-d[0]/l,-d[1]/l,-d[2]/l],s=h[0]*Y[0]+h[1]*Y[1]+h[2]*Y[2];let Z=[h[0]-s*Y[0],h[1]-s*Y[1],h[2]-s*Y[2]],m=hyp(Z[0],Z[1],Z[2]);if(m<1e-4){Z=[0,Y[2],-Y[1]];m=hyp(Z[1],Z[2])||1}Z=[Z[0]/m,Z[1]/m,Z[2]/m];return[Y[1]*Z[2]-Y[2]*Z[1],Y[0],Z[0],Y[2]*Z[0]-Y[0]*Z[2],Y[1],Z[1],Y[0]*Z[1]-Y[1]*Z[0],Y[2],Z[2]]};
// dwie kości: staw S, cel T, zgięcie w stronę h
function ik(S,T,a,b,h){let d=[T[0]-S[0],T[1]-S[1],T[2]-S[2]],l=hyp(d[0],d[1],d[2])||1e-5;const mx=(a+b)*.9985,mn=Math.abs(a-b)*1.05+.01,L=Math.max(mn,Math.min(mx,l));d=[d[0]/l,d[1]/l,d[2]/l];const E=[S[0]+d[0]*L,S[1]+d[1]*L,S[2]+d[2]*L],x=(a*a-b*b+L*L)/(2*L),y=Math.sqrt(Math.max(0,a*a-x*x)),s=h[0]*d[0]+h[1]*d[1]+h[2]*d[2];let n=[h[0]-s*d[0],h[1]-s*d[1],h[2]-s*d[2]];const m=hyp(n[0],n[1],n[2])||1;const J=[S[0]+d[0]*x+n[0]/m*y,S[1]+d[1]*x+n[1]/m*y,S[2]+d[2]*x+n[2]/m*y];return[J,E]}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],lrp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),g01=v=>v<0?0:v>1?1:v*v*(3-2*v),JED=[1,0,0,0,1,0,0,0,1];
/* --- człowiek --- */
const BIO=.47,KOL=.262,KOS=.055,BX=.066,BARK=.775,LOK=.62,UCH=.435,GRUBI=new Set(['gintar','gosc2']);
const klin=(K,u)=>{// klatki: [czas, wartości...], gładkie przejścia
 let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const a=K[i],b=K[i+1],t=g01((u-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>lrp(v,b[j+1],t))};
// zamach bronią sieczną: dłoń prawa, kierunek ostrza, dłoń lewa, skręt i pochylenie tułowia
const CIECIE=[[0,[-.15,.60,.24],[.10,.82,.52],[.19,.60,.14],[0,.04,0]],[.17,[-.20,.93,-.01],[-.15,.60,-.78],[.20,.66,.18],[-.50,-.10,0]],[.36,[.03,.60,.35],[.50,.02,.86],[.17,.52,-.02],[.55,.24,0]],[.52,[.05,.52,.30],[.62,-.42,.66],[.16,.52,-.04],[.60,.26,0]],[1,[-.15,.60,.24],[.10,.82,.52],[.19,.60,.14],[0,.04,0]]];
const CIECIE2=[[0,[-.10,.66,.22],[.05,.90,.30],[.02,.56,.26],[0,.04,0]],[.19,[-.10,.98,-.02],[-.05,.45,-.89],[.02,.94,.05],[-.25,-.18,0]],[.37,[-.03,.58,.36],[.10,-.05,.99],[.05,.52,.28],[.25,.34,0]],[.54,[-.03,.50,.33],[.10,-.42,.90],[.05,.46,.25],[.25,.38,0]],[1,[-.10,.66,.22],[.05,.90,.30],[.02,.56,.26],[0,.04,0]]];
const GORA=[[-.07,.96,.03],[-.02,.55,-.83],[.02,.93,.07],[0,-.14,0]],DOL=[[-.05,.56,.36],[0,.12,.99],[.03,.53,.27],[0,.34,0]]; // siekiera, kilof
const GORA1=[[-.15,.92,.10],[0,.75,-.66],[.10,.52,.24],[-.18,-.02,0]],DOL1=[[-.06,.56,.35],[0,.30,.95],[.08,.52,.26],[.20,.20,0]]; // młot
function czlek(n,o){const B=BB_=noweB();plN++;const ph=o.ph||0,am=o.am||0,cy=((ph/6.28318)%1+1)%1,ce=o.ce||0,cu=o.cu??-1,t=o.t||0,sz=GRUBI.has(n)?.162:.1474,D=(o.D||.39)*1.131*(n==='sadow'||n==='ortruna'?.8:1),siad=o.siad||0,kon=o.kon||0,pad=o.pad||0,sw=Math.cos(6.28318*cy),sz2=Math.sin(6.28318*cy),l1=BIO-KOL,l2=KOL-KOS;let IT=(RZ3[n]||[]).slice();
 const A=Math.min(D*.30,.150)*am,od=Math.sin(t*1.7+(o.id||0)*1.3);
 // tułów: kołysanie bioder nad nogą podporową, przeciwskręt barków, pochylenie
 let hy=BIO-am*(.020-.011*Math.cos(12.566*(cy-.30)))-.018*ce*(1-am),hx=-am*.014*sz2,tw=sw*am,sk=-.16*tw,bar=.20*tw,poch=.045*am+(o.poch||0),prze=0,lup=0;
 if(siad)hy=.265;if(kon)hy=kon;
 // --- ręce i narzędzie
 let WB=0,LN=0,R=[-sz-.035,.452+.012*Math.abs(sw)*am,.035-.115*tw],L=[sz+.035,.452+.012*Math.abs(sw)*am,.035+.115*tw],W=null,E=[0,0,1],LY=null,hR=[-.35,-.55,-.75],hL=[.35,-.55,-.75];const praca=o.pr;// 1 uniesione, 0 uderzenie
 const nies=o.nos;if(nies)IT=IT.filter(q=>q!=='topor'&&q!=='kilof'&&q!=='mlot'&&q!=='luk0'&&q!=='latarnia');
 const SI=SIECZ[n];
 if(SI){R=[-sz-.05,.47,.07-.07*tw];W=[-.10,-.50,.86];if(n==='sigvard'||n==='zboj1')W=[-.08,.55-.1*tw,.83];if(n==='sword')L=[sz+.02,.50,.07+.05*tw];if(n==='pan'){R=[-sz-.02,.47,.05-.09*tw];if(ce>.25)IT.push('szabla')}
  if(ce>0){const k=klin(SI===2?CIECIE2:CIECIE,cu<0?0:cu);if(cu<0){const q=Math.sin(t*3+(o.id||0))*.012;k[0][1]+=q;k[0][2]+=q}R=lrp(R,k[0],ce);W=lrp(W,k[1],ce);L=lrp(L,n==='sword'?[.13,.64+(cu<0?.01*od:0),.20]:k[2],ce);prze+=k[3][0]*ce;poch+=k[3][1]*ce;if(cu>0)lup=ce*.07*Math.max(0,Math.sin(Math.min(1,Math.max(0,(cu-.10)/.55))*3.1416))}}
 else if(n==='spear'){R=[-sz-.02,.62,.13-.02*tw];W=[.02,.99,-.10+.03*tw];if(ce>0){const th=cu<0?0:cu<.17?-.09*g01(cu/.17):cu<.34?-.09+.27*g01((cu-.17)/.17):cu<.50?.18:.18*(1-g01((cu-.50)/.5)),r=[-.16,.585,-.05+th],l=[.03,.655,.30+th];R=lrp(R,r,ce);L=lrp(L,l,ce);WB=ce;LN=.34*ce;W=lrp(W,[-.02,.07+(cu<0?.02*od:0),1],ce);prze-=.35*ce-.5*th;poch+=.07*ce+th*.5;lup=ce*Math.max(0,th)*.30}}
 else if(n==='bow'){R=[-.115,.585,.165];W=[-.05,.86,-.50];E=[0,.5,.86];if(ce>0){const k=cu>=0&&cu<.5?.045*Math.exp(-cu*9):0;R=lrp(R,[-.085,.735,.115-k],ce);WB=ce;LN=.30*ce;W=lrp(W,[-.03,.05+k*1.2,1],ce);E=lrp(E,[0,1,0],ce);L=lrp(L,[-.015,.745,.37-k],ce);prze-=.42*ce;poch+=.02*ce-k;hR=[-.8,-.35,-.3]}}
 else if(n==='luk'||n==='lowca'){L=[sz+.03,.50,.08+.07*tw];LY=[.10,.92,.36];const c=Math.max(ce,praca!==undefined&&praca>=0?1:0);if(nies==='zwierzyna'){L=[.15,.745,.10];R=[-.15,.745,.10];LY=null;IT=IT.filter(q=>q!=='luk0')}else if(c>0){const q=praca!==undefined&&praca>=0?praca:(cu>=0&&cu<.34?0:cu>=0?g01((cu-.34)/.5):1);L=lrp(L,[.035,.765,.40],c);R=lrp(R,[-.030-.02*q,.775,.34-.25*q],c);LY=lrp(LY,[0,1,0],c);prze-=.62*c;hR=[-.9,.05,-.2];hL=[.3,-.9,0];if(q>.35&&c>.6){IT=IT.filter(z=>z!=='luk0');IT.push('luk1')}}}
 else if(n==='drwal'||n==='drwal0'||n==='gornik'){if(praca!==undefined&&praca>=0){const k=GORA.map((v,i)=>lrp(DOL[i],v,praca));R=k[0];W=k[1];L=k[2];prze+=k[3][0]+.35*(1-2*praca);poch+=k[3][1]}else if(nies){R=[-.13,.755,.165];hR=[-.6,-.8,0]}else{R=[-.175,.60,.165];W=[-.16,.78,-.60];E=[-.5,.6,.6];hR=[-.7,-.7,-.2];if(n==='gornik')L=[sz+.04,.50,.06+.06*tw]}if(n==='gornik'&&praca>=0)IT=IT.filter(q=>q!=='latarnia')}
 else if(n==='rolnik0'||n==='rolnik'){if(praca!==undefined&&praca>=0){const q=.85-1.7*praca;prze+=q;poch+=.18;R=[-.10,.60,.27];L=[.13,.56,.22];W=[.12,-.62,.77];E=[1,0,0]}else{R=[-.135,.60,.175];W=[-.02,.80,-.60];E=[-1,0,0];hR=[-.7,-.7,-.2]}if(n==='rolnik'){IT=IT.filter(q=>q!=='kosa'||praca===undefined);L=[sz+.02,.60,.10];hL=[.8,-.4,-.3];IT.push('snop')}}
 else if(n==='kamien'||n==='kowal'){if(nies)R=[-.13,.755,.165],hR=[-.6,-.8,0];else if(praca!==undefined&&praca>=0){const k=GORA1.map((v,i)=>lrp(DOL1[i],v,praca));R=k[0];W=k[1];L=k[2];prze+=k[3][0];poch+=k[3][1]}else W=[0,-.25,.97]}
 else if(n==='sadow'){L=[sz+.045,.545,.055+.02*tw];hL=[.9,-.3,-.3];LY=[0,1,0];if(praca!==undefined&&praca>=0){R=lrp([-.05,.56,.26],[-.11,1.0,.20],praca);poch-=.06*praca}}
 else if(n==='pogan'){R=[-sz-.055,.575,.13+.05*Math.max(0,-tw)];W=[.01,.995,.06-.10*tw]}
 else if(n==='kuna'){R=[-sz-.045,.475,.10-.05*tw];W=[0,-.99,.10];L=[.10,.60,.17]}
 else if(n==='gosc1'||n==='gosc2'){const q=g01((Math.sin(t*.55+(o.id||(n==='gosc1'?0:2.4)))-.62)/.25);R=lrp([-.085,.615+.006*od,.215],[-.035,.805,.155],q);W=lrp([0,1,.02],[0,.72,-.70],q);hR=[-.9,-.5,-.1];L=am>.2?L:[sz+.045,.545,.03];hL=[1,0,-.6]}
 else if(n==='kup2'){R=[-.155,.555,.235];L=[.155,.555,.235];hR=[-.7,-.5,-.4];hL=[.7,-.5,-.4]}
 else if(n==='kup1'){const q=.5+.5*Math.sin(t*1.1);if(am<.3){R=lrp([-.13,.60,.20],[-.17,.68,.26],q);L=[.09,.585,.16]}}
 else if(n==='ortruna'){R=[-.030,.585,.185];L=[.030,.585,.185]}
 else if(n==='gintar'&&am<.4){R=[-.135,.575,.135];L=[.135,.575,.135];hR=[-1,-.1,-.5];hL=[1,-.1,-.5]}
 else if(n==='husarz'){L=[.045,.585,.235];R=lrp([-.205,.56,.10],[-.185,.575,-.02],ce);WB=ce;W=lrp([-.03,1,.10],[.05,.03,1],ce);const q=cu<0?0:cu<.3?g01(cu/.3):1-g01((cu-.5)/.5);R[2]+=q*.07;poch+=.10*ce+.10*q}
 if(siad){poch+=.20;R=[-.075,.535,.245+.01*od];L=[.075,.535,.245+.01*od];hR=[-1,-.3,-.2];hL=[1,-.3,-.2];IT=[n==='bez2'?'pien':'lawka']}
 if(nies)IT.push(nies);if(o.it)IT.push(...o.it);
 if(pad){const q=g01(pad*1.3);R=lrp(R,[-.30,.74,.10],q);L=lrp(L,[.33,.66,.06],q);W=W&&lrp(W,[-.9,.1,.3],q);poch=poch*(1-q)-.10*q;IT=IT.filter(z=>z!=='luk1')}
 // --- szkielet
 const P0=[hx,hy,lup],Rp=mrot(0,sk,hx*.9),Rk=mrot(poch,bar*1+prze+0,-hx*1.1),pas=[hx,hy+.03,lup];ust(0,Rp,[0,BIO,0],P0);const Kl=Rk;ust(1,Kl,[0,BIO+.03,0],pas);
 const kar=pkt(1,[0,.80,-.01]);ust(2,mrot(poch*.35-.13+(o.gl||0)+(siad?.05:0)+.012*od,prze*.25+(o.pat||0),0),[0,.80,-.01],kar);
 const reka=(u,g,T,h)=>{const S=pkt(1,[g*sz,BARK,0]),q=pkt(1,T),hh=mv(Kl,h),[J,F]=ik(S,q,BARK-LOK,LOK-UCH,hh),f=mv(Kl,[0,-.15,1]);const a=sub(J,S),b=sub(F,J);/* przód ramienia prostopadle do zgięcia */ust(u,rama(a,f),[g*sz,BARK,0],S);ust(u+1,rama(b,f),[g*sz,LOK,0],J);return F};
 const Rh=reka(3,-1,R,hR);let w_=null;if(W){w_=mv(Kl,W);if(WB)w_=lrp(w_,W,WB)}if(LN){const l=hyp(w_[0],w_[1],w_[2]),c=pkt(1,[0,0,0]),d=sub([Rh[0]+w_[0]/l*.33,Rh[1]+w_[1]/l*.33,Rh[2]+w_[2]/l*.33],c),q=[Kl[0]*d[0]+Kl[3]*d[1]+Kl[6]*d[2],Kl[1]*d[0]+Kl[4]*d[1]+Kl[7]*d[2],Kl[2]*d[0]+Kl[5]*d[1]+Kl[8]*d[2]];L=lrp(L,q,Math.min(1,LN*3.2))}const Lh=reka(5,1,L,hL);
 if(W){const w=w_,e=mv(Kl,E);ust(13,rama([-w[0],-w[1],-w[2]],e),[0,0,0],Rh)}else ust(13,Kl,[0,0,0],Rh);
 {const w=LY?mv(Kl,LY):[0,1,0];ust(14,rama([-w[0],-w[1],-w[2]],mv(Kl,[0,0,1])),[0,0,0],Lh)}
 // --- nogi: stopa w podporze stoi na ziemi, w przenoszeniu kolano idzie w górę i do przodu
 for(let i=0;i<2;i++){const g=i?1:-1,c=(cy+(i?.5:0))%1;let s,z,fi;
  if(c<.6){s=A*(1-2*c/.6);const h=g01((c-.36)/.24);z=h*.040;fi=c<.1?-.28*(1-c/.1):h*.55}else{const q=(c-.6)/.4;s=A*(-1+2*q*q*(3-2*q));z=.040*Math.pow(1-q,1.5)+.040*Math.sin(3.1416*q);fi=q<.5?.55-.62*g01(q/.5):-.07-.21*g01((q-.5)/.5)}
  z*=am;fi*=am;s-=.012*am;let sx=g*(BX+.016*(1-am)),hk=[g*.10,0,1];if(ce)s+=(g<0?-.085:.095)*ce*(1-am)+lup*(g>0?1:.1),sx+=g*.02*ce;
  let T=[sx,KOS+z,s];if(siad){T=[g*.085,KOS,.215+(i?.03:-.01)];fi=0;hk=[g*.35,1,.3]}if(kon){T=[g*.185,kon-.335,.055];hk=[g*.5,.1,1];fi=-.12}if(pad){const q=g01(pad*1.4);T=lrp(T,[g*.12,KOS+.02+(i?.05:0),.03+(i?.10:0)],q);fi=.5*q;hk=[g*.7,0,1]}
  const S=pkt(0,[g*BX,BIO,0]),[J,F]=ik(S,T,l1,l2,hk),u=i?10:7,a=sub(J,S),b=sub(F,J),f=[g*.12,0,1],ff=siad?[g*.2,1,.4]:f;ust(u,rama(a,ff),[g*BX,BIO,0],S);ust(u+1,rama(b,siad||kon?[g*.2,.2,1]:f),[g*BX,KOL,0],J);ust(u+2,mrot(fi,g*(.16+.06*(1-am)),0),[g*BX,KOS,-.004],F);
  const kt=Math.atan2(a[2],-a[1]),fk=n==='sadow'||n==='ortruna'?.55:n==='kuna'||n==='pan'||n==='gintar'?.72:.82;ust(i?16:15,mm(Rp,mrot(-Math.max(-.9,Math.min(siad||kon?1.15:.9,kt*fk)),0,kon?g*.30:0)),[g*BX,BIO,0],S)}
 {const q=pkt(1,[0,.77,-.05]);ust(17,mm(mrot(.05+.16*am+.05*Math.sin(t*1.3)+.05*am*Math.abs(sz2)-poch*.2,prze*.5+sk*.6,0),JED),[0,.77,-.05],q)}
 return{B,IT}}
const SIECZ={sword:1,zboj2:1,pan:1,tur:1,ataman:1,ulryk:1,sigvard:2,zboj1:1,gintar:0};
const RZ3={pan:['pochwa'],kuna:['laska'],tur:['szabla','pochwa'],ataman:['szabla','pochwa'],ulryk:['miecz'],sigvard:['topor2'],gintar:['pochwa'],spear:['pika','pochwa'],bow:['muszkiet','pochwa'],sword:['szabla','tarcza'],zboj1:['maczuga'],zboj2:['szabla'],luk:['luk0','kolczan'],lowca:['luk0','kolczan'],drwal:['topor'],drwal0:['topor'],rolnik:[],rolnik0:['kosa'],sadow:['kosz'],kamien:['mlot'],kowal:['mlot'],pogan:['kij'],gornik:['kilof','latarnia'],kup2:['skrzynka'],gosc1:['kubek'],gosc2:['kubek'],husarz:['lanca','skrzydla']};
const SIATKA={drwal0:'drwal',rolnik0:'rolnik'};
/* --- zwierzę --- */
function zwierz(n,o){const B=BB_=noweB();plN++;const J=BD[n].J,cy=(((o.ph||0)/6.28318)%1+1)%1,am=o.am||0,ga=o.ga||0,t=o.t||0,N=J.zt===null?2:4,Y=J.y,du=ga?.42:.62,OF=N===4?(ga?[.46,.60,0,.13]:[.25,.75,0,.5]):[0,.5],D=(o.D||.5)*1.131,A=Math.min(D*du*.5,Y*(ga?.62:.36))*am,pas=o.pas||0,dz=n==='hen';
 const opad=Y-Math.sqrt(Math.max(.4*Y*Y,Y*Y-A*A)),hy=(N===4?-.022*Y:0)-opad*.72+(ga?am*.06*Math.sin(6.28318*(cy+.30)):am*.008*Math.sin(12.566*cy)),pit=ga?am*.085*Math.sin(6.28318*(cy+.05)):am*.010*Math.sin(12.566*cy+1),rol=am*(ga?0:.022)*Math.sin(6.28318*cy);
 const R=mrot(pit,0,rol);ust(0,R,[0,Y,0],[0,Y+hy,0]);const kp=[0,J.k[0],J.k[1]],gp=[0,J.g[0],J.g[1]],kiw=am*(ga?.10:.045)*Math.sin(12.566*cy+(ga?0:.8)),pk=dz?am*.0:0,je=pas?g01(pas*1.5)*(n==='hen'?1.35*Math.max(0,Math.sin(t*5+(o.id||0))):n==='kon'||n==='horse'||n==='deer'?1.25+.05*Math.sin(t*2.2):1.05+.05*Math.sin(t*2.2)):0;
 const Rs=mrot(pit*.4+kiw+je*.92+(ga?.16*am:0)+(o.szy||0),.06*Math.sin(t*.6+(o.id||0))*(1-am),0);ust(1,Rs,kp,pkt(0,kp));ust(2,mm(Rs,mrot(-kiw*.6-(ga?.10*am:0)+je*.10+(dz?.0:.03*Math.sin(t*.9)),(1-am)*.14*Math.sin(t*.43+(o.id||0)*2),0)),gp,pkt(1,gp));
 if(dz){const q=pkt(2,gp),s=am*.014*Math.sin(12.566*cy);ust(2,mrot(je*.5,0,0),gp,[q[0],q[1],q[2]+s])}
 for(let i=0;i<N;i++){const g=i%2?-1:1,z0=i<2?J.zp:J.zt,u=3+i*2,c=(cy+OF[i])%1;let s,z=0;if(c<du)s=A*(1-2*c/du);else{const q=(c-du)/(1-du);s=A*(-1+2*g01(q));z=Math.sin(3.1416*q)*Y*(ga?.26:.13)*am}
  const H0=[g*J.x,Y,z0],S=pkt(0,H0),T=[g*J.x*(1-.12*am),z,z0+s],ty=i>1&&N===4||dz,[K,F]=ik(S,T,Y*J.yk,Y*(1-J.yk),ty?[0,0,-1]:[0,0,1]);ust(u,rama(sub(K,S),[0,0,1]),H0,S);ust(u+1,rama(sub(F,K),[0,0,1]),[g*J.x,Y*(1-J.yk),z0],K)}
 {const o0=[0,J.o[0],J.o[1]];ust(11,mm(R,mrot(.05*Math.sin(t*1.9)+(ga?.55*am:0)+(n==='dog'?-.1:0),(n==='dog'?.5*Math.sin(t*9):.16*Math.sin(t*1.4+(o.id||0))),0)),o0,pkt(0,o0))}
 return{B,IT:[]}}
/* --- ustawienie w kadrze --- */
const korzen=(vx,vy,pad,zw,pd)=>{const l=hyp(vx,vy)||1;let c=vy/l,s=vx/l;const Ry=[c,0,s,0,1,0,-s,0,c];if(!pad)return Ry;const k=pad*1.52;return mm(Ry,zw?mrot(0,0,k*(pd||1)):mrot(-k*(pd||1),0,0))};
function bryla(cz,n,x,y,z,o){const S=80*cam.U*(o.s||1),X=px(x,y)+(o.dx||0)*cam.U,Yy=py(x,y,z)+(o.dy||0)*cam.U,pad=o.pad||0,zw=!!BD[SIATKA[n]||n]?.J.zw;let vx=o.vx||0,vy=o.vy||0;if(!vx&&!vy){vx=(o.f?-1:1)*.5;vy=.86}const Q=korzen(vx,vy,pad,zw,o.pd),T=Array.isArray(o.t)?o.t:null;o={...o,t:czasB};let w;
 if(n==='horse'){const a=zwierz(n,o),B1_=a.B;w=[{q:BD.horse,B:B1_}];const sd=(BB_=B1_,pkt(0,[0,.815,-.035])),r=czlek('husarz',{...o,kon:.865,am:0}),d=[sd[0],sd[1]-.815,sd[2]];for(let i=0;i<18;i++)for(let k=0;k<3;k++)r.B[i*12+k*4+3]+=d[k];w.push({q:BD.husarz,B:r.B});for(const i of r.IT)if(BD[i])w.push({q:BD[i],B:r.B})}
 else if(zw){const a=zwierz(n,o);w=[{q:BD[n],B:a.B}]}else{const a=czlek(n,o);w=[{q:BD[SIATKA[n]||n],B:a.B}];let nB=null;for(const i of a.IT)if(BD[i]){if(i==='lawka'||i==='pien'){if(!nB){nB=BB_=noweB();plN++;for(let k=0;k<18;k++)ust(k,JED,[0,0,0],[0,0,0])}w.push({q:BD[i],B:nB})}else w.push({q:BD[i],B:a.B})}}
 const yo=pad?(zw?.10:.065)*Math.min(1,pad*1.5)*S:0;for(const p of w){p.X=X;p.Y=Yy-yo;p.S=S;p.Q=Q;p.dz=0;p.t=T;p.c=o.c;p.a=o.a??1;p.li=o.li||0;p.ci=o.ci}if(cz)cz.push(...w);return w}
// sprzęt bez postaci: wóz, ładunek
function sprzet(nm,x,y,z,vx,vy,o={}){const B=BB_=noweB();plN++;for(let i=0;i<18;i++)ust(i,JED,[0,0,0],[0,0,0]);if(o.kol!==undefined){ust(1,mrot(o.kol,0,0),[0,.19,-.33],[0,.19,-.33]);ust(2,mrot(o.kol,0,0),[0,.19,.33],[0,.19,.33])}const S=80*cam.U*(o.s||1),Q=korzen(vx,vy,0);return nm.map(n=>({q:BD[n],B,X:px(x,y),Y:py(x,y,z)+(o.dy||0)*cam.U,S,Q,dz:0,c:o.c,a:o.a??1,li:0,ci:o.ci}))}
const wKadrze=(x,y)=>{const X=px(x,y),Y=py(x,y);return X>-90*cam.U-30&&X<W+90*cam.U+30&&Y>-30&&Y<H+110*cam.U+40};
function postaw(w,x,y,k=0){if(w.length)L.push({k:key(x,y)+k,m3:w})}
function lalka3(n,x,y,z,o){if(!wKadrze(x,y))return;const w=bryla(null,n,x,y,z||0,o);postaw(w,x,y,o.k||0);if(!(z>.3)){const r=(w[0].q.J.zw?(n==='hen'?9:n==='dog'||n==='pig'||n==='sheep'?17:30):15)*cam.U*(o.s||1),X=w[0].X,Y=py(x,y);SH.push({pl:1,mm:1,P:[X-r,Y-r*.55,X+r,Y-r*.55,X+r,Y+r*.55,X-r,Y+r*.55],a:.75*(o.a??1)})}}
let czasB=0;
// zaprzęg: wszystkie części we wspólnej głębi
function zaprzeg(cz,x,y,k=0){const w=[],r=py(x,y)/cam.r;for(const[q,a,b]of cz)for(const p of q){p.dz=(py(a,b)/cam.r-r)/(80*cam.U);w.push(p)}postaw(w,x,y,k)}
function rysM(p,cien,Zs){const g=gl,u=(cien?pC:pM).u;podepnij(p.q);g.uniform4fv(u['B[0]'],p.B);g.uniformMatrix3fv(u.Q,true,p.Q);g.uniform4f(u.A,p.X,p.Y,p.S,cam.r);if(cien)g.uniform1f(u.a,(p.ci??.85)*p.a);else{g.uniform4f(u.Z,Zs[0],Zs[1],p.dz,Math.sqrt(1-cam.r*cam.r)/.866);const t=p.t||T0,c=p.c||B1;g.uniform4f(u.t,t[0],t[1],t[2],t[3]||0);g.uniform4f(u.c,c[0],c[1],c[2],p.a);g.uniform2f(u.l,p.li,0)}g.drawElements(g.TRIANGLES,p.q.n,g.UNSIGNED_SHORT,p.q.i*2)}
const puff=(x,z,y,s,r,g,b,a,k=.05)=>{if(a<.004)return;const X=px(x,y),Y=py(x,y,z),R=s*cam.K;if(X<-R||X>W+R||Y<-R||Y>H+R||np++>1400)return;L.push({k:key(x,y)+k,m:1,P:[X-R,Y-R*.92,X+R,Y-R*.92,X+R,Y+R*.92,X-R,Y+R*.92],c:[Math.min(1,r),Math.min(1,g),Math.min(1,b)],a:Math.min(1,a)})};
// strzała w locie: drzewce, grot i lotka
const plomien=(x,y,z,sz,wy,t,k,sd=0)=>{const X=px(x,y),Y=py(x,y,z),w=sz*1.55*cam.K,h=wy*cam.K;L.push({k:key(x,y)+k,m:4,P:[X-w,Y-h,X+w,Y-h,X+w,Y+h*.06,X-w,Y+h*.06],uvo:[-1,1,1,-.06],c:B1,t:[t%400,sd,0,0],a:1})};
const strzala=(a,b,k=0)=>{const x1=px(a[0],a[2]),y1=py(a[0],a[2],a[1]),x2=px(b[0],b[2]),y2=py(b[0],b[2],b[1]),l=Math.hypot(x2-x1,y2-y1)||1,m=21*cam.U,u=(x2-x1)/l,v=(y2-y1)/l,g=Math.max(.42,.40*cam.U),q=(s,e,w,c)=>L.push({m:2,k:key(b[0],b[2])+k,P:[x2+u*s-v*w,y2+v*s+u*w,x2+u*e-v*w,y2+v*e+u*w,x2+u*e+v*w,y2+v*e-u*w,x2+u*s+v*w,y2+v*s-u*w],c,a:1,t:T0});q(-m,0,g*1.7,[.08,.06,.04]);q(-m,0,g,[.55,.42,.28]);q(-m,-m*.72,g*2.3,[.86,.84,.78]);q(-m*.12,m*.10,g*1.7,[.62,.64,.66])};
const lina=(a,b,zw,k=0)=>{const N=7,g=Math.max(.6,.75*cam.U),p=[];for(let i=0;i<=N;i++){const t=i/N,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,z=a[2]+(b[2]-a[2])*t-zw*4*t*(1-t);p.push([px(x,y),py(x,y,z)])}for(const[h,c]of[[g*1.7,[.10,.07,.05]],[g,[.52,.41,.28]]])for(let i=0;i<N;i++){const[x1,y1]=p[i],[x2,y2]=p[i+1],l=Math.hypot(x2-x1,y2-y1)||1,u=-(y2-y1)/l*h*.5,v=(x2-x1)/l*h*.5;L.push({m:2,k:key((a[0]+b[0])/2,(a[1]+b[1])/2)+k+(h===g?.0002:0),P:[x1+u,y1+v,x2+u,y2+v,x2-u,y2-v,x1-u,y1-v],c,a:1,t:T0})}};
const kwadrat=(p,c)=>G.push({m:2,P:p.flatMap(v=>[px(v[0],v[2]),py(v[0],v[2],v[1])]),c,a:c[3]});
const cien=(p,a)=>SH.push({pl:1,P:p.flatMap(v=>[px(v[0],v[1]),py(v[0],v[1])]),a});
function wpisz(A,j,q){const s=q.s,P=q.P;let u0=-1,v0=-1,u1=1,v1=1;if(s){u0=s[0]/at.w;v0=(s[1]+s[3]*(q.v0||0))/at.h;u1=(s[0]+s[2])/at.w;v1=(s[1]+s[3])/at.h;const e=q.uv;if(e){const a=u1-u0,b=v1-v0;u1=u0+a*e[2];u0+=a*e[0];v1=v0+b*e[3];v0+=b*e[1]}}if(q.uvo){[u0,v0,u1,v1]=q.uvo}const c0=q.c||B1,c9=q.c2||c0,t=q.t||T0,g4=q.uv4,sw_=g4&&s?s[2]/at.w:0,sh_=g4&&s?s[3]/at.h:0;for(let i=0;i<4;i++){const o=(j*4+i)*ST,c=i===1||i===2?c9:c0;A[o]=P[i*2];A[o+1]=P[i*2+1];A[o+2]=i===1||i===2?u1:u0;A[o+3]=i>1?v1:v0;if(g4){A[o+2]=s[0]/at.w+sw_*g4[i];A[o+3]=s[1]/at.h+sh_*g4[i>1?5:4]}A[o+4]=c[0];A[o+5]=c[1];A[o+6]=c[2];A[o+7]=q.a;A[o+8]=t[0];A[o+9]=t[1];A[o+10]=t[2];A[o+11]=t[3]||0;A[o+12]=q.sn||0;A[o+13]=q.je||0;A[o+14]=q.li||0;A[o+15]=q.m||0}}
const rys=(A,n)=>{if(!n)return;gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,A,0,n*4*ST);gl.drawElements(gl.TRIANGLES,n*6,gl.UNSIGNED_SHORT,0)};
const st={sn:0,je:0,sw:[1,1,0,0],fl:[.008,.004]};
function render(tm){cw=cv.width;ch=cv.height;dpr=cw/W;const g=gl;
 // cienie w połowie rozdzielczosi_ci, bez sumowania się na sobie
 const sw=Math.max(2,cw>>1),sh=Math.max(2,ch>>1);if(sw!==fw||sh!==fh){fw=sw;fh=sh;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tC);g.texImage2D(g.TEXTURE_2D,0,g.R8,sw,sh,0,g.RED,g.UNSIGNED_BYTE,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tC,0)}
 g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.useProgram(pS.p);g.uniform2f(pS.u.S,W,H);g.uniform1i(pS.u.A,0);g.uniform1i(pS.u.M,1);g.uniform4fv(pS.u.sw,st.sw);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tK);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tA);
 g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,fw,fh);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendEquation(g.MAX);g.blendFunc(g.ONE,g.ONE);g.uniform1f(pS.u.ls,0);let n=0;for(const q of SH){if(n>=4000)break;wpisz(shd,n++,q.pl?{m:q.mm||2,P:q.P,c:B1,a:q.a}:{s:q.s,P:q.P,a:q.a,m:3,v0:q.v0,uv:q.uv})}rys(shd,n);
 const MM=[];for(const q of L)if(q.m3)MM.push(q);czasB=tm;if(MM.length){g.bindVertexArray(mVA);g.bindBuffer(g.ARRAY_BUFFER,mVA2.v);ostB=-1;g.useProgram(pC.p);g.uniform2f(pC.u.S,W,H);g.uniform3f(pC.u.C,1,1,1);for(const q of MM)for(const p of q.m3)if(p.ci!==0)rysM(p,1);g.bindVertexArray(null);g.bindBuffer(g.ARRAY_BUFFER,vb)}g.blendEquation(g.FUNC_ADD);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,cw,ch);g.disable(g.BLEND);
 g.useProgram(pT.p);const u=pT.u;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D_ARRAY,tL);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tM);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,tC);g.uniform1i(u.T,0);g.uniform1i(u.D,1);g.uniform1i(u.C,2);g.uniform1i(u.V,3);g.uniform1i(u.NZ,4);g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,tNZ);g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,tV);g.uniform2f(u.S,W,H);g.uniform1f(u.px,ch/H);g.uniform2f(u.ct,cam.x,cam.y);g.uniform2f(u.ctr,cam.sx,cam.sy);g.uniform4f(u.R,cam.c,cam.s,cam.K,cam.r);g.uniform1f(u.kx,128/Q2);g.uniform1f(u.tm,tm);g.uniform1f(u.N,MN);g.uniform1f(u.mg,MG);g.uniform4f(u.se,st.je,st.sn,st.mo||0,st.pa||0);g.uniform4fv(u.sw,st.sw);g.uniform2fv(u.fl,st.fl);g.drawArrays(g.TRIANGLES,0,3);
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(pS.p);g.uniform1f(pS.u.ls,-.8);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tK);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tA);
 L.sort((a,b)=>a.k-b.k||(a.o||0)-(b.o||0)||(a.z||0)-(b.z||0));// obrazki idą jednym ładunkiem, a bryły wchodzą między nie we własnych plastrach głębi
 const ML=MM.length+1;let mi=0,R_=[],od=0;const wyk=()=>{if(n)g.bufferSubData(g.ARRAY_BUFFER,0,vd,0,n*4*ST);let tr=0;for(const q of R_){if(q.m3){if(tr!==2){g.bindVertexArray(mVA);g.bindBuffer(g.ARRAY_BUFFER,mVA2.v);ostB=-1;g.useProgram(pM.p);g.enable(g.DEPTH_TEST);tr=2}mi++;for(const p of q.m3)rysM(p,0,[1-mi/ML,1/ML])}else{if(tr===2){g.bindVertexArray(null);g.useProgram(pS.p);g.disable(g.DEPTH_TEST)}tr=1;g.drawElements(g.TRIANGLES,q.n*6,g.UNSIGNED_SHORT,q.a*12)}}if(tr===2){g.bindVertexArray(null);g.useProgram(pS.p);g.disable(g.DEPTH_TEST)}g.bindBuffer(g.ARRAY_BUFFER,vb);R_=[];n=od=0};
 g.bindVertexArray(null);g.bindBuffer(g.ARRAY_BUFFER,vb);n=0;const zam=()=>{if(n>od){R_.push({a:od,n:n-od});od=n}};for(const q of G)if(n<CAP)wpisz(vd,n++,q);for(const q of L){if(q.m3){zam();R_.push(q);continue}if(n>=CAP){zam();wyk()}wpisz(vd,n++,q)}zam();wyk();E.ile=L.length;np=0}
/* miniatury kart i figura w zakładce rodu */
function ob2(x,n,X,Y,f,fl=1){const s=at.s[n];if(!s||!img)return;x.save();x.translate(X,Y);x.scale(fl,1);const k=f/s[6];x.imageSmoothingQuality='high';x.drawImage(img,s[0],s[1],s[2],s[3],-s[4]*f,-s[5]*f,s[2]*k,s[3]*k);x.restore()}
function mini(n,w,h,pad=.04){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),s=at.s[n],M=meta[n];if(!s)return c;if(M&&M.n.length){const top=-M.top,f=h*(1-pad*2)/(top+6);figura(x,n,w/2,h*(1-pad)-4*f,f);return c}const f=Math.min(w*(1-pad*2)/(s[2]/s[6]),h*(1-pad*2)/(s[3]/s[6]));ob2(x,n,w/2+(s[4]-s[2]/s[6]/2)*f,h/2+(s[5]-s[3]/s[6]/2)*f,f);if(at.s[n+'_p'])ob2(x,n+'_p',w/2+(s[4]-s[2]/s[6]/2)*f,h/2+(s[5]-s[3]/s[6]/2)*f,f);if(n==='mill')skrz2(x,w/2+(s[4]-s[2]/s[6]/2)*f,h/2+(s[5]-s[3]/s[6]/2)*f,f);return c}
function figura(x,n,X,Y,f){const M=meta[n],d=NOG.k[n],q=d&&NOG.w[d];if(q){const LG=-M.top*.47*f,k=LG/q[0],g=PRAWO_.has(n)?1:-1;for(const m of[-1,1]){x.save();x.translate(X+M.o*f+m*LG*.17,Y+(m*g<0?-LG*.03:0));x.scale(g,1);const kx=-q[2]*k,ky=-LG+q[1]*k,U=()=>ob2(x,'nU_'+d,kx*.5,-LG,k),D=()=>ob2(x,'nL_'+d,kx*.5,ky,k);if(q[5]){U();D()}else{D();U()}x.restore()}}else M.n.forEach((_,i)=>ob2(x,n+'_'+i,X,Y,f));ob2(x,n,X,Y,f);(M.r||[]).forEach((q,i)=>{if(n==='bow'){ob2(x,'bow_k',X+(q[0]+39.8)*f,Y+(q[1]+25.8)*f,f);ob2(x,'bow_a',X+q[0]*f,Y+q[1]*f,f)}else if(n==='sword'&&!i){ob2(x,'sword_k',X+(q[0]-3.7)*f,Y+(q[1]+59.6)*f,f);ob2(x,'sword_a',X+q[0]*f,Y+q[1]*f,f)}else ob2(x,n+'_r'+i,X+q[0]*f,Y+q[1]*f,f)});if(n==='spear')ob2(x,'spear_s',X-42.2*f,Y-165.9*f,f);if(n==='horse')ob2(x,'horse_k',X-58.5*f,Y-173.9*f,f)}
const PS=[[39,-62],[42,45]];
function skrz2(x,X,Y,f){const s=at.s.skrz,h=ATLAS.mill;for(let i=0;i<4;i++){const a=i*Math.PI/2+.1,c=Math.cos(a),d=Math.sin(a),V=[PS[0][0]*c+PS[1][0]*d,PS[0][1]*c+PS[1][1]*d],w=[-PS[0][0]*d+PS[1][0]*c,-PS[0][1]*d+PS[1][1]*c],o=[X+h[0]*f,Y+h[1]*f];x.save();const k=.96/s[2],m=.37/s[3];x.setTransform(V[0]*f*k,V[1]*f*k,w[0]*f*m,w[1]*f*m,o[0]+(V[0]*.06-w[0]*.235)*f,o[1]+(V[1]*.06-w[1]*.235)*f);x.drawImage(img,s[0],s[1],s[2],s[3],0,0,s[2],s[3]);x.restore()}}
// chorągiew na maszcie: płótno z pasków faluje na wietrze
function choragiew(x,y,dx,dy,t,o={}){const U=cam.U,X=px(x,y)+dx*U,Y=py(x,y)+dy*U,h=46*U,w=31*U,H2=21*U,k=key(x,y)+.03,g=Math.max(.9,1.15*U),s=at.s.choragiew,q=(l,t0,r,b,c)=>L.push({m:2,k,P:[l,t0,r,t0,r,b,l,b],c,a:1,t:T0});if(!s||X<-80*U||X>W+80*U)return;
 // drzewce z ciemnym konturem, u dołu objęte klockiem na kalenicy
 q(X-g*1.35,Y-h,X+g*1.35,Y+2*U,[.09,.06,.04]);q(X-g*.9,Y-h,X+g*.9,Y+2*U,[.27,.19,.12]);q(X-g*.8,Y-h,X-g*.1,Y+2*U,[.40,.30,.20]);
 L.push({m:2,k:k+.0002,P:[X-4.6*U,Y-1.6*U,X+4.6*U,Y-1.6*U,X+5.6*U,Y+4*U,X-5.6*U,Y+4*U],c:[.08,.06,.04],a:1,t:T0},{m:2,k:k+.0003,P:[X-4*U,Y-1*U,X+4*U,Y-1*U,X+4.9*U,Y+3.3*U,X-4.9*U,Y+3.3*U],c:[.30,.23,.16],a:1,t:T0},{m:2,k:k+.0003,P:[X-g*1.3,Y-h-1.6*U,X,Y-h-6*U,X+g*1.3,Y-h-1.6*U,X,Y-h+1*U],c:[.36,.33,.28],a:1,t:T0});
 const N=12,f=u=>[X+g+w*u*(.94+.03*Math.sin(t*2.1)),Y-h+2*U+Math.sin(u*5.6-t*4.2)*U*2.9*u+u*u*4.5*U+Math.sin(t*1.3)*U*u],sw=u=>.86+.30*Math.cos(u*5.6-t*4.2+.6)*Math.min(1,u*4);for(let i=0;i<N;i++){const a=f(i/N),b=f((i+1)/N),c=o.c||B1,l=sw(i/N),m=sw((i+1)/N);L.push({k:k+.0001,s,P:[a[0],a[1],b[0],b[1],b[0],b[1]+H2,a[0],a[1]+H2],a:1,c:[c[0]*l,c[1]*l,c[2]*l],c2:[c[0]*m,c[1]*m,c[2]*m],t:o.t||T0,sn:0,je:0,li:0,m:0,v0:0,uv:[i/N,0,(i+1)/N,1]})}}
// skrzydła wiatraka obracają się we własnej płaszczyźnie
function skrzydla(x,y,z,kat,o={}){const f=ATLAS.mskl*cam.U,fl=o.f?-1:1,T=o.tyl?1:0,X=px(x,y)+(T?-1:1)*ATLAS.mill[0]*f*fl,Y=py(x,y,z)+(ATLAS.mill[1]-T*ATLAS.mill[0]*1.05)*f*(o.sy??1);for(let i=0;i<4;i++){const a=i*Math.PI/2+kat,p=(t,w)=>{const c=Math.cos(a)*t-Math.sin(a)*w,d=Math.sin(a)*t+Math.cos(a)*w;return[X+(PS[0][0]*c+PS[1][0]*d)*f*fl,Y+(PS[0][1]*c+PS[1][1]*d)*f*(o.sy??1)]};quad(key(x,y)+(o.k||.02),'skrz',[...p(.06,-.235),...p(1.02,-.235),...p(1.02,.13),...p(.06,.13)],{a:o.a,c:o.c,sn:o.sn})}}
return{ZL,HQ,MN,MG,VZ,cam,init,teren,drogi,camera,proj,wld,wid,px,py,key,sp,lalka,kolo,plotek,puff,kwadrat,strzala,lina,cien,skrzydla,choragiew,zaprzeg,plomien,bryla,sprzet,postaw,render,mini,figura,ob2,st,get at(){return at},get meta(){return meta}}})();
