(function(){
  var nav=document.getElementById('top');
  var btn=document.querySelector('.nav-toggle');
  if(!nav||!btn)return;
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',open?'true':'false');
    btn.setAttribute('aria-label',open?'Close menu':'Open menu');
    document.documentElement.style.overflow=open?'hidden':'';
  });
  document.querySelectorAll('.menu a').forEach(function(a){
    a.addEventListener('click',function(){
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
      document.documentElement.style.overflow='';
    });
  });
})();
