/* Interactive Map: Page styles tab (same pattern as Moving Display › Page styles).
   Tabs: Hotspots | Page styles. Page styles lists the map's page types:
   - Base map: hotspot colour (moved here from the Hotspots tab) and the visitor hint on the kiosk map.
   - Hotspot page: text alignment + Title / Description / Additional details text styles.
   Style lives in D.pages[role] and applies to every hotspot on every screen, including hotspots added later.
   The hotspot editor shows content only, with a note that points here. */
const IMPG_INFO={map:['Base map','The map visitors explore, with its hotspots'],hotspot:['Hotspot Panel','The panel that opens when a visitor taps a hotspot']};
const IMPG_ICON={map:'as-map',hotspot:'as-pin'};
const IMPG_KEYS=['fs','fc','tx','align'];
function imPages(){
  if(!D.pages){const sc=Object.values(D.screens||{})[0],h=sc?.hotspots?.[0]||sampleHotspots()[0];
    D.pages={map:{pin:sc?.settings?.pin||DEFAULT_PINS[1],hint:true},hotspot:Object.fromEntries(IMPG_KEYS.map(k=>[k,clone(h[k]??(k==='tx'?{}:'left'))]))}}
  return D.pages}
const imAllHs=()=>Object.values(D.screens||{}).flatMap(s=>s.hotspots||[]);
function imPgApplyH(h){const p=imPages().hotspot;IMPG_KEYS.forEach(k=>{if(p[k]!==undefined&&JSON.stringify(h[k])!==JSON.stringify(p[k]))h[k]=clone(p[k])})}
function imPgApplyAll(){const p=imPages();imAllHs().forEach(imPgApplyH);Object.values(D.screens||{}).forEach(s=>{if(s.settings)s.settings.pin=p.map.pin})}
const imPgDirty=()=>!!(S.imPg?.draft&&JSON.stringify(S.imPg.draft)!==S.imPg.orig);
const imPgUsed=r=>r==='map'?Object.keys(D.screens||{}).length:imAllHs().length;

/* every hotspot always follows the page style (new hotspots, edits) */
{const _r=render;render=function(){imPgApplyAll();/* in every section, so first opening the map never counts as an unsaved change */if(S.sec==='map'&&S.page==='editor'){const d=S.drawer;if(d?.draft){const b=JSON.stringify(d.draft);imPgApplyH(d.draft);if(!d.isNew&&JSON.stringify(d.draft)!==b&&b===d.orig)d.orig=JSON.stringify(d.draft)}}_r()}}

/* tabs */
{const _t=panelTabs;panelTabs=function(){const pg=S.panelTab==='pages',n=scr().hotspots.length,ed=S.panelTab==='edit'&&S.drawer,r=S.imPg?.role;
  const tabs=`<div class="ptabs" role="tablist" aria-label="Map panel"><button role="tab" aria-selected="${!pg}" class="${pg?'':'on'}" data-act="imPgLeave">Hotspot List <span class="cnt">${n}</span></button><button role="tab" aria-selected="${pg}" class="${pg?'on':''} ptab-tip" data-act="imPgOpen" data-ptip="Fonts, colours and alignment for every hotspot are set here, once for each page type." aria-description="Fonts, colours and alignment for every hotspot are set here, once for each page type.">Page styles</button></div>`;
  if(!pg)return _t().replace(/<div class="ptabs"[\s\S]*?<\/div>/,tabs);
  return tabs+(r?imCrumb([['Page styles','imPgBack'],['Edit '+IMPG_INFO[r][0].toLowerCase()]]):`<nav class="mcrumb md-crumb" aria-label="Breadcrumb"><h2 class="mc cur" aria-current="page">Page styles</h2></nav>`)}}

/* Hotspots tab: the hotspot colour now lives in Page styles › Base map */
{const _p=hotspotsPanel;hotspotsPanel=function(){if(S.panelTab==='pages')return imPagesPanel();
  return _p().replace(/<div class="hs-colour">[\s\S]*?aria-label="Hotspot colour hex code"><\/div><\/div>/,'')}}

