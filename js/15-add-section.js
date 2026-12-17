/* Add Section flow (Figma 7205:27869 "Add New Section Modal" + "Add Section Dropdown" 7812:35796)
   - "+ Add Section" in the Sections header opens a small dropdown: pick a template, then "Add section".
   - That opens the modal at step 2 (Name & Configure). "Add your first section" (empty state) opens step 1.
   - Step 1 Choose Layout Template, step 2 Screen name + Screen ID, step 3 Add Media
     (Interactive Map uploads a map instead), then "New Section & Screen created!".
   - One template per section; more screens are added later from the section.
   State: S.asDd (dropdown), S.as (modal). New sections live in EXH_NEW_SECS[exhibition key]. */
const AS_TPL=[
  {k:'md',name:'Moving Display',dd:'Full-screen looping media cycle',card:'A full-screen looping carousel cycling through media like videos, images, or audio content.',ico:'as-play',kinds:['video','image','audio'],max:50},
  {k:'th',name:'Thematic Display',dd:'Themed sections with title, image and caption',card:'Media layout that when tapped on, reveals the full media asset and supporting caption.',ico:'as-swatches',kinds:['image','video'],max:12},
  {k:'cw',name:'Collections Wall',dd:'Extensive grid for large artefact catalogues',card:'An extensive collection of tiles that presents multiple media artefacts at once.',ico:'as-grid',kinds:['image'],max:60},
  {k:'map',name:'Interactive Map',dd:'Discover points of interest through map hotspots',card:'An interactive map module that lets users discover points of interest on a map.',ico:'as-map',kinds:[],max:1}];
const AS_DOT={md:'#3b82f6',map:'#8b5cf6'};
const asT=k=>AS_TPL.find(t=>t.k===k);
const asDot=k=>AS_DOT[k]||GAL[k]?.dot||'#3a94a4';
const EXH_NEW_SECS={};
const asSecs=()=>EXH_NEW_SECS[EXH.key]||(EXH_NEW_SECS[EXH.key]=[]);
const asIsNewExh=()=>!!EXHS.find(x=>x.key===EXH.key)?.ax;
const AS_KIND_ICO={video:'ax-video',image:'ax-img-12',audio:'ax-mic'};

/* sections list: sample sections (only for sample exhibitions) + the ones added here */
{const _s=exhSections;exhSections=function(){return [...(asIsNewExh()?[]:_s()),...asSecs()]}}

/* ---------- card illustrations (Figma "Section Cards") ---------- */
function asArt(k){
  if(k==='md')return `<span class="as-art a-md"><i class="on"><b></b></i><i><b></b></i></span>`;
  if(k==='th')return `<span class="as-art a-th"><span class="as-tg"><i></i><i class="on"></i><i></i><i></i></span><span class="as-rv"><i></i><s></s><s class="sh"></s></span></span>`;
  if(k==='cw')return `<span class="as-art a-cw">${Array.from({length:12},(_,i)=>`<i class="${i===5?'on':''}"></i>`).join('')}</span>`;
  return `<span class="as-art a-map"><img src="${UI('as-map-art')}" alt=""></span>`}
const asIco=k=>`<span class="as-ico"><img src="${UI(asT(k).ico)}" alt=""></span>`;

/* ---------- header dropdown ---------- */
function asDdView(){const sel=S.asDd.k;
  return `<div class="as-dd" role="dialog" aria-label="Add section"><div class="as-dd-h"><b>Add section</b><span>Pick a layout template</span></div>
    <div class="as-dd-l" role="menu">${AS_TPL.map(t=>`<button class="as-dd-o" role="menuitem" data-act="asDdPick" data-arg="${t.k}">${asIco(t.k)}<span><b>${t.name}</b><small>${t.dd}</small></span></button>`).join('')}</div>
  </div>`}
function asDdPlace(){const d=document.querySelector('.as-dd'),b=document.querySelector('[data-act="exhAddSection"]');if(!d||!b)return;const r=b.getBoundingClientRect();
  d.style.top=(r.bottom+8)+'px';d.style.left=Math.max(16,Math.min(r.right-d.offsetWidth,innerWidth-d.offsetWidth-16))+'px'}

/* ---------- modal ---------- */
function asProgress(step){const L=['Choose Layout Templates','Name Section & Screen','Add Media'];
  return `<ol class="as-prog">${L.map((l,i)=>{const n=i+1,st=n<step?'done':n===step?'cur':'';return `${i?'<li class="as-dash" aria-hidden="true"></li>':''}<li class="as-st ${st}" ${n===step?'aria-current="step"':''}><span class="as-n">${n<step?'<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>':n}</span>${l}</li>`}).join('')}</ol>`}
function asTplRow(right,inHead){if(S.as.fromDd&&!inHead)return '';/* returning users: the template is the modal title instead */
  const t=asT(S.as.k),ly=LAYOUTS.find(l=>l.k===t.k);return `<div class="as-tr${inHead?' in-h':''}">${asIco(t.k)}<span><b>${t.name}</b><small>${ly?ly.sub:t.dd}</small></span>${right||''}</div>`}
function asStep1(){const a=S.as;return `<div class="as-b"><div class="as-t"><h3>Choose a Layout Template</h3><p>Select a Layout Template to add in this exhibition for ${asSecs().length||exhSections().length?'your new':'your first'} section, you may choose to add more later.</p></div>
  <div class="as-grid" role="radiogroup" aria-label="Layout templates">${AS_TPL.map(t=>`<button class="as-card ${a.k===t.k?'on':''}" role="radio" aria-checked="${a.k===t.k}" data-act="asPick" data-arg="${t.k}">${asArt(t.k)}<span class="as-cn">${asIco(t.k)}<b>${t.name}</b></span><small>${t.card}</small></button>`).join('')}</div></div>`}
function asStep2(){const a=S.as,e=a.err||{},tn=asT(a.k).name;return `<div class="as-b"><span class="as-tpltag" style="--c:${asDot(a.k)}">${asIco(a.k)}<b>${tn}</b></span><div class="as-t"><h3>Name Your Section Template</h3><p>Give this section a name so you can find it in the exhibition. You can rename it later.</p></div>
  <div class="as-f2 as-f2-stack"><label class="as-fg ${e.sec?'bad':''}"><input class="as-in" data-as="sec" aria-label="Section name" value="${esc(a.sec||'')}" maxlength="60" placeholder="e.g. ${tn==='Moving Display'?'Welcome Gallery':tn}">${e.sec?`<em>${e.sec}</em>`:''}</label></div></div>`}
