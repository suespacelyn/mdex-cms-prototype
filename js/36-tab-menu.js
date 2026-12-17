/* Screen tab right-click menu: Rename, Duplicate, Delete screen.
   Reuses the card menu look (.cm-pop / .cm-opt) and the card Duplicate logic (dupScr).
   The copy goes right after the original, named "(copy)", and opens straight away so the curator starts on a filled screen. */
function tcmView(){const t=S.tcm;if(!t)return '';const kp=t.key.split(':')[0],
  n=GAL[kp]?GAL[kp].screens.length:kp==='md'?MD.screens.length:D.order.length,full=n>=MAX_SCREENS;
  return `<div class="cm-pop tcm-pop" role="menu" aria-label="Screen actions" style="left:${t.x}px;top:${t.y}px">
    <button role="menuitem" class="cm-opt" data-act="tcmDo" data-arg="rename">${IMG('pencil-16')}Rename</button>
    <button role="menuitem" class="cm-opt" data-act="tcmDo" data-arg="dup" ${full?`disabled title="A section can have up to ${MAX_SCREENS} screens"`:''}>${IMG('copy-20')}Duplicate</button>
    ${n>1?`<hr><button role="menuitem" class="cm-opt danger" data-act="tcmDo" data-arg="del">${IMG('trash-18')}Delete screen</button>`:''}</div>`}
function tcmPlace(){const p=document.querySelector('.tcm-pop');if(!p)return;const w=p.offsetWidth,h=p.offsetHeight;
  p.style.left=Math.max(8,Math.min(S.tcm.x,innerWidth-w-8))+'px';p.style.top=Math.max(8,Math.min(S.tcm.y,innerHeight-h-8))+'px'}
{const _m=modal;modal=function(){return (S.tcm&&!S.modal?tcmView():'')+_m()}}
{const _r=render;render=function(){if(S.tcm&&(S.modal||S.page!=='editor'))S.tcm=null;_r();if(S.tcm)tcmPlace()}}
/* the copy's tab: map uses ids, the others use the index right after the original */
function tcmOpenCopy(key,before){const [kp,a]=key.split(':');
  if(kp==='map'){const id=D.order.find(x=>!before.includes(x));if(id){S.drawer=null;S.screen=id;S.tab='screen'}return}
  const i=+a+1;if(kp==='md'){MD.cur=i;Object.assign(S.md,{tab:'list',draft:null,sel:null,idx:0,adding:false});return}
  if(GAL[kp])GAL[kp].cur=i}
function tcmTouch(kp){if(kp==='map')touch();else if(kp==='md')mdTouch();else if(GAL[kp])galTouch(kp)}
Object.assign(ACT,{
  tcmDo(what){const key=S.tcm.key;S.tcm=null;const kp=key.split(':')[0];
    if(what==='del'){ACT.delScreen(key);return}
    if(what==='rename'){render();const t=document.querySelector(`[data-rename-key="${key}"]`);if(t)startTabRename(t);return}
    if(what==='dup'){const go=()=>{const before=kp==='map'?D.order.slice():null,len=GAL[kp]?GAL[kp].screens.length:kp==='md'?MD.screens.length:D.order.length;
        dupScr(key.replace(':','|'));const now=GAL[kp]?GAL[kp].screens.length:kp==='md'?MD.screens.length:D.order.length;
        if(now>len){tcmOpenCopy(key,before);tcmTouch(kp);render()}};
      if(kp==='md'&&mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:go,level:'md'};render();return}
      if(kp==='map'){guard(go);return}
      go()}}});
document.addEventListener('contextmenu',e=>{const t=e.target.closest?.('.tabs [data-rename-key]');if(!t||S.modal)return;e.preventDefault();
  S.tcm={key:t.dataset.renameKey,x:e.clientX,y:e.clientY+4};S.cm=null;S.ccm=false;render();document.querySelector('.tcm-pop .cm-opt')?.focus()});
document.addEventListener('click',e=>{if(!S.tcm||!e.target.isConnected||e.target.closest('.tcm-pop'))return;S.tcm=null;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.tcm){e.preventDefault();e.stopImmediatePropagation();const k=S.tcm.key;S.tcm=null;render();document.querySelector(`[data-rename-key="${k}"]`)?.focus()}},true);
addEventListener('scroll',()=>{if(S.tcm){S.tcm=null;render()}},true);

/* One modal shell (css/15-modal-shell.css): every modal ✕ uses the Edit Exhibition icon (ax-x, 20px dark) instead of the small grey x-16 */
{const _m=modal;modal=function(){const h=_m();return h&&h.includes('xbtn')?h.replace(/(<button class="xbtn"[^>]*>)<img src="([^"]*?)x-16\.svg"/g,'$1<img src="$2ax-x.svg"'):h}}
