/* ===== Tooltip: ONE style for every hover hint in the CMS (matches the canvas Help tooltip .cc-tip) =====
   Dark slate #0f172b, 8px radius, 8px 12px padding, 12px/16px medium white text, max 260px, small arrow, soft shadow.
   Sources it picks up, so nothing needs to be rewritten:
     title="…"     native browser tooltips (incl. the truncation tooltip that js/17 writes at hover time)
     data-rtip     Moving Display role pills        data-ptip   Page styles tab hint
     .md-row .grip reorder handles in every list: "Drag to reorder", at the side of the handle (left, or right if there's no room)
   The title is held while the tip is open (so the grey browser tooltip never shows) and put back on leave,
   so screen readers and the truncation logic still see it. Opens below the element, flips above if there's no room.
   The canvas Help button keeps its own .cc-tip (it is the reference); .sec-tip template previews are not tooltips. */
const UITIP_SEL='[title],[data-tt-hold],[data-rtip],[data-ptip],.md-row .grip';
let uiTipEl=null,uiTipFor=null;
function uiTipText(el){if(el.matches('.grip'))return 'Drag to reorder';return (el.dataset.ttHold??el.getAttribute('title')??el.dataset.rtip??el.dataset.ptip??'').trim()}
function uiTipHide(){if(uiTipFor&&uiTipFor.dataset.ttHold!=null){if(uiTipFor.isConnected)uiTipFor.setAttribute('title',uiTipFor.dataset.ttHold);delete uiTipFor.dataset.ttHold}
  uiTipFor=null;if(uiTipEl)uiTipEl.classList.remove('on')}
function uiTipShow(el){
  if(el===uiTipFor)return;uiTipHide();
  if(el.closest('.cc-help,.sec-tpl'))return;
  const txt=uiTipText(el);if(!txt)return;
  if(el.hasAttribute('title')){el.dataset.ttHold=el.getAttribute('title');el.removeAttribute('title')}
  uiTipFor=el;
  if(!uiTipEl){uiTipEl=document.createElement('div');uiTipEl.className='ui-tip';uiTipEl.setAttribute('role','tooltip');uiTipEl.id='ui-tip';uiTipEl.innerHTML='<span class="ui-tip-t"></span><i class="ui-tip-a" aria-hidden="true"></i>';document.body.appendChild(uiTipEl)}
  uiTipEl.querySelector('.ui-tip-t').textContent=txt;
  const r=el.getBoundingClientRect(),vw=innerWidth,vh=innerHeight;
  uiTipEl.classList.remove('up','sl','sr');uiTipEl.style.left='0px';uiTipEl.style.top='0px';
  const w=uiTipEl.offsetWidth,h=uiTipEl.offsetHeight,cx=r.left+r.width/2;
  if(el.matches('.grip')){const sl=r.left-10-w>=8;uiTipEl.style.left=(sl?r.left-10-w:r.right+10)+'px';uiTipEl.style.top=r.top+r.height/2-h/2+'px';uiTipEl.classList.add(sl?'sl':'sr');void uiTipEl.offsetWidth;uiTipEl.classList.add('on');return}
  const up=r.bottom+8+h>vh-8&&r.top-8-h>8;
  const left=Math.max(8,Math.min(vw-8-w,cx-w/2));
  uiTipEl.style.left=left+'px';uiTipEl.style.top=(up?r.top-8-h:r.bottom+8)+'px';
  uiTipEl.style.setProperty('--ax',Math.max(12,Math.min(w-12,cx-left))+'px');
  uiTipEl.classList.toggle('up',up);
  void uiTipEl.offsetWidth;uiTipEl.classList.add('on')}
const uiTipTarget=t=>t&&t.nodeType===1?t.closest(UITIP_SEL):null;
document.addEventListener('mouseover',e=>{const el=uiTipTarget(e.target);if(el)uiTipShow(el);else if(uiTipFor)uiTipHide()},true);
document.addEventListener('mouseout',e=>{if(uiTipFor&&!uiTipFor.contains(e.relatedTarget))uiTipHide()},true);
document.addEventListener('focusin',e=>{const el=uiTipTarget(e.target);if(el&&el.matches(':focus-visible'))uiTipShow(el);else uiTipHide()},true);
document.addEventListener('focusout',()=>uiTipHide(),true);
['mousedown','keydown','scroll','wheel'].forEach(t=>document.addEventListener(t,()=>uiTipFor&&uiTipHide(),true));
{const _r=render;render=function(){uiTipHide();return _r.apply(this,arguments)}}
