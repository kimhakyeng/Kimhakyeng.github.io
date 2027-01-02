/* 첫 화면 3D 공장 원본. 고친 뒤 묶어서 js/factory3d.js로 만든다.
   npm i three@0.170.0 esbuild
   npx esbuild js/src/factory3d.src.js --bundle --minify --format=iife --outfile=js/factory3d.js */
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

(function(){
const root=document.getElementById('top'),canvas=document.getElementById('stageGL');
if(!root||!canvas)return;
const caps=[...root.querySelectorAll('.cap3')],dots=[...root.querySelectorAll('.rail3 button')],hero=root.querySelector('.hero');
const N=7,GAP=36,still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=Math.min(innerWidth,innerHeight)<700;
const PI=Math.PI,TAU=PI*2;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=x=>(x=clamp(x),x*x*(3-2*x)),fract=x=>x-Math.floor(x),rnd=x=>fract(Math.sin(x*127.1+3.7)*43758.5453);
let gl;
try{gl=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})}catch{root.classList.add('nogl');return}
gl.outputColorSpace=THREE.SRGBColorSpace;gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.12;
gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;
const NIGHT=0x0c150e,LIME=0xd3dd5d,LEAF=0x8fd16a,RED=0xff8a4c;
const scene=new THREE.Scene();scene.background=new THREE.Color(NIGHT);scene.fog=new THREE.Fog(NIGHT,24,58);

/* ── 반사용 조명 환경: 공장 천장의 긴 등 ── */
{const e=new THREE.Scene(),b=new THREE.BoxGeometry(),add=(c,x,y,z,w,h,d)=>{const m=new THREE.Mesh(b,new THREE.MeshBasicMaterial({color:c}));m.material.side=THREE.DoubleSide;m.position.set(x,y,z);m.scale.set(w,h,d);e.add(m)};
 const c=(r,g,bl)=>new THREE.Color(r,g,bl);
 add(c(.045,.06,.05),0,0,0,40,22,40);add(c(.03,.035,.03),0,-9,0,39,.2,39);
 for(let i=-2;i<=2;i++)add(c(9,9.4,8.8),i*6.5,9.5,0,1,.15,26);
 add(c(5,5.3,5),-19,3,4,.2,7,9);add(c(2.4,2.8,1.4),19,1,-6,.2,5,8);add(c(2.2,2.3,2.2),0,4,19.5,16,3,.2);add(c(.5,.6,.5),0,2,-19.5,22,2,.2);
 scene.environment=new THREE.PMREMGenerator(gl).fromScene(e,.015).texture;scene.environmentIntensity=.62}

const cam=new THREE.PerspectiveCamera(36,1,.5,170);
scene.add(new THREE.HemisphereLight(0xdfeee0,0x141c16,.35));
const key=new THREE.DirectionalLight(0xfff4e2,2.3);key.castShadow=true;key.shadow.mapSize.setScalar(small?1024:2048);key.shadow.bias=-.0006;key.shadow.normalBias=.035;key.shadow.radius=3;
Object.assign(key.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:48});scene.add(key,key.target);
const rim=new THREE.PointLight(0xe6efb0,16,30,1.8);scene.add(rim);

