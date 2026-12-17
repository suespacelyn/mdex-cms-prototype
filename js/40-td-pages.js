/* Thematic Display: same editor flow as Moving Display and the Interactive Map.
   Side panel tabs: Media List | Page styles.
   - Media List rows edit in place: click the thumbnail to replace the tile image, type in the name to rename,
     ⋮ = Edit media details, Replace tile image, Duplicate, Delete. Click a row (or a tile on
     the canvas) to open its Media details. The Language button on the title line sets the language you edit and preview.
   - Page styles: Landing page (title and description, with their text styles) and Story page (text styles for
     every story). Edits work on a draft that shows on the canvas at once; Save page style keeps it, leaving the
     page saves it too, Cancel drops it.
   - The canvas works like the kiosk: tap a tile to open its story, tap the button under it (or beside its text, which edits it) to go back.
   - Media details (Media List › Media details): the fields of the full media page, laid out like the Interactive Map's
     Hotspot Panel: story media, title, description. The canvas shows that story and every edit lands on it at once.
   State: S.td {tab, lang, view (story open in Media details and on the canvas, null = Media List and the landing page), sel, more, pg:{role,draft,orig,sc}}.
   Visitor pages: tdKiosk() in js/08, layout in css/05-gallery-templates.css. */
const tdFresh=()=>({tab:'list',lang:'en',view:null,sel:null,more:null,pg:null,cur:GAL.th.cur});
S.td=tdFresh();
const TDPG_INFO={landing:'Landing page',story:'Story page'};
const TDPG_FIELDS={landing:[['title','ltitle','Title',48,'e.g. Tap a portrait to begin.'],['desc','ldesc','Description',300,'e.g. Tap any tile to hear its story.']],story:[[null,'title','Title'],[null,'caption','Description']]};
const TD_KINDS={image:'Image',video:'Video',audio:'Audio',model:'3D'};
const tdItems=()=>galScr('th').items,tdItem=id=>tdItems().find(x=>x.id===id);
const tdName=x=>x.title.en||x.media?.file||'Untitled';
const tdPortrait=()=>galScr('th').settings.orientation==='Portrait';

/* ---------- side panel ---------- */
function tdTabs(){const d=S.td,pg=d.tab==='pages',r=d.pg?.role;
  return `<div class="ptabs" role="tablist" aria-label="Story panel">
    <button role="tab" aria-selected="${!pg}" class="${pg?'':'on'}" data-act="tdTab" data-arg="list">Media List <span class="cnt">${tdItems().length}</span></button>
    <button role="tab" aria-selected="${pg}" class="${pg?'on':''}" data-act="tdTab" data-arg="pages">Page styles</button></div>
    ${r?imCrumb([['Page styles','tdPgBack'],['Edit '+TDPG_INFO[r].toLowerCase()]])
      :!pg&&d.view?imCrumb([['Media List','tdCvBack'],['Media details']])
      :`<nav class="mcrumb md-crumb ${pg?'':'md-crumb-row'}" aria-label="Breadcrumb">${pg?'<h2 class="mc cur" aria-current="page">Page styles</h2>':'<h2 class="mc cur" aria-current="page">Media List</h2>'+klBtn('tdlist',d.lang,'tdLang')}</nav>`}`}
