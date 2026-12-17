/* GSAP effects, Thematic Display + Collections Wall */
/* =====================================================================
   Thematic Display + Collections Wall (Figma CMS 8430:75760 / 8430:75769,
   kiosk: Templates 385:12079). Shared "gallery" editor: media table,
   Edit Media drawer, Landing Page drawer (TD), Customise settings, Preview.
   ===================================================================== */
const GAL_SET=(id)=>({screenId:id,orientation:'Landscape',bgColour:'#11162D',bg:null,showLogo:true,logoPlace:'Top left',timer:5,likes:true});
const GAL_SEC=(t,zh,status,name)=>({name,title:L2(t,zh),desc:'',transition:'Sync',slug:'',slugAuto:true,logo:null,bgImg:null,bgColour:'#11162D',lang:'en',status,edited:false});
const TD_ITEMS=()=>[
  {id:nid('t'),title:L2('A Peranakan Family Story','峇峇娘惹家庭故事'),caption:L2('A heartfelt glimpse into the traditions, stories, and everyday moments of a Peranakan family across generations.','一窥峇峇娘惹家庭世代相传的传统、故事与日常。'),tile:'td-assets/card-1.png',photo:'td-assets/photo-1.jpg',still:'td-assets/still-peranakan.jpg',wide:true,media:{file:'peranakan-family.mp4',kind:'video',dur:'2:14'},by:['EK','Erin K.','var(--brand-base)']},
  {id:nid('t'),title:L2('A Mixed Heritage Family Story','混合传统家庭故事'),caption:L2('Where different cultures meet under one roof, a family discovers the beauty of shared traditions and belonging.'),tile:'td-assets/card-2.png',photo:'td-assets/photo-2.jpg',still:'td-assets/still-mixed-heritage.jpg',wide:true,media:{file:'mixed-heritage.mp4',kind:'video',dur:'1:48'},by:['SJ','Sarah J.','#d97706']},
  {id:nid('t'),title:L2('A New Migrant Family Story','新移民家庭故事'),caption:L2('Far from home but full of hope, a family builds a new life while holding on to the traditions they carry with them.'),tile:'td-assets/card-3.png',photo:'td-assets/photo-3.jpg',still:'td-assets/still-new-migrant.jpg',wide:true,media:{file:'new-migrant-family.mp4',kind:'video',dur:'2:02'},by:['MT','Marcus T.','#6366f1']},
  {id:nid('t'),title:L2('A New Migrant Young Adults Story','新移民青年故事'),caption:L2('Seeking new opportunities in an unfamiliar place, a young migrant navigates identity, friendship, and belonging.'),tile:'td-assets/card-4.png',photo:'td-assets/photo-4.jpg',still:'td-assets/still-young-adults.jpg',wide:true,media:{file:'young-adults.mp4',kind:'video',dur:'1:36'},by:['AR','Aisha R.','#e11d48']}];