/* ── 그려서 만드는 질감 ── */
function paint(w,h,fn,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(!o.data)t.colorSpace=THREE.SRGBColorSpace;if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...o.rep)}t.anisotropy=8;return t}
const grain=(g,w,h,a)=>{const d=g.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const n=(Math.random()-.5)*a;p[i]+=n;p[i+1]+=n;p[i+2]+=n}g.putImageData(d,0,0)};
const blot=(g,w,h,n,r,col)=>{for(let i=0;i<n;i++){const x=rnd(i+r)*w,y=rnd(i*3+r+9)*h,R=r*(.4+rnd(i*7+r));for(const X of[x-w,x,x+w])for(const Y of[y-h,y,y+h]){if(X+R<0||X-R>w||Y+R<0||Y-R>h)continue;const q=g.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,col(i));q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(X-R,Y-R,R*2,R*2)}}};
const brushed=paint(256,256,(g,w,h)=>{g.fillStyle='#8c8c8c';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(${rnd(i)>.5?255:0},${rnd(i)>.5?255:0},${rnd(i)>.5?255:0},${.03+rnd(i+5)*.09})`;g.fillRect(0,rnd(i+2)*h,w,.6+rnd(i+3)*1.4)}},{data:1,rep:[1,1]});
const ringed=paint(64,256,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<256;i+=2){g.fillStyle=`rgba(255,255,255,${.1+rnd(i)*.25})`;g.fillRect(0,i,w,1)}},{data:1,rep:[1,1]});
const powder=paint(256,256,(g,w,h)=>{g.fillStyle='#9a9a9a';g.fillRect(0,0,w,h);blot(g,w,h,26,60,i=>i%2?'rgba(255,255,255,.12)':'rgba(0,0,0,.14)');grain(g,w,h,46)},{data:1,rep:[2,2]});
const hazard=paint(128,32,(g,w,h)=>{g.fillStyle='#e0b322';g.fillRect(0,0,w,h);g.fillStyle='#16181a';for(let x=-32;x<w;x+=32){g.beginPath();g.moveTo(x,h);g.lineTo(x+16,h);g.lineTo(x+48,0);g.lineTo(x+32,0);g.fill()}grain(g,w,h,22)},{rep:[1,1]});
const FL=20;
const floorMap=paint(1024,1024,(g,w,h)=>{g.fillStyle='#4a524c';g.fillRect(0,0,w,h);blot(g,w,h,60,190,i=>i%2?'rgba(120,132,122,.16)':'rgba(16,22,18,.2)');blot(g,w,h,40,34,()=>'rgba(14,18,15,.22)');
 g.lineWidth=7;for(let i=0;i<9;i++){g.strokeStyle=`rgba(18,20,18,${.06+rnd(i)*.07})`;g.beginPath();g.moveTo(-20,rnd(i+4)*h);g.bezierCurveTo(w*.3,rnd(i+5)*h,w*.7,rnd(i+6)*h,w+20,rnd(i+7)*h);g.stroke()}
 g.fillStyle='#1c211d';g.fillRect(0,0,w,3);g.fillRect(0,h/2,w,3);g.fillRect(0,0,3,h);g.fillRect(w/2,0,3,h);grain(g,w,h,24)},{rep:[440/FL,70/FL]});
const floorRough=paint(512,512,(g,w,h)=>{g.fillStyle='#6a6a6a';g.fillRect(0,0,w,h);blot(g,w,h,60,90,i=>i%2?'rgba(255,255,255,.2)':'rgba(0,0,0,.3)');grain(g,w,h,20)},{data:1,rep:[440/FL,70/FL]});

/* ── 재질 ── */
const std=(color,roughness=.5,metalness=0,o={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...o});
const glow=(color,opacity=1)=>new THREE.MeshBasicMaterial({color,transparent:opacity<1,opacity,toneMapped:false,depthWrite:opacity>=1});
const coat=(c,r=.62)=>std(c,r,0,{roughnessMap:powder,bumpMap:powder,bumpScale:.25});
const ivory=coat(0xc9cfc4,.62),green=coat(0x2f5a3e,.6),dark=coat(0x2b312d,.72),black=std(0x121514,.55),rubber=std(0x151716,.9),
 steel=std(0xc9cdcf,.52,1,{roughnessMap:brushed}),chrome=std(0xe4e7e8,.14,1),turned=std(0xd7dadb,.5,1,{roughnessMap:ringed,bumpMap:ringed,bumpScale:.35}),
 alu=std(0xb4babb,.66,1,{roughnessMap:brushed}),cast=std(0x6f7674,.78,.55,{roughnessMap:powder,bumpMap:powder,bumpScale:.8}),
 gold=std(0xe2b04a,.28,1),brass=std(0xc99a4a,.35,1),orange=coat(0xc8571d,.5),blue=coat(0x2a4f7c,.55),chip=std(0x17191b,.5,.05),
 glass=new THREE.MeshPhysicalMaterial({color:0xb9d0c6,roughness:.05,metalness:0,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false});
const haz=std(0xffffff,.6,0,{map:hazard});

/* ── 도형 도우미 ── */
const V=(x,y,z)=>new THREE.Vector3(x,y,z),col=new THREE.Color(),tmp=new THREE.Object3D();
const shade=m=>{if(!m.material.transparent&&!m.material.isMeshBasicMaterial)m.castShadow=true;m.receiveShadow=!m.material.isMeshBasicMaterial;return m};
function mesh(p,geo,mat,x=0,y=0,z=0){const m=shade(new THREE.Mesh(geo,mat));m.position.set(x,y,z);p.add(m);return m}
const dyn=m=>(m.userData.dyn=true,m);
const box=(p,w,h,d,mat,x,y,z,r=.06)=>mesh(p,r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w*.45,h*.45,d*.45)):new THREE.BoxGeometry(w,h,d),mat,x,y,z);
function spin(p,pts,mat,x,y,z,axis='y',seg=56){const m=mesh(p,new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(q[0],q[1])),seg),mat,x,y,z);if(axis==='x')m.rotation.z=-PI/2;if(axis==='z')m.rotation.x=PI/2;return m}
/* 모서리를 깎은 원기둥 */
const cyl=(p,r,h,mat,x,y,z,axis='y',seg=48,c=Math.min(r,h)*.09)=>spin(p,[[0,-h/2],[r-c,-h/2],[r,-h/2+c],[r,h/2-c],[r-c,h/2],[0,h/2]],mat,x,y,z,axis,seg);
function tubeRing(p,ro,ri,h,mat,x,y,z,axis='y',seg=72){const c=Math.min(.03,h*.2);return spin(p,[[ri,-h/2],[ro-c,-h/2],[ro,-h/2+c],[ro,h/2-c],[ro-c,h/2],[ri,h/2],[ri,-h/2]],mat,x,y,z,axis,seg)}
function hose(p,pts,r,mat,seg=40){return mesh(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),seg,r,8),mat)}
function many(p,geo,mat,n){const m=shade(new THREE.InstancedMesh(geo,mat,n));m.frustumCulled=false;p.add(m);return m}
function put(m,i,x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0){tmp.position.set(x,y,z);tmp.scale.set(sx,sy,sz);tmp.rotation.set(rx,ry,rz);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix)}
const boltGeo=new THREE.CylinderGeometry(.06,.06,.06,6);
function bolts(p,list,axis='z',s=1){const m=many(p,boltGeo,steel,list.length);list.forEach((q,i)=>put(m,i,q[0],q[1],q[2],s,s,s,axis==='z'?PI/2:0,0,axis==='x'?PI/2:0))}
const group=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
/* 움직이지 않는 도형을 재질별로 합쳐 그리는 횟수를 줄인다 */
function bake(g){const by=new Map;for(const c of[...g.children]){if(c.isGroup){bake(c);continue}if(!c.isMesh||c.isInstancedMesh||c.userData.dyn||c.children.length||c.material.transparent)continue;if(!by.has(c.material))by.set(c.material,[]);by.get(c.material).push(c)}
 for(const[mat,l]of by){if(l.length<2)continue;const geo=mergeGeometries(l.map(c=>{c.updateMatrix();let q=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(const k of Object.keys(q.attributes))if(!['position','normal','uv'].includes(k))q.deleteAttribute(k);return q.applyMatrix4(c.matrix)}));if(!geo)continue;l.forEach(c=>{g.remove(c);c.geometry.dispose()});g.add(shade(new THREE.Mesh(geo,mat)))}}

const dotTex=paint(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.3,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)},{data:1});
function halo(p,color,s,x,y,z,o=.8){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:dotTex,color,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));m.scale.setScalar(s);m.position.set(x,y,z);p.add(m);return m}
function label(p,text,x,y,z,s=1,color='#eef5e2'){const c=document.createElement('canvas'),g=c.getContext('2d'),f='700 44px Pretendard,"Malgun Gothic","Noto Sans CJK KR",sans-serif';g.font=f;const w=Math.ceil(g.measureText(text).width)+48;c.width=w;c.height=76;g.font=f;g.fillStyle='rgba(12,21,14,.86)';g.beginPath();g.roundRect(2,2,w-4,72,18);g.fill();g.strokeStyle='rgba(211,221,93,.5)';g.lineWidth=2;g.stroke();g.fillStyle=color;g.textBaseline='middle';g.fillText(text,24,40);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false}));m.scale.set(w/76*.62*s,.62*s,1);m.position.set(x,y,z);m.renderOrder=9;p.add(m);return m}
/* 화면이 켜진 모니터 */
function screen(p,w,h,tex,x,y,z,ry=0,rx=0){const g=group(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');box(g,w+.14,h+.14,.1,black,0,0,-.06,.04);const s=mesh(g,new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.001);return{g,s}}
function beacon(p,x,y,z,on){cyl(p,.05,.5,alu,x,y+.25,z);[[0xff5b3a,0],[0xffc23a,1],[0x6fe06a,2]].forEach(([c,i])=>{const lit=i===on;cyl(p,.12,.2,lit?glow(c):std(c,.35,0,{transparent:true,opacity:.55}),x,y+.6+(2-i)*.22,z);if(lit)halo(p,c,1.1,x,y+.6+(2-i)*.22,z,.5)});cyl(p,.13,.05,black,x,y+1.16,z)}
const ui=(g,w,h,t)=>{g.fillStyle='#0d1712';g.fillRect(0,0,w,h);g.fillStyle='#1d3326';g.fillRect(0,0,w,h*.13);g.fillStyle='#d3dd5d';g.font=`700 ${h*.075}px sans-serif`;g.textBaseline='middle';g.fillText(t,w*.03,h*.07);g.fillStyle='#8fd16a';g.beginPath();g.arc(w*.95,h*.065,h*.022,0,7);g.fill()};

/* ── 웨이퍼: 격자 무늬와 빛의 회절 ── */
const waferTex=new Map;
function wafer(p,R,step,ky=0){
 const pos=[],n=Math.floor(R/step);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const x=i*step,z=j*step;if(Math.hypot(Math.abs(x)+step/2,Math.abs(z)+step/2)<R*.97)pos.push([x,z])}
 const S=1024,k=S/(2*R);
 const map=paint(S,S,g=>{g.fillStyle='#4c5258';g.fillRect(0,0,S,S);const d=step*k*.93;pos.forEach(([x,z])=>{const X=(x+R)*k-d/2,Y=(z+R)*k-d/2;g.fillStyle='#8b919b';g.fillRect(X,Y,d,d);
  const a=d*.06,b=d*.4;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const bx=X+a+i*(b+a*1.4),by=Y+a+j*(b+a*1.4);g.fillStyle='#5f6772';g.fillRect(bx,by,b,b);g.fillStyle='rgba(178,186,196,.5)';for(let q=0;q<b;q+=3)g.fillRect(bx,by+q,b,1)}
  g.fillStyle='#d9c79a';for(let q=0;q<7;q++)g.fillRect(X+a+q*d*.125,Y+d*.475,d*.05,d*.05)})});
 const m=std(0xffffff,.24,1,{map,envMapIntensity:.55});
 m.onBeforeCompile=s=>{s.uniforms.uSpin={value:1};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTx;varying vec3 vTz;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTx=normalize(normalMatrix*vec3(1.,0.,0.));vTz=normalize(normalMatrix*vec3(0.,0.,1.));');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vTx;varying vec3 vTz;
vec3 bmp(vec3 x,vec3 y){vec3 v=1.-x*x;return clamp(v-y,0.,1.);}
vec3 spec(float w){float x=clamp((w-400.)/300.,0.,1.);if(w<390.||w>710.)return vec3(0.);return bmp(vec3(3.545,2.865,2.429)*(x-vec3(.696,.495,.283)),vec3(.023,.15,.241))+bmp(vec3(3.903,3.211,3.966)*(x-vec3(.117,.867,.66)),vec3(.065,.02,.02))*.5;}
vec3 grate(vec3 L,vec3 Vw){vec3 h=L+Vw;float u=abs(dot(h,vTx)),v=abs(dot(h,vTz));vec3 c=vec3(0.);for(int i=1;i<4;i++){float f=float(i);c+=spec(u*1150./f)*exp(-v*v*5.)+spec(v*1150./f)*exp(-u*u*5.);}return c;}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec3 Vw=normalize(vViewPosition);vec3 P=-vViewPosition;vec3 O=(modelO).xyz;vec3 g=vec3(0.);
g+=grate(normalize(O+(viewMatrix*vec4(-5.,9.,7.,0.)).xyz-P),Vw);g+=grate(normalize(O+(viewMatrix*vec4(8.,7.,1.,0.)).xyz-P),Vw)*.7;g+=grate(normalize(O+(viewMatrix*vec4(0.,12.,-5.,0.)).xyz-P),Vw)*.6;
g=max(mix(vec3(dot(g,vec3(.33))),g,1.7),0.);totalEmissiveRadiance+=g*.34*smoothstep(.09,.2,diffuseColor.g);}`).replace('varying vec3 vTx;varying vec3 vTz;\nvec3 bmp','varying vec3 vTx;varying vec3 vTz;varying vec4 modelO;\nvec3 bmp');
  s.vertexShader=s.vertexShader.replace('varying vec3 vTz;','varying vec3 vTz;varying vec4 modelO;').replace('vTx=normalize','modelO=modelViewMatrix*vec4(0.,0.,0.,1.);vTx=normalize')};
 const w=group(p),body=group(w);tubeRing(body,R,R*.96,.07,chrome,0,0,0,'y',128);
 const back=new THREE.CircleGeometry(R*.985,128);back.rotateX(PI/2);mesh(body,back,std(0x70777c,.35,1),0,-.03,0);
 const top=new THREE.CircleGeometry(R*.985,128);top.rotateX(-PI/2);dyn(mesh(body,top,m,0,.037,0));
 return{w,body,pos}}

/* ── 공장 건물 ── */
const floorGeo=new THREE.PlaneGeometry(440,70);floorGeo.rotateX(-PI/2);
mesh(scene,floorGeo,std(0xffffff,.75,0,{map:floorMap,roughnessMap:floorRough,bumpMap:floorRough,bumpScale:.4,envMapIntensity:.8}),GAP*3,0,5);
{const b=group(scene),wall=paint(256,256,(g,w,h)=>{for(let x=0;x<w;x+=32){const q=g.createLinearGradient(x,0,x+32,0);q.addColorStop(0,'#39443c');q.addColorStop(.35,'#556058');q.addColorStop(.5,'#2a332d');q.addColorStop(1,'#39443c');g.fillStyle=q;g.fillRect(x,0,32,h)}blot(g,w,h,20,50,()=>'rgba(0,0,0,.18)');grain(g,w,h,14)},{rep:[90,3]});
 mesh(b,new THREE.PlaneGeometry(440,22),std(0xffffff,.8,.1,{map:wall}),GAP*3,11,-17).castShadow=false;
 box(b,440,1.1,.2,green,GAP*3,.55,-16.8,0);
 const col1=many(b,new THREE.BoxGeometry(.9,18,.16),cast,52),web=many(b,new THREE.BoxGeometry(.16,18,.8),cast,26),beam=many(b,new THREE.BoxGeometry(.35,.5,34),cast,26),lamp=many(b,new THREE.BoxGeometry(5.2,.12,.5),glow(0xf2f7ea),40),hz=many(b,new THREE.BoxGeometry(1,1.3,1),haz,26);
 for(let i=0;i<26;i++){const x=-45+i*12.1;put(col1,i*2,x,9,-15.4);put(col1,i*2+1,x,9,-14.6);put(web,i,x,9,-15);put(beam,i,x,14.4,-1);put(hz,i,x,.65,-15)}
 for(let i=0;i<40;i++)put(lamp,i,-40+i*7.6,13.6,i%2?-11:-5.5);
 cyl(b,.3,440,alu,GAP*3,11.2,-15.6,'x',16,0);cyl(b,.18,440,orange,GAP*3,10.3,-15.8,'x',12,0);bake(b)}