ACT.asTipClose=function(){store.set('as-tip-screens',true);render()};
function asStep3(){const a=S.as,t=asT(a.k);
  if(t.k==='map')return `<div class="as-b"><div class="as-t"><h3>Upload Map${as2Tag(a.k)}</h3><p>Upload the base map for this screen. You place hotspots on it in the section editor.</p></div>
    ${a.map?`<div class="as-mapf"><img src="${a.map.url}" alt=""><span><b>${esc(a.map.name)}</b><small>Base map</small></span><button class="iconbtn sm" data-act="asMapRemove" aria-label="Remove map">✕</button></div>`
      :`<div class="as-drop big" data-asdrop="map">${upIco()}<b>Choose your map or drag and drop</b><small>JPEG or PNG, 16:9 works best on the kiosk</small><label class="ax-browse"><img src="${UI('ax-plus')}" alt="">Browse files<input type="file" accept="image/jpeg,image/png" data-asfile="map" hidden></label></div>`}</div>`;
  const tab=a.tab||'lib',kf=a.kf||t.kinds[0],q=(a.q||'').toLowerCase(),cat=a.cat||'';
  const src=MEDIA_LIB.filter(m=>t.kinds.includes(m.kind));
  const rows=src.filter(m=>m.kind===kf&&(!q||m.file.toLowerCase().includes(q))&&(tab==='lib'||!cat||m.cat===cat));
  const cats=[...new Set(src.map(m=>m.cat))];
  const meta=m=>`${m.dur?`Duration: ${m.dur}, `:''}Size: ${m.size}`;
  const thumb=m=>`<span class="as-th k-${m.kind}">${m.img&&m.kind==='image'?`<img class="as-photo" src="${m.img}" alt="">`:`<img src="${UI(AS_KIND_ICO[m.kind])}" alt="">`}</span>`;
  const allOn=rows.length&&rows.every(m=>a.sel.includes(m.id));
  return `<div class="as-b as-b3">
    <div class="as-l"><div class="as-t"><h3>Add Media${as2Tag(a.k)}${a.fromDd?'':`<span class="as-cnt">${a.sel.length}/${t.max} selected</span>`}</h3><p>Add media to your screen from Media Library or Catalogue</p></div>
      <div class="as-tabs" role="tablist">${[['lib','Media Library'],['cat','Catalogue']].map(([k,l])=>`<button role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-act="asTab" data-arg="${k}">${l}</button>`).join('')}</div>
      <label class="as-q">${IMG('search-16')}<input data-asq value="${esc(a.q||'')}" placeholder="Search files..." aria-label="Search files"></label>
      <div class="as-fr"><div class="as-kf">${t.kinds.map(k=>`<button class="${kf===k?'on':''}" data-act="asKind" data-arg="${k}" aria-pressed="${kf===k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}
        ${tab==='cat'?`${ddField({id:'as-cat',cur:cat||'',opts:[['','All categories'],...cats],pick:'asCatPick',label:'Category'})}`:''}</div>
        <label class="as-all"><input type="checkbox" data-asall ${allOn?'checked':''} ${rows.length?'':'disabled'}>Select all</label></div>
      ${tab==='cat'&&cat?`<div class="as-chips"><span class="as-chip">Category: ${esc(cat)}<button data-act="asCatClear" aria-label="Clear category">✕</button></span></div>`:''}
      ${tab==='lib'?`<div class="as-drop" data-asdrop="media">${upIco()}<b>Choose your file(s) or drag and drop</b><small>${t.kinds.map(k=>k[0].toUpperCase()+k.slice(1)).join(', ')}</small><input type="file" multiple accept="${t.kinds.map(k=>k+'/*').join(',')}" data-asfile="media" class="as-drop-in" aria-label="Upload files"></div>`:''}
      <ul class="as-list">${rows.map(m=>{const on=a.sel.includes(m.id);return `<li><label class="as-row ${on?'on':''}"><input type="checkbox" data-asm="${m.id}" ${on?'checked':''}>${thumb(m)}<span class="as-rt"><b>${esc(m.file)}</b><small>${meta(m)}</small></span><span class="as-tag">${tab==='cat'?'Catalogue':'Library'}</span></label></li>`}).join('')||`<li class="as-none">${src.length?'No files match.':'Your Media Library is empty. Upload files above.'}</li>`}</ul></div>
    <div class="as-r"><div class="as-rh"><b>Selected Media</b><span class="pillc">${a.sel.length}</span></div><p class="as-rs">Drag ≡ to reorder playback order</p>
      <ol class="as-selL">${a.sel.map((id,i)=>{const m=MEDIA_LIB.find(x=>x.id===id);if(!m)return '';return `<li draggable="true" data-asord="${id}"><span class="as-hd" aria-hidden="true">≡</span><span class="as-no">${i+1}</span>${thumb(m)}<span class="as-rt"><b>${esc(m.file)}</b><small>${m.dur?m.dur+', ':''}${m.file.split('.').pop().toUpperCase()}</small></span><button class="iconbtn sm" data-act="asUnsel" data-arg="${id}" aria-label="Remove ${esc(m.file)}">✕</button></li>`}).join('')||'<li class="as-none">Nothing selected yet.</li>'}</ol>
      <div class="as-bar"><i style="width:${Math.min(100,a.sel.length/t.max*100)}%"></i></div><small class="as-bn">${a.sel.length} of ${t.max} items</small></div></div>`}
function asDoneView(){const a=S.as;return `<div class="as-ok"><span class="as-okc"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  <h3>New Section &amp; Screen created!</h3><p>Your new section &amp; screen is ready to be viewed.</p>
  <div class="as-info teal">${IMG('settings-16')}Open the editor to ${a.skipped?'start adding media and fields to your screen':'add fields and fine-tune your screen'}.</div></div>`}
function asView(){const a=S.as,step=a.step;
  const foot=step==='done'?`<button class="btn ax-btn" data-act="asClose">Back to Sections</button><button class="btn primary ax-btn" data-act="asOpenEditor">Open Section Editor</button>`
    :`<button class="btn cancel" data-act="asBack">${step===1||(step===2&&a.fromDd)?'Cancel':'Back'}</button>${step===3?`<span class="sp"></span><button class="btn ghost ax-btn" data-act="asFinish" data-arg="skip">Skip for now</button><button class="btn primary ax-btn" data-act="asFinish">Done</button>`:`<button class="btn primary ax-btn" data-act="asNext" ${step===1&&!a.k?'disabled':''}>Next</button>`}`;
  return `<div class="scrim as-scrim"><div class="as-m s${step}${a.fromDd?' dd':''}" role="dialog" aria-modal="true" aria-label="Add new section">
    ${step==='done'?'':`<div class="as-h">${a.fromDd?`<span class="as-hsp">${step===3&&a.k!=='map'?`<span class="as-cnt">${a.sel.length}/${asT(a.k).max} selected</span>`:''}</span>`/* returning users: no template title (the section gets its own name), no stepper */:asProgress(step)}<button class="ax-x" data-act="asClose" aria-label="Close">${IMG('ax-x')}</button></div>`}
    <div class="as-body" data-keep="as">${step===1?asStep1():step===2?asStep2():step===3?asStep3():asDoneView()}</div>
    <div class="as-foot ${step==='done'?'c':''}">${foot}</div></div></div>`}

/* ---------- actions ---------- */
function asNextId(){const used=exhSections().flatMap(s=>s.screens.map(r=>+r.id)).filter(n=>!isNaN(n));return String(Math.max(100,...used)+1)}
function asOpen(k,step,fromDd){S.asDd=null;S.as={k:k||null,step,fromDd:!!fromDd,sec:'',name:'',id:'',idHint:asNextId(),sel:[],err:{},tab:'lib'};render();if(step===2)setTimeout(()=>document.querySelector('[data-as="sec"]')?.focus(),50)}
function asCreate(skipped){const a=S.as,t=asT(a.k),n=exhSections().length+1,now=new Date(),d=fmtD(now);
  const items=a.sel.map(id=>MEDIA_LIB.find(m=>m.id===id)).filter(Boolean);
  const names=exhSections().map(s=>s.name);let nm=(a.sec||'').trim();if(!nm){nm=t.name;let i=2;while(names.includes(nm))nm=`${t.name} ${i++}`}
  const sec={key:nid('ns'),tk:a.k,name:nm,tpl:t.name,dot:asDot(a.k),icon:a.k==='map'?'section-map':'md-role-standard',status:'draft',
    screens:[{n:a.name.trim()||'Screen 1',sub:a.k==='map'?(a.map?'Map uploaded':'No map yet'):`${items.length} media item${items.length===1?'':'s'}`,id:a.id.trim(),c:d,ct:now.toTimeString().slice(0,5),m:d,by:['EK','Erin K.','var(--brand-base)'],mscr:0}],media:items,map:a.map||null};
  asSecs().push(sec);a.created=sec.key;a.skipped=skipped;a.step='done';render()}
Object.assign(ACT,{
  exhAddSection(){S.asDd=S.asDd?null:{k:null};render()},
  asDdPick(k){asOpen(k,2,true)},/* picking a template goes straight to Name & Configure (no footer step) */
  asDdClose(){S.asDd=null;render()},
  asDdGo(){asOpen(S.asDd.k,2,true)},
  asFirst(){asOpen(null,1)},
  asLearn(){toast('Help articles are not part of this prototype yet.')},
  asPick(k){S.as.k=k;render()},
  asClose(){S.as=null;render()},
  asBack(){const a=S.as;if(a.step===1||(a.step===2&&a.fromDd)){S.as=null;render();return}a.step--;a.err={};render()},
  asNext(){const a=S.as;if(a.step===1){if(!a.k)return;a.step=2;render();setTimeout(()=>document.querySelector('[data-as="sec"]')?.focus(),50);return}
    if(a.step===2){const e={},sn=(a.sec||'').trim();if(!sn)e.sec='Give the section a name.';else if(exhSections().some(s=>s.name.toLowerCase()===sn.toLowerCase()))e.sec='Another section already has this name.';a.id=a.idHint;/* Screen ID is left out of this step for now; an ID is assigned automatically */
      a.err=e;if(Object.keys(e).length){render();return}a.step=3;render()}},
  asTab(k){S.as.tab=k;S.as.cat='';render()},
  asKind(k){S.as.kf=k;render()},
  asCatClear(){S.as.cat='';render()},
  asUnsel(id){S.as.sel=S.as.sel.filter(x=>x!==id);render()},
  asMapRemove(){S.as.map=null;render()},
  asFinish(v){asCreate(v==='skip'||(!S.as.sel.length&&!S.as.map))},
  asOpenEditor(){const a=S.as,sec=asSecs().find(s=>s.key===a.created);S.as=null;S.page='exh';ACT.exhOpen(sec.key);toast(`${sec.name} added as a Draft with 1 screen.`)}
});
/* new sections: screens open the sample editor of the same template; adding screens / details are later work */
{const _o=ACT.exhOpen;ACT.exhOpen=function(arg){const k=String(arg).split('|')[0],s=asSecs().find(x=>x.key===k);if(!s){S.nsOpen=null;return _o.apply(this,arguments)}S.nsOpen=s.key;_o(s.tk);toast(`This prototype opens the sample ${s.tpl} editor for new sections.`)}}
{const _a=ACT.exhAddDisplay;ACT.exhAddDisplay=function(k){if(!asSecs().some(x=>x.key===k))return _a(k);toast('Adding more screens to a new section isn\'t part of this prototype yet.')}}
{const _d=ACT.exhSectionDlg;ACT.exhSectionDlg=function(){if(!asSecs().some(x=>x.key===S.exhFolder))return _d();toast('Section details for new sections aren\'t part of this prototype yet.')}}

/* Sections page: Figma empty state when an exhibition has no sections yet */
{const _v=exhView;exhView=function(){const h=_v();if(exhSections().length||S.exhFolder)return h;
  return h.replace(/<\/section>\s*$/,`<div class="as-empty"><span class="as-sk"><i></i><i></i><i></i></span><h3>No sections yet</h3><p>Add your first section to get started.<br>Pick a Layout Template, give it a name, and configure your screens.</p><div class="es-acts"><button class="es-btn" data-act="asFirst"><img src="${UI('es-plus')}" alt="">Add your first section</button><button class="es-btn sec" data-act="asLearn">Learn about Layout Templates<img src="${UI('es-arrow')}" alt=""></button></div></div></section>`)}}

/* render: dropdown + modal on top, dropdown placed under the button */
{const _m=modal;modal=function(){return (S.asDd&&S.page==='exh'?asDdView():'')+(S.as?asView():'')+_m()}}
{const _r=render;render=function(){const had=!!document.querySelector('.as-m'),hadDd=!!document.querySelector('.as-dd');_r();if(S.asDd)asDdPlace();
  if(had){const s=document.querySelector('.as-scrim'),m=document.querySelector('.as-m');if(s)s.style.animation='none';if(m)m.style.animation='none'}
  if(hadDd){const d=document.querySelector('.as-dd');if(d)d.style.animation='none'}}}
addEventListener('resize',()=>{if(S.asDd)asDdPlace()});addEventListener('scroll',()=>{if(S.asDd)asDdPlace()},true);

/* typing, checkboxes, uploads, reorder, outside click, Escape */
document.addEventListener('input',e=>{if(!S.as)return;const el=e.target;
  if(el.dataset.as){S.as[el.dataset.as]=el.dataset.as==='id'?el.value.replace(/\D/g,''):el.value;if(el.dataset.as==='id'&&el.value!==S.as.id)el.value=S.as.id;if(S.as.err?.[el.dataset.as]){delete S.as.err[el.dataset.as];const g=el.closest('.as-fg');g.classList.remove('bad');g.querySelector('em')?.remove()}return}
  if(el.dataset.asq!==undefined){S.as.q=el.value;const pos=el.selectionStart;render();const i=document.querySelector('[data-asq]');if(i){i.focus();i.setSelectionRange(pos,pos)}}});
document.addEventListener('change',e=>{if(!S.as)return;const el=e.target,a=S.as,t=asT(a.k);
  if(el.dataset.asm){const id=el.dataset.asm;if(el.checked){if(a.sel.length>=t.max){el.checked=false;toast(`${t.name} screens hold up to ${t.max} items.`);return}a.sel.push(id)}else a.sel=a.sel.filter(x=>x!==id);render();return}
  if(el.dataset.asall!==undefined){const ids=[...document.querySelectorAll('[data-asm]')].map(i=>i.dataset.asm);if(el.checked){ids.forEach(id=>{if(!a.sel.includes(id)&&a.sel.length<t.max)a.sel.push(id)})}else a.sel=a.sel.filter(x=>!ids.includes(x));render();return}
  if(el.dataset.ascat!==undefined){a.cat=el.value;render();return}
  if(el.dataset.asfile){asFiles(el.dataset.asfile,el.files);el.value=''}});
function asFiles(kind,files){const a=S.as,t=asT(a.k);if(!files?.length)return;
  if(kind==='map'){const f=files[0];if(!/^image\/(jpeg|png)$/.test(f.type)){toast('Use a JPEG or PNG map.');return}a.map={name:f.name,url:URL.createObjectURL(f)};render();return}
  let added=0;[...files].forEach(f=>{const k=f.type.split('/')[0];if(!t.kinds.includes(k))return;const m={id:nid('ml'),file:f.name,kind:k,size:(f.size/1048576).toFixed(1)+' MB',img:k==='image'?URL.createObjectURL(f):null,cat:'Uncategorised',exh:EXH.name,by:'Erin K.',date:'Today'};MEDIA_LIB.unshift(m);if(a.sel.length<t.max){a.sel.push(m.id);added++}});
  if(added){a.kf=MEDIA_LIB.find(m=>m.id===a.sel[a.sel.length-1]).kind;toast(`${added} file${added===1?'':'s'} uploaded to the Media Library and selected.`)}else toast(`${t.name} takes ${t.kinds.join(', ')} files.`)}
document.addEventListener('dragover',e=>{const z=e.target.closest?.('[data-asdrop]');if(z){e.preventDefault();z.classList.add('over')}});
document.addEventListener('dragleave',e=>{e.target.closest?.('[data-asdrop]')?.classList.remove('over')});
document.addEventListener('drop',e=>{const z=e.target.closest?.('[data-asdrop]');if(!z||!S.as)return;e.preventDefault();asFiles(z.dataset.asdrop,e.dataTransfer.files)});
let asDrag=null;
document.addEventListener('dragstart',e=>{const li=e.target.closest?.('[data-asord]');if(li){asDrag=li.dataset.asord;e.dataTransfer.effectAllowed='move'}});
document.addEventListener('dragover',e=>{if(!asDrag)return;const li=e.target.closest?.('[data-asord]');if(li){e.preventDefault()}});
document.addEventListener('drop',e=>{if(!asDrag)return;const li=e.target.closest?.('[data-asord]');if(li&&li.dataset.asord!==asDrag){e.preventDefault();const s=S.as.sel,from=s.indexOf(asDrag),to=s.indexOf(li.dataset.asord);s.splice(to,0,...s.splice(from,1));render()}asDrag=null});
document.addEventListener('click',e=>{if(S.asDd&&e.target.isConnected&&!e.target.closest('.as-dd,[data-act="exhAddSection"]')){S.asDd=null;render()}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||S.modal)return;if(S.as){e.preventDefault();e.stopImmediatePropagation();S.as=null;render();return}if(S.asDd){e.preventDefault();e.stopImmediatePropagation();S.asDd=null;render()}},true);
/* Explore templates: a row of the 4 layout templates above the section folders, so curators
   see what a section can be. Clicking a tile starts Add Section with that template (step 2). */
const XT_COL={md:['#e6edff','#4f6bed'],th:['#dff5ea','#22b07d'],cw:['#ffeedf','#f0883e'],map:['#efe6ff','#8b5cf6']};
function xtRow(){return `<div class="xt xt-card"><button class="xt-hide" data-act="xtHide" title="Hide Explore templates. You can always find the templates in Layout Templates."><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10.4 10.4 0 0 1 12 5c5 0 8.6 4.1 9.6 6.4.2.4.2.8 0 1.2-.5 1-1.4 2.4-2.7 3.6M6.6 6.6C4.6 7.9 3.2 9.8 2.4 11.4c-.2.4-.2.8 0 1.2C3.4 14.9 7 19 12 19c1.8 0 3.4-.5 4.8-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Hide</button><div class="xt-head"><span class="dlabel">Explore templates</span><span class="xt-hint">Each section uses one template. Pick one to add a section.</span></div>
  <div class="xt-grid">${AS_TPL.map(t=>{const [bg,c]=XT_COL[t.k];return `<button class="xt-tile" style="--bg:${bg};--c:${c}" data-act="xtPick" data-arg="${t.k}" title="${t.card}"><span class="xt-t"><b>${t.name}</b><small>${t.dd}</small></span><span class="xt-art" aria-hidden="true"><i class="xt-back"></i><span class="xt-front">${asArt(t.k)}</span></span></button>`}).join('')}</div></div>`}
/* Clicking a card first explains the template (S.xtInfo), then "Use this template" starts Add Section */
const AS_INFO={
  md:{what:'A full screen that loops your media one after another.',best:['Welcome and introduction screens','Ambient storytelling between galleries','Short films, montages and slideshows'],media:'Video, image, audio',cap:'Up to 50 media items per screen',screens:'Up to 4 screens per section',extra:'You can mark one item as a Landing Page and add Transition pages between items.'},
  th:{what:'A grid of tiles. Tapping a tile reveals the full media with its title and caption.',visit:'Visitors tap a tile to open the story behind it, then close it to explore another.',best:['Themed stories told through portraits or objects','Oral histories and personal stories','A curated set of highlights to explore'],media:'Image, video',cap:'Up to 12 tiles per screen',screens:'Up to 4 screens per section',extra:'Each tile has a cover image plus the media and caption it reveals.'},
  cw:{what:'A large wall of artefact tiles spread across several portrait screens.',visit:'Visitors browse the wall and tap any artefact to see its photo and catalogue details.',best:['Large collections and object stores','Showing breadth, such as a whole category of objects','Artefacts with accession numbers, dates and makers'],media:'Image, video',cap:'Up to 60 artefacts per screen',screens:'3 portrait screens per section',extra:'Catalogue details such as accession number and year come from each artefact.'},
  map:{what:'A map with hotspots. Tapping a hotspot opens the media and story for that place.',visit:'Visitors explore the map and tap hotspots. Some hotspots open a closer detail view with more points.',best:['Places, routes and neighbourhoods','Site plans and floor plans','Stories tied to real locations'],media:'A map image, then image, video, audio or 3D per hotspot',cap:'Up to 40 hotspots per screen',screens:'Up to 4 screens per section',extra:'You start by uploading the base map, then place hotspots on it in the section editor.'}};
/* Media / Per screen / Screens as headed sections with pills (media pills = Media type badge .ml-k from the Component sheet) */
const XT_MEDIA={md:['video','image','audio'],th:['image','video'],cw:['image','video'],map:['image','video','audio','3d']};
function xtFacts(k,h){const i=AS_INFO[k],lab={map:'Map',image:'Image',video:'Video',audio:'Audio','3d':'3D'},trim=t=>String(t||'').replace(/\s+per (screen|section)$/i,'');
  return `<div class="xt-sec"><${h}>Accepted media types</${h}><div class="xt-pills">${(XT_MEDIA[k]||[]).map(m=>`<span class="mpill m-${m}">${lab[m]}</span>`).join('')}</div></div>
    <div class="xt-sec"><${h}>Media item limit</${h}><div class="xt-pills"><span class="gpill">${trim(i.cap)}</span></div></div>
    <div class="xt-sec"><${h}>Screens limit</${h}><div class="xt-pills"><span class="gpill">${trim(i.screens)}</span></div></div>`}
function xtInfoView(){const k=S.xtInfo,t=asT(k),i=AS_INFO[k],[bg,c]=XT_COL[k];
  return `<div class="scrim xt-scrim" data-act="xtInfoClose"><div class="xt-m" role="dialog" aria-modal="true" aria-label="${t.name} template" data-act="noop">
    <div class="xt-hero" style="--bg:${bg};--c:${c}"><span class="xt-hart">${asArt(k)}</span><button class="ax-x xt-x" data-act="xtInfoClose" aria-label="Close">${IMG('ax-x')}</button></div>
    <div class="xt-mb"><div class="xt-mt">${asIco(k)}<div><h2>${t.name}</h2><p>${i.what}</p></div></div>
      <div class="xt-sec"><h3>Use cases</h3><ul>${i.best.map(b=>`<li>${b}</li>`).join('')}</ul></div>
      ${xtFacts(k,'h3')}
      </div>
    <div class="xt-mf"><button class="btn cancel" data-act="xtInfoClose">Cancel</button><button class="btn primary tbar-btn" data-act="xtUse" data-arg="${k}">Use this template</button></div></div></div>`}
Object.assign(ACT,{xtPick(k){S.xtInfo=k;render()},xtInfoClose(){S.xtInfo=null;render()},xtUse(k){S.xtInfo=null;asOpen(k,2,true)}});
{const _m=modal;modal=function(){return (S.xtInfo?xtInfoView():'')+_m()}}
{const _r=render;render=function(){const had=!!document.querySelector('.xt-m');_r();if(had){const m=document.querySelector('.xt-m'),sc=document.querySelector('.xt-scrim');if(m)m.style.animation='none';if(sc)sc.style.animation='none'}}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.xtInfo&&!S.modal){e.preventDefault();e.stopImmediatePropagation();ACT.xtInfoClose()}},true);
/* the Explore templates card can be closed; it stays hidden in this browser until "Explore templates" is clicked */
let XT_HIDDEN=store.get('mdex-xt-hidden',false);
Object.assign(ACT,{xtHide(){XT_HIDDEN=true;store.set('mdex-xt-hidden',true);toast('Explore templates hidden. You can find all layout templates in Layout Templates on the sidebar, and show this again from there.',()=>{XT_HIDDEN=false;store.set('mdex-xt-hidden',false)})},xtShow(){XT_HIDDEN=false;store.set('mdex-xt-hidden',false);render()}});
{const _v=exhView;exhView=function(){let h=_v();if(S.exhFolder||S.exhQ)return h;
  if(XT_HIDDEN)return h;
  if(h.includes('<div class="dlabel-row ys-row">'))return h.replace('<div class="dlabel-row ys-row">',xtRow()+'<div class="dlabel-row ys-row">');
  if(h.includes('<span class="dlabel">Your sections</span>'))return h.replace('<span class="dlabel">Your sections</span>',xtRow()+'<span class="dlabel">Your sections</span>');
  return h.replace('<div class="as-empty">',xtRow()+'<div class="as-empty">')}}
/* Layout Templates page = expanded version of the Explore templates cards (same colours, art and AS_INFO copy) */
function layoutsXView(){const q=(S.lyQ||'').toLowerCase();let rows=AS_TPL.filter(t=>!q||t.name.toLowerCase().includes(q));if(fv('layouts','sort')==='az')rows=[...rows].sort((a,b)=>a.name.localeCompare(b.name));
  const card=t=>{const i=AS_INFO[t.k],[bg,c]=XT_COL[t.k],lk=t.k==='map'?'im':t.k;
    return `<article class="xl-card" style="--bg:${bg};--c:${c}"><div class="xl-hero"><i class="xt-back" aria-hidden="true"></i><span class="xl-art" aria-hidden="true">${asArt(t.k)}</span></div>
      <div class="xl-b"><div class="xt-mt">${asIco(t.k)}<div><h3>${t.name}</h3><p>${i.what}</p></div></div>
        <div class="xl-in">        <div class="xt-sec"><h4>Use cases</h4><ul>${i.best.map(b=>`<li>${b}</li>`).join('')}</ul></div>
        ${xtFacts(t.k,'h4')}
        <p class="xt-note">${i.extra}</p>
        <div class="xl-f"><button class="btn tbar-btn" data-act="lyUse" data-arg="${lk}">See an example</button></div></div></div></article>`};
  return `<div class="pg">${PH2({title:'Layout Templates',sub:'The 4 screen layouts a section can use. Each section uses one template; add a section from an exhibition to use one.',search:searchBar('layouts','data-lyq','Search Layout Templates',S.lyQ),chips:fltChips('layouts')})}
    <div class="xl-grid">${rows.map(card).join('')||'<p class="none">No templates match.</p>'}</div></div>`}
PAGES.layouts=layoutsXView;
/* Layout Templates page: when Explore templates is hidden, say so and offer to show it again */
{const _l=PAGES.layouts;PAGES.layouts=function(){const h=_l();if(!XT_HIDDEN)return h;return h.replace('<div class="xl-grid">',`<div class="xt-notice"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Explore templates is hidden on your exhibitions' Sections pages. The same 4 templates are listed here.</span><button class="xt-nbtn" data-act="xtShow">Show on Sections pages</button></div><div class="xl-grid">`)}}
Object.assign(ACT,{xtShow(){XT_HIDDEN=false;store.set('mdex-xt-hidden',false);render();if(S.page==='layouts')toast('Explore templates will show on Sections pages again.')}});
/* Section folder cards: show the template's wireframe (same art as Explore templates) instead of a folder icon */
function secThumbArt(x){const cv=COVERS[coverId('sec|'+x.key)];if(cv)return `<span class="sthumb cover"><img src="${cv}" alt=""></span>`;const k=x.tk||x.key;if(!AS_TPL.some(t=>t.k===k))return FOLDER(x.dot);const [bg,c]=XT_COL[k];
  return `<span class="sthumb" style="--bg:${bg};--c:${c}" aria-hidden="true"><i class="sthumb-back"></i><span class="sthumb-front">${asArt(k)}</span></span>`}
/* scale each section-card wireframe so it fills its thumbnail */
function sthumbFit(){document.querySelectorAll('.sthumb').forEach(t=>{const f=t.querySelector('.sthumb-front');if(!f)return;const s=Math.max(t.clientWidth/220,t.clientHeight/132),v=`scale(${s})`;f.style.transform=v;f.style.setProperty('--fit',v)})}
{const _r=render;render=function(){_r();sthumbFit()}}
addEventListener('resize',sthumbFit);

/* ---------- Section cards: title row like the exhibition cards (name + rename pencil, date line),
   template shown as an icon on the image with the coloured pill as a hover tooltip ---------- */
const SEC_DATES={};
const secDK=x=>EXH.key+'|'+x.key;
function secDateObj(x){const d=SEC_DATES[secDK(x)];if(d)return d;const e=EXHS.find(e=>e.key===EXH.key)||{};return {start:e.start||'2026-08-12',dates:EXH.dates||e.dates||'Dates not set'}}
function secTplIcon(x){const k=x.tk||x.key,t=asT(k);if(!t)return '';
  return `<span class="sec-tpl" tabindex="0" aria-label="Template: ${t.name}">${asIco(k)}<span class="sec-tip" role="tooltip"><span class="tpill" style="--c:${x.dot}">${t.name}</span></span></span>`}
/* last edited by: the most recently edited screen in the section (replaces the date line) */
 function secEditedBy(x){const sc=[...x.screens].sort((a,b)=>new Date(b.m)-new Date(a.m))[0];if(!sc)return '';
  return `<span class="scr-by"><span class="av" style="background:${sc.by[2]}" title="${esc(sc.by[1])}">${sc.by[0]}</span>Edited ${sc.m} by ${esc(sc.by[1])}</span>`}
function secCardBody(x){const d=secDateObj(x),ren=S.secRename===x.key;
  return `<span class="ft sec-ft"><span class="exs-nr">${secTplIcon(x)}${ren?`<input class="exs-name-in" data-act="noop" data-secname="${x.key}" value="${esc(x.name)}" maxlength="60" aria-label="Section name">`:`<b class="exs-n exs-n-ren" data-act="secRename" data-arg="${x.key}" role="button" tabindex="0" aria-label="Rename ${esc(x.name)}">${esc(x.name)}</b>`}<button class="exs-edit" data-act="secDetails" data-arg="${x.key}" aria-label="Edit details for ${esc(x.name)}" title="Section details">${IMG('pencil-16')}</button>${cardMore('sec',x.key,x.name)}</span>${secEditedBy(x)}</span>`}
function secSetName(s,v){const n=asSecs().find(x=>x.key===s.key);if(n){n.name=v;return}
  if(s.key==='md')MD.section.title.en=v;else if(GAL[s.key])GAL[s.key].section.title.en=v;else if(s.key==='map'){D.section.title=D.section.title||{};D.section.title.en=v}}
function secNameCommit(cancel,defer){const k=S.secRename;if(!k)return;const i=document.querySelector(`[data-secname="${k}"]`),s=exhSections().find(x=>x.key===k);S.secRename=null;let msg=null;
  if(!cancel&&i&&s){const v=i.value.trim();if(v&&v!==s.name){const old=s.name;secSetName(s,v);msg=[`Renamed to ${v}.`,()=>{secSetName(s,old);render()}]}}
  const done=()=>{if(msg)toast(msg[0],msg[1]);else render()};if(defer)setTimeout(done,0);else done()}
Object.assign(ACT,{
  secRename(k){if(S.secRename===k){secNameCommit();return}S.secRename=k;render();const i=document.querySelector(`[data-secname="${k}"]`);if(i){i.focus();i.select()}},
  secDates(k){const s=exhSections().find(x=>x.key===k);if(!s)return;const [a,b]=exhRange(secDateObj(s));S.modal={kind:'exhDates',k:'sec:'+k,a,b,view:new Date(a.getFullYear(),a.getMonth(),1),pickingEnd:false};render()}});
document.addEventListener('keydown',e=>{if(!e.target.matches?.('[data-secname]'))return;if(e.key==='Enter'){e.preventDefault();secNameCommit()}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();secNameCommit(true)}},true);
document.addEventListener('focusout',e=>{if(e.target.matches?.('[data-secname]')&&S.secRename&&!e.relatedTarget?.matches?.('.exs-edit'))secNameCommit(false,true)});
/* the shared date-range modal also edits section dates (k = "sec:<key>") */
{const _m=exhDatesModal;exhDatesModal=function(m){if(!String(m.k).startsWith('sec:'))return _m(m);const s=exhSections().find(x=>x.key===m.k.slice(4));EXHS.push({key:m.k,name:s?s.name:'Section'});try{return _m(m)}finally{EXHS.pop()}}}
{const _s=ACT.dpSave;ACT.dpSave=function(){const m=S.modal;if(!String(m?.k).startsWith('sec:'))return _s();if(!m.b){toast('Pick an end date too.');return}const s=exhSections().find(x=>x.key===m.k.slice(4));SEC_DATES[secDK(s)]={start:isoD(m.a),dates:fmtRange(m.a,m.b)};S.modal=null;toast(`${s.name} now runs ${fmtRange(m.a,m.b)}.`)}}

