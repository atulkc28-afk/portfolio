const root=document.documentElement;
const themeToggle=document.getElementById('theme-toggle');
try{const s=localStorage.getItem('theme');if(s)root.dataset.theme=s;
else if(matchMedia('(prefers-color-scheme: dark)').matches)root.dataset.theme='dark';}catch(e){}
function syncThemeToggle(){themeToggle.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));}
syncThemeToggle();
themeToggle.addEventListener('click',()=>{
 const n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;
 try{localStorage.setItem('theme',n)}catch(e){}
 syncThemeToggle();
});
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav-links');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