/* 바닥 유도선을 따라 흐르는 빛 */
const gp=[];for(let i=-1;i<=N;i++)gp.push(V(i*GAP-GAP/2,.02,5.4+(i&1?1.4:-.4)),V(i*GAP,.02,5.2));
const guide=new THREE.CatmullRomCurve3(gp);
{const P=guide.getSpacedPoints(600),pos=[],idx=[],nor=[],uv=[];P.forEach((p,i)=>{const q=P[Math.min(i+1,600)],r=P[Math.max(i-1,0)],a=Math.atan2(q.z-r.z,q.x-r.x),s=Math.sin(a)*.11,c=Math.cos(a)*.11;pos.push(p.x-s,.012,p.z+c,p.x+s,.012,p.z-c);nor.push(0,1,0,0,1,0);uv.push(i,0,i,1);if(i<600){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);const t=mesh(scene,g,std(0xb9b23a,.55,0,{side:THREE.DoubleSide}));t.castShadow=false}
const flow=many(scene,new THREE.BoxGeometry(.5,.02,.1),glow(LIME),110);flow.castShadow=false;
{const p=[];for(let i=0;i<500;i++)p.push(-20+rnd(i)*GAP*N,.3+rnd(i+900)*12,-12+rnd(i+1800)*22);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xdde6d0,size:.035,transparent:true,opacity:.35,depthWrite:false})))}

const st=[],run=[];for(let i=0;i<N;i++){st.push(group(scene,i*GAP));}

/* 0. 웨이퍼 */
{const s=st[0],w=wafer(s,4.3,.52);w.w.position.y=4.6;
 const mk=(r,t,c,o)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,180),glow(c,o));m.position.y=4.6;s.add(m);return m},a=mk(5.3,.012,LIME,.55),b=mk(6,.009,LEAF,.35),d=many(s,new THREE.SphereGeometry(.055,12,10),glow(LIME),22);d.castShadow=false;
 run[0]=t=>{w.w.rotation.set(1.02+Math.sin(t*.4)*.09,Math.sin(t*.27)*.12,.34);w.body.rotation.y=t*.12;a.rotation.set(1.02+.1*Math.sin(t*.3),.3,0);b.rotation.set(1.25,-.35+.1*Math.cos(t*.27),0);
  for(let i=0;i<22;i++){const q=i/22*TAU+t*(i%2?.22:-.15),r=i%2?5.3:6,v=V(Math.cos(q)*r,Math.sin(q)*r,0).applyEuler((i%2?a:b).rotation);put(d,i,v.x,v.y+4.6,v.z,.6+rnd(i))}d.instanceMatrix.needsUpdate=true}}

/* 1. CNC 선반 */
{const s=st[1];
 box(s,11.4,1.25,4.4,ivory,0,.8,-.2,.14);box(s,11.1,.24,4,black,0,.12,-.2,.05);box(s,11.42,.22,4.42,green,0,1.2,-.2,.05);
 box(s,10.6,.5,3.1,cast,.2,1.65,-.2,.08);
 for(const z of[-1.15,.75]){box(s,7.4,.2,.3,steel,1.3,2,z,.03);bolts(s,Array.from({length:12},(_,i)=>[-2+i*.6,2.1,z]),'y',.7)}
 /* 주축대 */
 box(s,2.7,3.5,3.5,ivory,-4.1,3.35,-.2,.22);box(s,.12,2.7,2.7,green,-2.74,3.4,0,.05);box(s,1.7,.06,2.2,black,-4.2,5.12,-.2,.02);for(let i=0;i<7;i++)box(s,1.4,.05,.1,dark,-4.2,5.16,-1+i*.28,.01);
 bolts(s,[[-2.68,2.3,-1.1],[-2.68,2.3,1.1],[-2.68,4.5,-1.1],[-2.68,4.5,1.1]],'x',1.3);
 /* 뒤쪽 비산 방지판 */
 box(s,8.6,4.2,.1,alu,1.2,4,-2.35,.02);for(let i=0;i<4;i++)box(s,.1,4.2,.16,dark,-2.6+i*2.5,4,-2.28,.02);box(s,8.8,.28,1,ivory,1.2,6.2,-1.95,.08);
 box(s,5.6,.08,.24,glow(0xfafff2),1.1,6.03,-1.75,.02);halo(s,0xf2ffe6,5,1.1,5.9,-1.5,.16);
 /* 척과 소재 */
 const sp=group(s,-2.55,3.4,0);
 spin(sp,[[0,-.1],[.85,-.1],[.9,.0],[1.3,.1],[1.34,.16],[1.34,.72],[1.28,.8],[.46,.8],[.42,.7],[0,.7]],turned,0,0,0,'x',72);
 for(let i=0;i<3;i++){const g=group(sp);g.rotation.x=i*TAU/3;box(g,.34,.84,.46,steel,.94,.86,0,.03);box(g,.34,.5,.42,steel,1.22,.86,0,.03);box(g,.3,.24,.38,steel,1.48,.77,0,.02);bolts(g,[[1.12,1.14,0],[1.4,.98,0]],'x',1)}
 bolts(sp,Array.from({length:6},(_,i)=>[.8,Math.cos(i*TAU/6+.5)*.66,Math.sin(i*TAU/6+.5)*.66]),'x',1);
 const raw=dyn(cyl(sp,.62,1,cast,0,0,0,'x',56,0)),cut=dyn(cyl(sp,.4,1,turned,0,0,0,'x',56,0)),face=dyn(tubeRing(sp,.62,.4,.04,chrome,0,0,0,'x'));
 /* 심압대 */
 box(s,1.7,.5,2.5,cast,4.3,2.3,-.2,.08);box(s,1.6,1.7,1.7,ivory,4.35,3.3,-.05,.24);cyl(s,.42,1,chrome,3.2,3.4,0,'x');cyl(s,.55,.24,turned,3.5,3.4,0,'x');spin(s,[[0,-.35],[.34,-.35],[.34,-.05],[.05,.42],[0,.44]],chrome,2.5,3.4,0).rotation.z=PI/2;
 cyl(s,.5,.1,black,5.24,3.4,0,'x');tubeRing(s,.5,.42,.1,chrome,5.36,3.4,0,'x');
 /* 공구대: 뒤쪽 위에서 비스듬히 물린다 */
 const tr=group(s),T=group(tr,0,5.02,-1.62);
 box(tr,1.2,1.5,.9,ivory,.95,4.6,-1.75,.12);box(tr,1.5,.5,1.1,cast,.9,3.7,-1.75,.06);
 spin(T,[[0,-.3],[1.02,-.3],[1.1,-.22],[1.1,.22],[1.02,.3],[.3,.3],[.26,.36],[0,.36]],steel,.05,0,0,'x',12);cyl(T,.3,.16,chrome,-.33,0,0,'x');
 const tip=PI*.75;for(let i=0;i<8;i++){const g=group(T);g.rotation.x=tip+i*TAU/8;box(g,.42,.42,.46,cast,0,1.18,0,.04);if(i%2){cyl(g,.1,.66,chrome,0,1.55,0)}else{box(g,.2,.62,.22,black,0,1.5,0,.02);const q=box(g,.18,.16,.06,gold,0,1.78,.12,.01);q.rotation.z=.78}bolts(g,[[-.12,1.2,.25],[.12,1.2,.25]],'z',.8)}
 /* 절삭유 관절 호스 */
 const hz=[V(.5,5.4,-1.3),V(.45,5.3,-.5),V(.3,4.9,.25),V(.1,4.3,.3)],hc=new THREE.CatmullRomCurve3(hz),lk=many(tr,new THREE.SphereGeometry(.085,12,8),blue,17);for(let i=0;i<17;i++){const p=hc.getPoint(i/17);put(lk,i,p.x,p.y,p.z)}
 const nz=spin(tr,[[0,-.12],[.09,-.12],[.03,.16],[0,.16]],orange,.08,4.16,.28);nz.rotation.x=PI;
 const jet=dyn(mesh(tr,new THREE.CylinderGeometry(.022,.05,.5,8),std(0xdff3ea,.05,0,{transparent:true,opacity:.45}),.04,3.95,.15));jet.rotation.x=.45;
 const sg=halo(tr,0xffc27b,1,0,3.72,-.28,.6);
 /* 조작반 */
 const nc=paint(512,384,(g,w,h)=>{ui(g,w,h,'AUTO   O0010');g.font='600 26px monospace';g.fillStyle='#cfe7c4';['N10 G50 S2000','N20 G96 S180 M03','N30 G00 X62. Z5.','N40 G71 U2. R1.','N50 G01 X40. F0.2','N60 Z-85.'].forEach((t,i)=>{if(i===4){g.fillStyle='#2c4d34';g.fillRect(8,62+i*36,300,34);g.fillStyle='#f0ffd0'}g.fillText(t,16,80+i*36);g.fillStyle='#cfe7c4'});g.fillStyle='#d3dd5d';g.font='700 34px monospace';['X  40.012','Z -32.450','S   1432'].forEach((t,i)=>g.fillText(t,322,96+i*54));g.fillStyle='#24402c';g.fillRect(0,h-76,w,76);g.fillStyle='#8fd16a';g.fillRect(14,h-50,w*.62,18)});
 const pn=group(s,4.75,4.55,1.75);pn.rotation.y=.12;box(pn,1.7,2.3,.34,ivory,0,0,0,.08);screen(pn,1.36,1,nc,0,.5,.19);const kb=many(pn,new RoundedBoxGeometry(.13,.13,.06,2,.02),dark,24);for(let i=0;i<24;i++)put(kb,i,-.56+(i%8)*.16,-.28-Math.floor(i/8)*.17,.19);cyl(pn,.14,.14,std(0xc22a1c,.35),.5,-.9,.24,'z');cyl(pn,.15,.1,steel,-.45,-.9,.22,'z');box(s,.2,.2,2.6,alu,4.9,5.75,.5,.04);box(s,.2,.5,.2,alu,4.85,5.75,1.7,.04);beacon(s,-4.9,5.1,-1.2,2);
 const ch=many(s,new THREE.TorusGeometry(.09,.02,5,9,4.4),std(0xd9dcdd,.22,1,{side:THREE.DoubleSide}),80),pile=many(s,new THREE.TorusGeometry(.1,.018,4,8,4.6),std(0xb9bdbf,.3,1),260);for(let i=0;i<260;i++){const a=rnd(i)*TAU,r=Math.sqrt(rnd(i+50));put(pile,i,.4+Math.cos(a)*r*2.3,2+rnd(i+20)*.18*(1.3-r),.0+Math.sin(a)*r*.75,1,1,1,rnd(i+1)*6,rnd(i+2)*6,rnd(i+3)*6)}
 run[1]=t=>{const q=fract(t/9),f=q<.86?q/.86:1-(q-.86)/.14,x=mix(2,-.55,f),on=q<.86,E=4.6,L=x+2.55;sp.rotation.x=t*13;raw.scale.y=Math.max(.01,L-1.1);raw.position.x=1.1+(L-1.1)/2;cut.scale.y=Math.max(.01,E-L);cut.position.x=(E+L)/2;face.position.x=L;
  tr.position.set(x,on?0:.5,on?0:-.5);T.rotation.x=0;jet.visible=on;sg.material.opacity=on?.3+.2*Math.sin(t*41):0;
  for(let i=0;i<80;i++){const p=fract(t*.9+i/80),v=.7+rnd(i)*1.3;put(ch,i,x+(rnd(i+9)-.35)*p*2,3.72+v*p-3.6*p*p,-.25+p*(.5+rnd(i+30)*1.5),on?1-p*.35:0,undefined,undefined,p*9+i,p*7,i)}ch.instanceMatrix.needsUpdate=true}}

