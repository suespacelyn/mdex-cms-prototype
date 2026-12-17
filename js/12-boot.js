/* Preview-as toggle, settings menu, empty states, first render */
/* ---------- Preview-as toggle (first-time vs returning user) — floats bottom right, outside #app ---------- */
const FT_ARRS={EXHS,NOTIFS,MEDIA_LIB,MUSEUMS};let FT_BACKUP=null;
const FT=()=>!!FT_BACKUP;
function emptyState(ico,title,body,btn){return `<div class="empty-st"><span class="es-ico">${ico}</span><h3>${title}</h3><p>${body}</p>${btn||''}</div>`}
ACT.exhLearn=()=>toast('Help articles are not part of this prototype yet.');
function setFT(on){
  if(on===FT())return;
  if(on){FT_BACKUP={};for(const [k,a] of Object.entries(FT_ARRS)){FT_BACKUP[k]=a.splice(0,a.length)}}
  else{for(const [k,a] of Object.entries(FT_ARRS)){a.splice(0,a.length,...FT_BACKUP[k])}FT_BACKUP=null}
  store.set('mdex-user-mode',on?'first':'returning');
  S.modal=null;S.fo=null;S.exhsQ='';S.catQ='';if(S.ml)S.ml.q='';if(S.mu)S.mu.q='';
  if(on&&['exh','editor'].includes(S.page))S.page='exhs';
  render();utSync();toast(on?'Showing the CMS as a first-time user: nothing has been added yet.':'Showing the CMS as a returning user with sample content.');
}
function utSync(){pmRender()}
let PM={open:false,view:'root'};
const GEAR='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
function pmOpenCount(){return ISSUES.filter(i=>(NOTES.status[i.id]||(i.res?'ok':'open'))!=='ok').length}
function pmRender(){const el=document.getElementById('ut-toggle');if(!el)return;const n=pmOpenCount();
  let menu='';
  if(PM.open&&PM.view==='root')menu=`<div class="pm-menu ${PM.enter?'enter':''}" role="menu" aria-label="Prototype settings">
    <button role="menuitem" data-pm="preview" class="${S.page!=='ds'?'cur':''}"><span class="pm-t"><b>Preview</b><small>Viewing as ${FT()?'a first-time user':'a returning user'}</small></span><span class="pm-c">›</span></button>
    <button role="menuitem" data-pm="mode-sheet" class="${S.page==='ds'?'cur':''}"><span class="pm-t"><b>Component sheet</b><small>Every component, type style and colour</small></span><span class="pm-c">›</span></button>
    <button role="menuitem" data-pm="backlog"><span class="pm-t"><b>Backlog</b><small>Review notes and logic issues</small></span>${n?`<span class="pm-n">${n}</span>`:''}<span class="pm-c">›</span></button>
    <button role="menuitem" data-pm="demo"><span class="pm-t"><b>Demo settings</b><small>Reset the demo or load sample content</small></span><span class="pm-c">›</span></button></div>`;
  if(PM.open&&PM.view==='demo')menu=`<div class="pm-menu" role="menu" aria-label="Demo settings"><button class="pm-back" data-pm="root" aria-label="Back">‹ Demo settings</button>
    <p class="pm-p">Tools for running the prototype in a review.</p>
    <button role="menuitem" data-pm="demo-reset"><span class="pm-t"><b>Reset demo data</b><small>Clear your changes and start fresh</small></span></button>
    <button role="menuitem" data-pm="demo-samples"><span class="pm-t"><b>Load sample hotspots</b><small>Add 5 example hotspots to Screen 1</small></span></button></div>`;
  if(PM.open&&PM.view==='preview')menu=`<div class="pm-menu" role="menu" aria-label="Preview as"><button class="pm-back" data-pm="root" aria-label="Back">‹ Preview</button>
    <p class="pm-p">See the CMS as someone who has just started, or as someone with exhibitions, media and museums already added.</p>
    ${[['first','First-time user','Every page shows its empty state'],['returning','Returning user','Sample exhibitions and content']].map(([k,l,sub])=>{const on=(k==='first')===FT();return `<button role="menuitemradio" aria-checked="${on}" class="${on?'on':''}" data-ut="${k}"><span class="pm-r" aria-hidden="true"></span><span class="pm-t"><b>${l}</b><small>${sub}</small></span></button>`}).join('')}</div>`;
  el.innerHTML=menu+`<button class="pm-fab ${PM.open?'on':''}" data-pm="toggle" aria-label="Prototype settings" aria-expanded="${PM.open}" title="Prototype settings">${GEAR}${n&&!PM.open?`<span class="pm-badge">${n}</span>`:''}</button>`;
}
(function(){const el=document.createElement('div');el.id='ut-toggle';el.className='pm';
  el.addEventListener('click',e=>{const u=e.target.closest('[data-ut]');if(u){setFT(u.dataset.ut==='first');return}
    const b=e.target.closest('[data-pm]');if(!b)return;const v=b.dataset.pm;
    if(v==='toggle'){PM.open=!PM.open;PM.view='root';PM.enter=PM.open;pmRender();PM.enter=false;return}else if(v==='backlog'){PM.open=false;S.sheet=true;render()}else if(v==='preview'){if(S.page==='ds'){Object.assign(S,S.dsRet||{page:'exhs'});render();scrollTo(0,0)}PM.open=true;PM.view='preview';pmRender()}else if(v==='mode-sheet'){PM.open=false;if(S.page!=='ds'){S.dsRet={page:S.page,sec:S.sec,exhFolder:S.exhFolder,catK:S.catK};pgGo('ds')}else pmRender()}else if(v==='demo-reset'){PM.open=false;pmRender();ACT.resetDemo();return}else if(v==='demo-samples'){PM.open=false;pmRender();ACT.loadSamples();return}else if(v==='mode-proto'){PM.open=false;if(S.page==='ds'){Object.assign(S,S.dsRet||{page:'exhs'});render();scrollTo(0,0)}else pmRender()}else PM.view=v;pmRender()});
  document.addEventListener('click',e=>{if(PM.open&&!e.composedPath().some(n=>n.id==='ut-toggle')){PM.open=false;pmRender()}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&PM.open){PM.open=false;pmRender()}});
  document.body.appendChild(el);})();
