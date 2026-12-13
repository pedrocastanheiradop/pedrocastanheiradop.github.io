// Menu partilhado: escolha de língua (EN/PT) e menu do telemóvel
(function(){
  function saved(){ try{ return localStorage.getItem('lang'); }catch(e){ return null; } }
  function save(l){ try{ localStorage.setItem('lang', l); }catch(e){} }
  function apply(l){
    document.querySelectorAll('[data-en][data-pt]').forEach(function(el){
      el.textContent = el.getAttribute('data-' + l);
    });
    document.querySelectorAll('[data-en-html][data-pt-html]').forEach(function(el){
      el.innerHTML = el.getAttribute('data-' + l + '-html');
    });
    document.querySelectorAll('nav .lang button').forEach(function(b){
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false');
    });
    document.documentElement.setAttribute('data-lang', l);
  }
  var l = saved() || ((navigator.language || 'en').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en');
  function init(){
    apply(l);
    document.querySelectorAll('nav .lang button').forEach(function(b){
      b.addEventListener('click', function(){ l = b.getAttribute('data-lang'); save(l); apply(l); });
    });
    var t = document.querySelector('nav .nav-toggle'), m = document.getElementById('menu');
    if(t && m){
      t.addEventListener('click', function(){
        var o = m.classList.toggle('open'); t.setAttribute('aria-expanded', o ? 'true' : 'false');
      });
      m.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ m.classList.remove('open'); t.setAttribute('aria-expanded','false'); }); });
    }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