/* 2. SMT 라인 */
{const s=st[2];
 for(const z of[-1.25,1.25]){box(s,15,.5,.22,alu,0,1.3,z,.04);box(s,15,.07,.05,black,0,1.34,z*1.1,.01);box(s,15,.1,.1,steel,0,1.58,z*.97,.02);box(s,15,.05,.12,rubber,0,1.54,z*.88,.02)}
 for(let i=0;i<5;i++)for(const z of[-1.2,1.2]){const x=-6.9+i*3;box(s,.26,1.1,.26,alu,x,.6,z,.03);cyl(s,.2,.1,black,x,.06,z)}
 for(let i=0;i<5;i++)box(s,.2,.2,2.4,alu,-6.9+i*3,.5,0,.03);box(s,9.6,.9,2,ivory,-1.9,.75,-.0,.1);
 const rl=many(s,new THREE.CylinderGeometry(.07,.07,2.3,16),chrome,30);for(let i=0;i<30;i++)put(rl,i,-7.2+i*.5,1.42,0,1,1,1,PI/2);
 const pcb=paint(1024,256,(g,w,h)=>{g.fillStyle='#14512f';g.fillRect(0,0,w,h);g.strokeStyle='rgba(60,150,92,.55)';g.lineWidth=2;for(let i=0;i<150;i++){let x=rnd(i)*w,y=rnd(i+300)*h*.8;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){const d=20+rnd(i*5+k)*60;if(k%2)y+=rnd(i+k)>.5?d*.5:-d*.5;else x+=rnd(i+k*3)>.5?d:-d;g.lineTo(x,y)}g.stroke()}g.fillStyle='#c9b36a';for(let i=0;i<260;i++){g.beginPath();g.arc(rnd(i+70)*w,rnd(i+80)*h*.82,1.8,0,7);g.fill()}g.strokeStyle='rgba(230,240,230,.75)';g.lineWidth=2;for(let i=0;i<8;i++)g.strokeRect(w*.083+i*w*.119-46,h*.1,92,h*.5);g.fillStyle='rgba(235,245,235,.85)';g.font='600 15px sans-serif';for(let i=0;i<8;i++)g.fillText('U'+(i+1),w*.083+i*w*.119-42,h*.68);grain(g,w,h,10)});
 const pcbM=std(0xffffff,.42,.05,{map:pcb}),pcbE=std(0x0f3a22,.5),mk=paint(256,320,(g,w,h)=>{g.fillStyle='#1b1d1f';g.fillRect(0,0,w,h);g.fillStyle='#9a9f9f';g.font='600 34px monospace';g.textAlign='center';['DRAM','16Gb x8','2618 KR'].forEach((t,i)=>g.fillText(t,w/2,120+i*44));g.beginPath();g.arc(34,34,10,0,7);g.fillStyle='#34383a';g.fill();grain(g,w,h,14)}),mkM=std(0xffffff,.55,.05,{map:mk});
 const dimm=()=>{const g=group(s);box(g,6.6,.1,1.75,pcbE,0,0,0,.02);const top=new THREE.PlaneGeometry(6.58,1.73);top.rotateX(-PI/2);mesh(g,top,pcbM,0,.053,0);const f=many(g,new THREE.BoxGeometry(.085,.012,.32),gold,56);for(let i=0;i<56;i++)put(f,i,-3.1+i*.112+(i>30?.12:0),.056,.69);const c=[];for(let i=0;i<8;i++){const h=group(g,-2.75+i*.785,.13,-.22);h.userData.dyn=1;box(h,.6,.13,.82,chip,0,0,0,.015);const q=new THREE.PlaneGeometry(.57,.79);q.rotateX(-PI/2);mesh(h,q,mkM,0,.067,0);c.push(h)}
  const k=many(g,new THREE.BoxGeometry(.05,.05,.09),std(0xa98b62,.5),44);for(let i=0;i<44;i++)put(k,i,-3.05+i*.142,.075,.36);const k2=many(g,new THREE.BoxGeometry(.045,.02,.03),steel,88);for(let i=0;i<88;i++)put(k2,i,-3.05+(i>>1)*.142,.075,.36+(i&1?.05:-.05),1,2.2);return{g,c}},A=dimm(),B=dimm();
 /* 리플로우 오븐 */
 box(s,4.2,1.5,3.9,ivory,6.9,.95,0,.14);box(s,4.2,1.5,3.9,ivory,6.9,2.85,0,.3);box(s,4.24,.2,3.94,green,6.9,2.1,-.001,.03);box(s,.3,.66,2.7,black,4.86,1.86,0,.04);
 const mouth=box(s,.05,.42,2.3,glow(RED,.8),4.72,1.84,0,0),mg=halo(s,0xff7a35,4,4.5,1.9,0,.3);
 box(s,1.5,.62,.06,black,6.3,3,1.95,.06);box(s,1.3,.44,.05,glow(0xff9a4d,.55),6.3,3,1.97,.03);for(const x of[5.9,7.6]){cyl(s,.36,1.6,alu,x,4.3,-.7);tubeRing(s,.44,.3,.12,steel,x,3.64,-.7);hose(s,[V(x,5,-.7),V(x,6,-.7),V(x,7,-2),V(x,8.4,-5)],.34,alu)}
 const ov=paint(384,256,(g,w,h)=>{ui(g,w,h,'REFLOW');g.strokeStyle='#ff9a66';g.lineWidth=5;g.beginPath();[[0,.85],[.18,.6],[.45,.52],[.62,.24],[.7,.24],[1,.84]].forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](20+x*(w-40),y*h));g.stroke();g.strokeStyle='#2c4d34';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(20,h*(.15+i*.13));g.lineTo(w-20,h*(.15+i*.13));g.stroke()}});screen(s,1.1,.74,ov,8,3.1,1.98);beacon(s,8.5,3.6,-1,2);
 label(s,'리플로우',6.6,4.55,1.2,1);
 /* 마운터 갠트리 */
 for(const x of[-5,3.7]){box(s,.55,4.6,.6,ivory,x,2.9,-2.2,.08);box(s,.8,.2,.9,dark,x,.6,-2.2,.04)}
 box(s,9.3,.62,.5,ivory,-.6,5.1,-2.2,.07);box(s,8.3,.1,.12,steel,-.6,5.24,-1.92,.02);box(s,8.3,.1,.12,steel,-.6,4.96,-1.92,.02);box(s,8.6,.16,.34,black,-.6,5.5,-2.2,.03);
 const bm=group(s);box(bm,.66,.4,2.9,alu,0,4.55,-.85,.05);box(bm,.1,.1,2.7,steel,.34,4.6,-.85,.02);box(bm,.8,.9,.24,dark,0,4.95,-1.83,.04);
 const hd=group(s);box(hd,1.05,1.15,.85,ivory,0,.72,0,.12);box(hd,1.07,.18,.87,green,0,1.05,0,.03);box(hd,.8,.34,.6,dark,0,.02,0,.05);for(let i=-1;i<2;i++){cyl(hd,.07,.5,chrome,i*.24,-.3,.16);cyl(hd,.045,.28,black,i*.24,-.62,.16)}cyl(hd,.12,.9,chrome,0,-.35,-.08);cyl(hd,.16,.14,rubber,0,-.84,-.08);cyl(hd,.13,.36,black,.42,-.28,-.2);const rg=tubeRing(hd,.17,.1,.04,glow(0xff5a3a),.42,-.48,-.2);hose(hd,[V(-.3,1.3,0),V(-.5,2.1,-.3),V(-.2,2.4,-1.2)],.06,black);
 const hc=box(hd,.6,.13,.82,chip,0,-1,-.08,.015);dyn(hc);const hg=halo(hd,LIME,1.5,0,-1,0,.4);
 /* 릴 공급기 */
 box(s,6.8,1.3,1.1,dark,-1.4,1.55,-3,.08);const reel=[];for(let i=0;i<8;i++){const x=-4.3+i*.84;box(s,.26,.5,1.5,alu,x,2.2,-2.5,.03);box(s,.16,.03,.9,i%2?gold:black,x,2.47,-2.1,0);const g=group(s,x,3.05,-3.1);tubeRing(g,.68,.2,.03,i%3?std(0xdfe3dd,.4):std(0x2b62a0,.4),-.1,0,0,'x',40);tubeRing(g,.68,.2,.03,i%3?std(0xdfe3dd,.4):std(0x2b62a0,.4),.1,0,0,'x',40);tubeRing(g,.56,.2,.16,black,0,0,0,'x',40);for(let k=0;k<3;k++){const h=group(g);h.rotation.x=k*TAU/3;box(h,.04,.3,.16,dark,.11,.42,0,.01)}reel.push(g)}
 run[2]=t=>{const q=fract(t/11)*11,out=ease((q-9)/2),n=clamp(q/1.1,0,8),i=Math.floor(n),f=n-i,done=q>=8.8;A.g.position.set(-.6+out*8,1.68,0);B.g.position.set(-8.6+out*8,1.68,0);
  A.c.forEach((c,k)=>c.visible=k<i||done||k===i&&f>.72);B.c.forEach(c=>c.visible=false);B.g.visible=out>.12;A.g.visible=A.g.position.x<6;
  const fx=k=>-4.3+(k%8)*.84,tx=-3.35+Math.min(i,7)*.785,nx=-3.35+Math.min(i+1,7)*.785,go=ease((f-.12)/.38),bk=ease((f-.82)/.18),x=done?0:mix(mix(fx(i),tx,go),fx(i+1),bk),z=done?-1.6:mix(mix(-2,-.14,go),-2,bk),d=done?0:Math.max(ease((f-.52)/.14)-ease((f-.76)/.1),0);
  hd.position.set(x,3.72-d*.91,z);bm.position.x=x;hc.visible=!done&&f<.72;hg.material.opacity=d*.5;reel.forEach((r,k)=>r.rotation.x=k===i%8?t*1.2:k);mouth.material.opacity=.7+.15*Math.sin(t*3);mg.material.opacity=.22+.2*out+.04*Math.sin(t*5)}}

