/* ---------- Modals: content never jumps + Screen settings apply live ----------
   1. Any re-render while a modal is open keeps every scrolled area inside it (the modal, .cust-box, .md-sd, lists…)
      where it was, so clicking a button, switch or segment in a modal never moves the content.
   2. Screen settings (Moving Display, Interactive Map, gallery templates) edit the screen's live settings directly:
      every change shows on the canvas behind the modal straight away and is saved as you go. The footer has one
      Done button that closes the modal; the ✕, Esc and clicking outside also just close it. */

/* which settings object each Screen settings modal edits, and how to mark the section as edited */
function liveSettings(m){if(!m||!m.draft)return null;
  if(m.scrTarget)return m.scrTarget;/* screen card pencil on a section made with Add Section (js/15) */
  if(m.kind==='mdCustomise')return{get:()=>MD.settings,set:v=>{MD.settings=v},touch:mdTouch};
  if(m.kind==='galCustomise')return{get:()=>galScr(m.t).settings,set:v=>{galScr(m.t).settings=v},touch:()=>galTouch(m.t)};
  if(m.kind==='imCustomise'||m.kind==='settings')return{get:()=>scr().settings,set:v=>{scr().settings=v},touch};
  return null}

/* 1. scroll keeper: works for every overlay (S.modal modals, Add/Edit Exhibition, Add Section, sheets), whatever drives it */
const MODAL_Q='.scrim .modal, .scrim [role=dialog], .sheet, .pv';
const modalSig=()=>{const m=document.querySelector(MODAL_Q);return m?(m.getAttribute('aria-label')||'')+'|'+m.className.split(' ').filter(c=>c!=='on'&&c!=='open').join('.'):null};
const scrollKey=el=>{const k=[];let n=el;while(n&&n!==document.body){k.push(n.tagName+'.'+[...n.classList].filter(c=>!/^(on|open|bad|err|dirty|active|sel|is-)/.test(c)).join('.'));if(n.matches?.('.scrim,.sheet,.pv'))break;n=n.parentElement}return k.join('<')};
function modalScrolls(){const root=document.querySelectorAll('.scrim, .sheet, .pv');const out=[];root.forEach(r=>[r,...r.querySelectorAll('*')].forEach(e=>{if(e.scrollTop>0||e.scrollLeft>0)out.push({k:scrollKey(e),t:e.scrollTop,l:e.scrollLeft,h:e.scrollHeight})}));return out}
function modalRestore(ss){if(!ss.length)return;const all=[];document.querySelectorAll('.scrim, .sheet, .pv').forEach(r=>all.push(r,...r.querySelectorAll('*')));
  ss.forEach(s=>{let e=all.find(x=>scrollKey(x)===s.k);
    /* the scroller's own classes changed: fall back to the scrollable area of the same kind that is closest in size */
    if(!e&&ss.length===1)e=all.filter(x=>x.scrollHeight>x.clientHeight+2&&/auto|scroll/.test(getComputedStyle(x).overflowY)).sort((p,q)=>Math.abs(p.scrollHeight-s.h)-Math.abs(q.scrollHeight-s.h))[0];
    if(e){e.scrollTop=s.t;e.scrollLeft=s.l;s.el=e}})}
{const _r=render;render=function(){
  /* 2. the draft IS the live settings object, so every edit lands on the screen at once */
  const m=S.modal,L=liveSettings(m);
  if(L){if(m.orig==null)m.orig=JSON.stringify(L.get());if(L.get()!==m.draft)L.set(m.draft);const j=JSON.stringify(m.draft);if(j!==m.orig&&j!==m.last)L.touch();m.last=j}
  const sig=modalSig(),ss=sig?modalScrolls():[],wy=scrollY,wx=scrollX;
  _r();
  if(!sig||modalSig()!==sig)return;
  /* same modal still open: put every scrolled area back, and keep the page behind it still */
  modalRestore(ss);if(scrollY!==wy||scrollX!==wx)scrollTo(wx,wy);
  if(typeof mddPlace==='function')mddPlace();
  /* images or fonts that settle after this frame can shorten the content for a moment and clamp the scroll: re-apply once they settle, unless the user has scrolled since */
  const again=()=>ss.forEach(s=>{if(s.el&&s.el.isConnected&&Math.abs(s.el.scrollTop-s.t)>1&&s.el.scrollHeight-s.el.clientHeight>=s.t)s.el.scrollTop=s.t});
  requestAnimationFrame(again);setTimeout(again,120);
  document.querySelectorAll('.scrim img, .sheet img').forEach(i=>{if(!i.complete)i.addEventListener('load',again,{once:true})})}}

/* colour fields only commit on change; re-render so the canvas picks the new colour up */
document.addEventListener('change',e=>{const t=e.target;if(!liveSettings(S.modal)||!t.closest?.('.scrim .modal'))return;if(t.type==='color'||/hex/.test(Object.keys(t.dataset||{}).join(',')))render()});

/* Done: everything is already saved, so just close (Moving Display still explains the Loop + landing page case) */
ACT.mdcSave=function(){const m=S.modal,wasLoop=m.orig&&JSON.parse(m.orig).playback==='loop';S.modal=null;
  if(MD.settings.playback==='loop'&&!wasLoop&&MD.items.some(x=>x.role==='landing'))toast('Playback is Loop, so the landing page plays as a regular item.');render()};
ACT.galcSave=ACT.imcSave=ACT.saveSettings=function(){S.modal=null;render()};
