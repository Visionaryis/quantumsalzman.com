// Lightbox and inquiry form for the wellness pages
(function(){
  var lb=document.getElementById('lb');
  if(lb){
    var im=lb.querySelector('img'), cap=lb.querySelector('p');
    document.addEventListener('click',function(e){
      var b=e.target.closest('.gal button'); if(!b) return;
      var i=b.querySelector('img'); im.src=i.src; im.alt=i.alt; cap.textContent=b.dataset.cap||''; lb.classList.add('on');
    });
    var close=function(){ lb.classList.remove('on'); };
    lb.addEventListener('click',function(e){ if(e.target===lb||e.target.tagName==='BUTTON') close(); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  }

  var f=document.getElementById('iform');
  if(!f) return;
  var err=document.getElementById('ferr'), ok=document.getElementById('fok'), btn=f.querySelector('button[type=submit]');
  f.addEventListener('submit',function(e){
    e.preventDefault(); err.textContent='';
    var need=['name','email','message'], bad=need.some(function(n){ return !f.elements[n].value.trim(); });
    if(bad || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.elements.email.value.trim())){ err.textContent=f.dataset.need; return; }
    btn.disabled=true;
    fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}})
      .then(function(r){ if(!r.ok) throw 0; f.reset(); ok.hidden=false; btn.hidden=true; })
      .catch(function(){ err.textContent=f.dataset.fail; btn.disabled=false; });
  });
})();
