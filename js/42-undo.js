/* ===== Undo and redo: Cmd/Ctrl + Z, and Shift + Cmd/Ctrl + Z or Ctrl + Y =====
   Nothing has to register itself. After every redraw, input or click the content is compared with how it was:
   if it changed, that is one step. Typing in one field or dragging one slider joins up into a single step until you
   pause, and everything one click causes is one step.
   - Content = everything Save draft keeps (sdData, js/25), with whatever is being edited in a panel merged in, so a
     panel saving itself when you leave it is not a step of its own.
   - Each step also remembers where you were, so undo takes you back to the place it changes.
   - Opening, closing, zooming and switching language are not steps. Publishing and Live / Draft status are left alone.
   - Text fields outside the editor panel, and text being typed on the canvas, keep the browser's own undo. */
const HI={undo:[],redo:[],base:null,raw:'',open:null,gest:0,key:'',down:false,busy:false,t:0};
const HI_MAX=100,HI_PAUSE=1000;
const HI_UI=['page','sec','exhFolder','exhMode','panelTab','view','screen','tab','stageLang','drawer','imPg','l3','md','td','cwp','catK'];
const hiSections=d=>[d.MD.section,d.D.section,...Object.values(d.GAL).map(g=>g.section)].filter(Boolean);
/* the content as it reads now, for comparing only */
function hiSig(data,ui){const d=JSON.parse(data),u=JSON.parse(ui),drop=(o,ks)=>ks.forEach(k=>{delete o[k]});delete d.at;
  if(u.page==='editor'){const r=u.drawer,l=u.l3,m=u.md,hs=d.D.screens[u.screen]?.hotspots;
    if(u.sec==='map'){if(r?.draft&&hs){const i=hs.findIndex(h=>h.id===r.hid);if(i>=0)hs[i]=r.draft;else if(r.isNew)hs.push(r.draft)}
      const h=l&&hs?.find(x=>x.id===l.hid);if(h){h.detailHs=l.details||[];h.vd=l.vd;const f=l.form;if(f?.draft){const i=h.detailHs.findIndex(x=>x.id===f.id);if(i>=0)h.detailHs[i]=f.draft;else h.detailHs.push(f.draft)}}
      if(u.panelTab==='pages'&&u.imPg?.draft)d.D.pages[u.imPg.role]=u.imPg.draft}
    if(u.sec==='md'&&m?.draft){if(m.tab==='pages'&&m.pgRole)d.MD.pages[m.pgRole]=pgStyleOf(m.draft);else{const it=d.MD.screens[d.MD.cur].items,i=it.findIndex(x=>x.id===m.draft.id);if(i>=0)it[i]=m.draft}}
    if(u.sec==='th'&&u.td?.pg){const p=u.td.pg,g=d.GAL.th,sc=g.screens[g.cur]||g.screens.find(x=>x.id===g.cur);g.ts=p.draft.ts;if(p.role==='landing'&&sc)sc.landing={...sc.landing,title:p.draft.title,desc:p.draft.desc}}
    if(u.sec==='cw'&&u.cwp?.pg)d.GAL.cw.ts=u.cwp.pg.draft.ts}
  /* copies of the page styles, and which screen is open, are not edits */
  d.MD.screens.forEach(s=>s.items.forEach(x=>drop(x,PG_KEYS)));
  Object.values(d.D.screens).forEach(s=>{if(s.settings)delete s.settings.pin;(s.hotspots||[]).forEach(h=>drop(h,IMPG_KEYS.concat('panelPreview')))});
  delete d.MD.cur;Object.values(d.GAL).forEach(g=>{delete g.cur});
  hiSections(d).forEach(s=>drop(s,['status','edited']));d.EXHS.forEach(x=>drop(x,['status','pending']));
  Object.keys(d.N).forEach(k=>{if(!d.N[k]?.length)delete d.N[k];else d.N[k].forEach(x=>{delete x.status})});
  d.EXHS.sort((a,b)=>a.key<b.key?-1:1);delete d.exh;delete d.ST.dirty;/* opening an exhibition moves it to the front of the list */
  return JSON.stringify(d)}
function hiTake(){imPages();cwUpgrade();
  const data=JSON.stringify({...sdData(),at:0}),ui=JSON.stringify(Object.fromEntries(HI_UI.map(k=>[k,S[k]]))),raw=data+ui;
  if(raw===HI.raw&&HI.base)return HI.base;HI.raw=raw;return {data,ui,sig:hiSig(data,ui)}}
function hiCheck(){clearTimeout(HI.t);HI.t=0;if(!HI.base||HI.busy)return;
  const was=HI.base,now=hiTake();HI.base=now;if(now===was||now.sig===was.sig)return;
  const o=HI.open,t=Date.now();HI.redo=[];
  if(o&&(o.gest===HI.gest||o.key&&o.key===HI.key&&t-o.at<HI_PAUSE)){Object.assign(o,{after:now,at:t,gest:HI.gest});if(o.after.sig===o.before.sig){HI.undo.pop();HI.open=null}return}
  HI.open={before:was,after:now,key:HI.key,gest:HI.gest,at:t};HI.undo.push(HI.open);if(HI.undo.length>HI_MAX)HI.undo.shift()}
const hiSoon=()=>{if(HI.base&&!HI.t&&!HI.down&&!HI.busy)HI.t=setTimeout(hiCheck,0)};
{const _r=render;render=function(){const r=_r.apply(this,arguments);hiSoon();return r}}

