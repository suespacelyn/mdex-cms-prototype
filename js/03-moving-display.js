/* Moving Display editor */
/* ================= MOVING DISPLAY (Figma: MDEX CMS › MOVING DISPLAY section 9719:64861) ================= */
const MD_ROLES={standard:['Standard Media','Regular media','md-role-media'],landing:['Landing Page','Opening screen','md-role-landing'],transition:['Transition page','Between items','md-role-transition']};
const MD_KIND={video:'Video',image:'Image',audio:'Audio'};
const MD_LIBRARY=[
  {file:'start-image.jpg',kind:'image',dur:'',size:'0.3 MB',img:'md-assets/start-image.jpg'},
  {file:'chinatown-shophouses.mp4',kind:'video',dur:'0:02',size:'3.7 MB',img:'md-assets/clips/clip-1.jpg',src:'md-assets/clips/clip-1.mp4'},
  {file:'chinatown-food-street.mp4',kind:'video',dur:'0:02',size:'3.1 MB',img:'md-assets/clips/clip-2.jpg',src:'md-assets/clips/clip-2.mp4'},
  {file:'chinatown-at-dusk.mp4',kind:'video',dur:'0:02',size:'2.6 MB',img:'md-assets/clips/clip-3.jpg',src:'md-assets/clips/clip-3.mp4'},
  {file:'evening-street-market.mp4',kind:'video',dur:'0:02',size:'2.6 MB',img:'md-assets/clips/clip-4.jpg',src:'md-assets/clips/clip-4.mp4'},
  {file:'peranakan-tile-tour.mp4',kind:'video',dur:'0:45',size:'18.2 MB',img:'md-assets/md-3.jpg'},
  {file:'heritage-montage.mov',kind:'video',dur:'0:45',size:'18.2 MB',img:'md-assets/md-1.jpg'},
  {file:'opening-sequence.mp4',kind:'video',dur:'0:45',size:'18.2 MB',img:'md-assets/md-landing-bg.png'},
  {file:'closing-theme.png',kind:'image',dur:'',size:'18.2 MB',img:'md-assets/md-4.jpg'},
  {file:'interview-01.mp4',kind:'video',dur:'1:12',size:'24.0 MB',img:'md-assets/md-2.jpg'},
  {file:'temple-bells.m4a',kind:'audio',dur:'0:38',size:'3.1 MB',img:''},
  {file:'timelapse.webm',kind:'video',dur:'0:50',size:'21.4 MB',img:'md-assets/md-4.jpg'},
  {file:'trailer.mp4',kind:'video',dur:'1:05',size:'26.8 MB',img:'md-assets/md-1.jpg'},
  {file:'shophouse-facade.jpg',kind:'image',dur:'',size:'3.4 MB',img:'md-assets/md-2.jpg'},
  {file:'hawker-centre.png',kind:'image',dur:'',size:'5.1 MB',img:'md-assets/md-3.jpg'},
  {file:'street-ambience.mp3',kind:'audio',dur:'2:10',size:'4.2 MB',img:''}
];
const L2=(en,zh)=>({en,zh:zh||''});
const isLand=x=>x.role==='landing'&&MD.settings.playback!=='loop';
const MD_DURS=[4,8,12,20];
/* media kind from the file: MIME type first, then the file extension (some browsers give images an empty type) */
const MD_IMG_EXT=/\.(png|jpe?g|gif|webp|avif|heic|heif|bmp|svg|tiff?)$/i,MD_VID_EXT=/\.(mp4|mov|m4v|webm|ogv|avi|mkv)$/i,MD_AUD_EXT=/\.(mp3|wav|m4a|aac|ogg|flac)$/i;
function mdKindOf(type,name){const t=(type||'').split('/')[0];if(t==='image'||t==='video'||t==='audio')return t;name=name||'';return MD_VID_EXT.test(name)?'video':MD_AUD_EXT.test(name)?'audio':'image'}
/* every still image in the sequence (any role except a tap-to-start Landing page) gets a Duration */
const mdIsImage=x=>!!x&&(x.kind==='image'||(!x.src&&x.kind!=='video'&&x.kind!=='audio'&&MD_IMG_EXT.test(x.file||'')));/* image time on screen, seconds; default 4 */
function mdItem(o){return Object.assign({id:nid('m'),role:'standard',title:L2(''),desc:L2(''),details:L2(''),cta:L2('Get Started','开始'),bg:'#0A0D12',btn:'#FEF6EB',speed:1,secs:4,autoplay:true,loop:false,fs:{title:12,desc:12,details:12,cta:12},fc:{title:DEFAULT_FC,desc:DEFAULT_FC,details:DEFAULT_FC,cta:'#11162D'}},o)}
const MD={screenName:'Screen 1',section:{name:'Welcome to the Moving Showcase',title:{en:'Moving Display',zh:'动态展示'},desc:'Opening sequence for Shanghai Phase 1, four looped video carousels welcoming visitors with heritage montage, voices of the past, and a closing theme tile.',transition:'Sync',slug:'',slugAuto:true,logo:null,bgImg:null,bgColour:'#0A0D12',lang:'en',status:'draft',edited:false},
  settings:{logo:null,bg:null,screenId:'101',pin:'#3a94a4',timer:5,showLogo:true,playback:'loop',orientation:'Landscape',frame:'Medium',bgColour:'#0A0D12',logoPlace:'Top left'},
  items:[]};