const TD_SWAP='<span class="mt-ov" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/></svg></span>';
function tdRow(x,i){const d=S.td,lang=d.lang,zh=lang==='zh',more=d.more===x.id,n=esc(tdName(x)),src=x.tile||x.photo;
  const opt=(act,arg,ic,l,cls='')=>`<button role="menuitem" class="cm-opt ${cls}" data-act="${act}" data-arg="${arg}">${IMG(ic)}${l}</button>`;
  return `<li draggable="true" data-tdrow="${x.id}"><div class="row md-row md-irow ${d.sel===x.id?'sel':''}" data-act="tdShow" data-arg="${x.id}"><span class="grip" aria-hidden="true">⠿</span><span class="num">${i+1}</span>
    <button type="button" class="mt mt-btn ${x.tile?'tile':''}" data-act="tdReplace" data-arg="tile|${x.id}" aria-label="Replace tile image for ${n}" title="Replace tile image">${src?`<img src="${src}" alt="">`:`<span class="mt-ico">${x.media?.kind==='audio'?'♪':'▶'}</span>`}${TD_SWAP}</button>
    <span class="t"><input class="md-name-in" data-tdrename="${x.id}" value="${esc(x.title[lang]||'')}" placeholder="${zh?esc(x.title.en||'名称'):'Untitled'}" ${zh?'lang="zh"':''} aria-label="Story name${zh?' (中文)':''}" maxlength="64"><span>${x.media?TD_KINDS[x.media.kind]+(x.media.dur?', '+x.media.dur:''):'No media yet'}</span></span></div>
    <button class="card-more md-more" data-act="tdMore" data-arg="${x.id}" aria-haspopup="menu" aria-expanded="${more}" aria-label="More for ${n}" title="More">${KEBAB}</button>
    ${more?`<div class="cm-pop md-more-pop" role="menu" aria-label="More for ${n}">${opt('tdDetails',x.id,'pencil-16','Edit media details')}${opt('tdReplace','tile|'+x.id,'ax-image','Replace tile image')}${opt('tdDup',x.id,'copy-20','Duplicate')}<hr>${opt('tdDel',x.id,'trash-18','Delete','danger')}</div>`:''}</li>`}
function tdListPanel(){const it=tdItems();
  return `${spOpen({cls:'md-panel',tabs:tdTabs()})}<div class="me-scroll" data-keep="td-list"><div class="me-body">${it.length?`<ol class="md-list md-ilist td-ilist">${it.map(tdRow).join('')}</ol>`:'<div class="hs-empty"><b>No stories yet</b><span>Each story is a tile on the landing page. Use Add story to get started.</span></div>'}<div class="add-foot"><button class="addrow" data-act="tdAdd">＋  Add story</button></div></div></div><input type="file" id="td-file" hidden></aside>`}
/* Media details: same building blocks as the Hotspot Panel (title line + language button, .usq media card, fields with counters, teal page button) */
function tdDetailsPanel(){const x=tdItem(S.td.view),lang=S.td.lang,zh=lang==='zh',a=zh?'lang="zh"':'',m=x.media,src=m&&(tdSampleStill(m)||x.still||x.photo||x.tile);
  const ext=m&&/\.([a-z0-9]+)$/i.exec(m.file||'')?.[1],v=k=>(k==='cta'?tdCtaOf(x):x[k])[lang]||'';
  const head=(k,l,max)=>`<div class="fhead"><label class="label" for="tdd-${k}">${l}</label><span class="count">${v(k).length} / ${max}</span></div>`;
  return `${spOpen({cls:'md-panel',tabs:tdTabs()})}
    <div class="me-head"><div class="pg-ttl hs-ttl"><h3>Media details</h3>${klBtn('tdd',lang,'tdLang')}</div></div>
    <div class="me-scroll" data-keep="td-det-${x.id}"><div class="me-body">
      <div class="fgrp"><span class="label">Story media</span>${m
        ?`<div class="usq"><div class="th">${m.kind!=='audio'&&src?`<img src="${src}" alt="">`:art(m.kind==='audio'?'audio':'video')}</div><button class="rm" data-act="tdMediaRemove" data-arg="${x.id}" aria-label="Remove file">${IMG('x-15-white')}</button><div class="ft"><span>${esc(m.file||TD_KINDS[m.kind])}</span>${ext?`<span class="ftag">${esc(ext.toUpperCase())}</span>`:''}</div></div>`
        :upDrop({drop:'tdmedia',act:'tdReplace',arg:'media|'+x.id,text:'Choose a file<br>or drag and drop',formats:'Image / Video / Audio'})}</div>
      <div class="fgrp">${head('title','Title',64)}<input class="inp" id="tdd-title" data-tdf="title" maxlength="64" ${a} value="${esc(v('title'))}" placeholder="${zh?esc(x.title.en||'标题'):'e.g. A Peranakan Family Story'}"></div>
      <div class="fgrp">${head('caption','Description',300)}<textarea class="ta" id="tdd-caption" data-tdf="caption" maxlength="300" ${a} placeholder="${zh?esc(x.caption.en||'中文描述'):'What should visitors know?'}">${esc(v('caption'))}</textarea></div>
      <div class="fgrp">${head('cta','Button text',TD_CTA_MAX)}<input class="inp" id="tdd-cta" data-tdf="cta" maxlength="${TD_CTA_MAX}" ${a} value="${esc(v('cta'))}" placeholder="${TD_CTA[lang]||TD_CTA.en}"></div>
    </div></div>
    <div class="me-actions"><nav class="pg-nav one" aria-label="Pages"><button type="button" class="pg-btn prev" data-act="tdCvBack" aria-label="Previous page: Media List"><img src="ui-assets/chevron-right-white-16.svg" alt="" aria-hidden="true"><span>Media List</span></button></nav></div>
    <input type="file" id="td-file" hidden></aside>`}
