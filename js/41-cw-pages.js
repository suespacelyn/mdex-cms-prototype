/* Collections Wall: same editor flow as Thematic Display (js/40), Moving Display and the Interactive Map.
   Side panel tabs: Media List | Page styles.
   - Media List rows edit in place (thumbnail = replace image, name = rename, ⋮ = more). Click a row, or an artefact on the
     canvas, to open its Media details. The breadcrumb, the Media List button or ✕ on the card goes back.
   - Each artefact has one image (cwSetImage in js/08): the same picture on the wall and on its card.
   - Page styles: Artefact page (text styles of every artefact card). Works on a draft that shows on the canvas at once;
     Save page style keeps it, leaving the page saves it too, Cancel drops it. The wall itself has no text to style.
   - The canvas works like the kiosk: tap an artefact, tap a title above or below to move, ✕ or the empty overlay to close.
   State: S.cwp {tab, lang, view (artefact open in Media details), pane (display it opens on, 0 to 2), pn (that display's card),
   more, pg:{draft,orig}}. Visitor pages: cwKiosk() in js/08, layout in css/05-gallery-templates.css. */
const cwpFresh=()=>({tab:'list',lang:'en',view:null,pane:1,pn:null,more:null,pg:null,cur:GAL.cw.cur});
S.cwp=cwpFresh();
const CWPG_FIELDS=['title','caption','details'];
const CWP_DET=[['date','Year / Period'],['material','Material'],['acc','Accession No.'],['credit','Collection of'],['dim','Dimension'],['region','Region']];
const cwpItems=()=>galScr('cw').items,cwpItem=id=>cwpItems().find(x=>x.id===id);
const cwpName=x=>x.title.en||x.media?.file||'Untitled';

/* ---------- side panel ---------- */
function cwpTabs(){const d=S.cwp,pg=d.tab==='pages';
  return `<div class="ptabs" role="tablist" aria-label="Media panel">
    <button role="tab" aria-selected="${!pg}" class="${pg?'':'on'}" data-act="cwpTab" data-arg="list">Media List <span class="cnt">${cwpItems().length}</span></button>
    <button role="tab" aria-selected="${pg}" class="${pg?'on':''}" data-act="cwpTab" data-arg="pages">Page styles</button></div>
    ${d.pg?imCrumb([['Page styles','cwpPgBack'],['Edit artefact page']])
      :!pg&&d.view?imCrumb([['Media List','cwpBack'],['Media details']])
      :`<nav class="mcrumb md-crumb ${pg?'':'md-crumb-row'}" aria-label="Breadcrumb">${pg?'<h2 class="mc cur" aria-current="page">Page styles</h2>':'<h2 class="mc cur" aria-current="page">Media List</h2>'+klBtn('cwplist',d.lang,'cwpLang')}</nav>`}`}
function cwpRow(x){const d=S.cwp,lang=d.lang,zh=lang==='zh',more=d.more===x.id,n=esc(cwpName(x));
  const opt=(act,arg,ic,l,cls='')=>`<button role="menuitem" class="cm-opt ${cls}" data-act="${act}" data-arg="${arg}">${IMG(ic)}${l}</button>`;
  const sub=[x.thumb?'Image':'No image yet',x.details?.acc].filter(Boolean).map(esc).join(', ');
  return `<li draggable="true" data-cwprow="${x.id}"><div class="row md-row md-irow" data-act="cwpShow" data-arg="${x.id}"><span class="grip" aria-hidden="true">⠿</span>
    <button type="button" class="mt mt-btn" data-act="cwpReplace" data-arg="${x.id}" aria-label="Replace artefact image for ${n}" title="Replace artefact image">${x.thumb?`<img src="${x.thumb}" alt="">`:'<span class="mt-ico">'+IMG('ax-image')+'</span>'}${TD_SWAP}</button>
    <span class="t"><input class="md-name-in" data-cwprename="${x.id}" value="${esc(x.title[lang]||'')}" placeholder="${zh?esc(x.title.en||'名称'):'Untitled'}" ${zh?'lang="zh"':''} aria-label="Media name${zh?' (中文)':''}" maxlength="64"><span>${sub}</span></span></div>
    <button class="card-more md-more" data-act="cwpMore" data-arg="${x.id}" aria-haspopup="menu" aria-expanded="${more}" aria-label="More for ${n}" title="More">${KEBAB}</button>
    ${more?`<div class="cm-pop md-more-pop" role="menu" aria-label="More for ${n}">${opt('cwpDetails',x.id,'pencil-16','Edit media details')}${opt('cwpReplace',x.id,'ax-image','Replace artefact image')}${opt('cwpDup',x.id,'copy-20','Duplicate')}<hr>${opt('cwpDel',x.id,'trash-18','Delete','danger')}</div>`:''}</li>`}
const CWP_FILE='<input type="file" id="cwp-file" accept="image/*" hidden>';
/* Search finds media by name or accession number and only filters this list. Sort by puts the media themselves in order, so
   the wall follows, then rows can still be dragged. The icon in the search bar is tinted, and names the order on hover, for as long as the list is still in it. */
const CWP_SORT={az:'Title, A to Z',za:'Title, Z to A',rand:'Random order',cat:'Random by category'};
const cwpAZ=(a,b)=>cwpName(a).localeCompare(cwpName(b),'en',{numeric:true,sensitivity:'base'});
const cwpIds=()=>cwpItems().map(x=>x.id).join();
function cwpSorted(){const it=cwpItems(),ok=f=>it.every((x,i)=>!i||f(it[i-1],x)<=0);if(it.length<2)return '';
  return galScr('cw').shuf===cwpIds()?galScr('cw').shufBy||'rand':ok(cwpAZ)?'az':ok((a,b)=>cwpAZ(b,a))?'za':''}
