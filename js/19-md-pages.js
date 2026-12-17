/* Moving Display: Pages tab (page styles).
   Curators style each PAGE TYPE once (Landing page, Transition page, Media page) in the side panel's Pages tab.
   Every media item always follows the style of its page type: there are no per-item overrides, so new media
   picks up the style automatically. The item editor (Edit media) shows content only.
   Style lives in MD.pages[role]; PG_KEYS are the style fields copied onto items. */
const PG_KEYS=['bg','btn','cta','speed','fs','fc','tx'];/* cta = the Landing page button text (EN/中文): page-level, not per item */
const PG_ROLES=['landing','transition','standard'];
const PG_INFO={landing:['Landing page','The opening screen with the Get Started button'],transition:['Transition page','The title card shown between media items'],standard:['Media page','Every photo, video and audio item in the sequence']};
const pgStyleOf=x=>Object.fromEntries(PG_KEYS.filter(k=>x[k]!==undefined).map(k=>[k,clone(x[k])]));
const pgRole=x=>x.role||'standard';
if(!MD.pages){MD.pages={};PG_ROLES.forEach(r=>{const x=MD.items.find(i=>pgRole(i)===r)||mdItem({role:r});MD.pages[r]=pgStyleOf(x)})}
function pgApply(x){const p=MD.pages[pgRole(x)];if(!p)return;PG_KEYS.forEach(k=>{if(p[k]!==undefined&&JSON.stringify(x[k])!==JSON.stringify(p[k]))x[k]=clone(p[k])})}
MD.items.forEach(pgApply);
const mdPageLabel=it=>PG_INFO[pgRole(it)][0];
/* canvas label: generic position in the sequence (replaces the role name and the dots) */
const mdPosLabel=it=>{const i=MD.items.indexOf(it);return i<0?'Editing item':`Item ${i+1} of ${MD.items.length}`};
/* Play / pause in the canvas toolbar (ACT.mdCvToggle): plays the sequence on the canvas from the current item.
   Each clip plays once and the next item starts when it ends; images use their own timing; the sequence
   wraps round until paused. (Named mdCvToggle so it doesn't replace the full-screen preview's mdPlayToggle.) */
ACT.mdCvToggle=function(){const m=S.md;if(m.playing){mdCvStop();render();return}
  if(m.tab==='edit'&&m.draft){toast('Save or close the item you are editing to play the sequence.');return}
  const seq=mdCvSeq();if(!seq.length)return;const cur=MD.items[m.idx||0];let j=seq.indexOf(cur);if(j<0)j=0;
  mdCvStop();m.playing=true;m.cvPlay={j,loop:true};mdCvShow(seq[j])};

/* tabs: Media Sequence | Pages | Edit media */
mdTabs=function(){const m=S.md,cnt=`<span class="cnt">${MD.items.length}</span>`,pg=m.tab==='pages';
  const leaf=!pg&&(m.adding?'Add media':m.tab==='edit'&&m.draft?'Edit media':'');
  return `<div class="ptabs" role="tablist" aria-label="Media panel">
    <button role="tab" aria-selected="${!leaf&&!pg}" class="${!leaf&&!pg?'on':''}" data-act="${m.adding?'mdAddCancel':'pgLeave'}" data-arg="list">Media Sequence ${cnt}</button>
    <button role="tab" aria-selected="${pg}" class="${pg?'on':''}" data-act="pgOpen">Pages</button>
    <button role="tab" aria-selected="${!!leaf}" class="${leaf?'on':''}" ${leaf?'':'disabled title="Select a media item in the list"'}>${leaf||'Edit media'}</button></div>`};

/* the Pages panel: list of page types, or the style editor for one */
function mdPagesPanel(){const m=S.md,r=m.pgRole,h=m.draft;
  if(!r||!h){const card=k=>{const n=MD.items.filter(i=>pgRole(i)===k).length;return `<li><button class="pg-card" data-act="pgPick" data-arg="${k}"><span class="pg-ic r-${k}"><img src="ui-assets/${MD_ROLES[k][2]}.svg" alt=""></span><span class="pg-t"><b>${PG_INFO[k][0]}</b><span>${PG_INFO[k][1]}</span><small>${n?`Used by ${n} item${n===1?'':'s'}`:'Not used yet'}</small></span><span class="chev">›</span></button></li>`};
    return `${spOpen({cls:'md-panel md-pages',tabs:mdTabs()})}
    <div class="me-head"><h2 class="vd-title">Pages</h2><span class="label" style="font-weight:500">Set the look of each page once. Every media item follows its page style, including media you add later.</span></div>
    <div class="me-scroll" data-keep="md-pages"><div class="me-body"><ul class="pg-list">${PG_ROLES.map(card).join('')}</ul></div></div></aside>`}
  let fields='';
  const lang=m.lang||'en';
  if(r==='landing')fields=`
    <section class="txgrp pg-grp" aria-label="Button"><span class="txgrp-k">Button</span>
      <div class="fgrp"><label class="label" for="md-cta">Text</label><input class="inp" id="md-cta" data-md="cta" value="${esc(h.cta[lang]||'')}" placeholder="${lang==='zh'?'开始':'Get Started'}" ${lang==='zh'?'lang="zh"':''}></div>
      ${pgTextStyle('cta',h)}
      <div class="frow">${mdColour('btn','Fill colour',h.btn)}</div></section>
    <section class="txgrp pg-grp" aria-label="Page"><span class="txgrp-k">Page</span>
      <div class="frow">${mdColour('bg','Background colour',h.bg)}</div></section>`;
  else{/* same rules as the Landing page: sections by heading (no boxes), short labels, related controls on one line */
    const speed=r==='transition'?`<div class="fcol"><span class="label">Caption speed</span><div class="seg sm">${[0.5,1,2].map(v=>`<button class="${h.speed===v?'on':''}" data-act="mdSpeed" data-arg="${v}">×${v}</button>`).join('')}</div></div>`:'';
    const align=mdLayout(h).replace('<div class="fgrp md-layout"><div class="fhead"><span class="label">Alignment</span>','<div class="fcol md-layout"><span class="label">Alignment</span>').replace(/<\/div><\/div>$/,'</div>');
    const tx=k=>`<section class="txgrp pg-grp" aria-label="${TXG_N[k]}"><span class="txgrp-k">${TXG_N[k]}</span>${pgTextStyle(k,h)}</section>`;
    fields=`<section class="txgrp pg-grp" aria-label="Layout"><span class="txgrp-k">Layout</span><div class="frow pg-layoutrow">${align}${speed}</div></section>${tx('title')}${tx('desc')}${r==='standard'?tx('details'):''}`}
  fields=pgTitleRow(PG_INFO[r][0])+fields;
  const n=MD.items.filter(i=>pgRole(i)===r).length;
  return `${spOpen({cls:'md-panel md-pages',tabs:mdTabs()})}
    <div class="me-head pg-head"><button class="pg-back" data-act="pgBack" aria-label="Back to all pages">${IMG('chev-down-16')}</button><div><h2 class="vd-title">${PG_INFO[r][0]}</h2><span class="label" style="font-weight:500">Applies to ${n>1?`all ${n} items`:n===1?'the 1 item':'every item'} set as ${PG_INFO[r][0]}</span></div></div>
    <div class="me-scroll" data-keep="md-page-${r}"><div class="me-body">${fields}</div></div>
    <div class="me-actions"><button class="btn cancel" data-act="pgBack">Cancel</button><button class="btn primary" data-act="pgSave" ${mdDirty()?'':'disabled'}>Save page style</button></div>
  </aside>`}

