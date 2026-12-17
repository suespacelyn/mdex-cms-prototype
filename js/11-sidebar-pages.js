/* Notifications, Profile, Catalogue, Media Library, Museums, Layout Templates */
/* ---------- Sidebar pages: Dashboard, Catalogue, Media Library, Museums, Layout Templates, Profile (Figma 8138:46413) ---------- */
const CAT_SUBS=[['md','Moving Display'],['th','Thematic Display'],['cw','Collections Wall'],['im','Interactive Map']];
const PG_TITLE={catHome:'Catalogue',dash:'Notifications',profile:'My Profile',media:'Media Library',museums:'Museums',layouts:'Layout Templates'};
const NOTIFS=[
  {id:'n1',ini:'MT',t:'Marcus T. requested approval to publish Screen 5, Everyday Objects',meta:'Collections Wall, Shanghai Phase 1, 12 min ago',when:'12 min ago',day:'Today',type:'req',state:'pending',unread:true},
  {id:'n2',ini:'PN',t:'Priya N. requested approval to delete temple-chant.mp3',meta:'Media Library, Audio Archive, 40 min ago',when:'40 min ago',day:'Today',type:'req',state:'pending',unread:true},
  {id:'n3',ini:'EK',t:'Erin K. approved your request to change background colour on Heritage Crafts',meta:'Thematic Display, 2 hours ago',when:'2 hours ago',day:'Today',type:'appr',state:'approved'},
  {id:'n4',ini:'MT',t:'Marcus T. requested approval to publish exhibition Shanghai Phase 1',meta:'4 sections, 7 screens, Yesterday 17:20',when:'Yesterday 17:20',day:'Earlier',type:'req',state:'pending'},
  {id:'n5',ini:'PN',t:'Priya N. requested to replace media on Screen 2, Buses of Singapore',meta:'Moving Display, Yesterday 09:05',when:'Yesterday 09:05',day:'Earlier',type:'req',state:'rejected'},
  {id:'n6',ini:'EK',t:'Erin K. published Screen 1, Welcome to Shanghai',meta:'Moving Display, 2 days ago',when:'2 days ago',day:'Earlier',type:'other',state:null},
  ...[['QH','Qi H. mentioned you on Screen 3, Night Market Stories','Moving Display','mention',null],['AR','Aisha R. requested approval to publish Screen 4, Shophouse Trades','Thematic Display','req','approved'],['SJ','Sarah J. uploaded 12 media files to Festivals of Singapore','Media Library','other',null],['MT','Marcus T. approved your request to update the Hawker Heritage logo','Moving Display','appr','approved'],['PN','Priya N. mentioned you on Screen 2, Buses of Singapore','Moving Display','mention',null],['EK','Erin K. requested approval to archive Streets of Memory','Collections Wall','req','rejected']].flatMap((r,j)=>[0,1,2].map(k=>{const d=3+j+k*6;return {id:`no${j}${k}`,ini:r[0],t:r[1],meta:`${r[2]}, ${d} days ago`,when:`${d} days ago`,day:'Earlier',type:r[3],state:r[4]}}))];
const MEDIA_LIB=[
  ...['a1','a5','a10','a0','a2','a12','a16','a11','a8','a9','a3','a13','a15','a7','a4','a6','a14'].map((k,i)=>({id:'ml'+i,file:['vinyl-the-stylers','rollei-35s-camera','sheares-bridge-1981','trishaw-archive','big-splash-postcard','space-age-radio','departures-board','raleigh-chopper-sign','singapore-passport-1966','orange-payphone','mobile-phone','cassette-walkman','star-lion-coils','charcoal-steamboat','keepsake-box','mrt-ticket-1987','rocking-chair'][i]+'.jpg',kind:'image',size:(1.2+i*0.37).toFixed(1)+' MB',img:'cw-assets/'+k+'.jpg',cat:'Artefacts',exh:'Shanghai Phase 1',by:'Erin K.',date:(10+i%18)+' Nov 2026'})),
  {id:'mv1',file:'hawker-stall-1972.mp4',kind:'video',dur:'0:42',size:'24.0 MB',img:'md-assets/md-1.jpg',cat:'Stories',exh:'Hawker Heritage',by:'Sarah J.',date:'8 Nov 2026'},
  {id:'mv2',file:'peranakan-family.mp4',kind:'video',dur:'2:14',size:'61.3 MB',img:'td-assets/still-peranakan.jpg',cat:'Stories',exh:'Shanghai Phase 1',by:'Erin K.',date:'7 Nov 2026'},
  {id:'mv3',file:'heritage-montage.mov',kind:'video',dur:'0:45',size:'18.2 MB',img:'md-assets/md-2.jpg',cat:'Stories',exh:'Festivals of Singapore',by:'Marcus T.',date:'5 Nov 2026'},
  {id:'au1',file:'temple-chant.mp3',kind:'audio',dur:'2:18',size:'4.1 MB',img:null,cat:'Sound',exh:'Sense of Singapore',by:'Priya N.',date:'3 Nov 2026'},
  {id:'au2',file:'market-ambience.wav',kind:'audio',dur:'3:02',size:'31.5 MB',img:null,cat:'Sound',exh:'Hawker Heritage',by:'Aisha R.',date:'1 Nov 2026'},
  {id:'3d1',file:'porcelain-vase.glb',kind:'3d',size:'18 MB',img:null,cat:'Artefacts',exh:'Woven Histories',by:'Qi H.',date:'30 Oct 2026'},
  {id:'ph1',file:'family-portrait-1950.jpg',kind:'image',size:'3.4 MB',img:'td-assets/photo-1.jpg',cat:'Portraits',exh:'Shanghai Phase 1',by:'Erin K.',date:'29 Oct 2026'},
  {id:'ph2',file:'mixed-heritage-family.jpg',kind:'image',size:'2.9 MB',img:'td-assets/photo-2.jpg',cat:'Portraits',exh:'Shanghai Phase 1',by:'Sarah J.',date:'29 Oct 2026'},
  {id:'ph3',file:'new-migrant-family.jpg',kind:'image',size:'3.1 MB',img:'td-assets/photo-3.jpg',cat:'Portraits',exh:'Shanghai Phase 1',by:'Sarah J.',date:'28 Oct 2026'},
  {id:'ph4',file:'young-adults-story.jpg',kind:'image',size:'2.6 MB',img:'td-assets/photo-4.jpg',cat:'Portraits',exh:'Shanghai Phase 1',by:'Marcus T.',date:'28 Oct 2026'}];
const MUSEUMS=[
  {id:'mu1',name:'Asian Civilisations Museum',addr:'1 Empress Place, Singapore 179555',n:342,status:'Published'},
  {id:'mu2',name:'National Museum of Singapore',addr:'93 Stamford Rd, Singapore 178897',n:1204,status:'Published'},
  {id:'mu3',name:'National Gallery Singapore',addr:'1 St Andrew\'s Rd, Singapore 178957',n:890,status:'Published'},
  {id:'mu4',name:'Peranakan Museum',addr:'39 Armenian St, Singapore 179941',n:215,status:'Draft'},
  {id:'mu5',name:'Singapore Art Museum',addr:'39 Keppel Rd, Singapore 089065',n:168,status:'Published'},
  {id:'mu6',name:'ArtScience Museum',addr:'6 Bayfront Ave, Singapore 018974',n:97,status:'Draft'},
  {id:'mu7',name:'Indian Heritage Centre',addr:'5 Campbell Ln, Singapore 209924',n:73,status:'Archived'}];