function imPagesPanel(){const pg=S.imPg||{},r=pg.role,h=pg.draft;
  if(!r||!h){/* same as Moving Display: small vertical cards, two per row, image on top, page name below */
    const sc=scr(),hs=sc.hotspots[0]||imAllHs()[0],hsSrc=hs&&mediaSrc(hs.media);
    const thumb=k=>k==='map'?`<img src="${sc.map?.kind==='file'?sc.map.url:'ui-assets/map-base.png'}" alt="">`:hsSrc?`<img src="${hsSrc}" alt="">`:`<span class="pg-ph r-im-hotspot"><img src="ui-assets/as-pin.svg" alt=""></span>`;
    const card=k=>`<li><button class="pg-vcard" data-act="imPgPick" data-arg="${k}" title="Edit the ${IMPG_INFO[k][0]} style"><span class="pg-img">${thumb(k)}</span><span class="pg-vt"><b>${IMPG_INFO[k][0]}</b></span></button></li>`;
    return `${spOpen({cls:'im-list im-pages md-pages',tabs:panelTabs()})}<div class="me-scroll" data-keep="im-pages"><div class="me-body"><ul class="pg-grid">${['map','hotspot'].map(card).join('')}</ul></div></div></aside>`}
  let fields='';
  if(r==='map')fields=`${imPgMapGrp()}
    <section class="txgrp pg-grp" aria-label="Hotspots"><span class="txgrp-k">Hotspots</span>
      <div class="fcol"><span class="label">Hotspot colour</span><div class="hs-colour impg-pin">${hscPins(h.pin)}
        <div class="hexfield"><label class="hexsw" title="Pick a colour"><span class="swc" data-impgsw style="background:${h.pin}"></span><input type="color" data-impgpin value="${h.pin}" aria-label="Pick hotspot colour"></label><input class="hexin-t" data-impgpinhex value="${h.pin.toUpperCase()}" maxlength="7" spellcheck="false" aria-label="Hotspot colour hex code"></div></div>
      <span class="label pg-hint">Every hotspot on every screen uses this colour.</span></div></section>
    <section class="txgrp pg-grp" aria-label="Visitor hint"><span class="txgrp-k">Visitor hint</span>
      ${switchEl('impg-hint','data-impghint="1"',h.hint!==false,'Show a hint on the map')}
      ${h.hint!==false?`<div class="fcol impg-hint-f"><label class="label" for="impg-hint-text">Hint text</label>${(S.stageLang||'en')==='zh'?`<input class="inp" id="impg-hint-text" data-impghinttext lang="zh" maxlength="80" value="${esc(h.hintZh??IMPG_HINT.zh)}" placeholder="${esc(IMPG_HINT.zh)}">`:`<input class="inp" id="impg-hint-text" data-impghinttext maxlength="80" value="${esc(h.hintText??IMPG_HINT.en)}" placeholder="${esc(IMPG_HINT.en)}">`}<span class="label pg-hint">Shows on the map until a visitor taps a hotspot.</span></div>`:''}</section>`;
  else{const a=tx(h,'title').a;
    const tx3=k=>{const n=k==='title'?'Hotspot Title':TXG_N[k];return `<section class="txgrp pg-grp" aria-label="${n}"><span class="txgrp-k">${n}</span>${pgTextStyle(k,h).replace(/data-bind="fc\.(\w+)"/g,'data-impgfc="$1"')}</section>`};
    fields=`<section class="txgrp pg-grp" aria-label="Layout"><span class="txgrp-k">Layout</span><div class="fcol"><span class="label">Alignment</span><div class="tseg" role="group" aria-label="Text alignment, applies to all text">${['left','center','right'].map(v=>`<button class="${a===v?'on':''}" data-act="imPgAlign" data-arg="${v}" aria-pressed="${a===v}" aria-label="Align ${v}"><img src="ui-assets/text-align-${v}.svg" alt=""></button>`).join('')}</div></div></section>${tx3('title')}${tx3('desc')}${tx3('details')}`}
  const n=imPgUsed(r);
  return `${spOpen({cls:'im-list im-pages md-pages',tabs:panelTabs()})}
    <div class="me-scroll" data-keep="im-page-${r}"><div class="me-body"><div class="pg-ttl"><h3>${IMPG_INFO[r][0]}</h3>${klBtn('impg',S.stageLang||'en','imListLang')}</div>
      ${fields}</div></div>
    <div class="me-actions"><button class="btn cancel" data-act="imPgBack">Cancel</button><button class="btn primary" data-act="imPgSave" ${imPgDirty()?'':'disabled'}>Save page style</button></div>
  </aside>`}

/* canvas: preview the page being styled with the draft */
{const _c=canvasPanel;canvasPanel=function(){const pg=S.imPg;if(S.panelTab!=='pages'||!pg?.draft)return _c();const sc=scr();
  if(pg.role==='map'){const was=sc.settings.pin;sc.settings.pin=pg.draft.pin;try{return _c()}finally{sc.settings.pin=was}}
  const base=sc.hotspots[0]||imAllHs()[0];if(!base)return _c();
  const keep={d:S.drawer,t:S.panelTab};S.drawer={hid:base.id,isNew:false,draft:Object.assign(clone(base),clone(pg.draft)),orig:'',lang:'en'};S.panelTab='edit';
  try{return _c()}finally{S.drawer=keep.d;S.panelTab=keep.t}}}
/* kiosk: visitor hint follows Base map › Visitor hint */
const IMPG_HINT={en:'Tap a glowing point on the map to explore an artefact',zh:'点击地图上发光的点，探索文物'};
function imPgHintText(p,lang){const t=(p.hintText??'').trim();if(lang==='zh'&&(p.hintZh??'').trim())return p.hintZh.trim();return lang==='zh'&&(!t||t===IMPG_HINT.en)?IMPG_HINT.zh:(t||IMPG_HINT.en)}
{const _k=kscene;kscene=function(o){let h=_k(o);const p=S.panelTab==='pages'&&S.imPg?.role==='map'?S.imPg.draft:imPages().map;
  h=h.replace(/<div class="frost map-hint tap">[\s\S]*?<\/span><\/div>/,'');
  /* shown in the CMS canvas too (it used to be kiosk-preview only), hidden while a hotspot is open or being placed */
  if(p.hint===false||!scr().map||/map-hint drag/.test(h)||S.mode==='place')return h;
  return h.replace(/<\/div>\s*$/,`<div class="frost map-hint tap">${IMG('k-tap')}<span data-impghintlive>${esc(imPgHintText(p,o.lang))}</span></div></div>`)}}

/* hotspot editor: content only, styles come from Page styles › Hotspot page */
let IMPG_HIDE=false;
{const _t=pgTextStyle;pgTextStyle=function(k,h){return IMPG_HIDE?'':_t(k,h)}}
{const _e=mediaEditor;mediaEditor=function(){if(!S.drawer)return _e();IMPG_HIDE=true;let s;try{s=_e()}finally{IMPG_HIDE=false}
  s=s.replace(/<div class="fcol"><span class="label">Panel Alignment<\/span><div class="aln">[\s\S]*?<\/div><\/div>/,'');
  return s}}/* the "styles come from Page styles" hint is now a tooltip on the Page styles tab */

