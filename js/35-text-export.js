/* ===== Content Review — Excel export (TEST FEATURE, Section details) =====
   HIDDEN for now in every section. To bring it back, set SHOW_CONTENT_REVIEW to true at the top of js/01-core.js.
   Curators collate every editable text field in a section into one Excel workbook (.xlsx) to send to other
   departments for review. Section details › Content Review › Preview & download opens a preview (one sheet tab per
   screen, like the workbook) and downloads the file.
   Workbook: "Read me" (what it is + how to review), "Section" (section-level fields), then one tab per screen:
   ID · Screenshot · Page / item · Field · English · 中文 · EN characters · Reviewer comments · Suggested change · Status.
   Screenshots: Moving Display renders each page/item as the kiosk shows it (html2canvas); Interactive Map hotspots and
   gallery items use the item's media image. Libraries load on demand from cdnjs: html2canvas 1.4.1, ExcelJS 4.4.0.
   Text is found generically: any {en, zh} pair on the item (title, desc, details, cta, caption, transcript, detail
   hotspots…), so new fields show up without changes here. */
const TXX_LIBS={h2c:'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',xl:'https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js'};
const txxLoad=(()=>{const p={};return u=>p[u]||(p[u]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{delete p[u];no(new Error('Could not load '+u))};document.head.appendChild(s)}))})();

const TXX_NAMES={title:'Title',desc:'Description',details:'Details',cta:'Button text',caption:'Caption',captions:'Captions',transcript:'Transcript',body:'Body',vd:'View details',detailHs:'Detail hotspot',landing:'Landing',
  dim:'Dimensions',date:'Date',material:'Material',acc:'Accession no.',region:'Region',credit:'Credit line'};
const TXX_SKIP=new Set(['fs','fc','media','settings','tx','by','likes','tone','id','style','map']);
const txxName=k=>TXX_NAMES[k]||k.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase());
/* every {en,zh} pair under o, plus plain-string detail fields (Collections Wall) */
function txxFields(o,pre='',out=[]){if(!o||typeof o!=='object')return out;
  for(const [k,v] of Object.entries(o)){if(TXX_SKIP.has(k)||v==null)continue;const nm=pre+txxName(k);
    if(typeof v==='object'&&!Array.isArray(v)&&typeof v.en==='string')out.push({field:nm,en:v.en,zh:v.zh||''});
    else if(Array.isArray(v))v.forEach((x,i)=>{if(x&&typeof x==='object')txxFields(x,`${nm} ${i+1} › `,out)});
    else if(k==='details'&&typeof v==='object')Object.entries(v).forEach(([dk,dv])=>{if(typeof dv==='string'&&dk!=='cat'/* not shown to visitors */)out.push({field:`${nm} › ${txxName(dk)}`,en:dv,zh:''})});
    else if(typeof v==='object'&&(k==='vd'||k==='landing'))txxFields(v,nm+' › ',out)}
  return out}
const TXX_ROLE={landing:'Landing page',transition:'Transition page',standard:'Media'};
const TXX_TPL={md:'Moving Display',map:'Interactive Map',th:'Thematic Display',cw:'Collections Wall'};
const txxCode={md:'MD',map:'IM',th:'TD',cw:'CW'};

/* the whole section as {section rows, screens:[{name, groups:[{key,label,snap,rows}]}]} */
function txxCollect(t){const code=txxCode[t]||'SC',L=x=>({en:x?.en||'',zh:x?.zh||''});let sec,screens=[];
  if(t==='md'){sec=MD.section;
    screens=MD.screens.map((s,si)=>({name:s.name,id:s.settings?.screenId,groups:s.items.map((it,i)=>({key:`${code}-S${si+1}-${String(i+1).padStart(2,'0')}`,label:`${i+1}. ${TXX_ROLE[it.role]||'Media'}${it.file?' · '+it.file:''}`,snap:{kind:'md',it},rows:txxFields({title:it.title,desc:it.desc,details:it.details,...(it.role==='landing'?{cta:it.cta}:{})})}))}))}
  else if(t==='map'){sec=D.section;
    screens=D.order.map((id,si)=>{const s=D.screens[id];return {name:s.name,id:s.settings?.screenId,groups:(s.hotspots||[]).map((h,i)=>({key:`${code}-S${si+1}-${String(i+1).padStart(2,'0')}`,label:`Hotspot ${i+1} · ${h.type||''}`,snap:{kind:'img',src:mediaSrc(h.media)||h.media?.thumb||null},rows:txxFields(h)}))}})}
  else if(GAL[t]){const g=GAL[t];sec=g.section;
    screens=g.screens.map((s,si)=>({name:s.name,id:s.settings?.screenId,groups:[...(s.landing?[{key:`${code}-S${si+1}-00`,label:'Landing',snap:{kind:'img',src:s.items[0]?.photo||s.items[0]?.thumb||null},rows:txxFields(s.landing)}]:[]),
      ...s.items.map((x,i)=>({key:`${code}-S${si+1}-${String(i+1).padStart(2,'0')}`,label:`Item ${i+1}${x.media?.file?' · '+x.media.file:''}`,snap:{kind:'img',src:x.tile||x.photo||x.thumb||null},rows:txxFields(x)}))]}))}
  const secRows=sec?[{field:'Section title',...L(sec.title)},{field:'Description (internal note)',en:typeof sec.desc==='string'?sec.desc:(sec.desc?.en||''),zh:''},{field:'Short identifier (slug)',en:sec.slug||'',zh:''}]:[];
  screens.forEach(s=>s.groups.forEach(g=>g.rows.forEach((r,ri)=>r.id=`${g.key}-${ri+1}`)));
  return {t,tpl:TXX_TPL[t]||'Section',exh:(typeof EXH!=='undefined'&&EXH.name)||'Exhibition',section:(sec?.title?.en)||TXX_TPL[t],secRows,screens}}