/* 3. 프로브 카드 */
{const s=st[3];
 box(s,9,1.1,8.2,ivory,0,.68,-.3,.18);box(s,8.7,.2,7.9,black,0,.1,-.3,.04);box(s,9.02,.16,8.22,green,0,1.02,-.3,.04);
 const gr=std(0x3a3f3e,.32,.05,{map:paint(512,512,(g,w,h)=>{g.fillStyle='#7c8280';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=['#4a4f4e','#a9aeac','#2b2f2e','#8b908e'][i%4];g.fillRect(rnd(i)*w,rnd(i+.5)*h,1+rnd(i+2)*3,1+rnd(i+3)*3)}})});box(s,7.6,.36,6.9,gr,0,1.38,-.3,.05);
 for(const x of[-2.9,2.9]){box(s,.34,.16,6.4,steel,x,1.6,-.3,.02)}
 const ck=group(s);box(ck,6.3,.14,1.5,dark,0,-.02,0,.03);cyl(ck,3.18,.3,cast,0,1.72-1.55,0,'y',96);spin(ck,[[0,.14],[3.06,.14],[3.1,.1],[3.1,-.1],[0,-.1]],chrome,0,.34,0,'y',96);ck.position.y=1.55;
 const w=wafer(ck,2.95,.42);w.w.position.y=.53;
 const die=many(ck,new THREE.BoxGeometry(.37,.012,.37),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.3,metalness:.3,transparent:true,opacity:.62,depthWrite:false}),w.pos.length);die.castShadow=false;w.pos.forEach((p,i)=>{put(die,i,p[0],.578,p[1]);die.setColorAt(i,col.setHex(0xffffff))});
 const C=group(s),dk=paint(1024,1024,(g,S)=>{g.fillStyle='#0f4a2c';g.fillRect(0,0,S,S);const c=S/2;g.strokeStyle='rgba(70,160,100,.5)';g.lineWidth=1.6;for(let i=0;i<288;i++){const a=i/288*TAU,b=a+(rnd(i)-.5)*.12,r=150+rnd(i+3)*20;g.beginPath();g.moveTo(c+Math.cos(a)*r,c+Math.sin(a)*r);g.lineTo(c+Math.cos(a)*260,c+Math.sin(a)*260);g.lineTo(c+Math.cos(b)*(330+rnd(i+8)*150),c+Math.sin(b)*(330+rnd(i+8)*150));g.stroke()}g.fillStyle='#d8b45a';for(let r=0;r<5;r++)for(let i=0;i<120;i++){const a=i/120*TAU+r*.02;g.beginPath();g.arc(c+Math.cos(a)*(360+r*27),c+Math.sin(a)*(360+r*27),5.4,0,7);g.fill()}g.strokeStyle='rgba(235,245,235,.7)';g.lineWidth=3;for(const r of[344,488,300]){g.beginPath();g.arc(c,c,r,0,7);g.stroke()}g.fillStyle='rgba(235,245,235,.85)';g.font='700 22px sans-serif';g.fillText('PROBE CARD',c-70,c+286);grain(g,S,S,8)});
 const pm=std(0xffffff,.4,.05,{map:dk});
 const disc=(y,flip)=>{const g=new THREE.RingGeometry(.95,3.27,96);g.rotateX(flip?PI/2:-PI/2);return mesh(C,g,pm,0,y,0)};disc(.115);disc(-.005,1);tubeRing(C,3.3,.95,.11,pcbEdge(),0,.055,0,'y',96);
 function pcbEdge(){return std(0x0c3a22,.5)}
 tubeRing(C,1.95,1.05,.16,alu,0,.2,0,'y',96);tubeRing(C,1.12,.86,.3,turned,0,.12,0,'y',96);bolts(C,Array.from({length:12},(_,i)=>[Math.cos(i*TAU/12)*1.72,.3,Math.sin(i*TAU/12)*1.72]),'y',1.2);
 for(let i=0;i<4;i++){const g=group(C);g.rotation.y=i*PI/2+.4;box(g,.95,.09,.2,alu,2.0,.17,0,.02)}
 const cp=many(C,new THREE.BoxGeometry(.13,.07,.07),std(0xa98b62,.5),72),ic=many(C,new THREE.BoxGeometry(.26,.07,.2),chip,24);for(let i=0;i<72;i++){const a=i/72*TAU;put(cp,i,Math.cos(a)*2.14,.145,Math.sin(a)*2.14,1,1,1,0,-a,0)}for(let i=0;i<24;i++){const a=i/24*TAU+.06;put(ic,i,Math.cos(a)*2.33,.145,Math.sin(a)*2.33,1,1,1,0,-a,0)}
 const pad=many(C,new THREE.CylinderGeometry(.032,.032,.05,10),gold,240);for(let r=0;r<4;r++)for(let i=0;i<60;i++){const a=i/60*TAU;put(pad,r*60+i,Math.cos(a)*(2.45+r*.2),.13,Math.sin(a)*(2.45+r*.2))}
 tubeRing(C,.9,.3,.16,std(0xe7e5dc,.35),0,-.08,0,'y',64);
 const nd=many(C,new THREE.CylinderGeometry(.011,.004,1,6),chrome,72),up=V(0,1,0);for(let i=0;i<72;i++){const a=i/72*TAU,k=(i%18)/17-.5,e=[[.16,k*.32],[-k*.32,.16],[-.16,-k*.32],[k*.32,-.16]][Math.floor(i/18)],A=V(Math.cos(a+.13)*.85,-.12,Math.sin(a+.13)*.85),B=V(e[0],-1.22,e[1]),d=A.clone().sub(B);tmp.position.copy(A).add(B).multiplyScalar(.5);tmp.scale.set(1,d.length(),1);tmp.quaternion.setFromUnitVectors(up,d.normalize());tmp.updateMatrix();nd.setMatrixAt(i,tmp.matrix)}tmp.quaternion.identity();
 C.position.y=3.32;
 /* 카드 홀더와 기둥 */
 for(const a of[-1,1]){box(s,.9,.2,1.7,alu,a*3.72,3.3,-.4,.04);box(s,.5,.16,1,steel,a*3.3,3.44,0,.03);bolts(s,[[a*3.35,3.54,-.3],[a*3.35,3.54,.3]],'y',1.1)}
 for(const x of[-4,4]){box(s,.62,5.4,.72,ivory,x,3.8,-2.9,.1);box(s,.3,.5,2.5,alu,x,3.1,-1.7,.04)}box(s,8.7,.75,1,ivory,0,6.6,-2.9,.14);box(s,8.72,.14,1.02,green,0,6.35,-2.9,.03);
 cyl(s,.3,1.5,black,0,6,-1.9);cyl(s,.22,.35,chrome,0,5.15,-1.9);box(s,.7,.7,1.2,dark,0,6.55,-2,.08);
 for(let i=0;i<6;i++)hose(s,[V(-1.6+i*.5,6.3,-2.5),V(-1.9+i*.62,5,-2.6),V(-1.5+i*.5,4,-2.5),V(-1.3+i*.44,3.48,-2.3)],.045,i%2?black:dark);
 const pv=paint(384,288,(g,w,h)=>{ui(g,w,h,'WAFER MAP');w0(g,w*.36,h*.57,h*.36);g.font='600 22px sans-serif';g.fillStyle='#cfe7c4';g.fillText('Yield',w*.7,h*.4);g.fillStyle='#d3dd5d';g.font='700 34px sans-serif';g.fillText('91%',w*.7,h*.54)});function w0(g,x,y,r){for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++)if(Math.hypot(i,j)<8){g.fillStyle=rnd(i*17+j+40)<.09?'#ff9a66':'#8fd16a';g.fillRect(x+i*r/8.5,y+j*r/8.5,r/8.5-2,r/8.5-2)}}screen(s,1.7,1.28,pv,3.5,5.3,-2.2,-.3);beacon(s,-4,7,-2.9,2);
 const g0=halo(s,LIME,2,0,2.15,0,0);label(s,'ProbeCard',2.5,4.5,1,.95);label(s,'웨이퍼',2.9,1.6,3.4,.95);
 const ord=w.pos.map((_,i)=>i).sort((a,b)=>{const p=w.pos[a],q=w.pos[b];return p[1]-q[1]||(Math.round(p[1]/.42)&1?q[0]-p[0]:p[0]-q[0])}),rk=[];ord.forEach((a,i)=>rk[a]=i);const L=ord.length;
 run[3]=t=>{const q=t*2.1+L*.42,i=Math.floor(q)%L,f=fract(q),a=w.pos[ord[i]],b=w.pos[ord[(i+1)%L]],m=ease((f-.7)/.3),h=ease(f/.18)-ease((f-.55)/.15);ck.position.set(-mix(a[0],b[0],m),1.52+h*.05-.04,-mix(a[1],b[1],m));g0.material.opacity=h*.45;
  w.pos.forEach((_,k)=>{const r=rk[k],bad=rnd(k*3+1)<.09,dn=r<i||r===i&&f>.3;put(die,k,w.pos[k][0],.578,w.pos[k][1],dn||r===i?1:0);die.setColorAt(k,col.setHex(dn?bad?0xe8512a:0x7fc95c:0xffffff))});die.instanceMatrix.needsUpdate=true;die.instanceColor.needsUpdate=true}}

