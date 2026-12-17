/* Interactive Map: section view and screen tabs */
/* ---------- L1 ---------- */
/* screen tab: click to open, double-click to rename (Enter saves, Esc cancels) */
const MAX_SCREENS=4;
function nextScreenName(names){let n=1;while(names.includes('Screen '+n))n++;return 'Screen '+n}
/* a new section opens the sample editor: its first screen tab shows (and renames) the name given in Add Section */
function nsFirst(key){if(!S.nsOpen)return null;const s=asSecs().find(x=>x.key===S.nsOpen);if(!s||!s.screens[0])return null;const[kp,ix]=key.split(':');if(kp!==s.tk&&!(s.tk==='map'&&kp==='map'))return null;const first=kp==='map'?D.order[0]:'0';return ix===String(first)?s:null}
function tabName(key,name,on,act,arg,count){
  {const ns=nsFirst(key);if(ns&&ns.screens[0].n)name=ns.screens[0].n}
  if(S.renaming===key)return `<span class="tab-edit on"><input id="tab-rename" data-rename="${key}" value="${esc(name)}" maxlength="40" aria-label="Rename screen"></span>`;
  const kp=key.split(':')[0],many=GAL[kp]?GAL[kp].screens.length>1:key.startsWith('md:')?MD.screens.length>1:D.order.length>1;
  return `<span class="tabw"><button class="${on?'on':''}" data-act="${act}" data-arg="${arg}" data-rename-key="${key}">${esc(name)}</button>${many?`<button class="tab-x" data-act="delScreen" data-arg="${key}" aria-label="Delete ${esc(name)}" title="Delete ${esc(name)}">✕</button>`:''}</span>`;
}
function commitRename(el,cancel){const key=el.dataset.rename,v=el.value.trim();S.renaming=null;const ns=nsFirst(key);if(!cancel&&v&&ns){ns.screens[0].n=v;ns.screens[0].m=fmtD(new Date());toast(`Renamed to ${v}.`);render();return}if(!cancel&&v){const kp=key.split(':')[0];if(GAL[kp]){GAL[kp].screens[+key.split(':')[1]].name=v;galTouch(kp)}else if(key.startsWith('md:')){MD.screens[+key.split(':')[1]].name=v;mdTouch()}else{D.screens[key.split(':')[1]].name=v;touch()}toast(`Renamed to ${v}.`)}render()}
function startTabRename(t){S.renaming=t.dataset.renameKey;render();const i=document.getElementById('tab-rename');if(i){i.focus();const n=i.value.length;i.setSelectionRange(n,n)}}
document.addEventListener('dblclick',e=>{const t=e.target.closest('[data-rename-key]');if(!t||S.renaming===t.dataset.renameKey)return;e.preventDefault();startTabRename(t)});
/* fallback: the first click re-renders the tab, so catch the second click of a double-click too */
document.addEventListener('click',e=>{if(e.detail!==2)return;const t=e.target.closest&&e.target.closest('[data-rename-key]');if(!t)return;e.preventDefault();e.stopPropagation();startTabRename(t)},true);
document.addEventListener('keydown',e=>{if(!e.target.matches?.('[data-rename]'))return;if(e.key==='Enter'){e.preventDefault();commitRename(e.target)}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();commitRename(e.target,true)}},true);
document.addEventListener('focusout',e=>{if(e.target.matches?.('[data-rename]')&&S.renaming){const t=e.target;setTimeout(()=>{if(S.renaming===t.dataset.rename)commitRename(t)},0)}}); /* deferred: blur can fire mid-redraw */
/* Interactive Map editor top: page header + screen tabs. Shared by every Interactive Map page (list, hotspot panel, Picture/3D Full View) so the canvas never jumps */
function imTop(){const s=D.section;
  return `${edHeader('map','Interactive Map','#8b5cf6',s,'imSectionDlg','')}
  <div class="tabs" role="tablist">
    ${D.order.map(id=>tabName('map:'+id,D.screens[id].name,S.screen===id,'tab',id,D.screens[id].hotspots.length)).join('')}
    ${D.order.length<MAX_SCREENS?'<button data-act="addScreen" aria-label="Add screen" title="Add screen">＋</button>':''}
  </div>`}
function l1View(){
  const s=D.section;
  const badge=s.status==='live'?'<span class="chip live">Live</span>':'<span class="chip draft">Draft</span>';
  return `${imTop()}
  ${`<div class="work ${S.panelTab==='edit'&&S.drawer?'l2':''}">${canvasPanel()}${S.panelTab==='edit'&&S.drawer?mediaEditor():hotspotsPanel()}</div>`}`;
}
function detailsTab(){
  const s=D.section;
  return `<div class="fgrp"><label class="label" for="sec-name">Section name</label><input class="inp" id="sec-name" data-sec="name" value="${esc(s.name)}"></div>
    <div class="fgrp"><label class="label" for="sec-desc">Description</label><textarea class="ta" id="sec-desc" data-sec="desc">${esc(s.desc)}</textarea></div>`;
}
function switchEl(id,attr,on,label){return `<label class="swt"><span class="sw"><input type="checkbox" id="${id}" ${attr} ${on?'checked':''}><img class="off" src="${UI('switch-off')}" alt=""><img class="on" src="${UI('switch-on')}" alt=""></span>${label?`<span>${label}</span>`:''}</label>`}