/* ---- screenshots (cached per group key for the open preview) ---- */
async function txxSnap(g){const sn=g.snap;if(!sn)return null;
  if(sn.kind==='img'){if(!sn.src)return null;return await new Promise(ok=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),w=480,h=270;c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#F1F5F9';x.fillRect(0,0,w,h);
      const r=Math.min(w/im.width,h/im.height),dw=im.width*r,dh=im.height*r;x.drawImage(im,(w-dw)/2,(h-dh)/2,dw,dh);ok(c.toDataURL('image/jpeg',.82))};im.onerror=()=>ok(null);im.src=sn.src})}
  if(sn.kind==='md'){await txxLoad(TXX_LIBS.h2c);
    const box=document.createElement('div');box.className='txx-shot';box.setAttribute('aria-hidden','true');
    box.innerHTML=`<div class="md-stage" style="--gz:1">${mdStage(sn.it,{lang:'en'})}</div>`;document.body.appendChild(box);
    box.querySelectorAll('video').forEach(v=>{const im=document.createElement('img');im.className=v.className;im.src=v.poster||sn.it.img||'';im.style.cssText=v.style.cssText+';object-fit:cover';v.replaceWith(im)});await Promise.all([...box.querySelectorAll('img')].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));await new Promise(r=>setTimeout(r,60));
    try{const c=await window.html2canvas(box.firstElementChild,{backgroundColor:null,scale:.5,logging:false,useCORS:true});return c.toDataURL('image/jpeg',.82)}
    catch(e){return null}finally{box.remove()}}
  return null}
async function txxSnapAll(){const m=S.modal;if(m?.kind!=='txExport'||m.snapping)return;m.snapping=true;
  for(const s of m.data.screens)for(const g of s.groups){if(S.modal!==m)return;if(m.snaps[g.key]!==undefined)continue;m.snaps[g.key]=await txxSnap(g);
    document.querySelectorAll(`[data-txsnap="${g.key}"]`).forEach(el=>{el.innerHTML=m.snaps[g.key]?`<img src="${m.snaps[g.key]}" alt="Screenshot of ${esc(g.label)}">`:'<span>No preview</span>';el.classList.remove('ld')})}
  m.snapping=false;m.snapsDone=true;if(S.modal===m)render()}

