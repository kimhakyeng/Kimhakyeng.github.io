/* 오늘의 한 줄(글자 테이블) · 탑 쌓기 */
(function(){
'use strict';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sm=t=>{t=clamp(t);return t*t*(3-2*t);},out3=t=>1-Math.pow(1-clamp(t),3);
const seed=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x);};
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SERIF='"Gowun Batang","Nanum Myeongjo",serif',SANS='Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';
const QUOTES=[["나를 죽이지 못하는 것은\n나를 더 강하게 만든다.","프리드리히 니체, 『우상의 황혼』"],
["살아야 할 이유를 아는 사람은\n거의 어떤 삶도 견뎌 낸다.","프리드리히 니체, 『우상의 황혼』"],
["음악이 없다면\n삶은 하나의 오류일 것이다.","프리드리히 니체, 『우상의 황혼』"],
["춤추는 별을 낳으려면\n내면에 혼돈을 품고 있어야 한다.","프리드리히 니체, 『차라투스트라는 이렇게 말했다』"],
["인간의 위대함은\n목적이 아니라 다리라는 데 있다.","프리드리히 니체, 『차라투스트라는 이렇게 말했다』"],
["날기를 배우려는 사람은\n먼저 서고 걷고 달리는 법을 배워야 한다.","프리드리히 니체, 『차라투스트라는 이렇게 말했다』"],
["너는 너 자신이\n되어야 한다.","프리드리히 니체, 『즐거운 학문』"],
["운명을 사랑하는 것,\n이제 그것이 나의 사랑이 되리라.","프리드리히 니체, 『즐거운 학문』"],
["심연을 오래 들여다보면\n심연도 너를 들여다본다.","프리드리히 니체, 『선악의 저편』"],
["돌아보지 않는 삶은\n살 만한 가치가 없다.","소크라테스, 플라톤 『소크라테스의 변명』"],
["같은 강물에\n두 번 들어갈 수는 없다.","헤라클레이토스"],
["제비 한 마리가 왔다고\n봄이 온 것은 아니다.","아리스토텔레스, 『니코마코스 윤리학』"],
["위대한 일은\n결코 갑자기 이루어지지 않는다.","에픽테토스, 『담화록』"],
["사람을 괴롭히는 것은 일 자체가 아니라\n그 일에 대한 생각이다.","에픽테토스, 『엥케이리디온』"],
["어려워서 시도하지 못하는 것이 아니라,\n시도하지 않아서 어려운 것이다.","세네카, 『도덕 서한』"],
["사는 법은\n평생에 걸쳐 배워야 한다.","세네카, 『인생의 짧음에 대하여』"],
["사람은 누구나\n오직 지금 이 순간만을 산다.","마르쿠스 아우렐리우스, 『명상록』"],
["길을 막던 것이\n곧 길이 된다.","마르쿠스 아우렐리우스, 『명상록』"],
["삶이 있는 한,\n희망은 있다.","키케로, 『아티쿠스에게 보낸 편지』"],
["나는 생각한다.\n그러므로 나는 존재한다.","르네 데카르트, 『방법서설』"],
["인간은\n생각하는 갈대이다.","블레즈 파스칼, 『팡세』"],
["모든 고귀한 것은\n드문 만큼 어렵다.","바뤼흐 스피노자, 『에티카』"],
["너 자신의 지성을\n사용할 용기를 가져라.","이마누엘 칸트, 「계몽이란 무엇인가」"],
["내 위에는 별이 빛나는 하늘,\n내 안에는 도덕 법칙.","이마누엘 칸트, 『실천이성비판』"],
["사람은 누구나 자기 시야의 끝을\n세상의 끝으로 여긴다.","아르투어 쇼펜하우어, 『소품과 부록』"],
["삶은 뒤를 돌아볼 때 이해되지만,\n앞을 향해 살아가야 한다.","쇠렌 키르케고르, 『일기』"],
["세상에서 가장 위대한 일은\n자기 자신으로 사는 법을 아는 것이다.","미셸 드 몽테뉴, 『수상록』"],
["인간은 노력하는 한\n방황한다.","요한 볼프강 폰 괴테, 『파우스트』"],
["가장 큰 영광은 한 번도 넘어지지 않음이 아니라,\n넘어질 때마다 다시 일어서는 데 있다.","올리버 골드스미스, 『세계의 시민』"],
["천 리 길도\n한 걸음에서 시작된다.","노자, 『도덕경』"],
["남을 이기는 사람은 힘이 있고,\n자신을 이기는 사람은 강하다.","노자, 『도덕경』"],
["배우고 때때로 익히면\n이 또한 기쁘지 아니한가.","공자, 『논어』"],
["흙 한 삼태기를 부었을 뿐이라도\n나아갔다면 내가 나아간 것이다.","공자, 『논어』"],
["배우기만 하고 생각하지 않으면 얻는 것이 없고,\n생각만 하고 배우지 않으면 위태롭다.","공자, 『논어』"],
["반걸음을 쌓지 않으면\n천 리에 이를 수 없다.","순자, 『순자』"],
["우물 안 개구리에게는\n바다를 말할 수 없다.","장자, 『장자』"],
["세상은 고통으로 가득하지만,\n그것을 이겨내는 일로도 가득하다.","헬렌 켈러, 『낙관주의』"],
["인생은 자전거를 타는 것과 같다.\n균형을 잡으려면 계속 움직여야 한다.","알베르트 아인슈타인, 아들에게 보낸 편지"],
["일곱 번 넘어지면\n여덟 번 일어나라.","일본 속담"],
["느려도 괜찮아.\n멈추지만 않으면 돼.","오늘의 너에게"],
["어제의 나보다\n한 뼘만 더.","오늘의 너에게"],
["조용히, 그러나 끝까지.","오늘의 너에게"]];
const HANGUL=/[가-힣]/;
const byChar={};QUOTES.forEach((q,i)=>new Set([...q[0]].filter(c=>HANGUL.test(c))).forEach(c=>(byChar[c]=byChar[c]||[]).push(i)));
const ALL=[...new Set(QUOTES.map(q=>q[0]+q[1]).join(''))].join('');
const sprites={};
function sprite(ch,tone){const k=tone+ch;if(sprites[k])return sprites[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='700 98px '+SERIF;x.textAlign='center';x.textBaseline='middle';
 if(tone==='g'){x.shadowColor='rgba(120,240,220,.9)';x.shadowBlur=14;}if(tone==='q'){x.shadowColor='rgba(10,12,34,.85)';x.shadowBlur=16;x.fillStyle='#fff';x.fillText(ch,64,68);}x.fillStyle=tone==='g'?'#b8fff0':'#ffffff';x.fillText(ch,64,68);return sprites[k]=c;}
const fontsReady=document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load('700 60px "Gowun Batang"',ALL),document.fonts.load('600 20px Pretendard',ALL)]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();