{const _l=mdListPanel;mdListPanel=function(){return S.md.tab==='pages'?mdPagesPanel():_l()}}
{const _s=mdStageItem;mdStageItem=function(){const m=S.md;if(m.tab==='pages'){if(m.pgRole&&m.draft)return m.draft;return _s()}return _s()}}

/* item editor = content only: style controls are hidden and a note points to Pages */
{const _e=mdEditor;mdEditor=function(){const h=S.md.draft;let s=_e();if(!h)return s;
  s=s.replace('class="panel me sp-shell md-panel"','class="panel me sp-shell md-panel md-item-edit"');
  const note=`<div class="as-info pg-note"><span>Fonts, colours and layout come from the ${PG_INFO[pgRole(h)][0]} style. Change them in the Pages tab.</span><button type="button" class="info-x pg-go" data-act="pgOpenRole" data-arg="${pgRole(h)}" aria-label="Open ${PG_INFO[pgRole(h)][0]} style">${IMG('chev-down-16')}</button></div>`;
  return s.replace('<div class="fgrp"><div class="fhead"><span class="label">Localisation</span>',note+'<div class="fgrp"><div class="fhead"><span class="label">Localisation</span>')}}

const pgDirtyGuard=next=>{if(S.md.tab==='pages'&&mdDirty()){S.modal={kind:'discard',msg:'This page style has changes you haven\'t saved. Save them before you leave?',next,level:'md'};render();return true}if(S.md.tab==='edit'&&mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next,level:'md'};render();return true}return false};
Object.assign(ACT,{
  pgOpen(){const go=()=>{const m=S.md;m.tab='pages';m.draft=null;m.orig=null;m.adding=false;m.pgRole=null;m.sel=null;render()};if(!pgDirtyGuard(go))go()},
  pgOpenRole(r){ACT.pgOpen();if(S.md.tab==='pages')ACT.pgPick(r)},
  pgPick(r){const m=S.md,x=MD.items.find(i=>pgRole(i)===r)||mdItem({role:r,file:'sample.jpg',title:L2(r==='transition'?'Coming up next':'Sample title'),desc:L2('Sample description')});
    m.draft=Object.assign(clone(x),clone(MD.pages[r]));m.orig=JSON.stringify(m.draft);m.pgRole=r;render()},
  pgBack(){const go=()=>{const m=S.md;m.draft=null;m.orig=null;m.pgRole=null;render()};if(S.md.tab==='pages'&&mdDirty()){pgDirtyGuard(go);return}go()},
  pgLeave(){const go=()=>{const m=S.md;m.tab='list';m.draft=null;m.orig=null;m.pgRole=null;render()};if(!pgDirtyGuard(go))go()},
  pgSave(){const m=S.md,r=m.pgRole;if(!r||!m.draft)return;MD.pages[r]=pgStyleOf(m.draft);const items=MD.items.filter(i=>pgRole(i)===r);items.forEach(pgApply);m.orig=JSON.stringify(m.draft);mdTouch();
    toast(`${PG_INFO[r][0]} style saved${items.length?` and applied to ${items.length} item${items.length===1?'':'s'}`:''}.`);render()}});

/* every item always matches its page style (new media, role changes, edits) */
{const _r=render;render=function(){if(S.sec==='md'){MD.items.forEach(pgApply);const m=S.md;if(m.tab==='edit'&&m.draft&&m.orig){const before=JSON.stringify(m.draft);pgApply(m.draft);if(JSON.stringify(m.draft)!==before&&before===m.orig)m.orig=JSON.stringify(m.draft)}}_r()}}

/* live Save state for the page editor (the shared refresh only knew the item Save button) */
{const _f=mdRefresh;mdRefresh=function(){_f();const b=document.querySelector('[data-act="pgSave"]');if(b)b.disabled=!mdDirty()}}

/* Tabs are just Media Sequence | Pages. Editing or adding an item shows a breadcrumb under the tabs
   (Media Sequence › Edit media) instead of a third tab. The list panel has no heading or help text. */
