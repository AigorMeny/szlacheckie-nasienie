const BRYLY={"nv":69953,"ni":323430,"m":{"pan":[0,1703,0,8220],"kuna":[1703,1813,8220,8796],"ortruna":[3516,1930,17016,9372],"tur":[5446,1930,26388,9372],"ataman":[7376,1661,35760,8040],"ulryk":[9037,1775,43800,8580],"sigvard":[10812,1930,52380,9372],"gintar":[12742,1972,61752,9552],"spear":[14714,1775,71304,8580],"bow":[16489,1775,79884,8580],"sword":[18264,1661,88464,8040],"zboj1":[19925,1661,96504,8040],"zboj2":[21586,1930,104544,9372],"lowca":[23516,1661,113916,8040],"drwal":[25177,1661,121956,8040],"rolnik":[26838,1775,129996,8580],"sadow":[28613,1661,138576,8040],"kamien":[30274,1661,146616,8040],"pogan":[31935,1775,154656,8580],"gornik":[33710,1661,163236,8040],"kowal":[35371,1661,171276,8040],"kup1":[37032,1813,179316,8796],"kup2":[38845,1813,188112,8796],"gosc1":[40658,1661,196908,8040],"gosc2":[42319,1661,204948,8040],"bez1":[43980,1661,212988,8040],"bez2":[45641,1661,221028,8040],"husarz":[47302,1813,229068,8796],"luk":[49115,1775,237864,8580],"cow":[50890,1434,246444,6807,{"zw":1,"x":0.085,"zp":0.25,"zt":-0.32,"y":0.47,"yk":0.47,"k":[0.575,0.22],"g":[0.692,0.41],"o":[0.653,-0.38]}],"wolp":[52324,1487,253251,7035,{"zw":1,"x":0.09350000000000001,"zp":0.275,"zt":-0.35200000000000004,"y":0.517,"yk":0.47,"k":[0.6325,0.24200000000000002],"g":[0.7632,0.451],"o":[0.7183000000000002,-0.41800000000000004]}],"sheep":[53811,1235,260286,5994,{"zw":1,"x":0.058,"zp":0.14,"zt":-0.19,"y":0.27,"yk":0.47,"k":[0.375,0.13],"g":[0.47,0.242],"o":[0.41550000000000004,-0.22]}],"pig":[55046,1259,266280,6069,{"zw":1,"x":0.06,"zp":0.15,"zt":-0.19,"y":0.22,"yk":0.47,"k":[0.315,0.16],"g":[0.32499999999999996,0.215],"o":[0.382,-0.23]}],"dog":[56305,1237,272349,5931,{"zw":1,"x":0.036,"zp":0.1,"zt":-0.14,"y":0.22,"yk":0.47,"k":[0.295,0.09],"g":[0.368,0.16],"o":[0.3154,-0.15]}],"deer":[57542,1413,278280,6516,{"zw":1,"x":0.05,"zp":0.15,"zt":-0.2,"y":0.47,"yk":0.47,"k":[0.585,0.14],"g":[0.7979999999999999,0.262],"o":[0.6215,-0.24]}],"kon":[58955,1385,284796,6639,{"zw":1,"x":0.072,"zp":0.2,"zt":-0.33,"y":0.58,"yk":0.47,"k":[0.72,0.17],"g":[0.9849999999999999,0.362],"o":[0.7809999999999999,-0.37]}],"horse":[60340,1476,291435,7071,{"zw":1,"x":0.072,"zp":0.2,"zt":-0.33,"y":0.58,"yk":0.47,"k":[0.72,0.17],"g":[0.9849999999999999,0.362],"o":[0.7809999999999999,-0.37]}],"hen":[61816,825,298506,3816,{"zw":1,"x":0.022,"zp":0.0,"zt":null,"y":0.09,"yk":0.47,"k":[0.135,0.04],"g":[0.201,0.088],"o":[0.1935,-0.08]}],"szabla":[62641,143,302322,468],"miecz":[62784,136,302790,432],"topor":[62920,73,303222,264],"topor2":[62993,73,303486,264],"maczuga":[63066,63,303750,240],"pika":[63129,56,303990,162],"muszkiet":[63185,148,304152,252],"luk0":[63333,97,304404,408],"luk1":[63430,139,304812,513],"kij":[63569,28,305325,72],"laska":[63597,49,305397,144],"kosa":[63646,77,305541,288],"kilof":[63723,91,305829,360],"mlot":[63814,52,306189,108],"kubek":[63866,67,306297,180],"latarnia":[63933,110,306477,384],"kosz":[64043,468,306861,1428],"snop":[64511,130,308289,513],"kloda":[64641,44,308802,120],"deski":[64685,120,308922,180],"worek":[64805,77,309102,330],"zwierzyna":[64882,50,309432,216],"skrzynka":[64932,216,309648,558],"tarcza":[65148,238,310206,1056],"pochwa":[65386,85,311262,282],"kolczan":[65471,126,311544,384],"lanca":[65597,85,311928,252],"skrzydla":[65682,284,312180,864],"lawka":[65966,144,313044,216],"pien":[66110,73,313260,198],"woz":[66183,2168,313458,4368],"kamienie":[68351,192,317826,288],"klody_w":[68543,200,318114,540],"watra":[68743,1210,318654,4776]}};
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
precision highp float;precision highp sampler2DArray;uniform sampler2DArray T;uniform sampler2D D,C,V;uniform vec2 S,ct,ctr;uniform vec4 R;uniform float tm,N,mg,kx,px;uniform vec3 se;uniform vec4 sw;uniform vec2 fl;out vec4 o;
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
 float pu=smoothstep(.71,.735,f3(w*1.3+50.))*smoothstep(.55,.40,dl)*smoothstep(.35,.7,rd)*0.;mu=mix(mu,vec3(.385,.375,.34)*(.80+.30*n(g*.03)),pu*.60);mu*=1.-.0*smoothstep(.68,.71,f3(w*1.3+50.))*(1.-pu)*smoothstep(.55,.40,dl)*smoothstep(.35,.7,rd);
 vec3 c=mix(a,mu,mud);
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
const obr=src=>new Promise((r,j)=>{const i=new Image;src+='?v=29';i.onload=()=>r(i);i.onerror=()=>j(new Error('Brak pliku '+src));i.src=src});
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
 fb=gl.createFramebuffer();tC=gl.createTexture();await brylyInit();gl.bindVertexArray(null);return true}