/* ---- preview modal ---- */
function txxModal(m){const d=m.data,tabs=['readme','section',...d.screens.map((_,i)=>'s'+i)],tab=tabs.includes(m.tab)?m.tab:(d.screens.length?'s0':'section');
  const nFields=d.screens.reduce((a,s)=>a+s.groups.reduce((b,g)=>b+g.rows.length,0),0)+d.secRows.length;
  const tabName=k=>k==='readme'?'Read me':k==='section'?'Section':d.screens[+k.slice(1)].name;
  let body;
  if(tab==='readme')body=`<div class="txx-readme"><dl>${[['Exhibition',d.exh],['Section',d.section],['Template',d.tpl],['Screens',d.screens.length],['Text fields',nFields],['Exported',new Date().toLocaleString('en-SG',{dateStyle:'medium',timeStyle:'short'})]].map(([k,v])=>`<dt>${k}</dt><dd>${esc(String(v))}</dd>`).join('')}</dl>
    <h4>How to review</h4><ol><li>Each screen has its own tab. Every row is one text field, with a screenshot of the page it appears on.</li><li>Write in <b>Reviewer comments</b> and <b>Suggested change</b>. Set <b>Status</b> to Approved or Needs change.</li><li>Don't edit the <b>ID</b> column: it links each row back to the field in the CMS.</li></ol></div>`;
  else if(tab==='section')body=`<table class="txx-tbl"><thead><tr><th>Field</th><th>English</th><th>中文</th><th>Reviewer comments</th></tr></thead><tbody>${d.secRows.map(r=>`<tr><td class="tx-f">${esc(r.field)}</td><td>${txxCell(r.en)}</td><td lang="zh">${txxCell(r.zh)}</td><td class="tx-rv"></td></tr>`).join('')}</tbody></table>`;
  else{const s=d.screens[+tab.slice(1)];
    body=s.groups.length?`<table class="txx-tbl"><thead><tr><th>ID</th><th>Screenshot</th><th>Page / item</th><th>Field</th><th>English</th><th>中文</th><th class="tx-n">EN chars</th><th>Reviewer comments</th></tr></thead><tbody>${s.groups.map(g=>g.rows.map((r,ri)=>`<tr class="${ri===0?'g0':''}"><td class="tx-id">${esc(r.id)}</td>${ri===0?`<td class="tx-sh" rowspan="${g.rows.length}"><span class="txx-snap ${m.snaps[g.key]===undefined?'ld':''}" data-txsnap="${g.key}">${m.snaps[g.key]?`<img src="${m.snaps[g.key]}" alt="Screenshot of ${esc(g.label)}">`:m.snaps[g.key]===null?'<span>No preview</span>':''}</span></td>`:''}${ri===0?`<td class="tx-it" rowspan="${g.rows.length}">${esc(g.label)}</td>`:''}<td class="tx-f">${esc(r.field)}</td><td>${txxCell(r.en)}</td><td lang="zh">${txxCell(r.zh)}</td><td class="tx-n">${r.en.length}</td><td class="tx-rv"></td></tr>`).join('')).join('')}</tbody></table>`
      :emptyState(IMG('ax-img-12'),'No text on this screen yet','Add media or hotspots to this screen and their text will show here.')}
  return `<div class="scrim"><div class="modal txx-modal" role="dialog" aria-modal="true" aria-labelledby="txx-h">
    <div class="m-head"><div class="r"><div class="ax-ttl"><h2 id="txx-h">Content Review</h2>${tplTag(d.tpl,({md:'#3b82f6',map:'#8b5cf6'})[d.t]||GAL[d.t]?.dot||'#64748b')}</div><span class="ax-hb"><span class="chip warn">Test feature</span><button class="ax-x" data-act="txxClose" aria-label="Close">${IMG('ax-x')}</button></span></div>
      <p>Every text field in <b>${esc(d.section)}</b> in one Excel workbook, with screenshots, to send for review.</p></div>
    <div class="txx-book"><div class="txx-file">${IMG('ax-img-12')}<span>${esc(txxFileName(d))}</span><span class="txx-meta">${d.screens.length} screen${d.screens.length===1?'':'s'} · ${nFields} text fields</span></div>
      <div class="txx-sheet">${body}</div>
      <div class="mt-tl txx-tabs" role="tablist" aria-label="Workbook tabs">${tabs.map(k=>`<button role="tab" aria-selected="${k===tab}" class="mt-tl-b ${k===tab?'on':''}" data-act="txxTab" data-arg="${k}">${esc(tabName(k))}</button>`).join('')}</div></div>
    <div class="m-foot spread"><button class="btn" data-act="txxClose">Back to Section details</button><button class="btn primary" data-act="txxDownload" ${m.busy||!m.snapsDone?'disabled':''}>${m.busy?'Preparing…':m.snapsDone?'Download .xlsx':'Preparing screenshots…'}</button></div>
  </div></div>`}
const txxCell=v=>v?esc(v).replace(/\n/g,'<br>'):'<span class="txx-empty">Empty</span>';
const txxFileName=d=>`${pubSlug(d.exh)}_${pubSlug(d.section)}_content-review_${new Date().toISOString().slice(0,10)}.xlsx`;

