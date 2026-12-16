(function(){
var held=null;
function machine(el){
  if(el.__cm)return; el.__cm=1;
  var slow=el.querySelector('.turn,.roll,.feed')?1150:0,over=false,focus=false,on=false,busy=false,k=0;
  function step(){
    if(busy)return; var want=over||focus; if(want===on)return;
    on=want; k++; el.style.setProperty('--k',k);
    el.classList.toggle('is-on',on); el.classList.toggle('is-off',!on);
    if(slow){busy=true;setTimeout(function(){busy=false;step()},slow)}
  }
  el.addEventListener('pointerenter',function(){over=true;step()});
  el.addEventListener('pointerleave',function(){over=false;step()});
  el.addEventListener('focusin',function(e){focus=e.target.matches(':focus-visible');step()});
  el.addEventListener('focusout',function(){focus=false;step()});
}
function rail(n){
  if(n.__cm)return; n.__cm=1;
  var a=[].slice.call(n.querySelectorAll('a'));
  a.forEach(function(x,i){x.addEventListener('click',function(e){
    if(x.getAttribute('href')==='#')e.preventDefault();
    a.forEach(function(y){y.removeAttribute('aria-current')});
    x.setAttribute('aria-current','page');x.setAttribute('data-seen','');n.style.setProperty('--at',i)})});
  n.addEventListener('keydown',function(e){
    var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!d)return; e.preventDefault();
    a[(a.indexOf(document.activeElement)+d+a.length)%a.length].focus()});
}
function init(){document.querySelectorAll('.cm-run').forEach(machine);document.querySelectorAll('.cm-rail').forEach(rail)}
window.CatoCaolan={init:init};
})();

document.addEventListener("DOMContentLoaded",function(){window.CatoCaolan.init()});
