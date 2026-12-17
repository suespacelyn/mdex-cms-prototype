/* Shared search bar with filter pop-up */
/* ---------- Shared search bar: search field with a filter icon that opens a filter pop-up ---------- */
const uniq=a=>[...new Set(a)];
const FLT={
  exhs:()=>[{id:'st',label:'Status',def:'any',opts:[['any','All'],['archived','Archived']]},{id:'sort',label:'Sort by',def:'recent',opts:[['recent','Most recent'],['name','Name, A to Z'],['start','Start date']]},{id:'loc',label:'Museum',def:'any',opts:[['any','Any museum'],...uniq(EXHS.map(x=>x.loc)).map(l=>[l,l])]}],
  exh:()=>[{id:'tpl',label:'Template',def:'any',opts:[['any','All templates'],['md','Moving Display'],['th','Thematic Display'],['cw','Collections Wall'],['map','Interactive Map']]},{id:'st',label:'Status',def:'any',opts:[['any','All'],['draft','Draft'],['live','Live'],['archived','Archived']]}],
  cat:()=>[{id:'kind',label:'Media type',def:'any',opts:[['any','All types'],['image','Image'],['video','Video'],['audio','Audio']]},{id:'exh',label:'Exhibition',def:'any',opts:[['any','All exhibitions'],['Shanghai Phase 1','Shanghai Phase 1']]},{id:'sort',label:'Sort by',def:'order',opts:[['order','Screen order'],['az','Title, A to Z']]}],
  media:()=>[{id:'cat',label:'Category',def:'any',opts:[['any','All categories'],...uniq(MEDIA_LIB.map(x=>x.cat)).map(c=>[c,c])]},{id:'exh',label:'Exhibition',def:'any',opts:[['any','All exhibitions'],...uniq(MEDIA_LIB.map(x=>x.exh)).map(c=>[c,c])]},{id:'sort',label:'Sort by',def:'new',opts:[['new','Newest first'],['az','Name, A to Z'],['size','Largest first']]}],
  museums:()=>[{id:'sort',label:'Sort by',def:'az',opts:[['az','Name, A to Z'],['most','Most artefacts'],['least','Fewest artefacts']]}],
  layouts:()=>[{id:'sort',label:'Sort by',def:'default',opts:[['default','Recommended'],['az','Name, A to Z']]}]};
function fv(k,id){const g=FLT[k]().find(g=>g.id===id);const v=S.fa?.[k]?.[id];return v!=null?v:g.def}
function fActive(k){return FLT[k]().filter(g=>fv(k,g.id)!==g.def).length}
const FUNNEL='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5h16l-6.2 7.4V18l-3.6 2v-7.6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
/* Groups with more than 5 options (e.g. Museum) show as a dropdown field: type to search, pick from the list */
function fltDd(k,g,d){const cur=d[g.id]??g.def,lab=(g.opts.find(o=>o[0]===cur)||g.opts[0])[1],open=S.fdd===g.id,q=(S.fddq||'').toLowerCase();
  const list=g.opts.filter(([v,l])=>!q||l.toLowerCase().includes(q));
  return `<div class="flt-dd ${open?'open':''}"><div class="flt-ddf"><input data-fddq="${g.id}" value="${open?esc(S.fddq||''):cur===g.def?'':esc(lab)}" placeholder="${esc(open?'Type to search':lab)}" aria-label="${g.label}" role="combobox" aria-expanded="${open}" autocomplete="off"><button type="button" class="flt-ddb" data-act="fltDd" data-arg="${g.id}" aria-label="${open?'Close':'Open'} ${g.label} list" tabindex="-1">${IMG('chev-down-16')}</button></div>
    ${open?`<ul class="flt-ddl" role="listbox">${list.map(([v,l])=>`<li><button role="option" aria-selected="${cur===v}" class="${cur===v?'on':''}" data-act="fltPick" data-arg="${k}|${g.id}|${esc(v)}">${esc(l)}${cur===v?IMG('check-15'):''}</button></li>`).join('')||'<li class="flt-ddn">No matches</li>'}</ul>`:''}</div>`}
/* Applied filters as removable pills (shown after the preset pills, behind a vertical divider) */
function fltChips(k){const on=FLT[k]().filter(g=>fv(k,g.id)!==g.def);if(!on.length)return '';
  return `<span class="fchips"><i class="fchips-div" aria-hidden="true"></i>${on.map(g=>{const v=fv(k,g.id),l=(g.opts.find(o=>o[0]===v)||[v,v])[1];return `<span class="fchip">${esc(l)}<button data-act="fltChipX" data-arg="${k}|${g.id}" aria-label="Remove filter ${esc(g.label)}: ${esc(l)}" title="Remove">✕</button></span>`}).join('')}</span>`}
