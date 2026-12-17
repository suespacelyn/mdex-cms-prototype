/* ===== Upload base map: uses the shared upload modal (uploadModal in js/30-upload-modal.js) ===== */
const MAP_LIB=[{v:'chinatown',file:'chinatown-map.png',size:'4.2 MB'},{v:'kampong',file:'kampong-glam-map.png',size:'3.1 MB'}];
function mapUploadModal(m){
  const p=m.pick,ratioWarn=p&&p.w&&Math.abs(p.w/p.h-16/9)>.05?`<p class="am-info warn">This map is ${p.w} × ${p.h}. The kiosk canvas is 16:9, so it will be letterboxed.</p>`:'';
  return uploadModal({label:'Upload base map',title:'Upload Base Map',sub:'Drag &amp; drop a map image from your computer, or choose one from your media library.',save:['uploadDone'],close:['closeModal'],
    pick:p&&{name:p.name,kind:'image',...(p.kind==='file'?{img:p.url}:{html:MAPS[p.variant]})},remove:['mapRemove'],
    dz:{drop:'map',act:'pickFile',arg:'f-map',formats:'JPG / PNG',help:'Drag &amp; drop a map onto the box, or tap to browse your files.'},
    input:'<input type="file" id="f-map" data-file="map" accept="image/png,image/jpeg" aria-label="Choose a base map" hidden>',
    lib:{act:'mapLib',open:m.lib,help:'Browse maps you have already uploaded.',pop:m.lib&&libPop({just:m.libJust,blurb:'Choose 1 map from your media library.',q:m.libQ,
      rows:MAP_LIB.map(x=>({key:x.v,file:x.file,kind:'image',meta:'PNG, '+x.size,on:m.libSel===x.v})),selAct:'mapLibSel',cancelAct:'mapLib',addAct:'mapLibAdd',empty:'No maps match your search.'})},
    info:'Dimensions: 1920 × 1080 recommended (landscape), JPG or PNG up to 50MB.',extra:ratioWarn});
}
{const _m=modal;modal=function(){return S.modal?.kind==='upload'?mapUploadModal(S.modal):_m.apply(this,arguments)}}
Object.assign(ACT,{
  mapLib(){const m=S.modal;m.lib=!m.lib;m.libSel=m.pick?.kind==='sample'?m.pick.variant:null;m.libQ='';m.libJust=m.lib;render();m.libJust=false;if(m.lib)setTimeout(()=>document.getElementById('am-libq')?.focus({preventScroll:true}))},
  mapLibSel(v){const m=S.modal;m.libSel=m.libSel===v?null:v;render()},
  mapLibAdd(){const m=S.modal,x=MAP_LIB.find(x=>x.v===m.libSel);if(!x)return;m.pick={kind:'sample',variant:x.v,name:x.file};m.lib=false;render()},
  mapRemove(){S.modal.pick=null;render()}});
/* Save with nothing chosen explains what to do (same as Upload Media) */
{const _d=ACT.uploadDone;ACT.uploadDone=function(){if(S.modal?.kind==='upload'&&!S.modal.pick){toast('Choose a map first, from your computer or the Media Library.');return}return _d.apply(this,arguments)}}
/* library search filters the rows live */
document.addEventListener('input',e=>{if(S.modal?.kind!=='upload'||e.target.id!=='am-libq')return;const q=S.modal.libQ=e.target.value.toLowerCase();let n=0;document.querySelectorAll('.am-lrow').forEach(li=>{const hit=li.dataset.n.includes(q);li.hidden=!hit;n+=hit});document.querySelector('.am-lnone')?.toggleAttribute('hidden',n>0)});