function mdSamples(){MD.items=[
  mdItem({file:'start-image.jpg',kind:'image',dur:'',size:'0.3 MB',img:'md-assets/start-image.jpg',role:'landing',title:L2('Welcome','欢迎'),desc:L2('The start screen visitors see until they tap Get Started.')}),
  mdItem({file:'chinatown-shophouses.mp4',kind:'video',dur:'0:02',size:'3.7 MB',img:'md-assets/clips/clip-1.jpg',src:'md-assets/clips/clip-1.mp4',title:L2('Opening Sequence','开场序列'),desc:L2('A sweeping montage of Chinatown shophouses opens the gallery and draws visitors in.')}),
  mdItem({file:'chinatown-food-street.mp4',kind:'video',dur:'0:02',size:'3.1 MB',img:'md-assets/clips/clip-2.jpg',src:'md-assets/clips/clip-2.mp4',title:L2('Heritage Montage','遗产蒙太奇'),desc:L2('Street life along Pagoda Street, then and now.')}),
  mdItem({file:'on-the-move.png',kind:'image',dur:'',size:'2.2 MB',img:'md-assets/md-transition.jpg',role:'transition',title:L2('On the Move','在路上'),desc:L2('Step into everyday journeys across Singapore, where moments unfold between stops.','走进新加坡的日常旅程，在站与站之间感受生活片刻。'),speed:1,fc:{title:'#11162D',desc:'#11162D',details:DEFAULT_FC,cta:'#0A0D12'}}),
  mdItem({file:'chinatown-at-dusk.mp4',kind:'video',dur:'0:02',size:'2.6 MB',img:'md-assets/clips/clip-3.jpg',src:'md-assets/clips/clip-3.mp4',title:L2('Chinatown at Dusk','黄昏牛车水'),desc:L2('Lanterns come on along the shophouse rows as evening falls.')}),
  mdItem({file:'evening-street-market.mp4',kind:'video',dur:'0:02',size:'2.6 MB',img:'md-assets/clips/clip-4.jpg',src:'md-assets/clips/clip-4.mp4',title:L2('Evening Street Market','夜市'),desc:L2('Shoppers and diners fill the street market after dark.')}),
  mdItem({file:'peranakan-wedding.png',kind:'image',dur:'',size:'4.6 MB',img:'md-assets/md-2.jpg',title:L2('A Peranakan Wedding'),desc:L2('Family portrait from a 1950s wedding in Joo Chiat.')})
]}
mdSamples();
/* Moving Display screens: each has its own media sequence and settings; MD.items / MD.settings / MD.screenName point at the open one */
(()=>{const s0={id:'ms1',name:MD.screenName||'Screen 1',items:MD.items,settings:MD.settings};delete MD.items;delete MD.settings;delete MD.screenName;MD.screens=[s0];MD.cur=0;
  const cur=()=>MD.screens[MD.cur];
  Object.defineProperty(MD,'items',{get:()=>cur().items,set:v=>{cur().items=v},configurable:true});
  Object.defineProperty(MD,'settings',{get:()=>cur().settings,set:v=>{cur().settings=v},configurable:true});
  Object.defineProperty(MD,'screenName',{get:()=>cur().name,set:v=>{cur().name=v},configurable:true});})();
const curDraft=()=>S.sec==='md'?S.md.draft:(S.panelTab==='pages'&&S.imPg?.draft)||S.drawer?.draft;/* Interactive Map page style editor (js/26) */
const curSettings=()=>S.sec==='md'?MD.settings:scr().settings;
const mdItemOf=id=>MD.items.find(x=>x.id===id);
const mdDirty=()=>S.md.draft&&JSON.stringify(S.md.draft)!==S.md.orig;
function mdTouch(){if(MD.section.status==='live')MD.section.edited=true}
Object.assign(S,{page:'exhs',sec:'map',md:{tab:'list',sel:null,draft:null,orig:null,lang:'en',zoom:100,idx:0,adding:false,pick:[],filter:'all',q:''},secMenu:false});

