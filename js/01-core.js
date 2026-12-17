/* Content Review (Section details, js/35-text-export.js) is hidden for now. "show content review" = set this to true. */
const SHOW_CONTENT_REVIEW=false;
/* Helpers, artwork, sample data, guards, actions, notes, backlog issues, render() */
/* GSAP effects: sidebar slide (collapse 296 to 80, expand 80 to 296) */
if(window.gsap){
  gsap.registerEffect({name:'sidebarCollapse',extendTimeline:true,defaults:{duration:.34},effect:(el,c)=>{const tl=gsap.timeline({onComplete:c.onComplete});tl.to(el[0].querySelectorAll('.nb span,.nb span~img,.sb-logo'),{opacity:0,x:-10,duration:.14,stagger:.015,ease:'power1.in'},0).to(el,{width:80,paddingLeft:16,paddingRight:16,duration:c.duration,ease:'power3.inOut'},.04);return tl}});
  gsap.registerEffect({name:'headerIn',effect:(crumb,c)=>{const tl=gsap.timeline();tl.from(crumb,{opacity:0,x:-10,duration:.32,ease:'power2.out',clearProps:'all'});const rest=c.rest?document.querySelectorAll(c.rest):[];if(rest.length)tl.from(rest,{opacity:0,y:8,duration:.36,stagger:.05,ease:'power2.out',clearProps:'all'},.05);return tl},extendTimeline:false});
  gsap.registerEffect({name:'staggerIn',effect:t=>gsap.from(t,{opacity:0,y:14,duration:.42,stagger:.05,ease:'power3.out',clearProps:'all'})});
  gsap.registerEffect({name:'sidebarIn',effect:el=>gsap.from(el[0].querySelectorAll('.sb-toggle'),{opacity:0,duration:.18,clearProps:'all'})});
  gsap.registerEffect({name:'sidebarExpand',defaults:{duration:.4},effect:(el,c)=>{const tl=gsap.timeline();tl.fromTo(el,{width:80,paddingLeft:16,paddingRight:16},{width:296,paddingLeft:24,paddingRight:24,duration:c.duration,ease:'power3.out',clearProps:'width,paddingLeft,paddingRight'},0).from(el[0].querySelectorAll('.nb span,.nb span~img'),{opacity:0,x:-10,duration:.26,stagger:.03,ease:'power2.out',clearProps:'all'},.12).from(el[0].querySelectorAll('.sb-logo'),{opacity:0,duration:.25,clearProps:'all'},.12);return tl}});
}
/* ---------- helpers ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
let uid=100; const nid=p=>p+(++uid);
const LET=i=>String.fromCharCode(65+i);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const SB=n=>`sidebar-assets/${n}.svg`;
const UI=n=>`ui-assets/${n}.svg`;
const IMG=(n,alt='')=>`<img src="${UI(n)}" alt="${alt}">`;
/* ONE pagination for the whole CMS (the Notifications pager, Figma style): 40px outlined chevron buttons, plain page numbers 32px apart.
   pager(current page, page count, ACT name). Placement is the same on every page (css/06-pages.css): centred, at the bottom. */
const pager=(pg,pages,act)=>`<nav class="nf-pgn" aria-label="Pages"><button class="nf-pb" data-act="${act}" data-arg="${pg-1}" ${pg<=1?'disabled':''} aria-label="Previous page"><img src="${UI('nt-chev-left')}" alt=""></button>${Array.from({length:pages},(_,i)=>`<button class="nf-pn ${i+1===pg?'on':''}" data-act="${act}" data-arg="${i+1}" ${i+1===pg?'aria-current="page"':''}>${i+1}</button>`).join('')}<button class="nf-pb" data-act="${act}" data-arg="${pg+1}" ${pg>=pages?'disabled':''} aria-label="Next page"><img src="${UI('nt-chev-right')}" alt=""></button></nav>`;

const TYPES={
  image:{menu:'Image',badge:'Image',kind:'image',noun:'image',accept:'JPG or PNG, up to 20 MB',mime:'image/*'},
  video:{menu:'Video',badge:'Video',kind:'video',noun:'video',accept:'MP4 or MOV, up to 500 MB',mime:'video/*'},
  audio:{menu:'Audio',badge:'Audio',kind:'audio',noun:'audio',accept:'MP3, M4A or WAV, up to 50 MB',mime:'audio/*'},
  picture:{menu:'Picture with hotspots',badge:'Picture hotspot',kind:'image',noun:'image',detail:true,accept:'JPG or PNG, up to 20 MB',mime:'image/*'},
  model:{menu:'3D with hotspots',badge:'3D hotspot',kind:'model',noun:'3D model (GLB/OBJ/FBX)',detail:true,accept:'GLB, OBJ or FBX, up to 100 MB',mime:'.glb,.obj,.fbx'}
};
/* popover row tiles, from IM/Popover/Media Type */
const TYPE_TILE={image:['type-image','#eff6ff'],video:['type-video','#fdf4ff'],audio:['type-audio','#fff7ed'],picture:['type-picture','#eff6ff'],model:['type-3d','#ecfdf5']};
const FONT_SIZES=[8,9,10,11,12,13,14,16,18,20,24,28,32,36,40,48,56,64,72];
const DEFAULT_FC='#0A0D12';