function tdPagesPanel(){const pg=S.td.pg,lang=S.td.lang,zh=lang==='zh';
  if(!pg){const src={landing:tdItems().find(x=>x.tile||x.photo),story:tdItems().find(x=>x.still||x.photo)},img={landing:src.landing&&(src.landing.tile||src.landing.photo),story:src.story&&(src.story.still||src.story.photo)};
    const card=k=>`<li><button class="pg-vcard" data-act="tdPgPick" data-arg="${k}" title="Edit the ${TDPG_INFO[k]} style"><span class="pg-img">${img[k]?`<img src="${img[k]}" alt="">`:`<span class="pg-ph"><img src="ui-assets/md-role-landing.svg" alt=""></span>`}</span><span class="pg-vt"><b>${TDPG_INFO[k]}</b></span></button></li>`;
    return `${spOpen({cls:'md-panel md-pages',tabs:tdTabs()})}<div class="me-scroll" data-keep="td-pages"><div class="me-body"><ul class="pg-grid">${['landing','story'].map(card).join('')}</ul></div></div></aside>`}
  const h=pg.draft,txt=(k,max,ph,l)=>{const v=h[k][lang]||'',at=`data-tdpg="${k}" maxlength="${max}" ${zh?'lang="zh"':''} placeholder="${esc(zh?h[k].en:ph)}"`;
    return `<div class="fgrp"><div class="fhead"><label class="label" for="tdpg-${k}">Text</label><span class="count">${v.length} / ${max}</span></div>${k==='title'?`<input class="inp" id="tdpg-${k}" ${at} value="${esc(v)}">`:`<textarea class="ta" id="tdpg-${k}" ${at}>${esc(v)}</textarea>`}</div>`};
  return `${spOpen({cls:'md-panel md-pages',tabs:tdTabs()})}
    <div class="me-scroll" data-keep="td-page-${pg.role}"><div class="me-body"><div class="pg-ttl"><h3>${TDPG_INFO[pg.role]}</h3>${klBtn('tdpg',lang,'tdLang')}</div>
      ${TDPG_FIELDS[pg.role].map(([k,f,l,max,ph])=>`<section class="txgrp pg-grp" aria-label="${l}"><span class="txgrp-k">${l}</span>${k?txt(k,max,ph,l):''}${tsCtl('th',f)}</section>`).join('')}</div></div>
    <div class="me-actions"><button class="btn cancel" data-act="tdPgCancel">Cancel</button><button class="btn primary" data-act="tdPgSave" ${tdPgDirty()?'':'disabled'}>Save page style</button></div>
  </aside>`}
{const _p=galSidePanel;galSidePanel=function(t){return t!=='th'?_p(t):S.td.tab==='pages'?tdPagesPanel():tdItem(S.td.view)?tdDetailsPanel():tdListPanel()}}

/* ---------- page style drafts ---------- */
const tdPgDirty=()=>{const p=S.td.pg;return !!p&&JSON.stringify(p.draft)!==p.orig};
function tdPgBtn(){const b=document.querySelector('[data-act="tdPgSave"]');if(b)b.disabled=!tdPgDirty()}
function tdPgKeep(){const p=S.td.pg;if(!p||!tdPgDirty())return false;GAL.th.ts=clone(p.draft.ts);if(p.role==='landing')p.sc.landing={...p.sc.landing,title:clone(p.draft.title),desc:clone(p.draft.desc)};p.orig=JSON.stringify(p.draft);galTouch('th');return true}
/* leaving a page style saves it, like the other editors (Cancel drops it) */
function tdPgLeave(){const r=S.td.pg?.role;if(tdPgKeep())toast(`${TDPG_INFO[r]} style saved.`);S.td.pg=null;S.tsOpen=null}