function secSwitch(cur){
  const opts=exhSections().map(x=>[x.key,x.name,x.status,x.screens.length,x.tpl]);
  return `<span class="sec-sw"><button class="sec-sw-btn" data-act="secMenu" aria-haspopup="menu" aria-expanded="${S.secMenu}"><span class="sec-ico">${IMG('section-map')}</span><b>${GAL[cur]?esc(GAL[cur].section.title.en||GAL[cur].tpl):cur==='md'?esc(MD.section.title.en||'Moving Display'):esc(D.section.title?.en||'Interactive Map')}</b>${IMG('chev-down-16')}</button>
    ${S.secMenu?`<div class="pop sec-menu" role="menu"><div class="pop-head"><h4>SECTIONS IN EXHIBITION</h4></div>${opts.map(([k,l,st,n,tp])=>`<button role="menuitemradio" aria-checked="${cur===k}" class="${cur===k?'on':''}" data-act="goSec" data-arg="${k}"><span class="tl">${l}<small>${tp}, ${n} screen${n===1?'':'s'}</small></span>${cur===k?IMG('check-15'):''}<span class="chip ${st==='live'?'live':'draft'}">${st==='live'?'Live':'Draft'}</span></button>`).join('')}</div>`:''}</span>`;
}

function mdView(){
  const s=MD.section,m=S.md;
  const badge=s.status==='live'?'<span class="chip live">Live</span>':'<span class="chip draft">Draft</span>';
  return `${edHeader('md','Moving Display','#3b82f6',s,'mdSectionDlg')}
  <div class="tabs" role="tablist">
    ${MD.screens.map((sc,i)=>tabName('md:'+i,sc.name,i===MD.cur,'mdScreen',i)).join('')}
    ${MD.screens.length<MAX_SCREENS?'<button data-act="mdAddScreen" aria-label="Add screen" title="Add screen">＋</button>':''}
  </div>
  ${`<div class="work">${mdCanvas()}${m.tab==='edit'&&m.draft?mdEditor():mdListPanel()}</div>`}`;
}
function mdSlug(t){return (t||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function mdDetails(){
  const s=MD.section,lang=s.lang,slug=s.slugAuto?mdSlug(s.title.en||s.name):s.slug;
  return `<div class="md-sd">
    <div class="fgrp"><div class="lbl-row"><b>Localisation</b><span>Switch language tabs to swap language-specific content in this form.</span></div>
      <div class="seg"><button class="${lang==='en'?'on':''}" data-act="mdsLang" data-arg="en">English</button><button class="${lang==='zh'?'on':''} zh" data-act="mdsLang" data-arg="zh">中文</button></div></div>
    <div class="fgrp"><div class="lbl-row"><b>Section title</b><span>Click to rename</span></div>
      <div class="big-in"><input id="mds-title" data-mdsect="title" ${lang==='zh'?'lang="zh"':''} value="${esc(s.title[lang])}" placeholder="${lang==='zh'?esc(s.title.en):'Section title'}">${IMG('pencil-16')}</div></div>
    <div class="fgrp"><span class="label">Screen transition</span><div class="seg sm tr-seg">${['Sync','0.25s','0.5s','1s','2s'].map(v=>`<button class="${s.transition===v?'on':''}" data-act="mdsTrans" data-arg="${v}">${v}</button>`).join('')}</div></div>
    <div class="fgrp"><div class="lbl-row"><b>Short identifier (slug)</b><span>Used internally and in URLs, auto-derived from the title</span></div>
      <div class="slug"><span class="pre">/sections/</span><input id="mds-slug" data-mdslug value="${esc(slug)}" aria-label="Slug"><button class="auto ${s.slugAuto?'on':''}" data-act="mdsSlugAuto" title="Derive from the title">↻ Auto</button></div></div>
    <div class="fgrp"><div class="lbl-row"><b>Description</b><span>For internal note</span></div><textarea class="ta" id="mds-desc" data-mdsec="desc">${esc(s.desc)}</textarea></div>
    <div class="sd-row">
      <div class="fgrp"><b class="lb">Exhibition Logo image</b>${upBtn({act:'mdsPick',arg:'logo',label:s.logo?esc(s.logo):'Upload image'})}</div>
      <div class="fgrp"><b class="lb">Background image</b>${upBtn({act:'mdsPick',arg:'bgImg',label:s.bgImg?esc(s.bgImg):'Upload image'})}</div>
      <div class="fgrp"><b class="lb">Background colour</b><div class="hexfield wide"><label class="hexsw"><span class="swc" data-mdssw style="background:${s.bgColour}"></span><input type="color" data-mdscol value="${s.bgColour.toLowerCase()}" aria-label="Background colour"></label><input class="hexin-t" data-mdshex value="${esc(s.bgColour)}" maxlength="7" aria-label="Background colour hex code"></div></div>
    </div>
    <input type="file" id="mds-file" accept="image/*" hidden data-mdsfile>
  </div>`;
}
