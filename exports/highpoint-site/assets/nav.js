/* Mobile menu: adds a toggle to .nav on every page. */
(function(){
  var nav=document.querySelector('.nav'); if(!nav) return;
  var links=nav.querySelector('.links'); if(!links) return;
  if(!links.id) links.id='site-links';
  var b=document.createElement('button'); b.className='menu-btn'; b.type='button';
  b.setAttribute('aria-label','Menu'); b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',links.id);
  b.innerHTML='<i></i>';
  (nav.querySelector('.wrap')||nav).appendChild(b);
  function set(o){ nav.classList.toggle('open',o); b.setAttribute('aria-expanded',o?'true':'false'); }
  b.addEventListener('click',function(){ set(!nav.classList.contains('open')); });
  links.addEventListener('click',function(e){ if(e.target.closest('a')) set(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') set(false); });
  window.addEventListener('resize',function(){ if(innerWidth>900) set(false); });
})();
