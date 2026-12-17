/* Exhibitions, sections, folders, shared page header PH() */
/* ---------- Exhibition (Figma: Exhibition Sections table + exhibition header) ---------- */
/* Exhibitions list (Figma 6989:10403); every exhibition opens onto the same sample sections for now */
const EXHS=[
  {key:'hawker',name:'Hawker Heritage',dates:'05 Apr – 30 Jun 2026',status:'draft',loc:'Singapore Philatelic Museum',start:'2026-04-05'},
  {key:'festivals',name:'Festivals of Singapore',dates:'01 Feb – 31 Mar 2026',status:'draft',loc:'Asian Civilisations Museum',start:'2026-02-01'},
  {key:'streets',name:'Streets of Memory',dates:'12 Jul – 30 Aug 2026',status:'draft',loc:'National Museum of Singapore',start:'2026-07-12'},
  {key:'sense',name:'Sense of Singapore',dates:'15 Jun – 30 Sep 2026',status:'live',loc:'Indian Heritage Centre',start:'2026-06-15'},
  {key:'woven',name:'Woven Histories',dates:'15 Nov 2026 – 28 Feb 2027',status:'live',loc:'Peranakan Museum',start:'2026-11-15'},
  {key:'abstract',name:'Abstract Vision',dates:'10 May – 20 Jun 2026',status:'live',loc:'National Gallery Singapore',start:'2026-05-10'},
  {key:'shanghai',name:'Shanghai Phase 1',dates:'12 Aug 2026 – 30 Nov 2026',status:'live',loc:'Shanghai Museum',start:'2026-08-12',desc:'NHB travelling exhibition at 2026',id:'EXH-2026-SH1'},
  {key:'typography',name:'Modern Typography',dates:'01 Sep – 15 Oct 2026',status:'live',loc:'Design Singapore Gallery',start:'2026-09-01'}
];
let EXH={};
function setExh(k){const x=EXHS.find(e=>e.key===k)||EXHS[6];EXH={name:x.name,desc:x.desc||`${x.name} at ${x.loc}`,dates:x.dates,loc:x.loc,langs:'Eng, Chi',id:x.id||'EXH-2026-'+x.key.slice(0,3).toUpperCase(),status:x.status,key:x.key}}
setExh('shanghai');
function exhsView(){
  const f=S.exhsFilter||'all',q=(S.exhsQ||'').toLowerCase(),sort=fv('exhs','sort'),loc=fv('exhs','loc');
  const stx=fv('exhs','st');/* archived exhibitions only show when the filter asks for them */
  let list=EXHS.filter(x=>(stx==='archived'?x.status==='archived':x.status!=='archived')&&(f==='all'||x.status===f)&&(loc==='any'||x.loc===loc)&&(!q||x.name.toLowerCase().includes(q)));
  if(sort==='name')list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==='start')list=[...list].sort((a,b)=>a.start.localeCompare(b.start));
  const chip=st=>st==='live'?'<span class="chip live">Live</span>':'<span class="chip draft">Draft</span>';
  /* Page header (layout trial): left = title + subtitle, pills below; right = search (with filter) level
     with the title, action buttons below it, level with the pills. */
  return `${PH2({title:'Exhibitions',sub:'Create and manage your digital exhibitions across NHB museums.',search:searchBar('exhs','data-exhsq','Search Exhibitions',S.exhsQ),pills:phPills([['all','All'],['live','Live'],['draft','Draft']],f,'exhsFilter'),chips:fltChips('exhs'),actions:'<button class="btn primary tbar-btn" data-act="exhsNew">＋ New Exhibition</button>'})}

  <div class="exs-grid">${list.map(x=>`<div class="exs-card" data-act="exhsOpen" data-arg="${x.key}" role="link" tabindex="0" aria-label="Open ${esc(x.name)}">
      <span class="exs-img"><img src="exh-assets/${x.key}.jpg" alt=""><button class="chip ${x.status} st-trig" data-act="stOpen" data-arg="${x.key}" aria-haspopup="listbox" aria-expanded="${S.stMenu===x.key}" aria-label="Status: ${EXH_STATUS[x.status]||x.status}. Change status">${EXH_STATUS[x.status]||x.status}</button></span>
      <span class="exs-nr">${S.exhRename===x.key?`<input class="exs-name-in" data-act="noop" data-exhname="${x.key}" value="${esc(x.name)}" maxlength="60" aria-label="Exhibition name">`:`<b class="exs-n exs-n-ren" data-act="exhsEdit" data-arg="${x.key}" role="button" tabindex="0" aria-label="Rename ${esc(x.name)}">${esc(x.name)}</b>`}<button class="exs-edit" data-act="exhsDetails" data-arg="${x.key}" aria-label="Edit ${esc(x.name)}" title="Edit exhibition">${IMG('pencil-16')}</button>${typeof cardMore==='function'?cardMore('exh',x.key,x.name):''}</span><button class="exs-d" data-act="exhDates" data-arg="${x.key}" aria-label="Change dates for ${esc(x.name)}, currently ${x.dates}" title="Change dates">${IMG('calendar-16')}${x.dates}</button></div>`).join('')||'<p class="none">No exhibitions match.</p>'}</div>
  ${pager(1,1,'exhsPage')}${stMenuHtml()}`;
}
/* Inline rename (pencil) + date range picker (date line) on exhibition cards */
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const isoD=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fmtD=(d,yr=true)=>`${String(d.getDate()).padStart(2,'0')} ${MON[d.getMonth()]}${yr?' '+d.getFullYear():''}`;
const fmtRange=(a,b)=>`${fmtD(a,a.getFullYear()!==b.getFullYear())} – ${fmtD(b)}`;
function exhRange(x){const a=new Date(x.start+'T00:00:00'),end=x.dates.split('–')[1].trim().split(' '),b=new Date(+end[2],MON.indexOf(end[1]),+end[0]);return [a,b]}
function exhNameCommit(cancel,deferRender){const k=S.exhRename;if(!k)return;const i=document.querySelector(`[data-exhname="${k}"]`),x=EXHS.find(e=>e.key===k);S.exhRename=null;let msg=null;if(!cancel&&i){const v=i.value.trim();if(v&&v!==x.name){const old=x.name;x.name=v;msg=[`Renamed to ${v}.`,()=>{x.name=old;render()}]}}
  /* on blur the page may be mid-redraw, so redraw afterwards instead of inside it */
  const done=()=>{if(msg)toast(msg[0],msg[1]);else render()};if(deferRender)setTimeout(done,0);else done()}
document.addEventListener('keydown',e=>{if(!e.target.matches?.('[data-exhname]'))return;if(e.key==='Enter'){e.preventDefault();exhNameCommit()}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();exhNameCommit(true)}},true);
document.addEventListener('focusout',e=>{if(e.target.matches?.('[data-exhname]')&&S.exhRename&&!e.relatedTarget?.matches?.('.exs-edit'))exhNameCommit(false,true)});
/* Month / year picker: click the month or year in a calendar header */
function dpPicker(m){const p=m.pick,yr=p.year,cur=new Date(m.view.getFullYear(),m.view.getMonth()+p.off,1);
  if(p.mode==='month')return `<div class="dp-pk"><div class="dp-pkh"><button class="iconbtn" data-act="dpPkStep" data-arg="-1" aria-label="Previous year">‹</button><button class="dp-hb" data-act="dpPickMode" data-arg="year|${p.off}">${yr}</button><button class="iconbtn" data-act="dpPkStep" data-arg="1" aria-label="Next year">›</button></div>
    <div class="dp-pkg">${MON.map((n,i)=>`<button class="${i===cur.getMonth()&&yr===cur.getFullYear()?'on':''}" data-act="dpPkMonth" data-arg="${i}">${n}</button>`).join('')}</div><button class="link dp-pkx" data-act="dpPkClose">Back to calendar</button></div>`;
  const start=yr-4;return `<div class="dp-pk"><div class="dp-pkh"><button class="iconbtn" data-act="dpPkStep" data-arg="-12" aria-label="Earlier years">‹</button><b>${start} – ${start+11}</b><button class="iconbtn" data-act="dpPkStep" data-arg="12" aria-label="Later years">›</button></div>
    <div class="dp-pkg">${Array.from({length:12},(_,i)=>start+i).map(y=>`<button class="${y===cur.getFullYear()?'on':''}" data-act="dpPkYear" data-arg="${y}">${y}</button>`).join('')}</div><button class="link dp-pkx" data-act="dpPkClose">Back to calendar</button></div>`}
function exhDatesModal(m){const x=EXHS.find(e=>e.key===m.k);
  const month=off=>{const v=new Date(m.view.getFullYear(),m.view.getMonth()+off,1),first=(v.getDay()+6)%7,days=new Date(v.getFullYear(),v.getMonth()+1,0).getDate(),cells=[];
    for(let i=0;i<first;i++)cells.push('<span></span>');
    for(let d=1;d<=days;d++){const dt=new Date(v.getFullYear(),v.getMonth(),d),t=+dt,sa=m.a&&t===+m.a,sb=m.b&&t===+m.b,inr=m.a&&m.b&&t>+m.a&&t<+m.b;
      cells.push(`<button class="dp-d ${sa||sb?'sel':''} ${inr?'in':''} ${sa?'s':''} ${sb?'e':''}" data-act="dpPick" data-arg="${isoD(dt)}" aria-label="${fmtD(dt)}" ${sa||sb?'aria-pressed="true"':''}>${d}</button>`)}
    return `<div class="dp-m"><div class="dp-mh"><button class="dp-hb" data-act="dpPickMode" data-arg="month|${off}" aria-label="Choose month">${MON[v.getMonth()]}</button><button class="dp-hb" data-act="dpPickMode" data-arg="year|${off}" aria-label="Choose year">${v.getFullYear()}</button></div><div class="dp-g">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(w=>`<i>${w}</i>`).join('')}${cells.join('')}</div></div>`};
  return `<div class="scrim"><div class="modal pg-modal dp" role="dialog" aria-modal="true" aria-label="Exhibition dates">
    <div class="m-head"><div class="r"><h2>Exhibition dates</h2><button class="xbtn" data-act="closeModal" aria-label="Close">${IMG('x-16')}</button></div><p>${esc(x.name)}. Pick the first day, then the last day.</p></div>
    <div class="dp-sum"><div class="${!m.pickingEnd?'on':''}"><span>Start</span><b>${m.a?fmtD(m.a):'Pick a date'}</b></div><span class="dp-arr">→</span><div class="${m.pickingEnd?'on':''}"><span>End</span><b>${m.b?fmtD(m.b):'Pick a date'}</b></div></div>
    ${m.pick?dpPicker(m):`<div class="dp-cal"><button class="iconbtn dp-nav" data-act="dpNav" data-arg="-1" aria-label="Previous month">‹</button>${month(0)}${month(1)}<button class="iconbtn dp-nav" data-act="dpNav" data-arg="1" aria-label="Next month">›</button></div>`}
    <div class="m-foot"><button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn primary" data-act="dpSave" ${m.b?'':'disabled'}>Save dates</button></div></div></div>`}
