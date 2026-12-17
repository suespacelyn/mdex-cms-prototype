/* Wording you may want to rename across the whole CMS.
   Change the two strings below (lowercase) and every "screen" / "screens"
   on every page, modal, toast, label, placeholder and tooltip follows,
   keeping its capitalisation (screen / Screen / SCREEN).
   Example: TERM.screen='display'; TERM.screens='displays'; */
const TERM={screen:'screen',screens:'screens',
  canvas:'Preview canvas'   /* title of the canvas card on every screen editor (Moving Display, Thematic Display, Collections Wall, Interactive Map) */
};

/* ---- no need to edit below ---- */
(function(){
  const same=()=>TERM.screen==='screen'&&TERM.screens==='screens';
  const RX=/(^|[^\w-])(screens?)(?![\w-])/gi;           /* skips "full-screen", camelCase code words */
  const cased=(src,word)=>src===src.toUpperCase()?word.toUpperCase():src[0]===src[0].toUpperCase()?word[0].toUpperCase()+word.slice(1):word;
  const swap=t=>t.replace(RX,(m,pre,w)=>pre+cased(w,w.length>6?TERM.screens:TERM.screen));
  const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','CODE']);
  const ATTRS=['placeholder','aria-label','title','alt'];
  function applyTerms(root){
    if(same()||!root)return;
    if(root.nodeType===3){const v=swap(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;return}
    if(root.nodeType!==1||SKIP.has(root.tagName))return;
    const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&!n.parentElement.closest('script,style,textarea,code')?1:2});
    let n;while((n=tw.nextNode())){const v=swap(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}
    [root,...root.querySelectorAll('[placeholder],[aria-label],[title],[alt]')].forEach(el=>ATTRS.forEach(a=>{const o=el.getAttribute&&el.getAttribute(a);if(o){const v=swap(o);if(v!==o)el.setAttribute(a,v)}}));
  }
  window.applyTerms=applyTerms;
  const start=()=>{if(same())return;applyTerms(document.body);
    new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='characterData')applyTerms(m.target);else m.addedNodes.forEach(applyTerms)}))
      .observe(document.body,{childList:true,subtree:true,characterData:true})};
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();
