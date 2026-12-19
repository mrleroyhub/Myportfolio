const menu=document.getElementById('menu'),links=document.getElementById('links');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',links.classList.toggle('open')));
links.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')});
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

// only one film plays at a time
const films=document.querySelectorAll('video');
films.forEach(v=>v.addEventListener('play',()=>films.forEach(o=>{if(o!==v)o.pause()})));

// underline the menu item for the section on screen
const navLinks=[...links.querySelectorAll('a')];
const mark=()=>{let id='home';navLinks.forEach(a=>{const s=document.querySelector(a.hash);if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});
  navLinks.forEach(a=>a.classList.toggle('on',a.hash==='#'+id))};
addEventListener('scroll',mark,{passive:true});mark();