/* ---------- artwork ---------- */
function mapArt(){
  const C={bg:'#4d6a3b',road:'#f1e9d6',tree:'#86ad5e',lab:'#2e3b24',b:['#e3b23c','#c75b39','#f4f1e8','#3d7ea6','#9c6fb6']};
  let seed=11;const r=()=>(seed=(seed*9301+49297)%233280)/233280;
  let s=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="1600" height="900" fill="${C.bg}"/>`;
  for(let i=0;i<150;i++)s+=`<circle cx="${r()*1600|0}" cy="${r()*900|0}" r="${8+r()*11|0}" fill="${C.tree}"/>`;
  [[-50,165,1650,95],[-50,425,1650,470],[-50,705,1650,745],[285,-50,230,950],[640,-50,705,950],[1005,-50,965,950],[1325,-50,1350,950],[230,575,1000,615]]
    .forEach(l=>s+=`<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="${C.road}" stroke-width="30" stroke-linecap="round"/>`);
  const names=['Sultan Mosque','Arab Street','Haji Lane','Malay Heritage Centre','Bussorah Mall','Kandahar Street','Baghdad Street','Muscat Street','Bali Lane','Golden Landmark','Beach Road','Gedung Kuning'];
  [[370,30],[60,235],[400,255],[770,225],[1075,245],[1400,270],[70,515],[410,495],[760,515],[1395,495],[600,775],[1395,770]].forEach(([x,y],i)=>{
    s+=`<rect x="${x}" y="${y}" width="150" height="88" rx="6" fill="${C.b[i%C.b.length]}"/><rect x="${x-14}" y="${y+98}" width="178" height="26" rx="13" fill="${C.road}"/><text x="${x+75}" y="${y+116}" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-size="14" font-weight="800" fill="${C.lab}">${names[i].toUpperCase()}</text>`;
  });
  return s+'</svg>';
}
/* Chinatown is the Figma Base Map (illustration + label layer); Kampong Glam is a drawn stand-in for the Media Library */
const MAPS={chinatown:'<img src="ui-assets/map-base.png" alt=""><img src="ui-assets/map-labels.png" alt="">',kampong:mapArt()};
function art(key){
  if(key==='video')return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="#6d2a1f"/><rect y="200" width="400" height="100" fill="#3f1912"/>${[50,110,170,230,290].map((x,i)=>`<circle cx="${x+20}" cy="${180-(i%2)*10}" r="16" fill="#e0b040"/><rect x="${x+8}" y="${195-(i%2)*10}" width="24" height="50" rx="6" fill="#d0602a"/>`).join('')}<circle cx="200" cy="110" r="30" fill="rgba(255,255,255,.9)"/><path d="M191 95 L191 125 L216 110 Z" fill="#6d2a1f"/></svg>`;
  if(key==='audio')return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="#183c3a"/>${Array.from({length:34},(_,i)=>{const h=20+Math.abs(Math.sin(i*1.7))*100;return `<rect x="${32+i*10}" y="${120-h/2}" width="6" height="${h}" rx="3" fill="#7fd1c7"/>`}).join('')}</svg>`;
  return '';
}
/* image shown for a hotspot's media in the drawer / kiosk */
function mediaSrc(m){if(!m)return null;if(m.kind==='model')return m.thumb||(m.sample==='vase3d'?'ui-assets/artefact-vase.jpg':null);/* 3D: a still preview image (thumb) for the uploader tile and list row */if(m.sample==='temple')return 'ui-assets/artefact-temple.png';if(m.sample==='trishaw')return 'ui-assets/artefact-trishaw.png';if(!m.sample&&m.kind==='image')return m.url;return null}
const SAMPLE_VIDEO='ui-assets/video/vesak-sample.mp4';
function mediaFill(h,{play=false}={}){
  const m=h.media;
  if(!m)return `<div class="ph">${IMG('media-image-40')}</div>`;
  /* 3D: a GLB plays in <model-viewer> (still until you drag to turn it). The demo vase is ui-assets/models/porcelain-vase.glb,
     a 56 KB model made for this prototype (no licence needed). OBJ / FBX uploads can't be previewed in the browser, so they keep the placeholder. */
  if(m.kind==='model'){const glb=m.url&&(/\.glb$/i.test(m.name||'')||m.sample==='vase3d');
    return glb?`<model-viewer class="mv" src="${m.url}" alt="${esc(m.name)}" camera-controls disable-tap disable-pan interaction-prompt="none" shadow-intensity="0.7" exposure="1.05" camera-orbit="30deg 75deg 143%" max-camera-orbit="auto auto 300%" touch-action="pan-y"></model-viewer>`:`<img src="ui-assets/artefact-trishaw.png" alt="">`}
  const src=mediaSrc(m);if(src)return `<img src="${src}" alt="${esc(m.name)}">`;
  if(m.sample==='video')return `<video class="kv" src="${SAMPLE_VIDEO}" ${play?'autoplay':''} muted loop playsinline preload="metadata"></video>`;/* demo clip, ui-assets/video/vesak-sample.mp4 (960x540, from CMS Demo Assets › Clip 1) */
  if(m.sample==='audio')return h.waveform?art('audio'):`<div class="ph audio-cover">${IMG('type-audio')}<span>Audio</span></div>`;
  if(m.kind==='video')return `<video class="kv" src="${m.url}" ${play?'autoplay':''} muted loop playsinline></video>`;
  if(m.kind==='audio')return h.waveform?art('audio'):`<div class="ph audio-cover">${IMG('type-audio')}<span>Audio</span></div>`;

  return `<div class="ph">${IMG('media-image-40')}</div>`;
}

/* ---------- data ---------- */
/* Panel Preview is on unless switched off (older image hotspots stored it off by default) */
function ppOn(h){return !!h&&(h.type==='image'?!!h.panelPreview:h.panelPreview!==false)}
function blankHotspot(type,x,y){return{id:nid('h'),type,x,y,media:null,title:{en:'',zh:''},desc:{en:'',zh:''},details:{en:'',zh:''},fs:{title:12,desc:12,details:12},fc:{title:DEFAULT_FC,desc:DEFAULT_FC,details:DEFAULT_FC},name:'',panelPreview:true,align:'left',autoplay:true,loop:true,waveform:true,zoom:true,detailHs:[],vd:{title:{en:'',zh:''},caption:{en:'',zh:''},fit:'cover',captions:{en:'',zh:''},transcript:{en:'',zh:''},wave:'Bars'}}}
function sampleData(){
  return {
    section:{name:'Chinatown Heritage Trail',title:{en:'Interactive Map',zh:'互动地图'},transition:'Sync',slug:'',slugAuto:true,logo:null,bgImg:null,bgColour:'#0A0D12',lang:'en',desc:'Explore the streets of Chinatown and the stories behind its landmarks.',timeout:true,timeoutSec:60,status:'draft',edited:false,unsaved:false},
    order:['s1','s2'],
    screens:{
      s1:{name:'Screen 1',map:{kind:'sample',variant:'chinatown',name:'chinatown-map.png'},settings:{logo:null,bg:null,screenId:'64',pin:'#3a94a4',timer:60},hotspots:[]},
      s2:{name:'Screen 2',map:null,settings:{logo:null,bg:null,screenId:'65',pin:'#3a94a4'},hotspots:[]}
    }
  };
}
/* positions are the landmark hotspots from the Figma Map Layer */
function sampleHotspots(){
  const h=(id,type,x,y,o)=>Object.assign(blankHotspot(type,x,y),{id},o);
  return [
    h('h1','image',91.4,53.2,{media:{sample:'temple',name:'thian-hock-keng.png',ext:'PNG',kind:'image'},title:{en:'Thian Hock Keng Temple',zh:'天福宫'},
      desc:{en:'One of Singapore’s oldest Hokkien temples, completed in 1842 and dedicated to Mazu, goddess of the sea.',zh:'新加坡最古老的福建庙宇之一，建于1842年，供奉海神妈祖。'},
      details:{en:'Telok Ayer Street, Singapore\nCompleted 1842\nGazetted National Monument, 1973\nBuilt by Singapore’s Hokkien community',zh:'新加坡直落亚逸街\n建于1842年\n1973年列为国家古迹\n由新加坡福建社群兴建'},
      vd:{title:{en:'',zh:''},caption:{en:'The main hall of Thian Hock Keng, restored in 2000 with craftsmen from Quanzhou.',zh:'天福宫正殿，2000年由泉州工匠修复。'},fit:'cover',captions:{en:'',zh:''},transcript:{en:'',zh:''},wave:'Bars'}}),
    h('h2','video',41.7,63,{media:{sample:'video',name:'vesak-procession.mp4',ext:'MP4',kind:'video'},title:{en:'Vesak Day at Buddha Tooth Relic Temple',zh:''},
      desc:{en:'Devotees join the candlelit procession around the temple on Vesak Day.',zh:''}}),
    h('h3','audio',47.3,37,{media:{sample:'audio',name:'temple-bells.m4a',ext:'M4A',kind:'audio'},title:{en:'Bells of Sri Mariamman Temple',zh:'马里安曼兴都庙的钟声'},
      desc:{en:'Listen to the temple bells that call devotees to evening prayer.',zh:'聆听召唤信众晚祷的庙钟声。'},
      vd:{title:{en:'',zh:''},caption:{en:'',zh:''},fit:'cover',captions:{en:'',zh:''},transcript:{en:'Every evening at seven, the temple bells ring three times to call devotees to prayer.',zh:'每晚七点，庙钟敲响三下，召唤信众祈祷。'},wave:'Line'}}),
    h('h4','picture',35,26.9,{media:{sample:'trishaw',name:'trishaw-cart.png',ext:'PNG',kind:'image'},title:{en:"'Kueh tutu' Trishaw Cart",zh:'“嗑嘟嘟”三轮车'},
      desc:{en:'Hawkers pedalled carts like this through Chinatown, selling freshly steamed kueh tutu.',zh:'小贩踩着这样的三轮车穿梭牛车水，叫卖刚蒸好的嗑嘟嘟。'},
      details:{en:'Accession no. 2009-01234\nc. 1960s\nWood, rattan, steel\nGift of the Tan family',zh:''},
      detailHs:[{id:'d1',x:27,y:72,title:{en:'About the wheels',zh:'关于车轮'},body:{en:"Solid rubber wheels let the cart roll smoothly over Chinatown's uneven five-foot ways.",zh:'实心橡胶轮让车子在五脚基上平稳前行。'},align:'left'},
                {id:'d2',x:60,y:47,title:{en:'Hawker trade',zh:'小贩行业'},body:{en:'Itinerant food sellers, such as ‘kueh tutu’ (steamed rice flour cake) hawkers, moved around and sold food in trishaw carts.',zh:''},align:'left'}]}),
    h('h5','model',66.1,42.1,{media:{sample:'vase3d',name:'porcelain-vase.glb',ext:'GLB',kind:'model',url:'ui-assets/models/porcelain-vase.glb',thumb:'ui-assets/artefact-vase.jpg'},detailHs:[{id:'v1',x:47,y:34,title:{en:'Wave pattern',zh:'海浪纹'},body:{en:'Cobalt-blue waves were painted by hand under the glaze before a single high firing.',zh:''},align:'left'},{id:'v2',x:55,y:72,title:{en:'Foot ring',zh:'圈足'},body:{en:'The unglazed foot ring shows the fine white porcelain body underneath.',zh:''},align:'left'}],title:{en:'Blue-and-white Porcelain Vase (3D)',zh:'青花瓷瓶（3D）'},desc:{en:'Turn the vase around to follow the painted wave pattern all the way round.',zh:''}})
  ];
}
let D=sampleData();
const S={panelTab:'list',screen:'s1',tab:'screen',view:'map',zoom:100,mode:null,popover:null,drawer:null,modal:null,l3:null,preview:null,toast:null,sheet:false,sheetTab:'issues',filter:'all',fsOpen:null,sidebar:store.get('imcms-sidebar2',null),justPlaced:null};
let NOTES=store.get('imcms-notes-v1',{status:{},notes:{},free:[]});
const saveNotes=()=>store.set('imcms-notes-v1',NOTES);

const scr=()=>D.screens[S.screen];
const findH=id=>{for(const k of D.order){const h=D.screens[k].hotspots.find(x=>x.id===id);if(h)return h}return null};
const idxOf=id=>scr().hotspots.findIndex(h=>h.id===id);
const hNum=id=>{const i=idxOf(id);return i<0?scr().hotspots.length+1:i+1};
function ensureSamples(){
  const s1=D.screens.s1;if(!s1.map)s1.map={kind:'sample',variant:'chinatown',name:'chinatown-map.png'};
  sampleHotspots().forEach(h=>{if(!findH(h.id)){h.name=h.title.en;s1.hotspots.push(h)}});
}
/* one save model: every Save writes straight to the section; only Publish is separate */
function touch(){if(D.section.status==='live')D.section.edited=true}
function toast(msg,undo){S.toast=msg;S.undo=undo||null;render();clearTimeout(toast.t);toast.t=setTimeout(()=>{S.toast=null;S.undo=null;render()},undo?6000:2800)}
/* sidebar: the curator's choice wins; otherwise it collapses below 1440px so the map canvas keeps a usable width */
const sbCollapsed=()=>S.sidebar?S.sidebar==='collapsed':innerWidth<1440;

/* ---------- dirty state + guards ---------- */
const drawerDirty=()=>{const d=S.drawer;return !!d&&(d.isNew||JSON.stringify(d.draft)!==d.orig)};
const formDirty=()=>{const l=S.l3;return !!(l&&l.form&&(l.form.isNew||JSON.stringify(l.form.draft)!==l.form.orig))};
const l3Dirty=()=>formDirty();
function pendingMsg(level){
  if(level==='form')return formDirty()?'This detail hotspot has changes you haven\'t saved. Save them before you leave?':null;
  if(S.view==='l3'&&l3Dirty())return 'The open detail hotspot has changes you haven\'t saved. Save them before you leave?';
  if(S.drawer){if(S.drawer.isNew)return 'This new hotspot hasn\'t been saved yet. Save it before you leave? If you don\'t, the pin is removed.';if(drawerDirty())return `Hotspot ${hNum(S.drawer.hid)} has changes you haven't saved. Save them before you leave?`}
  return null;
}
/* Hotspot panel edits autosave when you leave the panel (no Save changes? dialog); Cancel is the only way to drop them */
function guard(next,level){autosave();if(S.drawer&&drawerDirty()&&level!=='form'&&!(S.view==='l3'&&l3Dirty())){commitDrawer();toast(`Hotspot ${hNum(S.drawer.hid)} saved.`)}const m=pendingMsg(level);if(!m){next();return}S.modal={kind:'discard',msg:m,next,level};render()}
/* autosave: edits go straight into the section; Publish is the only explicit step */
function autosave(){
  let did=false;
  if(S.l3?.form&&formDirty()){commitForm();const h=findH(S.l3.hid);h.detailHs=clone(S.l3.details);S.l3.orig=JSON.stringify(h.detailHs);touch();did=true}
  /* Picture / 3D Full View fields have no Save button: keep them whenever you leave the page */
  if(S.l3&&JSON.stringify(S.l3.vd)!==S.l3.vdOrig){const h=findH(S.l3.hid);h.vd=clone(S.l3.vd);S.l3.vdOrig=JSON.stringify(h.vd);touch();did=true}
  return did;
}
const saveLabel=()=>'<span class="saved" id="save-state" role="status">✓ All changes saved</span>';
function scheduleSave(){const el=document.getElementById('save-state');if(el){el.textContent='Saving…';el.classList.add('busy')}clearTimeout(scheduleSave.t);scheduleSave.t=setTimeout(()=>{autosave();const e=document.getElementById('save-state');if(e){e.textContent='✓ All changes saved';e.classList.remove('busy')}},500)}

