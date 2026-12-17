/* Guided tour: coach marks that walk a first-time user through one complete edit:
   create an exhibition › pick a template (Moving Display) › add media › check it › save the draft.
   Start it from the ⚙ Preview menu › "Guided tour". The tour layer (#tour) sits outside #app, so
   render() never wipes it; it follows its target on every render, scroll and resize.
   Each step either waits for the curator to do the action (advance) or has a Next button (next). */
const TOUR_STEPS=[
  {t:'Create your first exhibition',b:'Everything you build lives inside an exhibition. Start by creating one.',
   sel:['.empty-st [data-act="exhsNew"]','[data-act="exhsNew"]'],side:'bottom',go:()=>!!S.ax,where:'exhs'},
  {t:'Give it a name',b:'Type the exhibition title visitors will see. You can fill in the other details later.',
   sel:['.ax-in'],side:'left',next:()=>!!(S.ax&&(S.ax.d.title.en||'').trim()),nextHint:'Type a name to continue'},
  {t:'Save it as a draft',b:'Saving keeps it private. Nothing goes live until it is published and approved.',
   sel:['[data-act="axSave"]'],side:'bottom',go:()=>!!(S.ax&&S.ax.key)||EXHS.length>0&&!S.ax},
  {t:'Close the panel',b:'Your exhibition is saved. Close this panel to see it on the Exhibitions page.',
   sel:['[data-act="axClose"]'],side:'left',go:()=>!S.ax},
  {t:'Open your exhibition',b:'Click the card to open it. This is where you add sections, one for each screen in the gallery.',
   sel:['.exs-grid [data-act="exhsOpen"]','[data-act="exhsOpen"]'],side:'right',go:()=>S.page==='exh'},
  {t:'Pick a template',b:'Each section uses one template. Choose Moving Display: a full-screen playlist of videos and images.',
   sel:['[data-act="xtPick"][data-arg="md"]'],side:'bottom',go:()=>!!document.querySelector('[data-act="xtUse"]')||!!S.as},
  {t:'Use this template',b:'Happy with Moving Display? Use it to create your section.',
   sel:['[data-act="xtUse"]'],side:'top',go:()=>!!S.as},
  {t:'Name your section',b:'Use the name your team calls this section, like "Gallery 1 entrance". You can rename it later.',
   sel:['[data-as="sec"]'],side:'bottom',next:()=>!!(S.as&&(document.querySelector('[data-as="sec"]')?.value||S.as.sec||'').trim()),nextHint:'Type a section name to continue',go:()=>S.as&&S.as.step===3},
  {t:'Continue to media',b:'Next, choose what plays on this screen.',
   sel:['[data-act="asNext"]'],side:'top',go:()=>S.as&&S.as.step===3},
  {t:'Add your media',b:'Drop in videos or images, or pick them from your Media Library. They play in the order you add them.',
   sel:['.as-drop'],side:'bottom',go:()=>S.as&&S.as.sel&&S.as.sel.length>0,sample:true},
  {t:'Create the section',b:'That is all you need. Click Done to create the section and its screen.',
   sel:['[data-act="asFinish"]:not([data-arg])'],side:'top',go:()=>S.as&&S.as.step==='done'},
  {t:'Open the editor',b:'Your section is ready. Open the editor to check how it plays.',
   sel:['[data-act="asOpenEditor"]'],side:'top',go:()=>S.page==='editor'},
  {t:'Choose how it plays',b:'Loop plays your media on repeat. Action-triggered waits for a visitor to tap Get Started on a landing page.',
   sel:['.md-pb'],side:'bottom',next:()=>true},
  {t:'Your media sequence',b:'This is the play order. Drag ⠿ to reorder, and use ＋ Add media to add more.',
   sel:['.md-list','.me-body'],side:'left',next:()=>true},
  {t:'Preview it full screen',b:'See exactly what visitors will see on the screen before you save.',
   sel:['[data-act="mdFull"]'],side:'top',next:()=>true},
  {t:'Save your draft',b:'Save draft keeps every change to this section. Publishing happens later, from the exhibition page.',
   sel:['[data-act="exhSaveAll"]'],side:'bottom',go:()=>TOUR.saved}
];
const TOUR={on:false,i:-1,saved:false,scrolled:-1};
function tourStart(){PM.open=false;
  if(!FT())setFT(true);
  [EXHS,MEDIA_LIB].forEach(a=>a.splice(0,a.length));
  Object.assign(S,{page:'exhs',ax:null,as:null,xtInfo:null,modal:null,sheet:false,drawer:null});
  Object.assign(TOUR,{on:true,i:-1,saved:false,scrolled:-1});render();pmRender();tourDraw()}
