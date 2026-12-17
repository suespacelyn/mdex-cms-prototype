/* Canvas header ⋮ menu: replaces the "Screen settings" pill. Add more canvas actions to CCM_OPTS. */
function ccMore(act,arg){act=act||'openSettings';S.ccmAct=[act,arg];const open=!!S.ccm;
  return `<button class="cc-more" data-act="ccmOpen" aria-haspopup="menu" aria-expanded="${open}" aria-label="Screen options" title="More options">${KEBAB}</button>`}
function ccmView(){if(!S.ccm)return '';const [act,arg]=S.ccmAct||['openSettings'];
  return `<div class="cm-pop ccm-pop" role="menu" aria-label="Screen options">
    <button role="menuitem" class="cm-opt" title="Applied to the whole screen: Screen ID, orientation, background, logo and session timeout" data-act="ccmDo" data-arg="${act}|${arg??''}">${IMG('settings-16')}Screen settings</button>
  </div>`}
function ccmPlace(){const p=document.querySelector('.ccm-pop'),b=document.querySelector('.cc-more');if(!p||!b)return;const r=b.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
  const top=r.bottom+6+h>innerHeight-8?r.top-h-6:r.bottom+6;p.style.top=Math.max(8,top)+'px';p.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+'px'}
Object.assign(ACT,{
  ccmOpen(){S.ccm=!S.ccm;render();if(S.ccm)document.querySelector('.ccm-pop .cm-opt')?.focus()},
  ccmDo(a){const i=a.indexOf('|'),act=a.slice(0,i),arg=a.slice(i+1);S.ccm=false;render();ACT[act]&&ACT[act](arg||undefined)}});
{const _m=modal;modal=function(){return (S.ccm&&document.querySelector('.cc-more')?ccmView():'')+_m()}}
{const _r=render;render=function(){if(S.ccm&&S.modal)S.ccm=false;_r();if(S.ccm){if(!document.querySelector('.ccm-pop')){S.ccm=false}else ccmPlace()}}}
document.addEventListener('click',e=>{if(!S.ccm||!e.target.isConnected||e.target.closest('.ccm-pop,.cc-more'))return;S.ccm=false;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.ccm){e.preventDefault();e.stopImmediatePropagation();S.ccm=false;render();document.querySelector('.cc-more')?.focus()}},true);
addEventListener('scroll',()=>{if(S.ccm)ccmPlace()},true);addEventListener('resize',()=>{if(S.ccm)ccmPlace()});

/* Canvas bottom-right toolbar: icon-only actions. pv = [action, arg, tooltip] for Preview, or null when the canvas has no preview. */
function ccToolbar(pv,help,zm){/* zm = [zoom action, current %]; one toolbar on every template: zoom, preview, help */
  return `<div class="cc-tb" role="toolbar" aria-label="Canvas tools">
    ${zm?`<span class="cc-zoom" role="group" aria-label="Zoom"><button class="cc-tbi" data-act="${zm[0]}" data-arg="-25" aria-label="Zoom out" title="Zoom out">${ICO_MINUS}</button><span class="cc-zv">${zm[1]}%</span><button class="cc-tbi" data-act="${zm[0]}" data-arg="25" aria-label="Zoom in" title="Zoom in">${ICO_PLUS}</button></span><button class="cc-tbi cc-pan ${S.pan?'on':''}" data-act="ccPan" aria-pressed="${!!S.pan}" aria-label="Pan" title="${zm[1]>100||imScenePannable()?'Pan: drag the preview to move around':'Zoom in to pan'}" ${zm[1]>100||imScenePannable()?'':'disabled'}>${ICO_PAN}</button><span class="cc-sep" aria-hidden="true"></span>`:''}
    ${pv&&S.page==='editor'&&S.sec==='md'&&MD.items.length>1?`<button class="cc-tbi cc-play ${S.md.playing?'on':''}" data-act="mdCvToggle" aria-pressed="${!!S.md.playing}" aria-label="${S.md.playing?'Pause':'Play'}" title="${S.md.playing?'Pause':'Play the sequence here'}">${S.md.playing?'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>'}</button>`:''}
    ${pv?`<button class="cc-tbi pv-btn" data-act="${pv[0]}" ${pv[1]!==''&&pv[1]!=null?`data-arg="${pv[1]}"`:''} aria-label="Preview" title="${pv[2]}">${IMG('maximize-18')}</button>`:''}
    <span class="cc-help"><button class="cc-tbi" data-act="noop" aria-label="Help" aria-describedby="cc-tip">${HELP_ICO}</button>${help?`<span class="cc-tip" id="cc-tip" role="tooltip">${help}</span>`:''}</span>
  </div>`}