/* ---------- actions ---------- */
function openHotspot(id,force){
  if(S.drawer&&S.drawer.hid===id&&!force){if(S.panelTab!=='edit'){S.panelTab='edit';render()}return}
  const go=()=>{const h=findH(id);S.drawer={hid:id,isNew:false,draft:clone(h),orig:JSON.stringify(h),lang:S.drawer?.lang||'en',err:null};S.panelTab='edit';S.mode=null;S.popover=null;S.fsOpen=null;render()};
  force?go():guard(go);
}
function closeDrawer(){guard(()=>{S.drawer=null;S.fsOpen=null;S.panelTab='list';render()})}
function switchScreen(id){guard(()=>{S.drawer=null;S.panelTab='list';S.mode=null;S.popover=null;S.screen=id;S.tab='screen';S.zoom=100;render()})}
function openL3(hid,sel){
  const h=findH(hid);
  S.view='l3';S.drawer=null;S.mode=null;S.popover=null;
  S.l3={hid,details:clone(h.detailHs),orig:JSON.stringify(h.detailHs),form:null,lang:'en',mode:null,zoom:100,vd:clone(h.vd),vdOrig:JSON.stringify(h.vd)};
  const first=sel&&sel!=='new'?sel:(sel==='new'?null:h.detailHs[0]?.id);
  if(first)selectDetail(first,true);
  render();
}
function selectDetail(id,force){
  const go=()=>{const d=S.l3.details.find(x=>x.id===id);S.l3.form={id,isNew:false,draft:clone(d),orig:JSON.stringify(d)};S.l3.mode=null;render()};
  force?go():guard(go,'form');
}
function commitForm(){const l=S.l3,f=l.form;if(!f)return;if(f.isNew)l.details.push(clone(f.draft));else l.details[l.details.findIndex(x=>x.id===f.id)]=clone(f.draft);f.isNew=false;f.orig=JSON.stringify(f.draft)}
function backToMap(){autosave();const hid=S.l3.hid;S.view='map';S.l3=null;S.tab='screen';openHotspot(hid,true)}
function commitDrawer(){const d=S.drawer,list=scr().hotspots;if(d.isNew)list.push(clone(d.draft));else list[idxOf(d.hid)]=clone(d.draft);d.isNew=false;d.orig=JSON.stringify(d.draft);touch()}
function runPublish(){
  const errs=[],warns=[];
  autosave();
  if(drawerDirty())commitDrawer();
  D.order.forEach(k=>{const s=D.screens[k];
    if(!s.map){errs.push([s.name,'No base map uploaded.']);return}
    if(!s.hotspots.length)warns.push([s.name,'Has a map but no hotspots.']);
    s.hotspots.forEach((h,i)=>{const w=`${s.name}, Hotspot ${i+1}`;
      if(!h.media)errs.push([w,`No ${TYPES[h.type].noun} uploaded.`]);
      if(!h.title.en.trim())errs.push([w,'No English title.']);
      if(h.title.en&&(!h.title.zh.trim()||(h.desc.en&&!h.desc.zh.trim())))warns.push([w,'Chinese version is incomplete. The kiosk will show English in 中文 mode.']);
      if(TYPES[h.type].detail&&!h.detailHs.length)warns.push([w,`${TYPES[h.type].badge} has no detail hotspots, so "View Details" has nothing to show.`]);
    });
  });
  S.modal={kind:'publish',errs,warns};render();
}
function addScreen(){if(D.order.length>=MAX_SCREENS){toast(`A section can have up to ${MAX_SCREENS} screens.`);return}guard(()=>{const n=D.order.length+1;const id='s'+(++uid);D.screens[id]={name:nextScreenName(D.order.map(k=>D.screens[k].name)),map:null,settings:{logo:null,bg:null,screenId:String(63+n),pin:'#3a94a4'},hotspots:[]};D.order.push(id);touch();S.drawer=null;S.screen=id;S.tab='screen';render()})}
/* keep a new pin from covering an existing one: nudge it out to one pin-width away (canvas is 1070×602) */
const PIN_GAP=34;
function clearSpot(x,y){
  const hs=scr().hotspots;let moved=null;
  for(let pass=0;pass<4;pass++){let hit=false;
    hs.forEach((h,i)=>{const dx=(x-h.x)*10.7,dy=(y-h.y)*6.02,dist=Math.hypot(dx,dy);if(dist<PIN_GAP){const a=dist<1?0:Math.atan2(dy,dx);x=+clamp(h.x+Math.cos(a)*PIN_GAP/10.7,1,99).toFixed(1);y=+clamp(h.y+Math.sin(a)*PIN_GAP/6.02,1,99).toFixed(1);moved=i+1;hit=true}});
    if(!hit)break}
  return {x,y,moved};
}
/* keep the page and the panel where they were when going in and out of the View Details editor */
let vdPos={win:0,me:0};
function vdRestore(){const m=document.querySelector('.me-scroll');if(m)m.scrollTop=vdPos.me}/* page scroll is held by the side-panel scroll lock (js/26) */
function startPlacementAt(x,y){const c=clearSpot(x,y);x=c.x;y=c.y;if(c.moved)toast(`Moved slightly so it doesn't cover Hotspot ${c.moved}.`);S.popover={x,y};S.mode='place';render();setTimeout(()=>document.querySelector('.pop button')?.focus({preventScroll:true}),20)}
function applyMap(pick){scr().map=pick;S.modal=null;touch();toast('Base map updated.')}

function goTo(where){
  S.sheet=false;S.modal=null;S.preview=null;S.drawer=null;S.mode=null;S.popover=null;S.view='map';S.l3=null;S.tab='screen';S.screen='s1';
  const [k,a]=where.split(':');
  if(['drawer','l3','publish','preview','upload','map','kiosk'].includes(k))ensureSamples();
  if(k==='drawer')openHotspot(a,true);
  else if(k==='l3')openL3(a);
  else if(k==='place'){S.mode='place';render()}
  else if(k==='publish')runPublish();
  else if(k==='upload'){S.modal={kind:'upload',pick:null};render()}
  else if(k==='settings'){S.modal={kind:'settings',draft:clone(scr().settings)};render()}
  else if(k==='empty'){S.screen=D.order.find(id=>!D.screens[id].map)||'s2';render()}
  else if(k==='preview'){openPreview({lang:'zh',open:'h2'})}
  else if(k==='kiosk'){openPreview({open:a||'h1'})}
  else render();
}

