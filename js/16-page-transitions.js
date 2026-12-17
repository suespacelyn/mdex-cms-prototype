/* Page transitions: when you move to a different page (or exhibition / section / catalogue category),
   the page content eases in from top to bottom: each block fades in and rises 10px, one after another,
   and card grids cascade card by card. Fast (~0.28s per item, 35ms apart) and skipped for reduced motion.
   Plain re-renders on the same page (typing, toasts, menus) do not animate. */
const PT_REDUCED=matchMedia('(prefers-reduced-motion: reduce)');
function ptKey(){return [S.page,S.page==='editor'?S.sec:'',S.exhFolder||'',S.page==='exh'||S.page==='editor'?EXH.key:'',S.page==='cat'?S.catK:''].join('|')}
let ptLast=null;
const PT_GRIDS='.exs-grid,.dgrid,.xl-grid,.ml-grid,.xt-grid,.ly-grid,.nf-list ul,.pg-tbl tbody,.ds-grid';
function ptEnter(){
  const main=document.querySelector('main.content, .ds-main');if(!main)return;
  /* blocks = the page's top-level pieces (unwrap a single page wrapper like .pg / .nf) */
  let root=main;while(root.children.length===1&&root.firstElementChild.children.length>1)root=root.firstElementChild;
  let i=0;const step=35,maxBlocks=10;
  [...root.children].forEach(el=>{
    if(el.matches('script,style,[hidden]'))return;
    const own=el.matches(PT_GRIDS);
    if(!own){el.style.setProperty('--pt-d',Math.min(i,maxBlocks)*step+'ms');el.classList.add('pt-in');i++}
    /* every card grid / list inside this block cascades item by item, continuing down the page */
    const grids=own?[el]:[...el.querySelectorAll(PT_GRIDS)].filter(g=>!g.parentElement.closest(PT_GRIDS));
    grids.forEach(g=>{const base=Math.min(i,maxBlocks)*step;[...g.children].slice(0,24).forEach((c,j)=>{c.style.setProperty('--pt-d',base+Math.min(j,12)*28+'ms');c.classList.add('pt-in')});i++})
  });
}
{const _r=render;render=function(){const k=ptKey(),changed=ptLast!==null&&k!==ptLast;ptLast=k;_r();if(changed&&!PT_REDUCED.matches)ptEnter()}}