const LAYOUTS=[
  {k:'md',name:'Moving Display',sub:'Video carousel, Loop or Action-triggered playback',cap:'4 videos / screen',disp:'Up to 4 screens',c:'#4f6bed',bg:'#eaf0ff',icon:'md-role-standard'},
  {k:'th',name:'Thematic Display',sub:'Tile grid with secondary reveal overlay',cap:'12 artefacts / screen',disp:'Up to 4 screens',c:'#22b07d',bg:'#e3f7ee',icon:'type-image'},
  {k:'cw',name:'Collections Wall',sub:'Multi-screen distributed tile wall',cap:'Unlimited artefacts',disp:'3 portrait screens',c:'#f0883e',bg:'#fff0e3',icon:'view-grid'},
  {k:'im',name:'Interactive Map',sub:'Map with clickable hotspots and detail levels',cap:'40 hotspots / screen',disp:'Up to 4 screens',c:'#8b5cf6',bg:'#f1eaff',icon:'type-image'}];
const IM_CAT=[['Thian Hock Keng Temple','Hotspot, Level 2','image'],['Chinatown Complex','Hotspot, Level 2','video'],['Sri Mariamman Temple','Hotspot, Level 3','image'],['Ann Siang Hill','Hotspot, Level 2','audio'],['Pagoda Street','Hotspot, Level 2','image']];
function pgGo(page,arg){S.modal=null;S.exhRename=null;S.mode=null;S.drawer=null;S.popover=null;S.secMenu=false;S.page=page;if(page==='cat'){S.catK=arg||S.catK||'md';S.catOpen=true}if(page==='media')S.ml=S.ml||{view:'grid',type:'all',q:'',pg:1};if(page==='museums')S.mu=S.mu||{f:'All',q:''};render();window.scrollTo(0,0)}
function pgHead(t,sub,right){return `<div class="pg-head"><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div>${right||''}</div>`}
const kindIco=k=>k==='video'?'▶':k==='audio'?'<span class="wave">▍▌▎▌▍</span>':k==='3d'?'⬡':'▣';
function dashView(){
  const f=S.nf||'all',per=6,match=n=>f==='all'||n.type===f||(f==='req'&&n.type==='req');
  const list=NOTIFS.filter(match),pages=Math.max(1,Math.ceil(list.length/per)),pg=Math.min(S.npg||1,pages),rows=list.slice((pg-1)*per,pg*per);
  const pend=NOTIFS.filter(n=>n.type==='req'&&n.state==='pending').length;
  const tabs=[['all','All',NOTIFS.length],['req','Requests',pend],['appr','Approved',0],['mention','Mentions',0]];
  const st=s=>s?`<span class="chip ${({pending:'warn',approved:'live',rejected:'err'})[s]||''}">${s[0].toUpperCase()+s.slice(1)}</span>`:'';/* status = .chip (merged from .nf-st) */
  const item=n=>`<li class="nf-item"><span class="nf-av"><span>${n.ini}</span>${n.unread?`<img class="nf-dot" src="${UI('nt-dot')}" alt="Unread">`:''}</span>
    <div class="nf-body"><p class="nf-t">${esc(n.t)}</p><div class="nf-meta">${st(n.state)}<span>${esc(n.meta)}</span></div>
      ${n.state==='pending'?`<div class="nf-acts"><button class="btn primary sm" data-act="nfAct" data-arg="${n.id}|approved">Approve</button><button class="btn sm" data-act="nfAct" data-arg="${n.id}|rejected">Reject</button><button class="nf-link" data-act="exhsNav">Review changes</button></div>`:''}</div>
    <div class="nf-r"><span>${n.when}</span><button class="nf-more" data-act="nfMore" data-arg="${n.id}" aria-label="More options">⋯</button></div></li>`;
  const groups=['Today','Earlier'].map(d=>[d,rows.filter(n=>n.day===d)]).filter(([,a])=>a.length);
  return `<div class="nf">${PH2({title:'Notifications',sub:'Requests to publish, approvals and mentions from your team.',pills:phPills(tabs.map(([k,l])=>[k,l]),f,'nfFilter'),actions:`<button class="btn tbar-btn" data-act="nfReadAll"><img src="${UI('nt-check')}" alt="" style="width:12px;height:9px">Mark all as read</button>`})}
    <div class="nf-list">${groups.map(([d,a])=>`<div class="nf-grp"><div class="nf-gh">${d.toUpperCase()}</div><ul>${a.map(item).join('')}</ul></div>`).join('')||'<p class="hint">Nothing here yet.</p>'}</div>
    ${pager(pg,pages,'nfPage')}
  </div>`;
}
function profileView(){
  const row=(l,v)=>`<div><span>${l}</span><b>${v}</b></div>`;
  return `<div class="pg"><section class="pf-card"><div class="pf-band"></div><div class="pf-id"><span class="pf-av">EK</span><div><h2>Erin Koh <span class="tpill" style="--c:var(--brand-base)">Exhibition Curator</span></h2><p>erin.koh@nhb.gov.sg &nbsp; Singapore &nbsp; National Heritage Board</p></div><button class="btn primary" data-act="pfEdit">Edit profile</button></div></section>
    <div class="pf-grid"><section class="pf-box"><div class="pf-bh"><h3>Personal information</h3><button class="link" data-act="pfEdit">Edit</button></div><div class="pf-info">${row('Full name','Erin Koh')+row('Location','Singapore')+row('Email','erin.koh@nhb.gov.sg')+row('Joined','12 Jan 2024')+row('Department','Exhibitions &amp; Programmes')+row('Museum','National Heritage Board')+row('Role','Exhibition Curator')}</div></section>
    <section class="pf-box"><div class="pf-bh"><h3>Recent activity</h3><button class="link" data-act="pgNav" data-arg="dash">View all</button></div><ul class="pf-act"><li><i style="background:#1f5c66"></i><b>Edited "Moving Display, Gallery 2"</b><span>2 hours ago</span></li><li><i style="background:#3b82f6"></i><b>Uploaded 4 media files</b><span>Yesterday</span></li><li><i style="background:#16a34a"></i><b>Published "Heritage Montage"</b><span>3 days ago</span></li></ul></section></div></div>`;
}
function catItems(k){
  if(k==='md')return MD.items.map(x=>({t:x.title.en||x.file,sub:MD_KIND[x.kind]+(x.dur?', '+x.dur:''),kind:x.kind,img:x.img,role:x.role}));
  if(k==='th'||k==='cw')return GAL[k].screens.flatMap(sc=>sc.items).map(x=>({t:x.title.en||'Untitled',sub:k==='cw'?[x.details?.acc,x.details?.date].filter(Boolean).join(', '):(x.media?.dur?'Video, '+x.media.dur:'Video'),kind:x.media?.kind||'image',img:k==='th'?x.photo||x.tile:x.thumb,id:x.id}));
  const hs=D.order.flatMap(o=>D.screens[o].hotspots);return (hs.length?hs.map(h=>({t:h.title?.en||h.name||'Hotspot',sub:'Hotspot',kind:h.kind||'image'})):IM_CAT.map(([t,sub,kind])=>({t,sub,kind})));
}
function catView(){
  const k=S.catK||'md',name=CAT_SUBS.find(c=>c[0]===k)[1],q=(S.catQ||'').toLowerCase(),kd=fv('cat','kind');let rows=catItems(k).filter(r=>(!q||r.t.toLowerCase().includes(q))&&(kd==='any'||r.kind===kd));if(fv('cat','sort')==='az')rows=[...rows].sort((a,b)=>a.t.localeCompare(b.t));
  const per=10,tot=rows.length,pages=Math.max(1,Math.ceil(tot/per)),pgKey=k+'|'+q+'|'+kd;if(S.catPgKey!==pgKey){S.catPgKey=pgKey;S.catPg=1}const pg=Math.min(Math.max(1,S.catPg||1),pages),off=(pg-1)*per;rows=rows.slice(off,off+per);
  const pgr=pager(pg,pages,'catPage');
  return `<div class="pg">${PH2({back:['catHome','','Back to Catalogue'],title:esc(name),sub:(CAT_INFO[k]||[''])[0],search:searchBar('cat','data-catq','Search items',S.catQ),chips:fltChips('cat'),actions:`<button class="btn primary tbar-btn" data-act="catOpenEditor" data-arg="${k}">Open in section editor</button>`})}
    <table class="exh-tbl pg-tbl"><thead><tr><th class="c-n">#</th><th>Media</th><th>Title</th><th>Details</th><th>Exhibition</th><th class="c-act">Actions</th></tr></thead><tbody>
    ${rows.map((r,i)=>`<tr><td class="c-n">${off+i+1}</td><td><span class="pg-th">${r.img?`<img src="${r.img}" alt="">`:`<i>${kindIco(r.kind)}</i>`}</span></td><td><b>${esc(r.t)}</b></td><td class="muted">${esc(r.sub||'')}</td><td class="muted">Shanghai Phase 1</td><td class="c-act"><button class="iconbtn sm" data-act="catOpenEditor" data-arg="${k}" aria-label="Edit ${esc(r.t)}">${IMG('pencil-16')}</button></td></tr>`).join('')||`<tr><td colspan="6" class="none">${q?'No items match your search.':'No items yet.'}</td></tr>`}
    </tbody></table><p class="hint">${pages>1?`Showing ${off+1}–${off+rows.length} of ${tot} items`:`${tot} item${tot===1?'':'s'}`}</p>${pgr}</div>`;
}
ACT.catPage=function(n){S.catPg=+n;render();scrollTo(0,0)};
function mediaView(){
  const m=S.ml,q=(m.q||'').toLowerCase(),fc=fv('media','cat'),fe=fv('media','exh'),fs=fv('media','sort');let all=MEDIA_LIB.filter(x=>(m.type==='all'||x.kind===m.type)&&(fc==='any'||x.cat===fc)&&(fe==='any'||x.exh===fe)&&(!q||x.file.toLowerCase().includes(q)));if(fs==='az')all=[...all].sort((a,b)=>a.file.localeCompare(b.file));if(fs==='size')all=[...all].sort((a,b)=>parseFloat(b.size)-parseFloat(a.size));
  const per=12,pages=Math.max(1,Math.ceil(all.length/per)),pg=Math.min(m.pg,pages),rows=all.slice((pg-1)*per,pg*per);
  const badge=x=>`<span class="ml-k mpill m-${x.kind}">${x.kind==='3d'?'3D':x.kind[0].toUpperCase()+x.kind.slice(1)}</span>`;
  const thumb=x=>x.img?`<img src="${x.img}" alt="">`:`<i class="ml-ph k-${x.kind}">${kindIco(x.kind)}</i>`;
  const body=m.view==='grid'?`<div class="ml-grid">${rows.map(x=>`<button class="ml-card" data-act="mlOpen" data-arg="${x.id}"><span class="ml-t">${thumb(x)}${badge(x)}<span class="ml-sz">${x.dur||x.size}</span></span><b>${esc(x.file)}</b></button>`).join('')}</div>`
    :`<table class="exh-tbl pg-tbl"><thead><tr><th>Media</th><th>Name</th><th>Type</th><th>Size</th><th>Category</th><th>Exhibition</th><th>Uploaded</th></tr></thead><tbody>${rows.map(x=>`<tr data-act="mlOpen" data-arg="${x.id}" class="clk"><td><span class="pg-th">${thumb(x)}</span></td><td><b>${esc(x.file)}</b></td><td>${badge(x)}</td><td class="muted">${x.dur?x.dur+', ':''}${x.size}</td><td class="muted">${x.cat}</td><td class="muted">${x.exh}</td><td class="muted">${x.date}, ${x.by}</td></tr>`).join('')}</tbody></table>`;
  return `<div class="pg">
    ${PH2({title:'Media Library',sub:'Upload images, video, audio or 3D files once, then reuse them across any exhibition.',search:searchBar('media','data-mlq','Search media',m.q),pills:phPills([['all','All'],['image','Images'],['video','Video'],['audio','Audio'],['3d','3D']],m.type,'mlType'),chips:fltChips('media'),actions:'<button class="btn primary tbar-btn" data-act="mlUpload">↑ Upload</button><input type="file" id="ml-file" multiple accept="image/*,video/*,audio/*" hidden data-mlfile>'})}
    <div class="pg-sub"><p class="hint">${all.length} item${all.length===1?'':'s'}, showing ${rows.length}</p><div class="pg-r"><span class="seg sm"><button class="${m.view==='grid'?'on':''}" data-act="mlView" data-arg="grid">Grid</button><button class="${m.view==='table'?'on':''}" data-act="mlView" data-arg="table">Table</button></span></div></div>${rows.length?body:'<p class="hint">No media matches.</p>'}
    ${pager(pg,pages,'mlPage')}</div>`;
}
function museumsView(){
  const m=S.mu,q=(m.q||'').toLowerCase(),so=fv('museums','sort');let rows=MUSEUMS.filter(x=>(m.f==='All'||x.status===m.f)&&(!q||x.name.toLowerCase().includes(q)));rows=[...rows].sort(so==='az'?(a,b)=>a.name.localeCompare(b.name):so==='most'?(a,b)=>b.n-a.n:(a,b)=>a.n-b.n);
  const st=s=>`<span class="chip ${s==='Published'?'live':s==='Draft'?'draft':''}">${s}</span>`;
  return `<div class="pg">${PH2({title:'Museums',sub:'The museums and galleries your exhibitions and artefacts belong to.',search:searchBar('museums','data-muq','Search museums',m.q),pills:phPills(['All','Published','Draft','Archived'].map(k=>[k,k]),m.f,'muFilter'),chips:fltChips('museums'),actions:'<button class="btn primary tbar-btn" data-act="muAdd">＋ Add Museum</button>'})}
    <div class="pg-sub"><p class="hint">${rows.length} museum${rows.length===1?'':'s'}</p></div>
    <table class="exh-tbl pg-tbl"><thead><tr><th>Museum</th><th>Address</th><th>Artefacts</th><th>Status</th><th class="c-act"></th></tr></thead><tbody>
    ${rows.map(x=>`<tr><td><span class="mu-n"><i><img src="${SB('museum')}" alt=""></i><b>${esc(x.name)}</b></span></td><td class="muted">${esc(x.addr)}</td><td>${x.n.toLocaleString()} artefacts</td><td>${st(x.status)}</td><td class="c-act"><button class="iconbtn sm" data-act="muEdit" data-arg="${x.id}" aria-label="Edit ${esc(x.name)}">${IMG('pencil-16')}</button></td></tr>`).join('')||'<tr><td colspan="5" class="none">No museums match.</td></tr>'}
    </tbody></table></div>`;
}
function layoutsView(){
  const q=(S.lyQ||'').toLowerCase();let rows=LAYOUTS.filter(x=>!q||x.name.toLowerCase().includes(q));if(fv('layouts','sort')==='az')rows=[...rows].sort((a,b)=>a.name.localeCompare(b.name));
  const art=x=>x.k==='md'?`<div class="ly-art md">${[0,1,2,3].map(i=>`<i class="${i===0?'on':''}">▶</i>`).join('')}</div>`:x.k==='th'?`<div class="ly-art th">${Array.from({length:12},(_,i)=>`<i class="${i===2?'on':''}"></i>`).join('')}</div>`:x.k==='cw'?`<div class="ly-art cw">${Array.from({length:30},(_,i)=>`<i class="${i===13||i===17?'on':''}"></i>`).join('')}</div>`:`<div class="ly-art im"><span></span>${[[10,25],[22,60],[45,15],[66,70],[85,35]].map(([x,y],i)=>`<i class="${i===2?'on':''}" style="left:${x}%;top:${y}%"></i>`).join('')}</div>`;
  return `<div class="pg">${PH2({title:'Layout Templates',sub:'The 4 screen layouts a section can use. Each section uses one template.',search:searchBar('layouts','data-lyq','Search Layout Templates',S.lyQ),chips:fltChips('layouts')})}

    <div class="ly-grid">${rows.map(x=>`<button class="ly-card" data-act="lyOpen" data-arg="${x.k}" style="--c:${x.c};--bg:${x.bg}">${art(x)}<div class="ly-b"><b>${x.name}</b><span>${x.sub}</span><dl><div><dt>Capacity</dt><dd>${x.cap}</dd></div><div><dt>Screen</dt><dd>${x.disp}</dd></div></dl></div></button>`).join('')}</div></div>`;
}
const CAT_INFO={md:['Videos and images that play one after another on a screen, plus their landing and transition pages.','Moving Display'],th:['Portrait tiles and the stories that play when a visitor taps one.','Thematic Display'],cw:['Artefacts on the wall, each with its photo and catalogue details such as accession number and year.','Collections Wall'],im:['Places pinned on a map, with what opens when a visitor taps each one.','Interactive Map']};
/* Catalogue landing (Figma "Navigation/Dashboard" 8391:46671): "Catalogue Sections", one card per template.
   Cards reuse the Section Cards component from Add Section (asArt / asIco / .as-card). */