/* leaving a page style with changes asks first (same "Save changes?" prompt) */
const imPgGuard=next=>{if(S.panelTab==='pages'&&imPgDirty()){S.modal={kind:'discard',msg:'This page style has changes you haven\'t saved. Save them before you leave?',next,level:'impg'};render();return true}return false};
{const _s=ACT.saveAndGo,_d=ACT.discardYes;
  ACT.saveAndGo=function(){if(S.modal?.level!=='impg')return _s.apply(this,arguments);const m=S.modal;S.modal=null;ACT.imPgSave(true);S.imPg={};m.next()};
  ACT.discardYes=function(){if(S.modal?.level!=='impg')return _d.apply(this,arguments);const m=S.modal;S.modal=null;S.imPg={};m.next()}}
{const _o=ACT.openHotspot;ACT.openHotspot=function(...a){if(imPgGuard(()=>{S.imPg={};S.panelTab='list';_o.apply(this,a)}))return;if(S.panelTab==='pages'){S.imPg={};S.panelTab='list'}return _o.apply(this,a)}}
Object.assign(ACT,{
  imPgOpen(){if(S.panelTab==='pages'){if(!imPgGuard(()=>{S.imPg={};render()})){S.imPg={};render()}return}
    const go=()=>{S.drawer=null;S.fsOpen=null;S.mode=null;S.popover=null;S.panelTab='pages';S.imPg={};render()};if(drawerDirty())guard(go);else go()},
  imPgOpenRole(r){const go=()=>{S.drawer=null;S.panelTab='pages';S.imPg={};ACT.imPgPick(r)};if(drawerDirty())guard(go);else go()},
  imPgLeave(){const go=()=>{S.imPg={};S.panelTab='list';render()};if(S.panelTab!=='pages'){ACT.panelTab('list');return}if(!imPgGuard(go))go()},
  imPgBack(){const go=()=>{S.imPg={};render()};if(!imPgGuard(go))go()},
  imPgPick(r){const p=imPages()[r];S.imPg={role:r,draft:clone(p),orig:JSON.stringify(p)};S.fsOpen=null;render()},
  imPgAlign(v){const d=S.imPg?.draft;if(!d)return;d.tx=d.tx||{};['title','desc','details'].forEach(k=>d.tx[k]={...tx(d,k),a:v});d.align=v;render()},
  imPgSave(quiet){const pg=S.imPg;if(!pg?.draft)return;D.pages[pg.role]=clone(pg.draft);imPgApplyAll();pg.orig=JSON.stringify(pg.draft);touch();
    const n=imPgUsed(pg.role);toast(`${IMPG_INFO[pg.role][0]} style saved${pg.role==='map'?'':n?` and applied to ${n} hotspot${n===1?'':'s'}`:''}.`);render()}});