mdTabs=function(){const m=S.md,cnt=`<span class="cnt">${MD.items.length}</span>`,pg=m.tab==='pages';
  const leaf=!pg&&(m.adding?'Add media':m.tab==='edit'&&m.draft?'Edit media':'');const back=m.adding?'mdAddCancel':'pgLeave';
  return `<div class="ptabs" role="tablist" aria-label="Media panel">
    <button role="tab" aria-selected="${!pg}" class="${!pg?'on':''}" data-act="${back}" data-arg="list">Media Sequence ${cnt}</button>
    <button role="tab" aria-selected="${pg}" class="${pg?'on':''}" data-act="pgOpen">Pages</button></div>
    ${leaf?`<nav class="mcrumb md-crumb" aria-label="Breadcrumb"><button class="mc" data-act="${back}" data-arg="list">Media Sequence</button><span class="mc-sep" aria-hidden="true">›</span><span class="mc cur" aria-current="page">${leaf}</span></nav>`:''}`};
{const _l=mdListPanel;mdListPanel=function(){const h=_l();if(S.md.tab==='pages'||S.md.adding)return h;return h.replace(/<div class="me-head"><h2 class="vd-title">Media items<\/h2>[\s\S]*?<\/span><\/div>/,'')}}

/* v2: Pages list = 3 small vertical cards (image on top, text below), no heading/description.
   Editing a page uses the same breadcrumb as Edit media: Pages › Landing page. */
const pgThumb=k=>{const x=MD.items.find(i=>pgRole(i)===k&&i.img);return x?`<img src="${x.img}" alt="">`:`<span class="pg-ph r-${k}"><img src="ui-assets/${MD_ROLES[k][2]}.svg" alt=""></span>`};
mdTabs=function(){const m=S.md,cnt=`<span class="cnt">${MD.items.length}</span>`,pg=m.tab==='pages';
  const crumb=pg?(m.pgRole&&m.draft?['Page styles','pgBack','Edit '+PG_INFO[m.pgRole][0].toLowerCase()]:null):(m.adding?['Media Sequence','mdAddCancel','Add media']:m.tab==='edit'&&m.draft?['Media Sequence','pgLeave','Edit media']:null);
  return `<div class="ptabs" role="tablist" aria-label="Media panel">
    <button role="tab" aria-selected="${!pg}" class="${!pg?'on':''}" data-act="${m.adding?'mdAddCancel':'pgLeave'}" data-arg="list">Media Sequence ${cnt}</button>
    <button role="tab" aria-selected="${pg}" class="${pg?'on':''}" data-act="pgOpen">Page styles</button></div>
    ${crumb?`<nav class="mcrumb md-crumb" aria-label="Breadcrumb"><button class="mc" data-act="${crumb[1]}" data-arg="list">${crumb[0]}</button><span class="mc-sep" aria-hidden="true">›</span><span class="mc cur" aria-current="page">${crumb[2]}</span></nav>`:''}`};
{const _p=mdPagesPanel;mdPagesPanel=function(){const m=S.md;let h=_p();
  if(!m.pgRole||!m.draft){const card=k=>{const n=MD.items.filter(i=>pgRole(i)===k).length;return `<li><button class="pg-vcard" data-act="pgPick" data-arg="${k}" title="Edit the ${PG_INFO[k][0]} style"><span class="pg-img">${pgThumb(k)}</span><span class="pg-vt"><b>${PG_INFO[k][0]}</b></span></button></li>`};
    return `${spOpen({cls:'md-panel md-pages',tabs:mdTabs()})}<div class="me-scroll" data-keep="md-pages"><div class="me-body"><ul class="pg-grid">${PG_ROLES.map(card).join('')}</ul></div></div></aside>`}
  return h.replace(/<div class="me-head pg-head">[\s\S]*?<\/div><\/div>\n/,'')}}

/* v3: the breadcrumb row is always there. On the list views it shows just the tab's name as the header
   ("Media Sequence" / "Pages", breadcrumb text size); opening an item adds "› Edit media" / "› Landing page". */
{const _t=mdTabs;mdTabs=function(){const h=_t();if(h.includes('md-crumb'))return h;const pg=S.md.tab==='pages';
  return h+`<nav class="mcrumb md-crumb" aria-label="Breadcrumb"><h2 class="mc cur" aria-current="page">${pg?'Page styles':'Media Sequence'}</h2></nav>`}}


/* ===== Languages =====
   Screen settings › Languages = which languages this screen has (English always; 中文 can be added/removed).
   Every side panel editor with text gets a Language dropdown listing those languages, to pick which one you edit. */
const MD_LANGS=[['en','English'],['zh','中文'],['ms','Bahasa Melayu'],['ta','தமிழ்']];
if(!MD.settings.langs)MD.settings.langs=['en','zh'];
const mdLangs=()=>(MD.settings.langs||['en']).filter(k=>MD_LANGS.some(l=>l[0]===k));
function mdLangDd(compact){/* same dropdown component as Font size (.fss button + .fsd list): white, rounded, chevron 12px in */
  const ls=mdLangs();if(ls.length<2)return '';const cur=ls.includes(S.md.lang)?S.md.lang:'en',open=!!S.md.langOpen,nm=k=>MD_LANGS.find(l=>l[0]===k)[1];
  return `<div class="fcol lang-dd ${compact?'compact':''}">${compact?'':'<span class="label" id="md-langlbl">Language</span>'}<button type="button" class="fss lang-btn" data-act="mdLangOpen" aria-haspopup="listbox" aria-expanded="${open}" ${compact?'aria-label="Language you are editing" title="Language you are editing"':'aria-labelledby="md-langlbl"'}>${compact?IMG('globe'):''}<span class="v">${nm(cur)}</span>${IMG('chev-down-16')}</button>
    ${open?`<div class="fsd lang-list" role="listbox" aria-label="Language">${ls.map(k=>`<button type="button" role="option" aria-selected="${k===cur}" class="${k===cur?'on':''}" data-act="mdLangPick" data-arg="${k}"><span>${nm(k)}</span>${k===cur?IMG('check-15'):''}</button>`).join('')}</div>`:''}</div>`}