function searchBar(k,attr,ph,val){
  const n=fActive(k),open=S.fo===k,d=S.fd||{};
  const pop=open?`<div class="flt-pop ${S.foEnter?'enter':''}" role="dialog" aria-label="Filters"><div class="flt-h"><b>Filters</b><button class="xbtn" data-act="fltClose" aria-label="Close filters">${IMG('x-16')}</button></div>
    <div class="flt-b" data-keep="flt-${k}">${FLT[k]().map(g=>`<div class="flt-g"><span class="label">${g.label}</span>${g.opts.length>5?fltDd(k,g,d):`<div class="flt-o" role="radiogroup" aria-label="${g.label}">${g.opts.map(([v,l])=>{const on=(d[g.id]??g.def)===v;return `<button role="radio" aria-checked="${on}" class="${on?'on':''}" data-act="fltPick" data-arg="${k}|${g.id}|${esc(v)}">${esc(l)}</button>`}).join('')}</div>`}</div>`).join('')}</div>
    <div class="flt-f"><button type="button" class="btn" data-act="fltReset" data-arg="${k}">Clear</button><button type="button" class="btn primary" data-act="fltApply" data-arg="${k}">Apply filters</button></div></div>`:'';
  return `<div class="exh-search sbar"><label class="sb-in">${IMG('search-16')}<input ${attr} placeholder="${ph}" value="${esc(val||'')}" aria-label="${ph}"></label><span class="sb-fw"><button class="sb-flt ${n?'on':''}" data-act="fltOpen" data-arg="${k}" aria-label="Filters${n?`, ${n} applied`:''}" aria-expanded="${open}" title="Filters">${FUNNEL}</button>${n?`<button class="sb-n" data-act="fltReset" data-arg="${k}" aria-label="Clear ${n} filter${n===1?'':'s'}" title="Clear filters"><span class="sb-nn">${n}</span><span class="sb-nx" aria-hidden="true">✕</span></button>`:''}</span>${pop}</div>`;
}
Object.assign(ACT,{
  fltOpen(k){if(S.fo===k){S.fo=null;render();return}S.fo=k;S.fd={};FLT[k]().forEach(g=>S.fd[g.id]=fv(k,g.id));S.foEnter=true;render();S.foEnter=false},
  fltClose(){S.fo=null;S.fdd=null;render()},
  fltChipX(a){const [k,id]=a.split('|');S.fa=S.fa||{};S.fa[k]={...(S.fa[k]||{})};delete S.fa[k][id];if(k==='media'&&S.ml)S.ml.pg=1;render()},
  fltDd(id){S.fdd=S.fdd===id?null:id;S.fddq='';render();if(S.fdd)document.querySelector(`[data-fddq="${id}"]`)?.focus()},
  fltPick(a){const [k,id,...v]=a.split('|');S.fd[id]=v.join('|');S.fdd=null;S.fddq='';const st=document.querySelector('.flt-b')?.scrollTop||0;render();const b=document.querySelector('.flt-b');if(b)b.scrollTop=st},
  fltReset(k){k=k||S.fo;S.fa=S.fa||{};S.fa[k]={};S.fd={};FLT[k]().forEach(g=>S.fd[g.id]=g.def);S.fo=null;if(k==='media'&&S.ml)S.ml.pg=1;toast('Filters cleared.');render()},
  fltApply(k){k=k||S.fo;S.fa=S.fa||{};S.fa[k]={...S.fd};S.fo=null;if(k==='media'&&S.ml)S.ml.pg=1;const n=fActive(k);toast(n?`${n} filter${n===1?'':'s'} applied.`:'Filters cleared.');render()}
});
document.addEventListener('click',e=>{if(!S.fo)return;if(e.composedPath().some(n=>n.classList&&(n.classList.contains('flt-pop')||n.classList.contains('sb-flt'))))return;S.fo=null;render()},true);
function fltPlace(){const pop=document.querySelector('.flt-pop'),btn=pop&&pop.parentElement.querySelector('.sb-flt');if(!pop||!btn)return;const r=btn.getBoundingClientRect(),top=Math.max(16,Math.min(r.bottom+8,innerHeight-340));pop.style.top=top+'px';const sb=btn.closest('.exh-search')?.getBoundingClientRect()||r;pop.style.right='auto';pop.style.left=Math.max(16,Math.min(sb.left,innerWidth-pop.offsetWidth-16))+'px';pop.style.maxHeight=(innerHeight-top-16)+'px'}
addEventListener('scroll',()=>{if(S.fo)fltPlace()},true);addEventListener('resize',()=>{if(S.fo)fltPlace()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.fo){S.fo=null;render()}});
/* dropdown field: focus opens it, typing filters, click elsewhere in the pop-up or Esc closes it */
document.addEventListener('focusin',e=>{const id=e.target.dataset?.fddq;if(!id||S.fdd===id)return;S.fdd=id;S.fddq='';render();const i=document.querySelector(`[data-fddq="${id}"]`);i?.focus()});
document.addEventListener('input',e=>{const id=e.target.dataset?.fddq;if(!id)return;S.fdd=id;S.fddq=e.target.value;const pos=e.target.selectionStart,st=document.querySelector('.flt-b')?.scrollTop||0;render();const b=document.querySelector('.flt-b');if(b)b.scrollTop=st;const i=document.querySelector(`[data-fddq="${id}"]`);if(i){i.focus();i.setSelectionRange(pos,pos)}});
document.addEventListener('click',e=>{if(!S.fdd||!e.target.isConnected||e.target.closest('.flt-dd'))return;S.fdd=null;S.fddq='';const st=document.querySelector('.flt-b')?.scrollTop||0;render();const b=document.querySelector('.flt-b');if(b)b.scrollTop=st});
document.addEventListener('keydown',e=>{if(!S.fdd)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();S.fdd=null;S.fddq='';render();return}
  if(e.key==='ArrowDown'&&e.target.dataset?.fddq){e.preventDefault();document.querySelector('.flt-ddl button')?.focus()}
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&e.target.closest?.('.flt-ddl')){e.preventDefault();const b=[...document.querySelectorAll('.flt-ddl button')],i=b.indexOf(e.target);b[Math.max(0,Math.min(b.length-1,i+(e.key==='ArrowDown'?1:-1)))]?.focus()}},true);