class LetterTable{
 constructor(cv,o={}){this.cv=cv;this.x=cv.getContext('2d');this.o=o;this.t=0;this.on=false;this.cells=[];this.rib=[];this.fly=[];this.old=[];this.waves=[];this.ptr=null;this.sel=-1;this.focus=-1;this.recent=[];this.idle=0;this.auth={a:0,s:''};this.size();}
 size(){const c=this.cv,w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const d=Math.min(devicePixelRatio||1,this.o.demo?1.5:2);if(w===this.w&&h===this.h)return;this.w=w;this.h=h;this.d=d;c.width=w*d;c.height=h*d;
  const p=w/h<.95,mid=w/h<1.35;
  this.P=p?{W:2.45,zn:4.7,L:7.6,r:1.5,cy:7.4,cz:9.4,ph:.62,F:h*.93,oy:.52,nc:7,nr:10}:mid?{W:4.7,zn:4.2,L:6.4,r:1.5,cy:6.2,cz:9.5,ph:.52,F:h*1.02,oy:.55,nc:13,nr:8}:{W:6.6,zn:4.1,L:6.1,r:1.5,cy:5.7,cz:9.5,ph:.47,F:h*1.1,oy:.57,nc:19,nr:8};
  const q=this.P,k=w*.5*(p?.985:1.02)/(q.F*q.W/this.dep(0,q.zn));q.F*=clamp(k,p?.6:1,1.35);
  if(this.o.demo)q.oy-=.09;this.build();this.paint();if(this.q!=null)this.place(true);}
 dep(y,z){const q=this.P,s=Math.sin(q.ph),c=Math.cos(q.ph);return -(y-q.cy)*s-(z-q.cz)*c;}
 pt(x,v,l=0){const q=this.P;let y,z,ny,nz;const zf=q.zn-q.L,H=q.r*Math.PI/2;
  if(v<q.L){y=0;z=q.zn-v;ny=1;nz=0;}else if(v<q.L+H){const a=(v-q.L)/q.r;z=zf-q.r*Math.sin(a);y=q.r*(1-Math.cos(a));ny=Math.cos(a);nz=Math.sin(a);}else{z=zf-q.r;y=q.r+v-q.L-H;ny=0;nz=1;}
  y+=ny*l;z+=nz*l;const s=Math.sin(q.ph),c=Math.cos(q.ph),dy=y-q.cy,dz=z-q.cz,D=-dy*s-dz*c,Y=dy*c-dz*s;return[this.w/2+q.F*x/D,this.h*q.oy-q.F*Y/D,D];}
 mat(x,v,l,s){const e=.12,a=this.pt(x,v,l),b=this.pt(x+e,v,l),c=this.pt(x,v-e,l),k=s/(e*98);return[(b[0]-a[0])*k,(b[1]-a[1])*k,(c[0]-a[0])*k,(c[1]-a[1])*k,a[0],a[1]];}
 build(){const q=this.P,n=q.nc*q.nr,lists=QUOTES.map(z=>[...new Set([...z[0]].filter(c=>HANGUL.test(c)))]),bag=[];let r=0;
  while(bag.length<n){let add=0;for(let i=0;i<lists.length&&bag.length<n;i++){const L=lists[i];while(L.length){const c=L.splice(Math.floor(seed(i*31+r*7)*L.length),1)[0];if(bag.indexOf(c)<0||r>8){bag.push(c);add++;break;}}}r++;if(!add){const k=Object.keys(byChar);while(bag.length<n)bag.push(k[Math.floor(seed(bag.length)*k.length)]);}}
  for(let i=n-1;i>0;i--){const j=Math.floor(seed(i+500)*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}
  const dx=2*q.W*.95/q.nc,dv=(q.L-.55)/q.nr;this.dx=dx;this.dv=dv;this.cells=bag.map((ch,i)=>{const c=i%q.nc,rw=Math.floor(i/q.nc);return{ch,x:(c-(q.nc-1)/2)*dx,v:.4+dv*(rw+.5),l:0,g:0,a:1,d:(Math.abs(c-(q.nc-1)/2)*.03+rw*.07)};});
  this.dust=Array.from({length:this.o.demo?16:34},(_,i)=>({ch:bag[(i*7)%n],x:(seed(i+40)*2-1)*q.W*.9,p:seed(i+80),s:.16+seed(i+120)*.2,k:.03+seed(i+160)*.045,r:seed(i+200)*6.3}));}
 paint(){const b=this.bg=document.createElement('canvas');b.width=this.w*this.d;b.height=this.h*this.d;const x=b.getContext('2d');x.scale(this.d,this.d);const w=this.w,h=this.h,q=this.P;
  let g=x.createRadialGradient(w*.5,h*.62,h*.1,w*.5,h*.55,Math.max(w,h)*.75);g.addColorStop(0,'#3a271c');g.addColorStop(.55,'#1c120d');g.addColorStop(1,'#0c0806');x.fillStyle=g;x.fillRect(0,0,w,h);
  const H=q.r*Math.PI/2,top=q.L+H+9,quad=(a,b2,x0,x1,c)=>{const p=[this.pt(x0,a),this.pt(x1,a),this.pt(x1,b2),this.pt(x0,b2)];x.fillStyle=c;x.beginPath();p.forEach((k,i)=>i?x.lineTo(k[0],k[1]):x.moveTo(k[0],k[1]));x.closePath();x.fill();};
  /* 옆면 두께 */
  for(const s of[-1,1]){x.beginPath();for(let v=-2.4;v<=top;v+=.2){const p=this.pt(s*q.W,v);v<=-2.4?x.moveTo(p[0],p[1]):x.lineTo(p[0],p[1]);}for(let v=top;v>=-2.4;v-=.2){const p=this.pt(s*(q.W+.11),v);x.lineTo(p[0],p[1]);}x.closePath();x.fillStyle='#b9aea4';x.fill();}
  const col=v=>{const st=[[-1,[74,76,104]],[q.L*.5,[88,91,122]],[q.L,[96,99,130]],[q.L+H*.55,[112,114,142]],[q.L+H,[84,86,114]],[q.L+H+2.4,[56,58,82]],[top,[34,35,54]]];for(let i=1;i<st.length;i++)if(v<=st[i][0]){const t=(v-st[i-1][0])/(st[i][0]-st[i-1][0]);return'rgb('+st[i][1].map((c,k)=>Math.round(mix(st[i-1][1][k],c,t))).join()+')';}return'rgb(34,35,54)';};
  for(let v=-2.4;v<top;v+=.1)quad(v,v+.13,-q.W,q.W,col(v));
  g=x.createRadialGradient(w*.5,h*.5,h*.15,w*.5,h*.5,Math.max(w*.62,h*.7));g.addColorStop(0,'rgba(8,8,18,0)');g.addColorStop(1,'rgba(8,8,18,.62)');x.fillStyle=g;x.fillRect(0,0,w,h);}
 hit(px,py){const q=this.P;let b=-1,m=1e9;this.cells.forEach((c,i)=>{const p=this.pt(c.x,c.v),r=this.pt(c.x+this.dx,c.v)[0]-p[0],dx=(px-p[0])/r,u=this.pt(c.x,c.v+this.dv)[1]-p[1],dy=(py-p[1])/u,k=dx*dx+dy*dy;if(k<m){m=k;b=i;}});return m<.75?b:-1;}
 pick(i){const c=this.cells[i];if(!c)return;let L=byChar[c.ch];if(this.o.demo)L=L.filter(k=>QUOTES[k][0].length<30);if(!L.length)return this.random();let q=L.find(k=>!this.recent.includes(k));if(q==null)q=L[Math.floor(Math.random()*L.length)];this.recent.push(q);if(this.recent.length>8)this.recent.shift();
  this.sel=i;this.q=q;this.hitCh=c.ch;this.idle=0;this.waves.push({x:c.x,v:c.v,t:this.t});if(this.waves.length>3)this.waves.shift();
  this.rib.forEach(r=>{if(!r.end)r.end=this.t;});const W=this.P.W,to=clamp(c.x*.3+(seed(i+this.t)-.5)*2,-W*.5,W*.5),sd=to>0?-1:1;this.rib.push({x:c.x,v:c.v,to:clamp(to+sd*W*.42,-W*.72,W*.72),t:this.t+.16,hue:true,k:.8},{x:c.x,v:c.v,to,t:this.t,hue:false,k:1});if(this.rib.length>6)this.rib.splice(0,2);
  this.fly.forEach(f=>{this.old.push({ch:f.ch,tone:f.tone,m:f.now||f.to,t:this.t,vx:(Math.random()-.5)*50,vy:-26-Math.random()*50,r:(Math.random()-.5)*1.3});});if(this.old.length>120)this.old.splice(0,this.old.length-120);
  this.place(false,c);if(this.o.onQuote)this.o.onQuote(QUOTES[q]);}
 random(){const n=this.cells.length;let i;do{i=Math.floor(Math.random()*n);}while(i===this.sel);this.pick(i);}
 place(settled,src){const x=this.x,[txt,au]=QUOTES[this.q],W=Math.min(this.w*.86,this.o.demo?this.w*.84:820),narrow=this.w<620;let lines=txt.split('\n');
  const F=(this.o.demo?.075:narrow?.08:.064)*Math.min(this.h,this.w*1.1),fmax=this.o.demo?30:narrow?31:50;let f=Math.min(F,fmax);const meas=(s,z)=>{x.font='700 '+z+'px '+SERIF;return x.measureText(s).width;};
  const wrap=z=>{const o=[];lines.forEach(l=>{let cur='';l.split(' ').forEach(wd=>{const n=cur?cur+' '+wd:wd;if(meas(n,z)>W&&cur){o.push(cur);cur=wd;}else cur=n;});o.push(cur);});return o;};
  let L=wrap(f);while(L.length>(narrow?4:lines.length)&&f>17){f-=1;L=wrap(f);}
  let lh=f*1.5,y0=0;const top=this.o.demo?this.h*.13:this.h*(narrow?.2:.21),end=this.pt(0,this.cells[this.cells.length-1].v)[1]-16,put=()=>{lh=f*1.5;y0=Math.max(top,this.h*(narrow?.3:.31)-L.length*lh/2);if(!this.o.demo)y0=Math.min(y0,end-L.length*lh-f*.28);};put();while(!this.o.demo&&y0<Math.min(top,96+f*.5)&&f>17){f-=1;L=wrap(f);put();}
  const pool={};this.cells.forEach((c,i)=>(pool[c.ch]=pool[c.ch]||[]).push(i));const A=[];let n=0;x.save();x.setTransform(1,0,0,1,0,0);
  L.forEach((l,j)=>{const wd=meas(l,f);[...l].forEach((ch,i)=>{if(ch===' ')return;const a=meas(l.slice(0,i),f),b=meas(l.slice(0,i+1),f),px=this.w/2-wd/2+(a+b)/2,py=y0+j*lh,k=f/98,hitc=ch===this.hitCh;const P=pool[ch],ci=hitc&&src?this.sel:P&&P.length?P[Math.floor(Math.random()*P.length)]:Math.floor(Math.random()*this.cells.length);
   A.push({ch,tone:hitc?'g':'q',ci,to:[k,0,0,k,px,py],t0:settled?-9:this.t+.35+n*.028+Math.random()*.18,j:n});n++;});});x.restore();
  this.fly=A;this.auth={s:au,y:y0+L.length*lh+f*.28,z:Math.max(13,f*.42),t:settled?-9:this.t+1.5+n*.028};}
 strip(r,a,b,wd,fill){const N=46,x=this.x,Lp=[],Rp=[];for(let i=0;i<=N;i++){const v=mix(a,b,i/N),c=this.rx(r,v),w=wd*(1-.25*i/N),p=this.pt(c-w,v,.02),q=this.pt(c+w,v,.02);Lp.push(p);Rp.push(q);}x.beginPath();Lp.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));for(let i=N;i>=0;i--)x.lineTo(Rp[i][0],Rp[i][1]);x.closePath();x.fillStyle=fill;x.fill();}
 rx(r,v){const E=this.P.L+this.P.r*1.57+4.6;return r.x+(r.to-r.x)*sm((v-r.v)/(E-r.v))+Math.sin((v-r.v)*.8)*.12;}
 ribbon(r){if(this.t<r.t)return;const q=this.P,E=q.L+q.r*1.57+4.6,h=mix(r.v,E,out3((this.t-r.t)/1.25)),tl=r.end?mix(r.v,E,sm((this.t-r.end)/.9)):r.v;if(h-tl<.05)return;const x=this.x,p0=this.pt(this.rx(r,r.v),r.v),p1=this.pt(this.rx(r,E),E),age=this.t-r.t,dim=r.end?1-sm((this.t-r.end)/.9):mix(1,.55,sm((age-1.6)/1.5));
  const G=(a,m)=>{const g=x.createLinearGradient(p0[0],p0[1],p1[0],p1[1]),c=r.hue?['52,70,255','48,104,255','90,170,255']:['110,255,214','60,226,224','70,140,250'];g.addColorStop(0,`rgba(${c[0]},${a})`);g.addColorStop(.42,`rgba(${c[1]},${a*.95})`);g.addColorStop(.72,`rgba(${c[2]},${a*.6})`);g.addColorStop(1,`rgba(${c[2]},0)`);return g;};
  x.save();x.setTransform(this.d,0,0,this.d,0,0);x.globalAlpha=1;x.globalCompositeOperation='screen';const kk=r.k*(q.W<3?.72:1);this.strip(r,tl,h,.7*kk,G(.12*dim));this.strip(r,tl,h,.42*kk,G(.3*dim));this.strip(r,tl,h,.22*kk,G(.95*dim));this.strip(r,tl,h,.07*kk,G(.8*dim));
  /* 빛을 따라 흐르는 결 */
  for(let i=0;i<7;i++){const u=(i/7+this.t*.24)%1,v=mix(r.v,E,u);if(v<tl||v>h-.35)continue;this.strip(r,v,v+.34,.05,`rgba(235,255,255,${.6*dim*(1-u)})`);}
  x.restore();}
 set(m){this.x.setTransform(this.d*m[0],this.d*m[1],this.d*m[2],this.d*m[3],this.d*m[4],this.d*m[5]);}
 draw(dt){const x=this.x,q=this.P;if(!this.w)return;this.t+=dt;const t=this.t;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.drawImage(this.bg,0,0);
  /* 떠다니는 글자 */
  const H=q.r*1.57,shy=this.fly.length?1-.62*sm((t-this.auth.t+1.4)/1.2):1;for(const s of this.dust){const u=(s.p+t*s.k)%1,v=mix(q.L-.4,q.L+H+3.6,u),a=Math.sin(u*Math.PI);x.globalAlpha=.34*a*a*shy;this.set(this.mat(s.x+Math.sin(t*.4+s.r)*.18,v,.05,s.s));x.rotate(Math.sin(t*.3+s.r)*.5);x.drawImage(sprite(s.ch,'w'),-64,-64);}
  /* 선택한 칸 */
  const S=this.cells[this.sel];const tile=(c,col,al,g=.47)=>{x.setTransform(this.d,0,0,this.d,0,0);x.globalAlpha=al;const a=this.dx*g,b=this.dv*g,l=c.l,p=[this.pt(c.x-a,c.v-b,l),this.pt(c.x+a,c.v-b,l),this.pt(c.x+a,c.v+b,l),this.pt(c.x-a,c.v+b,l)];x.beginPath();p.forEach((k,i)=>i?x.lineTo(k[0],k[1]):x.moveTo(k[0],k[1]));x.closePath();if(col[0]==='s'){x.strokeStyle='#b8fff0';x.lineWidth=2;x.stroke();}else{x.fillStyle=col;x.fill();}};
  if(S){x.save();x.shadowColor='rgba(60,80,255,.9)';x.shadowBlur=26*this.d;tile(S,'#2a35da',.95);x.restore();}
  if(this.focus>=0&&this.kb)tile(this.cells[this.focus],'stroke',.95);
  for(const r of this.rib)this.ribbon(r);
  /* 글자판 */
  const hov=this.ptr;for(let i=0;i<this.cells.length;i++){const c=this.cells[i];let l=0,g=0;if(hov){const dx=(c.x-hov.x)/1.25,dv=(c.v-hov.v)/1.05,k=Math.exp(-(dx*dx+dv*dv)*1.6);l=k*.55;g=k;}
   for(const w of this.waves){const a=t-w.t;if(a>1.6)continue;const D=Math.hypot(c.x-w.x,c.v-w.v)-a*7.5,k=Math.exp(-D*D*2.4)*(1-a/1.6);l+=k*.42;g+=k*.9;}
   c.l+=(l-c.l)*Math.min(1,dt*14);c.g+=(clamp(g)-c.g)*Math.min(1,dt*12);const intro=sm((t-c.d)/.6),lit=i===this.sel?1:c.g;x.globalAlpha=(.66+.34*lit)*intro;this.set(this.mat(c.x,c.v,c.l+(1-intro)*.8,.4*(1+c.l*.35)));x.drawImage(sprite(c.ch,lit>.55&&i!==this.sel?'g':'w'),-64,-64);}
  /* 흩어지는 이전 문장 */
  this.old=this.old.filter(o=>t-o.t<1);for(const o of this.old){const a=t-o.t,m=o.m;x.globalAlpha=(1-a)*(1-a)*.9;this.set([m[0],m[1],m[2],m[3],m[4]+o.vx*a,m[5]+o.vy*a]);x.rotate(o.r*a);x.drawImage(sprite(o.ch,o.tone),-64,-64);}
  /* 떠오르는 문장 */
  const R=this.rib[this.rib.length-1];for(const f of this.fly){const u=(t-f.t0)/1.15;if(u<=0)continue;let m=f.to;if(u<1){if(CALM){x.globalAlpha=u;}else{const c=this.cells[f.ci],a=this.mat(c.x,c.v,.1,.4),e=sm(u),bv=q.L+H*.7,b=R?this.pt(mix(this.rx(R,bv),c.x,.35),bv,.4):[this.w/2,this.h*.45],k=1-e,px=k*k*a[4]+2*k*e*b[0]+e*e*m[4],py=k*k*a[5]+2*k*e*b[1]+e*e*m[5];const z=[mix(a[0],m[0],e),mix(a[1],m[1],e),mix(a[2],m[2],e),mix(a[3],m[3],e),px,py];m=z;x.globalAlpha=clamp(u*5);}}else{x.globalAlpha=1;if(!CALM)m=[m[0],0,0,m[3],m[4],m[5]+Math.sin(t*1.1+f.j*.7)*1.1];}
   f.now=m;this.set(m);x.drawImage(sprite(f.ch,f.tone),-64,-64);}
  const A=this.auth;if(A.s){const a=sm((t-A.t)/.7);if(a>0){x.setTransform(this.d,0,0,this.d,0,0);x.globalAlpha=a*.86;x.fillStyle='#e6e8f6';x.font='600 '+A.z+'px '+SANS;x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(10,12,34,.95)';x.shadowBlur=10*this.d;x.fillText(A.s,this.w/2,A.y+(1-a)*8);x.shadowBlur=0;}}
  x.globalAlpha=1;this.idle+=dt;if(this.idle>(this.o.demo?6.5:16))this.random();}
 move(px,py){const i=this.hit(px,py);const q=this.P;let b=null;if(i>=0){const c=this.cells[i];b={x:c.x,v:c.v};const p=this.pt(c.x,c.v),r=this.pt(c.x+this.dx,c.v)[0]-p[0],u=this.pt(c.x,c.v+this.dv)[1]-p[1];b.x+=(px-p[0])/r*this.dx;b.v+=(py-p[1])/u*this.dv;}this.ptr=b;return i;}
}

/* ---------- 공든 탑 (목탑) ---------- */
const rgb=(c,k=1,b=[8,12,22])=>'rgb('+c.map((v,i)=>Math.round(mix(b[i],v,k))).join()+')';
const TILE=[74,84,98],RED=[158,58,40],JADE=[46,128,112];
class Tower{
 constructor(cv,o={}){this.cv=cv;this.x=cv.getContext('2d');this.o=o;this.t=0;this.size();this.reset();}
 size(){const c=this.cv,w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const d=Math.min(devicePixelRatio||1,2);if(w===this.w&&h===this.h)return;this.w=w;this.h=h;c.width=w*d;c.height=h*d;this.d=d;this.S=this.o.demo?Math.min(w*.5/5,h*.09):clamp(Math.min(w*.46/5,h*.085),24,66);}
 reset(){this.b=[{x:0,w:5}];this.drop=[];this.fx=[];this.n=0;this.combo=0;this.cam=0;this.z=1;this.state=this.o.demo?'play':'ready';this.spawn();}
 amp(){return Math.min(4.6,this.w/2/this.S-.4);}
 speed(){return Math.min(4.2+this.n*.3,17);}
 spawn(){const p=this.b[this.b.length-1],s=this.n%2?1:-1;this.c={x:s*this.amp(),w:p.w,dir:-s,k:0};}
 start(){this.reset();this.state='play';}
 place(){if(this.state!=='play')return;const c=this.c,p=this.b[this.b.length-1],y=this.b.length;let dx=c.x-p.x;const tol=Math.min(.11,p.w*.1);
  if(Math.abs(dx)<=tol){c.x=p.x;this.combo++;this.fx.push({x:p.x,w:p.w,y,t:this.t,n:this.combo});dx=0;}else{this.combo=0;const ov=p.w-Math.abs(dx);if(ov<=0.04){this.drop.push({x:c.x,w:c.w,y,t:this.t,n:y,vx:c.dir*1.6,s:Math.sign(dx)});this.c=null;this.state='over';this.tover=this.t;if(this.o.onOver)this.o.onOver(this.n);return;}
   const cw=c.w-ov,l=dx>0;this.drop.push({x:l?p.x+p.w/2+cw/2:p.x-p.w/2-cw/2,w:cw,y,t:this.t,n:y,vx:Math.sign(dx)*1.5,s:Math.sign(dx)});c.x=(p.x+c.x)/2;c.w=ov;}
  this.b.push({x:c.x,w:c.w,t:this.t});this.n++;if(this.o.onScore)this.o.onScore(this.n);this.spawn();}
 Y(y){return this.base-(y-this.cam)*this.S*this.z*.92;}
 block(x,w,y,n,o={}){const g=this.x,s=this.S*this.z,X=this.w/2+(x-w/2)*s,W=w*s,h=.92*s,T=this.Y(y+1)+(o.sq||0),B=this.Y(y),gold=(n+1)%10===0;
  const e=Math.min(.42*s,W*.3+.1*s),rh=h*.5,ey=T+rh,wy=ey+h*.09;/* e: 처마 길이, ey: 처마 끝 높이 */
  /* 몸체 */
  const G=g.createLinearGradient(X,0,X+W,0);G.addColorStop(0,rgb(RED,.62));G.addColorStop(.3,rgb(RED,1));G.addColorStop(1,rgb(RED,.5));g.fillStyle=G;g.fillRect(X,ey-h*.1,W,B-ey+h*.1+.5);
  g.fillStyle='rgba(8,8,16,.5)';g.fillRect(X,ey-h*.1,W,h*.17);
  if(s>9){const st=.62,a=Math.ceil((x-w/2)/st),b=Math.floor((x+w/2)/st),py=ey+h*.08,ph=B-py;
   /* 창호와 기둥: 칸은 화면 좌표에 고정돼 잘린 자리도 이어져 보인다 */
   for(let i=a-1;i<=b;i++){const l=Math.max(X,this.w/2+(i*st+.07)*s),r=Math.min(X+W,this.w/2+((i+1)*st-.07)*s);if(r-l<.1*s)continue;const on=seed(i*17.3+n*41.7)>.3;g.fillStyle=on?`rgba(255,${208+seed(i+n*3)*22|0},140,.96)`:'rgba(46,24,22,.9)';g.fillRect(l,py,r-l,ph*.78);
    g.fillStyle=on?'rgba(112,52,26,.72)':'rgba(120,58,40,.45)';const t=Math.max(.7,s*.022),c=(r-l)/3;for(let k=1;k<3;k++)g.fillRect(l+c*k-t/2,py,t,ph*.78);g.fillRect(l,py+ph*.36,r-l,t);}
   g.fillStyle=rgb([196,84,54],.95);for(let i=a;i<=b;i++)g.fillRect(this.w/2+(i*st-.045)*s,ey,.09*s,B-ey);
   g.fillStyle=rgb(RED,.45);g.fillRect(X,B-ph*.2,W,ph*.2);}
  /* 단청 */
  g.fillStyle=rgb(JADE,.92);g.fillRect(X-e*.34,ey-h*.03,W+e*.68,h*.09);if(s>16){const q=.17*s;for(let u=X-e*.3,i=0;u<X+W+e*.3-q*.4;u+=q,i++){g.fillStyle=i%2?'#e9b44c':'#d8604a';g.fillRect(u,ey-h*.012,q*.46,h*.05);}}
  /* 기와지붕 */
  const c=gold?[196,150,62]:TILE,L=X-e,R=X+W+e,up=h*.17,ins=Math.min(W*.18,.3*s),A=X+ins,Z=X+W-ins,mid=(L+R)/2;
  const roof=()=>{g.beginPath();g.moveTo(A,T);g.quadraticCurveTo(X-e*.1,ey-h*.12,L,ey-up);g.quadraticCurveTo(L+e*.55,ey+h*.02,X+Math.min(e,W*.3),ey+h*.03);g.lineTo(X+W-Math.min(e,W*.3),ey+h*.03);g.quadraticCurveTo(R-e*.55,ey+h*.02,R,ey-up);g.quadraticCurveTo(X+W+e*.1,ey-h*.12,Z,T);g.closePath();};
  roof();const K=g.createLinearGradient(0,T,0,ey);K.addColorStop(0,rgb(c,1.22));K.addColorStop(.55,rgb(c,.82));K.addColorStop(1,rgb(c,.5));g.fillStyle=K;g.fill();
  if(s>9){g.save();roof();g.clip();g.lineWidth=Math.max(.8,s*.034);const N=Math.max(4,Math.round((R-L)/(.17*s)));for(let i=1;i<N;i++){const u=i/N,x0=mix(A,Z,u),x1=mix(L,R,u);g.strokeStyle=i%2?'rgba(8,12,24,.5)':'rgba(205,220,236,.2)';g.beginPath();g.moveTo(x0,T);g.quadraticCurveTo(mix(x0,x1,.42),ey-h*.16,x1,ey+h*.06);g.stroke();}g.restore();}
  /* 처마 끝선과 용마루 */
  g.strokeStyle=gold?'#ffe09a':'rgba(214,226,240,.62)';g.lineWidth=Math.max(1,s*.036);g.lineCap='round';g.beginPath();g.moveTo(L,ey-up);g.quadraticCurveTo(L+e*.55,ey+h*.02,X+Math.min(e,W*.3),ey+h*.03);g.lineTo(X+W-Math.min(e,W*.3),ey+h*.03);g.quadraticCurveTo(R-e*.55,ey+h*.02,R,ey-up);g.stroke();
  g.fillStyle=rgb(c,.62);g.fillRect(A-s*.03,T-s*.035,Z-A+s*.06,s*.1);
  /* 풍경 */
  if(s>20){const sw=Math.sin(this.t*2.2+n)*.18;for(const q of[L+e*.12,R-e*.12]){g.save();g.translate(q,ey-up*.7);g.rotate(sw);g.strokeStyle='rgba(226,190,110,.8)';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.lineTo(0,s*.09);g.stroke();g.fillStyle='#e2b95e';g.beginPath();g.moveTo(-s*.035,s*.17);g.lineTo(-s*.022,s*.08);g.lineTo(s*.022,s*.08);g.lineTo(s*.035,s*.17);g.fill();g.restore();}}}
 /* 상륜부: 탑을 다 쌓은 뒤 꼭대기에 올린다 */
 finial(x,y,k){const g=this.x,s=Math.max(this.S*this.z,7)*k,X=this.w/2+x*this.S*this.z,Y=this.Y(y);g.save();g.translate(X,Y);g.fillStyle='#e2b95e';g.fillRect(-s*.035,-s*1.9,s*.07,s*1.9);g.fillRect(-s*.3,-s*.16,s*.6,s*.16);for(let i=0;i<5;i++){const r=s*(.27-i*.034);g.beginPath();g.ellipse(0,-s*(.42+i*.22),r,s*.06,0,0,7);g.fill();}g.beginPath();g.arc(0,-s*1.74,s*.11,0,7);g.fill();g.beginPath();g.moveTo(-s*.06,-s*1.82);g.lineTo(0,-s*2.1);g.lineTo(s*.06,-s*1.82);g.fill();g.restore();}
 sky(){const g=this.x,w=this.w,h=this.h,k=this.o.demo?.35:clamp(this.cam/42),G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,rgb([7,10,28],k,[17,26,48]));G.addColorStop(.62,rgb([26,34,72],k,[62,74,104]));G.addColorStop(1,rgb([48,58,104],k,[140,128,132]));g.fillStyle=G;g.fillRect(0,0,w,h);
  for(let i=0;i<80;i++){const y=(seed(i+7)*1.6*h+this.cam*this.S*.1)%(h*1.6)-h*.3,a=clamp(.16+k*1.1-seed(i+90)*.4-(y/h)*.35,0,.9);if(a<=0)continue;g.fillStyle=`rgba(244,240,224,${a*(.6+.4*Math.sin(this.t*1.4+i))})`;const r=.6+seed(i+30)*1.3;g.fillRect(seed(i)*w,y,r,r);}
  /* 보름달 */
  const R=Math.min(w,h)*(this.o.demo?.13:.12),mx=w*(w<620?.2:.23),my=h*(this.o.demo?.24:.27)+Math.min(this.cam*this.S*.012,h*.06);let M=g.createRadialGradient(mx,my,R*.8,mx,my,R*3.4);M.addColorStop(0,'rgba(255,238,196,.34)');M.addColorStop(1,'rgba(255,238,196,0)');g.fillStyle=M;g.fillRect(0,0,w,h);g.fillStyle='#f6e8c4';g.beginPath();g.arc(mx,my,R,0,7);g.fill();g.save();g.beginPath();g.arc(mx,my,R,0,7);g.clip();for(const q of[[-.34,-.22,.62],[.22,.05,.5],[-.12,.5,.55],[.42,-.45,.34]]){const V=g.createRadialGradient(mx+q[0]*R,my+q[1]*R,0,mx+q[0]*R,my+q[1]*R,q[2]*R);V.addColorStop(0,'rgba(178,150,104,.3)');V.addColorStop(1,'rgba(178,150,104,0)');g.fillStyle=V;g.fillRect(mx-R,my-R,R*2,R*2);}g.restore();
  /* 수묵 산과 안개 */
  const u=this.S*this.z,by=this.base+this.cam*u*.3,m=Math.min(1,h/760)*(w<620?.8:1),mt=[[.0052,190,-150,[104,112,140],.5],[.0074,150,-86,[66,76,104],.72],[.0108,96,-28,[36,46,68],1]];
  mt.forEach((q,L)=>{const yb=by+q[2]*m*.55,ds=this.cam*u*(.05*(2-L)),f=X=>{const v=X-w/2+L*431;return yb+ds-(Math.abs(Math.sin(v*q[0]+L*1.7))*.62+Math.abs(Math.sin(v*q[0]*2.3+L))*.27+Math.sin(v*q[0]*7.1)*.045)*q[1]*m;};if(yb-q[1]*m>h+20)return;g.beginPath();g.moveTo(0,h+400);for(let X=0;X<=w+8;X+=8)g.lineTo(X,f(X));g.lineTo(w,h+400);g.closePath();const S=g.createLinearGradient(0,yb+ds-q[1]*m,0,yb+ds+70*m);S.addColorStop(0,rgb(q[3],1-.45*k));S.addColorStop(1,rgb([150,150,168],.62-.35*k));g.globalAlpha=q[4];g.fillStyle=S;g.fill();g.globalAlpha=1;});
  /* 구름 띠: 높이 오르면 탑 사이로 흐른다 */
  for(let i=0;i<9;i+=w<620?2:1){const cy=by-(i*5.2+2.2)*u*.92*.55+this.cam*u*.2,cx=((seed(i+300)*1.5*w+this.t*(5+seed(i+9)*7))%(w*1.5))-w*.25;if(cy<-60||cy>h+40)continue;this.cloud(cx,cy,(.7+seed(i+320)*.7)*m,.11+.06*k);}}
 cloud(x,y,k,a){const g=this.x;g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=`rgba(226,228,238,${a})`;for(const q of[[-120,0,210,16],[-60,-17,170,18],[-150,17,150,14],[10,15,150,14]]){g.beginPath();g.roundRect(q[0],q[1],q[2],q[3],q[3]/2);g.fill();}g.restore();}
 draw(dt){if(!this.w)return;const g=this.x;this.t+=dt;g.setTransform(this.d,0,0,this.d,0,0);const N=this.b.length,H=this.h;let z=1,cam=Math.max(0,N-(this.o.demo?3.4:H*.34/this.S));
  if(this.state==='over'&&this.t-this.tover>.55){z=clamp(H*(this.w<620?.42:.5)/(N*this.S*.92+this.S*2),.12,1);cam=0;}this.base=H*(this.state==='over'&&this.t-this.tover>.55&&z<1?.9:this.o.demo?.68:.8);
  const e=1-Math.exp(-dt*(this.state==='over'?3:6));this.cam+=(cam-this.cam)*e;this.z+=(z-this.z)*e;if(this._b==null)this._b=this.base;this._b+=(this.base-this._b)*e;this.base=this._b;
  this.sky();const s=this.S*this.z;
  /* 기단과 돌계단 */
  const cx=this.w/2,gy=this.Y(0);for(const q of[[3.05,0,.34],[3.5,.34,.4],[4.05,.74,.5]]){const Q=g.createLinearGradient(cx-q[0]*s,0,cx+q[0]*s,0);Q.addColorStop(0,'#5d6270');Q.addColorStop(.35,'#969aa3');Q.addColorStop(1,'#4b505e');g.fillStyle=Q;g.fillRect(cx-q[0]*s,gy+q[1]*s,q[0]*2*s,q[2]*s+1);g.fillStyle='rgba(236,238,244,.38)';g.fillRect(cx-q[0]*s,gy+q[1]*s,q[0]*2*s,Math.max(1,s*.05));g.fillStyle='rgba(20,24,38,.28)';for(let k=-3;k<=3;k++)g.fillRect(cx+(k*1.05+(q[1]?.5:0))*s,gy+(q[1]+.06)*s,Math.max(1,s*.025),(q[2]-.06)*s);}
  for(let k=0;k<5;k++){g.fillStyle=k%2?'#a9adb5':'#8e929c';g.fillRect(cx-(.62+k*.05)*s,gy+k*.25*s,(1.24+k*.1)*s,.26*s);g.fillStyle='rgba(20,24,38,.35)';g.fillRect(cx-(.62+k*.05)*s,gy+(k*.25+.2)*s,(1.24+k*.1)*s,.05*s);}
  const E=g.createLinearGradient(0,gy+1.2*s,0,H);E.addColorStop(0,'#2b3340');E.addColorStop(1,'#141a26');g.fillStyle=E;g.fillRect(0,gy+1.24*s,this.w,H);const F=g.createLinearGradient(0,gy+.5*s,0,gy+2.1*s);F.addColorStop(0,'rgba(176,176,192,0)');F.addColorStop(.46,'rgba(176,176,192,.34)');F.addColorStop(1,'rgba(176,176,192,0)');g.fillStyle=F;g.fillRect(0,gy+.5*s,this.w,1.6*s);
  this.b.forEach((b,i)=>{if(this.Y(i)<-20||this.Y(i+1)>H+60)return;const q=b.t?clamp((this.t-b.t)/.16):1;this.block(b.x,b.w,i,i,{sq:(1-q)*s*.12});});
  this.drop=this.drop.filter(o=>this.t-o.t<1.8);for(const o of this.drop){const a=this.t-o.t;g.save();const cx=this.w/2+(o.x+o.vx*a)*s,cy=this.Y(o.y+.5)+(-1.2*a+11*a*a)*s;g.translate(cx,cy);g.rotate(o.s*a*1.5);g.translate(-this.w/2-o.x*s,-this.Y(o.y+.5));g.globalAlpha=clamp(2.4-a*1.5);this.block(o.x,o.w,o.y,o.n);g.restore();}
  if(this.c&&this.state!=='over'){const c=this.c,A=this.amp();if(this.state==='play'){c.x+=c.dir*this.speed()*dt*(this.o.demo?.62:1);if(c.x>A){c.x=2*A-c.x;c.dir=-1;}if(c.x<-A){c.x=-2*A-c.x;c.dir=1;}}
   const p=this.b[N-1];g.strokeStyle='rgba(255,238,196,.26)';g.setLineDash([4,6]);g.lineWidth=1;for(const k of[-1,1]){const X=this.w/2+(p.x+k*p.w/2)*s;g.beginPath();g.moveTo(X,this.Y(N));g.lineTo(X,this.Y(N+3.2));g.stroke();}g.setLineDash([]);
   if(this.state==='play')this.block(c.x,c.w,N,N);
   if(this.o.demo){const d=Math.abs(c.x-p.x),w=this.want==null?(this.want=(seed(this.n*3.1+this.t)-.3)*.5):this.want;if((c.x-p.x)*c.dir>-Math.abs(w)*.5-.02&&(c.x-p.x)*c.dir<.5&&d<.45){this.place();this.want=null;if(this.n>=17||this.b[this.b.length-1].w<1.2){this.reset();}}}}
  if(this.state==='over'&&this.t-this.tover>1){const p=this.b[N-1],q=sm((this.t-this.tover-1)/.5);g.globalAlpha=q;this.finial(p.x,N+(1-q)*1.6,1.05);g.globalAlpha=1;}
  this.fx=this.fx.filter(f=>this.t-f.t<.8);for(const f of this.fx){const a=(this.t-f.t)/.8,X=this.w/2+f.x*s,Yt=this.Y(f.y),r=(f.w/2+.5+out3(a)*.9)*s;const L=g.createLinearGradient(X-r,0,X+r,0);L.addColorStop(0,'rgba(255,214,120,0)');L.addColorStop(.5,`rgba(255,232,170,${(1-a)*.95})`);L.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=L;g.fillRect(X-r,Yt-s*.05*(1-a)-1,r*2,s*.1*(1-a)+2);
   for(let i=0;i<14;i++){const v=seed(i+f.y*9)*6.28,d=(.3+seed(i+f.y*5)*.9)*out3(a)*s;g.globalAlpha=(1-a)*.9;g.fillStyle='#ffdf9a';g.beginPath();g.arc(X+(i%2?1:-1)*f.w/2*s+Math.cos(v)*d,Yt+Math.sin(v)*d*.7,s*.035+.6,0,7);g.fill();}g.globalAlpha=1;
   if(!this.o.demo&&f===this.fx[this.fx.length-1]){g.globalAlpha=1-a*a;g.fillStyle='#ffeec2';g.font='700 '+Math.round(clamp(s*.5,16,26))+'px '+SANS;g.textAlign='center';g.fillText(f.n>1?f.n+'번 연속 딱 맞았습니다':'딱 맞았습니다',this.w/2,this.Y(f.y+3.1)-a*16);g.globalAlpha=1;}}}
}