/* ---------- visitor preview ---------- */
function openPreview(o={}){S.preview=Object.assign({lang:'en',open:null,layer:null,dsel:null,pan:{x:0,y:0},langOpen:false},o);armIdle();render()}
/* session timer (Screen settings › Session timer): no touch for N sec → Session Timeout screen with a 10s countdown → reset */
const TIMER_OPTS=[[0,'Off'],[5,'5 sec'],[10,'10 sec'],[30,'30 sec'],[60,'1 min'],[120,'2 min'],[300,'5 min']];
let TIMEOUT_COUNT=10;/* set from the screen's Countdown setting each time a countdown starts (toCountOf, js/24) */
const timerLabel=()=>{const t=curSettings().timer??60;return TIMER_OPTS.find(o=>o[0]===t)?.[1]||`${t} sec`};
function armIdle(){clearTimeout(armIdle.t);const sec=curSettings().timer??60;if(!S.preview||!sec||S.preview.timeout!=null)return;armIdle.t=setTimeout(()=>{if(S.preview&&S.preview.touched)startTimeout();else armIdle()},sec*1000)}
function startTimeout(){if(!S.preview)return;TIMEOUT_COUNT=toCountOf(curSettings());S.preview.timeout=TIMEOUT_COUNT;S.preview.langOpen=false;render();clearInterval(startTimeout.t);startTimeout.t=setInterval(()=>{if(!S.preview||S.preview.timeout==null){clearInterval(startTimeout.t);return}S.preview.timeout--;if(S.preview.timeout<=0){endSession();return}const n=document.getElementById('kto-n');if(n)n.textContent=S.preview.timeout;const r=document.getElementById('kto-ring');if(r)r.style.setProperty('--p',S.preview.timeout/TIMEOUT_COUNT)},1000)}
function endSession(){clearInterval(startTimeout.t);const p=S.preview;if(!p)return;Object.assign(p,{open:null,layer:null,dsel:null,pan:{x:0,y:0},langOpen:false,lang:'en',timeout:null,touched:false,mdIdx:0,mdStarted:S.sec==='md'&&!MD.items.some(isLand)});render();toast(S.sec==='md'?'Session ended. The kiosk went back to the landing screen.':'Session ended. The kiosk reset to the map for the next visitor.');armIdle();if(S.sec==='md')mdTick()}
function kTimeout(lang,n){const zh=lang==='zh';return `<div class="kto" role="alertdialog" aria-label="Session timeout"><div class="kto-d">
  <p class="kto-t">${zh?'会话即将结束':'SESSION TIMEOUT IN'}</p>
  <div class="kto-ring" id="kto-ring" style="--p:${n/TIMEOUT_COUNT}"><span id="kto-n">${n}</span></div>
  <p class="kto-q">${zh?'您想继续浏览吗？':'Would you like to continue the session?'}</p>
  <div class="kto-b"><button data-act="toYes">${zh?'是':'YES'}</button><button data-act="toNo">${zh?'否':'NO'}</button></div></div></div>`}

