/* Add Section modals, redesigned (Figma yCV0qoOhyOII9F34yZk7sk):
   - 9937:66375 "Modal / Name Your Section Template": one Section Name field, template tag beside the heading.
   - 9938:66352 "Modal / Add Media": Media Library | Catalogue tabs, dropzone, search, type chips,
     media rows, Selected Media panel with x/max count and an empty state.
   Both share a header (stepper + ✕) and a footer. The stepper always shows; returning users
   (opened from the + Add Section dropdown) see 2 steps, first-time users see 3 (Choose Layout Template first).
   The screen is no longer named here: the first screen is called "Screen 1" and can be renamed later.
   Replaces asProgress / asStep2 / asStep3 (media) / asView from js/15-add-section.js. */
const AS2_TAG={md:['#ebf3fe','#cee0fd','#2c5fb2','as2-play-square'],th:['#e8f8f0','#bfe9d4','#16794f',null],cw:['#fff2e6','#fed7aa','#b4530d',null],map:['#f3edff','#ddd0fe','#6d3fd6',null]};
function as2Tag(k){return tplTag(asT(k).name,asDot(k))}/* the shared template tag (tplTag) */
function as2Steps(){return S.as.fromDd?[[2,'Name Your Section Template'],[3,'Add Media']]:[[1,'Choose Layout Template'],[2,'Name Your Section Template'],[3,'Add Media']]}
asProgress=function(step){return `<ol class="as-prog as2-prog">${as2Steps().map(([n,l],i)=>{const st=n<step?'done':n===step?'cur':'';
  const inner=`<span class="as2-n">${n<step?`<img src="${UI('as2-check')}" alt="">`:i+1}</span>${l}`;
  return `${i?'<li class="as2-dash" aria-hidden="true"></li>':''}<li class="as2-st ${st}" ${n===step?'aria-current="step"':''}>${n<step?`<button type="button" class="as2-stb" data-act="asGoStep" data-arg="${n}" title="Back to ${l}">${inner}</button>`:inner}</li>`}).join('')}</ol>`};
asStep2=function(){const a=S.as,e=a.err||{},tn=asT(a.k).name;
  return `<div class="as-b as2-b2"><div class="as2-hd"><div class="as2-hrow"><h3>Name Your Section Template</h3>${as2Tag(a.k)}</div><p>Give this section a name so you can find it in the exhibition. You can rename it later.</p></div>
    <label class="as-fg ${e.sec?'bad':''}"><input class="as-in" data-as="sec" value="${esc(a.sec||'')}" maxlength="60" aria-label="Section name" placeholder="e.g. ${tn==='Moving Display'?'Welcome Gallery':tn}">${e.sec?`<em>${e.sec}</em>`:''}</label></div>`};
