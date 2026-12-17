/* Text style controls on every template (same five as Moving Display: Weight · Text size · Text colour,
   then Line spacing · Letter spacing; same labels, same component look).
   - Thematic Display & Collections Wall: style lives on the template (GAL[t].ts[field]) so every item
     follows it, like Moving Display page styles. Both set it in Page styles (js/40-td-pages.js, js/41-cw-pages.js).
   - Interactive Map: per hotspot (its existing data), now with the full set for Title, Description,
     Additional details, plus one Alignment control for all text. */
const TS_FIELDS={
  th:{ltitle:['Landing title','#FEF6EB','Bold',35.7],ldesc:['Landing description','#FEF6EB','Regular',17.8],title:['Media title','#FEF6EB','Bold',35.7],caption:['Description','#FEF6EB','Regular',17.8]},
  cw:{title:['Name','#121212','Bold',37],caption:['Caption','#6B6B6B','Regular',20],details:['Catalogue details','#6B6B6B','Regular',18]}};
['th','cw'].forEach(t=>{const g=GAL[t];g.ts=g.ts||{};Object.entries(TS_FIELDS[t]).forEach(([f,[,c,w]])=>{if(!g.ts[f])g.ts[f]={w,fs:12,fc:c,lh:'Normal',ls:'Normal'}})});
/* while a page style is open (js/40, js/41) the controls and the preview use its draft */
const tsSrc=t=>t==='th'&&S.td?.pg?.draft?S.td.pg.draft.ts:t==='cw'&&S.cwp?.pg?S.cwp.pg.draft.ts:GAL[t].ts;
function tsCss(t,f,{size=true}={}){const s=tsSrc(t)[f],b=TS_FIELDS[t][f][3];
  return `font-weight:${TX_W[s.w]};${size?`font-size:calc(var(--u) * ${(b*s.fs/12).toFixed(2)});`:''}color:${s.fc};${s.lh!=='Normal'?`line-height:${TX_LH[s.lh]};`:''}${s.ls!=='Normal'?`letter-spacing:${TX_LS[s.ls]};`:''}`}
function tsDd(t,f,prop,label,opts,unit){const s=tsSrc(t)[f],id=`${t}|${f}|${prop}`,open=S.tsOpen===id,cur=s[prop];
  return `<div class="fcol ${prop==='fs'?'':'grow'}"><span class="label">${label}</span><button type="button" class="fss" data-act="tsOpen" data-arg="${id}" aria-haspopup="listbox" aria-expanded="${open}" aria-label="${label}: ${cur}"><span class="v">${cur}</span>${unit?`<span class="u">${unit}</span>`:''}${IMG('chev-down-16')}</button>
    ${open?`<div class="fsd ${prop==='fs'?'':'wide'}" role="listbox">${opts.map(v=>`<button type="button" role="option" class="${cur===v?'on':''}" data-act="tsPick" data-arg="${id}|${v}"><span>${v}</span>${cur===v?IMG('check-15'):''}</button>`).join('')}</div>`:''}</div>`}
function tsCtl(t,f){const s=tsSrc(t)[f];
  return `<div class="pg-txs ts-ctl"><div class="frow">${tsDd(t,f,'w','Weight',Object.keys(TX_W))}${tsDd(t,f,'fs','Text size',FONT_SIZES,'pt')}
    <div class="fcol"><span class="label">Text colour</span><label class="fcl"><span class="swc" data-tssw="${t}|${f}" style="background:${s.fc}"></span><span data-tshex="${t}|${f}">${s.fc.toUpperCase()}</span><input type="color" data-tsc="${t}|${f}" value="${s.fc}" aria-label="Text colour"></label></div></div>
    <div class="frow">${tsDd(t,f,'lh','Line spacing',Object.keys(TX_LH))}${tsDd(t,f,'ls','Letter spacing',Object.keys(TX_LS))}</div></div>`}
Object.assign(ACT,{
  tsOpen(id){S.tsOpen=S.tsOpen===id?null:id;render()},
  tsPick(a){const [t,f,prop,...v]=a.split('|');const s=tsSrc(t)[f];s[prop]=prop==='fs'?+v.join('|'):v.join('|');S.tsOpen=null;if(tsSrc(t)===GAL[t].ts)galTouch(t);render()}});
document.addEventListener('input',e=>{const k=e.target.dataset?.tsc;if(!k)return;const [t,f]=k.split('|');tsSrc(t)[f].fc=e.target.value;
  const sw=document.querySelector(`[data-tssw="${k}"]`),hx=document.querySelector(`[data-tshex="${k}"]`);if(sw)sw.style.background=e.target.value;if(hx)hx.textContent=e.target.value.toUpperCase();galRefresh();if(typeof tdPgBtn==='function')tdPgBtn();if(typeof cwpPgBtn==='function')cwpPgBtn()});
document.addEventListener('click',e=>{if(!S.tsOpen||!e.target.isConnected||e.target.closest('.ts-ctl .fcol'))return;S.tsOpen=null;render()});

/* kiosks: apply the styles */
{const _k=tdKiosk;tdKiosk=function(p){let h=_k(p);
  h=h.replace('<div class="td-head"><h1>',`<div class="td-head"><h1 style="${tsCss('th','ltitle')}">`).replace(/(<div class="td-head"><h1[^>]*>[\s\S]*?<\/h1>)<p>/,`$1<p style="${tsCss('th','ldesc')}">`);
  return h.replace('<h2 class="td-pt">',`<h2 class="td-pt" style="${tsCss('th','title')}">`).replace('<p class="td-pd">',`<p class="td-pd" style="${tsCss('th','caption')}">`)}}
/* Collections Wall: cwPane (js/08) calls tsCss itself */