const cwpFound=()=>{const q=(S.cwp.q||'').trim().toLowerCase();return q?cwpItems().filter(x=>[x.title.en,x.title.zh,cwpName(x),x.details?.acc].some(v=>(v||'').toLowerCase().includes(q))):cwpItems()};
function cwpTools(){const cur=cwpSorted(),open=S.ddOpen==='cwp-sort';
  return `<div class="cwp-tools" role="search"><div class="exh-search sbar"><label class="sb-in">${IMG('search-16')}<input type="search" data-cwpq placeholder="Search media" value="${esc(S.cwp.q||'')}" aria-label="Search media by name or accession number" autocomplete="off"></label>
    <div class="dd-w cwp-sort" data-dd="cwp-sort"><button type="button" class="sb-flt ${cur?'on':''}" data-act="ddOpen" data-arg="cwp-sort" aria-haspopup="listbox" aria-expanded="${open}" aria-label="Sort by${cur?': '+CWP_SORT[cur]:''}"${open?'':` title="Sort by${cur?': '+CWP_SORT[cur]:''}"`}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14M4.5 15.5 8 19l3.5-3.5M16 19V5M12.5 8.5 16 5l3.5 3.5"/></svg></button>${open?`<div class="fsd dd-list" role="listbox" aria-label="Sort by">${Object.entries(CWP_SORT).map(([k,l])=>`<button type="button" role="option" aria-selected="${k===cur}" class="${k===cur?'on':''}" data-act="cwpSort" data-arg="${k}">${l}</button>`).join('')}</div>`:''}</div></div></div>`}
function cwpListPanel(){const it=cwpItems(),found=cwpFound();
  return `${spOpen({cls:'md-panel',tabs:cwpTabs()})}${it.length?cwpTools():''}<div class="me-scroll" data-keep="cwp-list"><div class="me-body">${found.length?`<ol class="md-list md-ilist td-ilist">${found.map(x=>cwpRow(x)).join('')}</ol>`:it.length?'<div class="hs-empty" role="status"><b>No media found</b><span>Try another name or accession number.</span></div>':'<div class="hs-empty"><b>No media yet</b><span>Each item is an artefact on the wall. Use Add media to get started.</span></div>'}<div class="add-foot"><button class="addrow" data-act="cwpAdd">＋  Add media</button></div></div></div>${CWP_FILE}</aside>`}
/* the ready-made categories plus any the curator added. An added one stays in the list for as long as some media uses it */
const cwpCats=()=>[...new Set([...CW_CATS,...GAL.cw.screens.flatMap(s=>s.items.map(x=>x.details?.cat)).filter(Boolean)])].sort((a,b)=>a.localeCompare(b));
const cwpCatFoot=()=>S.cwp.newCat==null?'<div class="dd-foot"><button type="button" class="dd-add" data-act="cwpCatNew">＋ Add category</button></div>'
  :`<div class="dd-foot dd-new"><input class="inp" id="cwd-newcat" maxlength="40" value="${esc(S.cwp.newCat)}" placeholder="Category name" aria-label="New category name" autocomplete="off"><button type="button" class="btn primary" data-act="cwpCatAdd">Add</button></div>`;
function cwpDetailsPanel(){const x=cwpItem(S.cwp.view),lang=S.cwp.lang,zh=lang==='zh',a=zh?'lang="zh"':'',v=k=>x[k][lang]||'';
  const head=(k,l,max)=>`<div class="fhead"><label class="label" for="cwd-${k}">${l}</label><span class="count">${v(k).length} / ${max}</span></div>`;
  const ext=/\.([a-z0-9]+)$/i.exec(x.thumbName||'')?.[1];
  const image=`<div class="fgrp"><span class="label">Artefact image</span>${x.thumb?`<div class="usq"><div class="th"><img src="${x.thumb}" alt=""></div><button class="rm" data-act="cwpRemove" data-arg="${x.id}" aria-label="Remove artefact image">${IMG('x-15-white')}</button><div class="ft"><span>${esc(x.thumbName||'Image')}</span>${ext?`<span class="ftag">${esc(ext.toUpperCase())}</span>`:''}</div></div>`
    :upDrop({drop:'cwpimage',act:'cwpReplace',arg:x.id,text:'Choose a file<br>or drag and drop',formats:'Image'})}</div>`;
  return `${spOpen({cls:'md-panel',tabs:cwpTabs()})}
    <div class="me-head"><div class="pg-ttl hs-ttl"><h3>Media details</h3>${klBtn('cwpd',lang,'cwpLang')}</div></div>
    <div class="me-scroll" data-keep="cwp-det-${x.id}"><div class="me-body">
      ${image}
      <div class="fgrp">${head('title','Name',64)}<input class="inp" id="cwd-title" data-cwpf="title" maxlength="64" ${a} value="${esc(v('title'))}" placeholder="${zh?esc(x.title.en||'名称'):'e.g. Ceramic Bowl'}"></div>
      <div class="fgrp">${head('caption','Caption',300)}<textarea class="ta" id="cwd-caption" data-cwpf="caption" maxlength="300" ${a} placeholder="${zh?esc(x.caption.en||'中文说明'):'What should visitors know?'}">${esc(v('caption'))}</textarea></div>
      <div class="fgrp"><span class="label">Category</span>${ddField({id:'cwp-cat',cur:x.details?.cat||'',opts:[['','No category'],...cwpCats()],pick:'cwpCat',label:'Category',cls:'cwp-cat',max:5,foot:cwpCatFoot()})}</div>
      ${CWP_DET.map(([k,l])=>`<div class="fgrp"><label class="label" for="cwd-${k}">${l}</label><input class="inp" id="cwd-${k}" data-cwpdet="${k}" value="${esc(x.details?.[k]||'')}"></div>`).join('')}
    </div></div>
    <div class="me-actions"><nav class="pg-nav one" aria-label="Pages"><button type="button" class="pg-btn prev" data-act="cwpBack" aria-label="Previous page: Media List"><img src="ui-assets/chevron-right-white-16.svg" alt="" aria-hidden="true"><span>Media List</span></button></nav></div>
    ${CWP_FILE}</aside>`}