function canvasPanel(){
  const sc=scr(),placing=S.mode==='place',d=S.drawer;
  const hint=!sc.map?'Upload a base map, then start placing hotspots on it.':placing?(S.popover?'Choose a media type: press 1–5, or Esc to cancel':'Click the map to drop the hotspot. Esc cancels'):'Base map';
  const n=sc.hotspots.length;
  let mapArea;
  if(!sc.map)mapArea=`<div class="drop" data-drop="map">${upIco(1)}<h3>Upload a base map</h3><p class="hint">Drag &amp; drop, or browse. JPG / PNG, 1920 × 1080, up to 50MB</p><button class="pill primary" data-act="openUpload">Upload map</button></div>`;
  else if(d&&S.panelTab==='edit'&&ppOn(d.draft))mapArea=`<div class="stage-scene">${kscene({cms:true,h:d.draft,lang:d.lang})}</div>`;
  else mapArea=stage();
  /* Upload map / Add hotspot sit in the header row, just left of the ⋮ menu; the row below only shows the placing hint */
  const tools=`<div class="tools"><button class="btn" data-act="openUpload">Upload map</button><button class="btn add-hs-btn ${placing?'':'primary'}" data-act="addHotspot" ${sc.map?'':'disabled'}><span class="${placing?'':'on'}">Add hotspot</span><span class="${placing?'on':''}">Done</span></button></div>`;
  return previewCanvas({more:tools+ccMore(),picker:!sc.map?`<p class="hint">${hint}</p>`:''/* no hint line while placing: the canvas keeps its position (the on-map "Tap to add hotspot" chip guides instead) */,stage:mapArea,toolbar:ccToolbar(['openPreview','','Preview on the kiosk'],`${n} hotspot${n===1?'':'s'} placed, ${d&&S.panelTab==='edit'?'tap another hotspot to edit it, or the map to add one':'tap a hotspot to edit it, drag to move it, or tap the map to add one'}`,['zoom',S.zoom])});
}
function mapLayer(m){return m.kind==='sample'?`<div class="map">${MAPS[m.variant]}</div>`:`<div class="map file"><img src="${m.url}" alt=""></div>`}
const DEFAULT_PINS=['#3b8e9a','#3a94a4'];
/* one hotspot style (Templates Map Hotspot, Type=Default), recoloured per screen from the Hotspots tab */
const hsColour=()=>scr().settings.pin;
const isDefaultPin=c=>DEFAULT_PINS.includes(String(c).toLowerCase());
function marker(color,sel){
  if(sel&&!isDefaultPin(color))return `<span class="hs-css sel" style="--pin:${color}"></span>`;
  if(sel)return `<img class="hs placed" src="${UI('hotspot-placed')}" alt="">`;
  return DEFAULT_PINS.includes(String(color).toLowerCase())?`<img class="hs" src="${UI('hotspot-default')}" alt="">`:`<span class="hs-css" style="--pin:${color}"></span>`;
}
function stage(){
  const sc=scr(),color=sc.settings.pin;
  let pins=sc.hotspots.map((h,i)=>{const sel=S.drawer?.hid===h.id;return `<button class="pin ${sel?'sel':''}" data-pin="${h.id}" style="left:${h.x}%;top:${h.y}%" aria-label="Hotspot ${i+1}: ${esc(h.title.en||'Untitled')}${sel?' (selected)':''}" title="Hotspot ${i+1}, ${esc(h.title.en||'Untitled')}">${marker(color,sel)}</button>`}).join('');
  if(S.drawer?.isNew)pins+=`<span class="pin sel" style="left:${S.drawer.draft.x}%;top:${S.drawer.draft.y}%;pointer-events:none">${marker(color,true)}</span>`;
  let pop='';
  if(S.popover){const {x,y}=S.popover;
    /* 47px right of the hotspot, top 38px above its centre, as in the frame; flips near the edges */
    const left=x>62?`calc(${x}% - 311px)`:`calc(${x}% + 47px)`,top=y>48?`calc(${y}% - 290px)`:`calc(${y}% - 38px)`;
    pop=`<div class="pop add-pop" style="left:${left};top:${top}" role="menu" aria-label="Add Hotspot"><div class="pop-head"><h4>Add Hotspot</h4><p>Choose your hotspot media type</p></div>${Object.entries(TYPES).map(([k,t],i)=>`<button role="menuitem" data-act="pickType" data-arg="${k}"><span class="ti" style="background:${TYPE_TILE[k][1]}">${IMG(TYPE_TILE[k][0])}</span><span class="tl">${t.menu}</span>${IMG('chevron-right-16')}</button>`).join('')}</div>`;
    pins+=`<span class="pin drop-in" style="left:${x}%;top:${y}%;pointer-events:none">${marker(color,true)}</span>`;
  }
  const ghosting=S.mode==='place'&&!S.popover;/* hotspot cursor only after Add hotspot */
  if(ghosting)pins+=`<span class="pin ghost" id="ghost" hidden>${marker(color,false)}</span>`;
  return `<div class="stage ${S.mode&&!S.popover?'placing':''} ${ghosting?'ghosting':''} ${S.checkPins?'checking':''}" data-keep="stage"><div class="stage-in" style="width:${S.zoom}%" data-act="stageClick" tabindex="0" role="button" aria-label="Map canvas. Press Enter to add a hotspot in the middle of the map. Tab moves to the placed hotspots; arrow keys move a hotspot.">${mapLayer(sc.map)}${pins}${pop}
    ${imStageLang()}
    ${S.mode==='place'&&!S.popover?`<div class="frost map-hint place">${IMG('k-tap')}<span>Tap to add hotspot anywhere</span></div>`:''}</div></div>
    ${S.checkPins?`<div class="check-pins" role="status"><span><b>New map: check your ${sc.hotspots.length} pins.</b> Drag any pin that no longer sits on its landmark.</span><button class="btn sm primary" data-act="checkPinsDone">Done checking</button></div>`:''}`;
}