/* page style inputs: text colours, hotspot colour, hint switch */
{const btn=()=>{const b=document.querySelector('[data-act="imPgSave"]');if(b)b.disabled=!imPgDirty()};
  const pin=v=>{const d=S.imPg.draft;d.pin=v;document.querySelectorAll('[data-impgsw]').forEach(x=>x.style.background=v);document.querySelectorAll('[data-impgdot]').forEach(x=>{x.style.setProperty('--pin',v);x.parentElement.style.setProperty('--pin',v)});
    const c=document.querySelector('[data-impgpin]');if(c&&c.value!==v.toLowerCase())c.value=v.toLowerCase();document.querySelectorAll('.canvas .hs-css').forEach(x=>x.style.setProperty('--pin',v))};
  document.addEventListener('input',e=>{const el=e.target,d=S.imPg?.draft;if(!d||S.panelTab!=='pages')return;
    if(el.dataset.impgfc){const k=el.dataset.impgfc;d.fc[k]=el.value;const s=document.querySelector(`[data-hex="${k}"]`);if(s)s.textContent=el.value.toUpperCase();const w=document.querySelector(`[data-sw="${k}"]`);if(w)w.style.background=el.value;e.stopImmediatePropagation();btn();return}
    if('impgpin' in el.dataset){pin(el.value);const hx=document.querySelector('[data-impgpinhex]');if(hx)hx.value=el.value.toUpperCase();e.stopImmediatePropagation();btn();return}
    if('impghinttext' in el.dataset){const zl=(S.stageLang||'en')==='zh';if(zl)d.hintZh=el.value;else d.hintText=el.value;document.querySelectorAll('[data-impghintlive]').forEach(x=>x.textContent=imPgHintText(d,zl?'zh':'en'));e.stopImmediatePropagation();btn();return}
    if('impgpinhex' in el.dataset){const v=el.value.trim();if(/^#[0-9a-f]{6}$/i.test(v))pin(v.toUpperCase());e.stopImmediatePropagation();btn();return}},true);
  document.addEventListener('change',e=>{const el=e.target,d=S.imPg?.draft;if(!d||S.panelTab!=='pages')return;
    if(el.dataset.impgfc||'impgpin' in el.dataset||'impgpinhex' in el.dataset){e.stopImmediatePropagation();imPgRefreshCanvas();return}
    if(el.dataset.impghint){d.hint=el.checked;e.stopImmediatePropagation();render()}},true)}
/* leaving the map editor resets the Page styles tab */
{const _r=render;render=function(){if(S.sec!=='map'&&S.panelTab==='pages'){S.panelTab='list';S.imPg={}}_r()}}

/* View Details › Image fit: "Fill the screen" now covers the whole kiosk screen (it used to fill the same inset box
   as "Show whole image", so the two looked identical). Title and caption sit on top with a soft shade. */
{const _v=vdInner;vdInner=function(h,lang){const s=_v(h,lang);if(h.type!=='image')return s;/* View Details images always fill the screen */
  const m=s.match(/<div style="position:absolute;inset:[^"]*;display:grid;place-items:center">([\s\S]*?)<\/div>/);if(!m)return s;
  return `<div class="vd-fill">${m[1]}</div><div class="vd-fill-shade"></div>`+s.replace(m[0],'')}}

/* View Details panel: no "Back to Edit hotspot" row at the top; the footer is the Back to Hotspot Preview row
   (Figma IM/Row/Back to Hotspot 9459:59939, title only, mirrors the Edit Hotspot Details entry). Edits are kept. */
/* Full View footer: one page button back to the Hotspot Panel, same teal .pg-btn as the panel's ‹ Hotspot List, full width (a half slot cuts the label off) */
function vdBackRow(){return `<nav class="pg-nav one" aria-label="Pages"><button type="button" class="pg-btn prev" data-act="vdBack" aria-label="Previous page: Hotspot Panel"><img src="ui-assets/chevron-right-white-16.svg" alt="" aria-hidden="true"><span>Hotspot Panel</span></button></nav>`}
{const _vv=vdView;vdView=function(){let h=_vv();if(!S.vd)return h;const hh=S.drawer?.draft,name=esc(hh?.name||hh?.title?.en||'Untitled hotspot');
  h=h.replace(/<button class="row vd-back" data-act="vdBack">[\s\S]*?<\/button>/,'').replace('<div class="pg-ttl"><h3>','<div class="pg-ttl hs-ttl"><h3>');
  return h.replace(/<button class="btn" data-act="vdCancel">Cancel<\/button><button class="btn primary" data-act="vdSave"[^>]*>Save<\/button>/,vdBackRow(name))}}
/* base-map canvas (stage) shows the visitor hint too, except while a hotspot is being placed */
{const _st=stage;stage=function(){const h=_st(),p=S.panelTab==='pages'&&S.imPg?.role==='map'?S.imPg.draft:imPages().map;
  if(p.hint===false||!scr().map||S.mode||S.popover)return h;
  return h.replace('<div class="lang-dd kl kl-k k-lang',`<div class="frost map-hint tap">${IMG('k-tap')}<span data-impghintlive>${esc(imPgHintText(p,S.stageLang||'en'))}</span></div><div class="lang-dd kl kl-k k-lang`)}}

/* Interactive Map › Screen settings: same modal as Moving Display / gallery templates (.modal.cust rows).
   Reuses the Moving Display field bindings (data-mdc*, mdcSet) on S.modal.draft. Logo placement moves the kiosk logo;
   the language button moves to the opposite side. */
function imCustomiseModal(m){const d=m.draft,place=d.logoPlace||'Bottom right';
  const seg=(k,opts)=>`<div class="seg sm">${opts.map(o=>`<button class="${(d[k]||opts[0])===o?'on':''}" data-act="mdcSet" data-arg="${k}|${o}">${o}</button>`).join('')}</div>`;
  return `<div class="scrim"><div class="modal cust" role="dialog" aria-modal="true" aria-label="Screen settings">
    <div class="m-head"><div class="r"><h2 class="cust-title">Screen settings ${tplTag('Interactive Map','#8b5cf6')}</h2><button class="xbtn" data-act="closeModal" aria-label="Close">${IMG('x-16')}</button></div></div>
    <div class="cust-box">
      <div class="cust-fields">
        <div class="cf"><span class="label">Screen ID</span><input class="field-in sm" data-mdc="screenId" value="${esc(d.screenId||'')}" aria-label="Screen ID"></div>
        <div class="cf"><span class="label">Orientation</span>${seg('orientation',['Landscape','Portrait'])}</div>
        <div class="cf"><span class="label">Background</span><div class="bg-merge"><div class="hexfield"><label class="hexsw"><span class="swc" data-mdcsw style="background:${d.bgColour}"></span><input type="color" data-mdccol value="${d.bgColour.toLowerCase()}" aria-label="Background colour"></label><input class="hexin-t" data-mdchex value="${esc(d.bgColour)}" maxlength="7" aria-label="Background hex code"></div><span class="bg-or">or</span>${upBtn({act:'pickFile',arg:'f-bg',label:d.bg?esc(d.bg):'Upload image'})}<input type="file" id="f-bg" data-file="bg" accept="image/*" hidden></div></div>
        <div class="cf"><span class="label">Show Exhibition Logo</span>${switchEl('imc-logo','data-mdcb="showLogo"',d.showLogo!==false,'')}</div>
        <div class="cf"><span class="label">Exhibition Logo Placement</span><div class="tseg lp-seg" role="group" aria-label="Exhibition logo placement">${[['Top left',4,5],['Top right',14,5],['Bottom left',4,13],['Bottom right',14,13]].map(([o,x,y])=>`<button class="${place===o?'on':''}" data-act="mdcSet" data-arg="logoPlace|${o}" aria-pressed="${place===o}" aria-label="${o}" title="${o}" ${d.showLogo===false?'disabled':''}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="${x}" y="${y}" width="6" height="6" rx="1.2" fill="currentColor"/></svg></button>`).join('')}</div></div>
        ${sessionFields(d,30)}
      </div>
    </div>
    <div class="m-foot"><button class="btn primary" data-act="imcSave">Done</button></div>
  </div></div>`}
{const _o=ACT.openSettings;ACT.openSettings=function(){if(S.sec!=='map')return _o.apply(this,arguments);
  const d=clone(curSettings());d.bgColour=d.bgColour||'#0A0D12';d.logoPlace=d.logoPlace||'Bottom right';d.timer=Math.min(90,Math.max(1,d.timer??30));
  S.modal={kind:'imCustomise',draft:d};render()};
  ACT.imcSave=function(){scr().settings=S.modal.draft;S.modal=null;touch();toast('Screen settings saved.');render()};
  const _m=modal;modal=function(){const m=S.modal;return m?.kind==='imCustomise'?imCustomiseModal(m):_m()};
  document.addEventListener('input',e=>{if(S.modal?.kind==='imCustomise'&&!e.target.dataset?.tosec&&mdcInput(e.target))e.stopImmediatePropagation()},true)}
/* kiosk: logo corner from Screen settings; the language button takes the opposite side */
{const _k2=kscene;kscene=function(o){const h=_k2(o),p=(scr().settings?.logoPlace||'Bottom right').toLowerCase().replace(' ','-');
  return h.replace('<div class="kscene"','<div class="kscene lp-'+p+'"')}}

/* Section details › Exhibition Logo image: read-only. The logo is set once on the exhibition
   (Add / Edit Exhibition) and every section uses it; it can't be changed or removed here. */
const exhLogo=()=>{if(!exhHasLogo())return null;const x=exhRec();return {name:x?.logo&&x.ax?'Exhibition logo':'nhb-logo.png',url:x?.logo||NHB_LOGO}};
/* shared read-only logo card (Component sheet › Logo preview card) */
function logoCard(o){return `<div class="logo-card ro"><span class="lc-img"><img src="${o.url}" alt="${esc(o.alt||'Exhibition logo')}"></span><span class="lc-t"><b title="${esc(o.name)}">${esc(o.name)}</b><span>${o.sub||'From the exhibition. Change it in Edit Exhibition.'}</span></span></div>`}
{const _m2=modal;modal=function(){let h=_m2();const m=S.modal;if(m?.kind!=='secDetails'||!m.draft)return h;const d=m.draft,ex=exhLogo();d.logo=ex?ex.name:null;d.logoUrl=ex?ex.url:null;
  return h.replace(/<button type="button" class="up-dz sm[^"]*" data-act="sdPick" data-arg="logo"[\s\S]*?<\/button>/,ex?logoCard(ex):logoNone())}}
function logoNone(){return `<div class="logo-card ro none"><span class="lc-img">${IMG('ax-img-12')}</span><span class="lc-t"><b>No logo uploaded</b><span>The logo is turned off on every screen. Add one in Edit Exhibition.</span></span></div>`}
/* the old Media type row is gone; drop its group when nothing (e.g. the language banner) is left in it */
{const _me3=mediaEditor;mediaEditor=function(){return _me3.apply(this,arguments).replace(/<div class="fgrp">\s*<\/div>/,'')}}
/* Page styles edits don't rebuild the side panel: update the control in place and redraw only the preview canvas */
function imPgRefreshCanvas(){const c=document.querySelector('.work>section.panel');if(!c)return render();const t=document.createElement('div');t.innerHTML=canvasPanel();const n=t.firstElementChild;if(n)c.replaceWith(n);
  const b=document.querySelector('[data-act="imPgSave"]');if(b)b.disabled=!imPgDirty()}
ACT.imPgAlign=function(v){const d=S.imPg?.draft;if(!d)return;d.tx=d.tx||{};['title','desc','details'].forEach(k=>d.tx[k]={...tx(d,k),a:v});d.align=v;
  document.querySelectorAll('[data-act="imPgAlign"]').forEach(x=>{const on=x.dataset.arg===v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});imPgRefreshCanvas()};

/* Map hotspots = Figma "Map Hotspot" (MDEX CMS 9612:61328), recoloured with the hotspot colour (--pin).
   Default: white halo + white orb with a colour ring and a grey pin. Selected/open: soft halo + colour orb, white ring, white pin. */
let HSV_N=0;
function marker(color,sel){const id='hsv'+(++HSV_N),c1='var(--pin)',c2='color-mix(in srgb,var(--pin) 80%,#000)';
  const pinPath=(dx,dy)=>`<path transform="translate(${dx} ${dy})" fill-rule="evenodd" clip-rule="evenodd" d="M31.2422 26.2266C29.0855 26.2266 27.3411 27.9709 27.3411 30.1276C27.3411 31.7996 28.6152 33.9267 29.7071 35.4426C30.4789 36.5141 32.0055 36.5141 32.7773 35.4426C33.8692 33.9267 35.1432 31.7996 35.1432 30.1276C35.1432 27.9709 33.3989 26.2266 31.2422 26.2266ZM31.2422 31.5208C31.6117 31.5208 31.9661 31.374 32.2274 31.1128C32.4886 30.8515 32.6354 30.4971 32.6354 30.1276C32.6354 29.7581 32.4886 29.4037 32.2274 29.1424C31.9661 28.8812 31.6117 28.7344 31.2422 28.7344C30.8727 28.7344 30.5183 28.8812 30.257 29.1424C29.9957 29.4037 29.849 29.7581 29.849 30.1276C29.849 30.4971 29.9957 30.8515 30.257 31.1128C30.5183 31.374 30.8727 31.5208 31.2422 31.5208Z"`;
  const defs=`<defs><filter id="${id}f" x="0" y="0" width="62.4" height="62.4" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.786"/><feColorMatrix values="0 0 0 0 0.616 0 0 0 0 0.706 0 0 0 0 0.941 0 0 0 0.4 0"/><feBlend in="SourceGraphic"/></filter>
    <radialGradient id="${id}g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(31.2083 31.2083) scale(${sel?16.1615:13.375})"><stop style="stop-color:${c1}"/><stop offset="1" style="stop-color:${c2}"/></radialGradient></defs>`;
  const body=sel
    ?`<circle cx="31.2083" cy="31.2083" r="27.8646" fill="#fff" fill-opacity=".42"/><circle cx="31.2083" cy="31.2083" r="27.3073" stroke="#fff" stroke-opacity=".8" stroke-width="1.11458"/>
      <g filter="url(#${id}f)"><rect x="15.0469" y="15.0469" width="32.3229" height="32.3229" rx="16.1615" fill="url(#${id}g)"/><rect x="15.8828" y="15.8828" width="30.651" height="30.651" rx="15.3255" stroke="#fff" stroke-width="1.67188"/></g>${pinPath(.164,.164)} fill="#fff"/>`
    :`<circle cx="31.2083" cy="31.2083" r="22.2917" fill="#fff" fill-opacity=".67" stroke="#fff" stroke-width="1.11458"/>
      <g filter="url(#${id}f)"><circle cx="31.2083" cy="31.2083" r="13.375" fill="#fff"/><circle cx="31.2083" cy="31.2083" r="12.539" stroke="url(#${id}g)" stroke-width="1.67188"/></g>${pinPath(0,0)} fill="#535353"/>`;
  return `<span class="hs-css hsv ${sel?'sel':''}" style="--pin:${color}"><svg viewBox="0 0 62.4167 62.4167" fill="none" aria-hidden="true">${defs}${body}</svg></span>`}

/* base-map canvas: the language button works when not placing a hotspot (previews the canvas text in EN / 中文) */
/* (base-map canvas language button = langDd(), js/27-lang-button.js) */

/* Hotspots list header = Media Sequence header: "Hotspots" title line with the Language button on the right; no help line.
   The language previews the canvas (EN / 中文) and is the language a hotspot opens in. */
{const _hp2=hotspotsPanel;hotspotsPanel=function(){let h=_hp2();if(S.panelTab==='pages')return h;
  h=h.replace(/<div class="rail-head"><span class="label">Tap a hotspot here or on the map to edit it<\/span><\/div>/,'');
  return h.replace('<nav class="mcrumb md-crumb" aria-label="Breadcrumb"><h2 class="mc cur" aria-current="page">Hotspots</h2></nav>',
    `<nav class="mcrumb md-crumb md-crumb-row" aria-label="Breadcrumb"><h2 class="mc cur" aria-current="page">Hotspot List</h2>${klBtn('imlist',S.stageLang||'en','imListLang')}</nav>`)}}
ACT.imListLang=function(k){S.stageLang=k;S.klOpen=null;render()};
{const _oh=ACT.openHotspot;ACT.openHotspot=function(){const r=_oh.apply(this,arguments);if(S.drawer&&S.stageLang&&S.drawer.lang!==S.stageLang&&!S.drawer._langSet){S.drawer.lang=S.stageLang;S.drawer._langSet=true;render()}return r}}

/* Hotspot editor canvas: press, hold and drag the selected hotspot to move it (like the pins on the base map).
   Positions are % of the map layer, so the 125% zoom/pan in edit mode is taken into account. Back saves it. */
{let dr=null,justDragged=false;
  const selPin=t=>{const b=t.closest?.('.stage-scene .kscene .kpin');return b&&S.drawer&&b.dataset.arg===(S.drawer.hid||S.drawer.draft.id)?b:null};
  document.addEventListener('pointerdown',e=>{if(e.button!==0||S.pan)return;const b=selPin(e.target);if(!b)return;const map=b.closest('.k-map');if(!map)return;
    dr={b,map,x0:e.clientX,y0:e.clientY,on:false,id:e.pointerId};b.setPointerCapture?.(e.pointerId);e.preventDefault()},true);
  document.addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;
    if(!dr.on){if(Math.hypot(e.clientX-dr.x0,e.clientY-dr.y0)<4)return;dr.on=true;dr.b.classList.add('dragging')}
    const r=dr.map.getBoundingClientRect(),x=+clamp((e.clientX-r.left)/r.width*100,1,99).toFixed(1),y=+clamp((e.clientY-r.top)/r.height*100,1,99).toFixed(1);
    dr.b.style.left=x+'%';dr.b.style.top=y+'%';dr.x=x;dr.y=y},true);
  const end=e=>{if(!dr||e.pointerId!==dr.id)return;const d=dr;dr=null;d.b.classList.remove('dragging');if(!d.on)return;
    justDragged=true;setTimeout(()=>justDragged=false,0);S.drawer.draft.x=d.x;S.drawer.draft.y=d.y;render()};
  document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
  document.addEventListener('click',e=>{if(justDragged&&e.target.closest?.('.kpin')){e.stopImmediatePropagation();e.preventDefault()}},true)}

/* Hotspot page map: opening a hotspot starts from the original full-canvas map, then zooms in around the
   pinpointed hotspot as the panel slides out. Plays once per open; later re-renders (typing, dragging) keep the zoom. */
{const last={cms:null,pv:null};
  const FULL='left:0;top:0;width:calc(var(--u) * 1070);height:calc(var(--u) * 601.875);right:auto;bottom:auto';
  const _r=render;render=function(){_r();
    const seen={cms:false,pv:false};
    document.querySelectorAll('[data-kmap][data-zkey]').forEach(m=>{const k=m.dataset.zkey,ctx=k.split(':')[0];seen[ctx]=true;
      if(last[ctx]===k){const kd=m.closest('[data-kscene]')?.querySelector(':scope>.kd');if(kd)kd.style.animation='none';return}/* same hotspot: don't replay the panel slide-in */last[ctx]=k;
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      const target=m.getAttribute('style');m.style.transition='none';m.setAttribute('style',FULL+';transition:none');
      void m.offsetWidth;
      requestAnimationFrame(()=>{m.setAttribute('style',target+';transition:left .55s cubic-bezier(.4,0,.2,1),top .55s cubic-bezier(.4,0,.2,1),width .55s cubic-bezier(.4,0,.2,1),height .55s cubic-bezier(.4,0,.2,1)');
        setTimeout(()=>{if(m.isConnected)m.setAttribute('style',target)},600)})});
    for(const c in seen)if(!seen[c])last[c]=null}}

/* Map canvas zoom (base map): slow and centred. The view eases between zoom levels over ~0.5s and keeps the
   same point in the middle, instead of jumping and growing from the top-left. Zoomed in, the hand tool pans. */
{let zA=0;const ease=t=>1-Math.pow(1-t,3),DUR=500;
  const _z=ACT.zoom;ACT.zoom=function(a){
    const st=document.querySelector('.work>.pc-shell>.stage'),inn=st?.querySelector('.stage-in');
    if(!st||!inn||S.sec!=='map'||matchMedia('(prefers-reduced-motion: reduce)').matches)return _z.apply(this,arguments);
    const from=S.zoom,to=clamp(from+(+a),50,200);if(to===from)return;
    const W=inn.offsetWidth,H=inn.offsetHeight,cx=(st.scrollLeft+st.clientWidth/2)/W,cy=(st.scrollTop+st.clientHeight/2)/H;
    S.zoom=to;if(to<=100){S.pan=false;S.panOff.map=null}
    render();
    const st2=document.querySelector('.work>.pc-shell>.stage'),in2=st2?.querySelector('.stage-in');if(!in2)return;
    const vw=st2.clientWidth,vh=st2.clientHeight,t0=performance.now();cancelAnimationFrame(zA);
    const step=now=>{if(!in2.isConnected)return;const k=Math.min(1,(now-t0)/DUR),z=from+(to-from)*ease(k);in2.style.width=z+'%';
      st2.scrollLeft=cx*in2.offsetWidth-vw/2;st2.scrollTop=cy*in2.offsetHeight-vh/2;
      if(k<1)zA=requestAnimationFrame(step);else{in2.style.width=to+'%';S.panOff.map=to>100?{x:st2.scrollLeft,y:st2.scrollTop}:null}};
    step(t0)}}

/* Hotspot page: press and drag the map (anywhere but a hotspot) to move it around, like visitors do on the kiosk.
   Works with or without the Pan tool. When zoomed in with Pan on, the zoom pan moves the whole view instead. */
{let mp=null,moved=false;
  document.addEventListener('pointerdown',e=>{if(e.button!==0)return;const km=e.target.closest?.('.stage-scene [data-kmap]');
    if(!km||e.target.closest('.kpin')||!S.drawer)return;if(S.pan&&ccZoomNow()>100)return;
    const sc=km.closest('[data-kscene]').getBoundingClientRect();
    mp={el:km,x0:e.clientX,y0:e.clientY,k:1070/sc.width,start:{...(S.cmsPan||{x:0,y:0})},id:e.pointerId,on:false};km.setPointerCapture?.(e.pointerId);e.preventDefault()},true);
  document.addEventListener('pointermove',e=>{if(!mp||e.pointerId!==mp.id)return;const dx=(e.clientX-mp.x0)*mp.k,dy=(e.clientY-mp.y0)*mp.k;
    if(!mp.on&&Math.hypot(dx,dy)<3)return;mp.on=true;mp.el.classList.add('panning');
    mp.el.style.transition='none';mp.el.style.transform=`translate(calc(var(--u) * ${dx}),calc(var(--u) * ${dy}))`;mp.dx=dx;mp.dy=dy},true);
  const end=e=>{if(!mp||e.pointerId!==mp.id)return;const p=mp;mp=null;p.el.classList.remove('panning');
    if(!p.on){p.el.style.transform='';return}
    moved=true;setTimeout(()=>moved=false,0);
    const h=S.drawer?.draft;if(!h){render();return}const W=1337.5,H=752.344,bx=757.9-h.x/100*W,by=300.94-h.y/100*H;
    const l0=clamp(bx+p.start.x,1070-W,0),t0=clamp(by+p.start.y,601.875-H,0);/* start from where the map actually sits */
    const left=clamp(l0+(p.dx||0),1070-W,0),top=clamp(t0+(p.dy||0),601.875-H,0);
    S.cmsPan={x:left-bx,y:top-by};S.cmsPanFor=h.id;render()};
  document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
  document.addEventListener('click',e=>{if(moved&&e.target.closest?.('.stage-scene')){e.stopImmediatePropagation();e.preventDefault()}},true)}

/* Panel Preview off: play the open transition in reverse before swapping to the base map —
   the panel slides back out to the left while the map eases from the hotspot zoom back to the full canvas. */
document.addEventListener('change',e=>{const el=e.target;if(el.id!=='f-pp'||el.checked||!S.drawer)return;
  const ks=document.querySelector('.stage-scene>.kscene');if(!ks||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  e.stopImmediatePropagation();S.drawer.draft.panelPreview=false;ppSlideOut(ks);
  const sv=document.querySelector('[data-act="saveDrawer"]');if(sv)sv.disabled=!drawerDirty();
  setTimeout(()=>{if(S.drawer&&!S.drawer.draft.panelPreview)render()},580)},true);
function ppSlideOut(ks){
  const ease='cubic-bezier(.4,0,.2,1)',kd=ks.querySelector(':scope>.kd'),km=ks.querySelector(':scope>[data-kmap]');
  if(kd){kd.style.animation='none';kd.style.transition=`transform .5s ${ease}`;void kd.offsetWidth;kd.style.transform='translateX(-100%)'}
  if(km){km.style.transition=['left','top','width','height'].map(p=>`${p} .55s ${ease}`).join(',');void km.offsetWidth;
    Object.assign(km.style,{left:'0',top:'0',width:'calc(var(--u) * 1070)',height:'calc(var(--u) * 601.875)'})}
  ks.querySelectorAll(':scope>.map-hint').forEach(h=>{h.style.transition='opacity .3s';h.style.opacity='0'})}

/* The panel's X in the canvas preview closes the hotspot with the same slide-out + zoom-out as Panel Preview off. */
document.addEventListener('click',e=>{const b=e.target.closest?.('.stage-scene .kd-close[data-act="closeDrawer"]');if(!b||!S.drawer)return;
  e.stopImmediatePropagation();e.preventDefault();
  guard(()=>{const close=()=>{S.drawer=null;S.fsOpen=null;S.panelTab='list';render()};
    const ks=document.querySelector('.stage-scene>.kscene');
    if(!ks||!ks.querySelector(':scope>.kd')||matchMedia('(prefers-reduced-motion: reduce)').matches){close();return}
    ppSlideOut(ks);document.body.style.pointerEvents='none';
    setTimeout(()=>{document.body.style.pointerEvents='';close()},580)})},true);

/* Hotspot colour preview: the real map hotspot graphics (default + selected) on a tile, recoloured live as the colour changes.
   marker()'s own --pin is stripped so both inherit the tile's --pin, which the colour inputs update. */
function hscPins(pin){return `<div class="hsc-pins" data-impgdot style="--pin:${pin}">${[[false,'Default'],[true,'Selected']].map(([s,l])=>`<div class="hsc-pv"><span class="hsc-prev">${marker(pin,s).replace(/ style="--pin:[^"]*"/,'')}</span><span class="hsc-cap">${l}</span></div>`).join('')}</div>`}

/* Base map › Map image: the uploaded map as an Uploader Square; the remove ✕ shows on hover / focus (Undo in the toast).
   With no map, a drop zone that opens the shared Upload Base Map modal. */
function imPgMapGrp(){const m=scr().map;
  const name=m?(m.name||(MAP_LIB.find(x=>x.v===m.variant)||MAP_LIB[0]).file):'';
  const body=m?`<div class="am-done">${uploadSquare({name,kind:'image',...(m.kind==='file'?{img:m.url}:{html:MAPS[m.variant]})},['imPgMapRemove'])}</div>`
    :upDrop({drop:'map',act:'openUpload',text:'Choose your map<br>or drag and drop',formats:'JPG / PNG',cls:'impg-dz'});
  return `<section class="txgrp pg-grp impg-map" aria-label="Map image"><span class="txgrp-k">Map image</span>${body}<span class="label pg-hint">1920 × 1080 recommended (landscape), JPG or PNG up to 50MB.</span></section>`}
ACT.imPgMapRemove=function(){const sc=scr(),was=sc.map;if(!was)return;sc.map=null;touch();toast('Base map removed.',()=>{sc.map=was;touch()})};

/* Side panel scroll lock: pressing anything in an editor side panel (Hotspot List / Hotspot Panel / Full View page buttons,
   list rows, tabs, breadcrumbs) never moves the page. The window scroll is held where it was while the click re-renders,
   focuses fields or animates, then released. */
let spLock=null;
function spHold(y){spLock={y,until:performance.now()+700};const tick=()=>{if(!spLock)return;if(Math.abs(scrollY-spLock.y)>0.5)scrollTo(scrollX,spLock.y);if(performance.now()<spLock.until)requestAnimationFrame(tick);else spLock=null};tick()}
document.addEventListener('pointerdown',e=>{if(e.target.closest?.('.work>aside'))spHold(scrollY)},true);
document.addEventListener('click',e=>{if(e.target.closest?.('.work>aside')){const y=spLock?spLock.y:scrollY;spHold(y);queueMicrotask(()=>{if(Math.abs(scrollY-y)>0.5)scrollTo(scrollX,y)})}},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('.work>aside button'))spHold(scrollY)},true);
['wheel','touchmove'].forEach(t=>addEventListener(t,()=>{spLock=null},{passive:true,capture:true}));

/* 3D canvas: the model keeps the angle and zoom you dragged it to when the page re-renders (typing in the panel etc.) */
{const _r=render;render=function(){const m=document.querySelector('.l3-stage model-viewer.mv'),o=m&&m.loaded&&m.getCameraOrbit?.()&&m.getCameraOrbit().radius>0?m.getCameraOrbit():null,src=m?.getAttribute('src');
  const r=_r.apply(this,arguments);
  const n=document.querySelector('.l3-stage model-viewer.mv');if(o&&n&&n.getAttribute('src')===src){n.setAttribute('camera-orbit',`${o.theta}rad ${o.phi}rad ${o.radius}m`);n.jumpCameraToGoal?.()}
  return r}}

/* View Details ⇄ Full View: a simple fade out / fade in between the two pages (View Transitions API, whole page cross-fade).
   Off for reduced motion / older browsers. A click mid-fade just skips to the new page. */
{const go=fn=>function(){const a=arguments,self=this;
    if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return fn.apply(self,a);
    const t=document.startViewTransition(()=>fn.apply(self,a));
    t.ready.catch(()=>{});t.updateCallbackDone?.catch(()=>{});t.finished.catch(()=>{})};
  const _back=ACT.vdBack;
  ACT.openVD=go(ACT.openVD);ACT.vdBack=go(_back);ACT.l3vdBack=go(ACT.l3vdBack);
  ACT.vdToList=function(){_back();S.panelTab='list';S.drawer=null;render()}}

/* Edit info hotspot modal (built in js/05; modal() is defined in js/06, so the hook lives here) */
{const _m=modal;modal=function(){return S.modal&&S.modal.kind==='ihEdit'?ihEditModal():_m()}}