// teren: mapa błota, wody, dróg i skał, jeden piksel na pole
let tNZ=null;
function szumy(){const N=512,d=new Float32Array(N*N),L=(per,sd)=>{const r=new Float32Array(per*per);let a=sd;for(let i=0;i<r.length;i++){a=(a*16807)%2147483647;r[i]=a/2147483647}return(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),q=(a,b)=>r[((b%per+per)%per)*per+(a%per+per)%per];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v}},a=L(64,7),b=L(128,91),c=L(256,1234);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/N*64,Y=y/N*64;d[y*N+x]=a(X,Y)*.55+b(X*2+.5,Y*2+.3)*.29+c(X*4+.2,Y*4+.7)*.16}
 tNZ=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tNZ);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,N,N,0,gl.RED,gl.FLOAT,d);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT]])gl.texParameteri(gl.TEXTURE_2D,a,b)}
function teren(d,n){if(!tNZ)szumy();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tM);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,d);tMx=n}
function drogi(c){gl.activeTexture(gl.TEXTURE0);if(!tV)tV=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tV);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}
/* kamera: rzut izometryczny; yaw obraca mapę, obrazki stoją zawsze przodem */
function camera(w,h,x,y,d,yaw,rat,cy=.5){W=w;H=h;cam.x=x;cam.y=y;cam.d=d;cam.U=Math.max(.2,h*2.7/d/128*(w<h?.62:1));cam.K=cam.U*128/Q2;cam.c=Math.cos(yaw);cam.s=Math.sin(yaw);cam.r=rat;cam.sx=w/2;cam.sy=h*cy;L.length=G.length=SH.length=0;plN=0}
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
function plotek(n,x,y,o){const s=at.s[n];if(!s)return;const N=5,f=s[7]*cam.U*(o.s||1),fl=o.f?-1:1,X=px(x,y),Y=py(x,y)+(o.dy||0)*cam.U,l=X-s[4]*f*fl,w=s[2]/s[6]*f*fl,T=Y-s[5]*f,h=s[3]/s[6]*f,na=n==='plot'?.42:.46;if(X<-120*cam.U||X>W+120*cam.U||Y<-20||Y>H+90*cam.U)return;for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,m=((a+b)/2-.5)*Math.abs(w);L.push({k:key(x,y)-m*na/(cam.K*cam.r),s,P:[l+w*a,T,l+w*b,T,l+w*b,T+h,l+w*a,T+h],a:1,c:B1,t:T0,sn:o.sn||0,je:0,li:0,m:0,v0:0,uv:[a,0,b,1]})}}
const rotP=(P,X,Y,a)=>{const c=Math.cos(a),s=Math.sin(a),o=[];for(let i=0;i<8;i+=2){const x=P[i]-X,y=P[i+1]-Y;o.push(X+x*c-y*s,Y+x*s+y*c)}return o};
/* postać: nogi o dwóch odcinkach z kolanem, stopa w podporze stoi w miejscu; tułów to siatka, więc zgina się w pasie, a ręce i poły pracują z krokiem.
   ph faza kroku, am siła ruchu, ta skłon, D droga jednego pełnego kroku w polach, ga galop */