/* ---------- ⋮ card menu on exhibition + section cards: Rename, Change dates, Delete (with Undo) ---------- */
const SEC_DELETED={};
/* custom cover images chosen from the ⋮ menu (session only). Ids: exh|key, sec|exhibition|key, scr|exhibition|arg */
const COVERS={};
const coverId=id=>{const c=id.indexOf('|'),kind=id.slice(0,c),key=id.slice(c+1);return kind==='exh'?id:`${kind}|${EXH.key}|${key}`};
function coverSet(cid,url){const was=COVERS[cid];if(url)COVERS[cid]=url;else delete COVERS[cid];render();
  toast(url?'Cover image updated.':'Cover image removed.',()=>{if(was)COVERS[cid]=was;else delete COVERS[cid];render()})}
function coverPick(cid){const i=document.createElement('input');i.type='file';i.accept='image/jpeg,image/png,image/webp';
  i.onchange=()=>{const f=i.files[0];if(!f)return;if(!f.type.startsWith('image/')){toast('Choose an image file.');return}coverSet(cid,URL.createObjectURL(f))};i.click()}
/* exhibition cards: custom cover replaces the photo */
{const _e=exhsView;exhsView=function(){let h=_e();for(const [id,url] of Object.entries(COVERS)){if(!id.startsWith('exh|'))continue;const k=id.slice(4),x=EXHS.find(e=>e.key===k);if(!x)continue;
  h=h.replace(`<img src="exh-assets/${k}.jpg" alt="">`,`<img src="${url}" alt="">`);if(x.img)h=h.replace(`<img src="${x.img}" alt="">`,`<img src="${url}" alt="">`);h=h.replace(new RegExp(`(data-arg="${k}"[^>]*>\\s*<span class="exs-img">)<span class="ax-ph">[\\s\\S]*?</span></span>`),`$1<img src="${url}" alt="">`)}return h}}/* exhibition key -> Set of removed sample section keys */
{const _s=exhSections;exhSections=function(){const del=SEC_DELETED[EXH.key];const a=_s();return del?a.filter(x=>!del.has(x.key)):a}}
function cardMore(kind,key,name){const id=kind+'|'+key,open=S.cm===id;
  return `<button class="card-more" data-act="cmOpen" data-arg="${id}" aria-haspopup="menu" aria-expanded="${open}" aria-label="More actions for ${esc(name)}" title="More actions">${KEBAB}</button>`}