function catHomeView(){
  const tk=k=>k==='im'?'map':k;
  return `<div class="pg ch">${PH2({title:'Catalogue Sections',sub:'Tap into a section to manage your catalogues for each section'})}
    <div class="as-grid ch-secs">${CAT_SUBS.map(([k,l])=>{const t=asT(tk(k));return `<button class="as-card" data-act="catSub" data-arg="${k}" aria-label="Open ${l} catalogue">${asArt(tk(k))}<span class="as-cn">${asIco(tk(k))}<b>${l}</b></span><small>${t.card}</small></button>`}).join('')}</div>
  </div>`;
}
const PAGES={catHome:catHomeView,dash:dashView,profile:profileView,cat:catView,media:mediaView,museums:museumsView,layouts:layoutsView};
function pgModal(m){
  const wrap=inner=>`<div class="scrim"><div class="modal pg-modal" role="dialog" aria-modal="true">${inner}</div></div>`;
  const head=(t,p)=>`<div class="m-head"><div class="r"><h2>${t}</h2><button class="xbtn" data-act="closeModal" aria-label="Close">${IMG('x-16')}</button></div>${p?`<p>${p}</p>`:''}</div>`;
  if(m.kind==='museum'){const d=m.draft;return wrap(head(m.id?'Edit Museum':'Add Museum','Add a museum so curators can link artefacts and media to it.')+`<div class="mu-form"><div class="mu-img" data-act="muImg" role="button" tabindex="0">${d.img?`<img class="mu-photo" src="${d.img}" alt="">`:`${IMG('type-image')}<b>Choose your file or drag &amp; drop</b><small>JPEG, PNG formats, up to 50MB</small><span class="btn sm">＋ Browse files</span>`}</div>
      <div class="mu-f"><label><span class="label">Museum Name</span><input class="inp" data-muf="name" value="${esc(d.name)}" placeholder="e.g. Asian Civilisations Museum"></label><label><span class="label">Museum Address</span><input class="inp" data-muf="addr" value="${esc(d.addr)}" placeholder="e.g. 1 Empress Place, Singapore 179555"></label><label><span class="label">Status</span>${ddField({id:'mu-status',cur:d.status||'Draft',opts:['Draft','Published','Archived'],pick:'muStatus',label:'Status'})}</label></div></div>
      <div class="m-foot"><button class="btn cancel" data-act="closeModal">Cancel</button><button class="btn primary" data-act="muSave">${m.id?'Save changes':'Add museum'}</button></div>`)}
  if(m.kind==='exhDates')return exhDatesModal(m);
  if(m.kind==='mlInfo'){const x=MEDIA_LIB.find(x=>x.id===m.id);return wrap(head(esc(x.file),`${x.kind==='3d'?'3D':x.kind[0].toUpperCase()+x.kind.slice(1)}${x.dur?', '+x.dur:''}, ${x.size}`)+`<div class="ml-big">${x.img?`<img src="${x.img}" alt="">`:`<i class="ml-ph k-${x.kind}">${kindIco(x.kind)}</i>`}</div><dl class="ml-dl"><dt>Category</dt><dd>${x.cat}</dd><dt>Used in</dt><dd>${x.exh}</dd><dt>Uploaded</dt><dd>${x.date} by ${x.by}</dd></dl><div class="m-foot"><button class="btn red" data-act="mlDel" data-arg="${x.id}">Delete</button><button class="btn primary" data-act="closeModal">Done</button></div>`)}
  if(m.kind==='lyInfo'){const x=LAYOUTS.find(x=>x.k===m.k);return wrap(head(x.name,x.sub)+`<dl class="ml-dl"><dt>Capacity</dt><dd>${x.cap}</dd><dt>Screen</dt><dd>${x.disp}</dd><dt>Used in</dt><dd>${exhSections().filter(s=>s.key===x.k).length?'Shanghai Phase 1':'Not used yet'}</dd></dl><p class="hint">Templates are added to an exhibition as a section. Open an exhibition and use Add Section to start from this template.</p><div class="m-foot"><button class="btn" data-act="closeModal">Close</button><button class="btn primary" data-act="lyUse" data-arg="${x.k}">Open sample section</button></div>`)}
  return null;
}
Object.assign(ACT,{
  pgNav(p){pgGo(p)},
  secBack(k){ACT.exhBack()},
  /* Catalogue always takes you to the Catalogue page; clicking it again while already there folds the sub-items */
  catToggle(){if(sbCollapsed()||S.page!=='catHome'){pgGo('catHome');S.catOpen=true;render();return}const o=S.catOpen!=null?S.catOpen:true;S.catOpen=!o;render()},
  catHome(){pgGo('catHome')},
  catSub(k){pgGo('cat',k)},
  catOpenEditor(k){S.modal=null;if(k==='im'){S.page='editor';S.sec='im';render();return}ACT.exhOpen(k)},
  nfFilter(k){S.nf=k;S.npg=1;render()},
  nfPage(p){S.npg=+p;render();window.scrollTo(0,0)},
  nfMore(){toast('More options are not part of this prototype.')},
  nfAct(a){const [id,st]=a.split('|'),n=NOTIFS.find(n=>n.id===id);n.state=st;n.unread=false;toast(st==='approved'?'Request approved.':'Request rejected.');render()},
  nfReadAll(){NOTIFS.forEach(n=>n.unread=false);toast('All notifications marked as read.');render()},
  pfEdit(){toast('Profile editing is not part of this prototype.')},
  hdrSettings(){toast('Settings are not part of this prototype.')},
  mlView(v){S.ml.view=v;render()},
  mlType(t){S.ml.type=t;S.ml.pg=1;render()},
  mlPage(p){S.ml.pg=+p;render();window.scrollTo(0,0)},
  mlUpload(){document.getElementById('ml-file')?.click()},
  mlOpen(id){S.modal={kind:'mlInfo',id};render()},
  mlDel(id){const i=MEDIA_LIB.findIndex(x=>x.id===id),[x]=MEDIA_LIB.splice(i,1);S.modal=null;toast(`${x.file} deleted.`,()=>{MEDIA_LIB.splice(i,0,x)});render()},
  muFilter(f){S.mu.f=f;render()},
  muAdd(){S.modal={kind:'museum',draft:{name:'',addr:'',status:'Draft',img:null}};render()},
  muEdit(id){const x=MUSEUMS.find(x=>x.id===id);S.modal={kind:'museum',id,draft:clone(x)};render()},
  muImg(){S.modal.draft.img='md-assets/md-3.jpg';render()},
  muSave(){const m=S.modal,d=m.draft;if(!d.name.trim()){toast('Add a museum name first.');return}if(m.id){Object.assign(MUSEUMS.find(x=>x.id===m.id),d);toast('Museum saved.')}else{MUSEUMS.unshift({...d,id:nid('mu'),n:0});toast(`${d.name} added.`)}S.modal=null;render()},
  lyOpen(k){S.modal={kind:'lyInfo',k};render()},
  lyUse(k){S.modal=null;ACT.catOpenEditor(k)}
});
document.addEventListener('input',e=>{const el=e.target,ds=el.dataset;let key=null;
  if(ds.catq!==undefined){S.catQ=el.value;key='[data-catq]'}else if(ds.mlq!==undefined){S.ml.q=el.value;S.ml.pg=1;key='[data-mlq]'}else if(ds.muq!==undefined){S.mu.q=el.value;key='[data-muq]'}else if(ds.lyq!==undefined){S.lyQ=el.value;key='[data-lyq]'}
  else if(ds.muf&&S.modal?.kind==='museum'){S.modal.draft[ds.muf]=el.value;return}
  if(!key)return;const pos=el.selectionStart;render();const i=document.querySelector(key);if(i){i.focus();i.setSelectionRange(pos,pos)}});