/* ---------- 반복 실행 ---------- */
const run=new Set();let last=0,raf=0;
function tick(n){raf=run.size?requestAnimationFrame(tick):0;const dt=Math.min(.04,(n-last)/1000||.016);last=n;run.forEach(o=>o.draw(dt));}
function play(o){run.add(o);if(!raf&&!window.__noLoop){last=performance.now();raf=requestAnimationFrame(tick);}}
const stop=o=>run.delete(o);
addEventListener('resize',()=>{[Q,T,...demos].forEach(o=>{if(o){o.size();if(!run.has(o)&&o.w)o.draw(0);}});});

/* ---------- 화면 연결 ---------- */
const $=i=>document.getElementById(i);let Q=null,T=null,back=null;const demos=[];
const lock=v=>{document.documentElement.style.overflow=v?'hidden':'';};
function open(el,b){back=b||document.activeElement;el.hidden=false;void el.offsetWidth;el.classList.add('open');lock(true);demos.forEach(stop);el.focus({preventScroll:true});}
function shut(el){el.classList.remove('open');lock(false);setTimeout(()=>{if(!el.classList.contains('open'))el.hidden=true;},350);if(back&&back.focus)back.focus({preventScroll:true});demos.forEach(d=>{if(d.vis)play(d);});}
const qs=$('quoteStage'),qc=$('quoteCanvas');
function openQ(b){open(qs,b);if(!Q){Q=new LetterTable(qc,{onQuote:q=>{$('quoteLive').textContent=q[0].replace('\n',' ')+' '+q[1];}});}Q.size();Q.t=0;Q.q=null;Q.fly=[];Q.old=[];Q.rib=[];Q.waves=[];Q.sel=-1;Q.auth={s:''};Q.idle=13.6;Q.ptr=null;Q.kb=false;play(Q);}
function closeQ(){stop(Q);shut(qs);}
if(qs){qc.addEventListener('pointermove',e=>{const r=qc.getBoundingClientRect(),i=Q.move(e.clientX-r.left,e.clientY-r.top);qc.style.cursor=i>=0?'pointer':'default';Q.kb=false;});qc.addEventListener('pointerleave',()=>{Q.ptr=null;});
 qc.addEventListener('pointerdown',e=>{const r=qc.getBoundingClientRect(),i=Q.move(e.clientX-r.left,e.clientY-r.top);qs.classList.add('used');if(i>=0)Q.pick(i);if(e.pointerType!=='mouse')setTimeout(()=>{if(Q)Q.ptr=null;},350);});
 $('quoteNext').addEventListener('click',()=>{qs.classList.add('used');Q.random();});$('closeQuotes').addEventListener('click',closeQ);}
