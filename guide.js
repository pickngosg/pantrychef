(function(){
  var d=document,top=d.querySelector('.top'),bar=d.querySelector('.prog i');
  function onScroll(){var y=window.scrollY||0;if(top)top.classList.toggle('sc',y>8);
    var h=d.documentElement.scrollHeight-window.innerHeight;if(bar&&h>0)bar.style.width=Math.min(100,y/h*100)+'%';}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var prose=d.querySelector('.prose');if(!prose)return;
  // FAQ accordion
  var hs=[].slice.call(prose.querySelectorAll('h2')),faq=hs.filter(function(h){return /frequently asked/i.test(h.textContent)})[0];
  if(faq){var n=faq.nextElementSibling;while(n&&n.tagName!=='H2'&&!(n.classList&&(n.classList.contains('note')||n.classList.contains('cta')))){
    if(n.tagName==='H3'&&n.nextElementSibling&&n.nextElementSibling.tagName==='P'){var dt=d.createElement('details'),sm=d.createElement('summary'),p=n.nextElementSibling,nx=p.nextElementSibling;
      sm.textContent=n.textContent;dt.appendChild(sm);dt.appendChild(p);n.parentNode.insertBefore(dt,n);n.remove();n=nx;if(!dt.previousElementSibling.matches('details'))dt.open=true;continue;}
    n=n.nextElementSibling;}}
  // table of contents
  var toc=d.querySelector('.toc'),links=[];
  if(toc){hs.forEach(function(h,i){if(!h.id)h.id='s'+(i+1);var a=d.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;toc.appendChild(a);links.push([h,a]);});
    if(!links.length)toc.style.display='none';}
  // reveal + active heading
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.08});
    [].slice.call(prose.children).forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=Math.min(i%4,3)*40+'ms';io.observe(el);});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l[1].classList.toggle('on',l[0]===e.target)})}})},{rootMargin:'-20% 0px -70% 0px'});
    links.forEach(function(l){so.observe(l[0])});
  } else {[].slice.call(prose.children).forEach(function(el){el.classList.add('in')})}
  // search box on index pages
  var grid=prose.querySelector('.cards');
  if(grid&&grid.children.length>8){var s=d.createElement('input');s.type='search';s.className='search';s.placeholder='Search '+grid.children.length+' guides…';s.setAttribute('aria-label','Search guides');
    var em=d.createElement('p');em.className='empty';em.textContent='No guides match. Try a different word.';grid.parentNode.insertBefore(s,grid);grid.parentNode.insertBefore(em,grid.nextSibling);
    s.addEventListener('input',function(){var q=s.value.toLowerCase().trim(),v=0;[].slice.call(grid.children).forEach(function(a){var ok=!q||a.textContent.toLowerCase().indexOf(q)>-1;a.style.display=ok?'':'none';if(ok)v++});em.style.display=v?'none':'block';});}
})();