const as2Tile=m=>m.img&&m.kind==='image'?`<span class="as2-tile k-image as2-ph"><img src="${m.img}" alt=""></span>`
  :`<span class="as2-tile k-${m.kind}"><img src="${UI(m.kind==='video'?'as2-youtube':AS_KIND_ICO[m.kind])}" alt=""></span>`;
{const _s3=asStep3;asStep3=function(){const a=S.as,t=asT(a.k);if(t.k==='map')return _s3();
  const tab=a.tab||'lib',kf=a.kf||t.kinds[0],q=(a.q||'').toLowerCase(),cat=a.cat||'';
  const src=MEDIA_LIB.filter(m=>t.kinds.includes(m.kind));
  const rows=src.filter(m=>m.kind===kf&&(!q||m.file.toLowerCase().includes(q))&&(tab==='lib'||!cat||m.cat===cat));
  const cats=[...new Set(src.map(m=>m.cat))];
  const meta=m=>`${m.dur?`Duration: ${m.dur}, `:''}Size: ${m.size}`;
  const cap=k=>k[0].toUpperCase()+k.slice(1);
  const allOn=rows.length&&rows.every(m=>a.sel.includes(m.id));
  return `<div class="as-b as-b3 as2-b3"><div class="as-l">
      <div class="as-tabs" role="tablist">${[['lib','Media Library'],['cat','Catalogue']].map(([k,l])=>`<button role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-act="asTab" data-arg="${k}">${l}</button>`).join('')}</div>
      ${tab==='lib'?as2Drop(t):''}
      <label class="as-q as2-q"><img src="${UI('as2-search')}" alt=""><input data-asq value="${esc(a.q||'')}" placeholder="Search files..." aria-label="Search files"></label>
      <div class="as-fr"><div class="as-kf">${t.kinds.map(k=>`<button class="${kf===k?'on':''}" data-act="asKind" data-arg="${k}" aria-pressed="${kf===k}">${cap(k)}</button>`).join('')}
        ${tab==='cat'?as2CatDd(cats,cat):''}</div>
        <label class="as-all as2-all"><input type="checkbox" class="as2-cb" data-asall ${allOn?'checked':''} ${rows.length?'':'disabled'}>Select all</label></div>
      ${tab==='cat'&&cat?`<div class="as-chips"><span class="as-chip">Category: ${esc(cat)}<button data-act="asCatClear" aria-label="Clear category">✕</button></span></div>`:''}
      <ul class="as-list as2-list">${rows.map(m=>{const on=a.sel.includes(m.id);return `<li><label class="as2-row ${on?'on':''}${(a.flash||[]).includes(m.id)?' new':''}"><input type="checkbox" class="as2-cb" data-asm="${m.id}" ${on?'checked':''}>${as2Tile(m)}<span class="as2-rt"><b>${esc(m.file)}</b><small>${meta(m)}</small></span>${tab==='lib'?`<button type="button" class="as2-del" data-act="asDelMedia" data-arg="${m.id}" aria-label="Delete ${esc(m.file)}" title="Delete">${IMG('trash-18')}</button>`:''}</label></li>`}).join('')||`<li class="as-none">${src.length?'No files match.':'Your Media Library is empty. Upload files above.'}</li>`}</ul></div>
    <div class="as-r as2-r"><div class="as2-rhd"><div class="as2-rh"><b>Selected Media</b><span class="as2-cnt">${a.sel.length}/${t.max}</span></div><p>Drag ≡ to reorder playback order</p></div>
      ${a.sel.length?`<ol class="as-selL as2-selL">${a.sel.map((id,i)=>{const m=MEDIA_LIB.find(x=>x.id===id);if(!m)return '';return `<li data-asord="${id}"><span class="as-hd" aria-hidden="true">≡</span><span class="as-no">${i+1}</span>${as2Tile(m)}<span class="as2-rt"><b>${esc(m.file)}</b><small>${m.dur?m.dur+', ':''}${m.file.split('.').pop().toUpperCase()}</small></span><button class="iconbtn sm" data-act="asUnsel" data-arg="${id}" aria-label="Remove ${esc(m.file)}">✕</button></li>`}).join('')}</ol>`
        :`<div class="as2-empty"><span class="as2-eic"><img src="${UI('as2-media-add')}" alt=""></span><b>No media selected yet</b><p>Add files from Media Library or Catalogue on the left. They'll play in the list order.</p></div>`}</div></div>`}}
asView=function(){const a=S.as,step=a.step,done=step==='done';
  const b=(cls,act,l,arg)=>`<button class="as2-btn ${cls}" data-act="${act}"${arg?` data-arg="${arg}"`:''}>${l}</button>`;
  const foot=done?`<button class="as2-btn pri" data-act="asOpenEditor">Open Section Editor</button>`
    :b('sec','asBack',step===1||(step===2&&a.fromDd)?'Cancel':'Back')+(step===3?`<span class="sp"></span>${b('ghost','asFinish','Skip for now','skip')}${b('pri','asFinish','Done')}`:`<button class="as2-btn pri" data-act="asNext" ${step===1&&!a.k?'disabled':''}>Next</button>`);
  return `<div class="scrim as-scrim"><div class="as-m as2 s${step}${a.fromDd?' dd':''}" role="dialog" aria-modal="true" aria-label="Add new section">
    ${done?`<button class="ax-x as2-x as2-okx" data-act="asClose" aria-label="Close"><img src="${UI('as2-x')}" alt=""></button>`:`<div class="as-h as2-h">${asProgress(step)}<button class="ax-x as2-x" data-act="asClose" aria-label="Close"><img src="${UI('as2-x')}" alt=""></button></div>`}
    <div class="as-body" data-keep="as">${step===1?asStep1():step===2?asStep2():step===3?asStep3():asDoneView()}</div>
    ${done?'':`<div class="as-foot as2-foot">${foot}</div>`}</div></div>`};
/* no Screen Name field any more: the first screen is "Screen 1" */
{const _n=ACT.asNext;ACT.asNext=function(){const a=S.as;if(a&&a.step===2&&!a.name.trim())a.name='Screen 1';return _n.apply(this,arguments)}}
/* Enter in the Section Name field = Next */
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&S.as&&S.as.step===2&&e.target.matches?.('[data-as="sec"]')){e.preventDefault();ACT.asNext()}});
/* Catalogue tab: Category filter uses the custom dropdown (.fss button + .fsd list), never a native select */
function as2CatDd(cats,cat){const open=!!S.as.catOpen;
  return `<div class="lang-dd compact as2-catdd"><button type="button" class="fss lang-btn as2-catb ${cat?'set':''}" data-act="asCatOpen" aria-haspopup="listbox" aria-expanded="${open}" aria-label="Category"><span class="v">${cat?esc(cat):'Category'}</span>${IMG('chev-down-16')}</button>
    ${open?`<div class="fsd lang-list as2-catl" role="listbox" aria-label="Category">${[['','All categories'],...cats.map(c=>[c,c])].map(([v,l])=>`<button type="button" role="option" aria-selected="${v===cat}" class="${v===cat?'on':''}" data-act="asCatPick" data-arg="${esc(v)}"><span>${esc(l)}</span></button>`).join('')}</div>`:''}</div>`}
