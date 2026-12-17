/* Save draft keeps your work in this browser.
   "Save draft" (and Save draft in the "Save your changes?" prompt) writes everything set in the prototype to IndexedDB:
   Moving Display (items, page styles, screen settings), gallery templates, the map, exhibitions, added sections,
   dates, covers, Media Library, museums, layouts and dashboard settings. Uploaded files are kept too (as blobs).
   On the next load it is restored automatically. Prototype settings › Reset demo clears it. */
const SD_DB='mdex-draft',SD_VER=1;
const sdOpen=()=>new Promise((res,rej)=>{const r=indexedDB.open(SD_DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const sdData=()=>({v:SD_VER,at:Date.now(),MD,GAL,D,N:EXH_NEW_SECS,EXHS,MEDIA_LIB,MUSEUMS,LAYOUTS,ST,SEC_DATES,SEC_DELETED,COVERS,exh:EXH&&EXH.key});
async function sdSave(){
  let json=JSON.stringify(sdData());
  const urls=[...new Set(json.match(/blob:[^"'\\)\s]+/g)||[])],blobs={};
  for(const [i,u] of urls.entries()){try{blobs['b'+i]=await (await fetch(u)).blob();json=json.split(u).join('idb:b'+i)}catch(e){}}
  const db=await sdOpen();
  await new Promise((res,rej)=>{const tx=db.transaction('kv','readwrite'),st=tx.objectStore('kv');st.clear();
    Object.entries(blobs).forEach(([k,b])=>st.put(b,k));st.put(json,'__json');tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});
  db.close()}
async function sdLoad(){
  const db=await sdOpen();
  const all=await new Promise((res,rej)=>{const out={},tx=db.transaction('kv','readonly'),c=tx.objectStore('kv').openCursor();
    c.onsuccess=()=>{const cur=c.result;if(cur){out[cur.key]=cur.value;cur.continue()}else res(out)};c.onerror=()=>rej(c.error)});
  db.close();if(!all.__json)return false;
  const urls={};Object.keys(all).forEach(k=>{if(k!=='__json')urls[k]=URL.createObjectURL(all[k])});
  const s=JSON.parse(all.__json.replace(/idb:(b\d+)/g,(m,k)=>urls[k]||''));if(s.v!==SD_VER)return false;
  const arr=(a,b)=>{if(Array.isArray(b))a.splice(0,a.length,...b)},obj=(a,b)=>{if(b&&typeof b==='object')dgRestoreObj(a,b)};
  obj(MD,s.MD);/* one-off 3 Dec 2026: image duration default 8 → 4 sec; move drafts saved under the old default across once */if(!store.get('md-dur4-v3',false)){(MD.screens||[]).flatMap(sc=>sc.items||[]).forEach(x=>{if(x.kind==='image'&&(x.secs==null||x.secs===8))x.secs=4});setTimeout(()=>sdSave().then(()=>store.set('md-dur4-v3',true)).catch(()=>{}),0)}/* one-off 4 Dec 2026: Transition page frame size default Medium → Large */if(!store.get('md-tframe-l-v1',false)){if(MD.pages?.transition?.tframe==='m')MD.pages.transition.tframe='l';[...(MD.items||[]),...(MD.screens||[]).flatMap(sc=>sc.items||[])].forEach(x=>{if(x.tframe==='m')x.tframe='l'});setTimeout(()=>sdSave().then(()=>store.set('md-tframe-l-v1',true)).catch(()=>{}),0)}Object.keys(s.GAL||{}).forEach(k=>{if(GAL[k]&&typeof GAL[k]==='object')obj(GAL[k],s.GAL[k]);else GAL[k]=s.GAL[k]});
  obj(D,s.D);Object.keys(EXH_NEW_SECS).forEach(k=>{if(!(s.N||{})[k])EXH_NEW_SECS[k]=[]});Object.assign(EXH_NEW_SECS,s.N||{});
  [[EXHS,s.EXHS],[MEDIA_LIB,s.MEDIA_LIB],[MUSEUMS,s.MUSEUMS],[LAYOUTS,s.LAYOUTS]].forEach(([a,b])=>arr(a,b));
  [[SEC_DATES,s.SEC_DATES],[SEC_DELETED,s.SEC_DELETED],[COVERS,s.COVERS]].forEach(([a,b])=>obj(a,b));
  if(s.ST)Object.keys(s.ST).forEach(k=>{if(typeof ST[k]!=='function')ST[k]=s.ST[k]});ST.dirty=false;
  if(EXH&&EXH.key)EXH=EXHS.find(e=>e.key===EXH.key)||EXH;
  sdFixIds(all.__json);
  return s.at}
/* New ids come from a counter that restarts at 100 on every load, so a restored draft could hand out an id it already uses
   (two hotspots both "h134": one ⋮ click then opened both menus). Move the counter past every id in the draft,
   and give any hotspot that already shares an id a fresh one. */
function sdFixIds(json){
  for(const m of json.matchAll(/"id":"[a-z]+(\d+)"/gi))uid=Math.max(uid,+m[1]);
  const seen=new Set();
  D.order.forEach(k=>(D.screens[k]?.hotspots||[]).forEach(h=>{if(seen.has(h.id))h.id=nid('h');seen.add(h.id);
    const ds=new Set();(h.detailHs||[]).forEach(x=>{if(ds.has(x.id))x.id=nid('d');ds.add(x.id)})}))}
{const save=name=>{const _f=ACT[name];ACT[name]=function(...a){const r=_f.apply(this,a);
    sdSave().then(()=>toast('Draft saved. Your changes stay in this browser, even after you reload.')).catch(()=>toast('Draft saved for this session only. This browser blocked storage, so changes are lost on reload.'));return r}};
  save('exhSaveAll');save('dgSave')}
{const _r=ACT.resetYes;ACT.resetYes=function(...a){try{indexedDB.deleteDatabase(SD_DB)}catch(e){}return _r.apply(this,a)}}
sdLoad().then(at=>{if(!at)return;render();if(DG.cur)DG.snap=dgSnap();
  toast(`Restored your saved draft from ${new Date(at).toLocaleString('en-SG',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}.`)}).catch(()=>{});
