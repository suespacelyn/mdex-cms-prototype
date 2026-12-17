/* Add New Exhibition flow (Figma 7434:23233 + "Add Exhibition Drawer" 7420:24490)
   1. "+ New Exhibition" / "Create new exhibition" opens a 960px drawer from the right.
   2. Save keeps it as a Draft (adds it to the Exhibitions list).
   3. Publish asks for an approver (Request Approval popup, 7791:22104).
   4. After Request, the Awaiting Approval popup shows the status timeline (7791:22664).
   5. The approver sees the request in Notifications; "Review changes" opens the
      Approver card (7807:25569) with Reject / Approve. Approve makes it Live.
   State lives in S.ax (drawer) and S.axAppr (approver card). */
const AX_ME={ini:'EK',name:'Erin K.'};
const AX_APPROVERS=[['mt','Marcus T.','Senior Curator'],['pn','Priya N.','Curator'],['ar','Aisha R.','Curator']];
/* Developer note in Figma: only 2 default fonts per family for now */
const AX_FONTS={en:{h:['Skranji','Nunito'],b:['Noto Sans SC','Nunito']},zh:{h:['Noto Serif SC','ZCOOL XiaoWei'],b:['Noto Sans SC','LXGW WenKai']}};
const AX_LANG={en:'English',zh:'中文'};
const axMuseums=()=>MUSEUMS.length?MUSEUMS:(FT_BACKUP?.MUSEUMS||[]);
const axD=s=>{const [y,m,d]=s.split('-');return new Date(+y,m-1,+d)};
const axNow=()=>new Date().toLocaleTimeString('en-SG',{hour:'numeric',minute:'2-digit'}).toUpperCase();
function axBlank(){return {title:{en:'',zh:''},desc:{en:'',zh:''},start:null,end:null,logo:null,hero:null,font:{en:{h:'Skranji',b:'Noto Sans SC'},zh:{h:'Noto Serif SC',b:'Noto Sans SC'}},museum:null}}

/* ---------- drawer ---------- */
function axField(label,inner,hint,err){return `<div class="ax-fg ${err?'bad':''}"><span class="ax-lbl">${label}</span>${inner}${err?`<span class="ax-err">${err}</span>`:hint?`<span class="ax-hint">${hint}</span>`:''}</div>`}
function axSelect(key,val,placeholder,list,disabled){const open=S.ax.dd===key;
  return `<div class="ax-sel-w"><button class="ax-sel ${val?'':'empty'} ${open?'open':''}" data-act="axDd" data-arg="${key}" aria-haspopup="listbox" aria-expanded="${open}" ${disabled?'disabled':''}><span>${val||placeholder}</span><img src="${UI('ax-chev')}" alt=""></button>${open?`<div class="ax-dd" role="listbox">${list}</div>`:''}</div>`}
function axUpload(k,label,limit,wide){const f=S.ax.d[k],lock=!!S.ax.step;
  return `<div class="ax-fg"><span class="ax-lbl">${label}</span>${f?`<div class="ax-up has ${wide?'wide':''}"><img src="${f.url}" alt="${esc(f.name)}"><div class="ax-up-f"><span>${esc(f.name)}</span>${lock?'':`<button class="ax-up-del" data-act="axRemoveFile" data-arg="${k}" aria-label="Remove ${esc(label)}" title="Remove">${IMG('trash-18')}</button>`}</div></div>`
    :`<div class="ax-up" data-axdrop="${k}">${upIco()}<div class="ax-up-t"><b>Browse files or drag and drop.</b><span>JPEG, PNG, PDF formats, up to ${limit}</span></div><label class="ax-browse ${lock?'off':''}"><img src="${UI('ax-plus')}" alt="">Browse files<input type="file" accept="image/jpeg,image/png,application/pdf" data-axfile="${k}" hidden ${lock?'disabled':''}></label></div>`}</div>`}