/* Status dropdown on exhibition cards (Figma "Dropdown Type=Status" 2764:3195: search field, divider, status pills) */
const EXH_STATUS={draft:'Draft',live:'Live',archived:'Archived'};
/* status dropdown target: an exhibition key, or "sec:<key>" for a section card */
function secSetStatus(s,v){const n=(typeof asSecs==='function'?asSecs():[]).find(x=>x.key===s.key);if(n){n.status=v;return}
  if(s.key==='md')MD.section.status=v;else if(GAL[s.key])GAL[s.key].section.status=v;else if(s.key==='map')D.section.status=v}
function stTarget(k){if(String(k).startsWith('sec:')){const s=exhSections().find(x=>x.key===k.slice(4));return s&&{name:s.name,status:s.status,set:v=>secSetStatus(s,v)}}
  const x=EXHS.find(e=>e.key===k);return x&&{name:x.name,status:x.status,set:v=>{x.status=v}}}
function stMenuHtml(){const k=S.stMenu;if(!k)return '';const x=stTarget(k);if(!x)return '';const q=(S.stQ||'').toLowerCase();
  const opts=Object.entries(EXH_STATUS).filter(([,l])=>!q||l.toLowerCase().includes(q));
  return `<div class="st-pop" role="dialog" aria-label="Change status for ${esc(x.name)}">${''/* Search hidden for now (only 3 statuses). To bring it back, replace this whole ${...} block with the <label>...<hr> line below:
    <label class="st-q"><img src="${UI('search-16')}" alt=""><input data-stq placeholder="Status..." value="${esc(S.stQ||'')}" aria-label="Search statuses"></label><hr>
    */}
    <div class="st-list" role="listbox" aria-label="Status">${opts.map(([v,l])=>`<button role="option" aria-selected="${x.status===v}" class="st-opt ${x.status===v?'on':''}" data-act="stPick" data-arg="${k}|${v}"><span class="chip ${v}">${l}</span></button>`).join('')||'<p class="st-none">No matching status</p>'}</div></div>`}
function stPlace(){const pop=document.querySelector('.st-pop'),t=S.stMenu&&document.querySelector(`.st-trig[data-arg="${S.stMenu}"]`);if(!pop||!t)return;const r=t.getBoundingClientRect(),w=pop.offsetWidth;pop.style.top=Math.min(r.bottom+6,innerHeight-pop.offsetHeight-8)+'px';pop.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+'px'}
Object.assign(ACT,{
  stOpen(k){S.stMenu=S.stMenu===k?null:k;S.stQ='';render();if(S.stMenu)document.querySelector('[data-stq]')?.focus()},
  stPick(a){const i=a.lastIndexOf('|'),k=a.slice(0,i),v=a.slice(i+1),x=stTarget(k);if(!x)return;const was=x.status;x.set(v);S.stMenu=null;S.stQ='';render();if(was!==v)toast(v==='archived'?`${x.name} archived. Find it with Filters > Status > Archived.`:`${x.name} is now ${EXH_STATUS[v]}.`,()=>{x.set(was);render()})}
});
document.addEventListener('click',e=>{if(!S.stMenu)return;if(e.composedPath().some(n=>n.classList&&(n.classList.contains('st-pop')||n.classList.contains('st-trig'))))return;S.stMenu=null;render()},true);
document.addEventListener('input',e=>{if(e.target.dataset?.stq===undefined)return;S.stQ=e.target.value;const pos=e.target.selectionStart;render();const i=document.querySelector('[data-stq]');if(i){i.focus();i.setSelectionRange(pos,pos)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.stMenu){S.stMenu=null;render()}});
addEventListener('scroll',()=>{if(S.stMenu)stPlace()},true);addEventListener('resize',()=>{if(S.stMenu)stPlace()});
function exhSections(){return [
  {key:'md',name:MD.section.title.en||'Moving Display',tpl:'Moving Display',dot:'#3b82f6',icon:'md-role-landing',status:MD.section.status,screens:MD.screens.map((sc,i)=>({n:sc.name,sub:i?`${sc.items.length} media item${sc.items.length===1?'':'s'}`:MD.section.name,id:sc.settings.screenId,c:'02 May 2026',ct:'10:22',m:'12 May 2026',by:['EK','Erin K.','var(--brand-base)'],mscr:i}))},
  ...['th','cw'].map(k=>{const g=GAL[k];return {key:k,name:g.section.title.en||g.tpl,tpl:g.tpl,dot:g.dot,icon:'md-role-standard',status:g.section.status,screens:g.screens.map((sc,i)=>({n:sc.name,sub:`${sc.items.length} media item${sc.items.length===1?'':'s'}`,id:sc.settings.screenId,c:'28 Apr 2026',ct:'09:40',m:'11 May 2026',by:['EK','Erin K.','var(--brand-base)'],mscr:i}))}}),
  {key:'map',name:D.section.title?.en||'Interactive Map',tpl:'Interactive Map',dot:'#8b5cf6',icon:'section-map',status:D.section.status,screens:D.order.map((id,i)=>({n:D.screens[id].name,sub:D.section.name,id:D.screens[id].settings.screenId,c:'05 May 2026',ct:'13:05',m:'14 May 2026',by:i?['MT','Marcus T.','#2563eb']:['EK','Erin K.','var(--brand-base)'],scr:id}))}
]}
/* ---------- Page header: ONE component for every level and page ----------
   PH({back:[act,arg,label]|null, title:html, tags:html, actions:html})
   back slot is always reserved so the title never shifts between levels */
function PH(o){/* back buttons off: the top-bar breadcrumb is the way back (o.back kept for later) */
  return `<div class="phd"><div class="ph-l"><div class="ph-t">${o.rawTitle?o.title:`<h2>${o.title}</h2>`}${o.tags?`<span class="ph-tags">${o.tags}</span>`:''}</div></div><div class="ph-r">${o.actions||''}</div></div>`}
/* ---------- Page header v2 (used on every list page) ----------
   PH2({back:[act,arg,label]|null, title, sub, search:html, pills:html, chips:html, actions:html})
   Left: title + subtitle, pills (+ applied filter chips) below. Right: search level with the title,
   action buttons below it, level with the pills. */
function PH2(o){const b=null;/* back buttons off: the top-bar breadcrumb is the way back (o.back kept for later) */
  return `<div class="phd2"><div class="phd2-t">${b?`<button class="iconbtn ph-back" data-act="${b[0]}" data-arg="${esc(b[1]||'')}" aria-label="${esc(b[2])}" title="${esc(b[2])}">←</button>`:''}<div><h2>${o.title}</h2>${o.sub?`<p>${o.sub}</p>`:''}</div></div>
    <div class="phd2-s">${o.search||''}</div>
    <div class="phd2-p">${o.pills||''}${o.chips||''}</div>
    <div class="phd2-b">${o.actions||''}</div></div>`}
/* fill-only preset pills (All / Live / Draft style) */
function phPills(list,cur,act){return `<div class="exs-f tbar-pills" role="group" aria-label="Show">${list.map(([k,l])=>`<button class="${cur===k?'on':''}" data-act="${act}" data-arg="${esc(k)}" aria-pressed="${cur===k}">${l}</button>`).join('')}</div>`}
const statusChip=st=>st==='live'?'<span class="chip live">Live</span>':'<span class="chip draft">Draft</span>';
/* ONE section template tag everywhere (editor header, section cards, Screen settings, Add Section):
   the template name on a light tint of its colour. Always use tplTag(), never a one-off chip. */