/* ---------- putting a step back ---------- */
function hiApply(st){const s=JSON.parse(st.data),u=JSON.parse(st.ui),arr=(a,b)=>a.splice(0,a.length,...b);
  const live=hiSections({MD,D,GAL}).map(x=>x.status),exSt=new Map(EXHS.map(x=>[x.key,x])),nSt=new Map(Object.values(EXH_NEW_SECS).flat().map(x=>[x?.key,x?.status]));
  dgRestoreObj(MD,s.MD);Object.keys(s.GAL).forEach(k=>dgRestoreObj(GAL[k],s.GAL[k]));dgRestoreObj(D,s.D);
  Object.keys(EXH_NEW_SECS).forEach(k=>{delete EXH_NEW_SECS[k]});Object.assign(EXH_NEW_SECS,s.N);
  [[EXHS,s.EXHS],[MEDIA_LIB,s.MEDIA_LIB],[MUSEUMS,s.MUSEUMS],[LAYOUTS,s.LAYOUTS]].forEach(([a,b])=>arr(a,b));
  [[SEC_DATES,s.SEC_DATES],[SEC_DELETED,s.SEC_DELETED],[COVERS,s.COVERS]].forEach(([a,b])=>dgRestoreObj(a,b));
  Object.keys(s.ST).forEach(k=>{if(typeof ST[k]!=='function')ST[k]=s.ST[k]});
  hiSections({MD,D,GAL}).forEach((x,i)=>{x.status=live[i];if(x.status==='live')x.edited=true});
  EXHS.forEach(x=>{const w=exSt.get(x.key);if(w){x.status=w.status;if(w.pending===undefined)delete x.pending;else x.pending=w.pending}});
  Object.values(EXH_NEW_SECS).flat().forEach(x=>{if(x&&nSt.has(x.key))x.status=nSt.get(x.key)});
  EXH=EXHS.find(e=>e.key===s.exh)||EXH;
  HI_UI.forEach(k=>{if(k in u)S[k]=u[k];else delete S[k]});
  if(S.td?.pg)S.td.pg.sc=galScr('th');
  Object.assign(S,{mode:null,popover:null,fsOpen:null,tsOpen:null,klOpen:null,ccm:false,undo:null,toast:null});
  ['md','td','cwp'].forEach(k=>{if(S[k]){S[k].more=null;if(k==='md')Object.assign(S.md,{roleMenu:null,langOpen:false,playing:false,cvPlay:null})}});if(S.drawer)S.drawer.typeOpen=false}
function hiGo(dir){const back=dir==='undo',from=HI[dir],to=HI[back?'redo':'undo'];hiCheck();
  const st=from.pop();if(!st){toast(back?'Nothing to undo.':'Nothing to redo.');return}
  to.push(st);HI.open=null;HI.busy=true;
  const m=S.modal,keep=liveSettings(m)&&!m.scrTarget?m:null;
  try{if(typeof mdCvStop==='function')mdCvStop();hiApply(back?st.before:st.after);
    S.modal=keep;if(keep){keep.draft=liveSettings(keep).get();keep.last=JSON.stringify(keep.draft)}
    if(DG.snap!=null&&dgLoc())DG.cur=dgLoc();/* still the same unsaved draft, even when this moves to another section */
    const ok=DG.ok;DG.ok=true;try{toast(back?'Change undone.':'Change redone.')}finally{DG.ok=ok}
  }finally{HI.busy=false;HI.raw='';HI.base=hiTake()}}

/* ---------- what you are doing ---------- */
const HI_TEXT='textarea,[contenteditable]:not([contenteditable="false"]),input:not([type]),input[type=text],input[type=search],input[type=number],input[type=email],input[type=url],input[type=password]';
const hiField=e=>e.id?'#'+CSS.escape(e.id):e.dataset&&Object.keys(e.dataset).length?e.tagName.toLowerCase()+[...e.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join(''):'';
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,e=>{if(!HI.base)HI.base=hiTake();else if(HI.t)hiCheck();/* the first press sets the starting point, after any saved draft has loaded */
  HI.gest++;HI.key='';if(ev==='pointerdown')HI.down=true},true));
['pointerup','pointercancel','dragend','drop'].forEach(ev=>addEventListener(ev,()=>{HI.down=false;hiSoon()},true));
['click','change','keyup'].forEach(ev=>addEventListener(ev,hiSoon,true));
addEventListener('input',e=>{HI.key=hiField(e.target);hiSoon()},true);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(!(e.metaKey||e.ctrlKey)||e.altKey||e.isComposing||(k!=='z'&&!(k==='y'&&e.ctrlKey&&!e.metaKey)))return;
  const dir=k==='y'||e.shiftKey?'redo':'undo',c=CTE.edit,t=e.target;
  if(c){if(dir==='redo'||c.el.innerText!==c.was)return;cteDeselect()}/* typing on the canvas: the browser takes it back letter by letter, then the step before it */
  const scrim=document.querySelector('.scrim,[aria-modal="true"]'),live=liveSettings(S.modal);
  if(!c&&t.matches?.(HI_TEXT)&&!(t.closest('.work aside.panel')&&!t.closest('[role=search],.dd-new')||live&&t.closest('.scrim')))return;
  if(scrim&&!live||S.preview||S.galPv||S.mdFull)return;
  e.preventDefault();e.stopImmediatePropagation();HI.down=false;
  const a=document.activeElement,f=!c&&a?.matches?.(HI_TEXT)?hiField(a):'';if(a&&a!==document.body)a.blur();
  hiGo(dir);
  const el=f&&document.querySelector(f);if(el){el.focus({preventScroll:true});const n=el.value?.length;try{el.setSelectionRange(n,n)}catch(_){}}},true);