function cwpPagesPanel(){const pg=S.cwp.pg;
  if(!pg){const src=cwpItems().find(x=>x.thumb)?.thumb;
    return `${spOpen({cls:'md-panel md-pages',tabs:cwpTabs()})}<div class="me-scroll" data-keep="cwp-pages"><div class="me-body"><ul class="pg-grid"><li><button class="pg-vcard" data-act="cwpPgPick" title="Edit the Artefact page style"><span class="pg-img">${src?`<img src="${src}" alt="">`:'<span class="pg-ph"><img src="ui-assets/md-role-landing.svg" alt=""></span>'}</span><span class="pg-vt"><b>Artefact page</b></span></button></li></ul></div></div></aside>`}
  return `${spOpen({cls:'md-panel md-pages',tabs:cwpTabs()})}
    <div class="me-scroll" data-keep="cwp-page"><div class="me-body"><div class="pg-ttl"><h3>Artefact page</h3>${klBtn('cwppg',S.cwp.lang,'cwpLang')}</div>
      ${CWPG_FIELDS.map(f=>`<section class="txgrp pg-grp" aria-label="${TS_FIELDS.cw[f][0]}"><span class="txgrp-k">${TS_FIELDS.cw[f][0]}</span>${tsCtl('cw',f)}</section>`).join('')}</div></div>
    <div class="me-actions"><button class="btn cancel" data-act="cwpPgCancel">Cancel</button><button class="btn primary" data-act="cwpPgSave" ${cwpPgDirty()?'':'disabled'}>Save page style</button></div>
  </aside>`}
{const _p=galSidePanel;galSidePanel=function(t){return t!=='cw'?_p(t):S.cwp.tab==='pages'?cwpPagesPanel():cwpItem(S.cwp.view)?cwpDetailsPanel():cwpListPanel()}}

/* ---------- page style draft ---------- */
const cwpPgDirty=()=>{const p=S.cwp.pg;return !!p&&JSON.stringify(p.draft)!==p.orig};
function cwpPgBtn(){const b=document.querySelector('[data-act="cwpPgSave"]');if(b)b.disabled=!cwpPgDirty()}
function cwpPgKeep(){const p=S.cwp.pg;if(!p||!cwpPgDirty())return false;GAL.cw.ts=clone(p.draft.ts);p.orig=JSON.stringify(p.draft);galTouch('cw');return true}
function cwpPgLeave(){if(cwpPgKeep())toast('Artefact page style saved.');S.cwp.pg=null;S.tsOpen=null}

/* ---------- canvas ---------- */
{const _s=galStageHtml;galStageHtml=function(t){if(t!=='cw')return _s(t);
  const d=S.cwp,sc=galScr('cw'),items=sc.items,p={t,lang:d.lang,timeout:null,stage:true,panes:[null,null,null]};
  let id=cwpItem(d.view)?d.view:null;
  if(d.pg&&!id){id=items[0]?.id;if(!id){sc.items=[{id:'cw-sample',title:L2('Sample name'),caption:L2('Sample caption'),thumb:'cw-assets/a14.jpg',media:{kind:'image'},likes:0,details:{date:'1960s',material:'Wood',acc:'2006-00300',credit:''}}];id='cw-sample'}}
  /* the same card object is kept between renders, so it slides in once and not on every keystroke */
  if(id){d.pn=d.pn||{};Object.assign(d.pn,{id,lang:d.lang});p.panes[d.pane]=d.pn}else d.pn=null;
  try{return cwKiosk(p)}finally{sc.items=items}}}
{const _c=galCanvas;galCanvas=function(t){if(t!=='cw')return _c(t);
  return previewCanvas({more:ccMore('galCustomise',t),stage:`<div class="gal-stage cw" style="--bgc:${galScr(t).settings.bgColour}">${galStageHtml(t)}</div>`,
    toolbar:ccToolbar(['galPreview',t,'Preview on the kiosk'],'Tap on an artefact to see its details')})}}
/* the kiosk's own buttons, when they are pressed on the canvas instead of the full preview */
const cwpPaneAt=(el,e)=>{const k=el.closest('.cw-k').getBoundingClientRect(),r=el.getBoundingClientRect(),x=e&&e.clientX?e.clientX:r.left+r.width/2;return Math.max(0,Math.min(2,Math.floor((x-k.left)/k.width*3)))};
Object.entries({
  cwOpen(id,el,e){if(S.cwp.pg)return;S.cwp.pane=cwpPaneAt(el,e);S.cwp.pn=null;cwpOpen(id)},
  cwClose(){if(!S.cwp.pg)ACT.cwpBack()},
  cwStep(a){const d=S.cwp,dir=+a.split('|')[1],it=cwpItems(),n=it.length,i=it.findIndex(x=>x.id===d.pn?.id);if(d.pg||i<0)return;d.pn.moved=true;d.view=it[(i+dir+n*2)%n].id;S.klOpen=null;render()},
  cwLang(k){ACT.cwpLang(k)},
  cwLike(){}
}).forEach(([k,f])=>{const kiosk=ACT[k];ACT[k]=function(){return S.galPv?kiosk.apply(this,arguments):f.apply(this,arguments)}});
function cwpOpen(id){if(!cwpItem(id))return;Object.assign(S.cwp,{tab:'list',view:id,more:null});S.klOpen=null;render()}

/* ---------- files ---------- */
function cwpUseFile(f,x){if(mdKindOf(f.type,f.name)!=='image'){toast('Use an image file for the artefact.');return}
  const had=!!x.thumb;cwSetImage(x,URL.createObjectURL(f),f.name);galTouch('cw');toast(had?`Image replaced with ${f.name}.`:`${f.name} added.`);render()}
