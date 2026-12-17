/* ===== Edit text on the preview canvas (every CMS template) =====
   Any text on the preview canvas that is also a text field in the side panel can be edited in place:
     hover   → text ( I ) cursor
     press   → editing straight away: one 1.5px stroke, a "Text" tag and a blinking caret where you pressed
               (past the last letter = at the end); press again or use the arrow keys to move it
     Enter (one-line fields) / click outside → keep · Esc → cancel
   Canvas text is linked to its panel field by matching the text, so no template needs extra markup.
   Text the open panel has no field for (a page style is open, or a list is showing) is linked to its data by cteData().
   The panel field follows live while you type; on finish the field fires its normal input/change events,
   so each template saves and re-renders exactly as if you had typed in the panel. */
const CTE={sel:null,edit:null,box:null,raf:0};
const cteNorm=s=>(s||'').replace(/\s+/g,' ').trim();
/* the text a field puts on the canvas: its value, or (empty field) the placeholder the canvas falls back to */
const cteTxt=el=>el.querySelector('br')?cteNorm(el.innerText):cteNorm(el.textContent);
const cteVal=f=>cteNorm(f.value)||cteNorm(f.placeholder);
const CTE_SKIP='.td-scroll:has(~.td-play),.cc-head,.cc-bot,.cc-tools,.lang-dd,.icard,.ui-tip,input,textarea,select,[contenteditable="false"]';
/* a stand-in for a panel field, for canvas text the open panel shows no field for. Writes to the item itself, then redraws */
function cteDataField(o,lang,max,multi,save){if(!o)return null;const ph=o.en||'';
  return {isConnected:true,tagName:multi?'TEXTAREA':'INPUT',value:o[lang]||'',placeholder:ph,getAttribute:a=>a==='maxlength'?max:null,blur(){},
    dispatchEvent(e){if(e.type==='change'){o[lang]=this.value;save();render()}}}}
function cteData(){if(S.page!=='editor')return [];
  if(S.sec==='th'){const d=S.td,l=d.lang,t=()=>galTouch('th'),sc=galScr('th'),it=sc.items,pg=d.pg?.role,x=pg==='landing'?null:it.find(i=>i.id===d.view)||(pg==='story'?it[0]:null);
    const c=x&&{...tdCtaOf(x)};
    return x?[cteDataField(x.title,l,64,false,t),cteDataField(x.caption,l,300,true,t),cteDataField(c,l,TD_CTA_MAX,false,()=>{x.cta=c;t()})]
      :[...(pg==='landing'?[]:[cteDataField(sc.landing?.title,l,48,false,t),cteDataField(sc.landing?.desc,l,300,true,t)]),...it.map(i=>cteDataField(i.title,l,64,false,t))]}
  if(S.sec==='cw'){const d=S.cwp,it=galScr('cw').items,x=it.find(i=>i.id===d.view)||(d.pg?it[0]:null),t=()=>galTouch('cw');if(!x)return [];
    const det=k=>x.details?.[k]?{isConnected:true,tagName:'INPUT',value:x.details[k],placeholder:'',getAttribute:()=>null,blur(){},dispatchEvent(e){if(e.type==='change'){x.details[k]=this.value;t();render()}}}:null;
    return [cteDataField(x.title,d.lang,64,false,t),cteDataField(x.caption,d.lang,300,true,t),...['date','material','acc','credit'].map(det)]}
  if(S.sec==='md'){const m=S.md,s=mdStageItem(),x=s&&mdItemOf(s.id),l=m.lang||'en';if(!x)return [];
    /* a page style works on a copy of the item: keep the copy in step, so the wording never counts as a style change */
    const sync=k=>()=>{if(m.draft?.id===x.id){m.draft[k]=clone(x[k]);const o=JSON.parse(m.orig);o[k]=clone(x[k]);m.orig=JSON.stringify(o)}mdTouch()};
    return [['title',80],['desc',300,true],['details',300,true]].map(([k,n,multi])=>cteDataField(x[k],l,n,multi,sync(k)))}
  if(S.sec==='map'){const l=S.stageLang||'en',pg=S.panelTab==='pages'&&S.imPg?.draft?S.imPg.role:null;
    if(pg==='hotspot'){const h=scr().hotspots[0]||imAllHs()[0];return h?[['title',80],['desc',300,true],['details',300,true]].map(([k,n,multi])=>cteDataField(h[k],l,n,multi,touch)):[]}
    if(pg||S.drawer)return [];const p=imPages().map,k=l==='zh'?'hintZh':'hintText';
    return [{isConnected:true,tagName:'INPUT',value:imPgHintText(p,l),placeholder:'',getAttribute:a=>a==='maxlength'?80:null,blur(){},dispatchEvent(e){if(e.type==='change'){p[k]=this.value;touch();render()}}}]}
  return []}
