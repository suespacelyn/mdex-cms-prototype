/* ===== Screen settings › Published URL =====
   Every Screen settings modal (Moving Display, Thematic Display / Collections Wall, Interactive Map) shows the
   screen's published address under Screen ID. Generated, read-only, with Copy (Component sheet › Copy field).
   Format: https://mdex.nhb.gov.sg/<exhibition>/<section>/<screen ID> — follows the Screen ID as it's typed. */
const PUB_HOST='https://mdex.nhb.gov.sg';
const pubSlug=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g,'').trim().replace(/[\s_]+/g,'-').replace(/-+/g,'-')||'untitled';
const pubSec=()=>{const m=S.modal||{};return m.kind==='galCustomise'?m.t:m.kind==='imCustomise'||m.kind==='settings'?'map':m.kind==='mdCustomise'?'md':S.sec};
function pubUrl(screenId,key=pubSec()){const sec=(typeof exhSections==='function'?exhSections():[]).find(x=>x.key===key);
  return `${PUB_HOST}/${pubSlug(EXH&&EXH.name)}/${pubSlug(sec&&sec.name||key)}/${encodeURIComponent(String(screenId||'').trim()||'01')}`}
/* shared read-only copy field: value + Copy button */
function copyField(o){return `<div class="cpy-f"><input class="field-in sm cpy-in" readonly value="${esc(o.value)}" aria-label="${esc(o.label||'')}" title="${esc(o.value)}"${o.attr?' '+o.attr:''}><button type="button" class="btn sm cpy-btn" aria-label="Copy ${esc(o.label||'')}">${IMG('copy-20')}<span>Copy</span></button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest?.('.cpy-btn');if(!b)return;const i=b.parentElement.querySelector('.cpy-in');if(!i)return;
  const done=()=>{toast('Published URL copied.');const t=b.querySelector('span');if(t){t.textContent='Copied';setTimeout(()=>{if(t.isConnected)t.textContent='Copy'},1600)}};
  try{navigator.clipboard.writeText(i.value).then(done,()=>{i.select();document.execCommand('copy');done()})}catch(_){i.select();document.execCommand('copy');done()}});
{const _m=modal;modal=function(){let h=_m();const d=S.modal?.draft||{};
  /* Interactive Map Screen settings (stacked fields) */
  if(h&&S.modal?.kind==='settings')h=h.replace(/(<div class="fgrp"><label class="label" for="set-id">Screen ID<\/label><input[^>]*><\/div>)/,m=>m+`<div class="fgrp"><span class="label">Published URL</span>${copyField({value:pubUrl(d.screenId,'map'),label:'Published URL',attr:'data-puburl'})}<span class="cf-hint">Read-only. Generated from the exhibition, section and Screen ID.</span></div>`);
  if(!h||!h.includes('class="modal cust"'))return h;
  return h.replace(/(<div class="cf"><span class="label">Screen ID<\/span><input[^>]*><\/div>)/,(m)=>m+`<div class="cf cf-url"><span class="label">Published URL</span><div class="cf-urlc">${copyField({value:pubUrl(d.screenId),label:'Published URL',attr:'data-puburl'})}<span class="cf-hint">Read-only. Generated from the exhibition, section and Screen ID.</span></div></div>`)}}
document.addEventListener('input',e=>{const t=e.target;if(!t.matches?.('[data-mdc="screenId"],[data-galc="screenId"],[data-set="screenId"]'))return;const u=document.querySelector('[data-puburl]');if(u){u.value=pubUrl(t.value);u.title=u.value}});

/* Exhibition logo rule (js/17 exhHasLogo): no logo on the exhibition = Show Exhibition Logo is off and locked,
   placement disabled, with a note. Uploading a logo in Edit Exhibition turns it back on. */
const LOGO_OFF_NOTE='No logo uploaded for this exhibition, so it\u2019s turned off. Add one in Edit Exhibition.';
{const _m=modal;modal=function(){let h=_m();if(!h||exhHasLogo()||!/^(mdCustomise|galCustomise|imCustomise|settings)$/.test(S.modal?.kind||''))return h;
  h=h.replace(/(<input type="checkbox" id="(?:mdc|galc|imc|set)-logo"[^>]*?) checked>/,'$1>').replace(/(<input type="checkbox" id="(?:mdc|galc|imc|set)-logo")/,'$1 disabled aria-describedby="logo-off-n"');
  h=h.replace(/(<div class="cf"><span class="label">Show Exhibition Logo<\/span>)([\s\S]*?<\/label>)(<\/div>)/,`$1<div class="cf-urlc">$2<span class="cf-hint" id="logo-off-n">${LOGO_OFF_NOTE}</span></div>$3`);
  h=h.replace(/(<div class="tseg lp-seg"[^>]*>)([\s\S]*?)(<\/div>)/,(m,a,b,c)=>a+b.replace(/<button /g,'<button disabled ')+c);
  h=h.replace(/(<div class="logo-row">[\s\S]*?<\/label><\/div>)/,`$1<span class="cf-hint" id="logo-off-n">${LOGO_OFF_NOTE}</span>`);
  return h}}