/* ---- workbook ---- */
async function txxWorkbook(m){await txxLoad(TXX_LIBS.xl);const d=m.data,X=window.ExcelJS,wb=new X.Workbook();wb.creator='MDEX CMS';wb.created=new Date();
  const HEAD={type:'pattern',pattern:'solid',fgColor:{argb:'FF226672'}},thin={style:'thin',color:{argb:'FFE2E8F0'}},B={top:thin,left:thin,bottom:thin,right:thin};
  const head=(ws,cols)=>{ws.columns=cols;const r=ws.getRow(1);r.font={bold:true,color:{argb:'FFFFFFFF'}};r.fill=HEAD;r.alignment={vertical:'middle'};r.height=22;ws.views=[{state:'frozen',ySplit:1}]};
  const rm=wb.addWorksheet('Read me');rm.columns=[{width:22},{width:90}];
  [['Content Review',''],['Exhibition',d.exh],['Section',d.section],['Template',d.tpl],['Exported',new Date().toLocaleString('en-SG')],['',''],['How to review','Each screen has its own tab. Every row is one text field, with a screenshot of the page it appears on.'],['','Write in Reviewer comments and Suggested change, then set Status (Approved / Needs change).'],['',"Don't edit the ID column: it links each row back to the field in the CMS."]]
    .forEach((r,i)=>{const row=rm.addRow(r);row.getCell(1).font={bold:true};if(i===0)row.getCell(1).font={bold:true,size:16}});
  const sw=wb.addWorksheet('Section');head(sw,[{header:'Field',key:'f',width:28},{header:'English',key:'en',width:60},{header:'中文',key:'zh',width:50},{header:'Reviewer comments',key:'rv',width:40},{header:'Suggested change',key:'sg',width:40}]);
  d.secRows.forEach(r=>{const row=sw.addRow({f:r.field,en:r.en,zh:r.zh});row.alignment={wrapText:true,vertical:'top'};row.eachCell({includeEmpty:true},c=>c.border=B)});
  const used=new Set(['Read me','Section']);
  d.screens.forEach(s=>{let nm=(s.name||'Screen').replace(/[\\/*?:[\]]/g,'').slice(0,31);while(used.has(nm))nm=nm.slice(0,28)+' '+used.size;used.add(nm);
    const ws=wb.addWorksheet(nm);head(ws,[{header:'ID',key:'id',width:16},{header:'Screenshot',key:'shot',width:30},{header:'Page / item',key:'pg',width:26},{header:'Field',key:'f',width:22},{header:'English',key:'en',width:50},{header:'中文',key:'zh',width:40},{header:'EN characters',key:'n',width:13},{header:'Reviewer comments',key:'rv',width:36},{header:'Suggested change',key:'sg',width:36},{header:'Status',key:'st',width:16}]);
    s.groups.forEach(g=>{const first=ws.rowCount+1;
      g.rows.forEach(r=>{const row=ws.addRow({id:r.id,pg:g.label,f:r.field,en:r.en,zh:r.zh,n:r.en.length,st:'To review'});row.alignment={wrapText:true,vertical:'top'};row.eachCell({includeEmpty:true},c=>c.border=B);
        row.getCell('st').dataValidation={type:'list',allowBlank:true,formulae:['"To review,Approved,Needs change"']}});
      const last=ws.rowCount;if(!g.rows.length)return;
      if(last>first){ws.mergeCells(first,2,last,2);ws.mergeCells(first,3,last,3)}
      const per=Math.max(20,Math.ceil(124/(last-first+1)));for(let i=first;i<=last;i++)ws.getRow(i).height=Math.max(ws.getRow(i).height||0,per);
      const img=m.snaps[g.key];if(img){const id=wb.addImage({base64:img,extension:'jpeg'});ws.addImage(id,{tl:{col:1.08,row:first-1+.08},ext:{width:200,height:112.5},editAs:'oneCell'})}})});
  return wb}

/* ---- actions ---- */
Object.assign(ACT,{
  txxOpen(t){const back=S.modal;const target=t||back?.target||S.sec;S.modal={kind:'txExport',back,data:txxCollect(target),tab:'s0',snaps:{},snapsDone:false};render();txxSnapAll()},
  txxTab(k){if(S.modal?.kind!=='txExport')return;S.modal.tab=k;render()},
  txxClose(){const m=S.modal;S.modal=m?.back||null;render()},
  async txxDownload(){const m=S.modal;if(m?.kind!=='txExport'||m.busy)return;m.busy=true;render();
    try{const wb=await txxWorkbook(m),buf=await wb.xlsx.writeBuffer(),url=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
      const a=document.createElement('a');a.href=url;a.download=txxFileName(m.data);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('Excel file downloaded.')}
    catch(e){toast('Couldn’t make the Excel file. Check your connection and try again.')}
    finally{m.busy=false;if(S.modal===m)render()}}
});
{const _m=modal;modal=function(){const m=S.modal;if(m?.kind==='txExport')return txxModal(m);let h=_m();
  /* Section details › Content Review (test) */
  if(SHOW_CONTENT_REVIEW&&m?.kind==='secDetails'&&h)h=h.replace(/(<\/div>)(\s*(?:<div class="banner warn">(?:(?!<\/div>)[\s\S])*<\/div>\s*)?<div class="m-foot)/,`<div class="fgrp txx-entry"><div class="lbl-row"><b>Content Review</b><span class="chip warn">Test</span></div><div class="txx-row"><p>Download every text field in this section as an Excel sheet, one tab per screen, with screenshots. Send it to other departments for review.</p><button class="btn" data-act="txxOpen" data-arg="${esc(m.target||'')}">Preview &amp; download</button></div></div>$1$2`);
  return h}}