/* ---------- canvas ---------- */
{const _s=galStageHtml;galStageHtml=function(t){if(t!=='th')return _s(t);
  const d=S.td,sc=galScr('th'),pg=d.pg,p={t,lang:d.lang,open:d.view,sel:d.tilt||null,paused:!!d.paused,timeout:null,stage:true,lock:!!pg/* editing a page style keeps the story open */};
  const items=sc.items,land=sc.landing;
  if(pg?.role==='landing'){p.open=null;sc.landing={...land,title:pg.draft.title,desc:pg.draft.desc}}
  if(pg?.role==='story'&&!tdItem(p.open))p.open=items[0]?.id||null;
  if(pg?.role==='story'&&!p.open){sc.items=[{id:'td-sample',title:L2('Sample title'),caption:L2('Sample description'),still:'td-assets/photo-1.jpg',wide:true,media:{kind:'video',file:'peranakan-family.mp4'}}];p.open='td-sample'}
  try{return tdKiosk(p)}finally{sc.items=items;sc.landing=land}}}
{const _c=galCanvas;galCanvas=function(t){if(t!=='th')return _c(t);
  return previewCanvas({more:ccMore('galCustomise',t),stage:`<div class="gal-stage td ${tdPortrait()?'portrait':''}">${galStageHtml(t)}</div>`,
    toolbar:ccToolbar(['galPreview',t,'Fullscreen preview'],'Tap on a tile to explore more')})}}

/* Story overlay on the canvas fades in over the tiles and back out to them. render() redraws the canvas, so a fade still running
   is picked up where it was. The dark blur and the story fade separately: fading their parent would switch the blur off until the end. */
const TD_FADE={in:700,out:340},tdFade={dir:null,t0:0,old:null,scr:null};
/* [part, starts at, lasts]: the tiles dim first, then title, media, description and button come up one by one. Going back, the story leaves as one. */
const TD_FADE_STEPS={in:[['.td-ov',0,220],['.td-pt',120,260],['.td-vid',220,280],['.td-pd',330,260],['.td-back',440,260]],out:[['.td-pc',0,190],['.td-ov',90,250]]};
function tdFadePlay(el,dir,at){const go=dir==='in',a=TD_FADE_STEPS[dir].map(([q,delay,duration])=>{
    const k={opacity:go?[0,1]:[1,0]};if(q!=='.td-ov')k.transform=go?['translateY(10px)','none']:['scale(1)','scale(.98)'];
    const x=el.querySelector(q)?.animate(k,{delay,duration,easing:go?'cubic-bezier(.22,.61,.36,1)':'ease-in-out',fill:'both'});if(x)x.currentTime=at;return x}).filter(Boolean);
  /* a timer, so it also ends when the browser tab is in the background */
  setTimeout(()=>{if(!go){el.remove();if(tdFade.old===el)tdFade.dir=tdFade.old=null}if(go&&el.classList.contains('leaving'))return;/* sent back before every part was in */a.forEach(x=>x.cancel())},TD_FADE[dir]-at)}
function tdFading(draw){
  const was=document.querySelector('.gal-stage.td .kscene'),old=was?.querySelector('.td-play:not(.leaving)'),f=tdFade;
  const r=draw(),now=document.querySelector('.gal-stage.td .kscene'),cur=now?.querySelector('.td-play'),scr=now&&GAL.th.cur;
  if(!was||!now||scr!==f.scr||matchMedia('(prefers-reduced-motion:reduce)').matches){Object.assign(f,{dir:null,old:null,scr});return r}
  if(!old&&cur)Object.assign(f,{dir:'in',t0:performance.now(),old:null});
  else if(old&&!cur){old.classList.add('leaving');old.setAttribute('aria-hidden','true');old.inert=true;Object.assign(f,{dir:'out',t0:performance.now(),old})}
  const at=performance.now()-f.t0;if(!f.dir||at>=TD_FADE[f.dir]){f.dir=f.old=null;return r}
  if(f.dir==='out')now.append(f.old);
  const el=f.dir==='in'?cur:f.old;if(el)tdFadePlay(el,f.dir,at);return r}
{const _r=render;render=function(){const a=arguments;return tdFading(()=>_r.apply(this,a))}}
{const _g=galRefresh;galRefresh=function(){return tdFading(()=>_g())}}