Object.assign(ACT,{asCatOpen(){S.as.catOpen=!S.as.catOpen;render()},asCatPick(v){S.as.cat=v||'';S.as.catOpen=false;render()}});
{const _t=ACT.asTab;ACT.asTab=function(k){S.as.catOpen=false;return _t.apply(this,arguments)}}
document.addEventListener('click',e=>{if(S.as?.catOpen&&e.target.isConnected&&!e.target.closest('.as2-catdd')){S.as.catOpen=false;render()}});
/* Esc closes the open Category list first, not the whole modal */
addEventListener('keydown',e=>{if(e.key==='Escape'&&S.as?.catOpen){e.preventDefault();e.stopImmediatePropagation();S.as.catOpen=false;render()}},true);
/* place the open Category list under its button (fixed, so the scrolling modal body can't clip it) */
{const _r=render;render=function(){_r();const l=document.querySelector('.as2-catl'),b=document.querySelector('.as2-catb');if(!l||!b)return;const r=b.getBoundingClientRect();
  l.style.minWidth=Math.max(180,r.width)+'px';l.style.top=(r.bottom+4)+'px';l.style.left=Math.min(r.left,innerWidth-l.offsetWidth-16)+'px'}}
addEventListener('scroll',e=>{if(S.as?.catOpen&&e.target.closest?.('.as-body')){S.as.catOpen=false;render()}},true);
/* Smooth step changes (name ⇄ media, and choose ⇄ name): the modal eases to its new size, the new
   step's content slides in from the direction of travel, and the stepper circles / labels fade between
   states instead of snapping. Skipped when the visitor prefers reduced motion. */
