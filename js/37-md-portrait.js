/* Moving Display: Portrait orientation (Figma 4027:93708 "[V1] Moving Display (Portrait)", 1080 × 1920).
   Screen settings › Orientation › Portrait turns the canvas into a 9:16 kiosk screen straight away, behind the open modal,
   so the curator sees the change before saving. Cancel goes back to the saved orientation.
   Layout is in css/16-md-portrait.css: same unit scale as landscape (1u ≈ 1.79 Figma px), only the layout changes. */
const mdPortrait=()=>{const m=S.modal;const o=m&&m.kind==='mdCustomise'&&m.draft?m.draft.orientation:MD.settings&&MD.settings.orientation;return o==='Portrait'};
{const _s=mdStage;mdStage=function(it,o){const h=_s(it,o);return mdPortrait()?h.replace('class="kscene md-k','class="kscene md-k portrait'):h}}
{const _c=mdCanvas;mdCanvas=function(){const h=_c();return mdPortrait()?h.replace('<div class="md-stage"','<div class="md-stage portrait"'):h}}