/* ---------- story media ---------- */
/* reads a photo or clip once: its shape picks the landscape or portrait frame, a clip also gives a still and its length */
function tdProbe(url,kind){return new Promise(ok=>{const t=setTimeout(()=>ok({}),6000),done=v=>{clearTimeout(t);ok(v)};
  if(kind==='image'){const im=new Image();im.onload=()=>done({still:url,wide:im.width>=im.height});im.onerror=()=>done({});im.src=url;return}
  if(kind!=='video'){done({});return}
  const v=document.createElement('video');v.muted=true;v.preload='auto';v.onerror=()=>done({});
  v.onloadeddata=()=>{v.currentTime=Math.min(.5,(v.duration||1)/2)};
  v.onseeked=()=>{const s=Math.round(v.duration||0),o={wide:v.videoWidth>=v.videoHeight,dur:s?`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`:''};
    const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;try{c.getContext('2d').drawImage(v,0,0);c.toBlob(b=>done(b?{...o,still:URL.createObjectURL(b)}:o),'image/jpeg',.85)}catch(e){done(o)}};
  v.src=url})}
async function tdSetMedia(x,{file,kind,dur='',url='',img=''}){
  x.media={file,kind,dur,...(url&&kind!=='image'?{src:url}:{})};x.still=img||null;x.wide=true;galTouch('th');render();
  const src=kind==='image'?(img||url):url;const r=src?await tdProbe(src,kind):img?await tdProbe(img,'image'):{};
  if(r.still)x.still=r.still;if(r.wide!=null)x.wide=r.wide;if(r.dur)x.media.dur=r.dur;
  if(!x.tile&&!x.photo&&x.still)x.photo=x.still;/* no tile image yet: the tile shows the media on paper */
  render()}
MEDIA_ADD.th={list:tdItems,touch:()=>galTouch('th'),add(md,url){const lib=md.src==='Library'&&MD_LIBRARY.find(y=>y.file===md.file);
  const x={id:nid('t'),title:L2(fileTitle(md.file)),caption:L2(''),tile:null,photo:null,still:null,wide:true,media:null,by:['EK','Erin K.','var(--brand-base)']};
  tdItems().push(x);tdSetMedia(x,{file:md.file,kind:md.kind,dur:md.dur,img:md.img||'',url:lib?lib.src||'':url||''});return x.id}};
/* Add story uses the shared Upload Media modal (js/04 mdAddMediaModal) */
{const _f=mdFiles;mdFiles=function(files){const m=S.modal;_f(files);if(m?.t==='th'&&S.modal===m&&m.media?.src==='Uploaded'){const f=files.find(f=>f.name===m.media.file);if(f)m.url=m.media.img||URL.createObjectURL(f)}}}
{const _s=ACT.mdamSave;ACT.mdamSave=function(){const a=S.modal;if(a?.t!=='th')return _s.apply(this,arguments);
  if(!a.media){toast('Choose a media file first, from your computer or the Media Library.');return}
  const md=a.media;S.modal=null;S.td.view=S.td.sel=MEDIA_ADD.th.add(md,a.url);toast(`${fileTitle(md.file)} added to the media list.`);render()}}

