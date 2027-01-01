import{$n as e,M as t,On as n,Vt as r,Zn as i,_n as a,in as o,qn as s,tn as c,xn as l,yn as u,zn as d}from"./index-CVNxl7sl.js";var f=170,p=5,m=3,h=9,g=7;function _(){let e=[],t=[],n=(n,r)=>{let i=e.length/3;for(let t=0;t<=r;t++)for(let i=0;i<p;i++)e.push(n<m?(t/r)**1.7:t/r,i/p,n);for(let e=0;e<r;e++)for(let n=0;n<p;n++){let r=(e,t)=>i+e*p+t%p;t.push(r(e,n),r(e,n+1),r(e+1,n),r(e,n+1),r(e+1,n+1),r(e+1,n))}};for(let e=0;e<m;e++)n(e,f);for(let e=0;e<h;e++)n(m+e,8);let i=new r;return i.setAttribute(`position`,new c(e,3)),i.setAttribute(`normal`,new c(e,3)),i.setIndex(t),i.boundingSphere=new d(new s,1e5),i}var v=`uniform vec3 uMouth,uSplit,uFrom,uTo,uKnee,uOut,uEye; uniform float uNear,uFold,uSpan,uAge,uSlack,uShown,uGone,uThin,uLoad,uSeed,uFloor,uGrip; varying vec3 vRope;
float dice(float n){ return fract(sin(n*78.233+uSeed*43.17)*43758.5453); }
// From the drum through his fist, then around the corner if there is one, and to the wall.
vec3 along(float s){ float d=s*uSpan; if(d<uNear)return mix(uMouth,uFrom,d/uNear); s=(d-uNear)/max(.01,uSpan-uNear); return s<uFold?mix(uFrom,uKnee,s/max(uFold,1e-4)):mix(uKnee,uTo,(s-uFold)/max(1.-uFold,1e-4)); }
vec3 spine(float t){
  float s=t*uShown, d=s*uSpan; vec3 w=normalize(uTo-uFrom), side=normalize(cross(w,vec3(.02,1.,.01))), up=cross(side,w);
  if(uGone>0.){
    // It hangs on by its far end and swings down against the wall, the loose end last.
    vec3 r=uFrom-uTo; float flat_=length(r.xz), a0=atan(flat_,-r.y), q=1.-s, late=max(0.,uGone-.22*q);
    vec2 h=flat_>.01?r.xz/flat_:uOut.xz; float a=max(.015,a0*exp(-late*.9)*cos(late*1.25*(1.-.25*q))+.05*exp(-late)*sin(q*9.-uGone*7.)), l=q*uSpan;
    vec3 p=uTo+vec3(h.x*sin(a),-cos(a),h.y*sin(a))*l;
    float shiver=exp(-uGone*2.6)*.34*q*(1.-.5*q); p+=side*shiver*sin(d*.9-uGone*38.)+up*shiver*.7*sin(d*1.3-uGone*31.);
    p+=vec3(h.y,0.,-h.x)*.05*l*.12*sin(uGone*1.1+q*3.); p.y=max(p.y,uFloor+.03);
    return p;
  }
  vec3 p=along(s);
  // On its way out it comes off the drum in loops, wide behind the head, and they are pulled out one after the other.
  float e=s/max(uShown,.01), loose=uSlack*sin(3.14159*pow(e,1.6)), turn=d*(.75+.5*e)-uAge*26.;
  p+=side*loose*sin(turn)+up*loose*(.8*cos(turn)-.35);
  // Once it holds it hums for a moment.
  float hum=exp(-uAge*5.)*(1.-uSlack)*step(.999,uShown)*.12*sin(3.14159*s); p+=(side*sin(uAge*88.+d*.35)+up*.5*sin(uAge*71.+d*.5))*hum;
  return p;
}
void rope(out vec3 p,out vec3 n){
  float t=position.x,k=position.y*6.28318,c=position.z,own=uSpan; vec3 q,ahead; float r=.0092,lay=.0098,turn=0.;
  if(c<2.5){
    q=spine(t); ahead=normalize(spine(min(1.,t+.004))-spine(max(0.,t-.004))+vec3(1e-5));
    float way=t*uShown*uSpan; turn=way*11.+c*2.0944; vRope=vec3(way,position.y,c);
    // Three drums, three mouths: their cords meet a hand's width further on.
    q+=uSplit*(1.-c)*(1.-smoothstep(0.,.16,way))*step(uGone,0.);
    // The wad at its head while it flies.
    r*=1.+2.2*exp(-max(0.,(1.-t)*uShown*uSpan)*5.)*step(uShown,.999);
  } else {
    // A few threads that ran on over the wall and stuck there: none like the other, most of them on with the pull.
    float i=c-3.,a=6.28318*(i+.8*dice(i))/9.,l=(.16+.62*dice(i+20.)*dice(i+31.))*uGrip*smoothstep(0.,.09,uAge+uGone*9.)*step(.999,uShown);
    vec3 z=normalize(cross(uOut,vec3(0.,1.,0.))+vec3(1e-5)),v=cross(z,uOut),w=normalize(spine(.97)-uTo);
    float back=.1+.34*dice(i+7.); vec3 root=uTo+w*back,foot=uTo+(z*cos(a)+v*sin(a))*l+uOut*.012;
    foot-=(w-uOut*dot(w,uOut))*l*.5;
    vec3 mid=mix(root,foot,.55)-(.05+.05*dice(i+3.))*w; float u=t; q=mix(mix(root,mid,u),mix(mid,foot,u),u);
    ahead=normalize(mix(mid-root,foot-mid,u)+vec3(1e-5)); lay=.004; turn=c; r=.0052*(1.-.45*u)+.012*smoothstep(.86,1.,u)*step(.04,l); if(l<.02)r=0.;
    vRope=vec3(t*l*2.,position.y,c);
  }
  vec3 a=normalize(cross(ahead,vec3(.13,.31,.94))),b=cross(ahead,a);
  // It gives under his weight. Never thinner than the eye can hold, and gone at the end of its time.
  float far=distance(uEye,q),fat=max(1.,far*uThin/.0105)*(1.-.24*uLoad)*(1.-smoothstep(5.6,7.,uGone));
  if(c>2.5)fat=min(fat,2.2);
  n=a*cos(k)+b*sin(k); p=q+(a*cos(turn)+b*sin(turn))*lay*min(fat,3.5)+n*r*fat;
}
`,y=new s;function b(e){let t=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`void main() {`,v+`void main() {
 vec3 ropeP,ropeN; rope(ropeP,ropeN);`).replace(`#include <begin_vertex>`,`vec3 transformed=ropeP;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=ropeN;`)},r=new l({color:0xcfc8b8,roughness:.96,metalness:0,envMapIntensity:.9}),i=new u({depthPacking:n});return r.onBeforeCompile=e=>{t(e),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec3 vRope;
void main() {`).replace(`#include <color_fragment>`,`#include <color_fragment>
  // Single hairs run around each cord. Far away they are one tone.
  float hair=vRope.x*95.+vRope.y*6.28318, seen=1.-smoothstep(.4,2.2,fwidth(hair));
  float weave=.5+.5*sin(hair)*.7+.5*sin(hair*3.1+vRope.z*2.)*.3;
  diffuseColor.rgb*=mix(.86,.62+.46*weave,seen)*(.94+.08*sin(vRope.x*2.7+vRope.z*2.));`)},r.customProgramCacheKey=()=>`yarn`,i.onBeforeCompile=t,i.customProgramCacheKey=()=>`yarn`,{m:r,deep:i}}var x=()=>({uMouth:{value:new s},uSplit:{value:new s},uFrom:{value:new s},uNear:{value:0},uTo:{value:new s},uKnee:{value:new s},uOut:{value:new s(0,0,1)},uEye:{value:y},uFold:{value:0},uSpan:{value:1},uAge:{value:0},uSlack:{value:0},uShown:{value:1},uGone:{value:0},uThin:{value:6e-4},uLoad:{value:0},uSeed:{value:0},uFloor:{value:-1e4},uGrip:{value:1}}),S=new s,C=new s,w=[1,-1].map(e=>new s(.067*e,-.243,0)),T=new s(0,0,.0142),E=new s(0,-.09,.012),D=class{group=new o;strands=[];knots=[];use=[0,1];three=!1;constructor(){let e=_();for(let n=0;n<10;n++){let r=x(),{m:i,deep:o}=b(r),s=new a(e,i);s.customDepthMaterial=o,s.castShadow=!0,s.frustumCulled=!1,s.visible=!1,t(s,!0,!1),this.group.add(s),(n<7?this.strands:this.knots).push({mesh:s,u:r,gone:-1,on:!1,shot:!1,loose:!1})}}between(e){this.knots.forEach((t,n)=>{let r=e[n];if(t.mesh.visible=!!r,!r)return;let{u:i}=t,a=r.b?.p??r.to;i.uFrom.value.set(r.a.p.x,r.a.p.y,r.a.p.z),i.uMouth.value.copy(i.uFrom.value),i.uKnee.value.copy(i.uFrom.value),i.uTo.value.set(a.x,a.y,a.z),i.uSpan.value=Math.max(.05,i.uFrom.value.distanceTo(i.uTo.value)),i.uAge.value=r.t,i.uShown.value=1,i.uSlack.value=0,i.uGone.value=0,i.uNear.value=0,i.uGrip.value=r.grip??1})}held=!1;next(e){let t=-1;return this.strands.forEach((n,r)=>{n.on||r===e||(t<0||(n.gone<0?99:n.gone)>(this.strands[t].gone<0?99:this.strands[t].gone))&&(t=r)}),t}update(t,n,r,a,o=0){let{strands:s,use:c}=this;y.copy(r.position),t.lines.forEach((r,o)=>{let l=s[c[o]],u=r.state!==`off`;if(l.on&&(!u||r.state===`shot`&&!l.shot)&&(l.on=!1,l.gone=l.shot||l.loose?-1:0,l.u.uFrom.value.copy(S.copy(E).applyMatrix4(n.joints[o?`hand_R`:`hand_L`].matrixWorld)),l.u.uSpan.value=S.distanceTo(l.u.uTo.value),l.u.uFloor.value=t.p.y-1-t.gap,c[o]=this.next(c[1-o]),l=s[c[o]]),!u)return;let{u:d}=l;l.on||(d.uSeed.value=(t.seed*91.7+o*.37)%1),l.on=!0,l.gone=-1,l.shot=r.state===`shot`,l.loose=!!r.loose||this.held;let f=n.joints[o?`forearm_R`:`forearm_L`].matrixWorld,p=d.uMouth.value.copy(w[o]).applyMatrix4(f);d.uSplit.value.set(0,0,0),this.three&&d.uSplit.value.copy(T).transformDirection(f).multiplyScalar(T.z),S.copy(p),l.shot||S.lerp(C.copy(E).applyMatrix4(n.joints[o?`hand_R`:`hand_L`].matrixWorld),e(0,.08,r.age));let m=d.uNear.value=S.distanceTo(p);if(C.set(r.at.x,r.at.y,r.at.z),d.uFrom.value.copy(S),d.uTo.value.copy(C),d.uOut.value.set(r.out.x,r.out.y,r.out.z),d.uSpan.value=m+S.distanceTo(C),d.uFold.value=0,r.bend){let e=d.uKnee.value.set(r.bend.x,r.bend.y,r.bend.z),t=S.distanceTo(e),n=e.distanceTo(C);d.uSpan.value=m+t+n,d.uFold.value=t/(t+n)}else d.uKnee.value.copy(S);d.uAge.value=r.age,d.uShown.value=l.shot?i(r.age/(r.age+r.left||.01)):1,d.uSlack.value=l.shot?.5:.5*e(.1,0,r.age)**2;let h=Math.hypot(t.v.x,t.v.y,t.v.z),g=l.shot?0:t.mode===`wall`?.25:e(10,42,h);d.uLoad.value+=(g-d.uLoad.value)*(1-Math.exp(-a*10)),d.uGone.value=0});let l=2*Math.tan(r.fov*Math.PI/360)/1080;for(let e of this.knots)e.u.uThin.value=.92*l;for(let e of s)!e.on&&e.gone>=0&&(e.gone+=a,e.u.uGone.value=Math.max(1e-4,e.gone),e.u.uLoad.value*=Math.exp(-a*8),e.gone>=g&&(e.gone=-1)),e.u.uThin.value=.92*l,e.mesh.visible=e.on||e.gone>=0}static mouth(e,t,n){let r=t>0?0:1;return n.copy(w[r]).applyMatrix4(e.joints[r?`forearm_R`:`forearm_L`].matrixWorld)}};export{D as Cables,E as fist};