function axView(){const a=S.ax,d=a.d,L=a.lang,e=a.err||{},lock=!!a.step,mu=axMuseums().find(m=>m.id===d.museum);
  const fontList=(k)=>AX_FONTS[L][k].map((f,i)=>`<button class="ax-opt ${d.font[L][k]===f?'on':''}" role="option" aria-selected="${d.font[L][k]===f}" data-act="axFont" data-arg="${k}|${f}"><span style="font-family:'${f}',var(--f-ui)">${f}${i===0?' (Default)':''}</span>${d.font[L][k]===f?IMG('check-15'):''}</button>`).join('');
  const muList=axMuseums().map(m=>`<button class="ax-opt mu ${d.museum===m.id?'on':''}" role="option" aria-selected="${d.museum===m.id}" data-act="axMuseum" data-arg="${m.id}"><span class="ax-mu-th"><img src="${SB('museum')}" alt=""></span><span class="ax-mu-t"><b>${esc(m.name)}</b><small>${esc(m.addr)}</small></span>${d.museum===m.id?IMG('check-15'):''}</button>`).join('')||'<p class="ax-none">No museums yet. Add one on the Museums page.</p>';
  const fontLbl=k=>{const f=d.font[L][k];return f+(AX_FONTS[L][k][0]===f?' (Default)':'')};
  const dateBtn=(k,lbl)=>`<button class="ax-date ${d[k]?'':'empty'}" data-act="axDates" data-arg="${k}" ${lock?'disabled':''}><span>${d[k]?fmtD(axD(d[k])):'Select a date'}</span><img src="${UI('ax-cal')}" alt=""></button>`;
  return `<div class="scrim ax-scrim" data-act="axScrim"><aside class="ax" role="dialog" aria-modal="true" aria-label="Add new exhibition" data-act="noop">
    <div class="ax-body" data-keep="ax">
      <div class="ax-top"><div class="ax-head"><div class="ax-ttl"><h2>${a.view?'Edit Exhibition':'New Exhibition'}</h2><span class="chip ${a.pending?'pend':'draft'}">${a.pending?'Pending approval':'Draft'}</span></div><div class="ax-hb">${langDd({id:'ax',cur:L,pick:'axLang',add:'axAddLang',label:'Language you are editing'})}
        <button class="ax-x" data-act="axClose" aria-label="Close">${IMG('ax-x')}</button></div>
        ${a.confirm?axConfirm():''}</div>
</div>
      <section class="ax-sec"><div class="ax-sh"><div class="ax-sh-row"><h2>Exhibition Details</h2></div><p>Fill in the basic information to set up your exhibition.</p></div>
        <div class="ax-g2">${axField('Exhibition Title',`<input class="ax-in" data-ax="title" value="${esc(d.title[L])}" maxlength="80" placeholder="${L==='zh'?'例如：新加坡之感：文化之旅':'e.g. Sense of Singapore: A Cultural Journey'}" ${lock?'disabled':''}>`,L==='zh'&&!d.title.zh?'Leave empty to show the English title.':'',e.title)}
          ${axField('Exhibition ID',`<div class="ax-in ro">${a.id||'NHB-EX-2026-…'}</div>`,'Auto-generated when created.')}</div>
        <div class="ax-g2">${axField('Start Date',dateBtn('start'),'',e.start)}${axField('End Date',dateBtn('end'),'',e.end)}</div>
        ${axField('Exhibition Description',`<textarea class="ax-in ax-ta" data-ax="desc" maxlength="300" placeholder="${L==='zh'?'例如：一场探索新加坡多元文化遗产的沉浸式展览。':'e.g. An immersive exhibition exploring Singapore\'s multicultural heritage across five thematic sections, blending traditional crafts with contemporary digital storytelling.'}" ${lock?'disabled':''}>${esc(d.desc[L])}</textarea>`,`<span class="ax-cnt-row"><span>Recommended: 100–300 characters for concise screens.</span><span class="ax-cnt">Characters: ${d.desc[L].length}/300</span></span>`)}</section>
      <section class="ax-sec"><div class="ax-sh"><h2>Exhibition Identity</h2><p>Upload brand images that represent the exhibition identity.</p></div>
        <div class="ax-g12">${axUpload('logo','Exhibition Logo','5MB')}${axUpload('hero','Hero Image','50MB',true)}</div></section>
      <section class="ax-sec"><div class="ax-sh"><h2>Fonts</h2><p>Typography defaults for ${L==='zh'?'Chinese':'English'} content. Layout Templates can override per section. Switch the language tab above to choose fonts for another language.</p></div>
        ${axField('Header Font Family',axSelect('h',fontLbl('h'),'',fontList('h'),lock),`Available fonts filtered to ${L==='zh'?'Chinese':'English'}-compatible families.`)}
        ${axField('Body Font Family',axSelect('b',fontLbl('b'),'',fontList('b'),lock),`Available fonts filtered to ${L==='zh'?'Chinese':'English'}-compatible families.`)}</section>
      <section class="ax-sec"><div class="ax-sh"><h2>Location</h2><p>Select the museum your exhibition belongs to.</p></div>
        ${axField('Museum',axSelect('museum',mu?`<span class="ax-mu-sel"><b>${esc(mu.name)}</b><small>${esc(mu.addr)}</small></span>`:'','Select the museum your exhibition belongs to.',muList,lock),'',e.museum)}</section>
    </div>
    <div class="ax-foot"><button class="btn ax-btn" data-act="axSave" ${lock?'disabled':''}>Save</button><button class="btn primary ax-btn" data-act="axPublish" ${lock?'disabled':''} aria-haspopup="dialog">Publish</button>
      ${a.step==='request'?axRequestPop():a.step==='pending'?axPendingPop():''}</div></aside></div>`}