function cmView(){if(!S.cm)return '';const kind=S.cm.slice(0,S.cm.indexOf('|'));
  return `<div class="cm-pop" role="menu" aria-label="Card actions">
    ${''/* Rename and Change dates hidden for now (the pencil and date line already do these). To bring them back:
    <button role="menuitem" class="cm-opt" data-act="cmDo" data-arg="rename">${IMG('pencil-16')}Rename</button>
    <button role="menuitem" class="cm-opt" data-act="cmDo" data-arg="dates">${IMG('calendar-16')}Change dates</button><hr>
    */}<button role="menuitem" class="cm-opt" data-act="cmDo" data-arg="cover">${IMG('ax-image')}Change cover image</button>${COVERS[coverId(S.cm)]?`<button role="menuitem" class="cm-opt" data-act="cmDo" data-arg="uncover">${IMG('x-16')}Remove cover image</button>`:''}<hr><button role="menuitem" class="cm-opt danger" data-act="cmDo" data-arg="delete">${IMG('trash-18')}Delete ${kind==='exh'?'exhibition':kind==='scr'?'screen':'section'}</button></div>`}
function cmPlace(){const p=document.querySelector('.cm-pop'),b=S.cm&&document.querySelector(`.card-more[data-arg="${S.cm}"]`);if(!p||!b)return;const r=b.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
  const top=r.bottom+6+h>innerHeight-8?r.top-h-6:r.bottom+6;p.style.top=Math.max(8,top)+'px';p.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+'px'}
