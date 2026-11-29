const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('#nav'),menu=$('#menuToggle');
if(menu){menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Close navigation':'Open navigation')})}
$$('.nav-link').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
const theme=$('#themeToggle');
function setTheme(light){document.body.classList.toggle('light',light);if(theme)theme.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');localStorage.setItem('mrudul-theme',light?'light':'dark')}
theme?.addEventListener('click',()=>setTheme(!document.body.classList.contains('light')));
if(localStorage.getItem('mrudul-theme')==='light')setTheme(true);
const year=$('#year');if(year)year.textContent=new Date().getFullYear();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
 $$('.reveal,.section').forEach(el=>observer.observe(el));
}else $$('.reveal,.section').forEach(el=>el.classList.add('visible'));
const sections=$$('main section[id]'),links=$$('.nav-link');
if('IntersectionObserver' in window){const activeObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>activeObserver.observe(s))}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=$(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'})}}));
