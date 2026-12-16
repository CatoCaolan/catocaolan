/* Film players. A title opens its player underneath and closes it again.
   Nothing loads from YouTube or Vimeo until a title is pressed. Without this script the titles are plain links. */
(function(){
var open=null;
function src(u){
  var y=u.match(/youtube\.com\/watch\?v=([\w-]+)/),v=u.match(/vimeo\.com\/(\d+)/);
  if(y)return{site:'YouTube',url:'https://www.youtube-nocookie.com/embed/'+y[1]+'?autoplay=1&playsinline=1&rel=0'};
  /* Vimeo refused the player in testing (2026-12-16), so its films stay plain links. /portfolio/?vimeo turns the players on to test by hand. */
  if(v&&location.search==='?vimeo')return{site:'Vimeo',url:'https://player.vimeo.com/video/'+v[1]+'?autoplay=1&dnt=1'};
}
function close(){
  if(!open)return;
  open.box.remove();open.a.setAttribute('aria-expanded','false');open.a.closest('li').classList.remove('is-open');open=null;
}
function show(a,s){
  var box=document.createElement('li'),f=document.createElement('iframe'),p=document.createElement('p'),l=document.createElement('a');
  box.className='player';
  f.title=a.textContent+', video player';f.src=s.url;
  f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;
  f.referrerPolicy='strict-origin-when-cross-origin';
  l.href=a.href;l.textContent='Watch on '+s.site;p.appendChild(l);
  box.appendChild(f);box.appendChild(p);
  var li=a.closest('li');li.after(box);li.classList.add('is-open');a.setAttribute('aria-expanded','true');
  open={a:a,box:box};
  li.scrollIntoView({block:'nearest'});box.scrollIntoView({block:'nearest'});
}
document.querySelectorAll('.films a').forEach(function(a){
  var s=src(a.href);if(!s)return;
  a.setAttribute('role','button');a.setAttribute('aria-expanded','false');
  a.addEventListener('click',function(e){
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();var same=open&&open.a===a;close();if(!same)show(a,s);
  });
  a.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();a.click()}});
});
})();
