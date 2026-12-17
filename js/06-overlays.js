/* Modals, visitor preview, backlog sheet, focus handling */
/* ---------- modals ---------- */
function modal(){
  const m=S.modal;if(!m)return '';
  if(m.kind==='galCustomise')return galCustomiseModal(m);
  {const pm=pgModal(m);if(pm)return pm}
  const wrap=(cls,inner)=>`<div class="scrim"><div class="modal ${cls}" role="dialog" aria-modal="true">${inner}</div></div>`;
  const head=(t,p)=>`<div class="m-head"><div class="r"><h2>${t}</h2><button class="xbtn" data-act="closeModal" aria-label="Close">${IMG('x-16')}</button></div>${p?`<p>${p}</p>`:''}</div>`;
  const dialog=(t,p,btns,note)=>wrap('dialog',`<h2>${t}</h2><p>${p}</p>${note?`<span class="assumed-note">${note}</span>`:''}<div class="m-foot">${btns}</div>`);
  if(m.kind==='upload'){const p=m.pick;
    const ratioWarn=p&&p.w&&Math.abs(p.w/p.h-16/9)>.05?`<div class="banner warn"><span class="i">!</span><p>This map is ${p.w} × ${p.h}. The kiosk canvas is 16:9, so it will be letterboxed.</p></div>`:'';
    return wrap('upload',head('Upload base map','Add a map image from your computer or choose one from the Media Library.')+
      `<div class="tiles">
        <div class="tile file ${p?.kind==='file'?'picked':''}" data-act="pickFile" data-arg="f-map" data-drop="map" role="button" tabindex="0">${p?.kind==='file'?`<img class="thumb" src="${p.url}" alt="Preview of ${esc(p.name)}"><span class="idle">${esc(p.name)}</span><span class="label idle">${p.w} × ${p.h}, click or drop to swap</span>`:`${upIco()}<span class="idle">Choose a file or drag &amp; drop</span><span class="label idle">JPG / PNG</span>`}<span class="drop-hint">Drop to upload this map</span></div>
        <div class="tile ${p?.kind==='sample'?'picked':''}">${p?.kind==='sample'?`<div class="thumb" style="position:relative;overflow:hidden">${MAPS[p.variant].replace(/<img /g,'<img style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" ').replace('<svg ','<svg style="position:absolute;inset:0;width:100%;height:100%" ')}</div><span>${esc(p.name)}</span>`:`${IMG('modal-grid-32')}<span>Browse uploaded maps</span>`}<button class="btn primary" data-act="library">Open Media Library</button></div>
      </div>
      <input type="file" id="f-map" data-file="map" accept="image/png,image/jpeg" aria-label="Choose a base map" hidden>
      <div class="banner"><p>Dimensions: 1920 × 1080 recommended (landscape), up to 50MB.</p></div>${ratioWarn}
      <div class="m-foot"><button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn primary" data-act="uploadDone" ${p?'':'disabled'}>Done</button></div>`);}
  if(m.kind==='library')return wrap('upload',head('Media Library','Maps uploaded to this museum.')+
      `<div class="lib">${[['chinatown','chinatown-map.png'],['kampong','kampong-glam-map.png']].map(([v,n])=>`<button class="${m.pick?.variant===v?'picked':''}" data-act="libPick" data-arg="${v}"><div class="lt">${MAPS[v]}</div><span>${n}</span></button>`).join('')}</div>
      <div class="m-foot"><button class="btn" data-act="libDone">Back</button><button class="btn primary" data-act="libDone" ${m.pick?'':'disabled'}>Use this map</button></div>`);
  if(m.kind==='mdCustomise')return mdCustomiseModal(m);
  if(m.kind==='mdAddMedia')return mdAddMediaModal(m);
  if(m.kind==='secDetails'){const d=m.draft,lang=d.lang,dirty=JSON.stringify(d)!==m.orig,slug=d.slugAuto?mdSlug(d.title.en||d.name):d.slug;
    return `<div class="scrim"><div class="modal sd-modal" role="dialog" aria-modal="true" aria-labelledby="sd-h">
      <div class="m-head"><div class="r"><div class="ax-ttl"><h2 id="sd-h">Section details</h2>${sdTag(m.target)}</div><span class="ax-hb">${sdLangPill(lang)}<button class="ax-x" data-act="sdCancel" aria-label="Close">${IMG('ax-x')}</button></span></div></div>
      <div class="md-sd">
        <div class="fgrp"><div class="lbl-row"><b><label for="sd-title">Section title</label></b><span>Click to rename</span></div>
          <div class="big-in"><input id="sd-title" data-sd="title" ${lang==='zh'?'lang="zh"':''} value="${esc(d.title[lang])}" placeholder="${lang==='zh'?esc(d.title.en):'Section title'}">${IMG('pencil-16')}</div></div>
        ${m.target==='map'?'':/* Interactive Map has no screen transition */`<div class="fgrp"><span class="label">Screen transition</span><div class="seg sm tr-seg">${['Sync','0.25s','0.5s','1s','2s'].map(v=>`<button class="${d.transition===v?'on':''}" data-act="sdTrans" data-arg="${v}">${v}</button>`).join('')}</div></div>`}
        <div class="fgrp"><div class="lbl-row"><b><label for="sd-slug">Short identifier (slug)</label></b><span>Used internally and in URLs, auto-derived from the title</span></div>
          <div class="slug"><span class="pre">/sections/</span><input id="sd-slug" data-sdslug value="${esc(slug)}"><button class="auto ${d.slugAuto?'on':''}" data-act="sdSlugAuto" title="Derive from the title">↻ Auto</button></div></div>
        <div class="fgrp"><div class="lbl-row"><b><label for="sd-desc">Description</label></b><span>For internal note</span></div><textarea class="ta" id="sd-desc" data-sd="desc">${esc(d.desc)}</textarea></div>
        <div class="sd-row">
          <div class="fgrp"><b class="lb">Exhibition Logo image</b>${upBtn({act:'sdPick',arg:'logo',label:d.logo?esc(d.logo):'Upload image'})}</div>
        </div>
        <input type="file" id="sd-file" accept="image/*" hidden data-sdfile>
      </div>
      ${m.confirm?`<div class="banner warn"><span class="i">!</span><p>You have unsaved changes. Save them, or close again to discard.</p></div>`:''}
      <div class="m-foot spread"><button class="btn cancel" data-act="sdCancel">${m.confirm?'Discard changes':'Cancel'}</button><button class="btn primary" data-act="sdSave" data-sdsave ${dirty?'':'disabled'}>Save changes</button></div>
    </div></div>`}
  if(m.kind==='mdMeta'){const d=S.md.draft,mt=d.meta,l=m.lang;
    return wrap('meta',head('Edit Media Details',`${esc(d.file)}, ${MD_KIND[d.kind]}${d.dur?', '+d.dur:''}, ${esc(d.size||'')}`)+
      `<div class="fgrp"><div class="fhead"><label class="label" for="mm-alt">Alt text</label><div class="seg sm"><button class="${l==='en'?'on':''}" data-act="mdMetaLang" data-arg="en">EN</button><button class="${l==='zh'?'on':''}" data-act="mdMetaLang" data-arg="zh">中文</button></div></div><textarea class="ta" id="mm-alt" data-mdmeta="alt" ${l==='zh'?'lang="zh"':''} placeholder="Describe the media for visitors using screen readers">${esc(mt.alt[l])}</textarea><span class="label" style="font-weight:500">Read aloud by assistive technology on the kiosk. Not shown on screen.</span></div>
      <div class="frow"><div class="fcol grow"><label class="label" for="mm-credit">Credit line</label><input class="inp" id="mm-credit" data-mdmeta="credit" value="${esc(mt.credit)}" placeholder="e.g. Courtesy of National Archives of Singapore"></div>
        <div class="fcol grow"><label class="label" for="mm-acc">Accession number</label><input class="inp" id="mm-acc" data-mdmeta="accession" value="${esc(mt.accession)}" placeholder="e.g. 2026-00412"></div></div>
      <div class="frow"><div class="fcol grow"><span class="label">Rights</span>${ddField({id:'mm-rights',cur:mt.rights||'NHB collection',opts:['NHB collection','Licensed, time-limited','Public domain','Lent by a partner'],pick:'mdRights',label:'Rights'})}</div>
        <div class="fcol grow"><label class="label" for="mm-exp">Licence ends</label><input class="inp" type="date" id="mm-exp" data-mdmeta="expiry" value="${esc(mt.expiry)}" ${mt.rights==='Licensed, time-limited'?'':'disabled'}></div></div>
      <div class="fgrp"><label class="label" for="mm-tags">Tags</label><input class="inp" id="mm-tags" data-mdmeta="tags" value="${esc(mt.tags)}" placeholder="e.g. Chinatown, shophouses, 1950s"><span class="label" style="font-weight:500">Separate tags with commas. Tags help curators find this file in the Media Library.</span></div>
      <div class="m-foot"><button class="btn primary" data-act="mdMetaDone">Done</button></div>`)}
  if(m.kind==='mdDelete')return dialog('Remove this media item?','It comes out of this Moving Display sequence. The file stays in the Media Library.',`<button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn danger-solid" data-act="mdDeleteYes">Remove</button>`,'');
  if(m.kind==='replace')return dialog('Replace the base map?',`${scr().hotspots.length} hotspots stay where they are on the canvas. If the new map is framed differently, they'll point at the wrong places, so you'll be asked to check each one after replacing.`,`<button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn primary" data-act="replaceYes">Replace and check pins</button>`,'Not in Figma. Without this, replacing happens silently.');
  if(m.kind==='settings'){const s=m.draft;
    return wrap('',head('Screen settings')+
      `<div class="fgrp"><span class="label">Background image</span>${upBtn({act:'pickFile',arg:'f-bg',label:s.bg?esc(s.bg):'Upload background'})}<input type="file" id="f-bg" data-file="bg" accept="image/*" hidden></div>
      <div class="fgrp"><span class="label">Exhibition logo</span><div class="logo-row"><span class="logo-prev">LOGO</span><div class="t"><b>Show exhibition logo</b><span>Uploaded in Exhibition settings, <button class="link-in" data-act="exhLogo">Change</button></span></div>${switchEl('set-logo','data-setb="showLogo"',s.showLogo!==false,'')}</div></div>
      <div class="fgrp"><label class="label" for="set-id">Screen ID</label><input class="field-in" id="set-id" data-set="screenId" value="${esc(s.screenId)}"></div>
      <div class="fgrp"><span class="label">Session timeout</span>${ddField({id:'set-timer',cur:s.timer??60,opts:TIMER_OPTS,pick:'setTimer',label:'Session timeout'})}<span class="label" style="font-weight:500">With no touch for this long, visitors see a session timeout message, then the screen resets.</span></div>
      <div class="m-foot"><button class="btn primary" data-act="saveSettings">Done</button></div>`);}
  if(m.kind==='discard')return dialog('Save changes?',esc(m.msg),`<button class="btn ghost" data-act="closeModal">Keep editing</button><button class="btn" data-act="discardYes">Don't save</button><button class="btn primary" data-act="saveAndGo">Save</button>`,'Dialog/Save changes in Figma.');
  if(m.kind==='delScreen')return dialog(`Delete ${esc(m.name)}?`,'This removes the screen and all of its media and settings from this section. This can’t be undone.',`<button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn danger-solid" data-act="delScreenYes">Delete screen</button>`);
  if(m.kind==='delete')return dialog('Delete this artefact?','This removes the media, title, description and any detail hotspots for this pin. This can’t be undone.',`<button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn danger-solid" data-act="confirmDelete">Delete artefact</button>`);
  if(m.kind==='saveFirst')return dialog('Save this artefact first?','Detail hotspots attach to a saved artefact. Save your changes and continue to the detail hotspot editor.',`<button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn primary" data-act="saveAndL3">Save and continue</button>`,'Not in Figma. One possible answer to "what if the artefact isn\'t saved yet?"');
  if(m.kind==='unsavedPublish')return dialog('Save before publishing?',`${esc(m.what)} has edits that aren't saved yet. Save them and publish, or go back and keep editing.`,`<button class="btn" data-act="closeModal">Keep editing</button><button class="btn primary" data-act="saveAndPublish">Save and publish</button>`);
  if(m.kind==='deleteDetail')return dialog('Delete this detail hotspot?','Visitors will no longer see it on this artefact. This can’t be undone.',`<button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn danger-solid" data-act="l3DeleteYes">Delete hotspot</button>`);
  if(m.kind==='publish'){const li=(arr,cls,lab)=>arr.map(([w,t])=>`<li><span class="chip ${cls}">${lab}</span><span><b>${esc(w)}</b>, ${esc(t)}</span></li>`).join('');const ok=!m.errs.length;
    return wrap('upload',head(ok?'Ready to publish':'Fix these before publishing',ok?(m.warns.length?'Publishing is allowed, but check these first.':'Everything looks complete.'):'Publishing is blocked until the errors are fixed.')+
      `<ul class="vlist">${li(m.errs,'err','Error')}${li(m.warns,'warn','Warning')}</ul><span class="assumed-note">Not in Figma. These rules are a guess, to test what should block publishing.</span>
      <div class="m-foot"><button class="btn cancel" data-act="closeModal">${ok?'Cancel':'Close'}</button>${ok?`<button class="btn primary" data-act="doPublish">${m.warns.length?'Publish anyway':'Publish section'}</button>`:''}</div>`);}
  if(m.kind==='copy')return wrap('',head('Copy your notes','Your browser blocked automatic copying. Select the text and copy it.')+`<textarea class="ta" id="copy-box" style="height:260px" readonly>${esc(m.text)}</textarea><div class="m-foot"><button class="btn primary" data-act="closeModal">Done</button></div>`);
  if(m.kind==='reset')return dialog('Reset demo data?',(FT()?'This clears everything you added as a first-time user (exhibitions, sections, screens, media and hotspots) and brings back the empty starting state and any tips you closed. Your notes and action items stay.':'This clears everything you added or changed (exhibitions, sections, screens, media and hotspots) and restores the sample content and any tips you closed. Your notes and action items stay.'),`<button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn danger-solid" data-act="resetYes">Reset</button>`);
  return '';
}

