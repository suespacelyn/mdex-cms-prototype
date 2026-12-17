/* Dashboard home + Settings */
/* ---------- Dashboard home (Figma 6620:3057) ---------- */
const DB_FEED=[
  {ico:'db-feed-edit',bg:'#f1f5f9',t:'Metada Updated: ',hl:'Rosetta Stone',d:'Dr. Sarah Jenkins updated the historical provenance records for the primary catalogue.',tags:[['n','Egyptian Antiquities'],['w','Pending Review']],when:'2m ago',btn:['View updates','catSub','cw']},
  {ico:'db-feed-upload',bg:'#f1f5f9',t:'Batch Media Upload',d:'142 high-resolution TIFF images were added to the "Renaissance Sketches" collection.',prog:'COMPLETED',when:'45m ago',btn:['View images','pgNav','media']},
  {ico:'db-feed-alert',bg:'#fef2f2',t:'System Alert: Database Latency',d:'Automated systems detected higher than normal response times in the media storage cluster.',tags:[['c','Critical']],when:'1h ago',btn:['Fix now','dbFix',''],danger:true},
  {ico:'db-feed-user',bg:'#f1f5f9',t:'New User Access',d:'Access granted to Junior Curator Mark Thorne for the 19th Century Textiles archive.',when:'3h ago'}];