/* panel fields come last, so they win when both hold the same text */
function cteFields(){return [...cteData().filter(f=>f&&cteVal(f)),...ctePanelFields()]}
function ctePanelFields(){return [...document.querySelectorAll('.work aside.panel input:not([type]),.work aside.panel input[type=text],.work aside.panel textarea')]
  .filter(f=>!f.disabled&&!f.readOnly&&cteVal(f)&&f.offsetParent!==null&&!f.closest('.lang-dd,[role=search],.fss'))}
function cteCanvasOf(el){const w=el.closest?.('.work');if(!w||el.closest('aside')||el.closest(CTE_SKIP))return null;return w}
function cteBusy(){return S.mode||S.l3?.mode||S.pan||S.preview||document.querySelector('.scrim,[aria-modal="true"]')}/* a real pop-up on screen (S.modal is also the gallery's panel editor) */
/* innermost canvas element (from the pressed node up) whose text equals a panel field's value */
function cteLink(t){if(!t||t.nodeType!==1||cteBusy()||!cteCanvasOf(t))return null;
  const fs=cteFields();if(!fs.length)return null;const vals=new Map();fs.forEach(f=>{const v=cteVal(f);if(!vals.has(v)||cteNorm(f.value))vals.set(v,f)});
  for(let el=t;el&&!el.matches('.work');el=el.parentElement){if(el.matches('aside'))return null;
    if(el.querySelector('input,textarea,select,img,svg,video,model-viewer'))return null;/* text boxes only, never a whole card */
    const f=vals.get(cteTxt(el));if(f)return {el,f,val:cteVal(f),idx:fs.indexOf(f)}}
  return null}
/* text under the pointer, also when it lets clicks through (e.g. the Full View title over the 3D model) */
function cteLinkAt(x,y,t){const l=cteLink(t);if(l)return l;if(cteBusy())return null;
  const w=document.querySelector('.work');if(!w)return null;const fs=cteFields();if(!fs.length)return null;
  const vals=new Map();fs.forEach(f=>{const v=cteVal(f);if(!vals.has(v)||cteNorm(f.value))vals.set(v,f)});
  let best=null,ba=Infinity;
  for(const el of w.querySelectorAll('*')){if(el.closest('aside')||el.closest(CTE_SKIP))continue;
    const r=el.getBoundingClientRect();if(!r.width||x<r.left||x>r.right||y<r.top||y>r.bottom)continue;
    const f=vals.get(cteTxt(el));if(!f||el.querySelector('input,textarea,select,img,svg,video,model-viewer'))continue;
    const a=r.width*r.height;if(a<ba){ba=a;best={el,f,val:cteVal(f),idx:fs.indexOf(f)}}}
  return best}