/* ---------- popups (anchored under the Publish button, like Figma) ---------- */
function axSummary(){const a=S.ax,d=a.d,mu=axMuseums().find(m=>m.id===d.museum);
  const items=[[ 'ax-img-12','Title and description'],['ax-cal',fmtRange(axD(d.start),axD(d.end))],d.logo&&['ax-img-12','Exhibition logo'],d.hero&&['ax-img-12','Hero image'],mu&&[null,mu.name]].filter(Boolean);
  return `<div class="ax-ver"><div class="ax-ver-h"><span class="ax-who"><span class="ax-av">${AX_ME.ini}</span>${AX_ME.name}</span><span class="ax-when">Today · ${a.reqAt||axNow()}</span></div>
    <b class="ax-ver-t">Created exhibition “${esc(d.title.en)}”</b><ul class="ax-items">${items.map(([i,t])=>`<li>${i?`<img src="${UI(i)}" alt="">`:`<img src="${SB('museum')}" alt="">`}${esc(t)}</li>`).join('')}</ul></div>`}
function axRequestPop(){const a=S.ax,ap=AX_APPROVERS.find(x=>x[0]===a.approver);
  return `<div class="ax-pop" role="dialog" aria-label="Exhibition publication request"><div class="ax-pop-h"><div><b>Exhibition Publication Request</b><span>${esc(S.ax.d.title.en)} · New exhibition</span></div><button class="ax-x plain" data-act="axStep" data-arg="" aria-label="Close">${IMG('ax-x')}</button></div>
    <div class="ax-pop-b">${axSummary()}</div><hr>
    <div class="ax-pop-s"><span class="ax-lbl sm">Require approval from</span><div class="ax-sel-w"><button class="ax-sel sm ${ap?'':'empty'} ${a.apOpen?'open':''}" data-act="axApOpen" aria-haspopup="listbox" aria-expanded="${!!a.apOpen}"><span>${ap?`${ap[1]}, ${ap[2]}`:'Select an approver'}</span><img src="${UI('ax-chev')}" alt=""></button>
      ${a.apOpen?`<div class="ax-dd" role="listbox">${AX_APPROVERS.map(([k,n,r])=>`<button class="ax-opt ${a.approver===k?'on':''}" role="option" aria-selected="${a.approver===k}" data-act="axApPick" data-arg="${k}"><span class="ax-who"><span class="ax-av">${n.split(' ').map(w=>w[0]).join('').replace('.','')}</span>${n}<small>${r}</small></span>${a.approver===k?IMG('check-15'):''}</button>`).join('')}</div>`:''}</div></div>
    <div class="ax-pop-f"><button class="btn cancel" data-act="axStep" data-arg="">Cancel</button><button class="btn primary ax-btn" data-act="axRequest" ${ap?'':'disabled'}>Request</button></div></div>`}