/* Card ⋮ menu: Duplicate (exhibition, section or screen). Copies go in right after the original, named "(copy)", as drafts. Undo removes the copy. */
{const _v=cmView;cmView=function(){const h=_v();if(!S.cm)return h;const dup=`<button role="menuitem" class="cm-opt" data-act="cmDo" data-arg="duplicate">${IMG('copy-20')}Duplicate</button>`;
  return h.replace('<hr>',dup+'<hr>')}}
function dupName(n,all){let nm=`${n} (copy)`,i=2;while(all.includes(nm))nm=`${n} (copy ${i++})`;return nm}
function dupExh(key){const i=EXHS.findIndex(e=>e.key===key);if(i<0)return;const x=EXHS[i],c={...clone(x),key:nid('ex'),name:dupName(x.name,EXHS.map(e=>e.name)),status:'draft'};
  EXHS.splice(i+1,0,c);toast(`${c.name} created.`,()=>{const j=EXHS.indexOf(c);if(j>-1)EXHS.splice(j,1);render()});render()}
function dupSec(key){const s=exhSections().find(x=>x.key===key);if(!s)return;const list=asSecs(),ns=list.find(x=>x.key===key);
  let id=+asNextId();const c=ns?clone(ns):{tk:key,tpl:s.tpl,dot:s.dot,icon:s.icon,screens:clone(s.screens).map((r,i)=>({...r,mscr:i,scr:undefined})),media:[],map:null};
  Object.assign(c,{key:nid('ns'),name:dupName(s.name,exhSections().map(x=>x.name)),status:'draft'});c.screens.forEach(r=>{r.id=String(id++)});
  const at=ns?list.indexOf(ns)+1:list.length;list.splice(at,0,c);toast(`${c.name} created.`,()=>{const j=list.indexOf(c);if(j>-1)list.splice(j,1);render()});render()}
function dupScr(arg){const ref=scrRef(arg);if(!ref)return;const k=ref.sec.key,name=ref.get()||'Screen',newId=asNextId();
  const add=(list,mk,names)=>{if(list.length>=MAX_SCREENS){toast(`A section can have up to ${MAX_SCREENS} screens.`);return}const at=ref.i+1,c=mk(clone(list[ref.i]),dupName(name,names));list.splice(at,0,c);
    toast(`${dupName(name,names)} created.`,()=>{const j=list.indexOf(c);if(j>-1)list.splice(j,1);render()});render()};
  const ns=asSecs().find(x=>x.key===k);
  if(ns)return add(ns.screens,(c,n)=>({...c,n,id:newId}),ns.screens.map(r=>r.n));
  const gal=k==='md'?MD:GAL[k];
  if(gal)return add(gal.screens,(c,n)=>{c.name=n;if(c.id)c.id=nid('ms');c.settings.screenId=newId;return c},gal.screens.map(r=>r.name));
  if(k==='map'){if(D.order.length>=MAX_SCREENS){toast(`A section can have up to ${MAX_SCREENS} screens.`);return}const nidk=nid('scr'),c=clone(D.screens[ref.id]),n=dupName(name,D.order.map(i=>D.screens[i].name));
    c.name=n;if(c.id)c.id=nidk;c.settings.screenId=newId;D.screens[nidk]=c;const at=D.order.indexOf(ref.id)+1;D.order.splice(at,0,nidk);
    toast(`${n} created.`,()=>{const j=D.order.indexOf(nidk);if(j>-1)D.order.splice(j,1);delete D.screens[nidk];render()});render()}}
{const _d=ACT.cmDo;ACT.cmDo=function(what){if(what!=='duplicate')return _d(what);const c=S.cm.indexOf('|'),kind=S.cm.slice(0,c),key=S.cm.slice(c+1);S.cm=null;
  if(kind==='exh')return dupExh(key);if(kind==='scr')return dupScr(key);return dupSec(key)}}

/* Exhibition card ⋮ menu: View exhibition details. Opens the New Exhibition modal filled with what was saved.
   Exhibitions made with the modal keep their full form (x.axd); the sample ones are filled from their card data. */
{const _c=axCommit;axCommit=function(){const x=_c();if(x&&S.ax)x.axd=clone(S.ax.d);return x}}
function axFromExh(x){const d=axBlank();d.title.en=x.name||'';d.desc.en=x.desc||'';
  if(x.start&&x.start!=='9999')d.start=x.start;
  const endTxt=String(x.dates||'').split('–')[1];const e=endTxt&&new Date(endTxt.trim());if(e&&!isNaN(e))d.end=isoD(e);
  const mu=axMuseums().find(m=>m.name===x.loc);d.museum=mu?mu.id:null;
  if(x.img)d.hero={name:'Cover image',url:x.img};if(x.logo)d.logo={name:'Exhibition logo',url:x.logo};return d}