const tplTag=(name,c)=>`<span class="tpill" style="--c:${c}">${name}</span>`;
function edHeader(k,tpl,color,s,detailsAct,extra){return PH({back:['secBack',k,'Back to this section\'s screens'],rawTitle:true,title:secSwitch(k),tags:`${tplTag(tpl,color)}${s.status==='draft'?'':statusChip(s.status)}`,actions:`<button class="btn" data-act="${detailsAct}" title="Applied to the whole section: title, slug and description">${IMG('settings-16')}Section details</button>${extra||''}<button class="btn" data-act="exhSaveAll">Save draft</button><button class="btn primary" data-act="${k==='md'?'mdPublish':'publish'}">Publish Section</button>`})}
function exhHeader(back){
  const e=EXH;
  if(!back&&S.exhFolder){const x=exhSections().find(x=>x.key===S.exhFolder);if(x)return `<div class="exh-head sec-only"><div class="exh-l"><div class="exh-t"><button class="iconbtn" data-act="exhFolder" data-arg="" aria-label="Back to ${esc(e.name)}" title="Back to ${esc(e.name)}">←</button><h1>${esc(x.name)}</h1></div>
      <div class="sec-tags"><span class="tpill" style="--c:${x.dot}">${x.tpl}</span>${x.status==='live'?'<span class="chip live">Live</span>':'<span class="chip draft">Draft</span>'}</div></div>
    <div class="exh-actions"><button class="btn" data-act="exhSectionDlg" title="Applied to the whole section: title, slug and description">${IMG('settings-16')}Section details</button></div></div>`}
  return `<div class="exh-head ${back?'':'flat'}">
    <div class="exh-l">
      <div class="exh-t">${back?`<button class="iconbtn" data-act="exhBack" aria-label="Back to Exhibition Sections" title="Back to Exhibition Sections">←</button>`:(S.exhFolder?`<button class="iconbtn" data-act="exhFolder" data-arg="" aria-label="Back to Sections" title="Back to Sections">←</button>`:`<button class="iconbtn" data-act="exhsNav" aria-label="Back to Exhibitions" title="Back to Exhibitions">←</button>`)}</div>
    </div>
    <div class="exh-actions">${back?'<button class="btn" data-act="exhSaveAll">Save draft</button>':''}${back?'':`<button class="btn" data-act="exhSectionDlg" title="Applied to the whole section: title, slug and description">${IMG('settings-16')}Section details</button>`}${back?`<button class="btn primary" data-act="${S.sec==='md'?'mdPublish':'publish'}">Publish Section</button>`:'<button class="btn primary" data-act="exhPublishAll">Publish All Sections</button>'}</div>
  </div>`;
}
function exhList(){
  const secs=exhSections(),q=(S.exhQ||'').toLowerCase(),nDisp=secs.reduce((a,x)=>a+x.screens.length,0);
  const chip=st=>st==='live'?'<span class="chip live">Live</span>':'<span class="chip draft">Draft</span>';
  const av=b=>`<span class="av" style="background:${b[2]}">${b[0]}</span>${b[1]}`;
  const rows=secs.map(x=>{const scr=x.screens.filter(r=>!q||x.name.toLowerCase().includes(q)||r.n.toLowerCase().includes(q)||r.sub.toLowerCase().includes(q));if(q&&!scr.length&&!x.name.toLowerCase().includes(q))return '';const open=!(S.exhClosed||[]).includes(x.key);
    return `<tr class="grp"><td colspan="5"><div class="gi"><span class="grip">⠿</span><span class="dot" style="background:${x.dot}"></span><button class="lnk" data-act="exhOpen" data-arg="${x.key}"><b>${x.name}</b></button><span class="cnt">${x.screens.length}</span>${chip(x.status)}</div></td>
      <td class="acts"><button class="iconbtn sm" data-act="exhOpen" data-arg="${x.key}" aria-label="Edit ${x.name}">${IMG('pencil-16')}</button><button class="iconbtn sm" data-act="exhDup" aria-label="Duplicate">⧉</button><button class="iconbtn sm" data-act="exhToggle" data-arg="${x.key}" aria-label="${open?'Collapse':'Expand'}" aria-expanded="${open}"><span class="chev ${open?'':'r'}">${IMG('chev-down-16')}</span></button></td></tr>
      ${open?scr.map(r=>`<tr class="scr" data-act="exhOpen" data-arg="${x.key}${r.scr?'|'+r.scr:''}"><td><b>${esc(r.n)}</b><span>${esc(r.sub)}</span></td><td>${esc(r.id)}</td><td>${r.c}<span>${r.ct}</span></td><td>${r.m}</td><td>${av(r.by)}</td>
        <td class="acts"><button class="iconbtn sm" data-act="exhOpen" data-arg="${x.key}${r.scr?'|'+r.scr:''}" aria-label="Edit ${esc(r.n)}">${IMG('pencil-16')}</button><button class="iconbtn sm" data-act="exhDup" aria-label="Duplicate">⧉</button><button class="iconbtn sm red" data-act="exhDel" aria-label="Delete">${IMG('trash-18')}</button></td></tr>`).join(''):''}`}).join('');
  return `<table class="exh-tbl"><thead><tr><th>Section name</th><th>Screens</th><th>Created</th><th>Last modified date</th><th>Modified by</th><th>Actions</th></tr></thead><tbody>${rows||'<tr><td colspan="6" class="none">Nothing matches your search.</td></tr>'}</tbody></table>`;
}
/* Drive-style folder view: sections are folders, screens are files */
const FOLDER=c=>`<svg class="fold" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h3.6c.6 0 1.2.24 1.6.66L12 6h6.5A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" fill="${c}"/></svg>`;
const EXH_THUMB={md:'md-assets/md-landing-bg.png',map:'ui-assets/map-base.png',th:'td-assets/photo-1.jpg'};
function exhThumb(x){const t=EXH_THUMB[x.key];return t?`<img src="${t}" alt="">`:`<span class="dph" style="--c:${x.dot}">${FOLDER(x.dot)}<b>${esc(x.tpl)}</b></span>`}
function exhFile(x,r){const arg=x.key+(r.scr?'|'+r.scr:'')+(r.mscr!=null?'|'+r.mscr:'');if(typeof scrCard==='function')return scrCard(x,r,arg);return `<button class="dfile" data-act="exhOpen" data-arg="${arg}" title="Open ${esc(r.n)}">
  <span class="dthumb">${exhThumb(x)}</span>
  <span class="dname"><b>${esc(r.n)}</b><span class="tpill" style="--c:${x.dot}">${x.tpl}</span></span>
  <span class="dmeta">${esc(r.sub)}</span>
  <span class="dmeta"><span class="av" style="background:${r.by[2]}">${r.by[0]}</span>Edited ${r.m}</span></button>`}