/* ---------- actions ---------- */
Object.assign(ACT,{
  tdTab(k){tdPgLeave();Object.assign(S.td,{tab:k,more:null,...(k==='list'?{view:null,sel:null}:{})});render()},
  tdLang(k){S.td.lang=k;S.klOpen=null;render()},
  tdShow(id){if(!tdItem(id))return;Object.assign(S.td,{view:id,sel:id,more:null});render()},
  tdCvOpen(id){const d=S.td;if(d.pg)return;d.tilt=id;tdTilt(id,'.gal-stage');clearTimeout(ACT.tdCvOpen.t);ACT.tdCvOpen.t=setTimeout(()=>{if(d.tilt!==id)return;if(S.td===d&&!d.pg&&tdItem(id))d.view=d.sel=id;render();d.tilt=null/* stays tilted under the overlay as it fades in */},TD_TAP_MS)},
  tdCvBack(){if(S.td.pg)return;S.td.view=S.td.sel=null;render()},
  tdCvPause(){S.td.paused=!S.td.paused;render()},
  tdMore(id){S.td.more=S.td.more===id?null:id;render()},
  tdReplace(a){const [slot,id]=a.split('|');S.td.more=null;S.td.up={slot,id};render();const f=document.getElementById('td-file');if(f){f.accept=slot==='tile'?'image/*':'image/*,video/*,audio/*';f.click()}},
  tdDetails(id){ACT.tdShow(id);document.getElementById('tdd-title')?.focus({preventScroll:true})},
  tdMediaRemove(id){const x=tdItem(id);if(!x?.media)return;const was={media:x.media,still:x.still,wide:x.wide};x.media=null;x.still=null;galTouch('th');toast(`${was.media.file||'Media'} removed.`,()=>{Object.assign(x,was);galTouch('th');render()});render()},
  tdAdd(){S.td.more=null;S.modal={kind:'mdAddMedia',t:'th',role:'standard',media:null,lang:'en',title:L2(''),desc:L2(''),lib:false,libF:'all',libQ:'',libSel:null};render()},
  tdDup(id){const it=tdItems(),x=tdItem(id);if(!x)return;const c=clone(x);c.id=nid('t');['en','zh'].forEach(k=>{if(c.title[k])c.title[k]+=k==='zh'?'（副本）':' (copy)'});
    it.splice(it.indexOf(x)+1,0,c);Object.assign(S.td,{more:null,view:null,sel:c.id});galTouch('th');
    toast(`${tdName(x)} duplicated.`,()=>{const j=it.indexOf(c);if(j>=0)it.splice(j,1);S.td.view=S.td.sel=null;render()});render()},
  tdDel(id){Object.assign(S.td,{more:null,view:null,sel:null});ACT.galDel('th|'+id)},
  tdPgPick(r){const sc=galScr('th');S.td.more=null;const draft={ts:clone(GAL.th.ts),...(r==='landing'?{title:clone(sc.landing.title),desc:clone(sc.landing.desc)}:{})};S.td.pg={role:r,sc,draft,orig:JSON.stringify(draft)};render()},
  tdPgSave(){if(tdPgKeep())toast(`${TDPG_INFO[S.td.pg.role]} style saved.`);render()},
  tdPgBack(){tdPgLeave();render()},
  tdPgCancel(){S.td.pg=null;S.tsOpen=null;render()}});
/* anything that leaves the page, saves the draft or opens the preview keeps the open page style first */
['exhBack','exhSaveAll','dgSave','galPreview','galScreen','galAddScreen','tcmDo'].forEach(k=>{const f=ACT[k];if(f)ACT[k]=function(){if(S.sec==='th')tdPgKeep();return f.apply(this,arguments)}});
{const _p=ACT.galPreview;ACT.galPreview=function(t){_p.apply(this,arguments);if(t==='th'&&S.td.lang!=='en'){S.galPv.lang=S.td.lang;render()}}}

/* a new visitor starts at the top of the tiles */
{const _e=galToEnd;galToEnd=function(){_e();const s=document.querySelector('.gal-pv .td-scroll');if(s)s.scrollTop=0}}
{const _r=render;render=function(){const d=S.td;
  /* drafts saved before the Figma stills were added */
  GAL.th.screens.forEach(s=>s.items.forEach(x=>{const n={'td-assets/photo-2.jpg':'mixed-heritage','td-assets/photo-3.jpg':'new-migrant','td-assets/photo-4.jpg':'young-adults'}[x.still];if(n&&x.wide==null){x.still=`td-assets/still-${n}.jpg`;x.wide=true}}));
  if(S.page!=='editor'||S.sec!=='th'||d.cur!==GAL.th.cur){if(d.pg||d.view||d.sel||d.more||d.cur!==GAL.th.cur||d.tab!=='list'){tdPgKeep();const lang=d.lang;S.td=tdFresh();if(S.page==='editor')S.td.lang=lang}}
  else{if(d.view&&!tdItem(d.view))d.view=null;if(d.sel&&!tdItem(d.sel))d.sel=null}
  return _r.apply(this,arguments)}}