function cmDelete(kind,key){
  if(kind==='exh'){const i=EXHS.findIndex(e=>e.key===key);if(i<0)return;const [x]=EXHS.splice(i,1);toast(`${x.name} deleted.`,()=>{EXHS.splice(i,0,x);render()});return}
  const s=exhSections().find(x=>x.key===key);if(!s)return;const ns=asSecs(),j=ns.findIndex(x=>x.key===key);
  if(j>-1){const [n]=ns.splice(j,1);toast(`${s.name} deleted.`,()=>{ns.splice(j,0,n);render()});return}
  const set=SEC_DELETED[EXH.key]||(SEC_DELETED[EXH.key]=new Set());set.add(key);toast(`${s.name} deleted.`,()=>{set.delete(key);render()})}
Object.assign(ACT,{
  cmOpen(id){S.cm=S.cm===id?null:id;S.stMenu=null;render()},
  cmDo(what){const c=S.cm.indexOf('|'),kind=S.cm.slice(0,c),key=S.cm.slice(c+1),cid=coverId(S.cm);S.cm=null;
    if(what==='cover'){coverPick(cid);return}if(what==='uncover'){coverSet(cid,null);return}
    if(kind==='scr'){if(what==='delete')scrDelete(key);return}
    if(what==='rename'){kind==='exh'?ACT.exhsEdit(key):ACT.secRename(key);return}
    if(what==='dates'){kind==='exh'?ACT.exhDates(key):ACT.secDates(key);return}
    if(what==='delete')cmDelete(kind,key)}});
{const _m=modal;modal=function(){return (S.cm&&['exhs','exh'].includes(S.page)?cmView():'')+_m()}}
{const _r=render;render=function(){_r();if(S.cm)cmPlace()}}
document.addEventListener('click',e=>{if(!S.cm||!e.target.isConnected||e.target.closest('.cm-pop,.card-more'))return;S.cm=null;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.cm&&!S.modal){e.preventDefault();e.stopImmediatePropagation();const id=S.cm;S.cm=null;render();document.querySelector(`.card-more[data-arg="${id}"]`)?.focus()}},true);
addEventListener('scroll',()=>{if(S.cm)cmPlace()},true);addEventListener('resize',()=>{if(S.cm)cmPlace()});