/* Add media uses the shared Upload Media modal (js/04 mdAddMediaModal) */
{const _f=mdFiles;mdFiles=function(files){const m=S.modal;if(m?.kind==='mdAddMedia'&&m.t==='cw'){files=files.filter(f=>mdKindOf(f.type,f.name)==='image');if(!files.length){toast('Use an image file for the artefact.');return}}return _f(files)}}
{const _s=ACT.mdamSave;ACT.mdamSave=function(){const a=S.modal;if(a?.t!=='cw')return _s.apply(this,arguments);
  if(!a.media){toast('Choose an image first, from your computer or the Media Library.');return}
  const md=a.media;S.modal=null;S.cwp.view=MEDIA_ADD.cw.add(md);galTouch('cw');toast(`${fileTitle(md.file)} added to the media list.`);render()}}
MEDIA_ADD.cw={list:cwpItems,touch:()=>galTouch('cw'),add(md){
  const x={id:nid('c'),title:L2(fileTitle(md.file)),caption:L2(''),tone:CW_TONES[0],likes:0,details:{cat:'',dim:'',date:'',material:'',acc:'',region:'',credit:''},by:['EK','Erin K.','var(--brand-base)']};
  S.cwp.q='';/* so the new media shows in the list */cwpItems().push(x);cwSetImage(x,md.img,md.file);return x.id}};

/* ---------- actions ---------- */
Object.assign(ACT,{
  cwpTab(k){cwpPgLeave();Object.assign(S.cwp,{tab:k,more:null,view:null,pane:1});render()},
  cwpLang(k){S.cwp.lang=k;S.klOpen=null;render()},
  cwpShow(id){S.cwp.pane=1;cwpOpen(id)},
  cwpDetails(id){ACT.cwpShow(id);document.getElementById('cwd-title')?.focus({preventScroll:true})},
  cwpBack(){Object.assign(S.cwp,{view:null,pane:1});S.klOpen=null;render()},
  cwpMore(id){S.cwp.more=S.cwp.more===id?null:id;render()},
  cwpReplace(id){S.cwp.more=null;S.cwp.up=id;render();document.getElementById('cwp-file')?.click()},
  cwpRemove(id){const x=cwpItem(id);if(!x)return;const {thumb,thumbName}=x;cwSetImage(x,null);galTouch('cw');toast('Artefact image removed.',()=>{cwSetImage(x,thumb,thumbName);galTouch('cw');render()});render()},
  cwpAdd(){S.cwp.more=null;S.modal={kind:'mdAddMedia',t:'cw',role:'standard',media:null,lang:'en',title:L2(''),desc:L2(''),lib:false,libF:'image',libQ:'',libSel:null};render()},
  cwpDup(id){const it=cwpItems(),x=cwpItem(id);if(!x)return;const c=clone(x);c.id=nid('c');['en','zh'].forEach(k=>{if(c.title[k])c.title[k]+=k==='zh'?'（副本）':' (copy)'});
    it.splice(it.indexOf(x)+1,0,c);Object.assign(S.cwp,{more:null,view:null});galTouch('cw');toast(`${cwpName(x)} duplicated.`,()=>{const j=it.indexOf(c);if(j>=0)it.splice(j,1);galTouch('cw');render()});render()},
  cwpCatNew(){S.ddOpen='cwp-cat';S.cwp.newCat='';render();document.getElementById('cwd-newcat')?.focus({preventScroll:true})},
  cwpCatAdd(){const n=(document.getElementById('cwd-newcat')?.value||'').trim().replace(/\s+/g,' ');if(!n){S.ddOpen='cwp-cat';document.getElementById('cwd-newcat')?.focus();return}
    S.ddOpen=null;ACT.cwpCat(/^no category$/i.test(n)?'':cwpCats().find(c=>c.toLowerCase()===n.toLowerCase())||n)},/* a name that is already there is picked, not added twice */
  cwpCat(c){const x=cwpItem(S.cwp.view),sc=galScr('cw');if(!x||(x.details?.cat||'')===c)return render();(x.details=x.details||{}).cat=c;if(sc.shufBy==='cat'){delete sc.shuf;delete sc.shufBy}galTouch('cw');render()},
  cwpSort(k){const it=cwpItems(),sc=galScr('cw'),was=[...it],wasShuf=sc.shuf,wasBy=sc.shufBy,ids=cwpIds();if(it.length<2)return;
    const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},cat=x=>x.details?.cat||'';
    if(k==='cat'&&!it.some(cat)){toast('Give your media a category in Media details first.');return}
    if(k==='rand'||k==='cat'){let tries=20;/* a very short list may have only one possible order */do{mix(it);if(k==='cat'){/* the categories in a random order, each one kept together, media without one last */
      const o=mix([...new Set(it.map(cat))].filter(Boolean)).concat('');it.sort((a,b)=>o.indexOf(cat(a))-o.indexOf(cat(b)))}}while(cwpIds()===ids&&--tries);sc.shuf=cwpIds();sc.shufBy=k}
    else{it.sort(k==='az'?cwpAZ:(a,b)=>cwpAZ(b,a));delete sc.shuf;delete sc.shufBy}
    galTouch('cw');S.cwp.more=null;toast(k==='rand'?'Media shuffled into a random order.':k==='cat'?'Categories shuffled into a random order.':`Media sorted by ${CWP_SORT[k].replace('Title','title')}.`,()=>{it.splice(0,it.length,...was);if(wasShuf)Object.assign(sc,{shuf:wasShuf,shufBy:wasBy});else{delete sc.shuf;delete sc.shufBy}galTouch('cw');render()})},
  cwpDel(id){Object.assign(S.cwp,{more:null,view:null});ACT.galDel('cw|'+id)},
  cwpPgPick(){const draft={ts:clone(GAL.cw.ts)};Object.assign(S.cwp,{more:null,pane:1,pg:{draft,orig:JSON.stringify(draft)}});render()},
  cwpPgSave(){if(cwpPgKeep())toast('Artefact page style saved.');render()},
  cwpPgBack(){cwpPgLeave();render()},
  cwpPgCancel(){S.cwp.pg=null;S.tsOpen=null;render()}});
