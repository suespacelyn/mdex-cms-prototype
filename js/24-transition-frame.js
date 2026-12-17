/* Moving Display, Transition page: two layers.
   1. Background (page style, set once): one background sits behind the media on every transition page.
   2. Media (per item): the uploaded photo/video sits in a frame on top. Frame size Small / Medium / Large
      sets how much of the background shows around it. The caption and its text sizes scale with the frame. */
const TBG=[['airmail','Airmail','url(md-assets/tbg-airmail.svg) center/cover no-repeat #F6EEE3'],['cream','Cream','#F6EEE3'],['navy','Night blue','#11162D']];
const TFRAME=[['s','Small',.68],['m','Medium',.8],['l','Large',.92],['f','Full',1]];/* Full: media covers the whole screen, no background shows */
const tbgCss=x=>x.tbg==='upload'&&x.tbgImg?`url(${x.tbgImg}) center/cover no-repeat #F6EEE3`:(TBG.find(b=>b[0]===x.tbg)||TBG[0])[2];
PG_KEYS.push('tbg','tbgImg','tframe');
{const p=MD.pages.transition;if(p){if(!p.tbg)p.tbg='airmail';if(!p.tframe)p.tframe='l'}}
/* the demo media is now just the photo; the airmail border it used to have is the page background */
MD.items.forEach(x=>{if(x.img==='md-assets/md-transition.jpg')x.img='md-assets/md-transition-photo.jpg'});
MD.items.forEach(pgApply);

/* canvas / kiosk: background layer + framed media (with its caption) on top */
{const _s=mdStage;mdStage=function(it,o={}){let h=_s(it,o);if(it.role!=='transition'||isLand(it))return h;
  const a=h.indexOf('>')+1,ci=h.indexOf('<div class="md-cap');if(ci<0)return h;const ce=h.indexOf('</div>',ci)+6;
  const f=TFRAME.find(t=>t[0]===(it.tframe||'m'))||TFRAME[1];
  /* Figma Title (4633:7649) uses the fonts' natural line height: text style "Normal" = line-height:normal on this page */
  h=h.slice(0,ci)+h.slice(ci,ce).replace(/line-height:1\.4;/g,'line-height:normal;')+h.slice(ce);const ce2=h.indexOf('</div>',ci)+6;
  h=h.slice(0,a)+`<div class="md-tbg" style="background:${tbgCss(it)}" aria-hidden="true"></div><div class="md-tfr f-${f[0]}" style="--fk:${f[2]}">`+h.slice(a,ce2)+'</div>'+h.slice(ce2);
  return h.replace('class="kscene md-k trans','class="kscene md-k trans framed')}}

/* Pages › Transition page: Background + Frame size, above Layout */
function pgTbgSection(h){const cur=h.tbg||'airmail';
  const tile=(k,n,bg)=>`<button type="button" class="tbg-t ${cur===k?'on':''}" role="radio" aria-checked="${cur===k}" data-act="pgTbg" data-arg="${k}"><span class="tbg-sw" style="background:${bg}"></span><span class="tbg-n">${n}</span></button>`;
  const up=h.tbgImg?`<span class="tbg-sw" style="background:url(${h.tbgImg}) center/cover"></span>`:`<span class="tbg-sw up"><img src="ui-assets/as2-upload.svg" alt=""></span>`;
  return `<section class="txgrp pg-grp" aria-label="Background"><span class="txgrp-k">Background</span>
    <div class="tbg-grid" role="radiogroup" aria-label="Background">${TBG.map(b=>tile(...b)).join('')}
      <button type="button" class="tbg-t ${cur==='upload'?'on':''}" role="radio" aria-checked="${cur==='upload'}" data-act="pgTbgUp">${up}<span class="tbg-n">${h.tbgImg?'Your image':'Upload'}</span></button></div>
    <input type="file" id="md-tbg-file" accept="image/*" hidden>
    <div class="fcol"><span class="label">Frame size</span><div class="seg sm tfr-seg" role="group" aria-label="Media frame size">${TFRAME.map(([k,n])=>`<button class="${(h.tframe||'m')===k?'on':''}" data-act="pgFrame" data-arg="${k}" aria-pressed="${(h.tframe||'m')===k}"><i class="tfr-ic f-${k}" aria-hidden="true"></i>${n}</button>`).join('')}</div>
      <span class="label pg-hint">${(h.tframe||'m')==='f'?'Full: the media covers the whole screen, so the background is hidden.':'A smaller frame shows more of the background.'}</span></div></section>`}
{const _p=mdPagesPanel;mdPagesPanel=function(){const m=S.md,s=_p();if(m.pgRole!=='transition'||!m.draft)return s;
  return s.replace('<section class="txgrp pg-grp" aria-label="Layout">',pgTbgSection(m.draft)+'<section class="txgrp pg-grp" aria-label="Layout">')}}