function homeView(){
  const ft=FT();
  const stat=(cls,ico,l,n)=>`<div class="db-stat"><span class="db-si ${cls}">${ico}</span><div class="db-sn"><p>${l}</p><b>${ft?0:n}</b></div></div>`;
  const feed=ft?emptyState(`<img src="${UI('hdr-notifications')}" alt="">`,'No updates yet','Edits, uploads and alerts from your team will show up here.').replace('class="empty-st"','class="empty-st sm"'):DB_FEED.map(f=>`<div class="db-fi"><span class="db-fic" style="background:${f.bg}"><img src="${UI(f.ico)}" alt=""></span>
      <div class="db-fb"><p class="db-ft">${esc(f.t)}${f.hl?`<span>${esc(f.hl)}</span>`:''}</p><p class="db-fd">${esc(f.d)}</p>
        ${f.tags?`<div class="db-tags">${f.tags.map(([k,l])=>`<span class="chip ${({n:'',w:'warn',c:'err'})[k]||''}">${l}</span>`).join('')}</div>`:''}${f.prog?`<div class="db-prog"><i><b></b></i><span>${f.prog}</span></div>`:''}</div>
      <div class="db-fr"><span>${f.when}</span>${f.btn?`<button class="db-fbtn ${f.danger?'danger':''}" data-act="${f.btn[1]}" data-arg="${f.btn[2]}">${f.btn[0]}</button>`:''}</div></div>`).join('');
  return `<div class="db">
    <section class="db-qa"><div class="db-qh"><h2>Welcome back.</h2><p>Pick up where you left off and manage your latest content and updates.</p></div>
      <div class="db-qb"><button class="btn primary tbar-btn" data-act="exhsNew"><img src="${UI('db-plus')}" alt="">Add New Exhibition</button><button class="btn tbar-btn" data-act="catHome"><img src="${UI('db-grid')}" alt="">Add New Catalogue</button><button class="btn tbar-btn" data-act="dbMedia"><img src="${UI('db-image')}" alt="">Add New Media</button></div></section>
    <div class="db-row"><section class="db-ua"><h3>Updates &amp; Alerts</h3><div class="db-feed">${feed}</div></section>
      <div class="db-stats">${stat('blue',`<img src="${UI('db-stat-artefacts')}" alt="">`,'Total Artefacts','1,284')}${stat('teal',`<img src="${UI('db-stat-calendar')}" alt="">`,'Scheduled Uploads','12')}${stat('orange',`<img src="${UI('db-stat-location')}" alt="">`,'Active Exhibitions','3')}${stat('raw',`<img src="${UI('db-stat-recent')}" alt="">`,'Recently Uploaded','18')}</div></div>
  </div>`;
}
/* ---------- Settings (Figma 7603:609) ---------- */
const ST_NAV=[['general','General','<path d="M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>'],['display','Screen defaults','<rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'],['media','Media Library','<rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="13" y="4" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="4" y="13" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="13" y="13" width="7" height="7" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/>'],['approvals','Approvals & publishing','<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'],['notifs','Notifications','<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20h4" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/>'],['team','Team & roles','<circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.5M17.5 14.5A5 5 0 0 1 20.5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>'],['account','Account & security','<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>']];
const ST={org:'National Heritage Board',langs:['en','zh'],tz:'Singapore, GMT+8',res:'1920 × 1080, 16:9',trans:'Sync',bg:'#0F1117',bgName:'Dark navy',sid:'EXH-{section}{screen}',approval:true,approver:'Admins & Lead Curators',history:'90 days',dirty:false};
function settingsView(){
  const tab=S.stTab||'general',sel=(k,opts,label)=>ddField({id:'st-'+k,cur:ST[k],opts,pick:'stSet',arg:v=>`${k}|${v}`,label:label||k,w:240});
  const row=(l,ctl)=>`<div class="st-row"><span class="st-l">${l}</span><span class="st-line"></span>${ctl}</div>`;
  const card=(t,d,rows)=>`<section class="st-card"><div class="st-ch"><b>${t}</b><span>${d}</span></div>${rows}</section>`;
  const general=card('Organisation','Identity used across the CMS and exported metadata.',
      row('Organisation name',`<input class="field-in sm" data-st="org" value="${esc(ST.org)}" style="width:220px">`)+
      row('Default content languages',langTags({id:'st-langs',langs:ST.langs,add:'stAddLang',remove:'stRemoveLang',label:'Default content languages'}))+
      row('Timezone',sel('tz',['Singapore, GMT+8','Hong Kong, GMT+8','London, GMT+0','Sydney, GMT+11'],'Timezone')))
    +card('Screen defaults','Applied to new sections and screens unless overridden.',
      row('Default screen resolution',sel('res',['1920 × 1080, 16:9','3840 × 2160, 16:9','1080 × 1920, 9:16'],'Default screen resolution'))+
      row('Default transition',`<span class="st-seg">${['Sync','0.5s','1s'].map(v=>`<button class="${ST.trans===v?'on':''}" data-act="stSet" data-arg="trans|${v}">${v}</button>`).join('')}</span>`)+
      row('Default background colour',`<label class="st-col"><span class="sw" style="background:${ST.bg}"></span><input type="color" data-st="bg" value="${ST.bg.toLowerCase()}" aria-label="Default background colour"><b>${ST.bgName}</b><i>${ST.bg}</i></label>`)+
      row('Screen ID format',`<input class="field-in sm" data-st="sid" value="${esc(ST.sid)}" style="width:240px">`))
    +card('Approvals &amp; publishing','Control who can push changes live.',
      row('Require approval before publishing',`<label class="swt"><span class="sw"><input type="checkbox" role="switch" aria-label="Require approval before publishing" ${ST.approval?'checked':''} data-act="stSet" data-arg="approval|${!ST.approval}"><img class="off" src="ui-assets/switch-off.svg" alt=""><img class="on" src="ui-assets/switch-on.svg" alt=""></span></label>`)+
      row('Who can approve',sel('approver',['Admins & Lead Curators','Admins only','All curators'],'Who can approve'))+
      row('Keep version history for',sel('history',['30 days','90 days','1 year','Forever'],'Keep version history for')));
  const body=tab==='general'?general:`<div class="st-card st-soon"><b>${ST_NAV.find(n=>n[0]===tab)[1]}</b><span>These settings are not designed yet.</span></div>`;
  const cur=ST_NAV.find(n=>n[0]===tab);
  return `<div class="stg"><nav class="st-nav" aria-label="Settings"><div class="st-nav-in"><span class="st-nh">SETTINGS</span>${ST_NAV.map(([k,l,ic])=>`<button class="${tab===k?'on':''}" data-act="stTab" data-arg="${k}" ${tab===k?'aria-current="page"':''}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">${ic}</svg>${esc(l)}</button>`).join('')}</div></nav>
    <div class="st-main"><div class="st-head"><div><h2>${esc(cur[1])}</h2><p>${tab==='general'?'Organisation details and system-wide defaults':'Coming soon'}</p></div>${tab==='general'?`<button class="btn primary" data-act="stSave" ${ST.dirty?'':'disabled'}>Save changes</button>`:''}</div><div class="st-body">${body}</div></div></div>`;
}
Object.assign(ACT,{
  dbFix(){toast('The media storage team has been alerted.')},
  dbMedia(){pgGo('media');setTimeout(()=>document.getElementById('ml-file')?.click(),50)},
  stTab(k){S.stTab=k;render()},
  stSet(a){const [k,v]=a.split('|');ST[k]=v==='true'?true:v==='false'?false:v;ST.dirty=true;render()},
  stAddLang(k){if(!ST.langs.includes(k)){ST.langs.push(k);ST.dirty=true}render()},
  stRemoveLang(k){ST.langs=ST.langs.filter(x=>x!==k);ST.dirty=true;render()},
  stSave(){ST.dirty=false;toast('Settings saved.');render()}
});
document.addEventListener('input',e=>{const k=e.target.dataset?.st;if(!k)return;ST[k]=e.target.value;if(k==='bg'){ST.bg=e.target.value.toUpperCase();ST.bgName='Custom'}if(!ST.dirty){ST.dirty=true;const b=document.querySelector('.st-head [data-act=stSave]');if(b)b.disabled=false}if(k==='bg'){const sw=document.querySelector('.st-col .sw'),i=document.querySelector('.st-col i'),n=document.querySelector('.st-col b');if(sw)sw.style.background=ST.bg;if(i)i.textContent=ST.bg;if(n)n.textContent=ST.bgName}});
document.addEventListener('change',e=>{const k=e.target.dataset?.st;if(!k||e.target.type==='color')return;ST[k]=e.target.value;ST.dirty=true;render()});
