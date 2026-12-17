/* RULE: dropdown lists and menus inside any modal, or inside an editor's side panel, are never clipped by it.
   After each render, every open list inside a .scrim or the side panel (listbox / menu / .ax-dd / .fsd / .lang-list) is measured
   where its own CSS puts it, then pinned there with position:fixed (.dd-float) so it can spill past the modal
   edge. If it would run off the bottom of the window it opens upward from its trigger. Re-placed on scroll,
   resize and when an opening animation ends. Lists that are already fixed (e.g. .as-dd) are left alone. */
const MDD_SEL='.scrim [role="listbox"],.scrim [role="menu"],.scrim .ax-dd,.scrim .fsd,.scrim .lang-list,.work>aside.panel [role="listbox"],.work>aside.panel [role="menu"],.work>aside.panel .fsd';
function mddTrigger(el){let t=el.previousElementSibling;while(t&&!t.matches('button,[role="button"],[aria-haspopup],.ax-sel,.fss,.lang-btn'))t=t.previousElementSibling;
  return t||el.parentElement?.querySelector('[aria-haspopup],button')||el.parentElement}
function mddPlace(){document.querySelectorAll(MDD_SEL).forEach(el=>{
  if(!el.classList.contains('dd-float')){const cs=getComputedStyle(el);if(cs.position!=='absolute'||cs.display==='none'||cs.visibility==='hidden')return}
  el.classList.remove('dd-float');['top','left','width','right','bottom','maxHeight','visibility'].forEach(p=>el.style[p]='');
  const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
  const t=mddTrigger(el),tr=t&&t!==el?t.getBoundingClientRect():null;
  /* scrolled out of the side panel: the list goes with its button */
  const sc=tr&&el.closest('.work>aside.panel .me-scroll,.work>aside.panel .rail-body')?.getBoundingClientRect();if(sc&&(tr.bottom<=sc.top||tr.top>=sc.bottom))el.style.visibility='hidden';
  /* below (its own spot) if it fits in the window; else above the trigger if that fits; else the roomier side, list scrolls */
  const below=innerHeight-8-r.top,above=(tr?tr.top-4:r.top)-8;let top=r.top,h=r.height;
  if(h>below){if(h<=above)top=above+8-h;else if(above>below){h=above;top=8}else h=below;if(h<r.height)el.style.maxHeight=h+'px'}
  el.classList.add('dd-float');el.style.top=top+'px';el.style.left=Math.max(8,Math.min(r.left,innerWidth-8-r.width))+'px';el.style.width=r.width+'px';el.style.right='auto';el.style.bottom='auto'})}
{const _r=render;render=function(){const p=document.querySelector('.ax-foot .ax-pop'),st=p?p.scrollTop:0;_r();const q=document.querySelector('.ax-foot .ax-pop');if(q&&st)q.scrollTop=st;mddPlace()}}
addEventListener('scroll',e=>{if(!e.target.closest||!e.target.closest('.dd-float'))mddPlace()},true);
addEventListener('resize',mddPlace);addEventListener('animationend',mddPlace,true);
