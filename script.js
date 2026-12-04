const root=document.documentElement;
try{const s=localStorage.getItem('theme');if(s)root.dataset.theme=s;
else if(matchMedia('(prefers-color-scheme: dark)').matches)root.dataset.theme='dark';}catch(e){}
document.getElementById('theme-toggle').addEventListener('click',()=>{
 const n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;
 try{localStorage.setItem('theme',n)}catch(e){}
});
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav-links');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