function exhDetails(key){const x=EXHS.find(e=>e.key===key);if(!x)return;const d=x.axd?clone(x.axd):axFromExh(x);
  S.ax={d,lang:'en',err:{},dd:null,step:null,key:x.key,id:x.id,saved:JSON.stringify(d),view:true,pending:!!x.pending};S.stMenu=null;render()}
{const _v=axView;axView=function(){let h=_v();const a=S.ax;if(!a||!a.view||a.pending)return h;const x=EXHS.find(e=>e.key===a.key);
  if(x&&x.status&&x.status!=='draft')h=h.replace('<span class="chip draft">Draft</span>',`<span class="chip ${x.status}">${EXH_STATUS[x.status]||x.status}</span>`);
  return h.replace('aria-label="Add new exhibition"','aria-label="Exhibition details"')}}
{const _v=cmView;cmView=function(){const h=_v();if(!S.cm||!S.cm.startsWith('exh|'))return h;
  return h.replace('<div class="cm-pop" role="menu" aria-label="Card actions">',m=>m+`<button role="menuitem" class="cm-opt" data-act="cmDo" data-arg="details">${IMG('info-square-16')}View exhibition details</button>`)}}
{const _d=ACT.cmDo;ACT.cmDo=function(what){if(what!=='details')return _d(what);const key=S.cm.slice(S.cm.indexOf('|')+1);S.cm=null;exhDetails(key)}}

const mdPageName=x=>x.role==='landing'?'Landing page':x.role==='transition'?'Transition page':(x.title.en||x.file||'Media item');


/* Side panel height follows the Preview canvas card: the card's height is copied to --cc-h on .work
   after every render and whenever the card resizes (zoom, window size). The panel scrolls inside that slot. */
const ccRO=window.ResizeObserver?new ResizeObserver(es=>es.forEach(e=>ccSyncH(e.target))):null;let ccObs=null;
function ccSyncH(c){c=c||document.querySelector('.work>.panel.canvas');const w=c&&c.parentElement;if(!w)return;w.style.setProperty('--cc-h',Math.round(c.getBoundingClientRect().height)+'px')}
{const _r=render;render=function(){_r();const c=document.querySelector('.work>.panel.canvas');if(!c)return;ccSyncH(c);if(ccRO&&ccObs!==c){if(ccObs)ccRO.unobserve(ccObs);ccRO.observe(c);ccObs=c}}}

/* ===== Shared shells: ONE Preview canvas and ONE side panel component for every CMS template =====
   Change the markup here, or the .pc-shell / .sp-shell rules in css/10-add-section.css, and every
   template (Moving Display, Thematic Display, Collections Wall, Interactive Map) follows.
   previewCanvas: more = ⋮ button, picker = optional row under the title (e.g. a hint), stage = the preview,
   toolbar = ccToolbar(...).  sidePanel: tabs = .ptabs markup, inner = everything under the tabs. */
function previewCanvas({more='',picker='',stage='',toolbar=''}){
  return `<section class="panel canvas pc-shell">
    <div class="cc-head"><h2>${esc(TERM.canvas)}</h2><div class="cc-acts">${more}</div></div>
    <div class="cc-tools">${picker}</div>
    ${stage}
    <div class="cc-bot">${toolbar}</div>
  </section>`}
function spOpen({tabs='',cls='',attrs=''}){/* opens the side panel shell + its tab row; close with </aside> */
  return `<aside class="panel me sp-shell ${cls}" ${attrs}><div class="me-tabs">${tabs}</div>`}

/* Editor title = the section name only (no section switcher dropdown). To edit another section, go back via the breadcrumb. */
secSwitch=function(cur){const s=exhSections().find(x=>x.key===cur);return `<h2>${esc(s?s.name:'Section')}</h2>`};

/* ===== Exhibition logo (Section details › Exhibition Logo image) =====
   The sample user uses the NHB logo on every template; an uploaded file replaces it in every preview. */
const NHB_LOGO='md-assets/nhb-logo.png';
/* Exhibition logo rule: no logo uploaded on the exhibition = logo turned off automatically
   (kiosk previews hide it; Screen settings › Show Exhibition Logo is off and locked; Section details says so).
   Sample exhibitions use the NHB logo; ones created or edited without a logo have logo:null. */