/* anything that leaves the page, saves the draft or opens the preview keeps the open page style first */
['exhBack','exhSaveAll','dgSave','galPreview','galScreen','galAddScreen','tcmDo'].forEach(k=>{const f=ACT[k];if(f)ACT[k]=function(){if(S.sec==='cw')cwpPgKeep();return f.apply(this,arguments)}});
{const _p=ACT.galPreview;ACT.galPreview=function(t){_p.apply(this,arguments);if(t==='cw')S.galPv.lang=S.cwp.lang}}/* cards open in the language being edited */
{const _r=render;render=function(){const d=S.cwp;if(S.ddOpen!=='cwp-cat')d.newCat=null;
  cwUpgrade();/* before the leave guard (js/18) takes its snapshot, so updating an old draft never counts as an edit */
  if(S.page!=='editor'||S.sec!=='cw'||d.cur!==GAL.cw.cur){if(d.pg||d.view||d.more||d.cur!==GAL.cw.cur||d.tab!=='list'){cwpPgKeep();const lang=d.lang;S.cwp=cwpFresh();if(S.page==='editor')S.cwp.lang=lang}}
  else if(d.view&&!cwpItem(d.view))d.view=null;
  return _r.apply(this,arguments)}}

/* ---------- typing, files, drag, closing the ⋮ menu ---------- */
document.addEventListener('input',e=>{const el=e.target,ds=el.dataset||{},lang=S.cwp.lang,x=ds.cwprename?cwpItem(ds.cwprename):ds.cwpf||ds.cwpdet?cwpItem(S.cwp.view):null;if(!x)return;
  if(ds.cwprename)x.title[lang]=el.value;else if(ds.cwpf){x[ds.cwpf][lang]=el.value;tdCount(el)}else (x.details=x.details||{})[ds.cwpdet]=el.value;
  galTouch('cw');galRefresh()});
document.addEventListener('input',e=>{if(e.target.id==='cwd-newcat')S.cwp.newCat=e.target.value});
document.addEventListener('keydown',e=>{if(e.target.id==='cwd-newcat'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();ACT.cwpCatAdd()}});
function cwpSearch(el){S.cwp.q=el.value;S.cwp.more=null;const pos=el.selectionStart;render();const n=document.querySelector('[data-cwpq]');if(n){n.focus({preventScroll:true});n.setSelectionRange(pos,pos)}}
document.addEventListener('input',e=>{if(e.target.matches?.('[data-cwpq]')&&!e.isComposing)cwpSearch(e.target)});
document.addEventListener('compositionend',e=>{if(e.target.matches?.('[data-cwpq]'))cwpSearch(e.target)});/* Chinese typing: wait for the finished word */
document.addEventListener('keydown',e=>{if(e.target.matches?.('[data-cwprename]')&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
['focusin','focusout'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.matches?.('[data-cwprename]'))e.target.closest('li')?.setAttribute('draggable',String(ev==='focusout'))}));
document.addEventListener('change',e=>{if(e.target.id!=='cwp-file')return;const f=e.target.files?.[0],x=cwpItem(S.cwp.up);e.target.value='';if(f&&x)cwpUseFile(f,x)});
document.addEventListener('drop',e=>{const z=e.target.closest?.('[data-drop="cwpimage"]'),x=z&&cwpItem(S.cwp.view);if(!x)return;e.preventDefault();e.stopImmediatePropagation();z.classList.remove('over');const f=e.dataTransfer.files[0];if(f)cwpUseFile(f,x)},true);
let cwpDrag=null;
const cwpOver=()=>document.querySelectorAll('[data-cwprow].over').forEach(x=>x.classList.remove('over'));
document.addEventListener('dragstart',e=>{const li=e.target.closest?.('[data-cwprow]');if(!li)return;cwpDrag=li.dataset.cwprow;e.dataTransfer.effectAllowed='move';li.classList.add('dragging')});
document.addEventListener('dragover',e=>{const li=cwpDrag&&e.target.closest?.('[data-cwprow]');if(!li)return;e.preventDefault();cwpOver();li.classList.add('over')});
document.addEventListener('dragend',()=>{cwpDrag=null;cwpOver();document.querySelectorAll('[data-cwprow].dragging').forEach(x=>x.classList.remove('dragging'))});
document.addEventListener('drop',e=>{const li=cwpDrag&&e.target.closest?.('[data-cwprow]');if(!li)return;e.preventDefault();const it=cwpItems(),from=it.findIndex(x=>x.id===cwpDrag),to=it.findIndex(x=>x.id===li.dataset.cwprow);cwpDrag=null;if(from<0||to<0||from===to)return;const [x]=it.splice(from,1);it.splice(to,0,x);galTouch('cw');toast(`Moved to position ${to+1}.`);render()});
document.addEventListener('click',e=>{if(!S.cwp.more||!e.target.isConnected||e.target.closest('.md-more,.md-more-pop'))return;S.cwp.more=null;render()});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!S.cwp.more)return;e.preventDefault();e.stopImmediatePropagation();const id=S.cwp.more;S.cwp.more=null;render();document.querySelector(`.md-more[data-arg="${id}"]`)?.focus()},true);

/* ---------- card fade, on the canvas and in the full preview ----------
   Opening: the frosted overlay first, then the card, its text line by line, the names either side, and the hand.
   Closing: the same in reverse, overlay last. render() redraws the kiosk, so a fade still running is picked up where it was;
   each of the 3 displays keeps its own. Parts fade separately: fading their parent would switch the blur off until the end. */
const CW_FADE={in:1240,out:640},cwFade={};
const cwY=n=>`translateY(calc(var(--u) * ${n}))`;
/* [part, starts at, lasts, moves from / to] */
const CW_FADE_STEPS={
  in:[['.cw-ov',0,420],['.cw-card,.kto-d',240,420,40],['.cw-txt>h2',400,340,20],['.cw-txt>.cw-info',480,340,20],['.cw-txt>.cw-cap',560,340,20],['.cw-txt>.cw-cr',640,340,20],['.cw-pill.near',600,380,'pill'],['.cw-pill.far',720,380,'pill'],['.cw-prompt',860,380]],
  out:[['.cw-prompt',0,160],['.cw-pill.far',0,200,'pill'],['.cw-pill.near',70,200,'pill'],['.cw-card,.kto-d',150,240,24],['.cw-ov',270,370]]};
