/* Global event listeners */
/* ---------- events ---------- */
document.addEventListener('click',e=>{
  if(S.fsOpen&&!e.target.closest('.fcol')){S.fsOpen=null;render();return}
  if(S.secMenu&&!e.target.closest('.sec-sw')){S.secMenu=false;render();return}
  if(S.md?.roleMenu&&!e.target.closest('.role-menu,.role-pill')){S.md.roleMenu=null;render();return}
  if(S.preview?.langOpen&&!e.target.closest('.lang-dd')){S.preview.langOpen=false;render();return}
  if(S.popover&&!S.modal&&!e.target.closest('.stage,.pop-float,[data-act="addHotspot"]')){S.popover=null;S.mode=null;render();return}
  if(S.drawer?.typeOpen&&!e.target.closest('.type-menu,.type-pill')){S.drawer.typeOpen=false;render();return}
  const t=e.target.closest('[data-act]');if(!t)return;
  const a=t.dataset.act;
  if(a==='sheet'&&t.classList.contains('sheet-wrap')&&e.target!==t)return;
  if(e.target.closest('label.swt,label.fcl,label.hexin,input,textarea,select')&&a!=='pickFile')return;
  if(t.closest('.kpin')&&kpinDragged){kpinDragged=false;return}
  if(!overlayKey())lastTrigger={act:a,arg:t.dataset.arg};
  if(ACT[a]){ACT[a](t.dataset.arg,t,e)}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.matches?.('[data-pinhex]')){e.preventDefault();e.target.blur();return}
  if(e.key==='Tab'&&overlayKey()){const root=overlayEl();if(root){const f=focusables(root);if(f.length){const i=f.indexOf(document.activeElement);if(e.shiftKey&&(i<=0)){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&(i===f.length-1||i<0)){e.preventDefault();f[0].focus()}}}}
  if(e.target.classList?.contains('stage-in')&&(e.key==='Enter'||e.key===' ')&&!S.popover){e.preventDefault();if(S.drawer){guard(()=>{S.drawer=null;startPlacementAt(50,50)})}else startPlacementAt(50,50);return}
  if(S.drawer?.typeOpen&&e.key==='Escape'){e.preventDefault();S.drawer.typeOpen=false;render();document.querySelector('.type-pill')?.focus({preventScroll:true});return}
  if((S.popover||S.drawer?.typeOpen)&&(e.key==='ArrowDown'||e.key==='ArrowUp')){const b=[...document.querySelectorAll('.pop button')];const i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.key==='ArrowDown'?1:-1)+b.length)%b.length].focus();return}
  if(e.target.matches?.('.stage .pin[data-pin]')&&e.key.startsWith('Arrow')){e.preventDefault();const id=e.target.dataset.pin,h=scr().hotspots.find(v=>v.id===id);if(!h)return;const st=e.shiftKey?2:.5;
    if(e.key==='ArrowLeft')h.x=clamp(+(h.x-st).toFixed(1),0,100);if(e.key==='ArrowRight')h.x=clamp(+(h.x+st).toFixed(1),0,100);if(e.key==='ArrowUp')h.y=clamp(+(h.y-st).toFixed(1),0,100);if(e.key==='ArrowDown')h.y=clamp(+(h.y+st).toFixed(1),0,100);
    touch();render();document.querySelector(`.stage .pin[data-pin="${id}"]`)?.focus();return}
  if(e.target.matches?.('.stage .pin[data-pin]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openHotspot(e.target.dataset.pin);return}
  if(S.popover&&/^[1-5]$/.test(e.key)&&!e.target.matches?.('input,textarea')){e.preventDefault();ACT.pickType(Object.keys(TYPES)[+e.key-1]);return}
  if(S.mdFull&&!S.modal){if(e.key==='Escape'){e.preventDefault();ACT.mdFullClose();return}if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ACT.mdFullStep(e.key==='ArrowRight'?1:-1);return}if(e.key===' '&&!e.target.matches?.('button')){e.preventDefault();ACT.mdPlayToggle();return}}
  if((e.key==='p'||e.key==='P')&&S.sec==='md'&&S.page==='editor'&&!S.mdFull&&!S.modal&&!S.preview&&!e.target.matches?.('input,textarea,select,[contenteditable]')&&MD.items.length){e.preventDefault();ACT.mdFull();return}
  if(e.key==='Escape'){
    if(S.fsOpen){S.fsOpen=null;render();return}
    if(S.view==='vd'&&!S.modal){ACT.vdBack();return}
    if(S.modal){S.modal=null;render();return}
    if(S.preview){if(S.preview.langOpen)S.preview.langOpen=false;else if(S.preview.layer)S.preview.layer=null;else if(S.preview.open)ACT.pvClose();else{ACT.closePreview();return}render();return}
    if(S.popover||S.mode){S.popover=null;S.mode=null;render();return}
    if(S.l3?.mode){S.l3.mode=null;render();return}
    if(S.sheet){S.sheet=false;render();return}
  }
  if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('[role="button"][data-act],[role="link"][data-act]')){e.preventDefault();e.target.click()}
});
