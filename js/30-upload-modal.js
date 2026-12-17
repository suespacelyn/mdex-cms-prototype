/* ===== Upload modal: ONE component for every "upload a file" step in the CMS =====
   Figma: Upload Media 9679:65476 (layout) · Uploader Square 8493:47998 (Uploaded state 8493:812).
   Layout: title · Save · ✕, a sub line, then two cards: 1 From your computer (drop zone) · or · 2 From Media Library
   (button opens the floating .am-libpop list). Once a file is chosen the cards are replaced by the Uploader Square:
   thumbnail (or media icon), dark ✕ top right, white bar with file name + format tag.

   uploadModal(o)    full modal (scrim + .am-modal)          — Moving Display Upload Media, Interactive Map Upload Base Map
   uploadSection(o)  the same body without the modal shell   — Gallery templates edit drawer
     o.title, o.sub, o.label (aria), o.save:[act,arg], o.close:[act,arg]
     o.pick   chosen file {name, ext, img | html, kind:'image'|'video'|'audio', replace:[act,arg]}  (null = show the two cards)
     o.remove [act,arg] for the ✕ on the square
     o.dz     {drop, act, arg, formats, help}               drop zone (card 1)
     o.lib    {act, arg, open, label, help, pop}            Media Library (card 2); pop = libPop(...)
     o.input  hidden <input type=file>,  o.info  footer note,  o.extra  extra html after the note
   libPop(o)  the floating Media Library list
     {just, blurb, q, filters:{cur,act,list:[[key,label]]}, rows:[{key,file,kind,meta,on}], selAct, cancelAct, addAct, total, empty,
      allAct, count}   allAct shows Select all (lists where several can be picked), count = how many are picked across every filter
   With a file chosen the modal hugs its content (width fit-content).
   Every upload step must call these — never hand-build an upload modal. */
/* ===== Uploader drop zone: ONE look for every "choose or drop a file" area (Figma Uploader Square, Hover state 8489:802) =====
   Pale teal fill #edf7f8, 1.5px dashed teal-800 #226672, 16px radius, soft teal shadow; white 48px round badge with the
   teal upload icon; 12px semibold teal text; 11px medium grey format hint. Drag-over (.over) deepens the fill.
   upDrop({drop, act, arg, text, formats, cls, attrs, extra})  the square / full-width drop zone
   upBtn({act, arg, label, cls, attrs})                        compact one-line version for small form fields ("Upload image")
   upIco(size)                                                 the badge alone (for large empty states, e.g. the canvas drop area)
   Every uploader must use these — never hand-build a drop zone or restyle one locally (size/position only). */
const upIco=(lg)=>`<span class="up-dz-ic${lg?' lg':''}" aria-hidden="true"><img src="ui-assets/upload-24-teal.svg" alt=""></span>`;
function upDrop(o){return `<div class="up-dz ${o.cls||''}" ${o.drop?`data-drop="${o.drop}"`:''} ${upAct([o.act,o.arg])} role="button" tabindex="0" ${o.attrs||''}>${upIco()}<b class="up-dz-t">${o.text||'Choose your file(s)<br>or drag and drop'}</b>${o.formats?`<small class="up-dz-f">${o.formats}</small>`:''}${o.extra||''}</div>`}
function upBtn(o){return `<button type="button" class="up-dz sm ${o.cls||''}" ${upAct([o.act,o.arg])} ${o.attrs||''}>${upIco()}<span class="up-dz-t">${o.label||'Upload image'}</span></button>`}
const US_ICO={
  image:'<path d="M10.83 13.33a3.33 3.33 0 1 0 6.67 0 3.33 3.33 0 0 0-6.67 0M34.88 16.65C23.86 15.14 14.36 23.32 15 34.17M5 21.78c4.63-.64 8.79 1.6 11.04 5.16M20 35c-7.07 0-10.6 0-12.8-2.2C5 30.6 5 27.07 5 20s0-10.6 2.2-12.8C9.39 5 12.93 5 20 5s10.6 0 12.8 2.2C35 9.39 35 12.93 35 20s0 10.6-2.2 12.8C30.6 35 27.07 35 20 35"/>',
  video:'<path d="M20 35c-7.07 0-10.6 0-12.8-2.2C5 30.6 5 27.07 5 20s0-10.6 2.2-12.8C9.39 5 12.93 5 20 5s10.6 0 12.8 2.2C35 9.39 35 12.93 35 20s0 10.6-2.2 12.8C30.6 35 27.07 35 20 35"/><path d="M17 14.5v11l8.5-5.5z"/>',
  audio:'<path d="M15 28V12.5l14-3V25"/><circle cx="11.5" cy="28" r="3.5"/><circle cx="25.5" cy="25" r="3.5"/>'};
