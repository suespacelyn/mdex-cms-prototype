/* ===== Autosave on leave, every panel =====
   Hotspot panel, detail hotspots, Moving Display media, page styles (map + MD): leaving with unsaved edits
   saves them straight away instead of opening the "Save changes?" dialog. Cancel in each panel still drops edits.
   Loaded after every panel file so it wraps the final render() and the per-panel saveAndGo handlers. */
{const _r=render;render=function(){if(S.modal?.kind==='discard'){ACT.saveAndGo();return}if(S.modal?.kind==='saveFirst'){ACT.saveAndL3();return}return _r.apply(this,arguments)}}