const exhRec=()=>typeof EXH!=='undefined'&&EXH&&EXH.key?EXHS.find(e=>e.key===EXH.key):null;
const exhHasLogo=()=>{const x=exhRec();return !x||x.logo!==null};
const logoOn=st=>!!st&&st.showLogo!==false&&exhHasLogo();
const secLogoUrl=sec=>exhHasLogo()&&sec&&sec.logo?(sec.logoUrl||NHB_LOGO):null;
[MD.section,GAL.th.section,GAL.cw.section,D.section].forEach(s=>{if(s&&!s.logo){s.logo='nhb-logo.png';s.logoUrl=NHB_LOGO}});
{const _sd=sampleData;sampleData=function(){const d=_sd();if(d.section&&!d.section.logo){d.section.logo='nhb-logo.png';d.section.logoUrl=NHB_LOGO}return d}}
/* keep the uploaded file's picture, not just its name */
document.addEventListener('change',e=>{const el=e.target;if(el.dataset?.sdfile===undefined||!el.files?.[0]||S.modal?.kind!=='secDetails')return;S.modal.draft[(S.sdPick||'logo')+'Url']=URL.createObjectURL(el.files[0])},true);
/* Moving Display media / transition pages: real logo top-left instead of the placeholder */
{const _s=mdStage;mdStage=function(it,o={}){const h=_s(it,o);const u=secLogoUrl(MD.section);
  return h.replace(/<div class="k-logo md-logo (p-[a-z-]+)" aria-label="Exhibition logo placeholder">[\s\S]*?<\/span><\/div>/,(m,p)=>u?`<img class="mdk-logo mdk-logo-abs ${p}" src="${u}" alt="Exhibition logo">`:'')}}

/* Pop-up menus inside the preview stage (e.g. Add Hotspot › media type) are never clipped by the canvas:
   after each render the menu is shown as a floating copy on top of the page, at the exact same spot;
   the original stays in place (hidden) as the anchor, so the copy follows on scroll / resize. */
function ccFloatPops(){document.querySelectorAll('.pop-float').forEach(e=>e.remove());
  document.querySelectorAll('.pc-shell .stage .pop, .pc-shell .stage-in .pop, .pc-shell .kscene .pop').forEach(p=>{
    const c=p.cloneNode(true);c.classList.add('pop-float');c.removeAttribute('style');p.classList.add('pop-anchor');p.setAttribute('aria-hidden','true');
    (document.getElementById("app")||document.body).appendChild(c);ccPlaceFloat(p,c);c.querySelector('button')?.focus({preventScroll:true})})}