const ACT={
  noop(){},
  toggleSidebar(){const collapsing=!sbCollapsed(),flip=()=>{S.sidebar=collapsing?'collapsed':'expanded';store.set('imcms-sidebar2',S.sidebar);render()};
    if(!window.gsap||matchMedia('(prefers-reduced-motion: reduce)').matches){flip();return}
    if(collapsing)gsap.effects.sidebarCollapse(document.querySelector('.side'),{onComplete:()=>{flip();gsap.effects.sidebarIn(document.querySelector('.side'))}});
    else{flip();gsap.effects.sidebarExpand(document.querySelector('.side'))}},
  undo(){const f=S.undo;S.undo=null;S.toast=null;clearTimeout(toast.t);if(f)f();render()},
  nav(a){toast(`${a} isn't part of this prototype.`)},
  publish(){runPublish()},
  tab(a){if(a==='details')guard(()=>{S.drawer=null;S.mode=null;S.popover=null;S.tab='details';render()});else switchScreen(a)},
  addScreen,
  openUpload(){S.modal={kind:'upload',pick:null};render()},
  openSettings(){S.modal={kind:S.sec==='md'?'mdCustomise':'settings',draft:clone(curSettings())};render()},
  zoom(a){S.zoom=clamp(S.zoom+(+a),50,200);render()},
  addHotspot(){
    if(!scr().map){ACT.openUpload();return}
    if(S.mode==='place'){S.mode=null;S.popover=null;render();return}
    guard(()=>{S.drawer=null;S.mode='place';S.popover=null;render()});
  },
  stageClick(_,el,e){
    if(e.target.closest('.pin,.pop,.lang-dd'))return;
    if(S.mode!=='place')return;/* not placing: the canvas is free to interact with */
    const r=el.getBoundingClientRect();
    const x=+clamp((e.clientX-r.left)/r.width*100,1,99).toFixed(1),y=+clamp((e.clientY-r.top)/r.height*100,1,99).toFixed(1);
    if(drawerDirty()){guard(()=>{S.drawer=null;startPlacementAt(x,y)});return}
    startPlacementAt(x,y);
  },
  pickType(t){
    const {x,y}=S.popover;const h=blankHotspot(t,x,y);
    S.drawer={hid:h.id,isNew:true,draft:h,orig:JSON.stringify(h),lang:'en',err:null};S.panelTab='edit';
    S.mode=null;S.popover=null;S.justPlaced=h.id;render();
    setTimeout(()=>{document.getElementById('f-title')?.focus({preventScroll:true});S.justPlaced=null},300);
  },
  cancelPlace(){S.mode=null;S.popover=null;render()},
  openHotspot(id){openHotspot(id)},
  closeDrawer,
  panelTab(t){if(t==='edit'&&!S.drawer)return;if(t==='list'&&drawerDirty()){guard(()=>{S.drawer=null;S.panelTab='list';render()});return}S.panelTab=t;S.fsOpen=null;render()},
  cancelEdit(){const d=S.drawer;if(!d)return;if(d.isNew){S.drawer=null}else{d.draft=JSON.parse(d.orig)}S.panelTab='list';S.fsOpen=null;render()},
  lang(l){S.drawer.lang=l;render()},
  /* Figma footer (MDEX CMS 9314:69094): Cancel drops unsaved edits and returns to the Hotspot List; Save keeps you in the editor */
  hsCancel(){S.drawer=null;S.fsOpen=null;S.panelTab='list';render()},
  hsBack(){const d=S.drawer;if(!d)return;if(d.isNew||drawerDirty())ACT.saveDrawer();S.drawer=null;S.fsOpen=null;S.panelTab='list';render()},
  saveDrawer(){commitDrawer();toast(`Hotspot ${hNum(S.drawer.hid)} saved.${D.section.status==='live'?' Publish to update the kiosk.':''}`);render()},
  /* View Details editor (full-screen preview content) */
  openVD(){const d=S.drawer;if(!d)return;if(TYPES[d.draft.type].detail){ACT.toL3(d.draft.detailHs[0]?.id||'new');return}S.vd={snap:JSON.stringify(d.draft),lang:d.lang};vdPos={win:scrollY,me:document.querySelector('.me-scroll')?.scrollTop||0};S.view='vd';render();scrollTo(0,vdPos.win)},
  vdLang(l){S.vd.lang=l;render()},
  vdFit(f){S.drawer.draft.vd.fit=f;render()},
  vdWave(w){S.drawer.draft.vd.wave=w;render()},
  vdCancel(){S.drawer.draft=JSON.parse(S.vd.snap);S.vd=null;S.view='map';render();vdRestore()},
  vdSave(){commitDrawer();S.vd=null;S.view='map';toast(`Hotspot ${hNum(S.drawer.hid)} saved, including its View Details screen.`);render();vdRestore()},
  vdBack(){S.vd=null;S.view='map';render();vdRestore()},
  typeMenu(){const d=S.drawer;if(!d)return;d.typeOpen=!d.typeOpen;render();if(d.typeOpen)setTimeout(()=>document.querySelector('.type-menu button.on')?.focus({preventScroll:true}),20)},
  setType(k){const d=S.drawer;if(!d)return;d.typeOpen=false;if(d.draft.type!==k){d.draft.type=k;const T=TYPES[k];if(d.draft.media&&d.draft.media.kind!==T.kind){d.err=`${d.draft.media.name} can't be used as ${T.badge}. Upload a ${T.noun} file instead.`;d.draft.media=null}else d.err=null}render();document.querySelector('.type-pill')?.focus({preventScroll:true})},
  removeMedia(){S.drawer.draft.media=null;S.drawer.err=null;render()},
  pickMedia(){document.getElementById('f-media')?.click()},
  align(a){S.drawer.draft.align=a;render()},
  fsToggle(k){S.fsOpen=S.fsOpen===k?null:k;render()},
  fsPick(arg){const [k,v]=arg.split('|');curDraft().fs[k]=+v;S.fsOpen=null;render()},
  txPick(arg){const [k,p,v]=arg.split('|'),d=curDraft();d.tx||(d.tx={});const keys=p==='a'&&S.sec==='md'?['title','desc','details']:[k];keys.forEach(kk=>d.tx[kk]={...tx(d,kk),[p]:v});S.fsOpen=null;render()},
  txMore(k){S.txMore=S.txMore===k?null:k;S.fsOpen=null;render()},
  askDelete(){S.modal={kind:'delete'};render()},
  confirmDelete(){const d=S.drawer,n=hNum(d.hid),sid=S.screen;let removed=null,at=-1;if(!d.isNew){at=idxOf(d.hid);removed=scr().hotspots.splice(at,1)[0];touch()}S.drawer=null;S.panelTab='list';S.modal=null;toast(`Hotspot ${n} deleted.`,removed?()=>{D.screens[sid].hotspots.splice(at,0,removed)}:null)},
  toL3(sel){const d=S.drawer;if(d.isNew||drawerDirty())commitDrawer();/* autosave: no "Save this artefact first?" dialog */openL3(d.hid,sel)},
  saveAndL3(){const sel=S.modal.sel;S.modal=null;commitDrawer();openL3(S.drawer.hid,sel)},
  treeDetail(arg){const [hid,did]=arg.split('|');guard(()=>{S.drawer=null;openL3(hid,did)})},
  scenePin(id){if(S.drawer?.hid===id)return;openHotspot(id)},
  /* modals */
  closeModal(){S.modal=null;render()},
  delScreen(key){const [t,a]=key.split(':'),name=GAL[t]?GAL[t].screens[+a]?.name:t==='md'?MD.screens[+a]?.name:D.screens[a]?.name;if(!name)return;S.modal={kind:'delScreen',key,name};render()},
  delScreenYes(){const {key,name}=S.modal,[t,a]=key.split(':');S.modal=null;
    if(GAL[t]){const g=GAL[t],i=+a;if(g.screens.length<2)return;g.screens.splice(i,1);if(g.cur>=i&&g.cur>0)g.cur--;galTouch(t)}
    else if(t==='md'){const i=+a;if(MD.screens.length<2)return;MD.screens.splice(i,1);if(MD.cur>=i&&MD.cur>0)MD.cur--;Object.assign(S.md,{tab:'list',draft:null,sel:null,idx:0,adding:false});mdTouch()}
    else{if(D.order.length<2)return;D.order=D.order.filter(x=>x!==a);delete D.screens[a];if(S.screen===a)S.screen=D.order[0]}
    toast(`${name} deleted.`);render()},
  saveAndGo(){const m=S.modal;S.modal=null;if(m.level==='md'){ACT.mdSave();S.md.draft=null;S.md.tab='list';m.next();return}if(m.level==='form'||(S.view==='l3'&&l3Dirty())){ACT.l3SaveHotspot(true);if(m.level==='form')S.l3.form=null}else if(S.drawer){commitDrawer();S.drawer=null}toast('Changes saved.');m.next()},
  discardYes(){const m=S.modal;S.modal=null;if(m.level==='md'){S.md.draft=null;S.md.tab='list';m.next();return}if(m.level==='form'){S.l3.form=null}else{S.drawer=null}m.next()},
  pickFile(id){document.getElementById(id)?.click()},
  library(){S.modal={kind:'library',pick:S.modal.pick};render()},
  libPick(v){S.modal.pick={kind:'sample',variant:v,name:v==='kampong'?'kampong-glam-map.png':'chinatown-map.png'};render()},
  libDone(){S.modal={kind:'upload',pick:S.modal.pick};render()},
  uploadDone(){const pick=S.modal.pick;if(!pick)return;if(scr().map&&scr().hotspots.length){S.modal={kind:'replace',pick};render();return}applyMap(pick)},
  replaceYes(){applyMap(S.modal.pick);S.checkPins=true;render()},
  checkPinsDone(){S.checkPins=false;toast('Pins checked.');render()},
  exhLogo(){toast('The logo is managed in Exhibition settings (not part of this prototype).')},
  hideBanner(){S.locBannerHidden=true;render()},
  saveSettings(){if(S.sec==='md')MD.settings=S.modal.draft;else scr().settings=S.modal.draft;S.modal=null;touch();toast('Screen settings saved.')},
  doPublish(){D.section.status='live';D.section.edited=false;S.modal=null;toast('Section published. It is now live on the kiosk.')},
  saveAndPublish(){if(S.drawer&&drawerDirty())commitDrawer();S.modal=null;runPublish()},
  /* L3 */
  l3Add(){if(S.l3.mode==='place'){S.l3.mode=null;render();return}guard(()=>{S.l3.form=null;S.l3.mode='place';render()},'form')},
  l3StageClick(_,el,e){
    if(e.target.closest('.imk:not(.ghost),.icard'))return;
    if(!S.l3.mode)return;/* only after Add detail hotspot */
    const r=el.getBoundingClientRect();
    const d={id:nid('d'),x:+clamp((e.clientX-r.left)/r.width*100,2,98).toFixed(1),y:+clamp((e.clientY-r.top)/r.height*100,2,98).toFixed(1),title:{en:'',zh:''},body:{en:'',zh:''},align:'left'};
    S.l3.form={id:d.id,isNew:true,draft:d,orig:JSON.stringify(d)};S.l3.mode=null;S.justPlaced=d.id;render();
    setTimeout(()=>{document.getElementById('l3-title')?.focus({preventScroll:true});S.justPlaced=null},300);
  },
  l3Select(id){if(S.l3.form?.id===id)return;selectDetail(id)},
  l3Lang(l){S.l3.lang=l;render()},
  l3Align(a){S.l3.form.draft.align=a;render()},
  l3SaveHotspot(quiet){commitForm();const h=findH(S.l3.hid);h.detailHs=clone(S.l3.details);S.l3.orig=JSON.stringify(h.detailHs);touch();if(quiet===true)return;toast('Detail hotspot saved.');render()},
  l3CloseForm(){autosave();S.l3.form=null;render()},
  l3Delete(){S.modal={kind:'deleteDetail'};render()},
  l3DeleteYes(){const f=S.l3.form,h=findH(S.l3.hid);S.l3.details=S.l3.details.filter(x=>x.id!==f.id);h.detailHs=clone(S.l3.details);S.l3.orig=JSON.stringify(h.detailHs);S.l3.form=null;S.modal=null;touch();toast('Detail hotspot deleted.')},
  l3Zoom(a){S.l3.zoom=clamp((S.l3.zoom||100)+(+a),50,200);render()},
  l3Replace(){toast(`The ${findH(S.l3.hid).type==='model'?'3D model':'image'} is set in the artefact editor (Level 2). Use Back to map to change it.`)},
  l3vdFit(f){S.l3.vd.fit=f;render()},
  l3vdSave(){const h=findH(S.l3.hid);h.vd=clone(S.l3.vd);S.l3.vdOrig=JSON.stringify(h.vd);touch();toast('Hotspot details saved.');render()},
  l3vdCancel(){S.l3.vd=JSON.parse(S.l3.vdOrig);render()},
  /* Picture / 3D Full View: going back keeps the edits (same as the Image / Video / Audio Full View) */
  l3vdBack(){S.klOpen=null;backToMap()},/* backToMap → autosave keeps the edits */
  l3ToList(){S.klOpen=null;backToMap();S.panelTab='list';S.drawer=null;render()},
  backToMap,
  /* preview */
  openPreview(){openPreview(S.drawer?{open:S.drawer.isNew?null:S.drawer.hid,lang:S.drawer.lang}:{})},
  closePreview(){S.preview=null;clearTimeout(armIdle.t);clearInterval(startTimeout.t);clearTimeout(mdTick.t);render()},
  toYes(){clearInterval(startTimeout.t);S.preview.timeout=null;S.preview.touched=true;render();armIdle();if(S.sec==='md')mdTick()},
  toNo(){endSession()},
  testTimeout(){if(S.preview){S.preview.touched=true;clearTimeout(armIdle.t);startTimeout()}},
  pvLangMenu(){S.preview.langOpen=!S.preview.langOpen;render()},
  pvLang(l){S.preview.lang=l;S.preview.langOpen=false;render()},
  pvOpen(id){const p=S.preview;p.open=id;p.layer=null;p.dsel=null;p.pan={x:0,y:0};render()},
  pvClose(){const p=S.preview;p.open=null;p.layer=null;p.pan={x:0,y:0};render()},
  pvDetail(){S.preview.layer='detail';S.preview.dsel=null;render()},
  pvBack(){S.preview.layer=null;render()},
  pvDsel(id){S.preview.dsel=S.preview.dsel===id?null:id;render()},
  /* issues sheet */
  sheet(){S.sheet=!S.sheet;render()},
  sheetTab(t){S.sheetTab=t==='meet'?'meet':'issues';render()},
  goTo(a){goTo(a)},
  st(arg){const [id,v]=arg.split('|');NOTES.status[id]=v;saveNotes();render()},
  filter(f){S.filter=f;render()},
  addNote(){const el=document.getElementById('free-note');const t=el.value.trim();if(!t)return;NOTES.free.unshift({ctx:ctxLabel(),text:t,ts:Date.now()});saveNotes();render()},
  delNote(i){NOTES.free.splice(+i,1);saveNotes();render()},
  copyNotes(){const txt=notesText();const fail=()=>{S.modal={kind:'copy',text:txt};render()};try{navigator.clipboard.writeText(txt).then(()=>toast('Notes copied.'),fail)}catch(e){fail()}},
  loadSamples(){guard(()=>{S.drawer=null;S.mode=null;S.popover=null;S.tab='screen';S.screen='s1';S.view='map';S.l3=null;ensureSamples();render();toast('Loaded 5 sample hotspots on Screen 1.')})},
  resetDemo(){S.modal={kind:'reset'};render()},
  /* full reset: drop everything populated in this session (exhibitions, sections, screens, media, hotspots, dismissed tips),
     then reload in the same Preview mode, so a first-time user starts from the empty state again. Notes and action items are kept. */
  resetYes(){['as-tip-screens','mdex-tip-ax-lang','mdex-xt-hidden'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});try{sessionStorage.setItem('mdex-reset-toast','1')}catch(e){}
    S.modal=null;render();setTimeout(()=>location.reload(),50)}
};