const cwParts=(el,dir)=>CW_FADE_STEPS[dir].flatMap(([q,delay,duration,y])=>[...el.querySelectorAll(q)].map(x=>({x,q,delay,duration,
  /* names open outwards from the card, and fold back towards it */
  y:y==='pill'?(x.compareDocumentPosition(el.querySelector('.cw-card'))&4?36:-36):y||0})));
function cwFadePlay(el,f,at){const go=f.dir==='in';el._cwf=cwParts(el,f.dir).map(({x,q,delay,duration,y},i)=>{
    const o=go?(q==='.cw-ov'?f.from||0:0):f.from[i]??1,k={opacity:go?[o,1]:[o,0]};if(y)k.transform=go?[cwY(y),'none']:['none',cwY(y)];
    const a=x.animate(k,{delay,duration,easing:go?'cubic-bezier(.22,.61,.36,1)':'ease-in-out',fill:'both'});a.currentTime=at;return a});
  /* a timer, so it also ends when the browser tab is in the background */
  setTimeout(()=>{if(go){if(!el.classList.contains('leaving'))el._cwf.forEach(a=>a.cancel());return}
    if(f.old!==el)return;f.dir=f.old=null;el.className='cw-pane';el.inert=false;el.replaceChildren()},CW_FADE[f.dir]-at)}
/* holds a closing card exactly as it looks now, so moving it into the redrawn kiosk restarts nothing */
function cwFreeze(el,look){look.hand.forEach(([x,o,t])=>{x.style.animation='none';x.style.opacity=o;x.style.transform=t});
  el.querySelectorAll('.cw-burst img').forEach(x=>{x.style.animation='none'});
  el._cwf?.forEach(a=>a.cancel());el.classList.remove('on');el.classList.add('leaving');el.removeAttribute('role');el.setAttribute('aria-hidden','true');el.inert=true}
const CW_ROOTS=['.gal-stage.cw','.gal-pv'],cwPanes=r=>[...document.querySelectorAll(r+' .cw-k>.cw-pane')];
function cwFading(draw){const mv=cwMoveLift(),res=cwFadeDraw(draw);if(mv)cwMoveDrop(mv);return res}
function cwFadeDraw(draw){const was=CW_ROOTS.map(cwPanes);if(!was.some(w=>w.length)){const r=draw();CW_ROOTS.forEach(k=>{cwFade[k]={scr:GAL.cw.cur,p:[{},{},{}]}});return r}
  const open=was.map(w=>w.map(p=>p.classList.contains('on'))),dim=was.map(w=>w.map(p=>p.classList.contains('leaving')?+getComputedStyle(p.querySelector('.cw-ov')).opacity:0));
  /* a card that is about to close is measured before the redraw takes it off the page */
  const look=was.map((w,r)=>w.map((p,i)=>open[r][i]?{op:cwParts(p,'out').map(({x})=>+getComputedStyle(x).opacity),hand:[...p.querySelectorAll('.cw-prompt *,.cw-txt>*')].map(x=>{const c=getComputedStyle(x);return [x,c.opacity,c.transform]})}:null));
  const res=draw(),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  CW_ROOTS.forEach((k,r)=>{const now=cwPanes(k),s=cwFade[k]||{},same=was[r].length&&now.length&&s.scr===GAL.cw.cur&&!calm;
    if(!same){cwFade[k]={scr:GAL.cw.cur,p:[{},{},{}]};return}
    now.forEach((el,i)=>{const f=s.p[i],on=el.classList.contains('on');
      if(on&&!open[r][i])Object.assign(f,{dir:'in',t0:performance.now(),old:null,from:dim[r][i]});
      else if(!on&&open[r][i]){const old=was[r][i];cwFreeze(old,look[r][i]);Object.assign(f,{dir:'out',t0:performance.now(),old,from:look[r][i].op})}
      const at=performance.now()-f.t0;if(!f.dir||at>=CW_FADE[f.dir]){f.dir=f.old=null;return}
      if(f.dir==='out')el.replaceWith(f.old);
      cwFadePlay(f.dir==='in'?el:f.old,f,at)})});
  return res}
{const _r=render;render=function(){const a=arguments;return cwFading(()=>_r.apply(this,a))}}
{const _g=galRefresh;galRefresh=function(){return cwFading(()=>_g())}}

/* ---------- moving between artefacts: scroll, drag, or tap a name ----------
   A 5-place carousel (two names, the card, two names). Each place morphs into the next one along: the name box grows into the
   card while its name travels to the card's heading, and the old card shrinks back to a name. A drag follows the pointer, then settles. */
const CW_MOVE_MS=1000;/* one full move; raise it to slow the morph down */let cwMove=null;
/* when each part of the card fades, as [from, to] along the move (0 to 1). Leaving: the close and language buttons first, then the
   image and details together. Arriving is the mirror: image and details, then the buttons. */