let as2Last=null;
const AS2_EASE='cubic-bezier(.22,1,.36,1)';
{const _r=render;render=function(){const m0=document.querySelector('.as-m'),prev=as2Last;
  const r0=m0?m0.getBoundingClientRect():null;
  const st0=[...document.querySelectorAll('.as2-st')].map(li=>{const n=li.querySelector('.as2-n'),cs=getComputedStyle(li),ns=n?getComputedStyle(n):null;return {cls:li.className,color:cs.color,bg:ns?.backgroundColor,nc:ns?.color}});
  _r();
  const a=S.as,m=document.querySelector('.as-m');as2Last=a&&m?a.step:null;
  if(!a||!m||prev==null||prev===a.step||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const ord=s=>s==='done'?4:s,fwd=ord(a.step)>ord(prev),r1=m.getBoundingClientRect();
  if(r0&&(Math.abs(r0.height-r1.height)>1||Math.abs(r0.width-r1.width)>1))
    m.animate([{width:r0.width+'px',height:r0.height+'px'},{width:r1.width+'px',height:r1.height+'px'}],{duration:380,easing:AS2_EASE});
  m.querySelector('.as-body')?.animate([{opacity:0,transform:`translateX(${fwd?24:-24}px)`},{opacity:1,transform:'none'}],{duration:320,delay:70,easing:AS2_EASE,fill:'backwards'});
  [...m.querySelectorAll('.as2-st')].forEach((li,i)=>{const o=st0[i];if(!o||o.cls===li.className)return;
    const n=li.querySelector('.as2-n'),cs=getComputedStyle(li),ns=getComputedStyle(n);
    li.animate([{color:o.color},{color:cs.color}],{duration:320,easing:AS2_EASE});
    n.animate([{backgroundColor:o.bg,color:o.nc,transform:'scale(.82)'},{backgroundColor:ns.backgroundColor,color:ns.color,transform:'scale(1)'}],{duration:360,easing:'cubic-bezier(.34,1.56,.64,1)'});
    const ic=n.querySelector('img');if(ic)ic.animate([{opacity:0,transform:'scale(.4) rotate(-20deg)'},{opacity:1,transform:'none'}],{duration:320,delay:80,easing:AS2_EASE,fill:'backwards'})});
  m.querySelectorAll('.as2-dash').forEach(d=>d.animate([{transform:`scaleX(${fwd?0:1.6})`,transformOrigin:fwd?'left':'right'},{transform:'scaleX(1)'}],{duration:340,easing:AS2_EASE}))}}
/* keep each scrolling list where it was when the modal re-renders (ticking a file, removing one) */
{const _r=render;render=function(){const q=['.as2-list','.as2-selL'],y=q.map(s=>document.querySelector(s)?.scrollTop||0),k=S.as&&`${S.as.tab}|${S.as.kf}|${S.as.q}|${S.as.cat}`,same=k&&k===render._asK;_r();render._asK=k;
  q.forEach((s,i)=>{const el=document.querySelector(s);if(el&&(same||i===1))el.scrollTop=y[i]})}}
/* Upload feedback in the dropzone (Figma Uploader Square 8490:801 "Uploading"): the upload icon turns
   into a spinner with "Uploading…" + file name, then a success tick "Upload complete", and only then
   are the files added to the list (briefly highlighted) and selected */
function as2Drop(t){const u=S.as.up,cap=k=>k[0].toUpperCase()+k.slice(1);
  if(u)return `<div class="as2-drop up-${u.phase}" role="status" aria-live="polite">${u.phase==='loading'
    ?`<span class="as2-spin"><img src="${UI('as2-spinner')}" alt=""></span><span class="as2-dc as2-upt"><b>Uploading…</b><small>${esc(u.name)}</small></span>`
    :`<span class="as2-ok"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="as2-dc as2-upt"><b>Upload complete</b><small>${esc(u.name)} added to your Media Library</small></span>`}</div>`;
  return `<div class="as2-drop" data-asdrop="media">${upIco()}<span class="as2-dc"><b>Choose your file(s) or drag and drop</b><small>${t.kinds.map(cap).join(' / ')}</small></span><input type="file" multiple accept="${t.kinds.map(k=>k+'/*').join(',')}" data-asfile="media" class="as-drop-in" aria-label="Upload files"></div>`}
{const _f=asFiles;asFiles=function(kind,files){const a=S.as;if(kind!=='media'||!a||a.up)return _f(kind,files);
  const t=asT(a.k),arr=[...(files||[])].filter(f=>t.kinds.includes(f.type.split('/')[0]));if(!arr.length)return _f(kind,files);
  const name=arr.length===1?arr[0].name:`${arr.length} files`,before=new Set(MEDIA_LIB.map(m=>m.id));
  a.up={phase:'loading',name};render();
  setTimeout(()=>{if(S.as!==a)return;a.up.phase='done';render();
    setTimeout(()=>{if(S.as!==a)return;a.up=null;_f(kind,arr);a.flash=MEDIA_LIB.filter(m=>!before.has(m.id)).map(m=>m.id);render();
      const row=document.querySelector('.as2-row.new');row?.scrollIntoView({block:'nearest',behavior:'smooth'});
      setTimeout(()=>{if(S.as===a){a.flash=[];document.querySelectorAll('.as2-row.new').forEach(r=>r.classList.remove('new'))}},1600)},900)},1300)}}
/* Media Library rows: bin deletes the file, after an "Are you sure?" (it leaves the Media Library too) */
ACT.asDelMedia=function(id){const m=MEDIA_LIB.find(x=>x.id===id);if(!m)return;S.modal={kind:'asDelMedia',id,name:m.file};render()};
ACT.asDelMediaYes=function(){const id=S.modal?.id,i=MEDIA_LIB.findIndex(x=>x.id===id);S.modal=null;if(i<0){render();return}
  const [m]=MEDIA_LIB.splice(i,1),a=S.as,wasSel=a?a.sel.indexOf(id):-1;if(a&&wasSel>=0)a.sel.splice(wasSel,1);
  toast(`${m.file} deleted from the Media Library.`,()=>{MEDIA_LIB.splice(i,0,m);if(S.as&&wasSel>=0)S.as.sel.splice(wasSel,0,id);render()})};
{const _m=modal;modal=function(){const h=_m(),d=S.modal;if(d?.kind!=='asDelMedia')return h;
  return h+`<div class="scrim as2-dscrim"><div class="modal dialog" role="alertdialog" aria-modal="true" aria-labelledby="as2-dt" aria-describedby="as2-dp"><h2 id="as2-dt">Are you sure?</h2><p id="as2-dp">Deleting <b>${esc(d.name)}</b> removes it from the Media Library as well.</p><div class="m-foot"><button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn danger-solid" data-act="asDelMediaYes">Delete</button></div></div></div>`}}
/* Selected Media reorder: pointer drag instead of the browser's drag image (which showed white corners).
   The item lifts and follows the pointer; the others slide out of the way; on release it eases into its
   slot and the order is saved. The list auto-scrolls near its edges. Keyboard: Alt+↑/↓ on a focused item. */
let as2Drag=null;
document.addEventListener('pointerdown',e=>{const li=e.target.closest?.('.as2-selL li[data-asord]');if(!li||e.button!==0||e.target.closest('button'))return;
  const list=li.parentElement,items=[...list.querySelectorAll('li[data-asord]')];
  as2Drag={li,list,items,from:items.indexOf(li),to:items.indexOf(li),y0:e.clientY,s0:list.scrollTop,on:false,rects:items.map(x=>x.getBoundingClientRect()),pid:e.pointerId}});
document.addEventListener('pointermove',e=>{const d=as2Drag;if(!d||e.pointerId!==d.pid)return;
  const dy=e.clientY-d.y0+(d.list.scrollTop-d.s0);
  if(!d.on){if(Math.abs(dy)<4)return;d.on=true;try{d.li.setPointerCapture(e.pointerId)}catch(_){}Object.assign(d.li.style,{zIndex:'5',transition:'box-shadow .18s',background:'#fff',borderColor:'#cad5e2',boxShadow:'0 10px 24px -6px rgba(2,6,24,.22)',cursor:'grabbing'});d.list.style.cursor='grabbing';d.list.style.overflowX='hidden';document.body.style.userSelect='none'}
  e.preventDefault();d.li.style.transform=`translateY(${dy}px) scale(1.02)`;
  const r=d.rects,step=r.length>1?r[1].top-r[0].top:r[0].height+6,c=r[d.from].top+r[d.from].height/2+dy;
  let to=d.from;r.forEach((x,i)=>{const mid=x.top+x.height/2;if(i>d.from&&c>mid)to=i;if(i<d.from&&c<mid&&to===d.from)to=i});
  if(c<r[0].top)to=0;d.to=to;
  d.items.forEach((x,i)=>{if(x===d.li)return;const sh=d.from<to&&i>d.from&&i<=to?-step:d.from>to&&i>=to&&i<d.from?step:0;x.style.transform=sh?`translateY(${sh}px)`:''});
  const lr=d.list.getBoundingClientRect();clearInterval(d.auto);
  if(e.clientY<lr.top+28||e.clientY>lr.bottom-28){const v=e.clientY<lr.top+28?-8:8;d.auto=setInterval(()=>{d.list.scrollTop+=v},16)}},{passive:false});
function as2DragEnd(e){const d=as2Drag;if(!d||(e&&e.pointerId!==d.pid))return;as2Drag=null;clearInterval(d.auto);document.body.style.userSelect='';
  if(!d.on)return;const r=d.rects,step=r.length>1?r[1].top-r[0].top:0,final=(d.to-d.from)*step;
  d.li.style.transition='transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s';d.li.style.boxShadow='none';d.li.style.transform=`translateY(${final}px)`;
  setTimeout(()=>{const s=S.as?.sel;if(s&&d.to!==d.from){s.splice(d.to,0,...s.splice(d.from,1))}render()},200)}
document.addEventListener('pointerup',as2DragEnd);document.addEventListener('pointercancel',as2DragEnd);
/* keyboard reorder */
document.addEventListener('keydown',e=>{const li=e.target.closest?.('.as2-selL li[data-asord]');if(!li||!e.altKey||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();
  const s=S.as.sel,i=s.indexOf(li.dataset.asord),j=i+(e.key==='ArrowUp'?-1:1);if(j<0||j>=s.length)return;s.splice(j,0,...s.splice(i,1));render();document.querySelector(`.as2-selL li[data-asord="${li.dataset.asord}"]`)?.focus()});
{const _v=asStep3;asStep3=function(){return _v().replace(/<li data-asord="/g,'<li tabindex="0" aria-label="Drag to reorder, or Alt plus arrow keys" data-asord="')}}
document.addEventListener('dragstart',e=>{if(e.target.closest?.('.as2-selL'))e.preventDefault()});
/* stepper: a finished step's title goes back to that step */
ACT.asGoStep=function(n){const a=S.as;n=+n;if(!a||!(n<a.step))return;a.step=n;a.err={};render();if(n===2)setTimeout(()=>document.querySelector('[data-as="sec"]')?.focus(),50)};
/* Success step: the tick draws itself inside a circle that pops in; copy says "New section created" */
{const _d=asDoneView;asDoneView=function(){return _d()
  .replace('<span class="as-okc">','<span class="as-okc as2-okc">')
  .replace('<path d="M5 12.5l4.5 4.5L19 7.5"','<path class="as2-tick" pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"')
  .replace('<h3>New Section &amp; Screen created!</h3>','<h3>New section created</h3>')
  .replace(/<p>Your new section &amp; screen is ready to be viewed\.<\/p>\s*<div class="as-info teal">(?:<img[^>]*>)?([^<]*)<\/div>/,(m,tip)=>`<p>Your new section is ready.<br>${tip.trim()}</p>`)
  .replace(/<\/div>\s*$/,'<button class="as2-btn pri as2-okgo" data-act="asOpenEditor">Open Section Editor</button></div>')}}