/* ---------- notes ---------- */
function ctxLabel(){
  if(S.preview)return 'Visitor preview';
  if(S.view==='l3'){const h=findH(S.l3.hid);return `Detail hotspots, ${h?.title.en||'Untitled'}`}
  if(S.tab==='details')return 'Section Details tab';
  let c=scr().name;
  if(S.drawer)c+=`, Map setup (Hotspot ${hNum(S.drawer.hid)}, ${TYPES[S.drawer.draft.type].badge})`;
  else if(S.mode)c+=', placing a hotspot';
  else c+=scr().map?', map':', empty, no map';
  return c;
}
function notesText(){
  const lines=['Interactive Map CMS, logic review',''];
  [...new Set(ISSUES.map(i=>i.g))].forEach(g=>{lines.push('## '+g);ISSUES.filter(i=>i.g===g).forEach(i=>{const st=NOTES.status[i.id]||(i.res?'ok':'open');lines.push(`- [${st==='fix'?'NEEDS FIX':st==='ok'?'OK AS IS':'OPEN'}] ${i.t}`);if(NOTES.notes[i.id])lines.push(`  Note: ${NOTES.notes[i.id]}`)});lines.push('')});
  if(NOTES.free.length){lines.push('## My notes');NOTES.free.forEach(n=>lines.push(`- (${n.ctx}) ${n.text}`))}
  return lines.join('\n');
}

/* ---------- Curator's review (MDEX-curator persona) ---------- */
const REVIEW={
  verdict:'2-second test: PASS. The map and the hotspot panel make the next step obvious.',
  works:['Click map → pick a media type → edit in the side panel: the same tile → panel pattern curators use for media.','Hotspots / Edit hotspot tabs keep the list one click away; tapping a pin or a row opens it.','The canvas shows the visitor drawer while editing, and the View Details editor previews the full-screen view.','One Save / Cancel per editor, and Publish Section is the only other action.'],
  trips:[
    ['Fixed: wrong file types','Each upload area now names the files it takes, and the picker only offers those.','drawer:h2'],
    ['Fixed: stranded pins after a new map','Replacing the map asks the curator to check every pin before carrying on.','upload'],
    ['Fixed: pins on top of pins','A new pin dropped on another is nudged clear, with a toast.','map'],
    ['Fixed: Voice note with no visual','With the waveform off, the drawer now shows an audio cover, so it is never empty.','drawer:h3'],
    ['Fixed: page title matches the sidebar','The header breadcrumb now reads Exhibitions › exhibition › section, matching the highlighted sidebar item.','map'],
    ['Decided: 3D detail hotspots','Each detail hotspot is saved with the view it was placed from; tapping it turns the model back to that view.','l3:h5']
  ],
  fix:['Nothing left to fix from this review. Re-run the review after the next round of changes.']
};

/* ---------- logic issues ---------- */
const ISSUES=[
{id:'icons-remaining',g:'Component sheet',t:'Finish the icon library (956 of 1,093 icons still to add)',b:'Do after 4 p.m., once the critical edits are done. Only 137 icons from the Figma Icon set (node 606:1276) are in ui-assets/icons; the other 956 failed because each Figma read is capped at 48KB. Pick one: (1) fill them from the open-source mynaui 0.2.8 pack (fast, nearly free; a few icons such as bell-slash and center-focus differ slightly, so re-copy any icon from Figma when it is used), or (2) re-export from Figma in about 16 smaller batches (exact, but roughly 600k+ tokens). The 4 custom icons (3D-cube, transition, landing, second dots-vertical) always come from Figma.'},
{id:'save-levels',g:'Saving & navigation',t:'Save / Cancel in the panel, then Publish',b:'Matches the IM/Panel/Side Panel component: a fixed Cancel / Save footer under a scrolling form. Save is greyed out until something changes; Cancel reverts and returns to the Hotspots tab. Publish Section asks to save any open edits first. Detail hotspots on L3 still save as you type. Earlier steps: the drawer Save and L3 Save hotspot write straight to the section; Save changes and Save Section are gone, and Publish Section sits where they were. Screen settings, map uploads, Section Details and pin drags save as you make them. Update the Figma frames to match if this holds up.',go:'drawer:h4',assumed:true},
{id:'header-swap',g:'Saving & navigation',t:'The page header changes when the drawer opens (changed)',b:'Changed in the prototype: the section header and screen tabs stay, and the right panel has Hotspots / Edit artefact tabs instead of a ‹ Hotspots back link. Figma had: opening a hotspot replaces the section header (Draft badge, Publish/Save Section, screen tabs) with "Map setup", Preview and Publish Section. The curator can no longer see which screen they are on.',go:'drawer:h4'},
{id:'unsaved-guard',g:'Saving & navigation',t:'Switching hotspots mid-edit',b:'With autosave there is nothing to lose: clicking another hotspot, a tab or ✕ keeps your edits. No discard prompts.',go:'drawer:h4',assumed:true},
{id:'new-unsaved',g:'Saving & navigation',t:'New pins are kept straight away',b:'Picking a media type creates the hotspot and saves it, even before it has a title. Empty hotspots show as "Untitled hotspot" and Publish flags them; Delete has Undo.',go:'place',assumed:true},
{id:'delete-trigger',g:'Saving & navigation',t:'Deleting a hotspot',b:'A bin icon sits next to the hotspot name in the Side Panel header (Show delete property in Figma). It opens the "Delete this artefact?" dialog, and the toast offers Undo.',go:'drawer:h4'},
{id:'publish-rules',g:'Saving & navigation',t:'What blocks Publish?',b:'Here, a missing base map, media or English title blocks publishing; an empty Chinese version or a picture/3D hotspot without detail hotspots is a warning.',go:'publish',assumed:true},
{id:'live-edit',g:'Saving & navigation',t:'What does editing a Live section do?',b:'After publishing, does the badge stay Live while edits are pending? Here the badge stays Live, with no extra pill in the header.',go:'publish',assumed:true},
{id:'type-locked',g:'Hotspot types & media',t:'Changing the media type after creation',b:'The media type pill on the Localisation row is now a dropdown. Switching to a type that can\'t use the current file clears the file and asks for a new one; detail hotspots are kept in case you switch back.',go:'drawer:h1',assumed:true},
{id:'accept-types',g:'Hotspot types & media',t:'Each upload area names the files it takes (fixed)',b:'The dropzone now says what each type accepts: Image and Picture take JPG or PNG, Video takes MP4 or MOV, Audio takes MP3, M4A or WAV, 3D takes GLB, GLTF or USDZ. The file picker only offers those types. File size limits are placeholders; confirm them with the kiosk team.',go:'drawer:h2',assumed:true},
{id:'panel-preview',g:'Hotspot types & media',t:'Panel Preview switch vs the canvas preview',b:'In the Figma L2 frames the canvas shows the visitor drawer while the Panel Preview switch is off, and the switch only exists on Image. Here the preview shows for every type; on Image the switch hides it.',go:'drawer:h1',assumed:true},
{id:'font-colour',g:'Hotspot types & media',t:'Default font colour is unreadable on the kiosk drawer',b:'Font colour defaults to #0A0D12, but the visitor drawer is dark teal. Here the default is treated as "theme colour" (white); any other colour is applied as chosen.',go:'kiosk:h1',assumed:true},
{id:'view-details',g:'Hotspot types & media',t:'Editing the View Details screen',b:'The Edit hotspot panel now has an "Edit View Details screen" row (IM/Row/View Details Entry). Image: caption and fit. Video: subtitles and playback. Audio: transcript and waveform style. Picture and 3D go to the detail hotspot editor. Each has a live full-screen preview, and the kiosk uses the same screen.',go:'drawer:h3',assumed:true},
{id:'voice-visual',g:'Hotspot types & media',t:'What does a Voice note panel show?',b:'Voice note has a "Show waveform" switch but no cover image. With the waveform off, the visitor drawer has no visual at all.',go:'drawer:h3'},
{id:'loc-fallback',g:'Localisation',t:'What if the Chinese version is left empty?',b:'Here the kiosk falls back to English and labels it. The preview opens on Hotspot 2, which has no Chinese text.',go:'preview',assumed:true},
{id:'loc-scope',g:'Localisation',t:'Which fields are localised?',b:'The banner names Title and Description. Here Additional Details is localised too, and text styling is shared by both languages.',go:'drawer:h4',assumed:true},
{id:'map-replace',g:'Map & screens',t:'Replacing the base map: check your pins (fixed)',b:'Replace now warns first ("Replace and check pins"), then every pin glows and a bar asks the curator to drag any pin that no longer sits on its landmark, until they tap Done checking. Pick the Kampong Glam map to try it.',go:'upload',assumed:true},
{id:'settings-scope',g:'Map & screens',t:'Screen settings apply to one screen (copy fixed)',b:'The modal now says the settings apply to this screen only (e.g. Screen 1), and that every hotspot on it shares the pin colour. Confirm whether logo and background should be per screen or per section.',go:'settings',assumed:true},
{id:'overlap',g:'Map & screens',t:'Pins no longer land on top of each other (fixed)',b:'A new pin dropped on or next to an existing one is nudged one pin-width away, and a toast says which pin it avoided. Dragging a pin can still overlap. Moving and deleting offer Undo.',go:'map',assumed:true},
{id:'empty-screen',g:'Map & screens',t:'Empty screens and the ＋ tab',b:'What does a screen with no map show on the kiosk? Can screens be renamed, reordered or deleted?',go:'empty'},
{id:'l3-before-save',g:'Detail hotspots (L3)',t:'Adding detail hotspots before the artefact is saved',b:'Here it asks to save first. Place a new Picture hotspot to try it.',go:'place',assumed:true},
{id:'l3-save',g:'Detail hotspots (L3)',t:'L3 now has one Save',b:'Figma\'s L3 had Save hotspot, Save changes and Back to map. With the merged model, Save hotspot writes to the artefact straight away and the header offers Back to map and Publish Section. Back to map still asks before dropping an unsaved form.',go:'l3:h4',assumed:true},
{id:'l3-3d',g:'Detail hotspots (L3)',t:'Placing hotspots on a 3D model',b:'A flat 2D position won\'t stay on the right part of a model the visitor can rotate.',go:'l3:h5'},
{id:'names',g:'Naming & consistency',t:'Type names change from screen to screen',b:'Figma\'s menu says Audio but the chip says Voice note. Unified to Audio here; update the Figma chip to match.',go:'place',assumed:true},
{id:'page-title',g:'Naming & consistency',t:'Page title says Layout Templates while you\'re in Exhibitions',b:'The sidebar highlights Exhibitions, but the page title and breadcrumb read Layout Templates.',go:'map'},
{id:'letters',g:'Naming & consistency',t:'Detail hotspot markers carry their letter (fixed)',b:'Each marker on the media now shows the same letter (A, B…) as the list in the panel, so a curator can match them without clicking each one.',go:'l3:h4',assumed:true},
{id:'counter',g:'Naming & consistency',t:'Both counters read 84 / 300',b:'Description and Additional Details both show 84 / 300 in Figma. Here each field counts itself.',go:'drawer:h4'}
];
const ISSUE_RES={"save-levels": "Kept: one Cancel / Save per panel; Publish asks to save an open edit first.", "header-swap": "Kept the change: section header and screen tabs stay; the side panel switches with a breadcrumb.", "unsaved-guard": "Kept: autosave keeps edits when switching hotspots, so no discard prompts are needed.", "new-unsaved": "Kept: new pins save at once as \"Untitled hotspot\", Publish flags them, Delete has Undo.", "delete-trigger": "Kept: bin icon by the hotspot name, confirm dialog, Undo in the toast.", "publish-rules": "Agreed: missing map, media or English title blocks; empty Chinese or no detail hotspots warns.", "live-edit": "Agreed: a Live section keeps its Live badge while you edit. The header never shows an extra unpublished changes pill.", "type-locked": "Kept: the type pill is a dropdown; incompatible files are cleared, detail hotspots kept.", "accept-types": "Fixed earlier: every dropzone names its file types and the picker filters to them.", "panel-preview": "Kept: the canvas preview shows for every type; only Image has the Panel Preview switch.", "font-colour": "Kept: the default colour renders as the theme colour (white) on the dark drawer.", "view-details": "Kept: \"Edit View Details screen\" row per type, as built.", "voice-visual": "Fixed: with the waveform off, the drawer and canvas show an audio cover instead of a blank.", "loc-fallback": "Agreed: an empty Chinese field falls back to English on the kiosk and is labelled.", "loc-scope": "Agreed: Title, Description and Additional Details are localised; styling is shared.", "map-replace": "Fixed earlier: replacing the map asks the curator to check every pin.", "settings-scope": "Agreed: screen settings apply per screen; the modal names the screen.", "overlap": "Fixed earlier: new pins are nudged clear of existing ones, with Undo.", "empty-screen": "Agreed: a screen without a map shows the upload prompt; screens can be renamed (double-click) and deleted (hover ✕).", "l3-before-save": "Kept: placing detail hotspots asks to save the artefact first.", "l3-save": "Kept: one Save writes straight to the artefact; Back to map asks before dropping an unsaved one.", "l3-3d": "Decided: each 3D detail hotspot stores the view it was placed from; tapping it turns the model to that view. Shown as a note in the L3 editor.", "names": "Fixed: \"Audio\" used everywhere; the Figma chip should be renamed to match.", "page-title": "Fixed: the header breadcrumb now names the exhibition and section, matching the sidebar.", "letters": "Fixed earlier: markers carry the same letter as the panel list.", "counter": "Fixed: each field counts its own characters."};
ISSUES.forEach(i=>{if(ISSUE_RES[i.id]){i.res=ISSUE_RES[i.id];i.b=i.b+' Resolution: '+i.res}});
if(!store.get('imcms-resolved-v1',false)){ISSUES.forEach(i=>{if(i.res)NOTES.status[i.id]='ok'});try{localStorage.setItem('imcms-notes-v1',JSON.stringify(NOTES))}catch(e){};store.set('imcms-resolved-v1',true)}


