const btn=document.getElementById('langBtn');let lang='mr';
function setLanguage(next){lang=next;document.documentElement.lang=lang;document.querySelectorAll('[data-mr][data-en]').forEach(el=>{el.innerHTML=el.dataset[lang]});btn.textContent=lang==='mr'?'English':'मराठी';}
btn.addEventListener('click',()=>{setLanguage(lang==='mr'?'en':'mr');localStorage.setItem('lang',lang);});
if(localStorage.getItem('lang')==='en')setLanguage('en');
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
