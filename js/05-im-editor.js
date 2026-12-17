/* Interactive Map: map setup, kiosk scene, View Details, L3 detail hotspots */
/* ---------- L2, Map setup ---------- */
function l2View(){
  return `<div class="sub-head"><div><p class="crumb">Layout Templates   ›   <button data-act="closeDrawer">Interactive Map</button>   ›   ${esc(scr().name)}</p><h2>Map setup</h2></div>
    <div class="sec-actions"><button class="btn" data-act="openPreview">Preview</button><button class="btn primary" data-act="publish">Publish Section</button></div></div>
  <div class="work l2">${canvasPanel()}${mediaEditor()}</div>`;
}
/* IM/Text Style: weight, size, colour, alignment, with line/letter spacing presets under Spacing */
const TX_W={Regular:400,Medium:500,Bold:700},TX_LH={Compact:1.15,Normal:1.4,Relaxed:1.7},TX_LS={Tight:'-0.01em',Normal:'0',Wide:'0.04em'};
function tx(h,key){return {w:key==='title'?'Bold':'Regular',a:'left',lh:'Normal',ls:'Normal',...(h.tx?.[key]||{})}}
function mtx(it,key){return ktx(it,key)}
function ktx(h,key){const t=tx(h,key);return `font-weight:${TX_W[t.w]};text-align:${t.a};line-height:${TX_LH[t.lh]};letter-spacing:${TX_LS[t.ls]};`}
function txSelect(key,prop,label,opts,grow){
  const id=`${key}.${prop}`,open=S.fsOpen===id,cur=tx(curDraft(),key)[prop];
  return `<div class="fcol ${grow?'grow':''}"><span class="label">${label}</span><button class="fss" data-act="fsToggle" data-arg="${id}" aria-haspopup="listbox" aria-expanded="${open}" aria-label="${label}: ${cur}"><span class="v">${cur}</span>${IMG('chev-down-16')}</button>
    ${open?`<div class="fsd wide" role="listbox">${opts.map(v=>`<button role="option" class="${cur===v?'on':''}" data-act="txPick" data-arg="${key}|${prop}|${v}"><span>${v}</span>${cur===v?IMG('check-15'):''}</button>`).join('')}</div>`:''}</div>`;
}
const TXG_N={title:'Title',desc:'Description',details:'Additional details',cta:'Button text'};
function txGrp(k,field){return `<section class="txgrp">${field}<div class="txgrp-st"><span class="txgrp-k">${TXG_N[k]||''} style</span>${fontRow(k,curDraft(),true)}<div class="frow">${txSelect(k,'lh','Line spacing',Object.keys(TX_LH),true)}${txSelect(k,'ls','Letter spacing',Object.keys(TX_LS),true)}</div></div></section>`}
function mdLayout(h){const t=tx(h,'title');return `<div class="fgrp md-layout"><div class="fhead"><span class="label">Alignment</span><div class="tseg" role="group" aria-label="Text alignment, applies to all text">${['left','center','right'].map(a=>`<button class="${t.a===a?'on':''}" data-act="txPick" data-arg="title|a|${a}" aria-pressed="${t.a===a}" aria-label="Align ${a}">${IMG('text-align-'+a)}</button>`).join('')}</div></div></div>`}
function fontRow(key,h,noLayout){
  const open=S.fsOpen===key,t=tx(h,key),more=S.txMore===key;
  return `<div class="txs"><div class="frow">${txSelect(key,'w','Weight',Object.keys(TX_W),true)}<div class="fcol"><span class="label">Font size</span><button class="fss" data-act="fsToggle" data-arg="${key}" aria-haspopup="listbox" aria-expanded="${open}"><span class="v">${h.fs[key]}</span><span class="u">pt</span>${IMG('chev-down-16')}</button>
      ${open?`<div class="fsd" role="listbox">${FONT_SIZES.map(v=>`<button role="option" class="${h.fs[key]===v?'on':''}" data-act="fsPick" data-arg="${key}|${v}"><span>${v}</span>${h.fs[key]===v?IMG('check-15'):''}</button>`).join('')}</div>`:''}</div>
    <div class="fcol"><span class="label">Font colour</span><label class="fcl"><span class="swc" data-sw="${key}" style="background:${h.fc[key]}"></span><span data-hex="${key}">${h.fc[key].toUpperCase()}</span><input type="color" id="fc-${key}" data-bind="fc.${key}" value="${h.fc[key]}" aria-label="Font colour"></label></div></div>
    ${key==='title'||noLayout?'':`<div class="frow end"><div class="fcol"><span class="label">Alignment</span><div class="tseg" role="group" aria-label="Text alignment">${['left','center','right'].map(a=>`<button class="${t.a===a?'on':''}" data-act="txPick" data-arg="${key}|a|${a}" aria-pressed="${t.a===a}" aria-label="Align ${a}">${IMG('text-align-'+a)}</button>`).join('')}</div></div>
      <button class="tsp ${more?'on':''}" data-act="txMore" data-arg="${key}" aria-expanded="${more}">${IMG('fine-tune-16')}Spacing</button></div>
    ${more?`<div class="frow">${txSelect(key,'lh','Line spacing',Object.keys(TX_LH),true)}${txSelect(key,'ls','Letter spacing',Object.keys(TX_LS),true)}</div>`:''}`}</div>`;
}
const VD_DESC={image:'Full-screen image, caption and fit',video:'Full-screen video, captions and playback',audio:'Voice note playback, transcript and waveform',picture:'Picture with detail hotspots',model:'3D model with detail hotspots'};
function mediaEditor(){
  const d=S.drawer,h=d.draft,T=TYPES[h.type],lang=d.lang,zhA=lang==='zh'?'lang="zh"':'';
  const m=h.media;
  const thumbSrc=m&&mediaSrc(m);
  const media=m
    ?`<div class="usq"><div class="th">${thumbSrc?`<img src="${thumbSrc}" alt="">`:m.sample==='video'||m.kind==='video'?(m.sample?art('video'):`<video src="${m.url}" muted></video>`):m.sample==='audio'||m.kind==='audio'?art('audio'):`<span class="ico">${IMG('media-image-40')}</span>`}</div>
        <button class="rm" data-act="removeMedia" aria-label="Remove file">${IMG('x-15-white')}</button>
        <div class="ft"><span>${esc(m.name)}</span><span class="ftag">${esc(m.ext)}</span></div></div>`
    :upDrop({drop:'media',act:'pickMedia',text:`Choose a ${T.noun.split(' (')[0]} file<br>or drag and drop`,formats:T.accept});
  const alignEl=(cur,act)=>`<div class="aln">${['left','center','right'].map(v=>`<button class="${cur===v?'on':''}" data-act="${act}" data-arg="${v}" aria-label="Align ${v}">${IMG(v==='left'?(cur==='left'?'align-left-on':'align-left'):'align-middle')}</button>`).join('')}</div>`;
  const extra={
    image:'',
    video:`<div class="fgrp" style="gap:12px"><span class="label">Video Playback</span>${switchEl('f-auto','data-bind="autoplay"',h.autoplay,'Autoplay')}${switchEl('f-loop','data-bind="loop"',h.loop,'Loop')}</div>`,
    audio:`<div class="fgrp" style="gap:12px"><span class="label">Playback</span>${switchEl('f-wave','data-bind="waveform"',h.waveform,'Show waveform')}</div>`,
    picture:'',
    model:''
  }[h.type];
  const alignBlock=T.detail?`<div class="fcol"><span class="label">Panel Alignment</span>${alignEl(h.align,'align')}</div>`:'';
  const zoomBlock='';/* 3D controls (Allow zoom) removed from the hotspot panel */
  /* not shown: detail hotspots are added on the Full View page (› in the footer) */ const det=T.detail?`<div class="fgrp"><div class="fhead"><span class="label">Detail hotspots (Level 3)</span></div>
      ${h.detailHs.map((x,j)=>`<button class="row" data-act="toL3" data-arg="${x.id}"><span class="num l">${LET(j)}</span><span class="t"><b>${esc(x.title.en||'Untitled')}</b><span>Info</span></span><span class="chev">›</span></button>`).join('')}
      <button class="addrow" data-act="toL3" data-arg="new">＋  Add detail hotspot</button></div>`:'';
  return `${spOpen({attrs:`data-keep="me-${d.hid}"`,tabs:panelTabs()})}
    <div class="me-head">
      <div class="hs-name"><input id="f-name" data-bind="name" value="${esc(h.name)}" placeholder="${esc(h.title.en||'Name this hotspot')}" aria-label="Hotspot name">${IMG('pencil-16')}<button class="hs-del" data-act="askDelete" aria-label="Delete hotspot" title="Delete hotspot">${IMG('trash-18')}</button></div>
    </div>
    <div class="me-scroll" data-keep="me-scroll-${d.hid}"><div class="me-body">
      <div class="fgrp">
        <div class="seg"><button class="${lang==='en'?'on':''}" data-act="lang" data-arg="en">EN</button><button class="${lang==='zh'?'on':''} zh" data-act="lang" data-arg="zh">中文</button></div>
        ${S.locBannerHidden?'':`<div class="banner"><span class="i">ⓘ</span><p>You're editing the ${lang==='en'?'English':'Chinese'} version. Changes to Title and Description apply to ${lang==='en'?'English':'Chinese'} only.</p><button class="banner-x" data-act="hideBanner" aria-label="Dismiss" title="Dismiss">${IMG('x-16')}</button></div>`}</div>
      <div class="fgrp">${switchEl('f-pp','data-bind="panelPreview"',ppOn(h),'Panel Preview')}</div>
      <div class="fgrp"><div class="fhead has-menu"><span class="label">Artefact media</span><span class="fh-r"><button class="type-pill ${d.typeOpen?'open':''}" data-act="typeMenu" aria-haspopup="menu" aria-expanded="${!!d.typeOpen}" aria-label="Media type: ${T.menu}">${T.menu}${IMG('chev-down-16')}</button>${d.typeOpen?`<div class="pop type-menu" role="menu" aria-label="Media type"><div class="pop-head"><h4>Media type</h4></div>${Object.entries(TYPES).map(([k,t])=>`<button role="menuitemradio" aria-checked="${h.type===k}" class="${h.type===k?'on':''}" data-act="setType" data-arg="${k}"><span class="ti" style="background:${TYPE_TILE[k][1]}">${IMG(TYPE_TILE[k][0])}</span><span class="tl">${t.menu}</span>${h.type===k?IMG('check-15'):''}</button>`).join('')}</div>`:''}</span></div>${media}
        <input type="file" id="f-media" data-file="media" accept="${T.mime}" aria-label="Choose artefact media" hidden>${d.err?`<div class="banner err"><span class="i">!</span><p>${esc(d.err)}</p></div>`:''}</div>
      <div class="fgrp"><label class="label" for="f-title">Hotspot Title</label><input class="inp" id="f-title" data-bind="title" ${zhA} value="${esc(h.title[lang])}" placeholder="${lang==='zh'?esc(h.title.en||'标题'):"e.g. 'Kueh tutu' Trishaw Cart"}"></div>
      ${pgTextStyle('title',h)}
      <div class="fgrp"><div class="fhead"><label class="label" for="f-desc">Description</label><span class="count" data-count="desc">${h.desc[lang].length} / 300</span></div><textarea class="ta" id="f-desc" data-bind="desc" maxlength="300" ${zhA} placeholder="${lang==='zh'?'中文描述':'What should visitors know?'}">${esc(h.desc[lang])}</textarea></div>
      ${pgTextStyle('desc',h)}
      <div class="fgrp"><div class="fhead"><label class="label" for="f-details">Additional Details</label><span class="count" data-count="details">${h.details[lang].length} / 300</span></div><textarea class="ta details" id="f-details" data-bind="details" maxlength="300" ${zhA} placeholder="Accession number&#10;Year/Date (free text field)&#10;Material&#10;Credit line e.g. donor name(optional)">${esc(h.details[lang])}</textarea></div>
      ${pgTextStyle('details',h)}
      ${extra}${alignBlock}${zoomBlock}
    </div></div>
    <div class="me-actions">${vdEntry()}</div>
  </aside>`;
}

/* ---------- kiosk scene: visitor drawer + map, on the 1070 grid ---------- */
const kt=(o,lang)=>o[lang]||o.en||'';
const kfb=(o,lang)=>lang==='zh'&&!o.zh&&!!o.en;
function kcolour(c){return !c||c.toUpperCase()===DEFAULT_FC?'':`color:${c};`}
function kdrawer(h,lang,cms){
  const T=TYPES[h.type];
  const zh=lang==='zh'?'lang="zh"':'';
  const anyFb=kfb(h.title,lang)||kfb(h.desc,lang)||kfb(h.details,lang);
  const title=kt(h.title,lang)||(cms?'Artefact title':'Untitled');
  return `<div class="kd" style="text-align:${h.align}">
    <div class="kd-media">${mediaFill(h,{play:!cms||h.type==='video'})}</div>${h.type==='video'&&h.media?kvBar('min'):''}
    <div class="kd-ov"></div>
    <div class="kd-body"><div class="kd-title"><div class="kd-ta">
      ${anyFb?`<span class="kd-fb">No Chinese text, showing English</span>`:''}
      <p class="kd-h" ${kfb(h.title,lang)?'':zh} style="font-size:calc(var(--u) * ${(26.75*h.fs.title/12).toFixed(2)});${kcolour(h.fc.title)}${ktx(h,'title')}${kt(h.title,lang)?'':'opacity:.55;'}">${esc(title)}</p>
      <div class="kd-scroll"><div class="kd-text" data-kscroll>
        <p class="kd-d" ${kfb(h.desc,lang)?'':zh} style="font-size:calc(var(--u) * ${(12.26*h.fs.desc/12).toFixed(2)});${kcolour(h.fc.desc)}${ktx(h,'desc')}">${esc(kt(h.desc,lang))}</p>
        <div class="kd-x" ${kfb(h.details,lang)?'':zh} style="font-size:calc(var(--u) * ${(6.69*h.fs.details/12).toFixed(2)});${kcolour(h.fc.details)}${ktx(h,'details')}">${esc(kt(h.details,lang))}</div>
      </div><div class="kd-sb"><i></i><b></b></div></div></div>
      <div class="kd-row"><button class="kd-btn" data-act="${cms?'openVD':'pvDetail'}" ${T.detail&&!h.detailHs.length&&!cms?'disabled style="opacity:.45"':''}>${lang==='zh'?'查看详情':'View Details'}</button></div>
    </div></div>
    <button class="frost kd-close" data-act="${cms?'closeDrawer':'pvClose'}" aria-label="Close">${IMG('k-close-glyph')}</button>
  </div>`;
}
function kscene({cms,h,lang}){
  const sc=scr(),color=sc.settings.pin,p=S.preview;
  if(!sc.map)return `<div class="kscene"><div class="k-empty">${esc(sc.name)} has no base map. What should the kiosk show here?</div></div>`;
  const openH=cms?h:(p.open&&findH(p.open));
  let mapStyle='';
  if(openH){
    /* rescale to 125% and pan so the open artefact sits centred in the visible right half (Map Layer note) */
    if(cms&&S.cmsPanFor!==openH.id){S.cmsPan=null;S.cmsPanFor=openH.id}/* the CMS hotspot page can be dragged too; resets per hotspot */
    const W=1337.5,H=752.344,pan=cms?(S.cmsPan||{x:0,y:0}):p.pan;
    const left=clamp(757.9-openH.x/100*W+pan.x,1070-W,0),top=clamp(300.94-openH.y/100*H+pan.y,601.875-H,0);
    mapStyle=`left:calc(var(--u) * ${left.toFixed(2)});top:calc(var(--u) * ${top.toFixed(2)});width:calc(var(--u) * ${W});height:calc(var(--u) * ${H});right:auto;bottom:auto`;
  }
  const list=sc.hotspots.slice();
  if(cms&&S.drawer?.isNew)list.push(S.drawer.draft);
  const pins=list.map(x=>{const hh=cms&&S.drawer?.hid===x.id?S.drawer.draft:x;const active=openH&&openH.id===x.id;
    return `<button class="kpin ${S.justPlaced===x.id?'drop-in':''}" data-act="${cms?'scenePin':'pvOpen'}" data-arg="${x.id}" style="left:${hh.x}%;top:${hh.y}%" aria-label="${esc(kt(hh.title,lang)||'Hotspot')}">${marker(color,active)}</button>`}).join('');
  const langLbl=lang==='zh'?'中文':'EN';
  const picker=langDd({id:cms?'pvk':'pv',cur:lang,pick:'pvLang',size:'kiosk',cls:'k-lang',inert:cms,label:'Language'});
  let layer='';
  if(!cms&&openH&&p.layer)layer=kioskLayer(openH,lang);
  return `<div class="kscene" data-kscene>
    <div class="k-map ${openH?'pannable':''}" data-kmap ${openH?`data-zkey="${cms?'cms':'pv'}:${openH.id}"`:''} style="${mapStyle}">${mapLayer(sc.map)}${pins}</div>
    ${openH?kdrawer(openH,lang,cms):''}
    ${openH?`<div class="frost map-hint drag">${IMG('k-drag')}<span>${lang==='zh'?'拖动地图，发现更多文物':'Drag the map to find more artefacts'}</span></div>`:(!cms?`<div class="frost map-hint tap">${IMG('k-tap')}<span>${lang==='zh'?'点击地图上发光的点，探索文物':'Tap a glowing point on the map to explore an artefact'}</span></div>`:'')}
    ${picker}${logoOn(sc.settings)&&secLogoUrl(D.section)?`<img class="k-logo k-logo-img" src="${secLogoUrl(D.section)}" alt="Exhibition logo">`:''}${layer}${!cms&&p&&p.timeout!=null?kTimeout(lang,p.timeout):''}
  </div>`;
}
/* Info Hotspot (Figma 4416:171531, Size L 96): translucent white halo ring, teal radial orb with a 1.2px white line, white "?" */
function infoMarker(active,extra='',letter=''){
  const lt=letter?`<i class="imk-lt">${letter}</i>`:'';
  return `<span class="imk ifh ${active?'on':''} ${extra}"><img class="ifh-halo" src="ui-assets/info-hs-halo.svg" alt=""><span class="ifh-orb"></span><b>?</b>${lt}</span>`;
}
function infoCard(d,lang,closeAct){
  const flip=d.y<38;
  const zh=lang==='zh'&&d.title.zh?'lang="zh"':'';
  const left=`calc(${d.x}% - var(--u) * 41.68)`;
  const pos=flip?`top:calc(${d.y}% + var(--u) * 28)`:`bottom:calc(${100-d.y}% + var(--u) * 28)`;
  return `<div class="icard ${flip?'flip':''}" style="left:${left};${pos};text-align:${d.align}"><i class="tail" aria-hidden="true"></i><div class="card">
    <div class="hd"><b ${zh}>${esc(kt(d.title,lang)||'Detail title')}</b><button data-act="${closeAct}" aria-label="Close">${IMG('card-close-glyph')}</button></div>
    <p ${lang==='zh'&&d.body.zh?'lang="zh"':''}>${esc(kt(d.body,lang)||'Body text')}</p></div></div>`;
}
function kioskLayer(h,lang){
  const p=S.preview,T=TYPES[h.type];
  if(T.detail){
    const ds=h.detailHs.find(x=>x.id===p.dsel);
    /* same 1030 × 696 frame as the L3 editor, so detail positions land on the same spot */
    return `<div class="k-layer"><div class="kl-box"><div class="media">${mediaFill(h,{play:true})}</div>
      ${h.detailHs.map(x=>`<button class="imk-wrap" data-act="pvDsel" data-arg="${x.id}" style="position:absolute;left:${x.x}%;top:${x.y}%;border:0;background:none;padding:0;z-index:3" aria-label="${esc(kt(x.title,lang))}">${infoMarker(p.dsel===x.id)}</button>`).join('')}
      ${ds?infoCard(ds,lang,'pvDsel" data-arg="'+ds.id):''}</div>
      <div class="kh-foot">${kHint(h.type==='model',lang)}</div>
      <button class="frost k-back" data-act="pvBack" aria-label="Back to the drawer">${IMG('k-close-glyph')}</button></div>`;
  }
  const m=h.media;
  const audio=m&&m.kind==='audio'&&!m.sample?`<audio src="${m.url}" controls autoplay></audio>`:'';
  return `<div class="k-layer dark">${vdInner(h,lang)}${audio}<button class="frost k-back" data-act="pvBack" aria-label="Back to the drawer">${IMG('k-close-glyph')}</button></div>`;
}

/* ---------- View Details editor: what visitors see full screen ---------- */
const WT='#8FBFC8';
const WS=`stroke="${WT}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
/* large waveforms, from the audio-waveform Size=Preview variants (Bars is the Templates reference shape) */
const WAVE_SVG={
  Bars:`<svg viewBox="0 0 450 450" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" fill="${WT}" d="M281.25 60.94c7.77 0 14.06 6.3 14.06 14.06v300c0 7.77-6.3 14.06-14.06 14.06s-14.06-6.3-14.06-14.06V75c0-7.77 6.3-14.06 14.06-14.06ZM225 117.19c7.77 0 14.06 6.3 14.06 14.06v187.5c0 7.77-6.3 14.06-14.06 14.06s-14.06-6.3-14.06-14.06v-187.5c0-7.77 6.3-14.06 14.06-14.06ZM112.5 135.94c7.77 0 14.06 6.3 14.06 14.06v150c0 7.77-6.3 14.06-14.06 14.06s-14.06-6.3-14.06-14.06V150c0-7.77 6.3-14.06 14.06-14.06ZM337.5 154.69c7.77 0 14.06 6.3 14.06 14.06v112.5c0 7.77-6.3 14.06-14.06 14.06s-14.06-6.3-14.06-14.06v-112.5c0-7.77 6.3-14.06 14.06-14.06ZM168.75 173.44c7.77 0 14.06 6.3 14.06 14.06v75c0 7.77-6.3 14.06-14.06 14.06s-14.06-6.3-14.06-14.06v-75c0-7.77 6.3-14.06 14.06-14.06ZM56.25 192.19c7.77 0 14.06 6.3 14.06 14.06v37.5c0 7.77-6.3 14.06-14.06 14.06s-14.06-6.3-14.06-14.06v-37.5c0-7.77 6.3-14.06 14.06-14.06ZM393.75 192.19c7.77 0 14.06 6.3 14.06 14.06v37.5c0 7.77-6.3 14.06-14.06 14.06s-14.06-6.3-14.06-14.06v-37.5c0-7.77 6.3-14.06 14.06-14.06Z"/></svg>`,
  Line:`<svg viewBox="0 0 24 24"><path d="M2 12h2l2-5 2 10 2-14 2 18 2-14 2 10 2-5h4" ${WS}/></svg>`,
  Circle:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" ${WS}/><path d="M8 11v2M10.67 9v6M13.33 8v8M16 11v2" ${WS}/></svg>`,
};
/* 24px picker icons, from the audio-waveform Size=Icon variants */
const IS='stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const WAVE_ICON={
  Bars:`<svg viewBox="0 0 24 24"><path d="M3 11v2M6 8v8M9 10v4M12 7v10M15 4v16M18 9v6M21 11v2" ${IS}/></svg>`,
  Line:`<svg viewBox="0 0 24 24"><path d="M2 12h2l2-5 2 10 2-14 2 18 2-14 2 10 2-5h4" ${IS}/></svg>`,
  Circle:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" ${IS}/><path d="M8 11v2M10.67 9v6M13.33 8v8M16 11v2" ${IS}/></svg>`,
};
function vdInner(h,lang){
  const v=h.vd,zh=lang==='zh'?'lang="zh"':'',src=mediaSrc(h.media);
  if(h.type==='image'){const cap=kt(v.caption,lang),ttl=(v.title&&kt(v.title,lang))||kt(h.title,lang);
    return `${ttl?`<div class="k-vtitle" ${zh}>${esc(ttl)}</div>`:''}<div style="position:absolute;inset:${ttl?'14%':'5%'} 5% ${cap?'15%':'5%'};display:grid;place-items:center">${src?`<img src="${src}" alt="" style="width:100%;height:100%;object-fit:${v.fit}">`:mediaFill(h)}</div>${cap?`<div class="k-capt" ${zh}>${esc(cap)}</div>`:''}`}
  if(h.type==='video'){const sub=kt(v.captions,lang);
    const ttl=(v.title&&kt(v.title,lang))||kt(h.title,lang);/* Figma Video Playback (Full Screen) 4405:744: video fills, readability fade, centred title on top, captions + transport bar at the bottom */
    return `<div class="kv-full">${mediaFill(h,{play:true})}</div><div class="kv-fade"></div>${ttl?`<div class="kv-ttl" ${zh}>${esc(ttl)}</div>`:''}<div class="kv-foot">${sub?`<div class="kv-cap" ${zh}>${esc(sub)}</div>`:''}${kvBar('max')}</div>`}
  if(h.type==='audio'){const tr=kt(v.transcript,lang)||(lang==='zh'?'语音转写会随播放显示在这里':'Audio transcript appears here as the voice note plays');
    return `<div class="vn"><h3 ${zh}>${esc(kt(h.title,lang)||'Voice note')}</h3><div class="wv">${h.waveform?(WAVE_SVG[v.wave]||WAVE_SVG.Bars):`<span class="wv-cover">${IMG('type-audio')}</span>`}</div><div class="tr" ${zh}>${esc(tr)}</div><div class="bar"><b></b><i></i><span style="font-size:calc(var(--u) * 9)">🔊</span></div></div>`}
  return mediaFill(h);
}
function vdPreview(h,lang){return `<div class="kscene vd-prev"><div class="k-layer dark" style="animation:none">${vdInner(h,lang)}<button class="frost k-back" data-act="vdBack" aria-label="Close Full View, back to the Hotspot Panel">${IMG('k-close-glyph')}</button></div></div>`}
function vdView(){
  const d=S.drawer,h=d.draft,T=TYPES[h.type],lang=S.vd.lang,zhA=lang==='zh'?'lang="zh"':'',v=h.vd;
  const title=esc(h.name||h.title.en||'Untitled hotspot');
  const loc=`<div class="fgrp"><div class="fhead"><span class="label">Localisation</span></div>
    <div class="seg"><button class="${lang==='en'?'on':''}" data-act="vdLang" data-arg="en">EN</button><button class="${lang==='zh'?'on':''} zh" data-act="vdLang" data-arg="zh">中文</button></div>
    ${S.locBannerHidden?'':`<div class="banner"><span class="i">ⓘ</span><p>You're editing the ${lang==='en'?'English':'Chinese'} version. Changes here apply to ${lang==='en'?'English':'Chinese'} only.</p><button class="banner-x" data-act="hideBanner" aria-label="Dismiss" title="Dismiss">${IMG('x-16')}</button></div>`}</div>`;
  let fields='';
  if(h.type==='image')fields=`<div class="fgrp"><label class="label" for="vd-title">Title</label><input class="inp" id="vd-title" data-vd="title" maxlength="80" ${zhA} value="${esc(v.title?.[lang]||'')}" placeholder="${esc(h.title[lang]||(lang==='zh'?'全屏图片标题':'Shown above the full-screen image'))}"><span class="label" style="font-weight:500">Leave empty to use the hotspot title.</span></div>
    <div class="fgrp"><div class="fhead"><label class="label" for="vd-cap">Caption</label><span class="count">${v.caption[lang].length} / 200</span></div><textarea class="ta" id="vd-cap" data-vd="caption" maxlength="200" ${zhA} placeholder="${lang==='zh'?'全屏图片下方的说明':'Shown under the full-screen image'}">${esc(v.caption[lang])}</textarea></div>`;
  if(h.type==='video')fields=`<div class="fgrp"><label class="label" for="vd-sub">Subtitles</label><textarea class="ta" id="vd-sub" data-vd="captions" ${zhA} placeholder="${lang==='zh'?'视频字幕':'Shown over the video while it plays'}">${esc(v.captions[lang])}</textarea></div>
    <div class="fgrp" style="gap:12px"><span class="label">Playback</span>${switchEl('vd-auto','data-bind="autoplay"',h.autoplay,'Autoplay')}${switchEl('vd-loop','data-bind="loop"',h.loop,'Loop')}</div>`;
  if(h.type==='audio')fields=`<div class="fgrp"><label class="label" for="vd-tr">Transcript</label><textarea class="ta" id="vd-tr" data-vd="transcript" ${zhA} style="height:110px" placeholder="${lang==='zh'?'随语音播放显示的文字':'Shown under the waveform as the voice note plays'}">${esc(v.transcript[lang])}</textarea></div>
    <div class="fgrp"><span class="label">Waveform</span><div class="wave-pick">${Object.keys(WAVE_ICON).map(k=>`<button class="${(WAVE_ICON[v.wave]?v.wave:'Bars')===k?'on':''}" data-act="vdWave" data-arg="${k}" aria-pressed="${v.wave===k}">${WAVE_ICON[k]}${k}</button>`).join('')}</div>${switchEl('vd-wave','data-bind="waveform"',h.waveform,'Show waveform')}</div>`;
  return `<div class="sub-head"><div><p class="crumb"><button data-act="vdBack">Interactive Map</button>   ›   ${title}   ›   View Details</p><h2>View Details screen</h2></div>
    <div class="sec-actions"><button class="btn primary" data-act="publish">Publish Section</button></div></div>
  <div class="work">
    ${previewCanvas({more:ccMore(),stage:`<div class="stage-scene">${vdPreview(h,lang)}</div>`,toolbar:ccToolbar(null,'')})}
    <aside class="panel me vd-edit"><div class="me-head"><h2 class="vd-title">Edit View Details</h2>
      <button class="row vd-back" data-act="vdBack"><span class="ti">${IMG('chevron-right-16')}</span><span class="t"><b>Back to Edit hotspot</b><span>${title}</span></span></button></div>
      <div class="me-scroll" data-keep="vd-scroll"><div class="me-body">${loc}${fields}</div></div>
      <div class="me-actions"><button class="btn cancel" data-act="vdCancel">Cancel</button><button class="btn primary" data-act="vdSave" ${d.isNew||drawerDirty()?'':'disabled'}>Save</button></div></aside>
  </div>`;
}