document.addEventListener('change',e=>{const el=e.target;if(el.dataset.muf&&S.modal?.kind==='museum'){S.modal.draft[el.dataset.muf]=el.value;return}
  if(el.dataset.mlfile!==undefined&&el.files.length){[...el.files].forEach(f=>{const kind=f.type.split('/')[0];MEDIA_LIB.unshift({id:nid('ml'),file:f.name,kind:['image','video','audio'].includes(kind)?kind:'image',size:(f.size/1048576).toFixed(1)+' MB',img:kind==='image'?URL.createObjectURL(f):null,cat:'Uncategorised',exh:'Not used yet',by:'Erin K.',date:'Today'})});S.ml.pg=1;toast(`${el.files.length} file${el.files.length===1?'':'s'} uploaded.`);render()}});

document.addEventListener('input',e=>{const el=e.target,m=S.modal;if(!m)return;
  if(m.kind==='galCustomise'){const d=m.draft;if(el.dataset.galc){d[el.dataset.galc]=el.value;return}if(el.dataset.galccol!==undefined||el.dataset.galchex!==undefined){let v=el.value.trim();if(!v.startsWith('#'))v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v)){d.bgColour=v.toUpperCase();const sw=el.closest('.hexfield')?.querySelector('.swc');if(sw)sw.style.background=v}return}}
});
document.addEventListener('change',e=>{const el=e.target,m=S.modal;
  if(el.dataset.galq!==undefined)return;
  if(m?.kind==='galCustomise'){if(el.dataset.galcb){m.draft[el.dataset.galcb]=el.checked;render();return}if(el.dataset.galcn){m.draft[el.dataset.galcn]=+el.value;return}}
});
document.addEventListener('input',e=>{if(e.target.dataset.galq===undefined)return;S.gal=S.gal||{};S.gal.q=e.target.value;const pos=e.target.selectionStart;render();const i=document.querySelector('[data-galq]');if(i){i.focus();i.setSelectionRange(pos,pos)}});
document.addEventListener('keydown',e=>{if(S.galPv&&!S.modal&&e.key==='Escape'){e.preventDefault();ACT.galPvClose()}});
/* drag to reorder table rows */
document.addEventListener('dragstart',e=>{const r=e.target.closest?.('[data-galrow]');if(!r)return;S.galDrag=r.dataset.galrow;e.dataTransfer.effectAllowed='move'});
document.addEventListener('dragover',e=>{if(!S.galDrag)return;const r=e.target.closest?.('[data-galrow]');if(r){e.preventDefault();document.querySelectorAll('.gal-tbl tr.over').forEach(x=>x.classList.remove('over'));r.classList.add('over')}});
document.addEventListener('drop',e=>{if(!S.galDrag)return;const r=e.target.closest?.('[data-galrow]');const id=S.galDrag;S.galDrag=null;if(!r)return;e.preventDefault();const sc=galScr(S.sec),a=sc.items.findIndex(x=>x.id===id),b=sc.items.findIndex(x=>x.id===r.dataset.galrow);if(a<0||b<0||a===b){render();return}const [x]=sc.items.splice(a,1);sc.items.splice(b,0,x);galTouch(S.sec);render()});
document.addEventListener('dragend',()=>{S.galDrag=null;document.querySelectorAll('.gal-tbl tr.over').forEach(x=>x.classList.remove('over'))});