/* canvas text whose field isn't on the panel yet (e.g. a list is showing): open the panel row that names it */
const CTE_NOROW=/del|dup|more|remove|lang|tab|close|back|add|upload|replace|status|menu|collapse/i;
/* smallest text box under the pointer (preview scenes often let clicks through, so go by position) */
function cteTextAt(x,y,t){const w=document.querySelector('.work');if(!w)return '';let best='',ba=Infinity;
  for(const el of w.querySelectorAll('.pc-shell *')){if(el.closest(CTE_SKIP))continue;const r=el.getBoundingClientRect();
    if(!r.width||x<r.left||x>r.right||y<r.top||y>r.bottom)continue;const v=cteTxt(el);if(v.length<3||v.length>200)continue;
    const a=r.width*r.height;if(a<ba){ba=a;best=v}}
  return best}
function ctePanelRow(v){if(!v)return null;for(const r of document.querySelectorAll('.work aside [data-act]')){if(CTE_NOROW.test(r.dataset.act)||r.matches('input,textarea'))continue;
    if(cteNorm(r.innerText).includes(v))return r}return null}
function cteRefind(s){if(s.f.isConnected)return s.f;const fs=cteFields();return fs.findLast(f=>cteVal(f)===s.val)||fs[s.idx]||null}
/* stroke + tag drawn as a fixed overlay, so it never changes the text's layout and is never clipped */
function cteDraw(){cancelAnimationFrame(CTE.raf);const s=CTE.edit||CTE.sel;
  if(!s||!s.el.isConnected){if(CTE.box)CTE.box.hidden=true;return}
  if(!CTE.box){CTE.box=document.createElement('div');CTE.box.className='cte-box';CTE.box.innerHTML='<span class="cte-tag">Text</span><i class="cte-caret" hidden></i>';document.body.appendChild(CTE.box)}
  const g=document.createRange();g.selectNodeContents(s.el);let r=g.getBoundingClientRect();if(!r.width)r=s.el.getBoundingClientRect();const p=4;/* hug the words, not a full-width text block */Object.assign(CTE.box.style,{left:r.left-p+'px',top:r.top-p+'px',width:r.width+p*2+'px',height:r.height+p*2+'px'});
  CTE.box.hidden=false;CTE.box.classList.toggle('editing',!!CTE.edit);cteCaretDraw(r.left-p,r.top-p);CTE.raf=requestAnimationFrame(cteDraw)}
function cteSelect(s){cteDeselect();CTE.sel=s;s.el.classList.add('cte-on');cteDraw()}
function cteDeselect(){if(CTE.edit)cteFinish(true);if(CTE.sel?.el)CTE.sel.el.classList.remove('cte-on');CTE.sel=null;cteDraw()}
/* our own caret: the browser's is 1px wide and easy to lose on a photo. 2px, in the text's colour, solid while it moves, then blinking.
   When the browser can't say where the caret is (an empty line), its own caret shows instead */
function cteCaretDraw(ox,oy){const c=CTE.box.querySelector('.cte-caret'),el=CTE.edit?.el,s=getSelection();let q=null;
  if(el&&s.rangeCount&&s.isCollapsed&&el.contains(s.anchorNode)){const g=s.getRangeAt(0);q=[...g.getClientRects()].pop();
    if(!q&&s.anchorNode.nodeType===3&&s.anchorOffset){const b=document.createRange();b.setStart(s.anchorNode,s.anchorOffset-1);b.setEnd(s.anchorNode,s.anchorOffset);const k=b.toString()==='\n'?null:[...b.getClientRects()].pop();if(k)q={left:k.right,top:k.top,height:k.height}}}
  c.hidden=!q?.height;el?.classList.toggle('cte-own',!c.hidden);if(c.hidden){CTE.at='';return}
  const at=[s.anchorOffset,Math.round(q.left-ox),Math.round(q.top-oy)].join();
  Object.assign(c.style,{left:q.left-ox-1-1.5+'px',top:q.top-oy-1.5+'px',height:q.height+'px',background:getComputedStyle(el).color});
  if(at!==CTE.at){CTE.at=at;c.getAnimations().forEach(a=>{a.currentTime=0})}}