function axPendingPop(){const a=S.ax,ap=AX_APPROVERS.find(x=>x[0]===a.approver);
  return `<div class="ax-pop wide" role="dialog" aria-label="Awaiting approval"><div class="ax-pop-h"><div><b>Exhibition Publication Request</b><span>${esc(a.d.title.en)} · New exhibition</span></div><span class="ax-hr"><span class="chip pend">Pending approval</span><button class="ax-x plain" data-act="axDone" aria-label="Close">${IMG('ax-x')}</button></span></div>
    <div class="ax-fb"><img src="${UI('ax-clock')}" alt=""><div><b>Awaiting approval from a curator</b><span>Your changes have been submitted and are under review. You will be notified once a decision is made. You cannot edit this exhibition while it is pending.</span></div></div>
    <div class="ax-pop-b">${axSummary()}</div><hr>
    <div class="ax-pop-s"><b class="ax-st-t">Approval status</b><ol class="ax-tl">
      <li class="done"><i></i><div><span>Submitted for review</span><small>Today at ${a.reqAt} · by you</small></div></li>
      <li class="now"><i></i><div><span>Pending curator approval</span><small>Notified: ${ap?ap[1]:''}</small></div></li>
      <li><i></i><div><span>Published to live</span><small>Waiting on approval</small></div></li></ol></div>
    <div class="ax-pop-f"><button class="btn ax-btn" data-act="axWithdraw"><img src="${UI('ax-undo')}" alt="">Withdraw request</button><button class="btn ax-btn" data-act="axDone">Done</button></div></div>`}
function axConfirm(){return `<div class="ax-pop" role="alertdialog" aria-label="Discard new exhibition"><div class="ax-pop-h"><div><b>Discard this exhibition?</b><span>You have changes that haven’t been saved.</span></div></div>
  <div class="ax-pop-f"><button class="btn ax-btn" data-act="axConfirm" data-arg="keep">Keep editing</button><span class="sp"></span><button class="btn ax-btn" data-act="axConfirm" data-arg="discard">Discard</button><button class="btn primary ax-btn" data-act="axConfirm" data-arg="save">Save draft</button></div></div>`}

/* Approver's end (Figma "Approval Modals/Approver Modal") — opened from the notification */
function axApproverView(){const n=NOTIFS.find(n=>n.id===S.axAppr),x=n&&EXHS.find(e=>e.key===n.ax);if(!x)return '';const r=x.req||{};
  return `<div class="scrim" data-act="axApprClose"><div class="ax-pop ax-appr" role="dialog" aria-modal="true" aria-label="Publish exhibition" data-act="noop"><div class="ax-pop-h"><div><b>Publish Exhibition</b><span>${esc(x.name)} · New exhibition</span></div><span class="ax-hr"><span class="chip pend">Pending approval</span><button class="ax-x plain" data-act="axApprClose" aria-label="Close">${IMG('ax-x')}</button></span></div>
    <div class="ax-pop-b"><div class="ax-ver"><span class="ax-who big"><span class="ax-av">${AX_ME.ini}</span><span><b>${AX_ME.name}</b><small>Today at ${r.at||''}</small></span></span>
      <b class="ax-ver-t">Created exhibition “${esc(x.name)}”</b><ul class="ax-items">${(r.items||[]).map(([i,t])=>`<li><img src="${i?UI(i):SB('museum')}" alt="">${esc(t)}</li>`).join('')}</ul></div></div>
    <div class="ax-pop-f"><button class="btn ax-btn ax-reject" data-act="axDecide" data-arg="rejected"><img src="${UI('ax-x-w')}" alt="">Reject</button><button class="btn primary ax-btn" data-act="axDecide" data-arg="approved"><img src="${UI('ax-check-w')}" alt="">Approve</button></div></div></div>`}