function panelTabs(){
  const n=scr().hotspots.length,on=S.panelTab==='edit'&&S.drawer;
  return `<div class="ptabs" role="tablist" aria-label="Hotspot panel"><button role="tab" aria-selected="${!on}" class="${on?'':'on'}" data-act="panelTab" data-arg="list">Hotspot List <span class="cnt">${n}</span></button><button role="tab" aria-selected="${!!on}" class="${on?'on':''}" data-act="panelTab" data-arg="edit" ${S.drawer?'':'disabled title="Select a hotspot on the map or in the list"'}>Edit hotspot${S.drawer?` <span class="cnt">${hNum(S.drawer.hid)}</span>`:''}</button></div>`;
}
function hotspotsPanel(){
  const sc=scr();let body;
  const addBtn=`<button class="btn ${S.mode==='place'?'':'primary'} hs-add" data-act="addHotspot" ${sc.map?'':'disabled title="Upload a map first"'}>${S.mode==='place'?'Done':'Add hotspot'}</button>`;
  if(!sc.map)body=`<div class="hs-empty"><b>No hotspots yet</b><span>Upload a map, then add your first hotspot.</span>${addBtn}</div>`;
  else if(!sc.hotspots.length)body=`<div class="hs-empty"><b>No hotspots yet</b><span>Tap a location on the map to add your first hotspot.</span>${addBtn}</div>`;
  else body=`<ol class="tree">${sc.hotspots.map((h,i)=>`<li><button class="row ${S.drawer?.hid===h.id?'sel':''}" data-act="openHotspot" data-arg="${h.id}" ${S.drawer?.hid===h.id?'aria-current="true"':''}><span class="num" style="background:${hsColour()}">${i+1}</span><span class="t"><b class="${(h.name||h.title.en)?'':'untitled'}">${esc(h.name||h.title.en||'Untitled hotspot')}</b><span>${TYPES[h.type].badge}</span></span><span class="chev">›</span></button>
      </li>`).join('')}</ol>
    <div class="add-foot"><button class="addrow" data-act="addHotspot">＋  Add hotspot</button></div>`;
  const pin=sc.settings.pin;
  const colour=sc.map?`<div class="hs-colour"><span class="hsc-prev" style="--pin:${pin}"><span class="hsc-dot" data-pinprev style="--pin:${pin}"></span></span><div class="t"><b>Hotspot colour theme</b></div>
    <div class="hexfield"><label class="hexsw" title="Pick a colour"><span class="swc" data-sw="pin" style="background:${pin}"></span><input type="color" data-pincol value="${pin}" aria-label="Pick hotspot colour"></label><input class="hexin-t" data-pinhex value="${pin.toUpperCase()}" maxlength="7" spellcheck="false" aria-label="Hotspot colour hex code"></div></div>`:'';
  return `${spOpen({cls:'im-list',tabs:panelTabs()})}<div class="me-scroll rail-body" data-keep="im-list-${S.screen}">${colour}${sc.hotspots.length?`<div class="rail-head"><span class="label">Tap a hotspot here or on the map to edit it</span></div>`:''}${body}</div></aside>`;
}