/* ---------- render ---------- */
function render(){
  autosave();
  const keep={};document.querySelectorAll('[data-keep]').forEach(el=>keep[el.dataset.keep]=el.scrollTop);
  const ae=document.activeElement,focusId=ae?.id,focusAct=ae?.dataset?.act?{act:ae.dataset.act,arg:ae.dataset.arg}:null,caret=ae?.matches?.('input,textarea')&&ae.selectionStart!=null?[ae.value,ae.selectionStart,ae.selectionEnd]:null,ddEl=document.querySelector('.dd-scroll'),ddTop=ddEl&&[ddEl.closest('[data-dd]')?.dataset.dd,ddEl.scrollTop];
  const OV=['.scrim','.scrim .modal','.sheet','.pv'],had=OV.map(q=>!!document.querySelector(q)),mScroll=document.querySelector('.scrim .modal')?.scrollTop;
  document.getElementById('app').innerHTML=shell()+modal()+preview()+sheet()+(S.toast?`<div class="toast" role="status">${esc(S.toast)}${S.undo?'<button data-act="undo">Undo</button>':''}</div>`:'');
  document.querySelectorAll('[data-keep]').forEach(el=>{if(keep[el.dataset.keep]!=null)el.scrollTop=keep[el.dataset.keep]});
  /* overlays that were already open don't replay their entry animation on re-render (no blink) */
  OV.forEach((q,i)=>{if(had[i]){const el=document.querySelector(q);if(el)el.style.animation='none'}});
  if(had[1]&&mScroll){const mm=document.querySelector('.scrim .modal');if(mm)mm.scrollTop=mScroll}
  if(focusId&&document.getElementById(focusId)){const f=document.getElementById(focusId);f.focus({preventScroll:true});if(caret&&f!==ae&&f.value===caret[0])try{f.setSelectionRange(caret[1],caret[2])}catch(e){}}/* the cursor stays where it was */
  if(ddTop&&ddTop[0]===S.ddOpen){const d=document.querySelector('.dd-scroll');if(d)d.scrollTop=ddTop[1]}
  else if(focusAct){const f=document.querySelector(`[data-act="${focusAct.act}"]${focusAct.arg!=null?`[data-arg="${focusAct.arg}"]`:':not([data-arg])'}`);f?.focus({preventScroll:true})}
  manageFocus();
  syncScrollbars();
  fitLibPop();window.libAllSync?.();/* js/30 loads after the first render */
  headerIn();
}
/* Media Library popover floats over the Add media modal: keep it inside the viewport, list scrolls */
/* Media Library picker is position:fixed (escapes the modal's scroll clipping) and anchored to its upload card's
   top-right corner; it follows modal scroll and window resize. */
function fitLibPop(){const p=document.querySelector('.am-libpop');if(!p)return;const a=p.closest('.am-src');if(!a)return;p.classList.add('alp-float');
  const ar=a.getBoundingClientRect(),w=p.offsetWidth,left=Math.max(16,Math.min(ar.right+8-w,innerWidth-16-w));
  p.style.left=left+'px';p.style.top=Math.max(16,ar.top-8)+'px';
  const l=p.querySelector('.alp-list');l.style.maxHeight='330px';const r=p.getBoundingClientRect(),over=r.bottom-(innerHeight-16);if(over>0)l.style.maxHeight=Math.max(140,330-over)+'px'}