/* ---------- L3, Detail Hotspot Canvas (dark stage + View Details panel) ---------- */
/* editable detail-hotspot card, inline on the canvas (title + body edited here) */
function l3EditCard(d,lang){
  const flip=d.y<38;
  const left=`calc(${d.x}% - var(--u) * 41.68)`;
  const pos=flip?`top:calc(${d.y}% + var(--u) * 28)`:`bottom:calc(${100-d.y}% + var(--u) * 28)`;
  const zh=lang==='zh'?'lang="zh"':'';
  return `<div class="icard ecard ${flip?'flip':''}" style="left:${left};${pos}"><i class="tail" aria-hidden="true"></i><div class="card">
    <div class="hd"><input class="ec-title" data-l3="title" ${zh} value="${esc(d.title[lang])}" placeholder="${lang==='zh'?esc(d.title.en||'详情标题'):'Detail title'}" aria-label="Detail title"><button data-act="l3CloseForm" aria-label="Done">${IMG('card-close-glyph')}</button></div>
    <textarea class="ec-body" data-l3="body" ${zh} rows="2" placeholder="${lang==='zh'?'访客在这里应注意什么？':'What should visitors notice here?'}" aria-label="Body text">${esc(d.body[lang])}</textarea>
  </div></div>`;
}
/* side panel: View Details editor — title/caption/fit for the full-screen image / 3D view */
function l3VdPanel(h,lang){
  const v=S.l3.vd,isModel=h.type==='model',zhA=lang==='zh'?'lang="zh"':'';
  const title=esc(h.name||h.title.en||'Untitled hotspot');
  const viewNoun=isModel?'3D view':'full-screen image';
  /* Same frame as the Full View panel for Image / Video / Audio: Hotspot List tab, breadcrumb, "Hotspot Full View" + language button,
     and the teal ‹ Hotspot Panel page button in the footer. Edits are kept when you go back (no Save / Cancel). */
  return `<div class="me-tabs"><div class="ptabs" role="tablist" aria-label="Hotspot panel"><button role="tab" aria-selected="true" class="on" data-act="l3ToList">Hotspot List</button></div>${imCrumb([['Hotspots','l3ToList'],['Hotspot Panel','l3vdBack'],['Full View']])}</div>
    <div class="me-head"><div class="pg-ttl hs-ttl"><h3>Hotspot Full View</h3>${klBtn('l3vd',lang,'l3Lang')}</div></div>
    <div class="me-scroll" data-keep="l3vd-scroll"><div class="me-body">
      <div class="fgrp">
        ${S.locBannerHidden?'':`<div class="banner"><span class="i">ⓘ</span><p>You're editing the ${lang==='en'?'English':'Chinese'} version. Changes here apply to ${lang==='en'?'English':'Chinese'} only.</p><button class="banner-x" data-act="hideBanner" aria-label="Dismiss" title="Dismiss">${IMG('x-16')}</button></div>`}</div>
      <div class="fgrp"><label class="label" for="l3vd-title">Hotspot Title</label><input class="inp" id="l3vd-title" data-l3vd="title" maxlength="80" ${zhA} value="${esc(v.title?.[lang]||'')}" placeholder="${esc(h.title[lang]||('Shown above the '+viewNoun))}"><span class="label" style="font-weight:500">Leave empty to use the hotspot title.</span></div>
      ${l3InfoList(lang)}
    </div></div>
    <div class="me-actions"><nav class="pg-nav one" aria-label="Pages"><button type="button" class="pg-btn prev" data-act="l3vdBack" aria-label="Previous page: Hotspot Panel"><img src="ui-assets/chevron-right-white-16.svg" alt="" aria-hidden="true"><span>Hotspot Panel</span></button></nav></div>`;
}
function l3View(){
  const l=S.l3,h=findH(l.hid),T=TYPES[h.type],lang=l.lang,isModel=h.type==='model',v=l.vd;
  const sel=l.form?.id;
  const markers=l.details.map((x)=>{const live=sel===x.id?l.form.draft:x;const q=l3Scr(live.x,live.y);return `<button class="imk-wrap" data-act="l3Select" data-arg="${x.id}" style="position:absolute;left:${q.x}%;top:${q.y}%;border:0;background:none;padding:0;z-index:3" data-ihdrag="${x.id}" aria-label="${esc(x.title.en||'Info hotspot')}">${infoMarker(sel===x.id,S.justPlaced===x.id?'drop-in':'')}</button>`}).join('')
    +(l.form?.isNew?`<span style="position:absolute;left:${l3Scr(l.form.draft.x,l.form.draft.y).x}%;top:${l3Scr(l.form.draft.x,l.form.draft.y).y}%;z-index:3">${infoMarker(true,'drop-in')}</span>`:'');
  const card=l.form?l3EditCard({...l.form.draft,...l3Scr(l.form.draft.x,l.form.draft.y)},lang):'';
  const stageTitle=esc((v.title&&v.title[lang])||h.title[lang]||'Untitled');
  const fit='contain';/* no fit choice any more: the whole picture always shows */
  const footPills=kHint(isModel,lang);
  const n=l.details.length;
  return `${imTop()}
  <div class="work l3">
    ${previewCanvas({more:`<div class="tools"><button class="btn" data-act="l3Replace">${isModel?'Upload 3D':'Upload image'}</button><button class="btn add-hs-btn ${l.mode?'':'primary'}" data-act="l3Add"><span class="${l.mode?'':'on'}">Add hotspot</span><span class="${l.mode?'on':''}">Done</span></button></div>`+ccMore(),stage:`<div class="l3-stage ${l.mode?'placing':''} ${l.mode?'ghosting':''}" data-act="l3StageClick">
        <div class="stg-title" id="stg-title">${stageTitle}</div>
        <button class="frost stg-close" data-act="l3vdBack" aria-label="Close Full View, back to the Hotspot Panel">${IMG('k-close-glyph')}</button>
        ${langDd({id:'l3',cur:lang,size:'kiosk',cls:'l3-lang',inert:true})}
        <div class="media ${isModel?'is-3d':''}" style="--fit:${fit};${l3MediaBox(isModel)}">${mediaFill(h)}</div>
        ${markers}${card}
        ${l.mode?`${infoMarker(false,'ghost').replace('<span class="imk','<span id="ghost" hidden class="imk')}`:''}
        ${l.mode?`<div class="frost map-hint place">${IMG('k-tap')}<span>Tap to add hotspot anywhere</span></div>`:''}
        <div class="stg-foot">${footPills}</div>
      </div>`,toolbar:ccToolbar(null,'',['l3Zoom',l.zoom||100])})}
    <aside class="panel me dedit-vd">${l3VdPanel(h,lang)}</aside>
  </div>`;
}


/* Figma IM/Row/View Details Entry (MDEX CMS 9399:55846): the hotspot panel footer's one button, into the full-screen
   View Details editor. Edits autosave, so the panel needs no Cancel / Save. */
function vdEntry(){/* page buttons (Figma 9974:66715): ‹ Hotspot List (previous page) · Full View › (next page) */
  const ic='<img src="ui-assets/chevron-right-white-16.svg" alt="" aria-hidden="true">';
  return `<nav class="pg-nav" aria-label="Pages"><button type="button" class="pg-btn prev" data-act="hsBack" aria-label="Previous page: Hotspot List">${ic}<span>Hotspot List</span></button><button type="button" class="pg-btn next" data-act="openVD" aria-label="Next page: Full View"><span>Full View</span>${ic}</button></nav>`}

/* ---------- Kiosk video transport (Figma Video Controls 4415:172777) ----------
   min = inside the artefact panel (Drawer Media=Video Playback 4436:172360), max = full-screen playback (4405:744).
   Pause/play toggles the scene's video, the bar follows playback, volume toggles mute (videos start muted so they can autoplay).
   The playhead is remembered per clip, so re-renders while you type don't restart the video. */
function kvBar(size){
  return `<div class="kvc ${size}" data-kvc><button type="button" class="kvc-b" data-kv="pp" aria-label="Pause"><img src="ui-assets/k-pause-glyph.svg" alt=""></button><span class="kvc-t" data-kv="seek"><i style="width:0%"></i><b style="left:0%"></b></span><button type="button" class="kvc-b" data-kv="vol" aria-label="Unmute"><img src="ui-assets/k-volume-glyph.svg" alt=""></button></div>`}
const KV_POS={};
function kvVideo(el){return el.closest('.kscene,.kd')?.querySelector('video.kv')}
function kvSync(){document.querySelectorAll('[data-kvc]').forEach(c=>{const v=kvVideo(c);if(!v)return;
  if(!v.dataset.kvInit){v.dataset.kvInit=1;const t=KV_POS[v.src];if(t)v.addEventListener('loadedmetadata',()=>{v.currentTime=t%(v.duration||1e9)},{once:true});v.play?.().catch(()=>{})}
  if(v.currentTime)KV_POS[v.src]=v.currentTime;
  const p=v.duration?Math.min(100,v.currentTime/v.duration*100):0;c.querySelector('.kvc-t i').style.width=p+'%';c.querySelector('.kvc-t b').style.left=p+'%';
  const pp=c.querySelector('[data-kv="pp"]'),paused=v.paused;if(pp.dataset.s!==String(paused)){pp.dataset.s=paused;pp.setAttribute('aria-label',paused?'Play':'Pause');pp.querySelector('img').src=paused?'ui-assets/k-play-glyph-white.svg':'ui-assets/k-pause-glyph.svg'}
  c.classList.toggle('muted',v.muted)});requestAnimationFrame(kvSync)}
requestAnimationFrame(kvSync);
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-kv]');if(!b)return;const v=kvVideo(b);if(!v)return;e.preventDefault();e.stopPropagation();
  if(b.dataset.kv==='pp'){v.paused?v.play():v.pause();const p=v.paused;b.dataset.s=p;b.setAttribute('aria-label',p?'Play':'Pause');b.querySelector('img').src=p?'ui-assets/k-play-glyph-white.svg':'ui-assets/k-pause-glyph.svg'}
  else if(b.dataset.kv==='vol')v.muted=!v.muted;
  else if(b.dataset.kv==='seek'&&v.duration){const r=b.getBoundingClientRect();v.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*v.duration}},true);

/* Full View panel: Info Hotspots list (the info markers on the Picture / 3D canvas), same rows as the Hotspot List.
   Tapping a row selects its marker on the canvas. */
const VASE_INFO=[
  {id:'v1',x:47,y:34,title:{en:'Wave pattern',zh:'海浪纹'},body:{en:'Cobalt-blue waves were painted by hand under the glaze before a single high firing.',zh:''},align:'left'},
  {id:'v2',x:55,y:72,title:{en:'Foot ring',zh:'圈足'},body:{en:'The unglazed foot ring shows the fine white porcelain body underneath.',zh:''},align:'left'}];
function l3InfoList(lang){const l=S.l3;if(!l)return '';const sel=l.form?.id,zl=lang==='zh';
  const rows=l.details.map((d,i)=>{const nm=(zl&&d.title.zh?.trim())||d.title.en||'';
    return `<li draggable="true" data-ihrow="${d.id}"><div class="row md-row md-irow hs-irow ${sel===d.id?'sel':''}" data-act="l3Select" data-arg="${d.id}" ${sel===d.id?'aria-current="true"':''}><span class="grip" aria-hidden="true">⠿</span><span class="num" style="background:${hsColour()}">${i+1}</span><span class="t"><b class="hs-n ${nm?'':'untitled'}" ${zl&&d.title.zh?.trim()?'lang="zh"':''}>${esc(nm||'Untitled info hotspot')}</b><span>Info hotspot</span></span></div>
    <button class="card-more md-more" data-act="ihMore" data-arg="${d.id}" aria-haspopup="menu" aria-expanded="${S.ihMore===d.id}" aria-label="More for ${esc(nm||'info hotspot '+(i+1))}" title="More">${KEBAB}</button>
    ${S.ihMore===d.id?`<div class="cm-pop md-more-pop" role="menu"><button role="menuitem" class="cm-opt" data-act="ihEdit" data-arg="${d.id}">${IMG('pencil-16')}Edit info hotspot</button><hr><button role="menuitem" class="cm-opt danger" data-act="ihDel" data-arg="${d.id}">${IMG('trash-18')}Delete info hotspot</button></div>`:''}</li>`}).join('');
  return `<div class="fgrp l3-info"><span class="label">Info Hotspots</span>${rows?`<ol class="md-list md-ilist hs-list">${rows}</ol>`:'<p class="hint">No info hotspots yet.</p>'}</div>`}
{const _o=openL3;openL3=function(hid,sel){const h=findH(hid);if(h&&h.media?.sample==='vase3d'&&!(h.detailHs||[]).length)h.detailHs=clone(VASE_INFO);/* demo vase gets its 2 info hotspots */return _o.apply(this,arguments)}}

/* Info Hotspot list: same More (⋮) menu as the Hotspot List rows — Edit selects it on the canvas, Delete asks to confirm */
Object.assign(ACT,{
  ihMore(id){S.ihMore=S.ihMore===id?null:id;render()},
  ihEdit(id){S.ihMore=null;ACT.ihOpen(id)},
  ihDel(id){S.ihMore=null;if(S.l3.form?.id!==id)selectDetail(id);ACT.l3Delete()}});
document.addEventListener('click',e=>{if(!S.ihMore||!e.target.isConnected||e.target.closest('.l3-info .md-more,.l3-info .md-more-pop'))return;S.ihMore=null;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.ihMore){e.preventDefault();e.stopImmediatePropagation();S.ihMore=null;render()}},true);

/* Full View canvas: press and drag an info hotspot to move it, like the hotspots on the map. No hover tooltip, hand cursor.
   Positions are % of the stage. The new spot is saved straight away; the moved info hotspot is selected. */
{let dr=null,justDragged=false;
  document.addEventListener('pointerdown',e=>{if(e.button!==0||!S.l3||S.l3.mode)return;const b=e.target.closest?.('.l3-stage [data-ihdrag]');if(!b)return;
    const st=b.closest('.l3-stage');dr={b,st,id:b.dataset.ihdrag,x0:e.clientX,y0:e.clientY,on:false,pid:e.pointerId};b.setPointerCapture?.(e.pointerId);e.preventDefault()},true);
  document.addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.pid)return;
    if(!dr.on){if(Math.hypot(e.clientX-dr.x0,e.clientY-dr.y0)<4)return;dr.on=true;dr.b.classList.add('dragging');dr.st.querySelector('.icard')?.style.setProperty('visibility','hidden')}
    const r=dr.st.getBoundingClientRect(),sx=clamp((e.clientX-r.left)/r.width*100,2,98),sy=clamp((e.clientY-r.top)/r.height*100,2,98),w=l3World(sx,sy);
    dr.x=+clamp(w.x,0,100).toFixed(1);dr.y=+clamp(w.y,0,100).toFixed(1);
    dr.b.style.left=sx+'%';dr.b.style.top=sy+'%'},true);
  const end=e=>{if(!dr||e.pointerId!==dr.pid)return;const d=dr;dr=null;d.b.classList.remove('dragging');if(!d.on)return;
    justDragged=true;setTimeout(()=>justDragged=false,0);
    const l=S.l3,it=l.details.find(x=>x.id===d.id);if(!it)return render();it.x=d.x;it.y=d.y;
    const h=findH(l.hid);h.detailHs=clone(l.details);l.orig=JSON.stringify(h.detailHs);touch();
    if(l.form?.id===d.id){l.form.draft.x=d.x;l.form.draft.y=d.y;const o=JSON.parse(l.form.orig);o.x=d.x;o.y=d.y;l.form.orig=JSON.stringify(o);render()}
    else selectDetail(d.id)};
  document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
  document.addEventListener('click',e=>{if(justDragged&&e.target.closest?.('[data-ihdrag]')){e.stopImmediatePropagation();e.preventDefault()}},true)}

/* Pictures now sit 30% smaller in the Full View frame: move the trishaw demo info hotspots (still at their old spots) onto the cart */
{const OLD={d1:[20,62,27,72],d2:[64,46,60,47]};const _o=openL3;openL3=function(hid){const h=findH(hid);
  if(h&&h.media?.sample==='trishaw')(h.detailHs||[]).forEach(x=>{const o=OLD[x.id];if(o&&((x.x===o[0]&&x.y===o[1])||(x.id==='d1'&&x.x===29&&x.y===58))){x.x=o[2];x.y=o[3]}});return _o.apply(this,arguments)}}

/* Info Hotspot list: drag a row by its handle (⠿) to reorder, same as the media sequence / Hotspot List. The order is the
   numbering on the canvas and the kiosk, and it's saved straight away. */
{let ihDrag=null;
  document.addEventListener('dragstart',e=>{const li=e.target.closest?.('[data-ihrow]');if(!li)return;ihDrag=li.dataset.ihrow;e.dataTransfer.effectAllowed='move';li.classList.add('dragging')});
  document.addEventListener('dragover',e=>{const li=e.target.closest?.('[data-ihrow]');if(!li||!ihDrag)return;e.preventDefault();document.querySelectorAll('[data-ihrow].over').forEach(x=>x.classList.remove('over'));if(li.dataset.ihrow!==ihDrag)li.classList.add('over')});
  document.addEventListener('drop',e=>{const li=e.target.closest?.('[data-ihrow]');if(!li||!ihDrag)return;e.preventDefault();const l=S.l3,a=l.details,from=a.findIndex(x=>x.id===ihDrag),to=a.findIndex(x=>x.id===li.dataset.ihrow);
    if(from>-1&&to>-1&&from!==to){const [m]=a.splice(from,1);a.splice(to,0,m);const h=findH(l.hid);h.detailHs=clone(a);l.orig=JSON.stringify(h.detailHs);touch();toast(`Moved to position ${to+1}.`)}ihDrag=null;render()});
  document.addEventListener('dragend',()=>{ihDrag=null;document.querySelectorAll('[data-ihrow]').forEach(x=>x.classList.remove('over','dragging'))})}

/* Gesture hint bar on Full View pictures / 3D models (Figma Instructions 4426:172690 picture, 4426:172704 3D):
   one frosted pill, icon + caption per gesture. 3D = Drag to rotate + Tap ? for details; picture = Tap ? for details. */
function kHint(isModel,lang){const zh=lang==='zh';
  const item=(ic,cls,t)=>`<span class="kh-i"><span class="kh-ic ${cls}"><img src="ui-assets/${ic}.svg" alt=""></span><span ${zh?'lang="zh"':''}>${t}</span></span>`;
  return `<div class="kh">${isModel?item('k-hint-rotate','rot',zh?'拖动旋转':'Drag to rotate'):''}${item('k-hint-info','',zh?'点击 ? 查看详情':'Tap ? for details')}</div>`}

/* Edit info hotspot modal (same centred modal as the media sequence "Details & description"): title + description,
   per language. Save writes it to the info hotspot (and its card on the canvas); Cancel / × / Esc leave it as it was. */
const ihDirty=()=>!!S.ihEd&&JSON.stringify(S.ihEd.draft)!==S.ihEd.orig;
function ihEditModal(){const e=S.ihEd;if(!e)return '';const d=e.draft,lang=e.lang,zh=lang==='zh'?'lang="zh"':'',n=S.l3.details.findIndex(x=>x.id===e.id)+1;
  return `<div class="scrim"><div class="modal mdd ihd" role="dialog" aria-modal="true" aria-labelledby="ihd-t">
    <div class="m-head"><div class="r"><h2 id="ihd-t">${esc(d.title.en||'Untitled info hotspot')}</h2><span class="mdd-r">${klBtn('ihed',lang,'ihLang')}<button class="xbtn" data-act="ihClose" aria-label="Close">${IMG('x-16')}</button></span></div><p>Info hotspot ${n} · ${esc(findH(S.l3.hid)?.title.en||'')}</p></div>
    <div class="mdd-body">
      <div class="fgrp"><div class="fhead"><label class="label" for="ihd-title">Title</label><span class="count" data-ihcount="title">${(d.title[lang]||'').length} / 60</span></div><input class="inp" id="ihd-title" data-ih="title" maxlength="60" ${zh} value="${esc(d.title[lang]||'')}" placeholder="${esc(lang==='zh'?(d.title.en||'详情标题'):'e.g. Wave pattern')}"></div>
      <div class="fgrp"><div class="fhead"><label class="label" for="ihd-body">Description</label><span class="count" data-ihcount="body">${(d.body[lang]||'').length} / 300</span></div><textarea class="ta" id="ihd-body" data-ih="body" maxlength="300" rows="5" ${zh} placeholder="${lang==='zh'?esc(d.body.en||'访客在这里应注意什么？'):'What should visitors notice here?'}">${esc(d.body[lang]||'')}</textarea></div>
    </div>
    <div class="m-foot spread"><button class="btn cancel" data-act="ihClose">Cancel</button><button class="btn primary" data-act="ihSave" ${ihDirty()?'':'disabled'} data-ihsave>Save</button></div>
  </div></div>`}
Object.assign(ACT,{
  ihOpen(id){const d=S.l3?.details.find(x=>x.id===id);if(!d)return;const src=S.l3.form?.id===id?S.l3.form.draft:d;
    S.ihEd={id,draft:clone(src),orig:JSON.stringify(src),lang:S.l3.lang||'en'};S.modal={kind:'ihEdit'};render();setTimeout(()=>document.getElementById('ihd-title')?.focus(),40)},
  ihLang(k){S.klOpen=null;S.ihEd.lang=k;render()},
  ihClose(){if(ihDirty()&&!confirm('Discard your changes to this info hotspot?'))return;S.ihEd=null;S.modal=null;render()},
  ihSave(){const e=S.ihEd,l=S.l3,it=l.details.find(x=>x.id===e.id);if(!it)return;
    it.title=clone(e.draft.title);it.body=clone(e.draft.body);
    const h=findH(l.hid);h.detailHs=clone(l.details);l.orig=JSON.stringify(h.detailHs);
    if(l.form?.id===e.id){l.form.draft.title=clone(it.title);l.form.draft.body=clone(it.body);const o=JSON.parse(l.form.orig);o.title=clone(it.title);o.body=clone(it.body);l.form.orig=JSON.stringify(o)}
    touch();S.ihEd=null;S.modal=null;toast(`${it.title.en||'Info hotspot'} saved.`);render()}});
document.addEventListener('input',ev=>{const el=ev.target;if(!el.matches?.('[data-ih]')||!S.ihEd)return;const k=el.dataset.ih;S.ihEd.draft[k][S.ihEd.lang]=el.value;
  const c=document.querySelector(`[data-ihcount="${k}"]`);if(c)c.textContent=`${el.value.length} / ${k==='title'?60:300}`;
  const b=document.querySelector('[data-ihsave]');if(b)b.disabled=!ihDirty()});

/* Canvas info card (editable): the body grows with its text so the card hugs its content like the Figma Hotspot Info Card */
{const fit=el=>{el.style.height='auto';el.style.height=el.scrollHeight+'px'};
  const _r=render;render=function(){const r=_r.apply(this,arguments);document.querySelectorAll('.ecard .ec-body').forEach(fit);return r};
  document.addEventListener('input',e=>{if(e.target.matches?.('.ecard .ec-body'))fit(e.target)})}

/* ===== Full View canvas zoom + pan (toolbar − / + and the hand tool) =====
   Hotspot x/y are stored as % of the un-zoomed stage. On screen: 50 + (x − 50) × zoom + pan, so every hotspot stays
   on the same spot of the picture / 3D model at any zoom. The media box itself is resized (not CSS-scaled), so the
   picture and the 3D model render sharp. Pan is kept in % of the stage, clamped so the media never leaves the frame. */
function l3K(){return (S.l3?.zoom||100)/100}
function l3PanO(){const k=l3K(),m=Math.max(0,(k-1)*50),o=S.l3?.panO||{x:0,y:0};return {x:clamp(o.x,-m,m),y:clamp(o.y,-m,m)}}
function l3Scr(x,y){const k=l3K(),o=l3PanO();return {x:+(50+(x-50)*k+o.x).toFixed(3),y:+(50+(y-50)*k+o.y).toFixed(3)}}
function l3World(sx,sy){const k=l3K(),o=l3PanO();return {x:50+(sx-50-o.x)/k,y:50+(sy-50-o.y)/k}}
function l3MediaBox(isModel){const b=isModel?[0,0,100,100]:[6,11,88,76],a=l3Scr(b[0],b[1]),k=l3K();
  return `inset:auto;left:${a.x}%;top:${a.y}%;width:${b[2]*k}%;height:${b[3]*k}%`}
ACT.l3Zoom=function(a){const l=S.l3;l.zoom=clamp((l.zoom||100)+(+a),50,200);if(l.zoom<=100){l.panO=null;S.pan=false}else l.panO=l3PanO();render()};
ACT.l3StageClick=function(_,el,e){
  if(e.target.closest('.imk:not(.ghost),.icard'))return;if(!S.l3.mode)return;
  const r=el.getBoundingClientRect(),w=l3World((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100);
  const d={id:nid('d'),x:+clamp(w.x,2,98).toFixed(1),y:+clamp(w.y,2,98).toFixed(1),title:{en:'',zh:''},body:{en:'',zh:''},align:'left'};
  S.l3.form={id:d.id,isNew:true,draft:d,orig:JSON.stringify(d)};S.l3.mode=null;S.justPlaced=d.id;render();
  setTimeout(()=>{document.getElementById('l3-title')?.focus({preventScroll:true});S.justPlaced=null},300)};
/* 3D: the model's own scroll-zoom is off on this canvas (it would slide the model away from its hotspots); use − / + */
{const _r=render;render=function(){const r=_r.apply(this,arguments);document.querySelectorAll('.l3-stage model-viewer.mv').forEach(m=>m.setAttribute('disable-zoom',''));return r}}
/* hand tool: drag the zoomed Full View around */
{let pd=null;
  document.addEventListener('pointerdown',e=>{if(!S.pan||S.view!=='l3'||!S.l3||e.button!==0)return;const st=e.target.closest?.('.l3-stage');if(!st||e.target.closest('.stg-close,.lang-dd,.icard'))return;
    e.preventDefault();e.stopPropagation();pd={x:e.clientX,y:e.clientY,o:l3PanO(),st};document.querySelector('.work>.pc-shell')?.classList.add('grabbing')},true);
  document.addEventListener('pointermove',e=>{if(!pd)return;e.stopPropagation();const r=pd.st.getBoundingClientRect();
    S.l3.panO={x:pd.o.x+(e.clientX-pd.x)/r.width*100,y:pd.o.y+(e.clientY-pd.y)/r.height*100};S.l3.panO=l3PanO();render()},true);
  document.addEventListener('pointerup',e=>{if(!pd)return;const moved=Math.hypot(e.clientX-pd.x,e.clientY-pd.y)>3;pd=null;document.querySelector('.work>.pc-shell')?.classList.remove('grabbing');
    if(!moved)return;const blk=ev=>{ev.stopImmediatePropagation();ev.preventDefault()};/* a pan never places or opens anything */
    document.addEventListener('click',blk,true);setTimeout(()=>document.removeEventListener('click',blk,true),0)},true)}