const SCREEN_ICO=c=>`<svg class="sico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2.5" fill="${c}"/><rect x="9" y="18.5" width="6" height="1.8" rx=".9" fill="${c}"/></svg>`;
const KEBAB=`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="5.5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/></svg>`;
/* Help icon (canvas toolbar) */
const HELP_ICO=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.85.85c0 1.65-2.45 2.2-2.45 3.6"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>`;
/* Preview toolbar (bottom right of every full-screen preview): icon buttons, label shows as tooltip */
const PV_PAUSE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';
const PV_PLAY='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
const PV_TIMER='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M10 2.5h4"/></svg>';
const PV_X='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function pvBar(btns){return `<div class="pv-bar pv-tb" role="toolbar" aria-label="Preview controls">${btns.map(([l,i,a,arg,cls])=>`<button class="pv-tbi ${cls||''}" data-act="${a}" ${arg?`data-arg="${arg}"`:''} aria-label="${l}" title="${l}">${i}</button>`).join('')}</div>`}
const ICO_MINUS='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>';
const ICO_PLUS='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>';
function exhPill(x){return `<div class="dpill"><button class="dp-main" data-act="exhFolder" data-arg="${x.key}" title="Open ${esc(x.name)}">${FOLDER(x.dot)}<b>${esc(x.name)}</b><span class="tpill" style="--c:${x.dot}">${x.tpl}</span></button><button class="dp-more" data-act="exhMore" aria-label="More actions for ${esc(x.name)}">${KEBAB}</button></div>`}
function exhFilePill(x,r){const arg=x.key+(r.scr?'|'+r.scr:'')+(r.mscr!=null?'|'+r.mscr:'');return `<div class="dpill"><button class="dp-main" data-act="exhOpen" data-arg="${arg}" title="Open ${esc(r.n)}">${SCREEN_ICO(x.dot)}<b>${esc(r.n)}</b><span class="tpill" style="--c:${x.dot}">${x.tpl}</span></button><button class="dp-more" data-act="exhMore" aria-label="More actions for ${esc(r.n)}">${KEBAB}</button></div>`}
function exhView(){
  const secs=exhSections(),q=(S.exhQ||'').toLowerCase(),nDisp=secs.reduce((a,x)=>a+x.screens.length,0),view='grid',f=S.exhFolder&&secs.find(x=>x.key===S.exhFolder);
  const chip=st=>st==='live'?'<span class="chip live">Live</span>':'<span class="chip draft">Draft</span>';
  const toggle=`<div class="vt" role="group" aria-label="View"><button class="${view==='grid'?'on':''}" data-act="exhMode" data-arg="grid" aria-pressed="${view==='grid'}" title="Folder view">${IMG('view-grid')}</button><button class="${view==='list'?'on':''}" data-act="exhMode" data-arg="list" aria-pressed="${view==='list'}" title="List view">${IMG('view-list')}</button></div>`;
  const title=f?`<span class="pillc">${f.screens.length} Screen${f.screens.length===1?'':'s'}</span>`:`<span class="pillc">${secs.length} Sections</span><span class="pillc">${nDisp} Screens</span>`;
  let body;
  if(S.exhLoading&&view==='grid')body=`<span class="dlabel">Your sections</span><div class="dgrid folders" aria-busy="true">${secs.map(()=>'<div class="dfolder card sk"><span class="fthumb skb"></span><span class="skl"><i></i><i></i></span></div>').join('')}</div>`;
  else if(f){const files=f.screens.filter(r=>!q||r.n.toLowerCase().includes(q)||r.sub.toLowerCase().includes(q));
    body=`<div class="dlabel-row"><span class="dlabel">Screens</span></div>
      <div class="dgrid files${view==='list'?' pills':''}">${files.map(r=>(view==='list'?exhFilePill:exhFile)(f,r)).join('')||'<p class="none">No screens match your search.</p>'}</div>`}
  else{const tplF=fv('exh','tpl'),stF=fv('exh','st'),folders=secs.filter(x=>(!q||x.name.toLowerCase().includes(q))&&(tplF==='any'||(x.tk||x.key)===tplF)&&(stF==='any'?x.status!=='archived':x.status===stF));const fileFn=view==='list'?exhFilePill:exhFile,fcls=view==='list'?'dgrid files pills':'dgrid files';const hits=q?secs.flatMap(x=>x.screens.filter(r=>r.n.toLowerCase().includes(q)||r.sub.toLowerCase().includes(q)).map(r=>fileFn(x,r))):[];
    /* "Your sections" row carries the section actions (moved out of the page header) */
    const ysRow=`<div class="dlabel-row ys-row"><span class="dlabel">Your sections</span><div class="ys-acts"><button class="btn primary tbar-btn" data-act="exhPublishAll">Publish All Sections</button><button class="btn primary tbar-btn" data-act="exhAddSection">＋ Add Section Template</button></div></div>`;
    body=`${secs.length?ysRow:''}${secs.length&&!q&&!folders.length?'<p class="none">No sections match these filters.</p>':''}${folders.length?`<div class="dgrid folders${view==='list'?' pills':''}">${view==='list'?folders.map(exhPill).join(''):folders.map(x=>`<div class="dfolder card" role="button" tabindex="0" data-act="exhFolder" data-arg="${x.key}" title="Open ${esc(x.name)}"><span class="fthumb" style="--c:${x.dot}">${typeof secThumbArt==='function'?secThumbArt(x):FOLDER(x.dot)}<button class="chip ${x.status} st-trig" data-act="stOpen" data-arg="sec:${x.key}" aria-haspopup="listbox" aria-expanded="${S.stMenu==='sec:'+x.key}" aria-label="Status: ${EXH_STATUS[x.status]||x.status}. Change status">${EXH_STATUS[x.status]||x.status}</button></span>${typeof secCardBody==='function'?secCardBody(x):`<span class="ft"><span class="fname"><b>${esc(x.name)}</b><span class="tpill" style="--c:${x.dot}">${x.tpl}</span></span></span>`}</div>`).join('')}</div>`:''}
      ${q?`<span class="dlabel">Screens</span><div class="${fcls}">${hits.join('')||'<p class="none">No screens match your search.</p>'}</div>`
        :''}`}
  const srch=searchBar('exh','data-exhq',f?`Search in ${f.name}`:'Search sections',S.exhQ);
  const head=f?PH2({back:['exhFolder','',`Back to ${EXH.name}`],title:esc(f.name),sub:'Inside each exhibition section you can add up to 4 screens in the template you have chosen.',search:srch,pills:`<span class="ph-tags"><span class="tpill" style="--c:${f.dot}">${f.tpl}</span>${statusChip(f.status)}</span>`,chips:'',actions:`<button class="btn tbar-btn" data-act="exhSectionDlg" title="Applied to the whole section: title, slug and description">${IMG('settings-16')}Section details</button><button class="btn primary tbar-btn" data-act="exhAddDisplay" data-arg="${f.key}">＋ Add Screen</button>`})
    :PH2({back:['exhsNav','','Back to Exhibitions'],title:esc(EXH.name),sub:'The sections in this exhibition are shown below. Each section uses one unique section layout template.',search:srch,chips:fltChips('exh')});
  return `${head}
  <section class="exh-card">
    ${body}
  </section>${stMenuHtml()}`;
}
/* Customise settings (Figma: Screen - Customise Screen; Screen Settings bar + Session timer) */
/* Add media (Figma 9679:65476): Set as, Upload Media (computer or Media Library), Localisation, Media Details */
const libPicked=a=>a.libSel||[];
/* how each template turns one media file into a new item in its list; returns the new id (js/40 th, js/41 cw) */
const fileTitle=f=>f.replace(/\.[^.]+$/,'').replace(/[-_]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const MEDIA_ADD={md:{list:()=>MD.items,touch:()=>{S.md.idx=Math.min(S.md.idx||0,Math.max(0,MD.items.length-1));mdTouch()},add({src,...med}){const x=mdItem({...med,role:'standard',title:L2(fileTitle(med.file))});MD.items.push(x);return x.id}}};
function mdAddMediaModal(a){
  const me=a.media,lf=a.libF||'all',pic=a.t==='cw'/* Collections Wall: one image per artefact */;
  return uploadModal({label:'Add media',title:pic?'Upload Image':'Upload Media',sub:pic?'Add the image of your artefact. Drag &amp; drop, add it from your computer, or choose from your media library.':'Drag &amp; drop, add media files from your computer, or choose from your media library.',save:['mdamSave'],close:['mdamClose'],
    pick:me&&{name:me.file,img:me.img,kind:me.kind},remove:['mdamRemove'],
    dz:{drop:'mdmedia',act:'mdamBrowse',formats:pic?'Image':'Image / Video / Audio'},
    input:`<input type="file" id="md-file-m" data-file="mdmedia" accept="image/*${pic?'':',video/*,audio/*'}" hidden>`,
    lib:{act:'mdamLib',open:a.lib,pop:a.lib&&libPop({just:a.libJust,blurb:pic?'Choose one or more images. Each becomes its own artefact.':a.t==='th'?'Choose one or more files. Each becomes its own story.':'Choose one or more files to add to the sequence.',q:a.libQ,
      filters:{cur:lf,act:'mdamLibF',list:pic?[['image','Image']]:[['all','All'],['video','Video'],['image','Image'],['audio','Audio'],['model','3D']]},
      rows:MD_LIBRARY.filter(x=>lf==='all'||x.kind===lf).map(x=>({key:x.file,file:x.file,kind:x.kind,meta:(x.dur?x.dur+', ':'')+fileExt(x.file),on:libPicked(a).includes(x.file)})),count:libPicked(a).length,allAct:'mdamLibAll',
      selAct:'mdamLibSel',cancelAct:'mdamLib',addAct:'mdamLibAdd',total:pic?MD_LIBRARY.filter(x=>x.kind==='image').length:MD_LIBRARY.length,empty:`No ${lf==='model'?'3D':lf} files in the library yet.`})},
    info:a.media?`You can only upload 1 ${pic?'image':'media file'}. Remove to add another.`:`You can upload 1 ${pic?'image':'media file'} at a time from your computer, or add several from the Media Library.`});
}
function mdCustomiseModal(m){
  const d=m.draft,seg=(k,opts,dis)=>`<div class="seg sm">${opts.map(o=>`<button class="${d[k]===o?'on':''}" data-act="mdcSet" data-arg="${k}|${o}" ${dis&&dis.includes(o)?'disabled':''}>${o}</button>`).join('')}</div>`;
  return `<div class="scrim"><div class="modal cust" role="dialog" aria-modal="true" aria-label="Screen settings">
    <div class="m-head"><div class="r"><h2 class="cust-title">Screen settings ${tplTag('Moving Display','#3b82f6')}</h2><button class="xbtn" data-act="closeModal" aria-label="Close">${IMG('x-16')}</button></div></div>
    <div class="cust-box">
      <div class="cust-fields">
        <div class="cf"><span class="label">Screen ID</span><input class="field-in sm" data-mdc="screenId" value="${esc(d.screenId)}" aria-label="Screen ID"></div>
        <div class="cf"><span class="label">Orientation</span>${seg('orientation',['Landscape','Portrait'])}</div>
        <div class="cf"><span class="label">Background</span><div class="bg-merge"><div class="hexfield"><label class="hexsw"><span class="swc" data-mdcsw style="background:${d.bgColour}"></span><input type="color" data-mdccol value="${d.bgColour.toLowerCase()}" aria-label="Background colour"></label><input class="hexin-t" data-mdchex value="${esc(d.bgColour)}" maxlength="7" aria-label="Background hex code"></div><span class="bg-or">or</span>${upBtn({act:'pickFile',arg:'f-bg',label:d.bg?esc(d.bg):'Upload image'})}<input type="file" id="f-bg" data-file="bg" accept="image/*" hidden></div></div>
        <div class="cf"><span class="label">Show Exhibition Logo</span>${switchEl('mdc-logo','data-mdcb="showLogo"',d.showLogo!==false,'')}</div>
        <div class="cf"><span class="label">Exhibition Logo Placement</span><div class="tseg lp-seg" role="group" aria-label="Exhibition logo placement">${[['Top left',4,5],['Top right',14,5],['Bottom left',4,13],['Bottom right',14,13]].map(([o,x,y])=>`<button class="${(d.logoPlace||'Top left')===o?'on':''}" data-act="mdcSet" data-arg="logoPlace|${o}" aria-pressed="${(d.logoPlace||'Top left')===o}" aria-label="${o}" title="${o}" ${d.showLogo===false?'disabled':''}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="${x}" y="${y}" width="6" height="6" rx="1.2" fill="currentColor"/></svg></button>`).join('')}</div></div>
        ${sessionFields(d,5)}
      </div>
    </div>
    <div class="m-foot"><button class="btn primary" data-act="mdcSave">Done</button></div>
  </div></div>`;
}
/* the item shown on the canvas: the one being edited, else the dot the curator picked */
function mdStageItem(){const m=S.md;if(m.tab==='edit'&&m.draft)return m.draft;return MD.items[Math.min(m.idx,MD.items.length-1)]||null}
const LOGO_PH=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 15.5l3-4 2.2 2.6 1.6-1.9 2.2 3.3z" fill="currentColor"/><circle cx="14.6" cy="8.6" r="1.3" fill="currentColor"/></svg><span>Exhibition<br>Logo</span>`;
function mdStage(it,{lang='en',kiosk=false,extra=''}={}){
  const land=isLand(it),seq=MD.items.filter(x=>!isLand(x)),n=seq.length,i=Math.max(0,seq.findIndex(x=>x.id===it.id));
  const t=it.title[lang]||it.title.en,d=it.desc[lang]||it.desc.en;
  const media=it.src?`<video class="md-img md-vid" src="${it.src}" ${it.img?`poster="${it.img}"`:''} autoplay muted ${kiosk&&land?'loop':''} playsinline preload="auto" aria-hidden="true"></video>`:it.img?`<img class="md-img" src="${it.img}" alt="">`:`<div class="md-ph">${it.kind==='audio'?'♪':'▶'}<span>${esc(it.file)}</span></div>`;
  let over='';
  if(land)over=`<div class="md-land" style="--lbg:${it.bg}"></div><button class="md-cta" ${kiosk?'data-act="mdStart"':'tabindex="-1"'} style="background:${it.btn};color:${it.fc.cta};font-size:calc(var(--u) * ${(17.3*it.fs.cta/12).toFixed(2)})">${esc(it.cta[lang]||it.cta.en)}</button>`;
  else over=`<div class="md-scrim ${it.role}"></div><div class="md-cap ${it.role} al-${tx(it,'title').a||'left'}"><h3 style="${mtx(it,'title')}color:${kcol(it.fc.title)};font-size:calc(var(--u) * ${((it.role==='transition'?53.5:27)*it.fs.title/12).toFixed(2)})">${esc(t||(kiosk?'':'Untitled'))}</h3>${d?`<p style="${mtx(it,'desc')}color:${kcol(it.fc.desc)};font-size:calc(var(--u) * ${((it.role==='transition'?17.8:11)*it.fs.desc/12).toFixed(2)})">${esc(d)}</p>`:''}${it.role==='standard'&&(it.details[lang]||it.details.en)?`<p class="md-det" style="${mtx(it,'details')}color:${kcol(it.fc.details)};font-size:calc(var(--u) * ${(9*it.fs.details/12).toFixed(2)})">${esc(it.details[lang]||it.details.en)}</p>`:''}</div>`;
  return `<div class="kscene md-k ${it.role==='transition'?'trans':''}" data-kscene data-sp="${it.speed}">${media}${over}
    ${!land?`<span class="md-idx">${i+1} / ${n}</span>`:''}
    ${it.kind==='video'&&!it.src&&!kiosk&&!land?`<span class="md-play" aria-hidden="true"></span>`:''}
    ${kiosk&&n>1&&!land?`<div class="md-dots">${seq.map((x,j)=>kiosk||(S.md.tab==='edit'&&S.md.draft)?`<i class="${j===i?'on':''}"></i>`:`<button class="${j===i?'on':''}" data-act="mdShow" data-arg="${MD.items.indexOf(x)}" aria-label="Show ${esc(x.title.en||x.file)}"></button>`).join('')}</div>`:''}
    ${logoOn(MD.settings)?`<div class="k-logo md-logo p-${(MD.settings.logoPlace||'Top left').toLowerCase().replace(' ','-')}" aria-label="Exhibition logo placeholder">${LOGO_PH}</div>`:''}${extra||''}</div>`;
}
const kcol=c=>String(c).toLowerCase()===DEFAULT_FC.toLowerCase()?'#fff':c;
function mdCanvas(){
  const m=S.md,it=mdStageItem(),n=MD.items.length;
  const area=it?`<div class="md-stage" style="--gz:1">${mdStage(it,{lang:m.lang})}</div>`
    :`<div class="drop md-drop" data-drop="mdmedia" data-act="mdUpload" role="button" tabindex="0">${upIco(1)}<h3>No media items yet</h3><p class="hint">Drag &amp; drop, or browse. JPG / PNG, 1920 × 1080, up to 50MB</p></div>`;
  return previewCanvas({more:ccMore(),picker:`${it?`<p class="hint cc-pglabel">${S.md.tab==='pages'&&S.md.pgRole?PG_INFO[S.md.pgRole][0]+' style':mdPosLabel(it)}</p>`:'<p class="hint">No media yet</p>'}
      <div class="tools">
        <input type="file" id="md-file" data-file="mdmedia" accept="image/*,video/*,audio/*" multiple hidden>
      </div>`,stage:area,toolbar:ccToolbar(it?['mdFull','','Preview the sequence playing (P)']:null,`${n} media item${n===1?'':'s'}, they play in sequence on the kiosk, drag to reorder`)});
}
function mdTabs(){/* tab layout shared with the Interactive Map panel (.ptabs); add more tabs here */
  const m=S.md,cnt=`<span class="cnt">${MD.items.length}</span>`;
  const leaf=m.adding?'Add media':m.tab==='edit'&&m.draft?'Edit media':'';
  return `<div class="ptabs" role="tablist" aria-label="Media panel"><button role="tab" aria-selected="${!leaf}" class="${leaf?'':'on'}" data-act="${m.adding?'mdAddCancel':'mdTab'}" data-arg="list">Media Sequence ${cnt}</button><button role="tab" aria-selected="${!!leaf}" class="${leaf?'on':''}" ${leaf?'':'disabled title="Select a media item in the list"'}>${leaf||'Edit media'}</button></div>`;
}
const mdThumb=x=>x.img?`<img src="${x.img}" alt="">`:`<span class="mt-ico">${x.kind==='audio'?'♪':'▶'}</span>`;
function mdRoleMenuHtml(x){const loop=MD.settings.playback==='loop';return `<div class="pop role-menu" role="menu" aria-label="Set as"><div class="pop-head"><h4>Set as</h4><p>Choose this item's role in the Moving Display</p></div>${Object.entries(MD_ROLES).filter(([k])=>!(k==='landing'&&loop)).map(([k,[l,sub,ic]])=>{const dis=false;return `<button role="menuitemradio" aria-checked="${x.role===k}" class="${x.role===k?'on':''}" data-act="mdSetRole" data-arg="${x.id}|${k}" ${dis?'disabled title="Landing Page needs Playback set to Action-triggered in Customise settings"':''}><span class="ti">${IMG(ic)}</span><span class="tl">${l}<small>${dis?'Needs Action-triggered playback':sub}</small></span>${x.role===k?IMG('check-15'):''}</button>`}).join('')}</div>`}
function mdListPanel(){
  const m=S.md;
  if(m.adding)return mdAddPanel();
  const loop=MD.settings.playback==='loop';
  const roleMenu=mdRoleMenuHtml;
  const list=MD.items.length?`<ol class="md-list">${MD.items.map((x,i)=>{const r=isLand(x)||x.role!=='landing'?x.role:'standard';return `<li draggable="true" data-mdrow="${x.id}"><button class="row md-row ${m.sel===x.id?'sel':''}" data-act="mdOpen" data-arg="${x.id}" title="${esc(x.title.en||x.file)}"><span class="grip" aria-hidden="true">⠿</span><span class="num">${i+1}</span><span class="mt">${mdThumb(x)}</span><span class="t"><b class="${x.title.en?'':'untitled'}">${esc(x.title.en||x.file)}</b><span>${MD_KIND[x.kind]}${x.dur?', '+x.dur:''}</span></span></button>
      <button class="role-pill r-${r}" data-act="mdRoleMenu" data-arg="${x.id}" aria-haspopup="menu" aria-expanded="${m.roleMenu===x.id}" aria-label="Set as: ${MD_ROLES[r][0]}" data-rtip="${r==='standard'?'Standard':r==='landing'?'Landing':'Transition'}"><img class="ri" src="ui-assets/${MD_ROLES[r][2]}.svg" alt=""></button>${m.roleMenu===x.id?roleMenu(x):''}</li>`}).join('')}</ol>`
    :`<div class="hs-empty"><b>No media items yet</b><span>Use Add media, or drop files on the canvas.</span></div>`;
  return `${spOpen({cls:'md-panel',tabs:mdTabs()})}
    <div class="me-head"><h2 class="vd-title">Media items</h2><span class="label" style="font-weight:500">${MD.items.length?'They play in sequence on the kiosk. Drag to reorder, and use the icon on the right to set an item as the Landing or a Transition page.':'No media items yet, use Add media to get started'}</span></div>
    <div class="me-scroll" data-keep="md-list"><div class="me-body">${list}<div class="add-foot"><button class="addrow" data-act="mdAdd">＋  Add media</button></div></div></div>
  </aside>`;
}
function mdAddPanel(){
  const m=S.md,q=m.q.toLowerCase();
  const rows=MD_LIBRARY.filter(x=>(m.filter==='all'||x.kind===m.filter)&&(!q||x.file.toLowerCase().includes(q)));
  const inSeq=f=>MD.items.some(x=>x.file===f);
  return `${spOpen({cls:'md-panel',tabs:mdTabs()})}
    <div class="me-head"><h2 class="vd-title">Add media</h2><span class="label" style="font-weight:500">Pick from the Media Library, or upload new files</span></div>
    <div class="me-scroll" data-keep="md-add"><div class="me-body" style="gap:12px">
      <div class="md-filt"><div class="chips">${[['video','Video'],['image','Image'],['audio','Audio']].map(([k,l])=>`<button class="chipf ${m.filter===k?'on':''}" data-act="mdFilter" data-arg="${k}" aria-pressed="${m.filter===k}">${l}</button>`).join('')}</div>
        <label class="selall"><input type="checkbox" data-mdall ${rows.length&&rows.every(r=>m.pick.includes(r.file)||inSeq(r.file))?'checked':''}> Select all</label></div>
      <input class="inp md-search" data-mdq placeholder="Search files…" value="${esc(m.q)}" aria-label="Search files">
      ${upDrop({drop:'mdmedia',act:'mdUpload',formats:'Image / Video / Audio',cls:'md-dz'})}
      <ul class="md-lib">${rows.map(x=>{const has=inSeq(x.file),on=m.pick.includes(x.file);return `<li><label class="${on?'on':''} ${has?'has':''}"><input type="checkbox" data-mdpick="${esc(x.file)}" ${on||has?'checked':''} ${has?'disabled':''}><span class="mt ${x.kind}">${x.kind==='image'?IMG('type-image'):x.kind==='audio'?IMG('type-audio'):IMG('type-video')}</span><span class="t"><b>${esc(x.file)}</b><span>${x.dur?'Duration: '+x.dur+', ':''}Size: ${x.size}${has?', already added':''}</span></span></label></li>`}).join('')||'<li class="none">No files match.</li>'}</ul>
    </div></div>
    <div class="me-actions"><button class="btn cancel" data-act="mdAddCancel">Cancel</button><button class="btn primary" data-act="mdAddSave" ${m.pick.length?'':'disabled'}>${m.pick.length?`Add ${m.pick.length} item${m.pick.length===1?'':'s'}`:'Save'}</button></div>
  </aside>`;
}
function mdColour(key,label,val){return `<div class="fcol grow"><span class="label">${label}</span><div class="hexfield wide"><label class="hexsw"><span class="swc" data-mdsw="${key}" style="background:${val}"></span><input type="color" data-mdcol="${key}" value="${val}" aria-label="${label}"></label><input class="hexin-t" data-mdhex="${key}" value="${val.toUpperCase()}" maxlength="7" aria-label="${label} hex code"></div></div>`}
function mdEditor(){
  const m=S.md,h=m.draft,lang=m.lang,zhA=lang==='zh'?'lang="zh"':'';
  const loop=MD.settings.playback==='loop';
  const roleCards=`<div class="md-roles" role="radiogroup" aria-label="Set as">${Object.entries(MD_ROLES).map(([k,[l,s,ic]])=>`<button role="radio" aria-checked="${h.role===k}" class="${h.role===k?'on':''}" data-act="mdRole" data-arg="${k}" ${k==='landing'&&loop?'disabled title="Landing Page needs Playback set to Action-triggered"':''}><span class="ri">${IMG(ic)}</span><b>${l}</b><span>${s}</span></button>`).join('')}</div>${loop?'<span class="label" style="font-weight:500">Playback is Loop, so there is no landing page. Switch to Action-triggered in Customise settings to use one.</span>':''}`;
  const tf=(key,label,max,ph,big)=>`<div class="fgrp"><div class="fhead"><label class="label" for="md-${key}">${label}</label>${max?`<span class="count" data-mdcount="${key}">${(h[key][lang]||'').length} / ${max}</span>`:''}</div>${big?`<textarea class="ta ${key==='details'?'details':''}" id="md-${key}" data-md="${key}" ${max?`maxlength="${max}"`:''} ${zhA} placeholder="${ph}">${esc(h[key][lang])}</textarea>`:`<input class="inp" id="md-${key}" data-md="${key}" ${zhA} value="${esc(h[key][lang])}" placeholder="${ph}">`}</div>`;
  let fields='';
  if(h.role==='landing')fields=`<div class="frow">${mdColour('bg','Background colour',h.bg)}${mdColour('btn','Button colour',h.btn)}</div>
    ${tf('cta','CTA Button',0,lang==='zh'?'开始':'Get Started')}
    <div class="frow">${mdFs('cta',h)}${mdColour('ctac','Font colour',h.fc.cta)}</div>`;
  else if(h.role==='transition')fields=`<div class="fgrp"><div class="fhead"><span class="label">Caption speed</span><div class="seg sm">${[0.5,1,2].map(v=>`<button class="${h.speed===v?'on':''}" data-act="mdSpeed" data-arg="${v}">×${v}</button>`).join('')}</div></div></div>${mdLayout(h)}${txGrp('title',`${tf('title','Title',0,'e.g. The Trades')}`)}
    ${txGrp('desc',`<div class="fgrp"><div class="fhead"><label class="label" for="md-desc">Description</label><span class="count" data-mdcount="desc">${(h.desc[lang]||'').length} / 300</span></div>
      <textarea class="ta" id="md-desc" data-md="desc" maxlength="300" ${zhA} placeholder="What's coming next?">${esc(h.desc[lang])}</textarea></div>`)}`;
  else fields=`${mdLayout(h)}${txGrp('title',`${tf('title','Title',0,'e.g. Heritage Montage')}`)}
    ${txGrp('desc',`${tf('desc','Description',300,'What should visitors know?',true)}`)}
    ${txGrp('details',`${tf('details','Additional Details',300,'Accession number&#10;Year/Date (free text field)&#10;Material&#10;Credit line e.g. donor name (optional)',true)}`)}
    ${h.kind==='video'?''
      :h.kind==='image'?`<div class="fgrp"><span class="label">Time on screen</span><div class="seg">${MD_DURS.map(v=>`<button class="${h.secs===v?'on':''}" data-act="mdSecs" data-arg="${v}">${v} sec</button>`).join('')}</div></div>`:''}`;
  return `${spOpen({cls:'md-panel',tabs:mdTabs()})}
    <div class="me-head">
      <div class="hs-name"><input id="md-name" data-md="title" value="${esc(h.title.en)}" placeholder="${esc(h.file)}" aria-label="Media name"><button class="hs-del" data-act="mdDelete" aria-label="Remove from sequence" title="Remove from sequence">${IMG('trash-18')}</button></div>

    </div>
    <div class="me-scroll" data-keep="md-edit-${h.id}"><div class="me-body">
      <div class="role-note"><span class="label">Set as</span><span class="rn-wrap"><button class="role-pill rn-btn r-${h.role}" data-act="mdRoleMenu" data-arg="${h.id}" aria-haspopup="menu" aria-expanded="${S.md.roleMenu===h.id}"><img class="ri" src="ui-assets/${MD_ROLES[h.role][2]}.svg" alt="">${MD_ROLES[h.role][0]}${IMG('chev-down-16')}</button>${S.md.roleMenu===h.id?mdRoleMenuHtml(h):''}</span></div>
      <div class="fgrp"><div class="fhead"><span class="label">Localisation</span><span class="type-pill static">${MD_KIND[h.kind]}</span></div>
        <div class="seg"><button class="${lang==='en'?'on':''}" data-act="mdLang" data-arg="en">EN</button><button class="${lang==='zh'?'on':''} zh" data-act="mdLang" data-arg="zh">中文</button></div>
        ${S.locBannerHidden?'':`<div class="banner"><span class="i">ⓘ</span><p>You're editing the ${lang==='en'?'English':'Chinese'} version. Changes to Title and Description apply to ${lang==='en'?'English':'Chinese'} only.</p><button class="banner-x" data-act="hideBanner" aria-label="Dismiss" title="Dismiss">${IMG('x-16')}</button></div>`}</div>
      <div class="fgrp"><div class="fhead"><span class="label">Media</span><button class="link" data-act="mdUpload">REPLACE</button></div>
        <div class="usq"><div class="th">${h.img?`<img src="${h.img}" alt="">`:`<span class="ico">${IMG('media-image-40')}</span>`}</div><div class="ft"><span>${esc(h.file)}</span><span class="ftag">${esc((h.file.split('.').pop()||'').toUpperCase())}</span></div></div></div>
      ${fields}
    </div></div>
    <div class="me-actions"><button class="btn cancel" data-act="mdCancel">Cancel</button><button class="btn primary" data-act="mdSave" ${mdDirty()?'':'disabled'}>Save</button></div>
  </aside>`;
}
function mdFs(key,h){const id=`${key}.fs`,open=S.fsOpen===id;return `<div class="fcol"><span class="label">Font size</span><button class="fss" data-act="fsToggle" data-arg="${id}" aria-haspopup="listbox" aria-expanded="${open}"><span class="v">${h.fs[key]}</span><span class="u">pt</span>${IMG('chev-down-16')}</button>${open?`<div class="fsd" role="listbox">${FONT_SIZES.map(v=>`<button role="option" class="${h.fs[key]===v?'on':''}" data-act="fsPick" data-arg="${key}|${v}"><span>${v}</span>${h.fs[key]===v?IMG('check-15'):''}</button>`).join('')}</div>`:''}</div>`}

/* kiosk preview for the Moving Display: landing screen, then the sequence */
function mdKiosk(p){
  const seq=MD.items.filter(x=>!isLand(x)),land=MD.items.find(isLand);
  let body;
  if(!MD.items.length)body=`<div class="kscene md-k"><div class="md-ph"><span>No media items yet</span></div></div>`;
  else if(land&&!p.mdStarted)body=mdStage(land,{lang:p.lang,kiosk:true});
  else body=mdStage(seq[p.mdIdx%Math.max(seq.length,1)]||land,{lang:p.lang,kiosk:true});
  return body.replace(/<\/div>\s*$/,`${p.timeout!=null?kTimeout(p.lang,p.timeout):''}</div>`);
}
function mdTick(){clearTimeout(mdTick.t);const p=S.preview;if(!p||S.sec!=='md'||!p.mdStarted||p.timeout!=null)return;const seq=MD.items.filter(x=>!isLand(x));const it=seq[p.mdIdx%Math.max(seq.length,1)];if(!it||it.src)return;const ms=(it.kind==='image'?it.secs:6)*1000/(it.role==='transition'?it.speed:1);mdTick.t=setTimeout(()=>{if(!S.preview||S.preview.timeout!=null)return;S.preview.mdIdx++;render();mdTick()},ms)}

Object.assign(ACT,{
  secMenu(){S.secMenu=!S.secMenu;render()},
  goSec(k){S.secMenu=false;if(GAL[k]){if(S.sec==='md'&&mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:()=>{S.sec=k;render()},level:'md'};render();return}S.sec=k;S.drawer=null;S.mode=null;S.popover=null;render();window.scrollTo(0,0);return}if(S.sec===k){render();return}const go=()=>{S.sec=k;S.drawer=null;S.mode=null;S.popover=null;S.view='map';if(k==='md'){S.md.tab='list';S.md.draft=null}render();window.scrollTo(0,0)};if(k==='md')guard(go);else{if(mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:go,level:'md'};render();return}go()}},
  mdSecTab(){S.md.view='screen';render()},
  mdSectionDlg(){ACT.secDlg('md')},
  imSectionDlg(){ACT.secDlg('map')},
  exhSectionDlg(){if(S.exhFolder&&GAL[S.exhFolder]){ACT.galSectionDlg(S.exhFolder);return}ACT.secDlg(S.sec==='map'?'map':'md',true)},
  sdSwitch(t){const m=S.modal;if(JSON.stringify(m.draft)!==m.orig){if(!confirm('Discard unsaved changes to this section?'))return}ACT.secDlg(t,true)},
  secDlg(t,pick){const src=t==='md'?MD.section:D.section;S.modal={kind:'secDetails',target:t,pick:!!pick,draft:clone(src),orig:JSON.stringify(src)};render();setTimeout(()=>document.getElementById('sd-title')?.focus(),30)},
  sdLang(l){S.modal.draft.lang=l;render()},
  sdLangPick(l){S.klOpen=null;S.modal.draft.lang=l;render()},
  sdTrans(v){S.modal.draft.transition=v;render()},
  sdSlugAuto(){S.modal.draft.slugAuto=true;render()},
  sdPick(k){S.sdPick=k;document.getElementById('sd-file')?.click()},
  sdSave(){const m=S.modal,d=m.draft;if(!(d.title.en||'').trim()){toast('Add an English section title before saving.');document.getElementById('sd-title')?.focus();return}if(d.slugAuto)d.slug=mdSlug(d.title.en);if(GAL[m.target]){Object.assign(GAL[m.target].section,d);galTouch(m.target)}else if(m.target==='md'){Object.assign(MD.section,d);mdTouch()}else{Object.assign(D.section,d);touch()}S.modal=null;toast('Section details saved.');render()},
  sdCancel(){const m=S.modal;if(m&&JSON.stringify(m.draft)!==m.orig&&!m.confirm){m.confirm=true;render();return}S.modal=null;render()},
  exhNav(){const go=()=>{S.page='exh';S.exhFolder=null;S.exhMode='grid';S.exhQ='';S.drawer=null;S.mode=null;S.popover=null;S.secMenu=false;render();window.scrollTo(0,0)};if(S.sec==='md'&&mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:go,level:'md'};render();return}if(S.page==='exh'){go();return}guard(go)},
  exhBack(){ACT.exhNav()},
  exhsNav(){const go=()=>{S.page='exhs';S.drawer=null;S.mode=null;S.popover=null;S.secMenu=false;render();window.scrollTo(0,0)};if(S.sec==='md'&&mdDirty()&&S.page==='editor'){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:go,level:'md'};render();return}if(S.page!=='editor'){go();return}guard(go)},
  exhsOpen(k){{const i=EXHS.findIndex(x=>x.key===k);if(i>0)EXHS.unshift(...EXHS.splice(i,1))}setExh(k);S.page='exh';S.exhFolder=null;S.exhMode='grid';S.exhQ='';S.exhLoading=true;render();window.scrollTo(0,0);clearTimeout(ACT.exhsOpen.t);ACT.exhsOpen.t=setTimeout(()=>{S.exhLoading=false;render();if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.effects.staggerIn('.dgrid.folders > *, .dgrid.files > *')},420)},
  exhsFilter(k){S.exhsFilter=k;render()},
  exhsDetails(k){if(S.exhRename)exhNameCommit(false,true);exhDetails(k)},
  exhsEdit(k){if(S.exhRename===k){exhNameCommit();return}S.exhRename=k;render();const i=document.querySelector(`[data-exhname="${k}"]`);if(i){i.focus();i.select()}},
  exhDates(k){const x=EXHS.find(e=>e.key===k),[a,b]=exhRange(x);S.modal={kind:'exhDates',k,a,b,view:new Date(a.getFullYear(),a.getMonth(),1),pickingEnd:false};render()},
  dpPickMode(a){const [mode,off]=a.split('|'),m=S.modal,c=new Date(m.view.getFullYear(),m.view.getMonth()+(+off),1);m.pick={mode,off:+off,year:m.pick?.year??c.getFullYear()};if(!m.pick.year)m.pick.year=c.getFullYear();render()},
  dpPkStep(d){S.modal.pick.year+=+d;render()},
  dpPkYear(y){const p=S.modal.pick;p.year=+y;p.mode='month';render()},
  dpPkMonth(i){const m=S.modal,p=m.pick;m.view=new Date(p.year,+i-p.off,1);m.pick=null;render()},
  dpPkClose(){S.modal.pick=null;render()},
  dpNav(d){const m=S.modal;m.view=new Date(m.view.getFullYear(),m.view.getMonth()+(+d),1);render()},
  dpPick(iso){const m=S.modal,d=new Date(iso+'T00:00:00');if(!m.pickingEnd||d<m.a){m.a=d;m.b=null;m.pickingEnd=true}else{m.b=d;m.pickingEnd=false}render()},
  dpSave(){const m=S.modal;if(!m.b){toast('Pick an end date too.');return}const x=EXHS.find(e=>e.key===m.k);x.start=isoD(m.a);x.dates=fmtRange(m.a,m.b);S.modal=null;toast(`${x.name} now runs ${x.dates}.`);render()},
  exhsNew(){toast('Creating a new exhibition isn\'t built yet.')},
  exhsPage(n){S.exhsPg=Math.max(1,+n||1);render();document.querySelector('.content')?.scrollTo?.({top:0})},
  exhOpen(arg){const [k,scrId]=String(arg).split('|');if(GAL[k]){S.page='editor';S.sec=k;S.secMenu=false;const i=arguments.length&&String(arg).split('|')[1];if(i!=null&&GAL[k].screens[+i])GAL[k].cur=+i;render();window.scrollTo(0,0);return}S.page='editor';S.sec=k;S.secMenu=false;S.view='map';if(k==='map'){S.tab='screen';if(scrId)S.screen=scrId}else{S.md.view='screen';S.md.tab='list';S.md.draft=null;if(scrId!=null&&MD.screens[+scrId])MD.cur=+scrId}render();window.scrollTo(0,0)},
  exhMode(m){S.exhMode=m;render()},
  exhFolder(k){S.exhFolder=k||null;S.exhQ='';render();window.scrollTo(0,0);if(k&&window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.effects.staggerIn('.dgrid.files > *')},
  exhAddDisplay(k){if(k==='md'){ACT.mdAddScreen();return}if(GAL[k]){ACT.galAddScreen(k);return}toast('Adding screens to this template isn\'t part of this prototype yet.')},
  exhToggle(k){const c=S.exhClosed||(S.exhClosed=[]);S.exhClosed=c.includes(k)?c.filter(x=>x!==k):[...c,k];render()},
  exhMore(){toast('Rename, move and delete aren\'t part of this prototype yet.')},
  exhDup(){toast('Duplicating sections and screens isn\'t part of this prototype.')},
  exhDel(){toast('Deleting screens isn\'t part of this prototype.')},
  exhRename(){toast('Exhibition details are edited from the Exhibitions list (not in this prototype).')},
  exhSaveAll(){toast('All sections saved as draft.')},
  exhPublishAll(){MD.section.status='live';MD.section.edited=false;D.section.status='live';D.section.edited=false;toast('All sections published to the kiosks.');render()},
  exhAddSection(){toast('Adding a section opens the Choose a Layout Template modal (not in this prototype).')},
  imSaveSection(){if(drawerDirty()){ACT.saveDrawer();return}toast('Section saved as draft.')},
  mdSaveSection(){if(mdDirty())ACT.mdSave();else toast('Section saved as draft.')},
  mdsLang(l){MD.section.lang=l;render()},
  mdsTrans(v){MD.section.transition=v;mdTouch();render()},
  mdsSlugAuto(){MD.section.slugAuto=true;render()},
  mdsPick(k){S.mdsPick=k;document.getElementById('mds-file')?.click()},
  mdcSet(arg){const [k,v]=arg.split('|');S.modal.draft[k]=v;render()},
  mdcSave(){const d=S.modal.draft,wasLoop=MD.settings.playback==='loop';MD.settings=d;S.modal=null;mdTouch();toast(d.playback==='loop'&&!wasLoop&&MD.items.some(x=>x.role==='landing')?'Screen settings saved. Playback is Loop, so the landing page plays as a regular item.':'Screen settings saved.');render()},
  mdAddScreen(){if(MD.screens.length>=MAX_SCREENS){toast(`A section can have up to ${MAX_SCREENS} screens.`);return}const go=()=>{const name=nextScreenName(MD.screens.map(x=>x.name)),st=clone(MD.screens[0].settings);st.screenId=String(100+MD.screens.length+1);MD.screens.push({id:nid('ms'),name,items:[],settings:st});MD.cur=MD.screens.length-1;Object.assign(S.md,{tab:'list',draft:null,sel:null,idx:0,adding:false});mdTouch();toast(`${name} added.`);render()};if(mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:go,level:'md'};render();return}go()},
  mdScreen(i){i=+i;if(i===MD.cur)return;const go=()=>{MD.cur=i;Object.assign(S.md,{tab:'list',draft:null,sel:null,idx:0,adding:false});render()};if(mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:go,level:'md'};render();return}go()},
  mdFull(){S.mdFull=true;S.mdTo=null;S.mdPlay={i:0,paused:false,left:MD_SAMPLE_MS};render();mdPlayArm();mdIdleArm()},
  mdToYes(){clearInterval(mdToStart.t);S.mdTo=null;render();if(!S.mdPlay.paused)mdPlayArm();mdIdleArm()},
  mdToNo(){mdToEnd()},
  mdFullClose(){clearTimeout(mdPlayArm.t);clearTimeout(mdIdleArm.t);clearInterval(mdToStart.t);S.mdTo=null;S.mdFull=false;S.mdPlay=null;render()},
  mdFullStep(d){const n=MD.items.length,p=S.mdPlay;p.i=(p.i+(+d)+n)%n;p.left=MD_SAMPLE_MS;render();mdPlayArm()},
  mdPlayToggle(){const p=S.mdPlay;if(!p)return;const el=document.querySelector('.md-full');if(p.paused){p.paused=false;el?.classList.remove('paused');mdPlayArm()}else{clearTimeout(mdPlayArm.t);p.left=Math.max(0,p.left-(Date.now()-p.start));p.paused=true;el?.classList.add('paused')}const b=document.querySelector('.fv-pp');if(b){b.innerHTML=p.paused?PV_PLAY:PV_PAUSE;b.setAttribute('aria-label',p.paused?'Play':'Pause');b.title=p.paused?'Play':'Pause'}},
  mdZoom(a){S.md.zoom=clamp(S.md.zoom+(+a),50,150);render()},
  mdShow(i){S.md.idx=+i;render()},
  mdUpload(){document.getElementById('md-file')?.click()},
  mdAdd(){const m=S.md,go=()=>{m.draft=null;m.tab='list';m.adding=false;S.modal={kind:'mdAddMedia',role:'standard',media:null,lang:'en',title:L2(''),desc:L2(''),lib:false,libF:'all',libQ:'',libSel:null,note:true};render()};if(mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:go,level:'md'};render();return}go()},
  mdamRole(r){if(r==='landing'&&MD.settings.playback==='loop')return;S.modal.role=r;render()},
  mdamBrowse(){document.getElementById('md-file-m')?.click()},
  mdamLib(){const a=S.modal;a.lib=!a.lib;a.libSel=a.media&&a.media.src==='Library'?[a.media.file]:[];a.libQ='';a.libJust=a.lib;render();a.libJust=false;if(a.lib)setTimeout(()=>document.getElementById('am-libq')?.focus({preventScroll:true}))},
  mdamLibF(f){S.modal.libF=f;render()},
  mdamLibSel(f){const a=S.modal;const s=libPicked(a);a.libSel=s.includes(f)?s.filter(x=>x!==f):[...s,f];render()},
  /* ticks or clears every file the list shows now; picks made under another filter stay */
  mdamLibAll(){const a=S.modal,s=libPicked(a),q=a.libQ||'',seen=MD_LIBRARY.filter(x=>(a.libF==='all'||x.kind===a.libF)&&x.file.toLowerCase().includes(q)).map(x=>x.file),all=seen.every(f=>s.includes(f));
    a.libSel=all?s.filter(f=>!seen.includes(f)):[...new Set([...s,...seen])];render()},
  /* one file: shown in the modal first, then Save. Several: each is added to the list straight away */
  mdamLibAdd(){const a=S.modal,picks=libPicked(a).map(f=>MD_LIBRARY.find(x=>x.file===f)).filter(Boolean);if(!picks.length)return;
    if(picks.length===1){a.media={...picks[0],src:'Library'};a.lib=false;render();return}
    const t=a.t||'md',ids=picks.map(x=>MEDIA_ADD[t].add({...x,src:'Library'})),list=MEDIA_ADD[t].list();S.modal=null;MEDIA_ADD[t].touch();
    toast(`${ids.length} ${t==='cw'?'images':'media items'} added to the ${t==='md'?'sequence':'media list'}.`,()=>{for(let i=list.length-1;i>=0;i--)if(ids.includes(list[i].id))list.splice(i,1);MEDIA_ADD[t].touch();render()})},
  mdamPick(f){const x=MD_LIBRARY.find(x=>x.file===f);if(!x)return;S.modal.media={...x,src:'Library'};S.modal.lib=false;render()},
  mdamRemove(){S.modal.media=null;render()},
  mdamLang(l){S.modal.lang=l;render()},
  mdamNote(){S.modal.note=false;render()},
  mdamClose(){S.modal=null;render()},
  mdamSave(){const a=S.modal;if(!a.media){toast('Choose a media file first, from your computer or the Media Library.');return}
    let note='';if(a.role==='landing'){const o=MD.items.find(x=>x.role==='landing');if(o){o.role='standard';note=` “${o.title.en||o.file}” is now Standard Media.`}}
    const auto=a.media.file.replace(/\.[^.]+$/,'').replace(/[-_]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
    const {src,...med}=a.media;MD.items.push(mdItem({...med,role:a.role,title:L2(a.title.en||auto,a.title.zh),desc:L2(a.desc.en,a.desc.zh)}));
    S.md.idx=MD.items.length-1;S.modal=null;mdTouch();toast(`${a.title.en||auto} added to the sequence.${note}`);render()},
  mdFilter(k){S.md.filter=S.md.filter===k?'all':k;render()},
  mdAddCancel(){S.md.adding=false;S.md.pick=[];render()},
  mdAddSave(){const m=S.md,picked=MD_LIBRARY.filter(x=>m.pick.includes(x.file));picked.forEach(x=>MD.items.push(mdItem({file:x.file,kind:x.kind,dur:x.dur,size:x.size,img:x.img,src:x.src,title:L2(x.file.replace(/\.[^.]+$/,'').replace(/[-_]/g,' ').replace(/\b\w/g,c=>c.toUpperCase()))})));m.adding=false;m.pick=[];m.idx=MD.items.length-picked.length;mdTouch();toast(`${picked.length} media item${picked.length===1?'':'s'} added to the sequence.`);render()},
  mdOpen(id){const m=S.md,go=()=>{const it=mdItemOf(id);m.sel=id;m.draft=clone(it);m.orig=JSON.stringify(it);m.tab='edit';m.adding=false;m.idx=MD.items.indexOf(it);render()};if(mdDirty()&&m.draft.id!==id){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:go,level:'md'};render();return}go()},
  mdTab(t){const m=S.md;if(t==='edit'&&!m.draft)return;if(t==='list'&&mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you leave?',next:()=>{m.draft=null;m.tab='list';render()},level:'md'};render();return}m.tab=t;if(t==='list'){m.draft=null}render()},
  mdRoleMenu(id){S.md.roleMenu=S.md.roleMenu===id?null:id;render()},
  mdSetRole(arg){const [id,r]=arg.split('|'),it=mdItemOf(id);S.md.roleMenu=null;if(!it)return;let note='';if(r==='landing'){const other=MD.items.find(x=>x.role==='landing'&&x.id!==id);if(other){other.role='standard';note=` “${other.title.en||other.file}” is now Standard Media.`}}it.role=r;const d=S.md.draft;if(d&&d.id===id){d.role=r;const o=JSON.parse(S.md.orig);o.role=r;S.md.orig=JSON.stringify(o)}mdTouch();toast(`${it.title.en||it.file} set as ${MD_ROLES[r][0]}.${note}`);render()},
  mdRole(r){const d=S.md.draft;if(r==='landing'){const other=MD.items.find(x=>x.role==='landing'&&x.id!==d.id);if(other)toast(`“${other.title.en||other.file}” was the landing page; it becomes Standard Media when you save.`)}d.role=r;render()},
  mdLang(l){S.md.lang=l;render()},
  mdSpeed(v){S.md.draft.speed=+v;render()},
  mdSecs(v){S.md.draft.secs=+v;render()},
  mdSave(){const m=S.md,d=m.draft;if(d.role==='landing')MD.items.forEach(x=>{if(x.id!==d.id&&x.role==='landing')x.role='standard'});const i=MD.items.findIndex(x=>x.id===d.id);MD.items[i]=clone(d);m.orig=JSON.stringify(d);mdTouch();toast(`${d.title.en||d.file} saved.`);render()},
  mdCancel(){const m=S.md;m.draft=null;m.tab='list';render()},
  mdDelete(){S.modal={kind:'mdDelete'};render()},
  mdDeleteYes(){const m=S.md,d=m.draft,i=MD.items.findIndex(x=>x.id===d.id),gone=MD.items[i];MD.items.splice(i,1);m.draft=null;m.tab='list';m.sel=null;m.idx=0;S.modal=null;mdTouch();S.undo=()=>{MD.items.splice(i,0,gone);render()};toast('Removed from the sequence. The file stays in the Media Library.');render()},
  mdDetailsInfo(){const d=S.md.draft;if(!d.meta)d.meta={alt:{en:'',zh:''},credit:'',rights:'NHB collection',expiry:'',accession:'',tags:''};S.modal={kind:'mdMeta',lang:S.md.lang};render()},
  mdMetaLang(l){S.modal.lang=l;render()},
  mdMetaDone(){S.modal=null;render();mdRefresh()},
  mdPublish(){if(mdDirty()){S.modal={kind:'discard',msg:'This media item has changes you haven\'t saved. Save them before you publish?',next:()=>ACT.mdPublish(),level:'md'};render();return}if(!MD.items.length){toast('Add at least one media item before publishing.');return}MD.section.status='live';MD.section.edited=false;toast('Moving Display published to the kiosk.');render()},
  mdPreview(){S.preview={lang:S.md.lang,mdIdx:0,mdStarted:!MD.items.some(isLand),touched:false,timeout:null};armIdle();render();mdTick()},
  mdStart(){if(!S.preview)return;S.preview.mdStarted=true;S.preview.touched=true;S.preview.mdIdx=0;render();mdTick();armIdle()}
});


/* Clips advance when they end (full-screen preview and visitor preview); images keep their timers.
   Pausing, or the "still there?" timeout, pauses the clip too. */
const CLIP_MS={};
function mdClipMs(x){if(CLIP_MS[x.src])return CLIP_MS[x.src];const m=/^(\d+):(\d+)$/.exec(x.dur||'');return m?(+m[1]*60+ +m[2])*1000||MD_SAMPLE_MS:MD_SAMPLE_MS}
document.addEventListener('loadedmetadata',e=>{const v=e.target;if(v.matches?.('video.md-vid')&&isFinite(v.duration))CLIP_MS[v.getAttribute('src')]=Math.round(v.duration*1000)},true);
document.addEventListener('ended',e=>{if(!e.target.matches?.('video.md-vid'))return;
  const p=S.mdPlay;if(S.mdFull&&p){if(p.paused||S.mdTo!=null)return;p.i=(p.i+1)%MD.items.length;p.left=MD_SAMPLE_MS;render();mdPlayArm();return}
  const q=S.preview;if(q&&S.sec==='md'&&q.mdStarted&&q.timeout==null){q.mdIdx++;render();mdTick();return}
  if(S.md.cvPlay&&!e.target.closest('.pv'))mdCvNext()},true);
function mdClipSync(){const p=S.mdPlay;/* two copies of the same clip fight in Chrome: stop the editor canvas copy while a preview plays */if(S.preview||S.mdFull)document.querySelectorAll('video.md-vid').forEach(v=>{if(!v.closest('.pv')&&v.getAttribute('src')){v.pause();v.removeAttribute('src');v.load()}});document.querySelectorAll('.md-full video.md-vid').forEach(v=>{if(p&&(p.paused||S.mdTo!=null))v.pause();else if(v.paused&&!v.ended)v.play().catch(()=>{})});
  const q=S.preview;if(q&&q.timeout!=null)document.querySelectorAll('.pv video.md-vid').forEach(v=>v.pause())}
{const _r=render;render=function(){_r();mdClipSync()}}
{const _t=ACT.mdPlayToggle;ACT.mdPlayToggle=function(){_t.apply(this,arguments);mdClipSync()}}

/* Exhibitions paging: a page holds at most 3 rows of cards (columns follow the grid width), so the page count
   is worked out after render from the real column count. The pager sits at the bottom of the page. */
function exhsPaginate(){const g=document.querySelector('.exs-grid'),nav=document.querySelector('.content>.nf-pgn [data-act="exhsPage"]')?.closest('.content>.nf-pgn');if(!g||!nav)return;
  const cards=[...g.querySelectorAll(':scope>.exs-card')],cols=Math.max(1,getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length),per=cols*3,
    pages=Math.max(1,Math.ceil(cards.length/per)),pg=Math.min(Math.max(1,S.exhsPg||1),pages);S.exhsPg=pg;
  cards.forEach((c,i)=>{c.style.display=i>=(pg-1)*per&&i<pg*per?'':'none'});
  const want=pager(pg,pages,'exhsPage');if(nav.outerHTML!==want)nav.outerHTML=want}
{const _r=render;render=function(){_r();exhsPaginate()}}
addEventListener('resize',exhsPaginate);
