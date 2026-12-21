/* Site nav: Products mega menu (desktop) + mobile menu toggle. Shared by every page. */
(function(){
  var nav=document.querySelector('.nav'); if(!nav) return;
  var links=nav.querySelector('.links'); if(!links) return;
  var wrap=nav.querySelector('.wrap')||nav;
  if(!links.id) links.id='site-links';

  /* ---------- Products mega menu ---------- */
  var I={
    cx:'<path d="M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18M12 3l9 5H3z"/>',
    dp:'<path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
    daw:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 15l2 2 4-4"/>',
    sb:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2"/>',
    arm:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
    mc:'<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/>',
    ca:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    pa:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    cf:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    sis:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4a3 3 0 0 1 3 3V14"/>',
    wfb:'<rect x="3" y="4" width="8" height="6" rx="1.5"/><rect x="13" y="14" width="8" height="6" rx="1.5"/><path d="M7 10v4a3 3 0 0 0 3 3h3"/>'
  };
  var G=[
    ['Student Success',[['cx','product-campus-experience.html','Campus Experience','Reimagine the student interface'],['dp','product-degree-planner.html','Degree Planner','Clear pathways to on-time graduation'],['sb','product-schedule-builder.html','Schedule Builder','The perfect schedule, in real time'],['arm','product-advisee-relationship-management.html','Advisee Relationship Management','Empower advisors. Elevate outcomes.'],['mc','product-message-center.html','Message Center','Reach students where it matters']]],
    ['Financial Aid',[['ca','product-course-auditor.html','Course Auditor','Automated Title IV compliance'],['pa','product-packaging-automation.html','Packaging Automation','Automate federal data processing'],['cf','product-checklist-forms.html','Checklist Forms','Mobile-first data collection'],['sis','product-sis-automation.html','SIS Automation','Accelerate every student process']]],
    ['Degree Audit',[['daw','product-degree-audit-wizard.html','Degree Audit Wizard','Simplify audit configuration']]],
    ['Workflow & Forms',[['wfb','product-workflow-and-forms-builder.html','Workflow and Forms Builder','Online forms and routing that close the loop']]]
  ];
  var here=location.pathname.split('/').pop();
  function item(p){ return '<a class="mm-item'+(here===p[1]?' on':'')+'" href="'+p[1]+'"><span class="mm-ic"><svg viewBox="0 0 24 24" aria-hidden="true">'+I[p[0]]+'</svg></span><span><b>'+p[2]+'</b><small>'+p[3]+'</small></span></a>'; }
  function grp(g){ return '<div class="mm-g"><h6>'+g[0]+'</h6>'+g[1].map(item).join('')+'</div>'; }
  var prodA=[].slice.call(links.querySelectorAll('a')).filter(function(a){return /products\.html$/.test(a.getAttribute('href')||'');})[0];
  if(prodA){
    var panel=document.createElement('div'); panel.className='mm'; panel.id='mm-products';
    panel.innerHTML='<div class="mm-in"><div class="mm-cols">'+grp(G[0])+grp(G[1])+'<div class="mm-col3">'+grp(G[2])+grp(G[3])+
      '<a class="mm-promo" href="executive-briefing.html"><small>For leadership</small><b>Executive Briefing</b><span>A 90-minute, on-campus session on your PeopleSoft roadmap.</span></a></div></div>'+
      '<div class="mm-foot"><a href="products.html">View all products <span aria-hidden="true">→</span></a><span>All 11 run inside PeopleSoft Campus Solutions, in real time.</span></div></div>';
    nav.appendChild(panel);
    prodA.classList.add('has-mm');
    var chev=document.createElement('span'); chev.className='chev'; chev.setAttribute('aria-hidden','true'); prodA.appendChild(chev);
    prodA.setAttribute('aria-haspopup','true'); prodA.setAttribute('aria-expanded','false'); prodA.setAttribute('aria-controls','mm-products');
    var t;
    function desk(){ return innerWidth>900; }
    var at=0;
    function open(o){ clearTimeout(t); if(o&&!nav.classList.contains('mm-open')) at=Date.now(); nav.classList.toggle('mm-open',o); prodA.setAttribute('aria-expanded',o?'true':'false'); }
    function later(){ clearTimeout(t); t=setTimeout(function(){open(false);},180); }
    prodA.addEventListener('mouseenter',function(){ if(desk()) open(true); });
    prodA.addEventListener('mouseleave',function(){ if(desk()) later(); });
    panel.addEventListener('mouseenter',function(){ clearTimeout(t); });
    panel.addEventListener('mouseleave',function(){ later(); });
    prodA.addEventListener('click',function(e){ if(desk()){ e.preventDefault(); var isO=nav.classList.contains('mm-open'); open(!isO || Date.now()-at<400); } });
    prodA.addEventListener('keydown',function(e){ if(e.key==='ArrowDown'&&desk()){ e.preventDefault(); open(true); var f=panel.querySelector('a'); f&&f.focus(); } });
    panel.addEventListener('focusout',function(e){ if(!panel.contains(e.relatedTarget)&&e.relatedTarget!==prodA) open(false); });
    document.addEventListener('click',function(e){ if(!nav.contains(e.target)) open(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&nav.classList.contains('mm-open')){ open(false); prodA.focus(); } });
  }

  /* ---------- mobile menu ---------- */
  var b=document.createElement('button'); b.className='menu-btn'; b.type='button';
  b.setAttribute('aria-label','Menu'); b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',links.id);
  b.innerHTML='<i></i>';
  wrap.appendChild(b);
  function set(o){ nav.classList.toggle('open',o); b.setAttribute('aria-expanded',o?'true':'false'); }
  b.addEventListener('click',function(){ set(!nav.classList.contains('open')); });
  links.addEventListener('click',function(e){ if(e.target.closest('a')&&!(innerWidth>900)) set(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') set(false); });
  window.addEventListener('resize',function(){ if(innerWidth>900) set(false); else nav.classList.remove('mm-open'); });
})();
/* pause every CSS animation in sections that are off screen (perf) */
(function(){
  if(!('IntersectionObserver' in window)) return;
  var st=document.createElement('style'); st.textContent='.off-screen,.off-screen *{animation-play-state:paused!important}'; document.head.appendChild(st);
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle('off-screen',!e.isIntersecting); }); },{rootMargin:'100px 0px'});
  document.querySelectorAll('main > section, main > div, body > section, footer').forEach(function(s){ io.observe(s); });
})();