const LIB_TICO={video:'<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 17.5z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 9.3v5.4l4.3-2.7z" fill="currentColor"/>',image:'<rect x="4" y="5" width="16" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="10" r="1.6" fill="currentColor"/><path d="M5 17l4.5-4.5 3 3 2.5-2.5L19 17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',audio:'<path d="M9 17V7l9-2v10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7" cy="17" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="15" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/>',model:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'};
const upAct=(a)=>a?`data-act="${a[0]}"${a[1]!=null&&a[1]!==''?` data-arg="${esc(String(a[1]))}"`:''}`:'';
const fileExt=f=>(String(f).split('.').pop()||'').toUpperCase();
/* Uploader Square, Uploaded state (Figma 8493:812) */
function uploadSquare(p,remove){
  const media=p.img?`<img class="us-img" src="${p.img}" alt="">`:p.html?`<span class="us-img">${p.html}</span>`
    :`<svg class="us-ic" viewBox="0 0 40 40" aria-hidden="true">${US_ICO[p.kind]||US_ICO.image}</svg>`;
  return `<div class="us-sq" role="group" aria-label="Uploaded file: ${esc(p.name)}">${media}
    ${remove?`<button type="button" class="us-x" ${upAct(remove)} aria-label="Remove ${esc(p.name)}" title="Remove">${IMG('x-15-white')}</button>`:''}
    <div class="us-bar"><span class="us-n">${esc(p.name)}</span><span class="us-tag">${esc(p.ext||fileExt(p.name))}</span></div></div>`}
const LIB_TICK='<svg class="y" viewBox="0 0 12 12" width="12" height="12"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* Select all follows what the list shows now (filter and search): ticked when every row is, a dash when some are */
function libAllSync(){const b=document.querySelector('.alp-all');if(!b)return;const rows=[...document.querySelectorAll('.alp-list .am-lrow:not([hidden])>button')],n=rows.filter(x=>x.classList.contains('on')).length,all=n>0&&n===rows.length;
  b.classList.toggle('on',all);b.classList.toggle('some',n>0&&!all);b.setAttribute('aria-checked',all?'true':n?'mixed':'false');b.disabled=!rows.length}
document.addEventListener('input',e=>{if(e.target.id==='am-libq')libAllSync()});
function libPop(o){
  const n=o.count??o.rows.filter(r=>r.on).length;
  return `<div class="am-libpop${o.just?' enter':''}" role="dialog" aria-label="Media Library"><div class="alp-h"><h4>Media Library</h4><p>${o.blurb}</p></div>
    <div class="alp-b"><label class="alp-q">${IMG('search-16')}<input id="am-libq" placeholder="Search media library…" value="${esc(o.q||'')}" aria-label="Search media library"></label>
      ${o.filters||o.allAct?`<div class="alp-fr">${o.filters?`<div class="alp-f">${o.filters.list.map(([k,l])=>`<button class="${o.filters.cur===k?'on':''}" data-act="${o.filters.act}" data-arg="${k}" aria-pressed="${o.filters.cur===k}">${l}</button>`).join('')}</div>`:''}${o.allAct?`<button type="button" class="alp-all" data-act="${o.allAct}" role="checkbox" aria-checked="false"><span class="alp-cb" aria-hidden="true">${LIB_TICK}<svg class="m" viewBox="0 0 12 12" width="12" height="12"><path d="M3 6h6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg></span>Select all</button>`:''}</div>`:''}
      <ul class="alp-list">${o.rows.map(r=>`<li class="am-lrow" data-n="${esc(r.file.toLowerCase())}" ${o.q&&!r.file.toLowerCase().includes(o.q)?'hidden':''}><button class="${r.on?'on':''}" data-act="${o.selAct}" data-arg="${esc(r.key)}" role="checkbox" aria-checked="${r.on}"><span class="alp-cb" aria-hidden="true">${LIB_TICK}</span><span class="alp-ti t-${r.kind}"><svg viewBox="0 0 24 24" aria-hidden="true">${LIB_TICO[r.kind]||LIB_TICO.image}</svg></span><span class="am-ft"><b>${esc(r.file)}</b><small>${r.meta||fileExt(r.file)}</small></span></button></li>`).join('')}<li class="am-lnone" ${o.rows.length?'hidden':''}>${o.empty||'Nothing in the library yet.'}</li></ul></div>
    <div class="alp-foot"><button class="btn cancel" data-act="${o.cancelAct}">Cancel</button><span>${n} of ${o.total??o.rows.length} selected</span><button class="btn primary" data-act="${o.addAct}" ${n?'':'disabled'}>${n>1?`Add ${n} items`:'Add item'}</button></div></div>`}
function uploadSection(o){
  const top=o.save||o.close?`<div class="am-hrow"><h3>${o.title}</h3><div class="am-top">${o.save?`<button class="btn primary" ${upAct(o.save)}>Save</button>`:''}${o.close?`<button class="iconbtn" ${upAct(o.close)} aria-label="Close">✕</button>`:''}</div></div>`:`<h3>${o.title}</h3>`;
  const dz=o.dz||{},lib=o.lib||{};
  const body=o.pick?`<div class="am-done">${uploadSquare(o.pick,o.remove)}${o.pick.replace?`<button type="button" class="btn sm" ${upAct(o.pick.replace)}>Replace</button>`:''}</div>`
    :`<div class="am-up">
        <div class="am-src"><span class="am-step"><i>1</i>From your computer</span>
          ${upDrop({drop:dz.drop,act:dz.act,arg:dz.arg,formats:dz.formats||'Image / Video / Audio',cls:'am-dz'})}
          <small class="am-help">${dz.help||'Drag &amp; drop files onto the box, or tap to browse your files.'}</small></div>
        <span class="am-or" aria-hidden="true"><span>or</span></span>
        <div class="am-src"><span class="am-step"><i>2</i>From Media Library</span>
          <div class="am-libbox"><span class="am-gi">${IMG('view-grid')}</span><span class="am-help c">${lib.help||'Browse media you have already uploaded.'}</span><button class="btn primary" ${upAct([lib.act,lib.arg])} aria-expanded="${!!lib.open}">${IMG('view-grid')}${lib.label||'Upload from Media Library'}</button></div>${lib.open&&lib.pop?lib.pop:''}</div>
      </div>`;
  return `<section class="am-sec">${top}${o.sub?`<p class="am-sub">${o.sub}</p>`:''}${body}${o.input||''}${o.info?`<p class="am-info">${o.info}</p>`:''}${o.extra||''}</section>`}
/* Same shell as every modal: fixed header (title, subtitle, ✕), scrolling body, fixed footer (Cancel left, Save right) */
function uploadModal(o){
  const head=`<div class="m-head"><div class="r"><h2>${o.title}</h2>${o.close?`<button class="xbtn" ${upAct(o.close)} aria-label="Close">${IMG('x-16')}</button>`:''}</div>${o.sub?`<p>${o.sub}</p>`:''}</div>`;
  const foot=o.save?`<div class="m-foot spread">${o.close?`<button class="btn cancel" ${upAct(o.close)}>Cancel</button>`:'<span></span>'}<button class="btn primary" ${upAct(o.save)}>Save</button></div>`:'';
  const body=uploadSection({...o,save:null,close:null,sub:null,title:''}).replace('<h3></h3>','');
  return `<div class="scrim"><div class="modal am-modal" role="dialog" aria-modal="true" aria-label="${esc(o.label||o.title)}">${head}${body}${foot}</div></div>`}
