/* Save draft + leave guard for the section editors.
   Entering an editor takes a snapshot. "Save draft" refreshes it. Leaving the editor (breadcrumb, sidebar,
   section switcher, anything that changes page / exhibition / section) with changes since the snapshot
   opens a "Save your changes?" prompt: Save draft, Discard changes, or Keep editing. */
const DG={snap:null,cur:'',at:null,ok:false};
const dgLoc=()=>S.page==='editor'?`ed|${EXH&&EXH.key}|${S.sec}`:'';
const dgPos=()=>({page:S.page,sec:S.sec,exh:S.exh,EXH});
const dgSnap=()=>JSON.stringify({MD,GAL,D,N:Object.fromEntries(Object.entries(EXH_NEW_SECS).filter(([,v])=>v&&v.length))});/* empty section lists are created lazily, so they don't count as changes */
const dgDirty=()=>DG.snap!=null&&dgSnap()!==DG.snap;
function dgRestoreObj(obj,src){for(const k of Object.keys(obj))if(typeof obj[k]!=='function')delete obj[k];Object.assign(obj,src)}
function dgDiscard(){if(DG.snap==null)return;const s=JSON.parse(DG.snap);dgRestoreObj(MD,s.MD);Object.keys(s.GAL).forEach(k=>dgRestoreObj(GAL[k],s.GAL[k]));dgRestoreObj(D,s.D);Object.keys(EXH_NEW_SECS).forEach(k=>{if(!s.N[k])EXH_NEW_SECS[k]=[]});Object.keys(s.N).forEach(k=>{EXH_NEW_SECS[k]=s.N[k]})}
function dgGo(tgt){DG.ok=true;S.modal=null;Object.assign(S,{page:tgt.page,sec:tgt.sec,exh:tgt.exh});EXH=tgt.EXH;try{render()}finally{DG.ok=false}window.scrollTo(0,0)}
{const _r=render;render=function(){
  const now=dgLoc();
  if(DG.cur&&now!==DG.cur&&!DG.ok&&dgDirty()&&DG.at){
    const tgt=dgPos();Object.assign(S,{page:DG.at.page,sec:DG.at.sec,exh:DG.at.exh});EXH=DG.at.EXH;
    S.modal={kind:'leaveDraft',tgt};return _r()}
  if(now!==DG.cur){DG.cur=now;DG.snap=now?dgSnap():null}
  if(now)DG.at=dgPos();
  _r()}}
{const _m=modal;modal=function(){const m=S.modal;if(m&&m.kind==='leaveDraft')return `<div class="scrim"><div class="modal dialog" role="alertdialog" aria-modal="true" aria-labelledby="dg-t">
    <h2 id="dg-t">Save your changes?</h2><p>You have changes in this section that aren't saved as a draft yet. Save them before you leave, or discard them.</p>
    <div class="m-foot spread"><button class="btn" data-act="dgDiscard">Discard changes</button><span class="dg-r"><button class="btn" data-act="closeModal">Keep editing</button><button class="btn primary" data-act="dgSave">Save draft</button></span></div></div></div>`;return _m()}}
Object.assign(ACT,{
  exhSaveAll(){DG.snap=dgSnap();toast('Draft saved.')},
  dgSave(){const t=S.modal.tgt;DG.snap=dgSnap();toast('Draft saved.');dgGo(t)},
  dgDiscard(){const t=S.modal.tgt;dgDiscard();toast('Changes discarded.');dgGo(t)}});