/* 4. 비전 검사와 MES */
{const s=st[4];
 const bt=paint(256,64,(g,w,h)=>{g.fillStyle='#232725';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=8){g.fillStyle=i%16?'#1c201e':'#2a2f2c';g.fillRect(i,0,4,h)}g.fillStyle='rgba(200,210,200,.12)';g.fillRect(0,0,5,h);grain(g,w,h,16)},{rep:[8,1]});
 const belt=box(s,16.4,.14,1.7,std(0xffffff,.85,0,{map:bt}),0,1.37,0,0);for(const z of[-1,1]){box(s,16.6,.5,.2,alu,0,1.25,z,.03);box(s,16.6,.07,.06,black,0,1.25,z*1.11,.01);box(s,16.4,.06,.06,steel,0,1.78,z*.96,.02)}const pg=many(s,new THREE.BoxGeometry(.08,.4,.08),steel,22);for(let i=0;i<22;i++)put(pg,i,-7.5+(i%11)*1.5,1.6,i<11?-.98:.98);
 for(let i=0;i<5;i++){for(const z of[-.9,.9]){box(s,.24,1.1,.24,alu,-7+i*3.5,.55,z,.03);cyl(s,.2,.08,black,-7+i*3.5,.04,z)}box(s,.18,.18,1.8,alu,-7+i*3.5,.45,0,.03)}cyl(s,.28,2,rubber,-8.2,1.25,0,'z');cyl(s,.28,2,rubber,8.2,1.25,0,'z');box(s,1,.6,.7,blue,-6.3,.9,1.4,.08);cyl(s,.3,.8,blue,-5.5,.9,1.4,'x');
 const K=8,it=[];for(let i=0;i<K;i++){const o=group(s),bad=i%5===3;box(o,1.1,.5,1.1,cast,0,.25,0,.1);box(o,.94,.14,.94,alu,0,.55,0,.05);tubeRing(o,.34,.22,.16,turned,0,.68,0);cyl(o,.22,.02,black,0,.63,0);bolts(o,[[-.36,.64,-.36],[.36,.64,-.36],[-.36,.64,.36],[.36,.64,.36]],'y',1.1);for(let k=0;k<4;k++)box(o,.03,.3,.9,dark,-.56,.25,0,0);
  if(bad){const d=mesh(o,new THREE.PlaneGeometry(.5,.3),new THREE.MeshStandardMaterial({map:paint(128,80,(g,w,h)=>{blot(g,w,h,9,26,()=>'rgba(150,58,20,.85)');g.strokeStyle='rgba(30,12,6,.9)';g.lineWidth=3;g.beginPath();g.moveTo(8,60);g.lineTo(50,34);g.lineTo(118,16);g.stroke()}),transparent:true,roughness:.9}),.22,.626,.3);d.rotation.x=-PI/2;d.rotation.z=.4}
  const f=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.3,1,1.3)),new THREE.LineBasicMaterial({color:LIME,toneMapped:false}));f.position.y=.42;o.add(f);it.push({o,f,bad})}
 /* 카메라 스탠드 */
 box(s,.3,5,.3,alu,-.1,2.5,-1.7,.03);box(s,.9,.12,.7,steel,-.1,.06,-1.7,.02);box(s,.26,.26,2,alu,-.1,4.7,-.8,.03);box(s,.5,.5,.3,dark,-.1,4.7,-1.7,.04);
 box(s,.56,.8,.56,black,-.1,4.35,0,.05);box(s,.58,.1,.58,green,-.1,4.55,0,.02);cyl(s,.24,.42,black,-.1,3.78,0);tubeRing(s,.27,.2,.1,alu,-.1,3.7,0);cyl(s,.19,.03,std(0x1b2f4a,.03,.6),-.1,3.56,0);tubeRing(s,.72,.42,.16,ivory,-.1,3.2,0);const ring=tubeRing(s,.66,.46,.03,glow(0xfaffea),-.1,3.1,0);for(const a of[-1,1])box(s,.06,.6,.1,steel,-.1+a*.4,3.55,0,.01);hose(s,[V(-.1,4.75,.1),V(-.1,5.3,-.2),V(-.1,5.2,-1.2),V(-.1,4.6,-1.9)],.05,black);
 const cone=mesh(s,new THREE.CylinderGeometry(.5,1,1.6,40,1,true),new THREE.MeshBasicMaterial({color:0xf3ffd0,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}),-.1,2.3,0);halo(s,0xf6ffd8,2.4,-.1,3.05,0,.3);
 const scan=mesh(s,new THREE.BoxGeometry(1.5,.02,.03),glow(0xff5b3a),-.1,2.15,0);scan.userData.dyn=1;
 label(s,'AI 비전',-.1,5.75,0,1.05);const ok=label(s,'양품',2.2,3.3,0,.9,'#d3dd5d'),ng=label(s,'불량',2.2,3.3,0,.9,'#ff9a66');
 /* 불량 배출함 */
 box(s,1.7,.9,1.3,orange,3.1,.45,2.8,.08);box(s,1.5,.06,1.1,black,3.1,.9,2.8,.02);const sl=box(s,1.5,.07,1.4,steel,3.1,1.3,1.6,.02);sl.rotation.x=.35;
 /* 뒤쪽 가공기 */
 [-6,6].forEach((x,i)=>{box(s,4,3.9,2.8,ivory,x,2.1,-4.6,.2);box(s,4.02,.4,2.82,green,x,3.7,-4.6,.05);box(s,3.8,.2,2.6,black,x,.1,-4.6,.03);box(s,2,1.9,.06,black,x-.5,2.3,-3.19,.08);mesh(s,new THREE.PlaneGeometry(1.7,1.6),std(0x26362f,.08,.5,{emissive:0x9fb08a,emissiveIntensity:.18}),x-.5,2.3,-3.15);box(s,.08,1,.12,steel,x+.38,2.3,-3.1,.03);box(s,.9,1.3,.16,dark,x+1.4,2.4,-3.14,.04);beacon(s,x+1.5,4.05,-4.4,i?1:2)});
 const mc=document.createElement('canvas');mc.width=768;mc.height=432;const mg=mc.getContext('2d'),mt=new THREE.CanvasTexture(mc);mt.colorSpace=THREE.SRGBColorSpace;
 const board=t=>{const w=768,h=432,g=mg;ui(g,w,h,'MES  생산 현황');[['계획','1,200'],['실적',String(840+Math.floor(t*.8)%360)],['불량률','1.2%']].forEach(([a,b],i)=>{g.fillStyle='#16261b';g.fillRect(20+i*166,72,154,92);g.fillStyle='#a9c19b';g.font='600 20px Pretendard,sans-serif';g.fillText(a,34,0+96);if(i)g.clearRect(0,0,0,0);g.fillStyle='#16261b';if(i){g.fillRect(20+i*166,72,154,92);g.fillStyle='#a9c19b';g.fillText(a,34+i*166,96)}g.fillStyle='#eef5e2';g.font='700 34px Pretendard,sans-serif';g.fillText(b,34+i*166,138)});for(let i=0;i<9;i++){const v=.4+.5*(.5+.5*Math.sin(t*.5+i*1.3));g.fillStyle=i%3?'#8fd16a':'#d3dd5d';g.fillRect(34+i*52,404-v*210,34,v*210)}g.fillStyle='#2c4d34';g.fillRect(20,404,490,3);['1호기','2호기','3호기','검사'].forEach((a,i)=>{g.fillStyle='#16261b';g.fillRect(534,72+i*84,214,72);g.fillStyle=i===2?'#ffc23a':'#8fd16a';g.beginPath();g.arc(560,108+i*84,10,0,7);g.fill();g.fillStyle='#eef5e2';g.font='600 24px Pretendard,sans-serif';g.fillText(a+(i===2?' 대기':' 가동'),584,110+i*84)});mt.needsUpdate=true};board(0);
 screen(s,4.5,2.53,mt,0,5.7,-4.6);for(const x of[-1.4,1.4])box(s,.14,4.6,.14,dark,x,2.3,-4.8,.02);label(s,'MES',0,7.45,-4.6,1.05);let last=-1;
 run[4]=t=>{let on=null;const W=2.05;it.forEach((q,i)=>{const x=fract((i*W+t*1.15)/(K*W))*K*W-K*W/2,o=q.bad?ease((x-2.2)/1.2):0;q.o.position.set(x,1.45-Math.max(0,o-.45)*1.5,o*2.8);q.o.rotation.x=o*.35*(o<.95);q.o.visible=o<.99;q.f.visible=x>-.75&&o<.5&&x<4;q.f.material.color.setHex(x<.35?0xffffff:q.bad?RED:LIME);if(x>.35&&x<2.4)on=q});ok.visible=!!on&&!on.bad;ng.visible=!!on&&on.bad;if(on)ok.position.x=ng.position.x=on.o.position.x+.2;scan.position.z=Math.sin(t*4)*.6;cone.material.opacity=.08+.03*Math.sin(t*6);bt.offset.x=-fract(t*1.15/2.05);const k=Math.floor(t*5);if(k!==last){last=k;board(t)}}}