Object.assign(ACT,{
  pgTbg(k){const d=S.md.draft;if(!d)return;d.tbg=k;render()},
  pgTbgUp(){const d=S.md.draft;if(!d)return;if(d.tbgImg&&d.tbg!=='upload'){d.tbg='upload';render();return}document.getElementById('md-tbg-file')?.click()},
  pgFrame(k){const d=S.md.draft;if(!d)return;d.tframe=k;render()}});
document.addEventListener('change',e=>{if(e.target.id!=='md-tbg-file')return;const f=e.target.files?.[0],d=S.md?.draft;e.target.value='';if(!f||!d)return;
  d.tbgImg=URL.createObjectURL(f);d.tbg='upload';render()});

/* Screen settings › Exhibition Logo Placement drives the kiosk top bar (Landing + Transition pages):
   the logo goes to the chosen corner and the Language button takes the opposite side (left/right), always at the top.
   Bottom placements lift the logo out of the bar to the bottom corner. */
{const _s=mdStage;mdStage=function(it,o={}){let h=_s(it,o);if(h.indexOf('<div class="mdk-top')<0)return h;
  const p=(MD.settings.logoPlace||'Top left').toLowerCase().replace(' ','-');
  h=h.replace(/<img class="mdk-logo mdk-logo-abs[^>]*>/g,'');/* the media-page corner logo would double up with the bar logo */
  h=h.replace(/<div class="mdk-top( light)?">/,(m,l)=>`<div class="mdk-top${l||''} lp-${p}">`);
  if(p.startsWith('bottom')){const m=h.match(/<img class="mdk-logo" [^>]*>/);
    if(m){h=h.replace(m[0],'<span></span>');h=h.replace(/<\/div>\s*$/,m[0].replace('class="mdk-logo"',`class="mdk-logo mdk-logo-abs p-${p}"`)+'</div>')}}
  return h}}

/* Screen settings › Session timeout: two typed-seconds fields (one shared component for every template)
   Idle time  (settings.timer)     no touch for this long → the "Session timeout in…" countdown appears. 1–90 sec
   Session timeout (settings.countdown) how many seconds that countdown runs before the screen resets. 3–30 sec */
const TO_COUNT_MIN=3,TO_COUNT_MAX=30,TO_COUNT_DEF=10;
const toCountOf=s=>Math.min(TO_COUNT_MAX,Math.max(TO_COUNT_MIN,Math.round(+(s&&s.countdown)||TO_COUNT_DEF)));
function secField(o){return `<div class="cf"><span class="label" id="${o.id}-l">${o.label}</span><span class="cf-hint" id="${o.id}-d">${o.desc}</span><div class="to-sec"><div class="to-box"><input type="number" class="to-in" min="${o.min}" max="${o.max}" step="1" inputmode="numeric" data-tosec="${o.key}" value="${o.val}" aria-labelledby="${o.id}-l" aria-describedby="${o.id}-d ${o.id}-h"><span class="to-u">sec</span></div><span class="to-hint" id="${o.id}-h">${o.hint}</span></div></div>`}
function sessionFields(d,def){return secField({id:'to-idle',key:'timer',label:'Idle time',min:1,max:90,val:Math.min(90,Math.max(1,d.timer||def)),desc:'Set the idle time lapsed when there is no user interaction before the session timeout appears',hint:'Up to 90 seconds'})
  +secField({id:'to-count',key:'countdown',label:'Session timeout',min:TO_COUNT_MIN,max:TO_COUNT_MAX,val:toCountOf(d),desc:'Countdown for session timeout before the screen resets to the default page',hint:`Up to ${TO_COUNT_MAX} seconds`})}
{const set=(el,clamp)=>{const m=S.modal;if(!m?.draft)return;const k=el.dataset.tosec==='countdown'?'countdown':'timer',lo=+el.min||1,hi=+el.max||90;let v=Math.round(+el.value);if(!clamp){if(v>=lo&&v<=hi)m.draft[k]=v;return}
  v=Math.min(hi,Math.max(lo,v||lo));el.value=v;m.draft[k]=v};
  document.addEventListener('input',e=>{if(e.target.dataset?.tosec)set(e.target,false)},true);
  document.addEventListener('change',e=>{if(e.target.dataset?.tosec)set(e.target,true)},true)}
