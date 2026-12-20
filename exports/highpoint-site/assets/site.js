/* HighPoint site kit JS — generic behaviour for every page except index.html (which carries its own copy).
   - .nav#nav gets .scrolled after 8px
   - .rv elements get .in when they scroll into view (reveal)
   - [data-cycle="ms,ms,..."] widgets: data-step cycles 0..n-1 ONLY while on screen, restarts from 0 on every scroll-in
       inside a widget: [data-at="k"] gets class .done (or .flag if it also has .flagme) once step >= k (k>0)
                        [data-count-to="N"][data-at="k"] counts 0→N when step reaches k, resets at step 0
   - contours: prefer <img class="topo" src="assets/contours/{pass,fold,crest}[-white].svg"> (brand files). Fallback canvas.topo: contour linework (Blue 300) filling its parent; peak pinned near the right edge
       data-cx / data-cy (0..1) move the peak; data-light="1" for linework on light grounds
   - prefers-reduced-motion: widgets show their last step, no loops */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav = document.getElementById('nav');
  if(nav) addEventListener('scroll', function(){ nav.classList.toggle('scrolled', scrollY > 8); }, {passive:true});
  var rvIO = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); rvIO.unobserve(e.target); } }); }, {threshold:.15});
  document.querySelectorAll('.rv').forEach(function(el){ rvIO.observe(el); });

  function countUp(el, to, ms){ var t0 = performance.now();
    (function f(now){ var p = Math.max(0, Math.min(1, (now - t0) / ms)), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('en-US'); if(p < 1) requestAnimationFrame(f); })(t0); }
  function onStep(step, el){
    el.querySelectorAll('[data-at]').forEach(function(r){
      var at = +r.dataset.at;
      if(r.hasAttribute('data-count-to')){ if(step === 0) r.textContent = '0'; else if(step === at) countUp(r, +r.dataset.countTo, 1200); return; }
      r.classList.toggle(r.classList.contains('flagme') ? 'flag' : 'done', step >= at && step > 0);
    });
    el.dispatchEvent(new CustomEvent('hp:step', {detail:step}));
  }
  function cycler(el, durs){ var step = 0, timer = null, vis = false;
    function go(){ el.dataset.step = step; onStep(step, el); timer = setTimeout(function(){ step = (step + 1) % durs.length; go(); }, durs[step]); }
    new IntersectionObserver(function(es){ es.forEach(function(e){
      if(e.isIntersecting && !vis){ vis = true; step = 0; go(); } else if(!e.isIntersecting && vis){ vis = false; clearTimeout(timer); } }); }, {threshold:.25}).observe(el); }
  document.querySelectorAll('[data-cycle]').forEach(function(el){ var durs = el.dataset.cycle.split(',').map(Number);
    if(reduce){ el.dataset.step = durs.length - 1; onStep(durs.length - 1, el); return; } cycler(el, durs); });
})();
/* contour linework: fBm terrain + marching squares, peak pinned near the right edge */
(function(){
  function rng(s){s=s>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
  function draw(cv){var R=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),W=Math.round(R.width*dpr),H=Math.round(R.height*dpr);if(!W||!H)return;cv.width=W;cv.height=H;
    var S=Math.max(5,Math.round(6*dpr)),nx=Math.ceil(W/S)+1,ny=Math.ceil(H/S)+1,r=rng(4021),T=new Float32Array(1024),i,j;for(i=0;i<1024;i++)T[i]=r();
    function hs(x,y){return T[(((x*73856093)^(y*19349663))>>>0)&1023];}
    function vn(x,y){var x0=Math.floor(x),y0=Math.floor(y),fx=x-x0,fy=y-y0;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);var a=hs(x0,y0),b=hs(x0+1,y0),c=hs(x0,y0+1),d=hs(x0+1,y0+1);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy;}
    var V=new Float32Array(nx*ny),mx=-1e9,AR=W/H,cx=+(cv.dataset.cx||.92),cy=+(cv.dataset.cy||.45);
    for(j=0;j<ny;j++)for(i=0;i<nx;i++){var u=i*S/W,v=j*S/H,x=u*AR,e=0,amp=1,f=1.4,wx=vn(x*1.1+45,v*1.1+27)*.45,wy=vn(x*1.1+40,v*1.1+36)*.45;
      for(var q=0;q<4;q++){e+=amp*vn((x+wx)*f+40,(v+wy)*f+27);amp*=.42;f*=2.03;}
      var dx=(u-cx)*AR,dy=v-cy,h=1.6*Math.exp(-(dx*dx+dy*dy)/(.5*AR*.5))+e*.55-Math.max(0,(cx-.2)-u)*2.4;V[j*nx+i]=h;if(h>mx)mx=h;}
    var g=cv.getContext('2d'),E=[[],[[3,0]],[[0,1]],[[3,1]],[[1,2]],[[3,0],[1,2]],[[0,2]],[[3,2]],[[2,3]],[[0,2]],[[0,1],[2,3]],[[1,2]],[[1,3]],[[0,1]],[[3,0]],[]];
    var step=.07,lo=.2,n=Math.floor((mx-lo)/step);
    var L2=[0,1].map(function(){var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');x.strokeStyle=cv.dataset.light?'#0468C4':'#7EB8FE';x.lineCap='round';x.beginPath();return x;});
    for(var L=0;L<=n;L++){var lv=lo+L*step,ly=L2[L%5===0?1:0];
      for(j=0;j<ny-1;j++)for(i=0;i<nx-1;i++){var a=V[j*nx+i],b=V[j*nx+i+1],c=V[(j+1)*nx+i+1],d=V[(j+1)*nx+i],cs=(a>lv?1:0)|(b>lv?2:0)|(c>lv?4:0)|(d>lv?8:0);if(!cs||cs===15)continue;
        E[cs].forEach(function(sg){var P=sg.map(function(ed){var t;if(ed===0){t=(lv-a)/(b-a);return[i+t,j];}if(ed===1){t=(lv-b)/(c-b);return[i+1,j+t];}if(ed===2){t=(lv-d)/(c-d);return[i+t,j+1];}t=(lv-a)/(d-a);return[i,j+t];});ly.moveTo(P[0][0]*S,P[0][1]*S);ly.lineTo(P[1][0]*S,P[1][1]*S);});}}
    g.clearRect(0,0,W,H);[[1*dpr,.28],[1.8*dpr,.55]].forEach(function(st,k){L2[k].lineWidth=st[0];L2[k].stroke();g.globalAlpha=st[1];g.drawImage(L2[k].canvas,0,0);});g.globalAlpha=1;}
  var cvs=[].slice.call(document.querySelectorAll('canvas.topo'));function all(){cvs.forEach(draw);}
  all();var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(all,200);});
})();