/* ---------- typing, files, drag, closing the ⋮ menu ---------- */
const tdCount=el=>{const c=el.closest('.fgrp')?.querySelector('.count');if(c)c.textContent=`${el.value.length} / ${el.maxLength}`};
document.addEventListener('input',e=>{const el=e.target,ds=el.dataset||{},lang=S.td.lang;
  if(ds.tdrename){const x=tdItem(ds.tdrename);if(x){x.title[lang]=el.value;galTouch('th');galRefresh()}}
  else if(ds.tdf){const x=tdItem(S.td.view);if(x){if(ds.tdf==='cta'&&!x.cta)x.cta={...TD_CTA};x[ds.tdf][lang]=el.value;tdCount(el);galTouch('th');galRefresh()}}
  else if(ds.tdpg&&S.td.pg){S.td.pg.draft[ds.tdpg][lang]=el.value;tdCount(el);galRefresh();tdPgBtn()}});
document.addEventListener('keydown',e=>{if(e.target.matches?.('[data-tdrename]')&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
document.addEventListener('focusin',e=>{if(e.target.matches?.('[data-tdrename]'))e.target.closest('li')?.setAttribute('draggable','false')});
document.addEventListener('focusout',e=>{if(e.target.matches?.('[data-tdrename]'))e.target.closest('li')?.setAttribute('draggable','true')});
function tdUseFile(f,slot,x){
  const kind=mdKindOf(f.type,f.name);
  if(slot==='tile'){if(kind!=='image'){toast('Use an image file for the tile.');return}x.tile=null;x.photo=URL.createObjectURL(f);galTouch('th');toast(`Tile image replaced with ${f.name}.`);render();return}
  if(!TD_KINDS[kind]||kind==='model'){toast('Use an image, video or audio file.');return}
  const had=!!x.media,url=URL.createObjectURL(f);tdSetMedia(x,{file:f.name,kind,url,img:kind==='image'?url:''});toast(had?`Story media replaced with ${f.name}.`:`${f.name} added.`);render()}
document.addEventListener('change',e=>{if(e.target.id!=='td-file')return;const f=e.target.files?.[0],u=S.td.up,x=u&&tdItem(u.id);e.target.value='';if(f&&x)tdUseFile(f,u.slot,x)});
/* files dropped on the empty Story media box */
document.addEventListener('drop',e=>{const z=e.target.closest?.('[data-drop="tdmedia"]'),x=z&&tdItem(S.td.view);if(!x)return;e.preventDefault();e.stopImmediatePropagation();z.classList.remove('over');const f=e.dataTransfer.files[0];if(f)tdUseFile(f,'media',x)},true);
let tdDrag=null;
const tdOver=()=>document.querySelectorAll('[data-tdrow].over').forEach(x=>x.classList.remove('over'));
document.addEventListener('dragstart',e=>{const li=e.target.closest?.('[data-tdrow]');if(!li)return;tdDrag=li.dataset.tdrow;e.dataTransfer.effectAllowed='move';li.classList.add('dragging')});
document.addEventListener('dragover',e=>{const li=tdDrag&&e.target.closest?.('[data-tdrow]');if(!li)return;e.preventDefault();tdOver();li.classList.add('over')});
document.addEventListener('dragend',()=>{tdDrag=null;tdOver();document.querySelectorAll('[data-tdrow].dragging').forEach(x=>x.classList.remove('dragging'))});
document.addEventListener('drop',e=>{const li=tdDrag&&e.target.closest?.('[data-tdrow]');if(!li)return;e.preventDefault();const it=tdItems(),from=it.findIndex(x=>x.id===tdDrag),to=it.findIndex(x=>x.id===li.dataset.tdrow);tdDrag=null;if(from<0||to<0||from===to)return;const [x]=it.splice(from,1);it.splice(to,0,x);galTouch('th');toast(`Moved to position ${to+1}.`);render()});
document.addEventListener('click',e=>{if(!S.td.more||!e.target.isConnected||e.target.closest('.md-more,.md-more-pop'))return;S.td.more=null;render()});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!S.td.more)return;e.preventDefault();e.stopImmediatePropagation();const id=S.td.more;S.td.more=null;render();document.querySelector(`.md-more[data-arg="${id}"]`)?.focus()},true);

/* ---------- story playback ----------
   The clip under the bar really plays. render() rebuilds the scene, so the element that is already playing is put back
   in its place and carries on. The bar follows the clip's own time.
   Canvas: muted, and stops on Play at the end. Full-screen preview: with sound, and goes back to the tiles at the end. */