/* 5. 데이터 수집: 현장 제어반 → 카프카 서버 → DB와 관제석 */
{const s=st[5],P=[],led=[],bx=k=>-6+(k%2)*2;
 [['MQTT',-3.4],['OPC UA',-3.4],['Modbus',2.6],['PLC',2.6]].forEach(([n,z],k)=>{const g=group(s,bx(k),0,z);g.rotation.y=.35;box(g,1.7,2.5,1.1,ivory,0,1.4,0,.08);box(g,1.66,.16,1.06,black,0,.08,0,.02);box(g,1.44,2.1,.05,dark,0,1.42,.55,.03);
  /* 문 안쪽 모듈 */
  box(g,1.25,.08,.04,steel,0,1.9,.6,.01);for(let i=0;i<5;i++){box(g,.22,.62,.18,i===0?blue:i%2?ivory:std(0x8a918c,.5),-.48+i*.24,1.9,.66,.02);led.push([g,-.48+i*.24,2.12,.755])}box(g,1.25,.06,.04,steel,0,1.1,.6,.01);for(let i=0;i<10;i++)box(g,.1,.34,.14,i%4===3?orange:green,-.54+i*.12,1.1,.64,.01);for(let i=0;i<4;i++)hose(g,[V(-.4+i*.24,1.6,.68),V(-.42+i*.25,1.45,.76),V(-.4+i*.26,1.27,.7)],.018,[black,blue,orange,black][i],12);
  label(s,n,bx(k),3.15,z,.95);P.push(new THREE.CatmullRomCurve3([V(bx(k),2.66,z),V(bx(k)+.1,4.3,z),V(bx(k)+.8,4.9,z*.6),V(-2.6,5,(k-1.5)*.34),V(-1.4,4.95,(k-1.5)*.34),V(-1.2,4.25,(k-1.5)*.2)]))});
 /* 서버 랙 세 대 */
 const face=paint(512,1024,(g,w,h)=>{g.fillStyle='#141816';g.fillRect(0,0,w,h);for(let i=0;i<16;i++){const y=12+i*63;g.fillStyle=i%5===4?'#2c322f':'#4a534e';g.fillRect(14,y,w-28,57);g.fillStyle='#151918';if(i%5===4){for(let k=0;k<24;k++)g.fillRect(40+k*18,y+18,12,20)}else{for(let k=0;k<10;k++){g.fillStyle='#111413';g.fillRect(34+k*40,y+8,35,41);g.fillStyle='#8b958f';g.fillRect(37+k*40,y+12,5,33)}}g.fillStyle='#aab2ab';g.fillRect(18,y+20,6,18);g.fillRect(w-24,y+20,6,18)}grain(g,w,h,8)}),fm=std(0xffffff,.5,.35,{map:face});
 const rack=(x,z,ry=0,w=1.5,h=4)=>{const g=group(s,x,0,z);g.rotation.y=ry;box(g,w,h,1.7,black,0,h/2+.08,0,.05);mesh(g,new THREE.PlaneGeometry(w*.88,h*.93),fm,0,h/2+.08,.856);for(const a of[-1,1])box(g,.05,h*.95,.08,alu,a*w*.47,h/2+.08,.88,.01);for(let i=0;i<16;i++)for(let k=0;k<3;k++)if(i%5!==4)led.push([g,w*.32+k*.055,h*.965-i*h*.0575,.87]);return g};
 [-1.6,0,1.6].forEach(x=>rack(x,0));label(s,'Kafka',0,5.5,.6,1.25,'#d3dd5d');
 /* 케이블 트레이 */
 for(const z of[-.75,.75])box(s,11.6,.16,.05,alu,-.1,4.78,z,.01);const rg=many(s,new THREE.BoxGeometry(.06,.05,1.5),alu,24);for(let i=0;i<24;i++)put(rg,i,-5.8+i*.5,4.72,0);for(const x of[-5,5]){box(s,.1,9,.1,alu,x,9.2,-.75,.01);box(s,.1,9,.1,alu,x,9.2,.75,.01)}
 rack(5.9,-3.4,-.35,1.5,3.4);rack(5.9,-.5,-.35,1.5,3.4);label(s,'시계열 DB',5.9,4.05,-3.4,.95);label(s,'관계형 DB',5.9,4.05,-.5,.95);
 /* 관제석 */
 const ds=group(s,5.3,0,3.1);ds.rotation.y=-.45;box(ds,3,.1,1.3,ivory,0,1.45,0,.03);for(const x of[-1.35,1.35])box(ds,.1,1.4,1.1,dark,x,.72,0,.02);
 const sc=paint(512,300,(g,w,h)=>{ui(g,w,h,'설비 모니터링');g.strokeStyle='#8fd16a';g.lineWidth=4;g.beginPath();for(let i=0;i<60;i++)g.lineTo(20+i*5,120+Math.sin(i*.4)*24+Math.sin(i*1.3)*10);g.stroke();g.strokeStyle='#d3dd5d';g.beginPath();for(let i=0;i<60;i++)g.lineTo(20+i*5,220+Math.sin(i*.27+2)*30);g.stroke();for(let i=0;i<4;i++){g.fillStyle='#16261b';g.fillRect(350,56+i*58,142,48);g.fillStyle=i===2?'#ffc23a':'#8fd16a';g.fillRect(360,72+i*58,90-i*14,14)}});
 for(const x of[-.72,.72]){screen(ds,1.3,.78,sc,x,2.2,-.2,-x*.22);box(ds,.1,.4,.08,black,x,1.68,-.3,.02);box(ds,.5,.04,.3,black,x,1.52,-.26,.02)}box(ds,1,.04,.34,black,-.1,1.53,.3,.02);box(ds,.16,.05,.24,black,.7,1.53,.3,.03);label(s,'관제 화면',5.3,3.25,3.1,.95);
 [[5.9,3.55,-3.4],[5.9,3.55,-.5],[5.1,1.5,2.7]].forEach(([x,y,z],k)=>P.push(new THREE.CatmullRomCurve3([V(1.3,4.25,(k-1)*.25),V(1.6,4.95,(k-1)*.34),V(4.4,5,(k-1)*.34),V(5.2,4.9,z*.6),V(x-.1,4.6,z),V(x,y,z)])));
 P.forEach((c,i)=>mesh(s,new THREE.TubeGeometry(c,70,.05,8),i<4?[blue,orange,green,black][i]:black));
 const px=many(s,new THREE.SphereGeometry(.085,12,10),glow(LIME),70);px.castShadow=false;
 const ld=many(s,new THREE.BoxGeometry(.035,.035,.02),glow(0xffffff),led.length);ld.castShadow=false;s.updateMatrixWorld(true);const inv=s.matrixWorld.clone().invert();led.forEach((l,i)=>{const v=l[0].localToWorld(V(l[1],l[2],l[3])).applyMatrix4(inv);put(ld,i,v.x,v.y,v.z,1,1,1,0,l[0].rotation.y,0);ld.setColorAt(i,col.setHex(0x6fe06a))});
 run[5]=t=>{for(let i=0;i<70;i++){const p=P[i%7].getPoint(fract(t*.3+Math.floor(i/7)/10+rnd(i%7)));put(px,i,p.x,p.y,p.z)}px.instanceMatrix.needsUpdate=true;led.forEach((_,i)=>{const b=fract(Math.sin((Math.floor(t*6+rnd(i)*9)+i*13.1)*12.9898)*43758.5);ld.setColorAt(i,col.setHex(i%17===0?0xffc23a:0x6fe06a).multiplyScalar(b>.35?1:.12))});ld.instanceColor.needsUpdate=true}}