document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset.exhsq!==undefined){S.exhsQ=el.value;const pos=el.selectionStart;render();const n=document.querySelector('[data-exhsq]');if(n){n.focus();n.setSelectionRange(pos,pos)}return}
  if(el.dataset.exhssort!==undefined){S.exhsSort=el.value;render();return}
  if(el.dataset.exhq!==undefined){S.exhQ=el.value;const pos=el.selectionStart;render();const n=document.querySelector('[data-exhq]');if(n){n.focus();n.setSelectionRange(pos,pos)}return}
  if(S.modal?.kind==='mdCustomise'&&mdcInput(el))return;
  if(S.modal?.kind==='mdAddMedia'&&el.id==='am-libq'){const q=S.modal.libQ=el.value.toLowerCase();let n=0;document.querySelectorAll('.am-lrow').forEach(li=>{const hit=li.dataset.n.includes(q);li.hidden=!hit;n+=hit});document.querySelector('.am-lnone')?.toggleAttribute('hidden',n>0);return}
  if(S.modal?.kind==='mdAddMedia'&&el.dataset.mdam){S.modal[el.dataset.mdam][S.modal.lang]=el.value;const pt=document.querySelector('.am-pv-t');if(el.dataset.mdam==='title'&&pt)pt.textContent=el.value||'Media title';return}
  if(S.modal?.kind==='secDetails'&&sdInput(el))return;
  if(S.sec==='md'&&mdInput(el))return;
  if(el.dataset.bind&&S.drawer){
    const d=S.drawer.draft,k=el.dataset.bind,v=el.type==='checkbox'?el.checked:el.value;
    if(['title','desc','details'].includes(k)){d[k][S.drawer.lang]=v;const c=document.querySelector(`[data-count="${k}"]`);if(c)c.textContent=`${v.length} / 300`}
    else if(k.startsWith('fc.')){const kk=k.slice(3);d.fc[kk]=v;const s=document.querySelector(`[data-hex="${kk}"]`);if(s)s.textContent=v.toUpperCase();const w=document.querySelector(`[data-sw="${kk}"]`);if(w)w.style.background=v}
    else d[k]=v;
    const sv=document.querySelector('[data-act="saveDrawer"]');if(sv)sv.disabled=!drawerDirty();
    refreshScene();
  }
  else if(el.dataset.l3&&S.l3?.form){S.l3.form.draft[el.dataset.l3][S.l3.lang]=el.value;scheduleSave()}
  else if(el.dataset.l3vd&&S.l3){const k=el.dataset.l3vd;(S.l3.vd[k]||(S.l3.vd[k]={en:'',zh:''}))[S.l3.lang]=el.value;if(k==='caption'){const c=document.querySelector('[data-l3vdcount]');if(c)c.textContent=`${el.value.length} / 200`}if(k==='title'){const t=document.getElementById('stg-title');if(t)t.textContent=el.value||findH(S.l3.hid).title[S.l3.lang]||'Untitled'}const sv=document.querySelector('[data-act="l3vdSave"]');if(sv)sv.disabled=JSON.stringify(S.l3.vd)===S.l3.vdOrig}
  else if(el.dataset.vd&&S.drawer&&S.vd){const vv=S.drawer.draft.vd;(vv[el.dataset.vd]||(vv[el.dataset.vd]={en:'',zh:''}))[S.vd.lang]=el.value;const pv=document.querySelector('.vd-prev');if(pv){const tmp=document.createElement('div');tmp.innerHTML=vdPreview(S.drawer.draft,S.vd.lang);pv.replaceWith(tmp.firstElementChild)}const sv=document.querySelector('[data-act="vdSave"]');if(sv)sv.disabled=!drawerDirty()}
  else if('pinhex' in el.dataset){let v=el.value.trim();if(!v.startsWith('#'))v='#'+v;el.classList.toggle('bad',!/^#[0-9a-f]{6}$/i.test(v));if(/^#[0-9a-f]{6}$/i.test(v)){const pc=document.querySelector('[data-pincol]');pc.value=v.toLowerCase();pc.dispatchEvent(new Event('input',{bubbles:true}))}}
  else if('pincol' in el.dataset){const c=el.value;scr().settings.pin=c;const hx=document.querySelector('[data-pinhex]');if(hx&&hx!==el)hx.value=c.toUpperCase();const sw=document.querySelector('[data-sw="pin"]');if(sw)sw.style.background=c;document.querySelectorAll('[data-pinprev]').forEach(e=>{e.style.setProperty('--pin',c);e.parentElement.style.setProperty('--pin',c)});
    document.querySelectorAll('.pin:not(.sel) img.hs,.kpin img.hs:not(.placed)').forEach(i=>{const sp=document.createElement('span');sp.className='hs-css';i.replaceWith(sp)});document.querySelectorAll('.hs-css').forEach(e=>e.style.setProperty('--pin',c));document.querySelectorAll('.tree .num:not(.l)').forEach(e=>e.style.background=c)}
  else if(el.dataset.sec){D.section[el.dataset.sec]=el.type==='checkbox'?el.checked:el.type==='number'?+el.value:el.value;touch()}
  else if(el.dataset.setn&&S.modal?.draft){S.modal.draft[el.dataset.setn]=+el.value}
  else if(el.dataset.setb&&S.modal?.draft){S.modal.draft[el.dataset.setb]=el.checked}
  else if(el.dataset.set&&S.modal?.draft){S.modal.draft[el.dataset.set]=el.value;const hx=document.querySelector(`[data-hex="${el.dataset.set}"]`);if(hx)hx.textContent=el.value.toUpperCase();const w=document.querySelector(`[data-sw="${el.dataset.set}"]`);if(w)w.style.background=el.value}
  else if(el.dataset.note){NOTES.notes[el.dataset.note]=el.value;saveNotes()}
});
/* live-update only the drawer in the canvas preview while typing, so focus stays put */
function refreshScene(){const kd=document.querySelector('.stage-scene .kd');if(!kd||!S.drawer)return;const tmp=document.createElement('div');tmp.innerHTML=kdrawer(S.drawer.draft,S.drawer.lang,true);const n=tmp.firstElementChild;n.style.animation='none';kd.replaceWith(n);syncScrollbars()}
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.dataset.bind==='type'&&S.drawer){const d=S.drawer,T=TYPES[d.draft.type];if(d.draft.media&&d.draft.media.kind!==T.kind){d.err=`${d.draft.media.name} can't be used as ${T.badge}. Upload a ${T.noun} file instead.`;d.draft.media=null}else d.err=null;render();return}
  if(['panelPreview','autoplay','loop','waveform','zoom'].includes(el.dataset.bind)||el.dataset.sec==='timeout')render();
  if(el.dataset.file==='mdmedia'){mdFiles([...el.files]);el.value='';return}
  if(el.dataset.sdfile!==undefined&&el.files[0]&&S.modal?.kind==='secDetails'){S.modal.draft[S.sdPick||'logo']=el.files[0].name;el.value='';render();return}
  if(el.dataset.mdsfile!==undefined&&el.files[0]){MD.section[S.mdsPick||'logo']=el.files[0].name;mdTouch();el.value='';render();return}
  if(el.dataset.mdb&&S.md.draft){S.md.draft[el.dataset.mdb]=el.checked;render();return}
  if(el.dataset.mdcol||el.dataset.mdhex){render();return}
  if(el.dataset.file)handleFile(el.dataset.file,el.files[0]);
  if('pinhex' in el.dataset){if(el.classList.contains('bad')){el.value=scr().settings.pin.toUpperCase();el.classList.remove('bad');return}}
  if('pincol' in el.dataset||'pinhex' in el.dataset){touch();render();toast(`Hotspot colour updated for every hotspot on ${scr().name}.`)}
});