const CW_MOVE_FADE={out:{buttons:[.01,.14],card:[.14,.62]},in:{card:[.3,.82],buttons:[.84,.99]}};
const cwRootNow=()=>S.galPv?'.gal-pv':'.gal-stage.cw';
const cwSlots=pane=>{const m={};pane.querySelectorAll(':scope>.cw-mask:not(.cw-lay)>.cw-set>*').forEach(e=>{m[e.matches('.cw-card')?0:+e.dataset.arg.split('|')[1]]=e});return m};
function cwMoveBuild(i,off){const root=cwRootNow(),pane=cwPanes(root)[i],items=cwpItems(),n=items.length;if(!pane?.matches('.on[data-pane]')||n<2)return null;
  const pn=S.galPv?S.galPv.panes[i]:S.cwp.pn;if(!pn)return null;
  /* where everything ends up: the next artefact laid out, unseen, on the same display */
  const to=items[(items.findIndex(x=>x.id===pn.id)+off+n*2)%n],panes=[null,null,null];panes[i]={...pn,id:to.id,moved:true};
  const tmp=document.createElement('div');tmp.innerHTML=cwPane({...(S.galPv||{stage:true}),liked:S.galPv?.liked||{},timeout:null,panes},i,items,galScr('cw').settings);
  const next=tmp.firstElementChild;next.style.cssText='left:0;width:100%;visibility:hidden;pointer-events:none';pane.append(next);
  const box=pane.getBoundingClientRect(),z=box.width/pane.offsetWidth||1,u=parseFloat(getComputedStyle(pane.querySelector('.cw-card')).width)/792;
  const rel=r=>({x:(r.left-box.left)/z,y:(r.top-box.top)/z,w:r.width/z,h:r.height/z}),rect=e=>rel(e.getBoundingClientRect());
  const words=e=>{const g=document.createRange();g.selectNodeContents(e);const r=rel(g.getBoundingClientRect());return {x:r.x+r.w/2,y:r.y+r.h/2}},fs=e=>parseFloat(getComputedStyle(e).fontSize);
  const A=cwSlots(pane),B=cwSlots(next),anims=[],lay=document.createElement('div');lay.className='cw-mask cw-lay';lay.setAttribute('aria-hidden','true');
  const an=(el,k)=>{const a=el.animate(k,{duration:1000,easing:'linear',fill:'both'});a.pause();anims.push(a)};
  const css=e=>{const c=getComputedStyle(e);return {borderRadius:c.borderTopLeftRadius,boxShadow:c.boxShadow}};
  const shell=(a,b,fa,fb)=>{const s=document.createElement('div');s.className='cw-sh';const k=(r,f)=>({left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px',...f});an(s,[k(a,fa),k(b,fb)]);return s};
  const copyCard=c=>{const k=c.cloneNode(true);k.inert=true;k.querySelectorAll('.cw-burst').forEach(x=>x.remove());return k};
  const label=(p,f)=>{const l=document.createElement('span');l.className='cw-lb';l.textContent=p.textContent;const t=p.querySelector('span');l.style.width=t.getBoundingClientRect().width/z+'px';l.style.fontSize=f+'px';return l};
  const fade=(el,[p0,p1],go)=>{const v=go?[0,1]:[1,0];an(el,[{opacity:v[0]},{opacity:v[0],offset:p0},{opacity:v[1],offset:p1},{opacity:v[1]}])};
  const parts=[],done=new Set();
  const add=(a,b,o)=>{/* a: what is here now, b: what it becomes, o: its place now */
    const away=Math.sign(off)*150*u;/* nothing to come from or go to: it slides in or out at the edge */
    const ra=a?rect(a):null,rb=b?rect(b):null,A0=ra||{...rb,y:rb.y+away},B0=rb||{...ra,y:ra.y-away},s=shell(A0,B0,css(a||b),css(b||a));
    if(!a)an(s,[{opacity:0},{opacity:1}]);if(!b)an(s,[{opacity:1},{opacity:0}]);
    const ca=a?.matches('.cw-card'),cb=b?.matches('.cw-card');
    if(ca||cb){const card=cb?b:a,pill=cb?a:b,k=copyCard(card),rc=cb?rb:ra;s.append(k);
      if(pill&&!pill.matches('.cw-card')){const rp=cb?ra:rb,small=rp.w/rc.w,h=card.querySelector('h2'),rh=rect(h),wh=words(h),wp=words(pill.querySelector('span')),q=fs(pill)/fs(h);
        /* the card is pinned to its travelling name, so the photo unfolds above it and the details below, never behind it */
        const lift=wp.y-rp.y-small*(wh.y-rc.y);
        an(k,cb?[{transform:`translateY(${lift}px) scale(${small})`},{transform:'translateY(0px) scale(1)'}]:[{transform:'translateY(0px) scale(1)'},{transform:`translateY(${lift}px) scale(${small})`}]);
        fade(k,cb?CW_MOVE_FADE.in.card:CW_MOVE_FADE.out.card,cb);
        k.querySelectorAll('.cw-x,.cw-kl').forEach(x=>fade(x,cb?CW_MOVE_FADE.in.buttons:CW_MOVE_FADE.out.buttons,cb));
        const fly=h.cloneNode(true);fly.classList.add('cw-fly');const ox=rh.x-rc.x,oy=rh.y-rc.y;fly.style.left=ox+'px';fly.style.top=oy+'px';fly.style.width=rh.w+'px';s.append(fly);
        const tx=wp.x-rp.x-ox-q*(wh.x-rh.x),ty=wp.y-rp.y-oy-q*(wh.y-rh.y),f=[{transform:`translate(${tx}px,${ty}px) scale(${q})`},{transform:'translate(0px,0px) scale(1)'}];an(fly,cb?f:f.reverse())}
      else s.classList.add('whole')}
    else{const p=b||a,fa=fs(a||b),fb=fs(b||a),l=label(p,fb),q=fa/fb;s.append(l);const mid='translate(-50%,-50%) ';an(l,[{transform:mid+`scale(${q})`},{transform:mid+'scale(1)'}])}
    parts.push([cb?2:ca?1:0,s])};
  Object.keys(A).map(Number).forEach(o=>{const t=o-off;if(B[t])done.add(t);add(A[o],B[t]||null,o)});
  Object.keys(B).map(Number).forEach(t=>{if(!done.has(t))add(null,B[t],t)});
  parts.sort((x,y)=>x[0]-y[0]).forEach(([,s])=>lay.append(s));
  const lays=[lay],hand=pane.querySelector(':scope>.cw-prompt');
  if(hand){const c=hand.cloneNode(true),from=hand.querySelectorAll('*');c.querySelectorAll('*').forEach((x,j)=>{const g=getComputedStyle(from[j]);x.style.animation='none';x.style.opacity=g.opacity;x.style.transform=g.transform});c.classList.add('cw-lay');an(c,[{opacity:1},{opacity:0,offset:.35},{opacity:0}]);lays.push(c)}
  next.remove();
  const m={root,i,off,id:to.id,lays,anims,p:0,reach:Math.abs((B[0]?rect(A[0]).y+rect(A[0]).h/2:0)-(A[Math.sign(off)]?rect(A[Math.sign(off)]).y+rect(A[Math.sign(off)]).h/2:0))*z||583*u*z};
  cwMove=m;cwMoveDrop(m);cwMoveAt(0);return m}
function cwMoveAt(p){if(!cwMove)return;cwMove.p=p;cwMove.anims.forEach(a=>{a.currentTime=p*1000})}
/* every redraw lifts the stand-ins off first, and puts them back if that display is still open */
function cwMoveLift(){const m=cwMove;if(!m)return null;m.lays.forEach(l=>{l.parentNode?.classList.remove('moving','dragging');l.remove()});return m}
function cwMoveDrop(m){if(cwMove!==m)return;const pane=m.root===cwRootNow()&&cwPanes(m.root)[m.i];if(!pane||!pane.matches('.on[data-pane]')){cwMoveEnd();return}
  pane.append(...m.lays);pane.classList.add('moving');pane.classList.toggle('dragging',!!m.drag)}
function cwMoveEnd(){const m=cwMoveLift();if(!m)return;clearTimeout(m.t);cancelAnimationFrame(m.f);cwMove=null;m.anims.forEach(a=>a.cancel());const q=cwWait;cwWait=null;if(q)cwGo(...q)}
let cwWait=null;
/* runs the rest of the way: on to the next artefact, or back where it was */
function cwSettle(go){const m=cwMove;if(!m)return;const p0=m.p,p1=go?1:0,ms=Math.max(200,CW_MOVE_MS*Math.sqrt(Math.abs(p1-p0)));m.drag=false;m.busy=true;
  if(go)cwStepNow(m.i+'|'+m.off);else cwPanes(m.root)[m.i]?.classList.remove('dragging');
  if(cwMove!==m)return;const t0=performance.now(),ease=p0?t=>1-Math.pow(1-t,3):t=>(1-Math.cos(Math.PI*t))/2;/* starts and lands gently, no rush in the middle */
  const tick=()=>{if(cwMove!==m)return;const t=Math.min(1,(performance.now()-t0)/ms);cwMoveAt(p0+(p1-p0)*ease(t));if(t<1)m.f=requestAnimationFrame(tick);else cwMoveEnd()};tick();
  m.t=setTimeout(()=>{if(cwMove===m)cwMoveEnd()},ms+120)/* also ends when the browser tab is in the background */}
const cwStepNow=ACT.cwStep;
/* still opening: the names are not on screen yet */
const cwReady=i=>{const f=cwFade[cwRootNow()]?.p[i];if(!f?.dir)return true;if(f.dir==='out'||performance.now()-f.t0<620)return false;f.dir=null;cwPanes(cwRootNow())[i]?._cwf?.forEach(a=>a.cancel());return true};
const cwCan=()=>S.galPv?S.galPv.t==='cw'&&S.galPv.timeout==null:!S.cwp.pg;
function cwGo(i,off){if(!cwCan())return;if(cwMove){if(cwMove.busy)cwWait=[i,off];return}if(!cwReady(i))return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!cwMoveBuild(i,off)){cwStepNow(i+'|'+off);return}cwSettle(true)}
ACT.cwStep=a=>{const [i,off]=a.split('|').map(Number);cwGo(i,off)};
{let last=0,at=0,down=null,eat=false;
  const paneOf=e=>{if(CTE.edit)return null;const w=e.target.closest?.('.cw-pane.on[data-pane]');return w&&w.closest(cwRootNow())&&cwCan()&&!e.target.closest('.cte-editing,.kl-menu')?w:null};
  document.addEventListener('wheel',e=>{if(e.ctrlKey)return;const w=paneOf(e);if(!w)return;e.preventDefault();/* the page stays put while the pointer is on an open card */
    if(Math.abs(e.deltaY)<4)return;const now=Date.now(),quiet=now-last>160;last=now;if(quiet||now-at>CW_MOVE_MS+140){at=now;cwGo(+w.dataset.pane,e.deltaY>0?1:-1)}},{passive:false});
  document.addEventListener('pointerdown',e=>{eat=false;down=null;if(e.button!==0||(S.pan&&!S.galPv))return;const w=paneOf(e);if(w&&!cwMove)down={i:+w.dataset.pane,y:e.clientY,id:e.pointerId,t:Date.now()}});
  document.addEventListener('pointermove',e=>{if(!down||e.pointerId!==down.id)return;const dy=e.clientY-down.y;
    if(!down.on){if(Math.abs(dy)<6)return;if(cwMove||!cwReady(down.i)||cwpItems().length<2)return;down.on=true;S.klOpen=null}
    const off=dy<0?1:-1;if(cwMove&&cwMove.off!==off){cwMoveEnd()}
    if(!cwMove){if(!cwMoveBuild(down.i,off))return;cwMove.drag=true;cwPanes(cwMove.root)[down.i]?.classList.add('dragging')}
    if(!cwMove.busy)cwMoveAt(Math.min(1,Math.abs(dy)/cwMove.reach))});
  const up=e=>{const d=down;if(!d||e.pointerId!==d.id)return;down=null;if(!d.on)return;eat=true;setTimeout(()=>{eat=false},0);
    if(!cwMove||cwMove.busy)return;const dy=Math.abs(e.clientY-d.y),flick=Date.now()-d.t<260&&dy>24;cwSettle(e.type==='pointerup'&&(cwMove.p>.22||flick))};
  document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
  document.addEventListener('click',e=>{if(eat){eat=false;e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('dragstart',e=>{if(e.target.closest?.('.cw-k'))e.preventDefault()})}