/* The bar shows for 1 second when a video starts, then fades. Moving the pointer over the video or tapping it brings the bar back
   for another second. It always stays up while paused, or while its button has keyboard focus. */
const TD_BAR_MS=1000;
function tdBar(v,now){if(v.tagName!=='VIDEO')return;const box=v.closest('.td-vid'),c=box?.querySelector('.td-ctl');if(!c)return;clearTimeout(v.barT);
  v.barTo??=performance.now()+TD_BAR_MS;const left=v.barTo-performance.now(),off=!v.paused&&left<=0&&!c.querySelector(':focus-visible');
  if(off!==box.classList.contains('bar-off')){if(now){c.style.transition='none';box.classList.toggle('bar-off',off);c.offsetWidth;c.style.transition=''}/* a redraw never replays the fade */else box.classList.toggle('bar-off',off)}
  if(!v.paused&&left>0)v.barT=setTimeout(()=>tdBar(v),left+10)}
function tdBarShow(v){v.barTo=performance.now()+TD_BAR_MS;tdBar(v)}
{let at='';const show=e=>{const v=e.target.closest?.('.td-vid')?.querySelector('video.td-clip'),xy=e.clientX+','+e.clientY;
    if(e.type==='pointermove'&&xy===at)return;/* the page moved, not the pointer */at=xy;if(v)tdBarShow(v)};
  ['pointermove','pointerdown'].forEach(k=>document.addEventListener(k,show,{passive:true,capture:true}))}
['playing','pause'].forEach(k=>document.addEventListener(k,e=>{if(e.target.matches?.('video.td-clip'))tdBarShow(e.target)},true));
['focusin','focusout'].forEach(k=>document.addEventListener(k,e=>{const v=e.target.closest?.('.td-ctl')?.parentElement.querySelector('video.td-clip');if(v)tdBarShow(v)}));
const tdClips=()=>[...document.querySelectorAll('.td-play:not(.leaving) .td-clip')];
function tdClipPaint(){let on=false;tdClips().forEach(v=>{const f=v.closest('.td-vid').querySelector('.td-fill');if(f&&v.duration)f.style.width=v.currentTime/v.duration*100+'%';if(!v.paused)on=true});return on}
function tdClipRun(){cancelAnimationFrame(tdClipRun.r);const go=()=>{if(tdClipPaint())tdClipRun.r=requestAnimationFrame(go)};go()}
function tdClipKeep(draw){
  const was=[...document.querySelectorAll('.td-clip')].map(v=>({v,pv:!!v.closest('.gal-pv'),src:v.getAttribute('src')}));
  const d=S.td;if(d.playing!==d.view){d.playing=d.view;d.paused=false}/* another story starts from its beginning */
  const r=draw(),p=S.galPv;
  tdClips().forEach(n=>{const pv=!!n.closest('.gal-pv'),o=was.find(w=>!w.v.isConnected&&w.pv===pv&&w.src===n.getAttribute('src'));const v=o?o.v:n;if(o)n.replaceWith(v);
    if(!pv)v.muted=true;
    const play=pv?!p.paused&&p.timeout==null:!S.td.paused&&!p;
    if(!play)v.pause();else if(v.paused)v.play().catch(e=>{if(e.name==='NotAllowedError'&&!v.muted){v.muted=true;v.play().catch(()=>{})}})});
  document.querySelectorAll('.td-play.leaving .td-clip').forEach(v=>v.pause());
  was.forEach(w=>{if(!w.v.isConnected)w.v.pause()});
  tdClips().forEach(v=>tdBar(v,true));tdClipRun();return r}
{const _r=render;render=function(){const a=arguments;return tdClipKeep(()=>_r.apply(this,a))}}
{const _g=galRefresh;galRefresh=function(){return tdClipKeep(()=>_g())}}
['play','loadedmetadata','seeked'].forEach(k=>document.addEventListener(k,e=>{if(e.target.matches?.('.td-clip'))tdClipRun()},true));
document.addEventListener('ended',e=>{const v=e.target;if(!v.matches?.('.td-clip')||v.closest('.leaving'))return;
  if(v.closest('.gal-pv')){if(S.galPv?.open!=null)ACT.galPvBack()}else{S.td.paused=true;render()}},true);