function tourEnd(){TOUR.on=false;TOUR.i=-1;tourDraw();pmRender()}
function tourGo(i){TOUR.i=i;TOUR.scrolled=-1;tourDraw()}
function tourTarget(st){for(const q of st.sel){const el=[...document.querySelectorAll(q)].find(e=>e.offsetParent||e.getClientRects().length);if(el)return el}return null}
const TOUR_HAND=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-.5V8.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a5 5 0 0 1-4-2l-3.1-4.2a1.5 1.5 0 0 1 2.3-1.9L9 14.5" fill="#fff" stroke="var(--text-primary)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function tourDraw(){
  let el=document.getElementById('tour');
  if(!el){el=document.createElement('div');el.id='tour';document.body.appendChild(el)}
  if(!TOUR.on){el.innerHTML='';el.className='';return}
  const n=TOUR_STEPS.length,i=TOUR.i;
  /* welcome and finish cards */
  if(i<0||i>=n){const first=i<0;el.className='tour on card';
    el.innerHTML=`<div class="tour-dim"></div><div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-h">
      <div class="tour-art" aria-hidden="true">${first?`<span class="ta-step"><b>1</b>Create an exhibition</span><span class="ta-arr">›</span><span class="ta-step"><b>2</b>Pick a template</span><span class="ta-arr">›</span><span class="ta-step"><b>3</b>Add media</span>`:`<span class="ta-ok"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`}</div>
      <div class="tour-cb"><span class="tour-tag">${first?'Guided tour':'Tour complete'}</span>
        <h2 id="tour-h">${first?'Set up your first screen':'Your first screen is saved'}</h2>
        <p>${first?`We'll walk you through one complete edit, step by step: about ${n} short steps. You do each step yourself, so you'll know the way next time.`:'It is saved as a draft inside your exhibition. When every section is ready, publish from the exhibition page so they all go live together.'}</p>
        <div class="tour-acts">${first?`<button class="btn" data-tour="end">Not now</button><button class="btn primary" data-tour="go">Start tour</button>`:`<button class="btn primary" data-tour="end">Done</button>`}</div></div></div>`;
    return}
  const st=TOUR_STEPS[i],t=tourTarget(st);
  if(t&&TOUR.scrolled!==i){TOUR.scrolled=i;const r=t.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-20)t.scrollIntoView({block:'center'})}
  const canNext=st.next?st.next():false,showNext=!!st.next;
  el.className='tour on';
  const bub=`<div class="tour-bub" role="dialog" aria-live="polite" aria-labelledby="tour-t">
    <div class="tour-bh"><span class="tour-tag">Step ${i+1} of ${n}</span><button class="tour-x" data-tour="end" aria-label="End tour">${IMG('x-16')}</button></div>
    <h3 id="tour-t">${st.t}</h3><p>${st.b}</p>
    ${st.sample?`<button class="tour-link" data-tour="sample">No files to hand? Use sample media</button>`:''}
    <div class="tour-bf"><span class="tour-prog" aria-hidden="true"><i style="width:${Math.round((i+1)/n*100)}%"></i></span><span class="tour-n">${i+1}/${n}</span>
      ${i>0&&TOUR_STEPS[i-1].next&&!TOUR_STEPS[i-1].go?`<button class="btn sm" data-tour="back">Back</button>`:''}
      ${showNext?`<button class="btn primary sm" data-tour="next" ${canNext?'':'disabled'} ${canNext?'':`title="${st.nextHint||''}"`}>${i===n-1?'Finish':'Next'}</button>`:`<span class="tour-wait">${TOUR_HAND}Click the highlighted ${/input|textarea/i.test(t?.tagName||'')?'field':'button'}</span>`}</div>
    <span class="tour-tail"></span></div>`;
  el.innerHTML=`<div class="tour-hole"></div>${bub}`;
  tourPlace(t,st.side);
}
function tourPlace(t,side){const el=document.getElementById('tour');if(!el)return;
  const hole=el.querySelector('.tour-hole'),bub=el.querySelector('.tour-bub'),tail=el.querySelector('.tour-tail'),pulse=el.querySelector('.tour-pulse');if(!bub)return;
  const W=innerWidth,H=innerHeight,G=14,pad=6;
  if(!t){hole.style.cssText='left:50%;top:50%;width:0;height:0';bub.style.left=(W-bub.offsetWidth)/2+'px';bub.style.top=(H-bub.offsetHeight)/2+'px';tail.style.display='none';return}
  const r=t.getBoundingClientRect(),rad=parseFloat(getComputedStyle(t).borderRadius)||8;
  hole.style.cssText=`left:${r.left-pad}px;top:${r.top-pad}px;width:${r.width+pad*2}px;height:${r.height+pad*2}px;border-radius:${Math.min(rad+pad,20)}px`;
  if(pulse){pulse.style.left=(r.left+r.width/2)+'px';pulse.style.top=(r.top+r.height/2)+'px'}
  const bw=bub.offsetWidth,bh=bub.offsetHeight;
  const fits={bottom:r.bottom+pad+G+bh<H,top:r.top-pad-G-bh>0,left:r.left-pad-G-bw>0,right:r.right+pad+G+bw<W};
  let s=fits[side]?side:['bottom','top','left','right'].find(k=>fits[k])||'bottom';
  let x,y;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  if(s==='bottom'||s==='top'){x=cl(r.left+r.width/2-bw/2,12,W-bw-12);y=s==='bottom'?r.bottom+pad+G:r.top-pad-G-bh}
  else{y=cl(r.top+r.height/2-bh/2,12,H-bh-12);x=s==='right'?r.right+pad+G:r.left-pad-G-bw}
  bub.style.left=x+'px';bub.style.top=y+'px';bub.dataset.side=s;tail.style.display='';
  if(s==='bottom'||s==='top'){tail.style.left=cl(r.left+r.width/2-x,22,bw-22)+'px';tail.style.top=''}
  else{tail.style.top=cl(r.top+r.height/2-y,22,bh-22)+'px';tail.style.left=''}
}
function tourTick(){if(!TOUR.on||TOUR.i<0||TOUR.i>=TOUR_STEPS.length)return;const st=TOUR_STEPS[TOUR.i];
  if(st.go&&st.go()){tourGo(TOUR.i+1);return}
  const b=document.querySelector('#tour [data-tour="next"]');if(b&&st.next){const ok=st.next();if(b.disabled===ok){tourDraw();return}}
  tourPlace(tourTarget(st),st.side)}
{const _r=render;render=function(){_r();if(TOUR.on)setTimeout(tourTick,0)}}
setInterval(()=>{if(TOUR.on)tourTick()},300);
addEventListener('resize',()=>TOUR.on&&tourDraw());
addEventListener('scroll',()=>{if(TOUR.on&&TOUR.i>=0&&TOUR.i<TOUR_STEPS.length){const st=TOUR_STEPS[TOUR.i];tourPlace(tourTarget(st),st.side)}},true);
document.addEventListener('input',()=>TOUR.on&&setTimeout(tourTick,0));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&TOUR.on&&!S.modal&&!S.as&&!S.ax)tourEnd()});
/* Save draft in the section editor finishes the tour */
{const _s=ACT.exhSaveAll;ACT.exhSaveAll=function(...a){const r=_s?_s.apply(this,a):undefined;if(TOUR.on)TOUR.saved=true;return r}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(!b)return;e.stopPropagation();const v=b.dataset.tour;
  if(v==='end')tourEnd();else if(v==='go')tourGo(0);
  else if(v==='next'){const n=TOUR.i+1;if(n>=TOUR_STEPS.length){TOUR.i=n;tourDraw()}else tourGo(n)}
  else if(v==='back')tourGo(TOUR.i-1);
  else if(v==='sample'){fetch('md-assets/md-1.jpg').then(r=>r.blob()).then(bl=>{asFiles('media',[new File([bl],'Heritage-opening.jpg',{type:'image/jpeg'})]);render()})}
},true);
/* the last step's go() is TOUR.saved: move to the finish card */
{const _g=tourGo;tourGo=function(i){if(i>=TOUR_STEPS.length){TOUR.i=TOUR_STEPS.length;tourDraw();return}_g(i)}}

/* ⚙ Preview menu: "Guided tour" above First-time user */
{const _p=pmRender;pmRender=function(){_p();const m=document.querySelector('#ut-toggle .pm-menu[aria-label="Preview as"]');if(!m)return;
  const first=m.querySelector('[data-ut="first"]');if(!first||m.querySelector('[data-ut="tour"]'))return;
  if(TOUR.on){m.querySelectorAll('[data-ut]').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-checked','false')})}
  first.insertAdjacentHTML('beforebegin',`<button role="menuitemradio" aria-checked="${TOUR.on}" class="${TOUR.on?'on':''}" data-ut="tour"><span class="pm-r" aria-hidden="true"></span><span class="pm-t"><b>Guided tour</b><small>First-time user, with step-by-step coach marks</small></span></button>`)}}
document.getElementById('ut-toggle').addEventListener('click',e=>{const u=e.target.closest('[data-ut]');if(!u)return;
  if(u.dataset.ut==='tour'){e.stopImmediatePropagation();tourStart()}else if(TOUR.on)tourEnd()},true);