/* ---------- Screen cards: same layout as section cards (image, template icon + name + pencil + ⋮),
   second line = who edited it last ---------- */
function scrRef(arg){const [k,b]=arg.split('|');const sec=exhSections().find(x=>x.key===k);if(!sec)return null;const ns=asSecs().find(x=>x.key===k);
  if(ns)return {sec,list:ns.screens,i:+(b||0),get:()=>ns.screens[+(b||0)]?.n,set:v=>{ns.screens[+(b||0)].n=v}};
  if(k==='md')return {sec,i:+b,get:()=>MD.screens[+b]?.name,set:v=>{MD.screens[+b].name=v}};
  if(GAL[k])return {sec,i:+b,get:()=>GAL[k].screens[+b]?.name,set:v=>{GAL[k].screens[+b].name=v}};
  if(k==='map')return {sec,id:b,get:()=>D.screens[b]?.name,set:v=>{D.screens[b].name=v}};return null}
function scrCard(x,r,arg){const cv=COVERS[coverId('scr|'+arg)],ren=S.scrRename===arg,thumb=cv?`<img src="${cv}" alt="">`:r.img?`<img src="${r.img}" alt="">`:exhThumb(x);
  return `<div class="dfolder card scr-card" role="button" tabindex="0" data-act="exhOpen" data-arg="${arg}" title="Open ${esc(r.n)}"><span class="fthumb scr-thumb">${thumb}</span>
    <span class="ft sec-ft"><span class="exs-nr">${secTplIcon(x)}${ren?`<input class="exs-name-in" data-act="noop" data-scrname="${esc(arg)}" value="${esc(r.n)}" maxlength="60" aria-label="Screen name">`:`<b class="exs-n exs-n-ren" data-act="scrRename" data-arg="${arg}" role="button" tabindex="0" aria-label="Rename ${esc(r.n)}">${esc(r.n)}</b>`}<button class="exs-edit" data-act="scrDetails" data-arg="${arg}" aria-label="Screen settings for ${esc(r.n)}" title="Screen settings">${IMG('pencil-16')}</button>${cardMore('scr',arg,r.n)}</span>
    <span class="scr-by"><span class="av" style="background:${r.by[2]}" title="${esc(r.by[1])}">${r.by[0]}</span>Edited ${r.m} by ${esc(r.by[1])}</span></span></div>`}