addEventListener('resize',()=>fitLibPop());
document.addEventListener('scroll',e=>{if(!e.target.closest?.('.am-libpop'))fitLibPop()},true);
/* header text transitions in when the location changes (Exhibitions, Sections, a section) */
function headerIn(){const key=[S.page,S.page==='editor'?S.sec:'',EXH.key].join('|');if(headerIn.last===key)return;const first=headerIn.last===undefined;headerIn.last=key;if(first||!window.gsap||matchMedia('(prefers-reduced-motion: reduce)').matches)return;gsap.effects.headerIn('.tcrumbs .tc.cur',{rest:'.exh-head .exh-t, .exh-head .exh-d, .exh-head .exh-meta, .sec-bar .sec-title'})}

/* Drive-style location bar: the breadcrumb is the page title */
function topCrumbs(){
  if(PAGES[S.page]){const t=S.page==='cat'?[['Catalogue','catHome'],[CAT_SUBS.find(c=>c[0]===(S.catK||'md'))[1],null]]:[[PG_TITLE[S.page],null]];const sep=`<span class="tc-sep" aria-hidden="true">${IMG('crumb-chevron')}</span>`;return `<nav class="tcrumbs" aria-label="You are here">${t.map(([l,act],i)=>i===t.length-1?`<h1 class="tc cur" aria-current="page">${esc(l)}</h1>`:(act?`<button class="tc" data-act="${act}">${esc(l)}</button>`:`<span class="tc">${esc(l)}</span>`)+sep).join('')}</nav>`}
  const trail=[['Exhibitions','exhsNav']];
  if(S.page!=='exhs')trail.push([EXH.name||'Sections','exhNav']);
  if(S.page==='exh'&&S.exhFolder){const x=exhSections().find(x=>x.key===S.exhFolder);if(x)trail.push([x.name,null])}
  if(S.page==='editor')trail.push([GAL[S.sec]?(GAL[S.sec].section.title.en||GAL[S.sec].tpl):S.sec==='md'?(MD.section.title.en||'Moving Display'):(D.section.title?.en||'Interactive Map'),null]);/* section is the last crumb; its screens are tabs on the page */
  const sep=`<span class="tc-sep" aria-hidden="true">${IMG('crumb-chevron')}</span>`;
  return `<nav class="tcrumbs" aria-label="You are here">${trail.map(([l,act,arg],i)=>i===trail.length-1?`<h1 class="tc cur" aria-current="page">${esc(l)}</h1>`:`<button class="tc" data-act="${act}"${arg!=null?` data-arg="${esc(arg)}"`:''}>${esc(l)}</button>${sep}`).join('')}</nav>`;
}
function shell(){
  const open=ISSUES.filter(i=>(NOTES.status[i.id]||(i.res?'ok':'open'))!=='ok').length;
  const body=PAGES[S.page]?PAGES[S.page]():S.page==='exhs'?exhsView():S.page==='exh'?exhView():GAL[S.sec]?galView(S.sec):S.sec==='md'?mdView():S.view==='l3'?l3View():S.view==='vd'&&S.drawer?vdView():l1View();
  return `<div class="shell">${sidebar()}<div class="right">
    <header class="top"><div class="top-row">${topCrumbs()}
      <div class="top-actions"><button class="hbtn" data-act="pgNav" data-arg="settings" aria-label="Settings" title="Settings">${IMG('hdr-settings','')}</button><button class="hbtn" data-act="pgNav" data-arg="dash" aria-label="Notifications${NOTIFS.some(n=>n.unread)?', unread':''}" title="Notifications">${IMG('hdr-notifications','')}</button><button class="hbtn hdr-avatar" data-act="pgNav" data-arg="profile" aria-label="My profile" title="My profile">${IMG('hdr-avatar')}<span>EK</span></button></div></div></header>
    <main class="content tinted">${body}</main>
  </div></div>`;
}

const NAV=[{label:'Dashboard',icon:'dash',page:'home'},{label:'Exhibitions',icon:'exh-on',page:'exhs'},{label:'Catalogue',icon:'cat',page:'cat',sub:true},{label:'Media Library',icon:'media',page:'media'},{label:'Museums',icon:'museum',page:'museums'},{label:'Layout Templates',icon:'layout',page:'layouts'}];
function navActive(n){const p=S.page||'exhs';if(n.page==='exhs')return ['exhs','exh','editor'].includes(p)||!PAGES[p];if(n.page==='home')return ['home','dash','profile','settings'].includes(p);if(n.page==='cat')return p==='cat'||p==='catHome';return p===n.page}
function sidebar(){
  const c=sbCollapsed(),open=S.catOpen!=null?S.catOpen:(S.page==='cat'||S.page==='catHome'),subs=open?CAT_SUBS:S.page==='cat'?CAT_SUBS.filter(([k])=>k===S.catK):[];
  const btn=n=>{const on=navActive(n),act=n.page==='exhs'?'exhsNav':n.sub?'catToggle':'pgNav';
    return `<button class="nb ${on?'on':''}" data-act="${act}" data-arg="${n.page}" ${on?'aria-current="page"':''} ${n.sub?`aria-expanded="${open}"`:''} ${c?`aria-label="${n.label}" title="${n.label}"`:''}><img src="${SB(n.page==='exhs'&&!on?'exh':n.icon)}" alt="" width="24" height="24"><span>${n.label}</span>${n.sub?`<img class="chev ${open?'':'down'}" src="${SB('chev-up')}" alt="" width="24" height="24">`:''}</button>`+
      (n.sub&&subs.length&&!c?`<div class="sb-sub" role="group" aria-label="Catalogue">${subs.map(([k,l])=>{const s2=S.page==='cat'&&S.catK===k;return `<button class="sn ${s2?'on':''}" data-act="catSub" data-arg="${k}" ${s2?'aria-current="page"':''}>${l}<img src="${UI('crumb-chevron')}" alt=""></button>`}).join('')}</div>`:'')};
  return `<aside class="side ${c?'collapsed':''}" aria-label="Main navigation">
    <div class="sb-head">${c?'':'<div class="sb-logo">MDEX</div>'}<button class="sb-toggle" data-act="toggleSidebar" aria-label="${c?'Expand sidebar':'Collapse sidebar'}" aria-expanded="${!c}" title="${c?'Expand sidebar':'Collapse sidebar'}"><img src="${SB(c?'expand':'collapse')}" alt="" width="18" height="18"></button></div>
    <nav class="sb-nav">${NAV.map(btn).join('')}</nav>
  </aside>`;
}


/* ===== Dropdown field — ONE component for every "pick one value" field (Component sheet › Dropdown) =====
   .dd-w wrapper + .fss button (value + chevron) + .fsd list (white, 8px corners, soft shadow, selected = fill + bold).
   Never a native <select>.  ddField({id, cur, opts, pick, arg, label, w, cls})
     id    open-state key (S.ddOpen), unique per placement
     cur   current value      opts  [value] or [[value,label]], or [value,label,icon svg,what the icon means]
     pick  ACT name called with arg(value) (default: the value itself)
     label aria-label  w  optional width (px)  cls  extra class on the wrapper
     max   most options in view at once, the rest scroll   foot  html fixed under the options (e.g. Add category) */
function ddField(o){const open=S.ddOpen===o.id,os=o.opts.map(x=>Array.isArray(x)?x:[x,x]),c=os.find(x=>String(x[0])===String(o.cur))||os[0],arg=o.arg||(v=>v);
  return `<div class="dd-w ${o.cls||''}" data-dd="${o.id}"${o.w?` style="width:${o.w}px"`:''}><button type="button" class="fss dd-btn ${open?'open':''}" data-act="ddOpen" data-arg="${o.id}" aria-haspopup="listbox" aria-expanded="${open}" aria-label="${esc(o.label||'')}${o.label?': ':''}${esc(c[1])}${c[3]?', '+esc(c[3]):''}"><span class="v">${esc(c[1])}${c[2]||''}</span>${IMG('chev-down-16')}</button>${open?`<div class="fsd dd-list" role="listbox" aria-label="${esc(o.label||'')}">${o.max?`<div class="dd-scroll" style="--dd-max:${o.max}">`:''}${os.map(([v,l,ic,hint])=>`<button type="button" role="option" aria-selected="${c[0]===v}"${hint?` title="${esc(hint)}" aria-label="${esc(l+', '+hint)}"`:''} class="${c[0]===v?'on':''}" data-act="${o.pick}" data-arg="${esc(String(arg(v)))}">${esc(l)}${ic||''}</button>`).join('')}${o.max?'</div>':''}${o.foot||''}</div>`:''}</div>`}
ACT.ddOpen=function(id){S.ddOpen=S.ddOpen===id?null:id;render();const s=document.querySelector('.dd-scroll'),on=s?.querySelector('.on');if(on)s.scrollTop=on.offsetTop-s.offsetTop-s.clientHeight/2+on.offsetHeight/2};/* a scrolling list opens at the current value */
document.addEventListener('click',e=>{if(!S.ddOpen)return;if(e.target.closest?.('.dd-list button')){S.ddOpen=null;return}if(!e.target.isConnected||e.target.closest('[data-dd]'))return;S.ddOpen=null;render()},true);
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!S.ddOpen)return;e.preventDefault();e.stopImmediatePropagation();const id=S.ddOpen;S.ddOpen=null;render();document.querySelector(`[data-dd="${id}"] [data-act="ddOpen"]`)?.focus()},true);
