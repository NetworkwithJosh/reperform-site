// Hero: replay the recorded tool log line by line, once, when it comes into view.
(function(){
  var log=document.querySelector('.log');
  if(!log||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var items=log.querySelectorAll('li');log.classList.add('play');
  var started=false;
  function run(){if(started)return;started=true;var i=0;(function next(){if(i>=items.length)return;items[i].classList.add('on');
    var c=items[i].className;i++;setTimeout(next,c.indexOf('stamp')>=0?1400:c.indexOf('plant')>=0?1600:520);})();}
  if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){run();o.disconnect();}},{threshold:.4}).observe(log);}else{run();}
})();

// Request form: send to Formspree without leaving the page.
(function(){
  var f=document.getElementById('form'),note=document.getElementById('form-note');
  if(!f)return;
  f.addEventListener('submit',function(ev){
    ev.preventDefault();
    if(f.action.indexOf('FORM_ID')>=0){note.className='note bad';note.textContent='Requests open shortly. Please check back.';return;}
    note.className='note';note.textContent='Sending...';
    fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}})
      .then(function(r){if(!r.ok)throw 0;f.reset();note.className='note ok';note.textContent='Thanks. We will reply within two business days.';})
      .catch(function(){note.className='note bad';note.textContent='That did not send. Please try again in a minute.';});
  });
})();
