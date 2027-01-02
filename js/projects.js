/* 프로젝트 종류별로 골라 보기 */
(function(){
'use strict';
const list=[...document.querySelectorAll('.pj')],btns=[...document.querySelectorAll('.flt button')];
const has=(p,f)=>f==='all'||p.dataset.kind===f;
btns.forEach(b=>{const n=document.createElement('b');n.textContent=list.filter(p=>has(p,b.dataset.f)).length;b.append(n);
 b.addEventListener('click',()=>{btns.forEach(x=>x.setAttribute('aria-pressed',x===b));list.forEach(p=>p.hidden=!has(p,b.dataset.f));});});
})();