const CW_ROWS=[
['Horse-shaped Baby Rocking Chair','This is a horse-shaped baby rocking chair that was commonly found in households in the 1960s.','image','2006-00300','c. 1960s','Object size: 40.5 x 87 x 33 cm','Singapore','National Museum of Singapore','a14'],
['Trishaw','A pedal-powered trishaw like this once carried passengers and goods through busy streets.','image','1998-01127','c. 1950s','Overall: 110 x 260 x 120 cm','Singapore','National Museum of Singapore','a0'],
['Vinyl Record, The Stylers','A Mandarin pop record by The Stylers, a favourite on radios and record players.','audio','2012-00431','1960s','Sleeve: 31 x 31 cm','Singapore','National Museum of Singapore','a1'],
['Big Splash Postcard','A postcard of the Big Splash water slide, a family outing spot along the East Coast.','image','2004-02251','1977','14 x 9 cm','Singapore','National Museum of Singapore','a2'],
['Mobile Phone','One of the most popular mobile phones of its time, known for being almost unbreakable.','image','2015-00118','c. 2000','11.3 x 4.8 x 2.2 cm','Finland','National Museum of Singapore','a3'],
['Wooden Keepsake Box','A leather-covered box used to keep important papers and small treasures safe.','image','2008-00762','1950s','12 x 30 x 22 cm','Singapore','National Museum of Singapore','a4'],
['Rollei 35 S Camera','A compact film camera that let families take holiday photos without bulky equipment.','image','2010-00983','1974','6 x 10 x 3 cm','Germany','National Museum of Singapore','a5'],
['MRT Commemorative Ticket','Issued to mark the opening of the MRT, this ticket is a souvenir from 1987.','image','1995-00412','1987','15 x 10.5 cm','Singapore','National Museum of Singapore','a6'],
['Charcoal Steamboat','A charcoal steamboat pot shared around the table during family reunions.','video','2001-00377','c. 1970s','32 x 36 cm','Singapore','National Museum of Singapore','a7'],
['Singapore Passport','An early Singapore passport, a document that carried families across borders.','image','2003-01405','1966','13 x 9 cm','Singapore','National Museum of Singapore','a8'],
['Payphone','Orange coin payphones like this stood at void decks and coffee shops island-wide.','audio','1999-02290','1980s','24 x 20 x 26 cm','Singapore','National Museum of Singapore','a9'],
['Benjamin Sheares Bridge','A photograph of the bridge at dusk, taken soon after it opened in 1981.','image','2007-00144','1981','50 x 50 cm','Singapore','National Museum of Singapore','a10'],
['Raleigh Chopper Sign','A shop sign for the Raleigh Chopper, the bicycle every child wanted in the 1970s.','image','2014-00621','1970s','60 x 45 cm','United Kingdom','National Museum of Singapore','a11'],
['Space-age Radio','A round, space-age radio that brought news and music into the living room.','audio','2016-00087','c. 1970','25 x 25 x 22 cm','Japan','National Museum of Singapore','a12'],
['Cassette Walkman','A portable cassette player that made music personal, one mixtape at a time.','video','2018-00203','1980s','11 x 8 x 3 cm','Japan','National Museum of Singapore','a13'],
['Mosquito Coils','A box of Star Lion mosquito coils, a common sight in kampong homes.','image','2009-00954','1960s','14 x 14 x 4 cm','Singapore','National Museum of Singapore','a15'],
['Departures Board','A flip-board that once listed flights at Paya Lebar Airport.','video','2011-00315','1970s','120 x 90 cm','Singapore','National Museum of Singapore','a16']];
const CW_TONES=['#c9a27e','#8aa1b1','#b98c6b','#9d8f6f','#7f9c8a','#b5875e','#a3a7b5','#c7b99a','#93b0c4','#a86f5b','#9a9488','#b39260'];
const CW_MAT={a14:'Wood, paint',a0:'Steel, canvas',a1:'Vinyl, paper',a2:'Printed paper',a3:'Plastic',a4:'Leather, wood',a5:'Metal, glass',a6:'Printed card',a7:'Brass',a8:'Paper, cloth',a9:'Plastic, metal',a10:'Photograph',a11:'Painted metal',a12:'Plastic',a13:'Plastic, metal',a15:'Printed card',a16:'Metal, plastic'};
/* Flow direction options. Alternating comes in two: the arrows show the way the first and second rows move */
const cwFlowIco=p=>`<svg class="dd-ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
const CW_FLOWS=['Left','Right',['Alternating|Left','Alternating',cwFlowIco('M20 8H5M8.5 4.5 5 8l3.5 3.5M4 16h15M15.5 12.5 19 16l-3.5 3.5'),'First row left, next row right'],['Alternating|Right','Alternating',cwFlowIco('M4 8h15M15.5 4.5 19 8l-3.5 3.5M20 16H5M8.5 12.5 5 16l3.5 3.5'),'First row right, next row left']];
/* Category (Media details › Category): for the curator and for Sort by, not shown to visitors. Media starts with none.
   These are the ready-made ones, curators add their own. CW_CAT = sample categories from an earlier version, cleared once from saved drafts */
const CW_CATS=['Communication','Home and family','Leisure and travel','Music and sound','Photography','Transport'];
const CW_CAT={a14:1,a0:5,a1:3,a2:2,a3:0,a4:1,a5:4,a6:5,a7:1,a8:2,a9:0,a10:4,a11:5,a12:3,a13:3,a15:1,a16:2};
const CW_ITEMS=()=>CW_ROWS.map(([t,c,k,acc,yr,dim,reg,col,img],i)=>({id:nid('c'),title:L2(t),caption:L2(c),media:{file:t.toLowerCase().replace(/[^a-z0-9]+/g,'-')+(k==='image'?'.jpg':k==='video'?'.mp4':'.mp3'),kind:k,dur:k==='image'?'':['0:42','1:05','0:58'][i%3]},thumb:'cw-assets/'+img+'.jpg',thumbName:img+'.jpg',likes:[100,86,142,57,213,74,98,120,65,177,91,48,133,69,155,82,110][i%17],tone:CW_TONES[i%CW_TONES.length],details:{dim,date:yr,material:CW_MAT[img]||'',cat:'',acc,region:reg,credit:col},by:[['EK','Erin K.','var(--brand-base)'],['SJ','Sarah J.','#d97706'],['MT','Marcus T.','#6366f1'],['AR','Aisha R.','#e11d48'],['PL','Priya L.','#0d9488'],['QH','Qi H.','#ea580c']][i%6]}));
const GAL={
  th:{key:'th',tpl:'Thematic Display',dot:'#22c55e',section:GAL_SEC('Thematic Display','主题展示','draft','Family Stories'),cur:0,
    screens:[{name:'Screen 1',settings:GAL_SET('201'),landing:{title:L2('Tap a portrait to begin.','点击肖像开始。'),desc:L2('Listen to personal stories from different family and community experiences.','聆听来自不同家庭与社群的个人故事。')},items:TD_ITEMS()}]},
  cw:{key:'cw',tpl:'Collections Wall',dot:'#f97316',section:GAL_SEC('Collections Wall','藏品墙','live','Collection Highlights'),cur:0,
    screens:[{name:'Screen 1',settings:{...GAL_SET('301'),bgColour:'#000000',showLogo:false},landing:null,items:CW_ITEMS()}]}
};
const galScr=t=>GAL[t].screens[GAL[t].cur];
const galTouch=t=>{GAL[t].section.edited=true};
const galAvatar=b=>`<span class="av" style="background:${b[2]}" title="${esc(b[1])}">${b[0]}</span> <span class="av-n">${esc(b[1])}</span>`;
const GAL_KIND={image:['type-image','#3b82f6','#eff6ff','Image'],video:['type-video','#c026d3','#fdf4ff','Video'],audio:['type-audio','#ea580c','#fff7ed','Audio']};
function galKindChip(k){const [ic,c,bg]=GAL_KIND[k]||GAL_KIND.image;return `<span class="gal-kind" style="--c:${c};--b:${bg}" title="${GAL_KIND[k]?.[3]||''}">${IMG(ic)}</span>`}

/* ---------- editor page ---------- */
function galView(t){
  const g=GAL[t],s=g.section,sc=galScr(t),q=(S.gal?.q||'').toLowerCase();
  const badge=s.status==='live'?'<span class="chip live">Live</span>':'<span class="chip draft">Draft</span>';
  const rows=sc.items.filter(x=>!q||(x.title.en+' '+x.caption.en).toLowerCase().includes(q));
  const isTD=t==='th';
  return `${edHeader(t,g.tpl,g.dot,s,'galSectionDlg')}
  <div class="tabs" role="tablist">
    ${g.screens.map((x,i)=>tabName(t+':'+i,x.name,i===g.cur,'galScreen',t+'|'+i)).join('')}
    ${g.screens.length<MAX_SCREENS?`<button data-act="galAddScreen" data-arg="${t}" aria-label="Add screen" title="Add screen">＋</button>`:''}
  </div>
  <div class="work">${galCanvas(t)}${galSidePanel(t)}</div>`;
}
/* side panel and live canvas of each template: Thematic Display js/40-td-pages.js, Collections Wall js/41-cw-pages.js */
function galSidePanel(){return ''}
function galStageHtml(){return ''}
function galCanvas(){return ''}
function galRefresh(){const st=document.querySelector('.gal-stage');if(st&&GAL[S.sec])st.innerHTML=galStageHtml(S.sec)}
/* Customise settings (same pattern as Moving Display, minus Playback) */
function galCustomiseModal(m){
  const d=m.draft,t=m.t,g=GAL[t],seg=(k,opts)=>`<div class="seg sm">${opts.map(o=>`<button class="${d[k]===o?'on':''}" data-act="galcSet" data-arg="${k}|${o}">${o}</button>`).join('')}</div>`;
  return `<div class="scrim"><div class="modal cust" role="dialog" aria-modal="true" aria-label="Screen settings">
    <div class="m-head"><div class="r"><h2 class="cust-title">Screen settings ${tplTag(g.tpl,g.dot)}</h2><button class="xbtn" data-act="closeModal" aria-label="Close">${IMG('x-16')}</button></div></div>
    <div class="cust-box">
      <div class="cust-fields">
        <div class="cf"><span class="label">Screen ID</span><input class="field-in sm" data-galc="screenId" value="${esc(d.screenId)}" aria-label="Screen ID"></div>
        ${t==='cw'?'':`<div class="cf"><span class="label">Orientation</span>${seg('orientation',['Landscape','Portrait'])}</div>`}
        <div class="cf"><span class="label">Background</span><div class="bg-merge"><div class="hexfield"><label class="hexsw"><span class="swc" style="background:${d.bgColour}"></span><input type="color" data-galccol value="${d.bgColour.toLowerCase()}" aria-label="Background colour"></label><input class="hexin-t" data-galchex value="${esc(d.bgColour)}" maxlength="7" aria-label="Background hex code"></div>${t==='cw'?'':`<span class="bg-or">or</span>${upBtn({act:'galcBg',label:d.bg?esc(d.bg):'Upload image'})}`}</div></div>
        ${t==='cw'?`<div class="cf"><span class="label">Flow direction</span>${ddField({id:'galc-flow',cur:d.flow==='Alternating'?'Alternating|'+(d.flowFirst||'Left'):d.flow||'Left',opts:CW_FLOWS,pick:'galcFlow',label:'Flow direction',cls:'dd-hug'})}</div><div class="cf"><span class="label">Like counter</span>${switchEl('galc-likes','data-galcb="likes"',d.likes!==false,'')}</div>`:''}
        <div class="cf"><span class="label">Show Exhibition Logo</span>${switchEl('galc-logo','data-galcb="showLogo"',d.showLogo!==false,'')}</div>
        <div class="cf"><span class="label">Exhibition Logo Placement</span><div class="tseg lp-seg" role="group" aria-label="Exhibition logo placement">${[['Top left',4,5],['Top right',14,5],['Bottom left',4,13],['Bottom right',14,13]].map(([o,x,y])=>`<button class="${(d.logoPlace||'Top left')===o?'on':''}" data-act="galcSet" data-arg="logoPlace|${o}" aria-pressed="${(d.logoPlace||'Top left')===o}" aria-label="${o}" title="${o}" ${d.showLogo===false?'disabled':''}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="${x}" y="${y}" width="6" height="6" rx="1.2" fill="currentColor"/></svg></button>`).join('')}</div></div>
        ${sessionFields(d,5)}
      </div>
    </div>
    <div class="m-foot"><button class="btn primary" data-act="galcSave">Done</button></div>
  </div></div>`;
}

/* ---------- Thematic Display kiosk (Templates 385:12079) ---------- */
const TP=n=>`calc(var(--u) * ${(n*1070/1920).toFixed(3)})`;
function tdCard(x,i,sel,lang,stage){
  const t=x.title[lang]||x.title.en,parts=t.split(' ');const half=Math.ceil(parts.length/2);
  const name=parts.length>3?esc(parts.slice(0,half).join(' '))+'<br>'+esc(parts.slice(half).join(' ')):esc(t);
  const art=x.tile?`<img class="tdc-art" src="${x.tile}" alt="">`:`<span class="tdc-paper"><span class="tdc-ph" style="${x.photo?`background-image:url(${x.photo})`:''}"></span></span>`;
  /* on the CMS canvas a card is a div, so its name can be typed in place (js/32) */
  if(stage)return `<div role="button" tabindex="0" class="tdc ${sel?'sel':''}" data-act="tdCvOpen" data-arg="${x.id}" aria-label="Show ${esc(t)}"><span class="tdc-g">${art}</span><span class="tdc-t">${name}</span></div>`;
  return `<button class="tdc ${sel?'sel':''}" data-act="galPvOpen" data-arg="${x.id}" aria-label="Play ${esc(t)}"><span class="tdc-g">${art}</span><span class="tdc-t">${name}</span></button>`;
}
const TD_TAP_MS=100;/* tap to story: just enough to see the tile start to tilt, which carries on as the story fades in */
/* tapping a tile tilts it, without redrawing the kiosk so the tilt can ease in */
function tdTilt(id,root){document.querySelectorAll(root+' .tdc').forEach(e=>e.classList.toggle('sel',e.dataset.arg===id))}
/* sample footage for the four demo stories (free clips from Pexels, the number is the video's id there). Uploaded media plays its own file */
const TD_SAMPLE={'peranakan-family.mp4':'pexels-14371850-shophouses','mixed-heritage.mp4':'pexels-20737976-indoor-fountain','new-migrant-family.mp4':'pexels-14372139-downtown','young-adults.mp4':'pexels-35061521-skyline-night'};
const tdClipOf=m=>!m||m.kind==='image'?'':m.src||(TD_SAMPLE[m.file]?`td-assets/clips/${TD_SAMPLE[m.file]}.mp4`:'');
const tdSampleStill=m=>m&&!m.src&&TD_SAMPLE[m.file]?`td-assets/clips/${TD_SAMPLE[m.file]}.jpg`:'';
const TD_PLAY='<img class="pl" src="ui-assets/k-play-glyph-white.svg" alt="">',TD_PAUSE='<img src="td-assets/pause.svg" alt="">';
/* the button under a story: each story has its own text (Media details › Button text). Left empty, it uses the standard wording */
const TD_CTA={en:'Explore more stories',zh:'探索更多故事'},TD_CTA_MAX=30;
const tdCtaOf=x=>x.cta||TD_CTA,tdCta=(x,lang)=>(tdCtaOf(x)[lang]||'').trim()||TD_CTA[lang]||TD_CTA.en;
function tdKiosk(p){
  const t='th',sc=galScr(t),st=sc.settings,lang=p.lang,zh=lang==='zh';
  const items=sc.items,cur=items.find(x=>x.id===p.open);
  const clip=tdClipOf(cur?.media);
  const logo=logoOn(st)?`${secLogoUrl(GAL.th.section)?`<img class="td-logo p-${(st.logoPlace||'Top left').toLowerCase().replace(' ','-')}" src="${secLogoUrl(GAL.th.section)}" alt="Exhibition logo">`:''}`:'';
  const grid=`<div class="td-grid">${items.map((x,i)=>tdCard(x,i,p.sel===x.id,lang,p.stage)).join('')}</div>`;
  const play=cur?`<div class="td-play" role="dialog" aria-label="${esc(cur.title[lang]||cur.title.en)}"><div class="td-ov" ${p.lock?'':`data-act="${p.stage?'tdCvBack':'galPvBack'}"`}></div>
      <div class="td-pc"><h2 class="td-pt">${esc(cur.title[lang]||cur.title.en)}</h2>
        <div class="td-vid ${cur.wide!==false?'wide':'tall'}">${cur.media&&(cur.still||cur.photo||cur.tile)&&!(clip&&cur.media.kind==='video')?`<img src="${cur.still||cur.photo||cur.tile}" alt="">`:''}${clip?`<${cur.media.kind==='audio'?'audio':'video'} class="td-clip" src="${esc(clip)}" playsinline preload="auto" ${p.stage?'muted':''}></${cur.media.kind==='audio'?'audio':'video'}>`:''}
          <div class="td-ctl" ${!cur.media||cur.media.kind==='image'?'hidden':''}><button class="td-pp" data-act="${p.stage?'tdCvPause':'galPvPause'}" aria-label="${p.paused?'Play':'Pause'}">${p.paused?TD_PLAY:TD_PAUSE}</button><span class="td-track"><span class="td-fill ${clip?'live':''} ${p.paused?'paused':''}" style="--d:${GAL_SAMPLE_MS}ms"></span></span></div></div>
        <p class="td-pd">${esc(cur.caption[lang]||cur.caption.en)}</p>
        <button class="td-back" data-act="${p.stage?'tdCvBack':'galPvBack'}"><img src="td-assets/arrow-back.svg" alt=""><span>${esc(tdCta(cur,lang))}</span></button></div></div>`:'';
  const to=p.timeout!=null?kTimeout(lang,p.timeout).replace('data-act="toYes"','data-act="galToYes"').replace('data-act="toNo"','data-act="galToNo"'):'';
  return `<div class="kscene td-k ${st.orientation==='Portrait'?'portrait':''}" style="--bgc:${st.bgColour}">
    <div class="td-bg"></div>${logo}
    ${langDd({id:p.stage?'tdk':'gal',cur:zh?'zh':'en',pick:p.stage?'tdLang':'galPvLangPick',size:'kiosk',cls:'td-kl',label:p.stage?'Preview language':'Language'})}
    <div class="td-scroll" data-keep="td-scroll-${p.stage?'cv':'pv'}"><div class="td-head"><h1>${esc(sc.landing.title[lang]||sc.landing.title.en)}</h1><p>${esc(sc.landing.desc[lang]||sc.landing.desc.en)}</p></div>
    ${grid}</div>${play}${to}</div>`;
}
/* ---------- Collections Wall kiosk (Figma Templates 4960:187964, V2 Dec 2026). 1u = 1 Figma px of the 3240 x 1920 wall ----------
   Three portrait displays side by side show one wall: six rows of artefacts flowing right to left.
   Tapping an artefact opens the card stack on that display only (p.panes[0..2]), so three visitors can browse at once.
   The stack: two titles before, the artefact card, two titles after. Scroll, swipe or tap a title to move. */
const CW_ROWN=6,CW_SPEED=42/* u per second */,CW_T0=Date.now();
const cwImgKey=x=>(x.thumb||'').replace(/^.*\/|\.jpg$/g,'');
/* drafts saved before the V2 wall: black wall, no logo, dark text for the white card, sample materials (once per draft) */
/* one image per artefact: x.thumb is the image, x.media only describes that same file (Catalogue and exports read it) */
function cwSetImage(x,url,file){Object.assign(x,{thumb:url||null,thumbName:url?file:'',media:url?{file,kind:'image',dur:''}:null,photo:null,still:null})}
function cwOneImage(){const g=GAL.cw;if(g.v3)return;g.v3=true;g.screens.forEach(sc=>sc.items.forEach(x=>{const u=x.thumb||x.photo||x.still;cwSetImage(x,u,x.thumb&&x.thumbName||'artefact.jpg')}))}
function cwUpgrade(){cwOneImage();const g=GAL.cw;
  if(!g.v4){g.v4=true;g.screens.forEach(sc=>sc.items.forEach(x=>{if(x.details&&(x.details.cat==null||x.details.cat===CW_CATS[CW_CAT[cwImgKey(x)]]))x.details.cat=''}))}
  if(g.v2)return;g.v2=true;
  g.screens.forEach(sc=>{if((sc.settings.bgColour||'').toLowerCase()==='#11162d')sc.settings.bgColour='#000000';sc.settings.showLogo=false;
    sc.items.forEach(x=>{if(x.details&&x.details.material==null)x.details.material=CW_MAT[cwImgKey(x)]||''})});
  Object.entries(g.ts||{}).forEach(([f,s])=>{if((s.fc||'').toLowerCase()==='#fef6eb')s.fc=TS_FIELDS.cw[f][1]})}
const cwName=(x,lang)=>esc(x.title[lang]||x.title.en||'Untitled');
function cwTile(x,lang,copy){
  return `<button class="cw-tile" data-act="cwOpen" data-arg="${x.id}" aria-label="${cwName(x,lang)}" ${copy?'tabindex="-1" aria-hidden="true"':''}>${x.thumb?`<img src="${x.thumb}" alt="">`:`<span class="cw-ph" style="background:${x.tone||'#d4d4d4'}">${galKindChip(x.media?.kind||'image')}</span>`}</button>`}
/* Where each row is and which way it moves, per screen, so a new Flow direction carries on from the same spot:
   a row that has to turn slows down, stops and picks up speed the other way over CW_TURN seconds. Positions are in seconds of travel */
const CW_TURN=1.6,CW_MOVE={};
function cwRowAt(m,now=Date.now()){const t=(now-m.t0)/1000,u=Math.min(1,t/CW_TURN);
  return {pos:m.off+m.v0*t+(m.dir-m.v0)*(CW_TURN*(u*u*u-u*u*u*u/2)+Math.max(0,t-CW_TURN)),v:m.v0+(m.dir-m.v0)*(3*u*u-2*u*u*u),turning:u<1&&m.v0!==m.dir}}
function cwRowMove(id,r,dir){const k=id+'|'+r,m=CW_MOVE[k];
  if(!m)return CW_MOVE[k]={off:(r%2)*3.5,v0:dir,dir,t0:CW_T0};
  if(m.dir!==dir){const now=Date.now(),a=cwRowAt(m,now);CW_MOVE[k]={off:a.pos,v0:a.v,dir,t0:now};cwTurn()}
  return CW_MOVE[k]}
const cwMod=(a,b)=>((a%b)+b)%b,cwElapsed=(m,dur)=>{const p=cwMod(cwRowAt(m).pos,dur);return m.dir<0?dur-p:p};/* how far into its CSS animation a row is */
let cwTurnRaf=0;
function cwTurn(){if(cwTurnRaf)return;const step=()=>{cwTurnRaf=0;let more=false;
    document.querySelectorAll('.cw-row[data-mv]').forEach(el=>{const m=CW_MOVE[el.dataset.mv];if(!m)return;const a=el.getAnimations()[0];
      if(a){const t=a.effect.getTiming();a.currentTime=cwMod(t.delay+cwElapsed(m,t.duration/1000)*1000,t.duration)}/* never below 0: there the row would stand at its start */});
    for(const k in CW_MOVE)if(cwRowAt(CW_MOVE[k]).turning)more=true;
    if(more)cwTurnRaf=requestAnimationFrame(step)};cwTurnRaf=requestAnimationFrame(step)}
/* each row starts at a different artefact; a short list repeats so the wall is always full */
function cwRows(items,flow,first,id){/* flow: the way the rows move. Left (default), Right, or Alternating (every other row the opposite way, first = the way the top row moves, Left by default) */const n=items.length;if(!n)return '';
  const take=n<16?Math.ceil(16/n)*n:Math.max(16,Math.ceil(n/CW_ROWN));
  return Array.from({length:CW_ROWN},(_,r)=>{const at=Math.floor(r*n/CW_ROWN),row=Array.from({length:take},(_,j)=>items[(at+j)%n]),dur=+(take*360/CW_SPEED).toFixed(1),dir=flow==='Right'||(flow==='Alternating'&&r%2===(first==='Right'?0:1))?-1:1,m=cwRowMove(id,r,dir);
    return `<div class="cw-row" data-mv="${id}|${r}" style="--dur:${dur}s;animation-delay:-${cwElapsed(m,dur).toFixed(3)}s${dir<0?';animation-direction:reverse':''}">${row.map(x=>cwTile(x,'en')).join('')}${row.map(x=>cwTile(x,'en',1)).join('')}</div>`}).join('')}
function cwPane(p,i,items,st){
  const pn=p.panes[i],to=p.timeout!=null&&(p.act??1)===i,cur=pn&&items.find(x=>x.id===pn.id);
  if(!cur&&!to)return `<div class="cw-pane"></div>`;
  const ov=`<div class="cw-ov" ${to?'':`data-act="cwClose" data-arg="${i}"`}></div>`;
  if(to)return `<div class="cw-pane on">${ov}${kTimeout(pn?.lang||'en',p.timeout).replace('data-act="toYes"','data-act="galToYes"').replace('data-act="toNo"','data-act="galToNo"')}</div>`;
  const lang=pn.lang||'en',zh=lang==='zh',n=items.length,k=items.indexOf(cur),d=cur.details||{},liked=!!p.liked[cur.id],ts=GAL.cw.ts;
  const pill=(off,c)=>{const x=items[(k+off+n*2)%n];return `<button class="cw-pill ${c}" data-act="cwStep" data-arg="${i}|${off}"><span>${cwName(x,lang)}</span></button>`};
  const F=[['date',zh?'年份/期间':'Year/Period'],['material',zh?'材料':'Material'],['acc',zh?'登录号':'Accession No.']].filter(([f])=>d[f]);
  const burst=pn.burst;pn.burst=false;
  return `<div class="cw-pane on ${zh?'zh':''}" data-pane="${i}" role="dialog" aria-label="${cwName(cur,lang)}">${ov}
    <div class="cw-mask"><div class="cw-set">${n>4?pill(-2,'far'):''}${n>2?pill(-1,'near'):''}
      <article class="cw-card"><div class="cw-img">${cur.thumb?`<img src="${cur.thumb}" alt="">`:`<span class="cw-ph" style="background:${cur.tone||'#d4d4d4'}">${galKindChip(cur.media?.kind||'image')}</span>`}</div><i class="cw-fade"></i>
        <div class="cw-txt"><h2 style="${tsCss('cw','title')}">${cwName(cur,lang)}</h2>
          <div class="cw-info"><div class="cw-dd">${F.map(([f,l])=>`<div><b>${l}</b><span style="${tsCss('cw','details')}">${esc(d[f])}</span></div>`).join('')}</div>
            ${st.likes!==false?`<button class="cw-like" data-act="cwLike" data-arg="${i}" aria-pressed="${liked}" aria-label="Like"><img src="cw-assets/card-heart${liked?'-on':''}.svg" alt=""><b>${(cur.likes||0)+(liked?1:0)}</b>${burst?`<span class="cw-burst" aria-hidden="true">${[0,1,2,3,4].map(b=>`<img src="cw-assets/card-heart-on.svg" alt="" style="--b:${b}">`).join('')}</span>`:''}</button>`:''}</div>
          <p class="cw-cap" style="${tsCss('cw','caption')}">${esc(cur.caption[lang]||cur.caption.en)}</p>
          ${d.credit?`<p class="cw-cr">${zh?'收藏单位：':'Collection of '}<span>${esc(d.credit)}</span></p>`:''}</div>
        <button class="cw-x" data-act="cwClose" data-arg="${i}" aria-label="Close artefact"><img src="cw-assets/card-close.svg" alt=""></button>
        ${langDd({id:'cw'+i,cur:lang,pick:'cwLang',size:'kiosk',scale:80/57.6,cls:'cw-kl'})}</article>
      ${n>1?pill(1,'near'):''}${n>3?pill(2,'far'):''}</div></div>
    ${n>1&&!pn.moved?`<div class="cw-prompt" style="--t0:-${((Date.now()-(p.stage?CW_T0:pn.t0||Date.now()))/1000%10).toFixed(2)}s" aria-hidden="true"><i></i><div><img src="cw-assets/scroll-hand.svg" alt=""><b>${zh?'滑动查看其他文物':'Scroll to view other artefacts'}</b></div></div>`:''}</div>`}
function cwKiosk(p){
  const sc=galScr('cw'),st=sc.settings,items=sc.items;p.liked=p.liked||{};
  p.panes=p.panes||[null,null,null];
  const url=logoOn(st)&&secLogoUrl(GAL.cw.section),logo=url?`<img class="cw-logo p-${(st.logoPlace||'Top left').toLowerCase().replace(' ','-')}" src="${url}" alt="Exhibition logo">`:'';
  return `<div class="kscene cw-k" style="--bgc:${st.bgColour||'#000000'}"><div class="cw-wall">${cwRows(items,st.flow,st.flowFirst,GAL.cw.screens.indexOf(sc))}</div>${logo}${[0,1,2].map(i=>cwPane(p,i,items,st)).join('')}</div>`;
}
const cwBusy=p=>p&&p.t==='cw'&&(p.panes||[]).some(Boolean);
Object.assign(ACT,{
  /* the card opens on the display the visitor tapped */
  cwOpen(id,el,e){const p=S.galPv;if(!p||p.timeout!=null)return;const k=el.closest('.cw-k').getBoundingClientRect(),r=el.getBoundingClientRect(),x=e&&e.clientX?e.clientX:r.left+r.width/2;
    const i=Math.max(0,Math.min(2,Math.floor((x-k.left)/k.width*3)));p.act=i;p.panes[i]={id,lang:p.lang||'en',t0:Date.now()};render();galIdleArm()},
  cwClose(i){const p=S.galPv;if(!p)return;p.panes[+i]=null;S.klOpen=null;render();galIdleArm()},
  cwStep(a){const [i,d]=a.split('|').map(Number),p=S.galPv,pn=p?.panes?.[i];if(!pn)return;const it=galScr('cw').items,n=it.length;
    Object.assign(pn,{id:it[(it.findIndex(x=>x.id===pn.id)+d+n*2)%n].id,dir:d,moved:true});p.act=i;S.klOpen=null;render()},
  cwLike(i){const p=S.galPv,pn=p?.panes?.[+i];if(!pn)return;p.act=+i;p.liked[pn.id]=!p.liked[pn.id];pn.burst=p.liked[pn.id];render()},
  cwLang(k){const p=S.galPv,i=+String(S.klOpen||'cw1').slice(2);if(p?.panes?.[i]){p.panes[i].lang=k;p.act=i}S.klOpen=null;render()}
});
/* opening, closing, and scrolling or dragging between artefacts: js/41 cwFading and cwGo */
const GAL_SAMPLE_MS=12000;
function galPreview(){
  const p=S.galPv;if(!p)return '';const g=GAL[p.t],sc=galScr(p.t);
  return `<div class="pv gal-pv" role="dialog" aria-label="Preview of ${esc(g.tpl)}">${p.t==='th'?tdKiosk(p):cwKiosk(p)}
    ${pvBar([['Show session timeout',PV_TIMER,'galToShow'],['Close preview',PV_X,'galPvClose']])}</div>`;
}
function galIdleArm(){clearTimeout(galIdleArm.t);const p=S.galPv;if(!p||p.timeout!=null)return;if(p.open!=null&&!p.paused&&p.t==='th'){const v=document.querySelector('.gal-pv .td-clip');if(v&&!v.error)return;/* a real clip closes the story when it ends (js/40) */const left=Math.max(0,GAL_SAMPLE_MS-(Date.now()-(p.started||Date.now())));galIdleArm.t=setTimeout(()=>{if(S.galPv&&S.galPv.open!=null&&!S.galPv.paused){S.galPv.open=null;S.galPv.sel=null;render();galIdleArm()}},left);return}if(p.t==='cw'&&!cwBusy(p))return;/* nobody is using the wall */const sec=galScr(p.t).settings.timer??5;if(!sec)return;galIdleArm.t=setTimeout(galToStart,sec*1000)}
function galToStart(){const p=S.galPv;if(!p)return;TIMEOUT_COUNT=toCountOf(galScr(p.t).settings);p.timeout=TIMEOUT_COUNT;render();clearInterval(galToStart.t);galToStart.t=setInterval(()=>{if(!S.galPv||S.galPv.timeout==null){clearInterval(galToStart.t);return}S.galPv.timeout--;if(S.galPv.timeout<=0){galToEnd();return}const n=document.getElementById('kto-n'),r=document.getElementById('kto-ring');if(n)n.textContent=S.galPv.timeout;if(r)r.style.setProperty('--p',S.galPv.timeout/TIMEOUT_COUNT)},1000)}
function galToEnd(){clearInterval(galToStart.t);const p=S.galPv;if(!p)return;if(p.t==='cw'){p.panes[p.act??1]=null;p.timeout=null;render();galIdleArm();toast('Session ended. That display is back on the wall.');return}Object.assign(p,{timeout:null,open:null,sel:null,paused:false,panel:null,cat:'all',liked:{}});render();galIdleArm();toast('Session ended. The screen is back at the start.')}
['pointermove','pointerdown','keydown','wheel'].forEach(ev=>document.addEventListener(ev,()=>{if(S.galPv&&S.galPv.timeout==null)galIdleArm()},{passive:true}));

Object.assign(ACT,{
  galScreen(a){const [t,i]=a.split('|');GAL[t].cur=+i;render()},
  galAddScreen(t){const g=GAL[t];if(g.screens.length>=MAX_SCREENS){toast(`A section can have up to ${MAX_SCREENS} screens.`);return}const name=nextScreenName(g.screens.map(x=>x.name)),st=clone(g.screens[0].settings);st.screenId=String((t==='th'?200:300)+g.screens.length+1);g.screens.push({name,settings:st,landing:t==='th'?{title:L2(''),desc:L2('')}:null,items:[]});g.cur=g.screens.length-1;galTouch(t);toast(`${name} added.`);render()},
  galSectionDlg(t){t=GAL[t]?t:S.sec;const src=GAL[t].section;S.modal={kind:'secDetails',target:t,pick:false,draft:clone(src),orig:JSON.stringify(src)};render()},
  galDel(a){const [t,id]=a.split('|'),sc=galScr(t),i=sc.items.findIndex(x=>x.id===id);if(i<0)return;if(S.modal?.id===id)S.modal=null;const [x]=sc.items.splice(i,1);galTouch(t);toast(`${x.title.en||'Media'} deleted.`,()=>{sc.items.splice(i,0,x)});render()},
  galCustomise(t){S.modal={kind:'galCustomise',t,draft:clone(galScr(t).settings)};render()},
  galcFlow(v){const [flow,first]=v.split('|'),d=S.modal.draft;d.flow=flow;if(first)d.flowFirst=first;else delete d.flowFirst;render()},
  galcSet(a){const [k,v]=a.split('|');S.modal.draft[k]=v;render()},
  galcBg(){S.modal.draft.bg=S.modal.draft.bg?null:'background.jpg';render()},
  galcSave(){const m=S.modal;galScr(m.t).settings=m.draft;galTouch(m.t);S.modal=null;toast('Screen settings saved.');render()},
  galPreview(t){S.galPv={t,open:null,sel:null,lang:'en',paused:false,timeout:null};render();galIdleArm()},
  galPvClose(){clearTimeout(galIdleArm.t);clearInterval(galToStart.t);clearTimeout(ACT.galPvOpen.t);S.galPv=null;render()},
  galPvOpen(id){const p=S.galPv;if(!p)return;p.sel=id;if(p.t==='th')tdTilt(id,'.gal-pv');else render();clearTimeout(ACT.galPvOpen.t);ACT.galPvOpen.t=setTimeout(()=>{if(!S.galPv)return;p.open=id;p.paused=false;p.started=Date.now();render();if(p.t==='th')p.sel=null;galIdleArm()},p.t==='th'?TD_TAP_MS:0)},
  galPvBack(){const p=S.galPv;p.open=null;p.sel=null;p.panel=null;render();galIdleArm()},
  galPvPause(){const p=S.galPv;if(p.paused)p.started=Date.now()-(p.pausedAt||0);else p.pausedAt=Date.now()-(p.started||Date.now());p.paused=!p.paused;render();galIdleArm()},
  galPvLang(){const p=S.galPv;p.lang=p.lang==='en'?'zh':'en';render()},
  galToShow(){galToStart()},
  galToYes(){clearInterval(galToStart.t);S.galPv.timeout=null;render();galIdleArm()},
  galToNo(){galToEnd()}
});
/* inputs for the gallery drawers/modals */