/* ---------- visitor preview ---------- */
/* Preview: plays every media item back to back (sample clips), looping */
const MD_SAMPLE_MS=5000;
/* Session timeout in Preview: no touch for the set time → timeout screen with a 10s countdown → back to the start */
function mdIdleArm(){clearTimeout(mdIdleArm.t);const sec=MD.settings.timer??5;if(!S.mdFull||!sec||S.mdTo!=null)return;mdIdleArm.t=setTimeout(mdToStart,sec*1000)}
function mdToStart(){if(!S.mdFull)return;const p=S.mdPlay;clearTimeout(mdPlayArm.t);if(p&&!p.paused)p.left=Math.max(0,p.left-(Date.now()-p.start));TIMEOUT_COUNT=toCountOf(MD.settings);S.mdTo=TIMEOUT_COUNT;render();clearInterval(mdToStart.t);
  mdToStart.t=setInterval(()=>{if(S.mdTo==null){clearInterval(mdToStart.t);return}S.mdTo--;if(S.mdTo<=0){mdToEnd();return}const n=document.getElementById('kto-n'),r=document.getElementById('kto-ring');if(n)n.textContent=S.mdTo;if(r)r.style.setProperty('--p',S.mdTo/TIMEOUT_COUNT)},1000)}
function mdToEnd(){clearInterval(mdToStart.t);S.mdTo=null;const p=S.mdPlay;if(p){p.i=0;p.left=MD_SAMPLE_MS;p.paused=false}render();mdPlayArm();mdIdleArm();toast('Session ended. The screen is back at the start.')}
['pointermove','pointerdown','keydown','wheel'].forEach(ev=>document.addEventListener(ev,()=>{if(S.mdFull&&S.mdTo==null)mdIdleArm()},{passive:true}));
function mdPlayArm(){clearTimeout(mdPlayArm.t);const p=S.mdPlay;if(!S.mdFull||!p||p.paused)return;p.start=Date.now();{const cur=MD.items[p.i%MD.items.length];if(cur&&(cur.src||isLand(cur)))return}/* clips advance on their ended event; a landing page waits for Get Started */mdPlayArm.t=setTimeout(()=>{p.i=(p.i+1)%MD.items.length;p.left=MD_SAMPLE_MS;render();mdPlayArm()},p.left)}
function mdFullView(){
  if(!S.mdFull||!S.mdPlay)return '';const m=S.md,p=S.mdPlay,n=MD.items.length;if(!n)return '';
  const base=MD.items[p.i%n],it=m.tab==='edit'&&m.draft&&m.draft.id===base.id?m.draft:base;
  const prog=MD.items.map((x,j)=>`<i class="${j<p.i?'done':j===p.i?'cur':''}"><b style="${j===p.i?(isLand(x)?'animation:none':x.src?`animation-duration:${mdClipMs(x)}ms`:`animation-duration:${MD_SAMPLE_MS}ms;animation-delay:${p.left-MD_SAMPLE_MS}ms`):''}"></b></i>`).join('');
  const to=S.mdTo!=null?kTimeout(m.lang,S.mdTo).replace('data-act="toYes"','data-act="mdToYes"').replace('data-act="toNo"','data-act="mdToNo"'):'';
  return `<div class="pv md-full playing${p.paused||S.mdTo!=null?' paused':''}" role="dialog" aria-label="Preview of ${esc(MD.screenName)}" style="--d:${MD_SAMPLE_MS}ms">${mdStage(it,{lang:m.lang,extra:to})}
    ${''/* no stepper/progress bar in the full-screen Moving Display preview (comment 2 Dec) */}
    ${n>1?`<button class="fv-nav prev" data-act="mdFullStep" data-arg="-1" aria-label="Previous item">‹</button><button class="fv-nav next" data-act="mdFullStep" data-arg="1" aria-label="Next item">›</button>`:''}
    ${pvBar([[p.paused?'Play':'Pause',p.paused?PV_PLAY:PV_PAUSE,'mdPlayToggle','','fv-pp'],['Close preview',PV_X,'mdFullClose']])}</div>`;
}
function preview(){
  if(S.mdFull)return mdFullView();
  if(S.galPv)return galPreview();
  const p=S.preview;if(!p)return '';
  return `<div class="pv" role="dialog" aria-label="Visitor preview">${S.sec==='md'?mdKiosk(p):kscene({cms:false,lang:p.lang})}
    ${pvBar([...((curSettings().timer??60)?[['Show session timeout now',PV_TIMER,'testTimeout']]:[]),['Close preview',PV_X,'closePreview']])}</div>`;
}