/* caret where you pressed; if something else covers the words there, at the nearest letter; off to the right = the end */
function cteCaretAt(el,x,y){const p=document.caretPositionFromPoint?.(x,y),r=p?{n:p.offsetNode,o:p.offset}:(g=>g&&{n:g.startContainer,o:g.startOffset})(document.caretRangeFromPoint?.(x,y));
  let n=r?.n,o=r?.o;
  if(!n||!el.contains(n)){n=null;let bd=Infinity;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),g=document.createRange();
    for(let t;t=w.nextNode();)for(let i=0;i<t.length;i++){g.setStart(t,i);g.setEnd(t,i+1);const b=g.getBoundingClientRect();if(!b.width)continue;
      [[b.left,i],[b.right,i+1]].forEach(([cx,ci])=>{const d=Math.abs(cx-x)+Math.max(b.top-y,0,y-b.bottom)*20;if(d<bd){bd=d;n=t;o=ci}})}}
  const g=document.createRange();if(n)g.setStart(n,o);else g.selectNodeContents(el);g.collapse(!!n);const s=getSelection();s.removeAllRanges();s.addRange(g)}
function cteStartEdit(x,y){const s=CTE.sel;if(!s)return;const el=s.el;
  CTE.edit={...s,orig:el.textContent,origHTML:el.innerHTML,origF:s.f.value,multi:s.f.tagName==='TEXTAREA',max:+s.f.getAttribute('maxlength')||0};
  const ia=el.closest('[inert]');if(ia){ia.inert=false;CTE.edit.inertEl=ia}/* preview scenes are inert; lift it only while typing */
  el.setAttribute('contenteditable','plaintext-only');el.spellcheck=false;el.classList.add('cte-editing');CTE.edit.was=el.innerText;el.focus({preventScroll:true});cteCaretAt(el,x,y);cteDraw()}
function cteFinish(keep){const e=CTE.edit;if(!e)return;CTE.edit=null;const el=e.el;if(e.inertEl?.isConnected)e.inertEl.inert=true;
  el.removeAttribute('contenteditable');el.classList.remove('cte-editing','cte-own');
  const txt=e.multi?el.innerText.replace(/\n{3,}/g,'\n\n').trim():cteNorm(el.innerText);
  if(!keep||!txt){el.innerHTML=e.origHTML;cteDraw();return}
  const f=cteRefind(e);if(!f||txt===e.val)return cteDraw();
  CTE.sel={...e,val:cteNorm(txt)};/* stay selected on the new text after the template re-renders */
  f.value=txt;f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}));
  if(f.isConnected)f.blur?.();cteRelink()}
/* after a re-render the old element is gone: find the same text again so the selection stays */
function cteRelink(){const s=CTE.sel;if(!s||s.el.isConnected)return cteDraw();
  const w=document.querySelector('.work');let hit=null;
  if(w)for(const el of w.querySelectorAll('*')){if(el.closest('aside')||el.closest(CTE_SKIP)||el.children.length&&[...el.children].some(c=>cteTxt(c)===s.val))continue;
    if(cteTxt(el)===s.val&&!el.querySelector('input,textarea,img,svg,video')){hit=el;break}}
  if(!hit){CTE.sel=null;return cteDraw()}
  const f=cteFields().findLast(x=>cteVal(x)===s.val);CTE.sel={...s,el:hit,f:f||s.f};hit.classList.add('cte-on');cteDraw()}
{const _r=render;render=function(){if(CTE.edit)cteFinish(true);const r=_r.apply(this,arguments);if(CTE.sel)cteRelink();return r}}