/* ---------- save into the Exhibitions list ---------- */
function axCommit(){const a=S.ax,d=a.d,mu=axMuseums().find(m=>m.id===d.museum),s=d.start&&axD(d.start),e=d.end&&axD(d.end);
  if(!a.key){a.key=nid('ex');a.id=`NHB-EX-2026-${String(EXHS.length+101).padStart(3,'0')}`;EXHS.unshift({key:a.key,status:'draft',ax:true})}
  const x=EXHS.find(x=>x.key===a.key);if(!x){a.key=null;return axCommit()}
  Object.assign(x,{name:d.title.en.trim(),desc:d.desc.en,dates:s&&e?fmtRange(s,e):'Dates not set',start:d.start||'9999',loc:mu?mu.name:'No museum yet',id:a.id,img:d.hero?.url||null,logo:d.logo?.url||null,pending:!!a.pending});
  a.saved=JSON.stringify(d);return x}
const axDirty=()=>S.ax&&JSON.stringify(S.ax.d)!==S.ax.saved;
function axValidate(full){const d=S.ax.d,e={};
  if(!d.title.en.trim())e.title=S.ax.lang==='zh'?'Add the English title first (switch to English).':'Add a title.';
  if(full){if(!d.start)e.start='Pick a start date.';if(!d.end)e.end='Pick an end date.';if(!d.museum)e.museum='Choose a museum.'}
  S.ax.err=e;return !Object.keys(e).length}
function axFile(k,f){if(!f)return;const max=k==='logo'?5:50;if(f.size>max*1048576){toast(`That file is over ${max}MB.`);return}
  if(!/^image\/(jpeg|png)$|pdf$/.test(f.type)){toast('Use a JPEG, PNG or PDF file.');return}
  S.ax.d[k]={name:f.name,url:f.type.includes('pdf')?UI('ax-image'):URL.createObjectURL(f)};render()}

