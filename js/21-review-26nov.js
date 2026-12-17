/* Backlog: where Show › takes you for the Moving Display editor, the exhibition page and the exhibitions list.
   The team's meeting notes are kept out of this public copy. */
/* Show › for these items: open the Moving Display editor, the exhibition page or the exhibitions list */
{const _g=goTo;goTo=function(w){
  if(w==='md'){S.sheet=false;S.modal=null;S.preview=null;S.page='editor';S.sec='md';S.md.tab='list';render();scrollTo(0,0);return}
  if(w==='exh'){S.sheet=false;S.modal=null;S.preview=null;S.page='exh';render();scrollTo(0,0);return}
  if(w==='exhs'){S.sheet=false;S.modal=null;S.preview=null;S.page='exhs';render();scrollTo(0,0);return}
  return _g(w)}}
