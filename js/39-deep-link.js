/* ---------- Shareable link: Interactive Map ----------
   Opening the prototype with #interactive-map at the end of the address (…/index.html#interactive-map)
   goes straight to the Interactive Map section editor, so it can be shared with developers.
   While you are in that section the address shows #interactive-map, so it can be copied from the address bar. */
const DEEP_MAP='#interactive-map';
function deepOpen(){if(location.hash===DEEP_MAP&&!(S.page==='editor'&&S.sec==='map'))ACT.exhOpen('map')}
{const _r=render;render=function(){_r();
  const inMap=S.page==='editor'&&S.sec==='map';
  if(inMap&&location.hash!==DEEP_MAP)history.replaceState(null,'',DEEP_MAP);
  else if(!inMap&&location.hash===DEEP_MAP)history.replaceState(null,'',location.pathname+location.search)}}
addEventListener('hashchange',deepOpen);
deepOpen();