Object.assign(ACT,{
  exhsNew(){S.ax={d:axBlank(),lang:'en',err:{},dd:null,step:null,saved:JSON.stringify(axBlank())};S.stMenu=null;render();setTimeout(()=>document.querySelector('[data-ax="title"]')?.focus(),60)},
  axScrim(){if(S.ax.dd||S.ax.apOpen){S.ax.dd=null;S.ax.apOpen=false;render();return}ACT.axClose()},
  axClose(){if(S.ax.step==='pending'){ACT.axDone();return}if(S.ax.step){S.ax.step=null;render();return}if(axDirty()){S.ax.confirm=true;S.ax.dd=null;render();return}S.ax=null;render()},
  axConfirm(v){if(v==='keep'){S.ax.confirm=false;render();return}if(v==='save'){S.ax.confirm=false;if(!axValidate()){render();return}axCommit();const n=S.ax.d.title.en;S.ax=null;toast(`${n} saved as a draft.`);return}
    S.ax=null;render()},
  axLang(l){S.ax.lang=l;S.ax.dd=null;S.klOpen=null;S.ax.err={};render()},
  axAddLang(){S.klOpen=null;render();toast('Adding more languages isn’t part of this prototype yet.')},
  axDd(k){S.ax.dd=S.ax.dd===k?null:k;render()},
  axFont(a){const [k,f]=a.split('|');S.ax.d.font[S.ax.lang][k]=f;S.ax.dd=null;render()},
  axMuseum(id){S.ax.d.museum=id;S.ax.dd=null;if(S.ax.err)delete S.ax.err.museum;render()},
  axRemoveFile(k){S.ax.d[k]=null;render()},
  axDates(k){const d=S.ax.d,a=d.start?axD(d.start):null,b=d.end?axD(d.end):null,v=(k==='end'?b||a:a)||new Date();
    S.ax.dd=null;S.modal={kind:'exhDates',k:'__ax',a,b,view:new Date(v.getFullYear(),v.getMonth(),1),pickingEnd:k==='end'&&!!a};render()},
  axSave(){if(!axValidate()){render();document.querySelector('.ax-fg.bad input, .ax-fg.bad button')?.focus();return}const fresh=!S.ax.key;axCommit();S.ax.err={};
    toast(fresh?`${S.ax.d.title.en} saved as a draft. It stays a draft until it is published and approved.`:'Draft saved.')},
  axPublish(){if(!axValidate(true)){render();toast('Fill in the highlighted fields to publish.');return}axCommit();S.ax.step='request';S.ax.dd=null;S.ax.reqAt=axNow();render()},
  axStep(v){S.ax.step=v||null;S.ax.apOpen=false;render()},
  axApOpen(){S.ax.apOpen=!S.ax.apOpen;render()},
  axApPick(k){S.ax.approver=k;S.ax.apOpen=false;render()},
  axRequest(){const a=S.ax,ap=AX_APPROVERS.find(x=>x[0]===a.approver),d=a.d,mu=axMuseums().find(m=>m.id===d.museum);a.pending=true;a.step='pending';a.reqAt=axNow();
    const x=axCommit();x.req={at:a.reqAt,items:[['ax-img-12','Title and description'],['ax-cal',x.dates],d.logo&&['ax-img-12','Exhibition logo'],d.hero&&['ax-img-12','Hero image'],mu&&[null,mu.name]].filter(Boolean)};
    a.nid=nid('n');NOTIFS.unshift({id:a.nid,ini:AX_ME.ini,t:`${AX_ME.name} requested approval to publish exhibition ${x.name}`,meta:`New exhibition, ${x.loc}, Just now`,when:'Just now',day:'Today',type:'req',state:'pending',unread:true,ax:x.key,to:ap[1]});
    render()},
  axWithdraw(){const a=S.ax,i=NOTIFS.findIndex(n=>n.id===a.nid);if(i>-1)NOTIFS.splice(i,1);a.pending=false;a.step=null;axCommit();toast('Request withdrawn. You can edit the exhibition again.')},
  axDone(){const n=S.ax.d.title.en,ap=AX_APPROVERS.find(x=>x[0]===S.ax.approver);S.ax=null;S.page='exhs';S.exhsFilter='all';toast(`${n} was sent to ${ap?ap[1]:'a curator'} for approval. It goes live once approved.`)},
  axReview(id){S.axAppr=id;const n=NOTIFS.find(n=>n.id===id);if(n)n.unread=false;render()},
  axApprClose(){S.axAppr=null;render()},
  axDecide(st){const n=NOTIFS.find(n=>n.id===S.axAppr);S.axAppr=null;ACT.nfAct(`${n.id}|${st}`)}
});
/* the date range modal works for the drawer too (k = '__ax') */
{const _m=exhDatesModal;exhDatesModal=function(m){if(m.k!=='__ax')return _m(m);EXHS.push({key:'__ax',name:S.ax?.d.title.en||'New exhibition'});try{return _m(m)}finally{EXHS.pop()}}}
{const _s=ACT.dpSave;ACT.dpSave=function(){const m=S.modal;if(m?.k!=='__ax')return _s();if(!m.b){toast('Pick an end date too.');return}S.ax.d.start=isoD(m.a);S.ax.d.end=isoD(m.b);if(S.ax.err){delete S.ax.err.start;delete S.ax.err.end}S.modal=null;render()}}
/* approving / rejecting the request from Notifications updates the exhibition */
{const _n=ACT.nfAct;ACT.nfAct=function(a){const [id,st]=a.split('|'),n=NOTIFS.find(n=>n.id===id),x=n?.ax&&EXHS.find(e=>e.key===n.ax);_n(a);if(!x)return;x.pending=false;if(st==='approved'){x.status='live';toast(`${x.name} is now Live.`)}else toast(`${x.name} was sent back as a Draft.`)}}
/* drawer + approver card render on top of the page; modals (date picker) stack above */
{const _m=modal;modal=function(){return (S.ax?axView():'')+(S.axAppr?axApproverView():'')+_m()}}
/* new exhibitions: hero image (or a placeholder) on the card, plus a Pending approval chip */
{const _e=exhsView;exhsView=function(){let h=_e();EXHS.filter(x=>x.ax).forEach(x=>{h=h.replace(`<img src="exh-assets/${x.key}.jpg" alt="">`,(x.img?`<img src="${x.img}" alt="">`:`<span class="ax-ph"><img src="${UI('ax-image')}" alt=""></span>`)+(x.pending?'<span class="chip pend ax-cardpend">Pending approval</span>':''))});return h}}
/* Notifications: "Review changes" on a new-exhibition request opens the approver card */
{const _d=PAGES.dash;PAGES.dash=function(){let h=_d();NOTIFS.filter(n=>n.ax&&n.state==='pending').forEach(n=>{h=h.replace(`data-arg="${n.id}|rejected">Reject</button><button class="nf-link" data-act="exhsNav">`,`data-arg="${n.id}|rejected">Reject</button><button class="nf-link" data-act="axReview" data-arg="${n.id}">`)});return h}}