function scrNameCommit(cancel,defer){const a=S.scrRename;if(!a)return;const i=document.querySelector(`[data-scrname="${CSS.escape(a)}"]`),ref=scrRef(a);S.scrRename=null;let msg=null;
  if(!cancel&&i&&ref){const v=i.value.trim(),old=ref.get();if(v&&v!==old){ref.set(v);msg=[`Renamed to ${v}.`,()=>{ref.set(old);render()}]}}
  const done=()=>{if(msg)toast(msg[0],msg[1]);else render()};if(defer)setTimeout(done,0);else done()}
function scrDelete(arg){const ref=scrRef(arg);if(!ref)return;const k=ref.sec.key,name=ref.get()||'Screen';
  const fromList=(list,curObj)=>{if(list.length<=1){toast('A section needs at least one screen.');return}const i=ref.i,[sc]=list.splice(i,1);if(curObj&&curObj.cur>=list.length)curObj.cur=list.length-1;toast(`${name} deleted.`,()=>{list.splice(i,0,sc);render()})};
  const ns=asSecs().find(x=>x.key===k);if(ns)return fromList(ns.screens);
  if(k==='md')return fromList(MD.screens,MD);if(GAL[k])return fromList(GAL[k].screens,GAL[k]);
  if(k==='map'){if(D.order.length<=1){toast('A section needs at least one screen.');return}const i=D.order.indexOf(ref.id);D.order.splice(i,1);if(S.screen===ref.id)S.screen=D.order[0];toast(`${name} deleted.`,()=>{D.order.splice(i,0,ref.id);render()})}}