/* 6. 물류로봇 */
{const s=st[6],C=group(s),parts=[];
 const part=(x,y,z,e,text,l)=>{const g=group(C,x,y,z);g.userData={h:g.position.clone(),e:V(...e)};if(text){const q=label(C,text,...l,.88),k=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:LIME,transparent:true,toneMapped:false}));k.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));k.frustumCulled=false;C.add(k);Object.assign(g.userData,{l:q,k,o:V(...l).sub(V(x,y,z).add(V(...e)))})}parts.push(g);return g};
 /* 차체 */
 const sh=new THREE.Shape(),W=2.05,D=1.28,r=.34;sh.moveTo(-W+r,-D);sh.lineTo(W-r,-D);sh.quadraticCurveTo(W,-D,W,-D+r);sh.lineTo(W,D-r);sh.quadraticCurveTo(W,D,W-r,D);sh.lineTo(-W+r,D);sh.quadraticCurveTo(-W,D,-W,D-r);sh.lineTo(-W,-D+r);sh.quadraticCurveTo(-W,-D,-W+r,-D);
 const slab=(p,h,y,mat,sc=1,b=.05)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:h-b*2,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:10});g.rotateX(-PI/2);g.scale(sc,1,sc);return mesh(p,g,mat,0,y+b,0)};
 const bd=group(C);slab(bd,.2,-.02,black,.97);slab(bd,.34,.2,ivory,1.01,.07);const ls=slab(bd,.07,.54,glow(LIME),1.005,.01);slab(bd,.26,.61,ivory,1,.07);slab(bd,.05,.86,dark,.93,.02);
 box(bd,.06,.3,1.1,black,2.1,.38,0,.03);box(bd,.05,.1,.5,glow(0xf4ffe0),2.13,.4,0,.02);for(const z of[-1,1]){box(bd,1.2,.24,.04,dark,0,.38,z*1.345,.03);cyl(bd,.11,.08,std(0xc22a1c,.35),-1.2,.72,z*1.3,'z')}
 for(const x of[-1.5,1.5])for(const z of[-.8,.8]){cyl(bd,.17,.12,rubber,x,-.12,z,'z')}
 box(bd,2.3,.05,1.8,std(0x1c211f,.6,.3),0,.9,0,.02);
 /* 승강 상판 */
 const pl=part(0,1.02,0,[0,2.4,0],'승강 상판',[2.9,4.25,0]);{const g=slab(pl,.14,-.07,alu,.9,.03);for(let i=0;i<5;i++)box(pl,3.1,.02,.1,rubber,0,.085,-.76+i*.38,.01);for(const x of[-1,1])for(const z of[-.55,.55]){cyl(pl,.11,.34,chrome,x,-.24,z);cyl(pl,.17,.14,dark,x,-.4,z)}}
 const bat=part(0,.62,0,[0,1.35,0],'배터리',[3.5,2.6,.4]);box(bat,1.7,.4,1.35,std(0x244a8c,.45),0,0,0,.05);box(bat,1.72,.07,1.37,black,0,.14,0,.02);for(let i=0;i<6;i++)box(bat,.02,.3,1.37,black,-.6+i*.24,-.02,0,0);cyl(bat,.07,.14,std(0xc22a1c,.4),.6,.26,.4);cyl(bat,.07,.14,black,.6,.26,-.4);hose(bat,[V(.6,.3,.4),V(.9,.45,.4),V(1,.1,.3)],.035,std(0xc22a1c,.5));hose(bat,[V(.6,.3,-.4),V(.9,.45,-.4),V(1,.1,-.3)],.035,black);
 const wh=[];for(const z of[-1,1]){const g=part(0,.1,z*1.05,[0,0,z*1.25],z>0?'구동 휠':0,[.2,-.35,3.5]),q=group(g);tubeRing(q,.46,.3,.3,std(0x26292a,.85),0,0,0,'z',48);tubeRing(q,.32,.12,.24,alu,0,0,0,'z');for(let i=0;i<5;i++){const a=group(q);a.rotation.z=i*TAU/5;box(a,.09,.3,.2,alu,0,.2,0,.02)}cyl(q,.13,.34,chrome,0,0,0,'z');cyl(g,.2,.5,black,0,0,-z*.38,'z');wh.push(q)}
 for(const a of[-1,1]){const g=part(a*1.72,.5,a*1,[a*1.35,.55,a*.5],a<0?'라이다':0,[-4.1,2.2,-1.3]);cyl(g,.27,.16,black,0,-.16,0);cyl(g,.24,.16,std(0x141a22,.06,.4),0,0,0);cyl(g,.27,.12,std(0xd9a51c,.45),0,.14,0)}
 const cm=part(-1.98,.55,.2,[-1.5,.15,.9],'카메라',[-4,.2,1.8]);box(cm,.16,.24,.8,black,0,0,0,.05);for(const z of[-.24,.24])cyl(cm,.075,.05,std(0x16243a,.03,.6),-.09,0,z,'x');cyl(cm,.03,.04,glow(0xff5b3a),-.09,0,0,'x');
 const rings=[];for(let i=0;i<3;i++){const g=new THREE.RingGeometry(.985,1,120);g.rotateX(-PI/2);const m=mesh(s,g,glow(LEAF,.4),0,.03,0);m.material.side=THREE.DoubleSide;rings.push(m)}
 /* 팔레트 랙 */
 const cb=paint(256,256,(g,w,h)=>{g.fillStyle='#a47c4f';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){g.fillStyle=`rgba(80,50,20,${.04+rnd(i)*.07})`;g.fillRect(0,i,w,2)}blot(g,w,h,12,60,()=>'rgba(70,40,12,.12)');g.fillStyle='rgba(214,190,140,.8)';g.fillRect(0,h*.45,w,h*.12);g.fillStyle='#e9e7de';g.fillRect(w*.62,h*.66,w*.28,h*.22);g.fillStyle='#222';for(let i=0;i<12;i++)g.fillRect(w*.65+i*5,h*.7,1+rnd(i)*3,h*.1);grain(g,w,h,14)}),cbM=std(0xffffff,.88,0,{map:cb}),wood=std(0xb08a58,.85,0,{roughnessMap:powder});
 for(const x of[-9,0,9]){for(const a of[-3.9,3.9])for(const z of[-7.2,-5.4]){box(s,.2,7.6,.2,blue,x+a,3.8,z,.02);box(s,.4,.05,.4,steel,x+a,.03,z,0)}for(let l=0;l<3;l++){const y=.16+l*2.5;if(l)for(const z of[-7.2,-5.4])box(s,7.7,.28,.12,orange,x,y-.16,z,.02);for(let k=0;k<3;k++){const X=x-2.5+k*2.5,q=rnd(x*3+l*7+k*2+60);for(let i=0;i<3;i++)box(s,2,.07,.4,wood,X,y+.22,-6.9+i*.6,.01);for(let i=0;i<3;i++)box(s,.16,.16,1.7,wood,X-.9+i*.9,y+.1,-6.3,.01);if(q<.14)continue;const n=q<.4?1:2;for(let b=0;b<n;b++)for(let c=0;c<2;c++)box(s,.96,.76,1.4,cbM,X-.49+c*.98,y+.64+b*.77,-6.3+(rnd(q*99+c+b)-.5)*.1,.02)}}}
 run[6]=t=>{const e=ease(.5+.95*Math.sin(t*.55+.6));C.rotation.y=-.5+Math.sin(t*.22)*.35;C.position.y=.36+e*.55;parts.forEach(p=>{const u=p.userData;p.position.copy(u.h).addScaledVector(u.e,e);if(!u.l)return;u.l.position.copy(p.position).add(u.o);u.l.material.opacity=ease((e-.55)/.4);u.l.visible=u.k.visible=e>.5;const a=u.k.geometry.attributes.position;a.setXYZ(0,p.position.x,p.position.y,p.position.z);a.setXYZ(1,u.l.position.x,u.l.position.y,u.l.position.z);a.needsUpdate=true;u.k.material.opacity=.7*u.l.material.opacity});wh.forEach(w=>w.rotation.z=-t*1.5*(1-e));rings.forEach((r,i)=>{const q=fract(t*.24+i/3);r.scale.setScalar(2+q*6);r.material.opacity=.45*(1-q)})}}
st.forEach(bake);

/* ── 카메라 ── [거리, 좌우, 높이각, 바라보는 높이] */
const view=[[21,0,.1,4.6],[19.4,.4,.3,3.1],[18,-.34,.42,2.3],[16.5,.36,.34,3],[20,.3,.27,2.9],[18,-.08,.34,2.4],[17.5,.34,.36,1.9]];
st[5].scale.setScalar(.8);st[4].scale.setScalar(.86);st[2].scale.setScalar(.86);
let W=0,H=0,far=1;
function size(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;W=w;H=h;const tall=w/h<1;gl.setPixelRatio(Math.min(devicePixelRatio||1,tall?1.6:1.75)*quality);gl.setSize(w,h,false);cam.aspect=w/h;far=tall?clamp(.92/(w/h),1.15,2.15):clamp(1.62/(w/h),1,1.4);scene.fog.near=24*far;scene.fog.far=60*far;if(tall)cam.setViewOffset(w,h,0,h*.17,w,h);else cam.setViewOffset(w,h,-w*.17,0,w,h);cam.updateProjectionMatrix()}
let quality=1;
const a=V(),b=V(),ta=V(),tb=V();let mx=0,my=0,sx=0,sy=0;
function look(i,d,pos,at){const v=view[i],r=v[0]*far,y=v[1]+d*.45+sx*.08,p=v[2]+sy*.04;at.set(i*GAP,v[3],0);pos.set(i*GAP+Math.sin(y)*Math.cos(p)*r,v[3]+Math.sin(p)*r,Math.cos(y)*Math.cos(p)*r)}
function draw(x,t){if(!W)size();const i=Math.min(N-2,Math.floor(x)),f=x-i,m=ease((f-.28)/.44);sx+=(mx-sx)*.05;sy+=(my-sy)*.05;look(i,f,a,ta);look(i+1,f-1,b,tb);cam.position.lerpVectors(a,b,m);cam.position.y+=Math.sin(m*PI)*2.2;cam.position.z+=Math.sin(m*PI)*5;ta.lerp(tb,m);cam.lookAt(ta);
 key.target.position.copy(ta).setY(1.5);key.position.copy(key.target.position).add(a.set(-8,17,11));rim.position.set(ta.x+5,7,-5);
 for(let k=0;k<N;k++){const on=Math.abs(x-k)<1.02;st[k].visible=on;if(on)run[k](t)}
 for(let k=0;k<110;k++){const q=fract(k/110+t*.008);guide.getPointAt(q,a);guide.getTangentAt(q,b);put(flow,k,a.x,.03,a.z,.6+rnd(k)*.9,1,1,0,-Math.atan2(b.z,b.x),0)}flow.instanceMatrix.needsUpdate=true;
 gl.render(scene,cam);text(x)}
let cur=-1;
function text(x){const o=clamp(1-x/.34);hero.style.opacity=o;hero.style.visibility=o>0?'visible':'hidden';caps.forEach((c,i)=>{const d=x-(i+1),q=i===N-2&&d>0?1:clamp((.42-Math.abs(d))/.14);c.style.opacity=q;c.style.visibility=q>0?'visible':'hidden';c.style.setProperty('--dy',(-d*70).toFixed(1)+'px')});const k=Math.round(x);if(k!==cur){cur=k;dots.forEach((d,i)=>d.classList.toggle('on',i===k))}}
const where=()=>{const r=root.getBoundingClientRect(),h=root.offsetHeight-innerHeight;return clamp(-r.top/h)*(N-1)};
dots.forEach((d,i)=>d.addEventListener('click',()=>{const h=root.offsetHeight-innerHeight;scrollTo({top:root.offsetTop+h*i/(N-1),behavior:still?'auto':'smooth'})}));
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
addEventListener('resize',()=>{size();old=-1});size();
let at=where(),prev=performance.now(),time=0,old=-1,slow=0,cnt=0,was=0,fixed=false;
function loop(now){requestAnimationFrame(loop);const raw=now-prev,dt=Math.min(.05,raw/1e3);prev=now;if(root.getBoundingClientRect().bottom<0||document.hidden)return;
 /* 느린 기기에서는 해상도를 낮추고, 그래도 느리면 그림자 갱신을 줄인다.
    낮춰도 빨라지지 않으면 화면 쪽 속도 제한이므로 원래 화질로 되돌리고 그만둔다 */
 if(!still&&!fixed&&raw<400){slow+=raw;if(++cnt===45){const avg=slow/cnt;slow=cnt=0;
  if(was&&avg>was*.92){quality=1;gl.shadowMap.autoUpdate=true;fixed=true;size()}
  else if(avg>40){was=avg;if(quality>.6){quality-=.2;size()}else if(gl.shadowMap.autoUpdate)gl.shadowMap.autoUpdate=false;else fixed=true}
  else was=0}}
 if(!gl.shadowMap.autoUpdate&&!(frame++%4))gl.shadowMap.needsUpdate=true;
 const to=where();at+=(to-at)*(still?1:1-Math.exp(-dt*7));if(Math.abs(to-at)<5e-4)at=to;if(!still)time+=dt;else if(at===old)return;old=at;draw(at,still?3.4:time)}
let frame=0;
if(!window.__noLoop)requestAnimationFrame(loop);
window.__stage={draw,size,info:gl.info};
})();