/* typing, files, drag and drop, Escape */
document.addEventListener('input',e=>{const k=e.target.dataset?.ax;if(!k||!S.ax)return;S.ax.d[k][S.ax.lang]=e.target.value;
  if(k==='desc'){const c=document.querySelector('.ax-cnt');if(c)c.textContent=`Characters: ${e.target.value.length}/300`}
  if(k==='title'&&S.ax.err?.title&&e.target.value.trim()){delete S.ax.err.title;const g=e.target.closest('.ax-fg');g.classList.remove('bad');g.querySelector('.ax-err')?.remove()}});
document.addEventListener('change',e=>{const k=e.target.dataset?.axfile;if(k&&S.ax){axFile(k,e.target.files[0]);e.target.value=''}});
document.addEventListener('dragover',e=>{const z=e.target.closest?.('[data-axdrop]');if(!z)return;e.preventDefault();z.classList.add('over')});
document.addEventListener('dragleave',e=>{e.target.closest?.('[data-axdrop]')?.classList.remove('over')});
document.addEventListener('drop',e=>{const z=e.target.closest?.('[data-axdrop]');if(!z||!S.ax)return;e.preventDefault();axFile(z.dataset.axdrop,e.dataTransfer.files[0])});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||S.modal)return;
  if(S.axAppr){e.preventDefault();e.stopImmediatePropagation();ACT.axApprClose();return}
  if(!S.ax)return;e.preventDefault();e.stopImmediatePropagation();const a=S.ax;
  if(a.apOpen){a.apOpen=false;render();return}if(a.dd){a.dd=null;render();return}if(a.confirm){a.confirm=false;render();return}ACT.axClose()},true);
/* clicking anywhere else in the drawer closes an open dropdown */
document.addEventListener('click',e=>{if(!S.ax||!(S.ax.dd||S.ax.apOpen)||e.target.closest('.ax-sel-w,.ax-lang-w'))return;S.ax.dd=null;S.ax.apOpen=false;render()});
/* the drawer and its popups don't replay their entry animation on every re-render */
{const _r=render;render=function(){const had=['.ax-scrim','.ax','.ax-pop'].map(q=>document.querySelector(q)?.getAttribute('aria-label')||!!document.querySelector(q));_r();
  ['.ax-scrim','.ax','.ax-pop'].forEach((q,i)=>{const el=document.querySelector(q);if(el&&had[i]&&(i<2||had[i]===el.getAttribute('aria-label')))el.style.animation='none'})}}

/* Localisation tip: shown to first-time users only. Once dismissed it stays hidden (saved in this browser). */
let AX_NOTE_HIDDEN=store.get('mdex-tip-ax-lang',false);
ACT.axNoteHide=function(){AX_NOTE_HIDDEN=true;store.set('mdex-tip-ax-lang',true);render()};

