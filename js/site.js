/* 메뉴 색 · 진행선 · 등장 · 사진 기록 · 크게 보기 */
(function(){
'use strict';
const nav=document.querySelector('.nav'),dark=[...document.querySelectorAll('[data-dark]')],bar=document.getElementById('progress');
const reel=document.getElementById('record'),track=document.getElementById('track'),fill=document.getElementById('reelFill'),big=matchMedia('(min-width:861px)');
let span=0;
function measure(){if(!reel)return;if(big.matches){span=Math.max(0,track.scrollWidth-innerWidth);reel.style.height=(span+innerHeight)+'px';}else{span=0;reel.style.height='';track.style.transform='';}}
let busy=false;
function update(){busy=false;const h=document.documentElement;bar.style.transform='scaleX('+(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))+')';
 nav.classList.toggle('on3d',dark.some(d=>{const b=d.getBoundingClientRect();return b.top<30&&b.bottom>(d.id==='top'?92:30);}));
 if(span){const p=Math.min(1,Math.max(0,-reel.getBoundingClientRect().top/span));track.style.transform='translate3d('+(-p*span).toFixed(1)+'px,0,0)';fill.style.transform='scaleX('+p+')';}}
const ask=()=>{if(!busy){busy=true;requestAnimationFrame(update);}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{measure();ask();});addEventListener('load',()=>{measure();ask();});
document.querySelectorAll('#track img').forEach(i=>i.complete||i.addEventListener('load',()=>{measure();ask();}));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{measure();ask();});
/* 키보드로 사진을 옮겨 다닐 때 화면도 따라가게 */
if(track)track.addEventListener('focusin',e=>{if(!span)return;const r=e.target.getBoundingClientRect(),t=track.getBoundingClientRect();if(r.left>40&&r.right<innerWidth-40)return;const x=r.left-t.left-innerWidth/2+r.width/2;scrollTo({top:reel.offsetTop+Math.min(span,Math.max(0,x)),behavior:'auto'});});
const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.35});
document.querySelectorAll('.car').forEach(e=>io.observe(e));
const lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');let from=null;
document.querySelectorAll('.ph').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');from=b;li.src=i.src;li.alt=i.alt;lc.textContent=b.parentElement.querySelector('figcaption').textContent;lb.showModal();}));
document.querySelectorAll('.see').forEach(b=>b.addEventListener('click',()=>{from=b;li.src=b.dataset.img;li.alt=b.dataset.cap;lc.textContent=b.dataset.cap;lb.showModal();}));
lb.addEventListener('click',()=>lb.close());lb.addEventListener('close',()=>{if(from)from.focus({preventScroll:true});});
measure();update();
})();