Object.assign(ACT,{mdLangOpen(){S.md.langOpen=!S.md.langOpen;render()},mdLangPick(k){S.md.langOpen=false;ACT.mdLang(k)}});
document.addEventListener('click',e=>{if(!S.md?.langOpen||!e.target.isConnected||e.target.closest('.lang-dd'))return;S.md.langOpen=false;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.md?.langOpen){e.preventDefault();e.stopImmediatePropagation();S.md.langOpen=false;render();document.querySelector('.lang-btn')?.focus()}},true);
{const _c=mdCustomiseModal;mdCustomiseModal=function(m){const L=m.draft.langs||['en'];
  return _c(m).replace('<div class="cust-fields">',`<div class="cust-fields"><div class="cf"><span class="label">Languages</span>${langTags({id:'mdc-langs',langs:L,add:'mdcLangAdd',remove:'mdcLangDel',label:'Languages on this screen'})}</div>`)}}
ACT.mdcLangAdd=function(k){const d=S.modal.draft;d.langs=[...new Set([...(d.langs||['en']),k])];render()};
ACT.mdcLangDel=function(k){const d=S.modal.draft;d.langs=(d.langs||['en']).filter(x=>x!==k||x==='en');render()};
ACT.mdcLang=function(k){const d=S.modal.draft;d.langs=d.langs||['en'];d.langs=d.langs.includes(k)?d.langs.filter(x=>x!==k):[...d.langs,k];render()};
/* item editor: Language dropdown where the hidden switch was */
{const _e=mdEditor;mdEditor=function(){const s=_e();return s.includes('data-act="mdLang"')?s.replace('<div class="fgrp"><div class="fhead"><span class="label">Localisation</span>',mdLangDd()+'<div class="fgrp"><div class="fhead"><span class="label">Localisation</span>'):s}}
/* if a language is removed in Screen settings, go back to English */
{const _r=render;render=function(){if(S.md&&!mdLangs().includes(S.md.lang))S.md.lang='en';_r()}}

/* Language button = Figma "Language Button / Picker" (MDEX CMS Templates 4493:1667), Small variant scaled by --k.
   Trigger: frosted white pill, globe + EN/中文 + chevron; open: teal-subtle pill, chevron up, options sheet below. */
const MD_LANG_SHORT={en:'EN',zh:'中文'};
mdLangDd=function(compact){const ls=mdLangs();if(ls.length<2)return '';const cur=ls.includes(S.md.lang)?S.md.lang:'en',open=!!S.md.langOpen;
  return `<div class="lang-dd kl ${open?'open':''}"><button type="button" class="kl-btn lang-btn" data-act="mdLangOpen" aria-haspopup="listbox" aria-expanded="${open}" aria-label="Language you are editing: ${MD_LANGS.find(l=>l[0]===cur)[1]}" title="Language you are editing"><img class="kl-g" src="ui-assets/lang-globe.svg" alt=""><span class="kl-t ${cur==='zh'?'zh':''}">${MD_LANG_SHORT[cur]}</span><img class="kl-c" src="ui-assets/lang-chevron.svg" alt=""></button>
    ${open?`<div class="kl-sheet lang-list" role="listbox" aria-label="Language">${ls.map(k=>`<button type="button" role="option" aria-selected="${k===cur}" class="kl-opt ${k===cur?'on':''} ${k==='zh'?'zh':''}" data-act="mdLangPick" data-arg="${k}">${MD_LANGS.find(l=>l[0]===k)[1]}</button>`).join('')}</div>`:''}</div>`};