/* ---------- review + issues sheet ---------- */
function sheet(){
  if(!S.sheet)return '';
  const st=i=>NOTES.status[i.id]||(i.res?'ok':'open');
  const show=i=>st(i)!=='ok'&&(S.filter!=='fix'||st(i)==='fix');
  const count=f=>ISSUES.filter(i=>f==='all'||(f==='open'&&st(i)!=='ok')||(f==='fix'&&st(i)==='fix')).length;
  const review=`<div class="rev"><h4>Curator's review, Interactive Map CMS</h4><span class="verdict">${REVIEW.verdict}</span>
      <p><b>What works</b></p><ul>${REVIEW.works.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>
    <div class="sh-group"><h3>What a curator would trip on</h3>${(REVIEW.trips.filter(([t])=>!/^(Fixed|Decided)/.test(t)).length?REVIEW.trips.filter(([t])=>!/^(Fixed|Decided)/.test(t)):[['All clear','Everything from this review has been fixed or decided, so it has been cleared from the backlog.','']]).map(([t,b,go])=>`<div class="iss"><h4>${esc(t)}</h4><p>${esc(b)}</p>${go?`<div class="iss-acts"><button class="btn sm" data-act="goTo" data-arg="${go}">Show ›</button></div>`:''}</div>`).join('')}</div>
    <div class="rev"><h4>What I'd fix first</h4><ul>${REVIEW.fix.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>`;
  const anyOpen=ISSUES.some(show);
  const issues=(anyOpen?'':'<div class="sh-group"><h3>Logic issues</h3><div class="iss"><h4>All clear</h4><p>Every logic issue has been fixed or decided, so they have been cleared from the backlog. New ones will show here.</p></div></div>')+[...new Set(ISSUES.map(i=>i.g))].map(g=>{const items=ISSUES.filter(i=>i.g===g&&show(i));if(!items.length)return '';return `<div class="sh-group"><h3>${g}</h3>${items.map(i=>`<div class="iss" data-st="${st(i)}"><h4>${esc(i.t)}</h4><p>${esc(i.b)}</p>
      ${i.assumed?'<span class="chip assumed" style="align-self:flex-start">Assumed in prototype</span>':''}
      <div class="iss-acts"><button class="btn sm" data-act="goTo" data-arg="${i.go}">Show ›</button><div class="st">${[['open','Open'],['fix','Needs fix'],['ok','OK as is']].map(([v,l])=>`<button class="${st(i)===v?'on':''}" data-v="${v}" data-act="st" data-arg="${i.id}|${v}">${l}</button>`).join('')}</div></div>
      <textarea data-note="${i.id}" id="n-${i.id}" placeholder="Decision or note…">${esc(NOTES.notes[i.id]||'')}</textarea></div>`).join('')}</div>`}).join('')
    +`<div class="sh-group"><div class="sh-gh"><h3>My notes</h3><button class="iconbtn sm" data-act="copyNotes" aria-label="Copy notes as text" title="Copy notes as text">${IMG('copy-20')}</button></div><div class="fgrp"><label class="label" for="free-note">New note, saved with: ${esc(ctxLabel())}</label><textarea class="ta" id="free-note" placeholder="Something else you noticed…"></textarea><button class="btn primary sm" style="align-self:flex-end" data-act="addNote">Add note</button></div>
      ${NOTES.free.map((n,i)=>`<div class="mynote" style="margin-top:8px"><div><small>${esc(n.ctx)}</small>${esc(n.text)}</div><button class="xbtn" data-act="delNote" data-arg="${i}" aria-label="Delete note">${IMG('x-16')}</button></div>`).join('')}</div>`;
  return `<div class="sheet-wrap" data-act="sheet"><aside class="sheet" data-act="noop" role="dialog" aria-label="Review and logic issues">
    <div class="sh-head"><div class="m-head"><div class="r"><h2>Backlog</h2><button class="xbtn" data-act="sheet" aria-label="Close">${IMG('x-16')}</button></div><p>Show jumps to that state in the prototype. Purple tags mark behaviour the prototype had to assume.</p></div>
      <div class="sh-tabs" role="tablist"><button role="tab" aria-selected="${S.sheetTab!=='meet'}" class="sh-tab ${S.sheetTab!=='meet'?'on':''}" data-act="sheetTab" data-arg="issues">Internal testing (${count('open')})</button></div></div>
    <div class="sh-body" data-keep="sheet-internal">${review}<div class="sh-sec"><h3>Logic issues (${count('open')} open)</h3><div class="sh-filters">${[['all','All'],['open','Not resolved'],['fix','Needs fix']].map(([k,l])=>`<button class="btn sm" style="${S.filter===k?'border-color:var(--primary);color:var(--primary)':''}" data-act="filter" data-arg="${k}">${l}, ${count(k)}</button>`).join('')}</div></div>${issues}</div>
  </aside></div>`;
}