function mdRefresh(){const m=S.md,st=document.querySelector('.md-stage');if(st&&m.draft)st.innerHTML=mdStage(m.draft,{lang:m.lang});const sv=document.querySelector('[data-act="mdSave"]');if(sv)sv.disabled=!mdDirty()}
function sdInput(el){const m=S.modal,d=m.draft,ds=el.dataset,sv=()=>{const b=document.querySelector('[data-sdsave]');if(b)b.disabled=JSON.stringify(d)===m.orig};
  if(ds.sd==='title'){d.title[d.lang]=el.value;if(d.slugAuto&&d.lang==='en'){const sl=document.getElementById('sd-slug');if(sl)sl.value=mdSlug(el.value)}sv();return true}
  if(ds.sd==='desc'){d.desc=el.value;sv();return true}
  if(ds.sdslug!==undefined){d.slug=el.value;d.slugAuto=false;document.querySelector('.slug .auto')?.classList.remove('on');sv();return true}
  if(ds.sdcol!==undefined||ds.sdhex!==undefined){let v=el.value.trim();if(!v.startsWith('#'))v='#'+v;const ok=/^#[0-9a-f]{6}$/i.test(v);if(ds.sdhex!==undefined)el.classList.toggle('bad',!ok);if(!ok)return true;d.bgColour=v.toUpperCase();const w=document.querySelector('[data-sdsw]');if(w)w.style.background=v;const hx=document.querySelector('[data-sdhex]');if(hx&&hx!==el)hx.value=v.toUpperCase();const pc=document.querySelector('[data-sdcol]');if(pc&&pc!==el)pc.value=v.toLowerCase();sv();return true}
  return false}
function mdcInput(el){const d=S.modal.draft,ds=el.dataset;
  if(ds.mdc){d[ds.mdc]=el.value;return true}
  if(ds.mdcn){d[ds.mdcn]=+el.value;return true}
  if(ds.mdcb){d[ds.mdcb]=el.checked;render();return true}
  if(ds.mdcpb!==undefined){d.playback=el.checked?'loop':'action';render();return true}
  if(ds.mdccol!==undefined||ds.mdchex!==undefined){let v=el.value.trim();if(!v.startsWith('#'))v='#'+v;const ok=/^#[0-9a-f]{6}$/i.test(v);if(ds.mdchex!==undefined)el.classList.toggle('bad',!ok);if(!ok)return true;d.bgColour=v.toUpperCase();const sw=document.querySelector('[data-mdcsw]');if(sw)sw.style.background=v;const hx=document.querySelector('[data-mdchex]');if(hx&&hx!==el)hx.value=v.toUpperCase();const pc=document.querySelector('[data-mdccol]');if(pc&&pc!==el)pc.value=v.toLowerCase();return true}
  return false}
function mdInput(el){
  const m=S.md,d=m.draft,ds=el.dataset;
  if(ds.mdmeta&&S.modal?.kind==='mdMeta'){const mt=S.md.draft.meta,k=ds.mdmeta;if(k==='alt')mt.alt[S.modal.lang]=el.value;else mt[k]=el.value;if(k==='rights'){render()}return true}
  if(ds.mdsec){MD.section[ds.mdsec]=el.value;mdTouch();return true}
  if(ds.mdsect){MD.section.title[MD.section.lang]=el.value;mdTouch();if(MD.section.slugAuto&&MD.section.lang==='en'){const sl=document.querySelector('[data-mdslug]');if(sl)sl.value=mdSlug(el.value)}const b=document.querySelector('.sec-sw-btn b');if(b&&MD.section.lang==='en')b.textContent=el.value||'Moving Display';return true}
  if(ds.mdslug!==undefined){MD.section.slug=el.value;MD.section.slugAuto=false;document.querySelector('.slug .auto')?.classList.remove('on');return true}
  if(ds.mdscol!==undefined||ds.mdshex!==undefined){let v=el.value.trim();if(!v.startsWith('#'))v='#'+v;const ok=/^#[0-9a-f]{6}$/i.test(v);if(ds.mdshex!==undefined)el.classList.toggle('bad',!ok);if(!ok)return true;MD.section.bgColour=v.toUpperCase();const sw=document.querySelector('[data-mdssw]');if(sw)sw.style.background=v;const hx=document.querySelector('[data-mdshex]');if(hx&&hx!==el)hx.value=v.toUpperCase();const pc=document.querySelector('[data-mdscol]');if(pc&&pc!==el)pc.value=v.toLowerCase();mdTouch();return true}
  if(ds.mdq!==undefined){m.q=el.value;const pos=el.selectionStart;render();const n=document.querySelector('[data-mdq]');if(n){n.focus();n.setSelectionRange(pos,pos)}return true}
  if(ds.mdpick){const f=ds.mdpick;m.pick=el.checked?[...new Set([...m.pick,f])]:m.pick.filter(x=>x!==f);render();return true}
  if(ds.mdall!==undefined){const q=m.q.toLowerCase(),vis=MD_LIBRARY.filter(x=>(m.filter==='all'||x.kind===m.filter)&&(!q||x.file.toLowerCase().includes(q))&&!MD.items.some(i=>i.file===x.file)).map(x=>x.file);m.pick=el.checked?[...new Set([...m.pick,...vis])]:m.pick.filter(x=>!vis.includes(x));render();return true}
  if(!d)return false;
  if(ds.md){const k=ds.md,lang=el.id==='md-name'?'en':m.lang;d[k][lang]=el.value;const c=document.querySelector(`[data-mdcount="${k}"]`);if(c)c.textContent=`${el.value.length} / 300`;if(k==='title'){const other=el.id==='md-name'?document.getElementById('md-title'):document.getElementById('md-name');if(other&&lang==='en')other.value=el.value}mdRefresh();return true}
  if(ds.bind&&ds.bind.startsWith('fc.')){const k=ds.bind.slice(3);d.fc[k]=el.value;const h=document.querySelector(`[data-hex="${k}"]`);if(h)h.textContent=el.value.toUpperCase();const w=document.querySelector(`[data-sw="${k}"]`);if(w)w.style.background=el.value;mdRefresh();return true}
  if(ds.mdcol||ds.mdhex){const k=ds.mdcol||ds.mdhex;let v=el.value.trim();if(ds.mdhex){if(!v.startsWith('#'))v='#'+v;const ok=/^#[0-9a-f]{6}$/i.test(v);el.classList.toggle('bad',!ok);if(!ok)return true}
    if(k==='ctac')d.fc.cta=v;else d[k]=v;const sw=document.querySelector(`[data-mdsw="${k}"]`);if(sw)sw.style.background=v;const hx=document.querySelector(`[data-mdhex="${k}"]`);if(hx&&hx!==el)hx.value=v.toUpperCase();const pc=document.querySelector(`[data-mdcol="${k}"]`);if(pc&&pc!==el)pc.value=v.toLowerCase();mdRefresh();return true}
  return false;
}
function mdFiles(files){
  const m=S.md;files=files.filter(f=>/^(image|video|audio)\//.test(f.type)||MD_IMG_EXT.test(f.name)||MD_VID_EXT.test(f.name)||MD_AUD_EXT.test(f.name));if(!files.length){toast('Use an image, video or audio file.');return}
  const toItem=f=>{const kind=mdKindOf(f.type,f.name),url=URL.createObjectURL(f);return {file:f.name,kind,size:(f.size/1048576).toFixed(1)+' MB',dur:'',img:kind==='image'?url:''}};
  if(S.modal?.kind==='mdAddMedia'){S.modal.media={...toItem(files[0]),src:'Uploaded'};S.modal.lib=false;if(files.length>1)toast('Only one media file can be added at a time. The first one was used.');render();return}
  if(m.tab==='edit'&&m.draft){const o=toItem(files[0]);if(o.kind==='image'&&m.draft.kind!=='image')o.secs=4;Object.assign(m.draft,o);toast(`Media replaced with ${files[0].name}. Save to keep it.`);render();return}
  files.forEach(f=>{const o=toItem(f);MD.items.push(mdItem({...o,title:L2(f.name.replace(/\.[^.]+$/,''))}))});m.adding=false;m.pick=[];m.idx=MD.items.length-files.length;mdTouch();toast(`${files.length} file${files.length===1?'':'s'} uploaded and added to the sequence.`);render();
}
let mdDrag=null;
document.addEventListener('dragstart',e=>{const li=e.target.closest?.('[data-mdrow]');if(!li)return;mdDrag=li.dataset.mdrow;e.dataTransfer.effectAllowed='move';li.classList.add('dragging')});
document.addEventListener('dragover',e=>{const li=e.target.closest?.('[data-mdrow]');if(!li||!mdDrag)return;e.preventDefault();document.querySelectorAll('[data-mdrow].over').forEach(x=>x.classList.remove('over'));li.classList.add('over')});
document.addEventListener('dragend',()=>{mdDrag=null;document.querySelectorAll('[data-mdrow]').forEach(x=>x.classList.remove('over','dragging'))});
document.addEventListener('drop',e=>{const li=e.target.closest?.('[data-mdrow]');if(!li||!mdDrag)return;e.preventDefault();const from=MD.items.findIndex(x=>x.id===mdDrag),to=MD.items.findIndex(x=>x.id===li.dataset.mdrow);if(from<0||to<0||from===to){mdDrag=null;return}const [it]=MD.items.splice(from,1);MD.items.splice(to,0,it);mdDrag=null;mdTouch();toast(`Moved to position ${to+1}.`);render()});
function kindOf(f){const n=f.name.toLowerCase();if(/\.(glb|gltf|obj|fbx|usdz)$/.test(n))return 'model';return (f.type.split('/')[0])||'file'}
function handleFile(slot,f){
  if(!f)return;
  const ext=(f.name.split('.').pop()||'').toUpperCase();
  if(slot==='media'){
    const d=S.drawer,T=TYPES[d.draft.type],k=kindOf(f);
    if(k!==T.kind){d.err=`${T.badge} hotspots need ${T.noun} files. "${f.name}" is ${k==='image'?'an image':k==='audio'?'an audio':'a '+k} file, and the type can't be changed here.`;render();return}
    d.err=null;
    if(k==='image'){const rd=new FileReader();rd.onload=()=>{d.draft.media={name:f.name,ext,kind:k,url:rd.result};render()};rd.readAsDataURL(f)}
    else{d.draft.media={name:f.name,ext,kind:k,url:URL.createObjectURL(f)};render()}
  }else if(slot==='map'){
    if(kindOf(f)!=='image'){toast('Base maps must be JPG or PNG images.');return}
    const rd=new FileReader();
    rd.onload=()=>{const url=rd.result,img=new Image();
      img.onload=()=>{const pick={kind:'file',name:f.name,url,w:img.naturalWidth,h:img.naturalHeight};if(S.modal?.kind==='upload'){S.modal.pick=pick;render()}else{S.modal={kind:'upload',pick};render()}};
      img.onerror=()=>toast(`"${f.name}" couldn't be read as an image. Try a JPG or PNG.`);img.src=url};
    rd.readAsDataURL(f);
  }else if((slot==='logo'||slot==='bg')&&S.modal?.draft){S.modal.draft[slot]=f.name;render()}
}
document.addEventListener('dragover',e=>{const z=e.target.closest('[data-drop]');if(z){e.preventDefault();z.classList.add('over')}});
document.addEventListener('dragleave',e=>{const z=e.target.closest('[data-drop]');if(z&&!z.contains(e.relatedTarget))z.classList.remove('over')});
document.addEventListener('drop',e=>{const z=e.target.closest('[data-drop]');if(!z)return;e.preventDefault();z.classList.remove('over');if(z.dataset.drop==='mdmedia'){mdFiles([...e.dataTransfer.files]);return}const f=e.dataTransfer.files[0];if(!f)return;handleFile(z.dataset.drop==='media'?'media':'map',f)});

/* ghost hotspot follows the cursor over the map / media */
document.addEventListener('pointermove',e=>{
  const g=document.getElementById('ghost');if(!g||drag)return;
  const box=g.parentElement,r=box.getBoundingClientRect();
  const inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&e.pointerType!=='touch'&&!e.target.closest('.pin:not(.ghost),.imk-wrap,.icard,.pop,.lang-dd,.map-hint');
  g.hidden=!inside;box.style.cursor=inside?'none':'';
  if(inside){g.style.left=((e.clientX-r.left)/r.width*100)+'%';g.style.top=((e.clientY-r.top)/r.height*100)+'%'}
});
/* drag a placed hotspot on the L1 map */
let drag=null;
document.addEventListener('pointerdown',e=>{
  const pin=e.target.closest('.stage .pin[data-pin]');
  if(pin&&!S.popover){const r=pin.parentElement.getBoundingClientRect();drag={id:pin.dataset.pin,el:pin,r,x0:e.clientX,y0:e.clientY,moved:false};pin.setPointerCapture(e.pointerId);return}
  /* pan the kiosk map while a drawer is open (visitors drag to pan) */
  const km=e.target.closest('.pv [data-kmap].pannable');
  if(km&&!e.target.closest('.kpin')){const sc=km.closest('[data-kscene]').getBoundingClientRect();pan={el:km,x0:e.clientX,y0:e.clientY,k:1070/sc.width,start:{...S.preview.pan},moved:false};km.setPointerCapture(e.pointerId)}
  else if(e.target.closest('.pv .kpin')){kpinDown={x:e.clientX,y:e.clientY}}
  if(S.preview&&S.preview.timeout==null&&e.target.closest('.pv [data-kscene]')){S.preview.touched=true;armIdle()}
});
let pan=null,kpinDown=null,kpinDragged=false;
document.addEventListener('pointermove',e=>{
  if(drag){
    if(!drag.moved&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<5)return;
    drag.moved=true;drag.el.classList.add('dragging');
    drag.x=clamp((e.clientX-drag.r.left)/drag.r.width*100,0,100);drag.y=clamp((e.clientY-drag.r.top)/drag.r.height*100,0,100);
    drag.el.style.left=drag.x+'%';drag.el.style.top=drag.y+'%';
  }else if(pan){
    const dx=(e.clientX-pan.x0)*pan.k,dy=(e.clientY-pan.y0)*pan.k;if(Math.hypot(dx,dy)>3)pan.moved=true;
    pan.el.classList.add('panning');pan.el.style.transform=`translate(calc(var(--u) * ${dx}),calc(var(--u) * ${dy}))`;pan.dx=dx;pan.dy=dy;
  }
});
document.addEventListener('pointerup',e=>{
  if(drag){const g=drag;drag=null;
    if(!g.moved){openHotspot(g.id);return}
    const h=scr().hotspots.find(v=>v.id===g.id);let px,py;if(h){px=h.x;py=h.y;h.x=+g.x.toFixed(1);h.y=+g.y.toFixed(1);touch()}
    render();toast('Hotspot moved.',h?()=>{h.x=px;h.y=py}:null);return}
  if(pan){const p=pan;pan=null;p.el.classList.remove('panning');
    if(p.moved){S.preview.pan={x:p.start.x+(p.dx||0),y:p.start.y+(p.dy||0)};
      /* keep the pan inside the map edges */
      const h=findH(S.preview.open),W=1337.5,H=752.344;
      const left=clamp(757.9-h.x/100*W+S.preview.pan.x,1070-W,0),top=clamp(300.94-h.y/100*H+S.preview.pan.y,601.875-H,0);
      S.preview.pan={x:left-(757.9-h.x/100*W),y:top-(300.94-h.y/100*H)};render()}
    else p.el.style.transform=''}
  if(kpinDown){kpinDragged=Math.hypot(e.clientX-kpinDown.x,e.clientY-kpinDown.y)>6;kpinDown=null}
});
let wasNarrow=innerWidth<1440;
window.addEventListener('resize',()=>{syncScrollbars();const n=innerWidth<1440;if(n!==wasNarrow&&!S.sidebar){wasNarrow=n;render()}});
document.documentElement.lang='en';


ACT.muStatus=function(v){if(S.modal?.draft)S.modal.draft.status=v;render()};

/* Sidebar › Catalogue slides open and closed, and its arrow turns with it. Every click redraws the page, so after each
   render the slide is started (or picked up where it was) on the new elements. While closing, a copy of the old list shrinks away. */
{const MS=280,EASE='cubic-bezier(.4,0,.2,1)',OFF=-13/* cancels the menu gap, so a closed list takes no room */;let run=null;
  const _r=render;render=function(){
    const find=()=>document.querySelector('.side:not(.collapsed) .sb-sub'),o=find(),nav0=!!document.querySelector('.side:not(.collapsed) .sb-nav');
    const was=o?{h:o.offsetHeight,m:parseFloat(getComputedStyle(o).marginTop),f:getComputedStyle(o).opacity,html:o.outerHTML,closing:o.classList.contains('closing')}:null;
    const out=_r.apply(this,arguments);
    const b=document.querySelector('.side:not(.collapsed) .nb[data-act="catToggle"]');let n=find();
    if(!nav0||!b||matchMedia('(prefers-reduced-motion: reduce)').matches){run=null;return out}
    const wasOpen=!!was&&!was.closing,now=performance.now();
    if(run&&now-run.t0>=MS)run=null;
    if(!!n!==wasOpen)run={open:!!n,t0:now,h:was?was.h:0,m:was?was.m:OFF,f:was?was.f:0,html:was&&was.html};
    if(!run)return out;
    if(!n){if(!run.html)return out;b.insertAdjacentHTML('afterend',run.html);n=b.nextElementSibling;n.classList.add('closing');n.inert=true}
    const me=run,opt={duration:MS,easing:EASE,fill:'both'},end=me.open?{height:n.offsetHeight+'px',marginTop:getComputedStyle(n).marginTop,opacity:1}:{height:'0px',marginTop:OFF+'px',opacity:0};
    n.style.overflow='hidden';n.style.flex='none';
    const a=n.animate([{height:me.h+'px',marginTop:me.m+'px',opacity:me.f},end],opt);a.currentTime=now-me.t0;
    const c=b.querySelector('.chev')?.animate([{transform:`rotate(${me.open?180:0}deg)`},{transform:`rotate(${me.open?0:180}deg)`}],opt);if(c)c.currentTime=now-me.t0;
    a.onfinish=()=>{if(run===me)run=null;if(me.open){n.style.overflow=n.style.flex='';a.cancel()}else n.remove();c?.cancel()};
    setTimeout(()=>{if(n.isConnected&&a.playState!=='idle')a.finish()},MS-(now-me.t0)+80);/* also ends when the page isn't being painted (hidden tab) */
    return out}}