/* empty states */
const TBL_RE=/<table class="exh-tbl pg-tbl">[\s\S]*?<\/table>(\s*<p class="hint">[^<]*<\/p>)?/;
{const _exhs=exhsView;exhsView=function(){const h=_exhs();if(EXHS.length)return h;return h.replace(/<nav class="nf-pgn[^"]*"[\s\S]*?<\/nav>/,'').replace('<p class="none">No exhibitions match.</p>','').replace('<div class="exs-grid"></div>',`<div class="empty-st"><span class="es-ico raw"><img src="${UI('es-museum')}" alt=""></span><h3>No exhibitions yet</h3><p>Create your first exhibition by creating a new exhibition, then add sections and configure screens for your sections.</p><div class="es-acts"><button class="es-btn" data-act="exhsNew"><img src="${UI('es-plus')}" alt="">Create new exhibition</button><button class="es-btn sec" data-act="exhLearn">Learn about exhibitions<img src="${UI('es-arrow')}" alt=""></button></div></div>`)}}
{const _d=PAGES.dash;PAGES.dash=function(){const h=_d();if(NOTIFS.length)return h;return h.replace('<p class="hint">Nothing here yet.</p>',emptyState(`<img src="${UI('hdr-notifications')}" alt="">`,'You’re all caught up','Requests to publish, approvals and mentions from your team will appear here.',''))}}
{const _ci=catItems;catItems=function(k){return FT()?[]:_ci(k)}}
{const _c=PAGES.cat;PAGES.cat=function(){const h=_c();if(!FT())return h;const k=S.catK||'md',name=CAT_SUBS.find(c=>c[0]===k)[1];return h.replace(TBL_RE,emptyState(`<img src="${SB('cat')}" alt="">`,`No ${name} items yet`,`Items appear here once you add media to a ${name} section in an exhibition.`,'<button class="btn primary" data-act="exhsNav">Go to Exhibitions</button>'))}}
{const _m=PAGES.media;PAGES.media=function(){const h=_m();if(MEDIA_LIB.length)return h;return h.replace('<p class="hint">No media matches.</p>',emptyState(`<img src="${SB('media')}" alt="">`,'Your Media Library is empty','Upload images, video, audio or 3D files once, then reuse them across any exhibition.','<button class="btn primary" data-act="mlUpload">↑ Upload media</button>'))}}
{const _mu=PAGES.museums;PAGES.museums=function(){const h=_mu();if(MUSEUMS.length)return h;return h.replace(TBL_RE,emptyState(`<img src="${SB('museum')}" alt="">`,'No museums yet','Add a museum so curators can link artefacts and media to where they are housed.',''))}}
{const _p=PAGES.profile;PAGES.profile=function(){const h=_p();return FT()?h.replace(/<ul class="pf-act">[\s\S]*?<\/ul>/,'<p class="hint">No activity yet. Your edits and uploads will show here.</p>'):h}}
setTimeout(()=>{try{if(sessionStorage.getItem('mdex-reset-toast')){sessionStorage.removeItem('mdex-reset-toast');toast(FT()?'Demo reset. You are back to a fresh first-time user.':'Demo reset to the sample content. Your notes were kept.')}}catch(e){}},300);
if(store.get('mdex-user-mode','returning')==='first'){FT_BACKUP={};for(const [k,a] of Object.entries(FT_ARRS)){FT_BACKUP[k]=a.splice(0,a.length)}}
utSync();
PAGES.home=homeView;PAGES.settings=settingsView;PG_TITLE.home='Dashboard';PG_TITLE.settings='Settings';
{const _render=render;render=function(){_render();if(document.getElementById('ut-toggle'))pmRender();if(S.fo)fltPlace();if(S.stMenu)stPlace()}}

render();
