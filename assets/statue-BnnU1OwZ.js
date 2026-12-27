import{B as e,D as t,I as n,J as r,K as i,L as a,O as o,R as s,T as c,W as l,X as u,Z as d,_ as f,a as p,b as m,dt as h,gt as g,i as _,lt as v,mt as y,nt as b,o as x,ot as S,q as C,r as w,s as T,st as E}from"./index-BZrg7bkt.js";var D=`
in vec4 color; in vec2 uv1; uniform mat4 home; uniform vec3 low, size; out vec3 vP; out vec3 vN; out vec2 vUV; out vec2 vPlate; flat out vec2 vKind; out vec2 vHow; invariant gl_Position;
void main(){ vP=low+position*size; vN=normal; vUV=uv; vPlate=uv1*.01; vKind=floor(color.rb*255.+.5); vHow=color.ga; gl_Position=projectionMatrix*viewMatrix*vec4((home*vec4(vP,1.)).xyz,1.); }`,O=`
precision highp float;
in vec3 vP; in vec3 vN; in vec2 vUV; in vec2 vPlate; flat in vec2 vKind; in vec2 vHow; out vec4 result;
uniform sampler2D normals, tones, grain; uniform samplerCube heaven; uniform vec3 open[6]; uniform vec3 eye, sun, sunColor, isle, flame; uniform float time, dusk, level, cap;
uniform highp sampler2D sheet; uniform mat4 sheetTurn;
${T}${p}
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
/** Coverage of a band [-w,w] around zero for a pixel of size f. */
float band(float x,float w,float f){return clamp((w-abs(x))/max(f,1e-4)+.5,0.,1.)*min(1.,2.*w/max(f,1e-4));}
/** Gold under a deep blue sky turns green, as in nature. A founder of gold has to look like gold from every side: he mirrors how bright the world is and only a little of its colour. */
vec3 calm(vec3 c){ return mix(c,dot(c,vec3(.34,.5,.16))*vec3(1.13,1.,.83),.86); }
vec3 skyHue(vec3 n){ vec3 q=n*n; return q.x*(n.x>0.?open[0]:open[1])+q.y*(n.y>0.?open[2]:open[2]*vec3(.42,.39,.34)+sunColor*.05)+q.z*(n.z>0.?open[4]:open[5]); }
/** The sun stands still over the city, so his own shade is drawn once. */
float ownShade(vec3 p,vec3 n){
  vec4 q=sheetTurn*vec4(p+n*.16,1.); if(max(abs(q.x-.5),abs(q.y-.5))>.499)return 1.;
  vec2 dim=vec2(textureSize(sheet,0)), at=q.xy*dim-.5; float spin=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832, sum=0.; mat2 m=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*1.4;
  for(int i=0;i<4;i++){ vec2 o=at+m*(i==0?vec2(.5,.2):i==1?vec2(-.6,.5):i==2?vec2(.1,-.9):vec2(-.3,-.1)), f=fract(o); ivec2 c=ivec2(floor(o)); vec4 d=vec4(texelFetch(sheet,c,0).r,texelFetch(sheet,c+ivec2(1,0),0).r,texelFetch(sheet,c+ivec2(0,1),0).r,texelFetch(sheet,c+ivec2(1,1),0).r); vec4 l=step(vec4(q.z-.14),d); sum+=mix(mix(l.x,l.y,f.x),mix(l.z,l.w,f.x),f.y); }
  return sum*.25;
}
/** What he sees from up there: the sky, the houses across the water, the sea, and the bright stone of his own square. */
vec3 around_(vec3 p,vec3 r,float rough){
  float soft=.03+rough*.55, up=smoothstep(-soft,soft,r.y); vec3 c=vec3(0.), rim=textureLod(heaven,vec3(r.x,.05,r.z),2.5).rgb;
  if(up>0.){ vec3 sky=textureLod(heaven,vec3(r.x,abs(r.y)+.02,r.z),1.+rough*5.5).rgb; float az=r.z/max(length(r.xz),.01), line=smoothstep(.25,.8,az)*(.07+.12*h1(floor(atan(r.x,r.z)*17.)))-.03; c+=up*mix(rim*vec3(.5,.42,.36),sky,smoothstep(line-soft*.5,line+soft*.5,r.y)); }
  if(up<1.){ float t=(p.y-isle.y)/max(-r.y,.03), d=length(p.xz+r.xz*t-isle.xz); vec3 stone=vec3(.33,.30,.26)*(sunColor*sun.y*.75+open[2]*1.5)*(d<13.?.35:1.), water=rim*.42+open[2]*vec3(.02,.05,.06); c+=(1.-up)*mix(stone,water,smoothstep(70.,96.,d)); }
  return c;
}
void main(){
  vec3 way=vP-eye, D=normalize(way), V=-D, N=normalize(vN); if(!gl_FrontFacing)N=-N; vec3 dx=dFdx(vP), dy=dFdy(vP); float px=max(length(dx),length(dy)), kind=vKind.x, late=smoothstep(.5,1.,dusk), breath=.82+.13*sin(time*.9)+.05*sin(time*2.3+1.);
  vec3 n=N, ao3=vec3(.74,.5,1.); if(vHow.y>.5){ n=normalize(texture(normals,vUV).xyz*2.-1.); ao3=texture(tones,vUV).rgb; } else if(vHow.y>.02){ float a=clamp(vHow.y*2.55-.1,0.,1.); ao3=vec3(a,mix(.3,.86,a*a),0.); }
  float ao=ao3.r, worn=ao3.g, high=vP.y-isle.y; vec4 wide=texture(grain,vPlate*.021+vKind.y*.137), fine=texture(grain,vPlate*vec2(.31,.17)+vKind.y*.071);
  float direct=smoothstep(0.,.1,dot(n,sun))*step(0.,dot(N,sun)+.15); if(direct>.004)direct*=ownShade(vP,N);
  vec3 col; float cut=max(dot(n,sun),0.);
  if(kind<.5||kind>4.5&&kind<5.5){ // gold: plates on a frame, brushed along the limb
    vec2 ax=dFdx(vPlate), ay=dFdy(vPlate); vec3 B=(dy*ax.x-dx*ay.x)*(ax.x*ay.y-ax.y*ay.x>0.?1.:-1.); B-=n*dot(B,n); float bl=length(B); B=bl>1e-7?B/bl:normalize(cross(n,vec3(.3,.2,.9))); vec3 T_=cross(B,n);
    vec2 cell=vec2(3.3,2.5), g=vPlate/cell; float row=floor(g.y); g.x+=.5*mod(row,2.)+.13*h1(row+vKind.y); vec2 id=floor(g), e=(abs(fract(g)-.5)-.5)*cell; float dice=h2(id+vKind.y*1.7), dice2=h2(id+vKind.y*3.1+9.), plate=vHow.x, smooth_=step(4.5,kind);
    float close=smoothstep(.09,.02,px), closer=smoothstep(.022,.006,px), seam=max(band(e.x,.022,px),band(e.y,.022,px))*plate;
    float lip=max(band(abs(e.x)-.05,.03,px),band(abs(e.y)-.05,.03,px))*plate*close; vec2 rv=vec2(min(-e.x,-e.y),0.); float side=-e.x<-e.y?vPlate.y:vPlate.x; float r2=length(vec2(rv.x-.13,(fract(side/.34)-.5)*.34)), rivet=smoothstep(.034+px*.5,.026-px*.5,r2)*plate*closer; float dome=rivet*(1.-r2/.034);
    n=normalize(n+T_*(dice-.5)*.035*plate+B*(dice2-.5)*.03*plate);
    float hair=texture(grain,vec2(vPlate.x*2.9,vPlate.y*.045)+dice).b-.5, hair2=texture(grain,vec2(vPlate.x*9.7,vPlate.y*.11)+dice2).a-.5; n=normalize(n+T_*(hair*.09+hair2*.11*close)*(1.-.7*smooth_));
    if(rivet>0.){ vec2 q=vec2(rv.x-.13,(fract(side/.34)-.5)*.34)/.034; vec3 a_=-e.x<-e.y?T_:B, b_=-e.x<-e.y?B:T_; n=normalize(n+(a_*q.x*sign(fract(g.x)-.5)+b_*q.y)*.55*rivet); }
    float hollow=smoothstep(.62,.12,ao), edge=smoothstep(.6,.85,worn), dirt=clamp(hollow*.75+smoothstep(.4,.18,worn)*.45+.35*smoothstep(.72,.98,wide.r)*smoothstep(.95,.5,ao),0.,1.)*(1.-smooth_*.6);
    vec3 gold=vec3(.98,.59,.19)*(.93+.12*dice)*(.94+.12*fine.r); gold=mix(gold,gold*vec3(.36,.27,.2),dirt*.72); gold=mix(gold,vec3(1.,.70,.30),edge*.5); gold*=(1.-.78*seam)*(1.+.12*lip);
    float rough=clamp(.27+.09*dice2+.1*wide.g-.09*edge+.3*dirt+.25*seam-.14*smooth_,.1,.8), nv=max(dot(n,V),.03);
    // A brushed face spreads what it mirrors across the brush, never along it.
    vec3 m=vec3(0.); float spread=mix(.2,.06,smooth_); for(int i=-1;i<2;i++)m+=around_(vP,reflect(D,normalize(n+T_*float(i)*spread)),rough)*(i==0?.4:.3); m=calm(m); float bright=dot(m,vec3(.34,.5,.16)), glow=clamp(bright/(bright+.22),0.,1.); m*=mix(.45,1.5,glow*glow*1.35); // more dark against light, as polished metal has it
    float seen=clamp(ao*1.12,0.,1.); gold=mix(gold*gold*vec3(1.05,1.12,1.),gold,smoothstep(.1,.75,glow)); vec3 F=gold+(1.-gold)*pow(1.-nv,5.)*.6; vec3 body=calm(skyHue(n))*1.25*seen;
    col=m*F*1.5*mix(seen*seen,1.,.12)+gold*body*.30+gold*gold*(1.-seen)*calm(skyHue(n))*.55;
    vec3 H=normalize(sun+V); float at=max(.62*rough+.2,.2), ab=max(rough*rough,.05), hx=dot(T_,H)/at, hy=dot(B,H)/ab, hz=max(dot(n,H),0.), q_=hx*hx+hy*hy+hz*hz, spec=min(1./(3.14159*at*ab*q_*q_)*.25/max(nv,.25),mix(5.,1.8,smoothstep(60.,400.,length(way))));
    col+=gold*calm(sunColor)*direct*cut*(spec*.72+.07);
    // The lamp under the rocket, and those around the plinth that look up at him.
    vec3 l=flame-vP; float l2=dot(l,l); l/=sqrt(l2); float near_=max(dot(n,l),0.)*.75+.25*max(dot(reflect(D,n),l),0.); col+=gold*vec3(1.,.6,.27)*mix(1.,4.6,late)*breath*(vHow.y>.5?ao3.b*ao3.b*(.45+.8*near_):near_*9./(l2+7.));
    vec3 out_=normalize(vec3(n.x,0.,n.z)+vec3(vP.x-isle.x,0.,vP.z-isle.z)*.03+1e-4), u=isle+out_*21.5-vP; float ul=length(u); u/=ul; col+=mix(gold,vec3(1.,.72,.34),.35)*vec3(1.,.9,.74)*mix(.10,1.25,late)*(max(dot(n,u),0.)+.5*pow(max(dot(reflect(D,n),u),0.),6.))*exp(-high*.02)*mix(.35,1.,ao);
  } else if(kind>2.5&&kind<3.5){ float f=texture(grain,vec2(atan(vP.x-flame.x,vP.z-flame.z)*.3,vP.y*.11-time*.05)).r; col=mix(vec3(1.,.36,.08),vec3(1.,.78,.42),f*.7+.3*max(dot(N,V),0.))*mix(2.2,4.6,late)*breath; }
  else if(kind>5.5)col=vec3(1.,.86,.66)*mix(.5,7.,late)*(.25+.75*max(dot(N,V),0.));
  else {
    vec3 a; float rough=.8, metal=0.; bool flat_=N.y>.7; vec2 q=flat_?vP.xz-isle.xz:vPlate; vec4 c=texture(grain,q*.23), s=texture(grain,q*1.9); float foot=1.;
    if(kind<1.5){ float r=length(vP.xz-isle.xz); vec2 g=flat_?vec2(atan(vP.x-isle.x,vP.z-isle.z)*24./6.28319,r/3.2):vec2(q.x/2.35,(q.y-1.53)/1.62); g.x+=flat_?0.:.5*mod(floor(g.y),2.); vec2 w=flat_?vec2(r*6.28319/24.,3.2):vec2(2.35,1.62), e=(abs(fract(g)-.5)-.5)*w; float slab=h2(floor(g)+3.), joint=max(band(e.x,.012,px),band(e.y,.012,px)), near=smoothstep(.05,.008,px);
      a=vec3(.05,.052,.056)*(.75+.5*slab)*(.8+.4*c.r); a+=vec3(.10,.10,.11)*smoothstep(.80,.97,s.a)*near; a*=1.-.7*joint; rough=(flat_?.42:.16)+.12*c.g+.4*joint; n=normalize(N+(vec3(slab,h1(slab*9.),h1(slab*5.))-.5)*.012);
      if(flat_){ float d=length((vP.xz-isle.xz)*vec2(1.,1.)); foot=mix(.45,1.,smoothstep(2.,8.,d)); } else foot=mix(.5,1.,smoothstep(1.5,3.2,high)); }
    else if(kind<2.5){ vec2 g=vec2(vPlate.x/1.9+.5*mod(floor(high/.17+.01),2.),0.); float slab=h2(vec2(floor(g.x),floor(high/.17+.01))); a=vec3(.40,.365,.31)*(.82+.25*slab)*(.8+.35*c.r)*(1.-.5*band((abs(fract(g.x)-.5)-.5)*1.9,.008,px)); a*=1.-.3*smoothstep(.6,.95,c.g); foot=flat_?.8+.2*c.b:.62; }
    else { a=vec3(.33,.34,.35)*(.85+.3*c.r); metal=.9; rough=.34; }
    float nv=max(dot(n,V),.03); if(direct>.004)direct*=castAt(vP,N); vec3 e=sunColor*cut*direct+mix(skyHue(n),calm(skyHue(n)),.55)*1.7*foot; e+=vec3(1.,.8,.56)*late*.35*step(kind,1.5)*(1.-step(.7,N.y)); col=a*(1.-metal)*e; vec3 f0=mix(vec3(.045),a*1.6,metal);
    if(rough<.7){ vec3 F=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.); vec3 seen=around_(vP,reflect(D,n),rough); col+=mix(seen,calm(seen),.6)*F*foot; vec3 H=normalize(sun+V); float al=max(rough*rough,.03), nh=max(dot(n,H),0.), k=nh*nh*(al*al-1.)+1.; col+=F*sunColor*cut*direct*min(al*al/(3.14159*k*k)*.25/max(nv,.2),4.); }
  }
  float lv=kind>2.5&&kind<3.5||kind>5.5?1.:level; col=throughAir(col*lv,way,eye.y,dot(D,sun)); if(!(dot(col,vec3(1.))<1e4))col=vec3(0.); result=vec4(min(col,vec3(cap)),1.);
}`,k=`uniform vec3 low,size; uniform mat4 turn; out float far; void main(){ vec4 p=turn*vec4(low+position*size,1.); far=-p.z; gl_Position=projectionMatrix*p; }`,A=`precision highp float; in float far; out vec4 o; void main(){ o=vec4(far,0.,0.,1.); }`,j={near:190,mid:700},M=class p{city;group=new s;detail=``;parts={near:[],mid:[],far:[]};shadow=null;sheet=new g(1024,2048,{type:n,format:b,minFilter:u,magFilter:u,generateMipmaps:!1});uniforms;eye=new y;constructor(e){this.city=e;let t=e.material.uniforms;this.uniforms=Object.fromEntries(`grain heaven open eye sun sunColor time dusk level cap air sunMap sunTurns sunCut`.split(` `).map(e=>[e,t[e]])),Object.assign(this.uniforms,{home:{value:e.group.matrixWorld},isle:{value:new y(_.x,_.y,_.z)},flame:{value:new y(w.x,w.y,w.z)},sheet:{value:this.sheet.texture},sheetTurn:{value:new i},normals:{value:null},tones:{value:null}})}static async open(t,n,r,i=`./models/`){let a=new p(t),o=async t=>{let n=await new e().setOptions({colorSpaceConversion:`none`,premultiplyAlpha:`none`}).loadAsync(i+t),r=new h(n);return r.flipY=!1,r.generateMipmaps=!0,r.minFilter=l,r.anisotropy=4,r.needsUpdate=!0,r.onUpdate=()=>n.close(),r},[{scene:s},c,u]=await Promise.all([new m().loadAsync(i+`statue.glb`),o(`statue_n.webp`),o(`statue_a.webp`)]);a.uniforms.normals.value=c,a.uniforms.tones.value=u,a.build(s),a.shade(n);for(let e of[c,u])n.initTexture(e);let d=new S;return d.add(a.group),await n.compileAsync(d,r),t.group.add(a.group),a.group.updateMatrixWorld(!0),a}build(e){let n=new c(new y,new y(1,1,1)),i=n.getBoundingSphere(new v);for(let t of[...e.children]){let e=t;if(!e.isMesh)continue;let r=e.position.clone().add(new y(_.x,_.y,_.z)),o=e.scale.clone(),s=e.name.replace(/\d+$/,``);e.geometry.boundingBox=n,e.geometry.boundingSphere=i,e.material=new E({glslVersion:a,vertexShader:D,fragmentShader:O,uniforms:{...this.uniforms,low:{value:r},size:{value:o}},side:2}),e.position.copy(r),e.renderOrder=0,e.updateMatrix(),e.matrixAutoUpdate=!1,e.visible=!1,this.parts[s].push(e),this.group.add(e)}let o=this.parts.mid[0],s=o.geometry,l=o.userData.giant??s.index.count,u=new t;u.setAttribute(`position`,s.attributes.position),u.setIndex(s.index),u.setDrawRange(0,l),u.boundingBox=n,u.boundingSphere=i;let d=new C(u,new r);d.position.copy(o.position),d.scale.copy(o.scale),x(d),this.shadow=d,this.group.add(d)}shade(e){let t=this.city.sun.clone().normalize(),n=new d(-27,27,66,-66,1,400),r=new y(_.x,_.y+46,_.z);n.position.copy(r).addScaledVector(t,180),n.lookAt(r),n.updateMatrixWorld();let i=n.matrixWorldInverse.clone(),s=new S;for(let{geometry:e,material:t}of this.parts.near){let n=t.uniforms,r=new C(e,new E({glslVersion:a,vertexShader:k,fragmentShader:A,side:2,uniforms:{low:n.low,size:n.size,turn:{value:i}}}));r.frustumCulled=!1,s.add(r)}let c=e.getRenderTarget(),l=e.getClearColor(new o),u=e.getClearAlpha();e.setRenderTarget(this.sheet),e.setClearColor(new o(1e4,1e4,1e4),1),e.clear(),e.render(s,n),e.setRenderTarget(c),e.setClearColor(l,u),this.uniforms.sheetTurn.value.set(.5/27,0,0,.5,0,.5/66,0,.5,0,0,-1,0,0,0,0,1).multiply(i);for(let e of s.children)e.material.dispose()}update(e){let t=this.city.group.worldToLocal(this.eye.copy(e.position)),n=Math.hypot(t.x-_.x,Math.max(0,t.y-_.y-f.plinth.top-78,_.y-t.y),t.z-_.z)*(Math.tan(e.fov*Math.PI/360)/.4663),r=e=>this.detail===e?1.06:1,i=n<j.near*r(`near`)?`near`:n<j.mid*r(`mid`)?`mid`:`far`;if(i!==this.detail){this.detail=i;for(let e of Object.keys(this.parts))for(let t of this.parts[e])t.visible=e===i;this.shadow&&(this.shadow.visible=n<400)}}};export{M as Statue};