function ccPlaceFloat(p,c){const r=p.getBoundingClientRect();Object.assign(c.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',margin:0})}
function ccRefloat(){document.querySelectorAll('.pop-float').forEach(c=>{const p=document.querySelector('.pc-shell .pop.pop-anchor');if(p)ccPlaceFloat(p,c);else c.remove()})}
{const _r=render;render=function(){_r();ccFloatPops()}}
addEventListener('scroll',ccRefloat,true);addEventListener('resize',ccRefloat);

/* ===== Pan (toolbar) — no scrollbars on the preview; zoom in, turn on Pan, drag to move around ===== */
const ICO_PAN='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5v-8a1.5 1.5 0 0 1 3 0v8M14 11.5v-6a1.5 1.5 0 0 1 3 0v7M17 10.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-7 7h-1.2a7 7 0 0 1-5.6-2.8L3.5 15.4a1.6 1.6 0 0 1 2.4-2.1L8 15"/></svg>';
S.panOff=S.panOff||{};
const ccZoomNow=()=>S.view==='l3'&&S.l3?(S.l3.zoom||100):S.sec==='map'?S.zoom:100;/* only the Interactive Map zooms */
/* hotspot page (side panel open): the map can always be moved, so Pan works at any zoom */
function imScenePannable(){const d=S.drawer;return S.sec==='map'&&S.page==='editor'&&!!d&&S.panelTab==='edit'&&ppOn(d.draft)}
ACT.ccPan=function(){if(ccZoomNow()<=100&&!imScenePannable())return;S.pan=!S.pan;render()};
function ccPanTarget(){const c=document.querySelector('.work>.pc-shell');if(!c)return null;return c.querySelector(':scope>.stage')||c.querySelector(':scope>.md-stage, :scope>.gal-stage, :scope>.stage-scene')}
const ccPanKey=t=>t&&t.classList.contains('stage-scene')?S.sec+':scene':S.sec;
function ccApplyPan(){const c=document.querySelector('.work>.pc-shell');if(!c)return;if(ccZoomNow()<=100){if(!imScenePannable())S.pan=false;S.panOff[S.sec]=null;S.panOff[S.sec+':scene']=null}
  c.classList.toggle('panning',!!S.pan);const t=ccPanTarget();if(!t)return;const o=S.panOff[ccPanKey(t)]||{x:0,y:0};
  if(t.classList.contains('stage')){t.scrollLeft=o.x;t.scrollTop=o.y}
  else if(t.classList.contains('stage-scene'))ccSceneXf(t,o);
  else t.style.translate=`${o.x}px ${o.y}px`}
/* hotspot page preview (.stage-scene): zoom scales the kiosk scene from its centre; the hand tool pans it in both directions.
   Each render makes a new scene, so it starts from the last applied transform and eases to the new one (slow, centred). */
let ccSceneLast='';
function ccSceneXf(t,o){const ks=t.querySelector(':scope>.kscene');if(!ks)return;t.style.translate='';
  const k=ccZoomNow()/100,mx=Math.max(0,(k-1)*t.clientWidth/2),my=Math.max(0,(k-1)*t.clientHeight/2);o={x:clamp(o.x,-mx,mx),y:clamp(o.y,-my,my)};S.panOff[ccPanKey(t)]=k>1?o:null;
  const xf=`translate(${o.x}px, ${o.y}px) scale(${k})`;ks.style.transformOrigin='50% 50%';
  if(ccDrag||matchMedia('(prefers-reduced-motion: reduce)').matches){ks.style.transition='none';ks.style.transform=xf;ccSceneLast=xf;return}
  if(ks.dataset.xf!==undefined){ks.style.transition='transform .5s cubic-bezier(.4,0,.2,1)';ks.style.transform=xf}
  else{ks.style.transition='none';ks.style.transform=ccSceneLast||xf;void ks.offsetWidth;ks.style.transition='transform .5s cubic-bezier(.4,0,.2,1)';ks.style.transform=xf}
  ks.dataset.xf='';ccSceneLast=xf}
{const _r=render;render=function(){_r();ccApplyPan()}}
let ccDrag=null;
document.addEventListener('pointerdown',e=>{if(!S.pan)return;const t=ccPanTarget();if(!t||!t.contains(e.target))return;e.preventDefault();const o=S.panOff[ccPanKey(t)]||{x:0,y:0};ccDrag={x:e.clientX,y:e.clientY,o:{...o},t};document.querySelector('.work>.pc-shell')?.classList.add('grabbing')},true);
document.addEventListener('pointermove',e=>{if(!ccDrag)return;const {t,o}=ccDrag,dx=e.clientX-ccDrag.x,dy=e.clientY-ccDrag.y;
  if(t.classList.contains('stage')){const mx=t.scrollWidth-t.clientWidth,my=t.scrollHeight-t.clientHeight;S.panOff[S.sec]={x:clamp(o.x-dx,0,mx),y:clamp(o.y-dy,0,my)}}
  else if(t.classList.contains('stage-scene')){const r=t.getBoundingClientRect(),k=ccZoomNow()/100,mx=Math.max(0,(k-1)*r.width/2),my=Math.max(0,(k-1)*r.height/2);S.panOff[ccPanKey(t)]={x:clamp(o.x+dx,-mx,mx),y:clamp(o.y+dy,-my,my)}}
  else{const box=t.parentElement.getBoundingClientRect(),w=t.getBoundingClientRect().width,mx=Math.max(0,(w-box.width)/2+40);S.panOff[S.sec]={x:clamp(o.x+dx,-mx,mx),y:0}}
  ccApplyPan()});
document.addEventListener('pointerup',()=>{if(!ccDrag)return;ccDrag=null;document.querySelector('.work>.pc-shell')?.classList.remove('grabbing')});
/* while panning, clicks on the preview don't place hotspots or open items */
document.addEventListener('click',e=>{if(S.pan&&ccPanTarget()?.contains(e.target)){e.stopImmediatePropagation();e.preventDefault()}},true);

/* ===== Interactive Map hotspot list = Media Sequence row style =====
   Card rows with drag grip (reorder), number, preview image, name + type, ⋮ menu (Edit, Delete).
   Detail hotspots (picture / 3D) are not listed here; open the parent hotspot to see them. */
const HS_TYPE_ICON={image:'type-image',video:'type-video',audio:'type-audio',picture:'type-picture',model:'type-3d'};
function hsThumb(h){const src=mediaSrc(h.media);return src?`<img src="${src}" alt="">`:`<span class="mt-ico hs-ti">${IMG(HS_TYPE_ICON[h.type]||'type-image')}</span>`}
/* The list follows the Hotspots language button: 中文 shows each hotspot's Chinese title (falls back to the English name if none yet). */
function hsListName(h){return ((S.stageLang||'en')==='zh'&&h.title.zh?.trim())||h.name||h.title.en}
function hsRow(h,i){const sel=S.drawer?.hid===h.id,more=S.hsMore===h.id,nm=hsListName(h),zl=(S.stageLang||'en')==='zh';
  return `<li draggable="true" data-hsrow="${h.id}"><div class="row md-row md-irow hs-irow ${sel?'sel':''}" data-act="openHotspot" data-arg="${h.id}" ${sel?'aria-current="true"':''}><span class="grip" aria-hidden="true">⠿</span><span class="num" style="background:${hsColour()}">${i+1}</span><span class="mt">${hsThumb(h)}</span><span class="t"><b class="hs-n ${nm?'':'untitled'}" ${zl&&nm===h.title.zh?.trim()?'lang="zh"':''}>${esc(nm||'Untitled hotspot')}</b><span>${TYPES[h.type].badge}</span></span></div>
    <button class="card-more md-more" data-act="hsMore" data-arg="${h.id}" aria-haspopup="menu" aria-expanded="${more}" aria-label="More for ${esc(nm||'hotspot '+(i+1))}" title="More">${KEBAB}</button>
    ${more?`<div class="cm-pop md-more-pop" role="menu"><button role="menuitem" class="cm-opt" data-act="hsEdit" data-arg="${h.id}">${IMG('pencil-16')}Edit hotspot</button><hr><button role="menuitem" class="cm-opt danger" data-act="hsDel" data-arg="${h.id}">${IMG('trash-18')}Delete hotspot</button></div>`:''}
    </li>`}
{const _p=hotspotsPanel;hotspotsPanel=function(){const h=_p(),sc=scr();if(!sc.map||!sc.hotspots.length)return h;
  return h.replace(/<ol class="tree">[\s\S]*<\/ol>/,`<ol class="md-list md-ilist hs-list">${sc.hotspots.map(hsRow).join('')}</ol>`)}}
Object.assign(ACT,{
  hsMore(id){S.hsMore=S.hsMore===id?null:id;render()},
  hsEdit(id){S.hsMore=null;ACT.openHotspot(id)},
  hsDel(id){S.hsMore=null;ACT.openHotspot(id);if(S.drawer?.hid===id)ACT.askDelete()}});
document.addEventListener('click',e=>{if(!S.hsMore||!e.target.isConnected||e.target.closest('.hs-list .md-more,.hs-list .md-more-pop'))return;S.hsMore=null;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.hsMore){e.preventDefault();e.stopImmediatePropagation();S.hsMore=null;render()}},true);
/* drag to reorder (numbers follow the new order) */
let hsDrag=null;
document.addEventListener('dragstart',e=>{const li=e.target.closest?.('[data-hsrow]');if(!li)return;hsDrag=li.dataset.hsrow;e.dataTransfer.effectAllowed='move';li.classList.add('dragging')});
document.addEventListener('dragover',e=>{const li=e.target.closest?.('[data-hsrow]');if(!li||!hsDrag)return;e.preventDefault();document.querySelectorAll('[data-hsrow].over').forEach(x=>x.classList.remove('over'));if(li.dataset.hsrow!==hsDrag)li.classList.add('over')});
document.addEventListener('drop',e=>{const li=e.target.closest?.('[data-hsrow]');if(!li||!hsDrag)return;e.preventDefault();const a=scr().hotspots,from=a.findIndex(x=>x.id===hsDrag),to=a.findIndex(x=>x.id===li.dataset.hsrow);if(from>-1&&to>-1&&from!==to){const [m]=a.splice(from,1);a.splice(to,0,m);touch();toast(`Moved to position ${to+1}.`)}hsDrag=null;render()});
document.addEventListener('dragend',()=>{hsDrag=null;document.querySelectorAll('[data-hsrow]').forEach(x=>x.classList.remove('over','dragging'))});

/* Returning-user preview: the Interactive Map already has five hotspots on Screen 1, one per media type
   (Image, Video, Audio, Picture with hotspots, 3D with hotspots). First-time users start with none. */
const rtSamples=()=>sampleHotspots().map(h=>(h.name=h.title.en,h));
function rtSeedHotspot(){const s1=D.screens.s1;if(!s1||FT())return;if(!s1.map)s1.map={kind:'sample',variant:'chinatown',name:'chinatown-map.png'};
  if(!s1.hotspots.length)s1.hotspots.push(...rtSamples())}
function rtUnseedHotspot(){const s1=D.screens.s1;if(!s1)return;const ids=new Set(sampleHotspots().map(h=>h.id));if(s1.hotspots.length&&s1.hotspots.every(h=>ids.has(h.id)))s1.hotspots.splice(0)}
rtSeedHotspot();
{const _f=setFT;setFT=function(on){_f(on);if(FT())rtUnseedHotspot();else rtSeedHotspot();render()}}
{const _sd=sampleData;sampleData=function(){const d=_sd();if(!FT()&&d.screens?.s1&&!d.screens.s1.hotspots.length)d.screens.s1.hotspots.push(...rtSamples());return d}}

/* ===== Interactive Map editor headers = Moving Display layout =====
   Tabs: just "Hotspots"; editing adds a breadcrumb under it (Hotspots › Hotspot Panel › View Details).
   Title line: hotspot name … language button · bin. The EN / 中文 switch inside the form is gone. */
const IM_LANGS=[['en','English','EN'],['zh','中文','中文']];
function klBtn(key,cur,act){const open=S.klOpen===key,c=IM_LANGS.find(l=>l[0]===cur)||IM_LANGS[0];
  return `<div class="lang-dd kl ${open?'open':''}" data-kl="${key}"><button type="button" class="kl-btn lang-btn" data-act="klOpen" data-arg="${key}" aria-haspopup="listbox" aria-expanded="${open}" aria-label="Language you are editing: ${c[1]}" title="Language you are editing"><img class="kl-g" src="ui-assets/lang-globe.svg" alt=""><span class="kl-t ${cur==='zh'?'zh':''}">${c[2]}</span><img class="kl-c" src="ui-assets/lang-chevron.svg" alt=""></button>
    ${open?`<div class="kl-sheet lang-list" role="listbox" aria-label="Language">${IM_LANGS.map(([k,l])=>`<button type="button" role="option" aria-selected="${k===cur}" class="kl-opt ${k===cur?'on':''} ${k==='zh'?'zh':''}" data-act="${act}" data-arg="${k}">${l}</button>`).join('')}</div>`:''}</div>`}
ACT.klOpen=function(k){S.klOpen=S.klOpen===k?null:k;render()};
document.addEventListener('click',e=>{if(!S.klOpen)return;if(e.target.closest?.('.kl-opt')){S.klOpen=null;return}if(!e.target.isConnected||e.target.closest('[data-kl]'))return;S.klOpen=null;render()},true);
const imCrumb=(items)=>`<nav class="mcrumb md-crumb" aria-label="Breadcrumb">${items.map(([l,act],i)=>i<items.length-1?`<button class="mc" data-act="${act}" data-arg="list">${l}</button><span class="mc-sep" aria-hidden="true">›</span>`:`<span class="mc cur" aria-current="page">${l}</span>`).join('')}</nav>`;
panelTabs=function(){const n=scr().hotspots.length,ed=S.panelTab==='edit'&&S.drawer;
  return `<div class="ptabs" role="tablist" aria-label="Hotspot panel"><button role="tab" aria-selected="true" class="on" data-act="panelTab" data-arg="list">Hotspot List <span class="cnt">${n}</span></button></div>${ed?imCrumb([['Hotspots','panelTab'],['Hotspot Panel']]):`<nav class="mcrumb md-crumb" aria-label="Breadcrumb"><h2 class="mc cur" aria-current="page">Hotspots</h2></nav>`}`};
{const _e=mediaEditor;mediaEditor=function(){let h=_e();const d=S.drawer;if(!d)return h;
  /* header = Moving Display page header: "Hotspot Panel" title + language button, rule underneath */
  h=h.replace(/<div class="hs-name"><input id="f-name"[\s\S]*?<\/button><\/div>/,()=>`<div class="pg-ttl hs-ttl"><h3>Hotspot Panel</h3>${klBtn('hs',d.lang||'en','lang')}</div>`);
  h=h.replace(/<button class="hs-del" data-act="askDelete"[^>]*>[\s\S]*?<\/button>/,()=>klBtn('hs',d.lang||'en','lang'));/* no delete in the editor header; delete from the list's More menu */
  h=h.replace(/<div class="seg"><button class="[^"]*" data-act="lang" data-arg="en">EN<\/button><button class="[^"]*" data-act="lang" data-arg="zh">中文<\/button><\/div>/,'');
  return h.replace('<span class="label">Localisation</span><button class="type-pill','<span class="label">Media type</span><button class="type-pill')}}
{const _v=vdView;vdView=function(){let h=_v();if(!S.vd)return h;const lang=S.vd.lang||'en',hh=S.drawer?.draft,title=esc(hh?.name||hh?.title?.en||'Untitled hotspot');
  h=h.replace(/<div class="me-head"><h2 class="vd-title">Edit View Details<\/h2>[\s\S]*?<\/button><\/div>/,`<div class="me-tabs">${'<div class="ptabs" role="tablist" aria-label="Hotspot panel"><button role="tab" aria-selected="true" class="on" data-act="vdToList">Hotspot List</button></div>'}${imCrumb([['Hotspots','vdToList'],['Hotspot Panel','vdBack'],['Full View']])}</div><div class="me-head"><div class="pg-ttl"><h3>Hotspot Full View</h3>${klBtn('vd',lang,'vdLang')}</div><button class="row vd-back" data-act="vdBack"><span class="ti">${IMG('chevron-right-16')}</span><span class="t"><b>Back to Edit hotspot</b></span>${IMG('chevron-right-16')}</button></div>`);
  return h.replace(/<div class="fgrp"><div class="fhead"><span class="label">Localisation<\/span><\/div>\s*<div class="seg">[\s\S]*?data-act="vdLang" data-arg="zh">中文<\/button><\/div>/,'<div class="fgrp">')}}
ACT.vdToList=function(){ACT.vdBack();S.panelTab='list';S.drawer=null;render()};

/* Long names in title / name fields: truncate with "…" and show the full text on hover (tooltip) */
const NAME_INPUTS='#f-name, .md-name-in, #md-name, .hs-name input';
/* Truncation tooltip (app-wide rule): on hover, any cut-off name/title (editable name inputs, and any text clipped with an ellipsis)
   gets a native tooltip with its full current text, measured at hover time so it is never stale. Untruncated text gets no tooltip.
   Elements with their own explicit title (e.g. "Double-click to rename") keep it unless they are truncated, in which case the full name leads. */
function truncTip(el){
  const isIn=el.tagName==='INPUT'&&(!el.type||el.type==='text'||el.type==='search');
  const full=(isIn?el.value:el.textContent).trim();
  if(!el.dataset.tipOrig&&el.hasAttribute('title')&&!el.dataset.autotip)el.dataset.tipOrig=el.title;
  const cut=full&&el.scrollWidth>el.clientWidth+1;
  const orig=el.dataset.tipOrig||'';
  el.dataset.autotip='1';
  el.title=cut?(orig&&orig!==full?full+' · '+orig:full):orig;
}
function truncCand(t){
  for(let el=t,i=0;el&&el.nodeType===1&&i<4;el=el.parentElement,i++){
    if(el.matches(NAME_INPUTS)||(el.tagName==='INPUT'&&(!el.type||el.type==='text')&&el.closest('.me-head,.hs-name,.pg-ttl,.page-head,header,.ed-head,.tabs,.scr-tabs')))return el;
    if(el.tagName!=='INPUT'&&el.tagName!=='TEXTAREA'&&getComputedStyle(el).textOverflow==='ellipsis'&&el.scrollWidth>0)return el;
  }return null}
document.addEventListener('mouseover',e=>{const el=truncCand(e.target);if(el)truncTip(el)},true);
document.addEventListener('focusin',e=>{const el=truncCand(e.target);if(el)truncTip(el)},true);
document.addEventListener('input',e=>{if(e.target.dataset?.autotip)truncTip(e.target)},true);

/* "You're editing the English version…" banner: removed from every side panel for now
   (the Language button on each title line already shows which language you're editing). */
S.locBannerHidden=true;

/* View Details page uses the same page header as the Interactive Map editor (section title, tags,
   Section details / Save draft / Publish Section, then the screen tabs) so nothing jumps between them.
   The screen tabs are shown for context; switch screens from Edit hotspot. */
{const _v=vdView;vdView=function(){let h=_v();if(!S.vd)return h;
  const tabs=`<div class="tabs vd-tabs" role="tablist">${D.order.map(id=>`<span class="tabw"><button class="${S.screen===id?'on':''}" ${S.screen===id?'aria-current="page"':'disabled title="Go back to Edit hotspot to switch screens"'}>${esc(D.screens[id].name)}</button></span>`).join('')}</div>`;
  return h.replace(/<div class="sub-head">[\s\S]*?<\/div>\s*<div class="sec-actions">[\s\S]*?<\/div><\/div>/,edHeader('map','Interactive Map','#8b5cf6',D.section,'imSectionDlg','')+tabs)}}
/* View Details: side panel height follows its canvas too */
{const _r=render;render=function(){_r();const c=document.querySelector('.work>.panel.dcanvas');if(c)c.parentElement.style.setProperty('--cc-h',Math.round(c.getBoundingClientRect().height)+'px')}}

/* Exhibition card ⋮ menu: Publish (only while the exhibition is not Live). Sets it Live, toast offers Undo. */
{const _v=cmView;cmView=function(){const h=_v();if(!S.cm||!S.cm.startsWith('exh|'))return h;const x=EXHS.find(e=>e.key===S.cm.slice(4));if(!x||x.status==='live')return h;
  return h.replace(/(View exhibition details<\/button>)/,`$1<button role="menuitem" class="cm-opt" data-act="cmDo" data-arg="publish">${IMG('publish-16')}Publish</button>`)}}
{const _d=ACT.cmDo;ACT.cmDo=function(what){if(what!=='publish')return _d(what);const key=S.cm.slice(S.cm.indexOf('|')+1),x=EXHS.find(e=>e.key===key);S.cm=null;if(!x)return render();
  const was=x.status;x.status='live';render();toast(`${x.name} is published and now Live.`,()=>{x.status=was;render()})}}
/* Side panels keep their scroll position on every click (dropdowns, switches, colours…). render() puts it back
   before the panel has been given its height (--cc-h, set by the two wrappers above), and the taller panel cuts
   the position short, so put it back once more at the final height. */
{const _r=render;render=function(){
  const at={};document.querySelectorAll('.me-scroll[data-keep]').forEach(e=>at[e.dataset.keep]=e.scrollTop);
  _r();
  document.querySelectorAll('.me-scroll[data-keep]').forEach(e=>{const y=at[e.dataset.keep];if(y!=null&&Math.abs(e.scrollTop-y)>1)e.scrollTop=y})}}
