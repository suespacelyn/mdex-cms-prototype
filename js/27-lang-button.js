/* ===== Language Button / Picker — ONE component for every page =====
   Figma: MDEX CMS Templates 4493:1667 (closed) / 4493:1645 (open).
   Closed: frosted white pill, globe + EN / 中文 + chevron. Open: teal-tint pill, teal text, chevron up,
   frosted options card below, centred options, selected = teal-tint pill (no tick). Click always opens the sheet.

   langDd({id, cur, pick, langs, size, scale, cls, inert, label})
     id     open-state key (S.klOpen) — unique per placement
     cur    current language key ('en' | 'zh')
     pick   ACT name called with the chosen key
     langs  keys to offer (default en + zh)
     size   'panel' (CMS side panels / modals; compact 28px via context CSS) | 'kiosk' (on a canvas, in canvas units)
     scale  kiosk only: Figma Small-variant multiplier (button = 57.6 × scale canvas units; .6966 = 40u map canvas, 1.25 = 72 Figma px)
     cls    placement class (position only — never restyle the button)
     inert  static picture of the button (non-interactive canvas)
     add    optional ACT name: adds a '＋ Add language' row under the options (Add / Edit Exhibition)
   Every language picker in the prototype must call this — never hand-build one. */
const LANG_NAMES={en:['English','EN'],zh:['中文','中文'],ms:['Bahasa Melayu','BM'],ta:['தமிழ்','தமிழ்']};
function langDd(o){
  const ls=o.langs||['en','zh'],cur=ls.includes(o.cur)?o.cur:'en',open=!o.inert&&S.klOpen===o.id,nm=k=>(LANG_NAMES[k]||[k,k.toUpperCase()]);
  const kiosk=o.size==='kiosk',zh=k=>k==='zh'?'zh':'';
  const inner=`<img class="kl-g" src="ui-assets/lang-globe.svg" alt=""><span class="kl-t ${zh(cur)}">${nm(cur)[1]}</span><img class="kl-c" src="ui-assets/lang-chevron.svg" alt="">`;
  const btn=o.inert?`<span class="kl-btn" aria-hidden="true">${inner}</span>`
    :`<button type="button" class="kl-btn lang-btn" data-act="klOpen" data-arg="${o.id}" aria-haspopup="listbox" aria-expanded="${open}" aria-label="${o.label||'Language'}: ${nm(cur)[0]}" title="${o.label||'Language'}">${inner}</button>`;
  const sheet=open?`<div class="kl-sheet lang-list" role="listbox" aria-label="Language">${ls.map(k=>`<button type="button" role="option" aria-selected="${k===cur}" class="kl-opt ${k===cur?'on':''} ${zh(k)}" data-act="${o.pick}" data-arg="${k}">${nm(k)[0]}</button>`).join('')}${o.add?`<hr class="kl-hr"><button type="button" class="kl-opt kl-add" data-act="${o.add}">＋ Add language</button>`:''}</div>`:'';
  return `<div class="lang-dd kl ${kiosk?'kl-k':''} ${o.cls||''} ${open?'open':''}" data-kl="${o.id}"${kiosk?` style="--k:${o.scale||.6966}"`:''}>${btn}${sheet}</div>`}

/* Esc closes whichever picker is open */
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!S.klOpen)return;e.preventDefault();e.stopImmediatePropagation();const id=S.klOpen;S.klOpen=null;render();document.querySelector(`[data-kl="${id}"] .kl-btn`)?.focus()},true);

/* --- every placement routes through langDd --- */
/* CMS side panels (Interactive Map hotspot list / editor / View Details) */
klBtn=function(key,cur,act){return langDd({id:key,cur,pick:act,label:'Language you are editing'})};
/* Moving Display side panels + media details modal */
mdLangDd=function(){const ls=mdLangs();if(ls.length<2)return '';return langDd({id:'md',cur:S.md.lang,langs:ls,pick:'mdLangPick',label:'Language you are editing'})};
ACT.mdLangPick=function(k){S.klOpen=null;ACT.mdLang(k)};
/* Moving Display kiosk landing top bar (canvas + visitor preview) */
mdkLangDd=function(lang){const pv=!!(S.preview&&S.sec==='md');return langDd({id:pv?'mdk-pv':'mdk',cur:lang,langs:mdLangs(),pick:'mdkLangPick',size:'kiosk',scale:1.25,cls:'mdk-kl'})};
mdkScale=function(){};
/* Interactive Map base canvas: previews EN / 中文 (not while placing a hotspot) */
ACT.stLang=function(k){S.stageLang=k;S.klOpen=null;render()};
function imStageLang(){return langDd({id:'stage',cur:S.stageLang||'en',pick:'stLang',size:'kiosk',cls:'k-lang',inert:S.mode==='place',label:'Preview language'})}
/* Gallery template previews: pick a language (was a click-to-cycle toggle) */
ACT.galPvLangPick=function(k){S.galPv.lang=k;S.klOpen=null;render()};


/* ===== Language tags — ONE component for "which languages" fields (Component sheet › Language tags) =====
   Teal-tint tags (one per language) + "＋ Add language" that opens the shared dropdown list (.fsd.dd-list).
   Settings › Default content languages, Screen settings › Languages.
   langTags({id, langs, add, remove, lock})  langs = keys on; add/remove = ACT names (arg = key); lock = keys that can't be removed (default en) */
const LANG_ALL=[['en','English'],['zh','中文'],['ms','Bahasa Melayu'],['ta','தமிழ்']];
function langTags(o){const lock=o.lock||['en'],open=S.ddOpen===o.id,rest=LANG_ALL.filter(([k])=>!o.langs.includes(k)),nm=k=>(LANG_ALL.find(x=>x[0]===k)||[k,k])[1];
  return `<div class="lang-tags" role="group" aria-label="${esc(o.label||'Languages')}">${o.langs.map(k=>`<span class="lang-tag">${esc(nm(k))}${lock.includes(k)?'':`<button type="button" class="lt-x" data-act="${o.remove}" data-arg="${k}" aria-label="Remove ${esc(nm(k))}" title="Remove ${esc(nm(k))}">${IMG('x-16')}</button>`}</span>`).join('')}${rest.length?`<span class="dd-w lt-add-w" data-dd="${o.id}"><button type="button" class="lt-add" data-act="ddOpen" data-arg="${o.id}" aria-haspopup="listbox" aria-expanded="${open}">＋ Add language</button>${open?`<div class="fsd dd-list" role="listbox" aria-label="Add a language">${rest.map(([k,l])=>`<button type="button" role="option" data-act="${o.add}" data-arg="${k}">${esc(l)}</button>`).join('')}</div>`:''}</span>`:''}</div>`}