Object.assign(ACT,{scrRename(a){if(S.scrRename===a){scrNameCommit();return}S.scrRename=a;render();const i=document.querySelector(`[data-scrname="${CSS.escape(a)}"]`);if(i){i.focus();i.select()}}});
document.addEventListener('keydown',e=>{if(!e.target.matches?.('[data-scrname]'))return;if(e.key==='Enter'){e.preventDefault();scrNameCommit()}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();scrNameCommit(true)}},true);
document.addEventListener('focusout',e=>{if(e.target.matches?.('[data-scrname]')&&S.scrRename&&!e.relatedTarget?.matches?.('.exs-edit'))scrNameCommit(false,true)});
/* Section cards (and list pills) open the section's screen canvas directly: the screens are tabs there,
   so the separate screen-cards page is skipped */
{const _f=ACT.exhFolder;ACT.exhFolder=function(k){if(!k)return _f(k);S.exhFolder=null;S.cm=null;S.stMenu=null;ACT.exhOpen(k)}}
/* Returning users (no stepper): no separate top bar. The ✕ (and the "x/50 selected" count on the media
   step) sit on the same line as the step heading. */
{const _v=asView;asView=function(){let h=_v();const a=S.as;if(!a||!a.fromDd||a.step==='done')return h;
  const m=h.match(/<div class="as-h"><span class="as-hsp">([\s\S]*?)<\/span>(<button class="ax-x"[\s\S]*?<\/button>)<\/div>/);if(!m)return h;
  h=h.replace(m[0],'');
  return h.replace(/<div class="as-t"><h3>([\s\S]*?)<\/h3>/,(s,t)=>`<div class="as-t"><div class="as-hrow"><h3>${t}</h3>${m[1]}${m[2]}</div>`)}}

/* ---------- Card pencil = details modal (title click = rename in place) ----------
   Exhibition card → Edit Exhibition (js/04), section card → Section details, screen card → that screen's Screen settings.
   Sections made with Add Section get a section/settings object the first time their details are opened. */
const NS_SET_SRC={md:()=>MD.screens[0].settings,th:()=>GAL.th.screens[0].settings,cw:()=>GAL.cw.screens[0].settings,map:()=>D.screens[D.order[0]].settings};
function secDetailsOpen(k){
  if(k==='md'||k==='map'){ACT.secDlg(k);return}
  if(GAL[k]){ACT.galSectionDlg(k);return}
  const n=asSecs().find(x=>x.key===k);if(!n)return;
  n.section=n.section||{name:n.name,title:{en:n.name,zh:''},desc:'',slug:mdSlug(n.name),slugAuto:true,lang:'en',transition:'Sync',logo:null,status:n.status};
  S.modal={kind:'secDetails',target:'ns:'+k,pick:false,draft:clone(n.section),orig:JSON.stringify(n.section)};render();setTimeout(()=>document.getElementById('sd-title')?.focus(),30)}
function scrDetailsOpen(arg){const ref=scrRef(arg);if(!ref)return;const k=ref.sec.key;
  if(k==='md'){MD.cur=ref.i;S.modal={kind:'mdCustomise',draft:clone(MD.settings)};render();return}
  if(GAL[k]){GAL[k].cur=ref.i;ACT.galCustomise(k);return}
  if(k==='map'){const was=S.sec;S.sec='map';S.screen=ref.id;ACT.openSettings();S.sec=was;return}
  const ns=asSecs().find(x=>x.key===k),sc=ns&&ns.screens[ref.i];if(!sc)return;const tk=ns.tk;
  if(!sc.settings){sc.settings=clone((NS_SET_SRC[tk]||NS_SET_SRC.md)());sc.settings.screenId=sc.id||sc.settings.screenId}
  const t={get:()=>sc.settings,set:v=>{sc.settings=v},touch:()=>{}},d=clone(sc.settings);
  if(tk==='map'){d.bgColour=d.bgColour||'#0A0D12';d.logoPlace=d.logoPlace||'Bottom right';S.modal={kind:'imCustomise',draft:d,scrTarget:t}}
  else if(GAL[tk])S.modal={kind:'galCustomise',t:tk,draft:d,scrTarget:t};
  else S.modal={kind:'mdCustomise',draft:d,scrTarget:t};
  render()}
Object.assign(ACT,{
  secDetails(k){if(S.secRename)secNameCommit(false,true);secDetailsOpen(k)},
  scrDetails(a){if(S.scrRename)scrNameCommit(false,true);scrDetailsOpen(a)}});
/* Section details Save for a section made with Add Section */
{const _s=ACT.sdSave;ACT.sdSave=function(){const m=S.modal;if(!m||!String(m.target).startsWith('ns:'))return _s.apply(this,arguments);
  const d=m.draft,n=asSecs().find(x=>x.key===m.target.slice(3));if(!(d.title.en||'').trim()){toast('Add an English section title before saving.');document.getElementById('sd-title')?.focus();return}
  if(d.slugAuto)d.slug=mdSlug(d.title.en);if(n){Object.assign(n.section,d);n.name=d.title.en.trim()}S.modal=null;toast('Section details saved.');render()}}