const gl01=v=>v<0?0:v>1?1:v*v*(3-2*v);
/* człowiek jako bryła: przód i plecy owinięte wokół walca o przekroju elipsy, obracane o kąt psi (0 do widza, + w prawo, PI tyłem).
   Sylwetka zachowuje grubosi_ć pod każdym kątem, a ręce i narzędzia krążą wokół tułowia. */
const NOG=ATLAS.nog;
const PRAWO_=new Set(['luk','spear','bow','kamien','lowca','gosc1','pan','kup1','gornik','rolnik','rolnik0','sadow']);
let nrP=0;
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
async function brylyInit(){pM=prog(VM,FM);pC=prog(VM.replace('#version 300 es\n','#version 300 es\n#define CIEN\n'),FC);const[i,b]=await Promise.all([obr('bryly.webp'),fetch('bryly.bin?v=29').then(r=>{if(!r.ok)throw new Error('Brak pliku bryly.bin');return r.arrayBuffer()})]),g=gl,M=BRYLY;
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
function lalka(n,x,y,z,o){if(!wKadrze(x,y))return;const w=bryla(null,n,x,y,z||0,o);postaw(w,x,y,o.k||0);if(!(z>.3)){const r=(w[0].q.J.zw?(n==='hen'?9:n==='dog'||n==='pig'||n==='sheep'?17:30):15)*cam.U*(o.s||1),X=w[0].X,Y=py(x,y);SH.push({pl:1,mm:1,P:[X-r,Y-r*.55,X+r,Y-r*.55,X+r,Y+r*.55,X-r,Y+r*.55],a:.75*(o.a??1)})}}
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
 g.useProgram(pT.p);const u=pT.u;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D_ARRAY,tL);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tM);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,tC);g.uniform1i(u.T,0);g.uniform1i(u.D,1);g.uniform1i(u.C,2);g.uniform1i(u.V,3);g.uniform1i(u.NZ,4);g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,tNZ);g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,tV);g.uniform2f(u.S,W,H);g.uniform1f(u.px,ch/H);g.uniform2f(u.ct,cam.x,cam.y);g.uniform2f(u.ctr,cam.sx,cam.sy);g.uniform4f(u.R,cam.c,cam.s,cam.K,cam.r);g.uniform1f(u.kx,128/Q2);g.uniform1f(u.tm,tm);g.uniform1f(u.N,MN);g.uniform1f(u.mg,MG);g.uniform3f(u.se,st.je,st.sn,0);g.uniform4fv(u.sw,st.sw);g.uniform2fv(u.fl,st.fl);g.drawArrays(g.TRIANGLES,0,3);
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(pS.p);g.uniform1f(pS.u.ls,-.8);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tK);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tA);
 L.sort((a,b)=>a.k-b.k||(a.o||0)-(b.o||0)||(a.z||0)-(b.z||0));// obrazki idą jednym ładunkiem, a bryły wchodzą między nie we własnych plastrach głębi
 g.depthMask(true);g.clearDepth(1);g.clear(g.DEPTH_BUFFER_BIT);g.depthFunc(g.LEQUAL);g.useProgram(pM.p);g.uniform2f(pM.u.S,W,H);g.uniform3f(pM.u.C,1,1,1);g.uniform4fv(pM.u.sw,st.sw);g.uniform1i(pM.u.T,5);g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_2D,tB);g.activeTexture(g.TEXTURE0);g.useProgram(pS.p);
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
return{HQ,MN,MG,VZ,cam,init,teren,drogi,camera,proj,wld,wid,px,py,key,sp,lalka,plotek,puff,kwadrat,strzala,lina,cien,skrzydla,choragiew,zaprzeg,plomien,bryla,sprzet,postaw,render,mini,figura,ob2,st,get at(){return at},get meta(){return meta}}})();