/* hover: text cursor on linked canvas text */
let cteHov=null;
let cteMv=0;
document.addEventListener('pointermove',e=>{if(cteMv)return;const x=e.clientX,y=e.clientY,t=e.target;cteMv=requestAnimationFrame(()=>{cteMv=0;
  const l=CTE.edit||e.buttons?null:cteLinkAt(x,y,t);const el=l?.el||null;
  document.querySelector('.work>.pc-shell')?.classList.toggle('cte-over',!!el);/* text cursor even when the text lets clicks through */
  if(el===cteHov)return;cteHov?.classList.remove('cte-hov');cteHov=el;el?.classList.add('cte-hov')})},true);
/* one press edits; the press never reaches the template (no hotspot opens, nothing is placed) */
document.addEventListener('pointerdown',e=>{if(e.button!==0)return;
  if(CTE.edit){if(CTE.edit.el.contains(e.target))return;const inCanvas=!!e.target.closest?.('.pc-shell');cteFinish(true);
    if(inCanvas&&!cteLinkAt(e.clientX,e.clientY,e.target)){e.stopPropagation();e.preventDefault();CTE.ate=true;setTimeout(()=>CTE.ate=false,600);cteDeselect();return}}/* a press that ends typing doesn't also tap the scene */
  const x=e.clientX,y=e.clientY,l=cteLinkAt(x,y,e.target);
  if(!l){if(CTE.sel&&!e.target.closest?.('.cte-box'))cteDeselect();
    const row=cteBusy()?null:ctePanelRow(cteTextAt(x,y,e.target));if(!row)return;
    e.stopPropagation();e.preventDefault();
    row.click();CTE.ate=true;setTimeout(()=>CTE.ate=false,600);/* open the row first, then swallow this press's own click */
    let n=0;const go=()=>{const m=cteLinkAt(x,y,document.elementFromPoint(x,y));if(m){cteSelect(m);cteStartEdit(x,y)}else if(++n<10)setTimeout(go,60)};setTimeout(go,30);return}
  e.stopPropagation();CTE.ate=true;setTimeout(()=>CTE.ate=false,600);
  e.preventDefault();if(CTE.sel?.el!==l.el)cteSelect(l);cteStartEdit(x,y)},true);
document.addEventListener('click',e=>{if(CTE.ate||e.target.closest?.('.cte-on,.cte-editing')){CTE.ate=false;e.stopImmediatePropagation();e.preventDefault()}},true);
document.addEventListener('mousedown',e=>{if(CTE.ate&&!e.target.closest?.('.cte-editing'))e.stopImmediatePropagation()},true);
/* typing: live copy into the panel field (no re-render mid-word), length limit, Enter / Esc */
document.addEventListener('input',e=>{const c=CTE.edit;if(!c||e.target!==c.el)return;e.stopImmediatePropagation();
  let t=c.el.innerText;
  if(c.max&&t.length>c.max){t=t.slice(0,c.max);c.el.textContent=t;const g=document.createRange();g.selectNodeContents(c.el);g.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(g)}
  const f=cteRefind(c);if(f)f.value=c.multi?t:cteNorm(t);cteDraw()},true);
document.addEventListener('keydown',e=>{const c=CTE.edit;
  if(!c){if(e.key==='Escape'&&CTE.sel){cteDeselect();e.stopPropagation()}else if(e.key==='Enter'&&CTE.sel&&!e.target.matches?.('input,textarea,[contenteditable]')){e.preventDefault();const r=CTE.sel.el.getBoundingClientRect();cteStartEdit(r.right-1,r.top+r.height/2)}return}
  if(e.target!==c.el)return;e.stopPropagation();
  if(e.key==='Escape'){e.preventDefault();const f=cteRefind(c);if(f)f.value=c.origF;cteFinish(false)}
  else if(e.key==='Enter'&&!c.multi){e.preventDefault();cteFinish(true)}},true);/* text areas: Enter = new line */
document.addEventListener('focusout',e=>{const c=CTE.edit;if(c&&e.target===c.el)setTimeout(()=>{if(CTE.edit===c&&document.activeElement!==c.el)cteFinish(true)},0)},true);
addEventListener('resize',cteDraw);