const gs=$('gameStage'),gc=$('gameCanvas');let best=0;try{best=+localStorage.getItem('towerBest')||0;}catch(e){}
const showBest=()=>{$('gBest').textContent=best+'층';};
function openT(b){open(gs,b);if(!T)T=new Tower(gc,{onScore:n=>{$('gScore').textContent=n;gs.classList.toggle('learn',n<3);},onOver:n=>{const nb=n>best;if(nb){best=n;try{localStorage.setItem('towerBest',n);}catch(e){}}showBest();$('gFinal').textContent=n+'층까지 쌓았습니다';$('gMsg').textContent=nb&&n>0?'최고 기록을 새로 세웠습니다.':'최고 기록은 '+best+'층입니다.';setTimeout(()=>{if(T.state==='over'){$('gOver').hidden=false;gs.classList.add('ended');}},900);}});T.size();T._b=null;T.reset();$('gScore').textContent='0';showBest();$('gStart').hidden=false;$('gOver').hidden=true;gs.classList.remove('playing','ended');play(T);}
function startT(){$('gStart').hidden=true;$('gOver').hidden=true;gs.classList.remove('ended');gs.classList.add('playing','learn');$('gScore').textContent='0';T._b=null;T.start();gs.focus({preventScroll:true});}
function closeT(){stop(T);shut(gs);}
function act(){if(T.state==='play')T.place();else if(T.state==='ready')startT();else if(T.t-T.tover>1)startT();}
if(gs){gc.addEventListener('pointerdown',e=>{e.preventDefault();if(T.state==='play')T.place();});$('gPlayBtn').addEventListener('click',startT);$('gRetryBtn').addEventListener('click',startT);$('closeGame').addEventListener('click',closeT);}
addEventListener('keydown',e=>{const qo=qs&&qs.classList.contains('open'),go=gs&&gs.classList.contains('open');if(!qo&&!go)return;if(e.key==='Escape'){qo?closeQ():closeT();return;}
 if(e.key==='Tab'){const f=[...(qo?qs:gs).querySelectorAll('button')].filter(b=>b.offsetParent);if(!f.length)return;const i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();return;}
 if(go&&(e.code==='Space'||e.key==='Enter')){if(document.activeElement===$('closeGame'))return;e.preventDefault();if(!e.repeat)act();return;}
 if(qo){const n=Q.P.nc,m=Q.cells.length,k={ArrowLeft:-1,ArrowRight:1,ArrowUp:n,ArrowDown:-n}[e.key];if(k){e.preventDefault();Q.kb=true;Q.focus=Q.focus<0?Math.floor(m/2):clamp(Q.focus+k,0,m-1);const c=Q.cells[Q.focus];Q.ptr={x:c.x,v:c.v};qs.focus();}else if((e.key==='Enter'||e.code==='Space')&&document.activeElement===qs){e.preventDefault();qs.classList.add('used');Q.focus>=0&&Q.kb?Q.pick(Q.focus):Q.random();}}});
addEventListener('keyup',e=>{if(e.code==='Space'&&gs&&gs.classList.contains('open')&&document.activeElement!==$('closeGame'))e.preventDefault();});
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{b.dataset.open==='quote'?openQ(b):openT(b);}));
/* 하단 미리보기 */
fontsReady.then(()=>{Object.keys(sprites).forEach(k=>delete sprites[k]);
 document.querySelectorAll('canvas[data-demo]').forEach(c=>{const o=c.dataset.demo==='quote'?new LetterTable(c,{demo:1}):new Tower(c,{demo:1});demos.push(o);if(o.random){o.t=2;o.random();}
  new IntersectionObserver(E=>{o.vis=E[0].isIntersecting;o.size();if(CALM){for(let i=0;i<120;i++)o.draw(.03);return;}o.vis?play(o):stop(o);}).observe(c);});});
window.__play={get Q(){return Q;},get T(){return T;},demos,openQ,openT,startT};
})();