/* Edit media: same title row as the page editor (bold media name, language on the right) */
{const _e=mdEditor;mdEditor=function(){let s=_e();const h=S.md.draft;if(!h)return s;
  s=s.replace(/<div class="fcol lang-dd[\s\S]*?<\/button>\s*<\/div>/,'').replace(/<div class="lang-dd kl[\s\S]*?<\/button>\s*(<div class="kl-sheet[\s\S]*?<\/div>)?<\/div>/,'');
  /* title line: [name] … [language] [Set as icon] [bin] — no second title row */
  const r=pgRole(h),open=S.md.roleMenu===h.id;
  const role=`<span class="rn-wrap rn-icon"><button class="role-pill r-${r}" data-act="mdRoleMenu" data-arg="${h.id}" aria-haspopup="menu" aria-expanded="${open}" aria-label="Set as: ${MD_ROLES[r][0]}" data-rtip="Set as: ${MD_ROLES[r][0]}"><img class="ri" src="ui-assets/${MD_ROLES[r][2]}.svg" alt=""></button>${open?mdRoleMenuHtml(h):''}</span>`;
  return s.replace('<button class="hs-del" data-act="mdDelete"',`${r==='landing'?'':mdLangDd(true)}${role}<button class="hs-del" data-act="mdDelete"`)}}

/* ===== Media Sequence without an Edit media page =====
   Each row edits in place: click the thumbnail to replace the media, type in the name to rename it,
   role pill = Set as, ⋮ = Details (description, additional details, time on screen) and Remove.
   The Language button sits on the right of the "Media Sequence" title line; rename and Details edit that language. */
{const _t=mdTabs;mdTabs=function(){let h=_t();if(S.md.tab==='pages'||S.md.adding||(S.md.tab==='edit'&&S.md.draft&&!S.modal))return h;
  return h.replace(/<nav class="mcrumb md-crumb" aria-label="Breadcrumb"><h2 class="mc cur" aria-current="page">Media Sequence<\/h2><\/nav>/,`<nav class="mcrumb md-crumb md-crumb-row" aria-label="Breadcrumb"><h2 class="mc cur" aria-current="page">Media Sequence</h2>${mdLangDd(true)}</nav>`)}}
const mdRowName=x=>x.title[S.md.lang||'en']||'';
function mdRow(x,i){const m=S.md,r=x.role==='landing'&&!isLand(x)?'standard':pgRole(x),/* in Loop a landing item plays as standard media */more=m.more===x.id,lang=m.lang||'en',ph=x.title.en||x.file;
  return `<li draggable="true" data-mdrow="${x.id}"><div class="row md-row md-irow ${m.sel===x.id?'sel':''}" data-act="mdShowItem" data-arg="${x.id}"><span class="grip" aria-hidden="true">⠿</span><span class="num">${i+1}</span>
    <button type="button" class="mt mt-btn" data-act="mdReplace" data-arg="${x.id}" aria-label="Replace media for ${esc(ph)}" title="Replace media">${mdThumb(x)}<span class="mt-ov" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/></svg></span></button>
    <span class="t"><input class="md-name-in" data-mdrename="${x.id}" value="${esc(mdRowName(x))}" placeholder="${esc(lang==='zh'?(x.title.en||'名称'):x.file)}" ${lang==='zh'?'lang="zh"':''} aria-label="Media name${lang==='zh'?' (中文)':''}" maxlength="80"><span>${MD_KIND[x.kind]}${x.dur?', '+x.dur:''}${mdIsImage(x)&&r!=='landing'?', '+(x.secs||4)+' sec':''}</span></span></div>
    <button class="role-pill r-${r}" data-act="mdRoleMenu" data-arg="${x.id}" aria-haspopup="menu" aria-expanded="${m.roleMenu===x.id}" aria-label="Set as: ${MD_ROLES[r][0]}" data-rtip="${r==='standard'?'Standard':r==='landing'?'Landing':'Transition'}"><img class="ri" src="ui-assets/${MD_ROLES[r][2]}.svg" alt=""></button>${m.roleMenu===x.id?mdRoleMenuHtml(x):''}
    <button class="card-more md-more" data-act="mdMore" data-arg="${x.id}" aria-haspopup="menu" aria-expanded="${more}" aria-label="More for ${esc(ph)}" title="More">${KEBAB}</button>
    ${more?`<div class="cm-pop md-more-pop" role="menu" aria-label="More for ${esc(ph)}">${r==='landing'?'':`<button role="menuitem" class="cm-opt" data-act="mdDetails" data-arg="${x.id}">${IMG('pencil-16')}Details &amp; description</button>`}<button role="menuitem" class="cm-opt" data-act="mdReplace" data-arg="${x.id}">${IMG('ax-image')}Replace media</button>${mdIsImage(x)&&r!=='landing'?`<label class="cm-opt md-dur-opt" role="menuitem">${IMG('ax-clock')}<span class="dl">Duration</span><span class="dur-pill"><input type="number" inputmode="numeric" min="1" max="600" step="1" data-mddur="${x.id}" value="${x.secs||4}" aria-label="Seconds this image stays on screen"><span>sec</span></span></label>`:''}<button role="menuitem" class="cm-opt" data-act="mdDup" data-arg="${x.id}">${IMG('copy-20')}Duplicate</button><hr><button role="menuitem" class="cm-opt danger" data-act="mdRemove" data-arg="${x.id}">${IMG('trash-18')}Remove from sequence</button></div>`:''}</li>`}
{const _l=mdListPanel;mdListPanel=function(){const m=S.md;if(m.tab==='pages'||m.adding)return _l();
  const list=MD.items.length?`<ol class="md-list md-ilist">${MD.items.map(mdRow).join('')}</ol>`:`<div class="hs-empty"><b>No media items yet</b><span>Use Add media, or drop files on the canvas.</span></div>`;
  return `${spOpen({cls:'md-panel',tabs:mdTabs()})}<div class="me-scroll" data-keep="md-list"><div class="me-body">${list}<div class="add-foot"><button class="addrow" data-act="mdAdd">＋  Add media</button></div></div></div><input type="file" id="md-replace" accept="image/*,video/*,audio/*" hidden></aside>`}}

/* details modal (centred): title, description, additional details, time on screen, in the chosen language */
function mdDetailsModal(){const m=S.md,h=m.draft;if(!h)return '';const lang=m.lang||'en',r=pgRole(h),zh=lang==='zh'?'lang="zh"':'';
  const ta=(k,label,max,ph)=>`<div class="fgrp"><div class="fhead"><label class="label" for="mdd-${k}">${label}</label>${max?`<span class="count" data-mdcount="${k}">${(h[k][lang]||'').length} / ${max}</span>`:''}</div><textarea class="ta" id="mdd-${k}" data-md="${k}" ${max?`maxlength="${max}"`:''} ${zh} placeholder="${ph}">${esc(h[k][lang]||'')}</textarea></div>`;
  return `<div class="scrim"><div class="modal mdd" role="dialog" aria-modal="true" aria-labelledby="mdd-t">
    <div class="m-head"><div class="r"><h2 id="mdd-t">${esc(h.title.en||h.file)}</h2><span class="mdd-r">${mdLangDd(true)}<button class="xbtn" data-act="mdDetailsClose" aria-label="Close">${IMG('x-16')}</button></span></div><p>${MD_ROLES[r][0]}: ${MD_KIND[h.kind]}${h.dur?', '+h.dur:''}</p></div>
    <div class="mdd-body">
      <div class="fgrp"><div class="fhead"><label class="label" for="mdd-title">Title</label></div><input class="inp" id="mdd-title" data-md="title" ${zh} value="${esc(h.title[lang]||'')}" placeholder="${esc(lang==='zh'?(h.title.en||''):'e.g. Heritage Montage')}"></div>
      ${ta('desc','Description',300,r==='transition'?"What's coming next?":'What should visitors know?')}
      ${r==='standard'?ta('details','Additional details',300,'Accession number, year, material, credit line'):''}
      ${r==='standard'&&h.kind==='image'?`<div class="fgrp"><span class="label">Time on screen</span><div class="seg">${MD_DURS.map(v=>`<button class="${h.secs===v?'on':''}" data-act="mdSecs" data-arg="${v}">${v} sec</button>`).join('')}</div></div>`:''}
    </div>
    <div class="m-foot spread"><button class="btn cancel" data-act="mdDetailsClose">Cancel</button><button class="btn primary" data-act="mdDetailsSave" ${mdDirty()?'':'disabled'} data-mddsave>Save</button></div>
  </div></div>`}
{const _m=modal;modal=function(){return S.modal&&S.modal.kind==='mdDetails'?mdDetailsModal():_m()}}
{const _f=mdRefresh;mdRefresh=function(){_f();const b=document.querySelector('[data-mddsave]');if(b)b.disabled=!mdDirty()}}

Object.assign(ACT,{
  mdShowItem(id){const i=MD.items.findIndex(x=>x.id===id);if(i<0)return;S.md.idx=i;S.md.sel=id;S.md.more=null;render()},
  mdMore(id){S.md.more=S.md.more===id?null:id;S.md.roleMenu=null;render()},
  mdReplace(id){S.md.more=null;S.md.replaceId=id;render();document.getElementById('md-replace')?.click()},
  mdRemove(id){const x=mdItemOf(id);if(!x)return;S.md.more=null;S.md.draft=clone(x);S.md.orig=JSON.stringify(x);ACT.mdDelete()},
  mdDetails(id){const x=mdItemOf(id);if(!x)return;const m=S.md;m.more=null;m.draft=clone(x);m.orig=JSON.stringify(m.draft);m.sel=id;m.idx=MD.items.indexOf(x);S.modal={kind:'mdDetails',id};render();setTimeout(()=>document.getElementById('mdd-title')?.focus(),40)},
  mdDetailsClose(){const go=()=>{S.md.draft=null;S.md.orig=null;S.modal=null;render()};if(mdDirty()&&!confirm('Discard your changes to this item?'))return;go()},
  mdDetailsSave(){const m=S.md,d=m.draft,x=mdItemOf(d.id);if(!x)return;['title','desc','details','secs'].forEach(k=>{if(d[k]!==undefined)x[k]=clone(d[k])});pgApply(x);m.draft=null;m.orig=null;S.modal=null;mdTouch();toast(`${x.title.en||x.file} saved.`);render()}});
/* rename in place (edits the language chosen on the title line) */
document.addEventListener('input',e=>{const el=e.target;if(!el.matches?.('[data-mdrename]'))return;const x=mdItemOf(el.dataset.mdrename);if(!x)return;x.title[S.md.lang||'en']=el.value;mdTouch()});
document.addEventListener('keydown',e=>{if(e.target.matches?.('[data-mdrename]')&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
document.addEventListener('focusin',e=>{if(e.target.matches?.('[data-mdrename]'))e.target.closest('li')?.setAttribute('draggable','false')});
document.addEventListener('focusout',e=>{if(e.target.matches?.('[data-mdrename]')){e.target.closest('li')?.setAttribute('draggable','true');render()}});
/* replace media from the thumbnail */
document.addEventListener('change',e=>{if(e.target.id!=='md-replace')return;const f=e.target.files?.[0],x=mdItemOf(S.md.replaceId);e.target.value='';if(!f||!x)return;
  const kind=mdKindOf(f.type,f.name);if(kind==='image'&&x.kind!=='image')x.secs=4;x.file=f.name;x.kind=kind;x.img=kind==='image'?URL.createObjectURL(f):null;x.src=kind==='video'?URL.createObjectURL(f):null;if(kind!=='video')x.dur=null;mdTouch();toast(`Media replaced with ${f.name}.`);render()});
/* close the ⋮ menu on outside click / Esc */
document.addEventListener('click',e=>{if(!S.md?.more||!e.target.isConnected||e.target.closest('.md-more,.md-more-pop'))return;S.md.more=null;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.md?.more){e.preventDefault();e.stopImmediatePropagation();const id=S.md.more;S.md.more=null;render();document.querySelector(`.md-more[data-arg="${id}"]`)?.focus()}},true);

/* ===== Landing page preview built from live layers (Figma MDEX CMS Templates 4006:954) =====
   Background photo (the item's media) · top bar (gradient) with the exhibition logo and the kiosk
   Language button · CTA button. Nothing is baked into the image, so each part can be customised. */
{const _s=mdStage;mdStage=function(it,o={}){let h=_s(it,o);if(!isLand(it))return h;
  h=h.replace(/<div class="k-logo md-logo[^"]*" aria-label="Exhibition logo placeholder">[\s\S]*?<\/span><\/div>/,'');h=h.replace(/<img class="mdk-logo mdk-logo-abs[^>]*>/,'');
  h=h.replace(/(class="md-cta"[^>]*font-size:calc\(var\(--u\) \* )([\d.]+)\)/,(m,a,v)=>a+(v*17.83/17.3).toFixed(2)+')');
  const zh=(o.lang||'en')==='zh';
  const logo=logoOn(MD.settings)&&secLogoUrl(MD.section)?`<img class="mdk-logo" src="${secLogoUrl(MD.section)||''}" alt="Exhibition logo">`:'<span></span>';
  const bar=`<div class="mdk-top">${logo}${mdkLangDd(o.lang||'en')}</div>`;
  return h.replace(/<\/div>\s*$/,bar+'</div>')}}

/* Title row component (page editors): bold title · Language button on the right · divider below.
   The language button also switches the preview language, so it shows on every page editor. */
function pgTitleRow(title){return `<div class="pg-ttl"><h3>${esc(title)}</h3>${mdLangDd(true)}</div>`}

/* ONE text-style control set for every editable text on every page: Weight · Text size · Text colour,
   then Line spacing · Letter spacing. Used for the Landing button text, and Title / Description /
   Additional details on the Transition and Media pages. */
function pgTextStyle(k,h){return `<div class="pg-txs">${fontRow(k,h,true).replace(/>Font size</g,'>Text size<').replace(/>Font colour</g,'>Text colour<').replace(/aria-label="Font colour"/g,'aria-label="Text colour"')}<div class="frow">${txSelect(k,'lh','Line spacing',Object.keys(TX_LH),true)}${txSelect(k,'ls','Letter spacing',Object.keys(TX_LS),true)}</div></div>`}
/* the landing button text is bold by default (as in Figma); other properties start at Normal */
if(!MD.pages.landing.tx)MD.pages.landing.tx={};if(!MD.pages.landing.tx.cta)MD.pages.landing.tx.cta={w:'Bold',lh:'Normal',ls:'Normal'};
/* apply page styles to every item now (not lazily on first render, which looked like an unsaved change) */
MD.items.forEach(pgApply);(MD.screens||[]).forEach(sc=>(sc.items||[]).forEach(pgApply));
/* preview: the CTA uses all five properties */
{const _s=mdStage;mdStage=function(it,o={}){const h=_s(it,o);if(!isLand(it))return h;const t=tx(it,'cta');
  return h.replace('class="md-cta"',`class="md-cta" data-tx="1"`).replace(/(class="md-cta" data-tx="1"[^>]*style=")/,`$1font-weight:${TX_W[t.w]};line-height:${TX_LH[t.lh]};letter-spacing:${TX_LS[t.ls]};`)}}

/* Loop playback has no landing page, so its style card is hidden (Media page and Transition page only) */
{const _p=mdPagesPanel;mdPagesPanel=function(){const h=_p();if(MD.settings.playback!=='loop'||S.md.pgRole)return h;return h.replace(/<li><button class="pg-vcard" data-act="pgPick" data-arg="landing"[\s\S]*?<\/li>/,'')}}

/* Playback (Action-triggered / Loop) right above the side panel tabs: decided early, after uploading media.
   Same switch as Screen settings; both stay in sync (MD.settings.playback). */
function mdPlaybackBar(){const loop=MD.settings.playback==='loop';
  return `<span class="md-pb st-seg" role="radiogroup" aria-label="Playback"><button role="radio" class="${loop?'on':''}" aria-checked="${loop}" data-act="mdPlayback" data-arg="loop" title="Media plays on repeat, no landing page">Loop</button><button role="radio" class="${loop?'':'on'}" aria-checked="${!loop}" data-act="mdPlayback" data-arg="action" title="Visitors tap Get Started on a landing page to begin">Action-triggered</button></span>`}
/* lives in the Preview canvas header, left of the ⋮, so the side panel matches the other templates */
{const _p=previewCanvas;previewCanvas=function(o){if(S.page==='editor'&&S.sec==='md')o={...o,more:mdPlaybackBar()+(o.more||'')};return _p(o)}}
ACT.mdPlayback=function(v){if(MD.settings.playback===v)return;MD.settings.playback=v;if(v==='loop')S.md.roleMenu=null;mdTouch();
  toast(v==='loop'?(MD.items.some(x=>x.role==='landing')?'Playback set to Loop. The landing page now plays as a regular item.':'Playback set to Loop.'):'Playback set to Action-triggered. Visitors start from the landing page.');render()};
/* clearer role tooltips on the list rows */
{const _r=mdRow;mdRow=function(x,i){return _r(x,i).replace('data-rtip="Standard"','data-rtip="Standard media"').replace('data-rtip="Landing"','data-rtip="Landing page"').replace('data-rtip="Transition"','data-rtip="Transition page"')}}

/* Kiosk language button on the landing page = Figma "Language Button / Picker" (MDEX CMS Templates 4493:1667),
   the same .kl component as the side panels, scaled to the kiosk (--k set from the canvas width, 72 Figma px tall).
   Click opens the options sheet; picking a language switches the canvas (= editing language, the side panel follows)
   or, in the visitor preview, the visitor language. Languages come from Screen settings › Languages. */
function mdkOpen(){return S.preview&&S.sec==='md'?!!S.preview.mdkOpen:!!S.md.kLangOpen}
function mdkLangDd(lang){const ls=mdLangs(),cur=ls.includes(lang)?lang:'en',open=mdkOpen();
  return `<div class="lang-dd kl mdk-kl ${open?'open':''}"><button type="button" class="kl-btn" data-act="mdkLangOpen" aria-haspopup="listbox" aria-expanded="${open}" aria-label="Language: ${MD_LANGS.find(l=>l[0]===cur)[1]}"><img class="kl-g" src="ui-assets/lang-globe.svg" alt=""><span class="kl-t ${cur==='zh'?'zh':''}">${MD_LANG_SHORT[cur]}</span><img class="kl-c" src="ui-assets/lang-chevron.svg" alt=""></button>
    ${open?`<div class="kl-sheet" role="listbox" aria-label="Language">${ls.map(k=>`<button type="button" role="option" aria-selected="${k===cur}" class="kl-opt ${k===cur?'on':''} ${k==='zh'?'zh':''}" data-act="mdkLangPick" data-arg="${k}">${MD_LANGS.find(l=>l[0]===k)[1]}</button>`).join('')}</div>`:''}</div>`}
Object.assign(ACT,{
  mdkLangOpen(){if(S.preview&&S.sec==='md')S.preview.mdkOpen=!S.preview.mdkOpen;else S.md.kLangOpen=!S.md.kLangOpen;render()},
  mdkLangPick(k){if(S.preview&&S.sec==='md'){S.preview.mdkOpen=false;S.preview.lang=k;render();return}S.md.kLangOpen=false;ACT.mdLang(k)}});
document.addEventListener('click',e=>{if(!mdkOpen()||!e.target.isConnected||e.target.closest('.mdk-kl'))return;if(S.preview&&S.sec==='md')S.preview.mdkOpen=false;else S.md.kLangOpen=false;render()});
/* scale: 57.6px Small variant × --k = 72 Figma px on the 1920-wide kiosk */
function mdkScale(){document.querySelectorAll('.md-k .mdk-kl').forEach(el=>{const k=el.closest('.md-k');if(k)el.style.setProperty('--k',(k.getBoundingClientRect().width/1920*1.25).toFixed(4))})}
{const _r=render;render=function(){_r();mdkScale()}}
addEventListener('resize',mdkScale);

/* Get Started on the preview canvas plays the sequence right in the canvas: each item takes its turn
   (its row highlights), clips advance when they end, images use their own timing. At the end it goes
   back to the landing page. Clicking any row, a tab or Get Started again stops/restarts it. */
function mdCvSeq(){return MD.items.filter(x=>!isLand(x))}
function mdCvShow(x){const i=MD.items.indexOf(x);S.md.idx=i;S.md.sel=x.id;S.md.more=null;render();
  clearTimeout(mdCvShow.t);if(x.src)return;/* clip: waits for its ended event */
  const ms=(x.kind==='image'?(x.secs||4):6)*1000/(x.role==='transition'?(x.speed||1):1);mdCvShow.t=setTimeout(mdCvNext,ms)}
function mdCvStop(){clearTimeout(mdCvShow.t);S.md.cvPlay=null;S.md.playing=false}
function mdCvNext(){if(!S.md.cvPlay)return;if(S.page!=='editor'||S.sec!=='md'){mdCvStop();return}const seq=mdCvSeq();let j=S.md.cvPlay.j+1;
  if(j>=seq.length&&S.md.cvPlay.loop)j=0;
  if(j>=seq.length){mdCvStop();const land=MD.items.find(isLand);if(land){S.md.idx=MD.items.indexOf(land);S.md.sel=land.id}render();return}
  S.md.cvPlay.j=j;mdCvShow(seq[j])}
ACT.mdCvStart=function(){const seq=mdCvSeq();if(!seq.length)return;mdCvStop();S.md.cvPlay={j:0};mdCvShow(seq[0]);toast('Playing the sequence. Click any item to stop.')};
{const _c=mdCanvas;mdCanvas=function(){const h=_c();return h.replace(/(<button class="md-cta"[^>]*?) tabindex="-1"/,'$1 data-act="mdCvStart" aria-label="Get Started: play the sequence here"')}}
['mdShowItem','pgOpen','pgLeave','mdFull','mdPreview','mdAdd','mdPlayback'].forEach(k=>{const f=ACT[k];if(!f)return;ACT[k]=function(){if(S.md.cvPlay)mdCvStop();return f.apply(this,arguments)}});

/* Loop demo: the canvas opens on the Transition page ("On the Move", Figma 88mVt4Ef8ybK6SEk7FJpjb 4021:91139);
   Action-triggered opens on the Landing page */
function mdDefaultIdx(){const x=MD.settings.playback==='loop'?MD.items.find(i=>i.role==='transition'):MD.items.find(isLand);return x?MD.items.indexOf(x):0}
S.md.idx=mdDefaultIdx();
{const _p=ACT.mdPlayback;ACT.mdPlayback=function(){_p.apply(this,arguments);const m=S.md;if(m.tab!=='edit'&&!m.draft){m.idx=mdDefaultIdx();m.sel=null;render()}}}
/* Transition pages get the kiosk top bar too (Figma 4021:91139): light gradient, logo left, Language button right */
{const _s=mdStage;mdStage=function(it,o={}){let h=_s(it,o);if(it.role!=='transition'||isLand(it))return h;
  h=h.replace(/<div class="k-logo md-logo[^"]*" aria-label="Exhibition logo placeholder">[\s\S]*?<\/span><\/div>/,'');
  const logo=logoOn(MD.settings)&&secLogoUrl(MD.section)?`<img class="mdk-logo" src="${secLogoUrl(MD.section)||''}" alt="Exhibition logo">`:'<span></span>';
  return h.replace(/<\/div>\s*$/,`<div class="mdk-top light">${logo}${mdkLangDd(o.lang||'en')}</div></div>`)}}
/* ⋮ Duplicate: copy goes right below the original; a copy of the Landing page becomes Standard media (only one landing page) */
ACT.mdDup=function(id){const x=mdItemOf(id);if(!x)return;const i=MD.items.indexOf(x),c=clone(x);c.id=nid('m');
  ['en','zh'].forEach(k=>{if(c.title[k])c.title[k]+=k==='zh'?'（副本）':' (copy)'});if(!c.title.en)c.title.en=x.file+' (copy)';
  if(c.role==='landing')c.role='standard';MD.items.splice(i+1,0,c);S.md.more=null;S.md.idx=i+1;S.md.sel=c.id;mdTouch();
  toast(`${x.title.en||x.file} duplicated.`,()=>{const j=MD.items.indexOf(c);if(j>=0)MD.items.splice(j,1);S.md.idx=Math.min(S.md.idx,MD.items.length-1);S.md.sel=null;render()})};

/* "Save changes?" prompt while editing a page style: Save must save the PAGE STYLE (pgSave), not run the media-item
   save (mdSave), which left the style unsaved so it jumped back to the old values. Don't save clears the page editor too. */
{const _s=ACT.saveAndGo,_d=ACT.discardYes,pg=()=>S.modal?.level==='md'&&S.md.tab==='pages'&&S.md.pgRole&&S.md.draft;
  ACT.saveAndGo=function(){if(!pg())return _s.apply(this,arguments);const m=S.modal;S.modal=null;ACT.pgSave();Object.assign(S.md,{draft:null,orig:null,pgRole:null});m.next()};
  ACT.discardYes=function(){if(!pg())return _d.apply(this,arguments);const m=S.modal;S.modal=null;Object.assign(S.md,{draft:null,orig:null,pgRole:null});m.next()}}


/* Duration pill in the More menu: type the seconds; Enter or leaving the field saves (1-600 s) */
{const commit=(el,close)=>{const x=mdItemOf(el.dataset.mddur);if(!x)return;const v=Math.round(clamp(+el.value||x.secs||4,1,600));const ch=v!==x.secs;x.secs=v;el.value=v;if(ch){mdTouch();toast(`${x.title.en||x.file} shows for ${v} second${v===1?'':'s'}`)}if(close)S.md.more=null;render()};
  document.addEventListener('keydown',e=>{const el=e.target;if(!el.matches?.('[data-mddur]'))return;if(e.key==='Enter'){e.preventDefault();el.dataset.done='1';commit(el,true)}else if(e.key==='Escape'){e.preventDefault();el.dataset.done='1';S.md.more=null;render()}});
  document.addEventListener('change',e=>{const el=e.target;if(el.matches?.('[data-mddur]')&&!el.dataset.done&&el.isConnected){el.dataset.done='1';setTimeout(()=>commit(el,false),0)}});
  document.addEventListener('focusin',e=>{if(e.target.matches?.('[data-mddur]'))e.target.select()})}