/* ---------- focus: move into dialogs, trap Tab there, return to the trigger on close ---------- */
let lastTrigger=null,overlayWas=null;
const overlayKey=()=>S.modal?'modal:'+S.modal.kind:S.sheet?'sheet':S.preview?'preview':null;
const overlayEl=()=>document.querySelector('.scrim .modal')||document.querySelector('.sheet')||document.querySelector('.pv');
const focusables=root=>[...root.querySelectorAll('button:not([disabled]),input:not([type=hidden]):not([hidden]),textarea,select,[tabindex="0"]')].filter(e=>e.offsetParent!==null||e===document.activeElement);
function manageFocus(){
  const k=overlayKey();
  if(k&&(k!==overlayWas||!overlayEl()?.contains(document.activeElement))){const root=overlayEl();if(root){focusables(root)[0]?.focus({preventScroll:true})}}
  else if(!k&&overlayWas&&lastTrigger){const t=document.querySelector(`[data-act="${lastTrigger.act}"]${lastTrigger.arg!=null?`[data-arg="${lastTrigger.arg}"]`:''}`);t?.focus({preventScroll:true})}
  overlayWas=k;
}
/* ---------- kiosk text scrollbar (Figma scroll-track / scroll-thumb) ---------- */
function syncScrollbars(){document.querySelectorAll('[data-kscroll]').forEach(el=>{const b=el.parentElement.querySelector('.kd-sb b'),tr=el.parentElement.querySelector('.kd-sb');if(!b)return;const can=el.scrollHeight>el.clientHeight+1;tr.style.visibility=can?'visible':'hidden';if(!can)return;const max=tr.clientHeight-b.clientHeight;b.style.top=(el.scrollTop/(el.scrollHeight-el.clientHeight)*max)+'px'})}
document.addEventListener('scroll',e=>{if(e.target.matches?.('[data-kscroll]'))syncScrollbars()},true);


/* Full-screen preview: Get Started on the landing page is a real button, like on the kiosk */
{const _f=mdFullView;mdFullView=function(){return _f().replace(/(<button class="md-cta"[^>]*?) tabindex="-1"/,'$1 data-act="mdFullStart" aria-label="Get Started: start the sequence"')}}
ACT.mdFullStart=function(){const p=S.mdPlay;if(!p)return;p.i=(p.i+1)%MD.items.length;p.left=MD_SAMPLE_MS;render();mdPlayArm();mdIdleArm()};

/* Section details header = Add Exhibition header: title + template tag on the left; language pill + ✕ on the right */
function sdTag(t){if(t==='md')return tplTag('Moving Display','#3b82f6');if(t==='map')return tplTag('Interactive Map','#8b5cf6');const g=typeof GAL!=='undefined'&&GAL[t];return g?tplTag(g.tpl,g.dot):''}
function sdLangPill(lang){return langDd({id:'sd',cur:lang,pick:'sdLangPick',label:'Language you are editing'})}

ACT.mdRights=function(v){const mt=S.md?.draft?.meta;if(mt)mt.rights=v;render()};
ACT.setTimer=function(v){if(S.modal?.draft)S.modal.draft.timer=+v;render()};
