/* Pressing a form's button runs the machine beside it, the same move a hover plays. */
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-runs]"); if(!b)return;
  var m=document.getElementById(b.getAttribute("data-runs")); if(!m)return;
  m.dispatchEvent(new PointerEvent("pointerenter"));
  setTimeout(function(){m.dispatchEvent(new PointerEvent("pointerleave"))},80);
});
