MDEX CMS PROTOTYPE
==================

Clickable prototype of the MDEX CMS (National Heritage Board digital exhibitions).
Local copy:  http://localhost:4196/          (run: python3 serve.py)
Published:   https://claude.ai/artifact/Uv2usyY3hgcCCD3qCZ4KdL
             (only updates when the files are republished)


FOLDER STRUCTURE
----------------

mdex-map-cms-prototype/
|
|-- index.html                  Entry point. Page title, fonts, then loads every
|                               css/ and js/ file in order. No design or logic here.
|
|-- serve.py                    Local server for localhost:4196. Adds auto reload
|                               (reloads the page when any file is saved). Local only,
|                               never published.
|
|-- README.txt                  This file.
|
|-- css/                        STYLES (look and layout). Loaded in this order.
|   |-- 01-base.css             Colour variables (Figma Semantic set), app shell,
|   |                           sidebar, top header, shared buttons and fields
|   |-- 02-interactive-map.css  Interactive Map editor, hotspots, kiosk scene
|   |-- 03-moving-display.css   Moving Display editor and kiosk
|   |-- 04-exhibitions.css      Exhibitions, sections, folders, cards
|   |-- 05-gallery-templates.css  Thematic Display + Collections Wall (3 displays, 3240 x 1920 units)
|   |-- 06-pages.css            Dashboard, Notifications, Catalogue, Media Library,
|   |                           Museums, Layout Templates, Settings, page header
|   |-- 07-overlays.css         Modals, previews, Backlog panel
|   |-- 08-component-sheet.css  Component sheet page (Figma documentation style)
|   |-- 09-add-exhibition.css   Add New Exhibition drawer + publish approval popups
|   |-- 10-add-section.css      Add Section dropdown, 3-step modal, empty Sections page
|   |-- 11-tour.css            Guided tour coach marks (speech bubble, spotlight, welcome card)
|   `-- 11-motion.css           Page transition animation (top-to-bottom entrance)
|
|-- js/                         CONTENT AND BEHAVIOUR. Loaded in this order
|   |                           (later files use things defined in earlier ones).
|   |-- 00-icons.js            ICONS list + ICO(name): the Figma icon set, files in ui-assets/icons/
|   |-- 00-terms.js            TERM: the word for "screen/screens". Change it here
|   |                           and every page, modal and toast follows.
|   |-- 01-core.js              Helpers, sample data, actions, Backlog issues, render()
|   |-- 02-im-overview.js       Interactive Map: section view and screen tabs
|   |-- 03-moving-display.js    Moving Display editor
|   |-- 04-exhibitions.js       Exhibitions, sections, folders, shared page header PH()
|   |-- 05-im-editor.js         Interactive Map: map setup, kiosk, View Details, L3
|   |-- 06-overlays.js          Modals, visitor preview, Backlog panel, focus handling
|   |-- 07-events.js            Global event listeners (typing, drag and drop)
|   |-- 08-gallery-templates.js Animations (GSAP), Thematic Display + Collections Wall
|   |-- 09-dashboard-settings.js  Dashboard home + Settings
|   |-- 10-search-bar.js        Shared search bar with filter pop-up
|   |-- 11-sidebar-pages.js     Notifications, Profile, Catalogue, Media Library,
|   |                           Museums, Layout Templates
|   |-- 12-boot.js              Settings button menu (Preview / Component sheet /
|   |                           Backlog), first-time user empty states, first render
|   |-- 13-component-sheet.js   Component sheet: inventory of every component, type
|   |                           style and colour, with merge/check flags
|   |-- 14-add-exhibition.js    Add New Exhibition flow: drawer, Save as draft,
|   |                           Publish -> request approval -> awaiting approval,
|   |                           approver's Approve / Reject (from Notifications)
|   |-- 15-add-section.js       Add Section flow: pick a template (dropdown or
|   |                           step 1), name + screen ID, add media (or upload a
|   |                           map), "New Section & Screen created!"
|   |-- 16-page-transitions.js  Page transitions: content eases in top to bottom
|                               when you change page (skipped for reduced motion)
|   |-- 17-canvas-menu.js      Canvas header ⋮ menu (Screen settings lives inside)
|   |-- 18-draft-guard.js      Save draft + "unsaved changes" prompt when leaving an editor
|   |-- 19-md-pages.js         Moving Display Pages tab: one style per page type (Landing,
|                               Transition, Media page); every item follows it, no overrides
|                               Media Sequence rows edit in place (rename, replace, ⋮ details)
|   |-- 20-text-styles.js      Same five text style controls on Thematic page styles, Collections Wall and Map
|   |-- 21-review-26nov.js     Backlog: Show links to an editor or page (meeting notes are not in this copy)
|   |-- 22-tour.js             Guided tour: coach marks for a first-time user (⚙ Preview › Guided tour)
|   |-- 23-add-section-modals.js  Add Section modals (Figma 9937:66375 name, 9938:66352 add media); css/12-add-section-modals.css
|   |-- 24-transition-frame.js  Transition page: shared background layer + media frame size (S/M/L); css/13-transition-frame.css
|   |-- 25-save-draft.js  Save draft persists all prototype data (and uploaded files) to IndexedDB; restored on load; Reset demo clears it
|   |-- 42-undo.js  Cmd/Ctrl + Z undo and Shift + Cmd/Ctrl + Z (or Ctrl + Y) redo for every content change; loads last
|   |-- 34-screen-settings.js  Screen settings › Published URL: read-only, generated
|                               https://mdex.nhb.gov.sg/<exhibition>/<section>/<screen ID>, updates with the
|                               Screen ID, Copy button (copyField()). Shown in every template's Screen settings.
|   `-- 35-text-export.js       HIDDEN (SHOW_CONTENT_REVIEW in js/01-core.js). Section details › Content Review. Preview + download an Excel workbook
|                               (.xlsx) of every text field in the section, one tab per screen, with screenshots.
|                               Loads html2canvas + ExcelJS from cdnjs on demand.
|   `-- 36-tab-menu.js          Screen tab right-click menu: Rename, Duplicate (opens the copy), Delete
|   |-- 37-md-portrait.js       Moving Display Portrait orientation: 9:16 canvas + full preview (css/16-md-portrait.css)
|   |-- 38-modal-live.js        Modals keep their scroll on re-render; Screen settings apply live and autosave (Done button)
|   |-- 40-td-pages.js          Thematic Display editor: Media List, Media details, Page styles, live canvas
|   |-- 41-cw-pages.js          Collections Wall editor: the same flow (Media List, Media details, Page styles)
|   `-- 39-deep-link.js         Shareable link: #interactive-map opens the Interactive Map section
|   (26-im-pages.js  Interactive Map Page styles tab: Base map + Hotspot page styles; View Details Fill the screen; loaded before 25)
|
|-- ui-assets/       (110)      Interface icons and images (buttons, dashboard, map)
|-- sidebar-assets/   (16)      Sidebar navigation icons
|-- exh-assets/        (8)      Exhibition card photos
|-- md-assets/         (6)      Moving Display sample media
|-- td-assets/        (17)      Thematic Display kiosk art and photos
`-- cw-assets/        (31)      Collections Wall artefact photos and icons


WHERE TO EDIT
-------------
- Change how something looks  ->  css/  (search the file for its class name)
- Change what something says or does  ->  js/  (search for the page function,
  e.g. homeView, exhsView, mediaView)
- Add or remove a css/js file  ->  update the list in index.html (order matters)
- Image paths inside css/ files start with ../ (e.g. ../ui-assets/icon.svg)
- Page header on list pages (Exhibitions, Sections, Catalogue, Media Library,
  Museums, Layout Templates, Notifications): PH2() in js/04-exhibitions.js.
  Left = title + subtitle, preset pills (phPills) + applied filter pills below.
  Right = search with filter, action buttons below. Styles: .phd2 rules at the
  end of css/04-exhibitions.css. The older PH() is still used inside section editors.


---------------------------------------------------------
PROTOTYPE SETTINGS BUTTON (round dark gear, bottom right)
---------------------------------------------------------
What it is: a floating control for reviewing the prototype itself. It is NOT
part of the CMS design, so ignore it in screenshots and Figma captures. It sits
on top of every page and stays put when you change pages.

How to use it: click the gear to open a small menu. Click outside the menu or
press Esc to close it.

The item for the view you are on has a grey background.

1. Preview  ->  takes you to the prototype (back to the page you were on, if
   you were in the Component sheet) and shows who you are viewing it as:
   - First-time user: removes all sample content, so every page shows its
     empty state (search bars and filter pills stay visible).
   - Returning user: brings all the sample content back.
   The choice is remembered when you reload. Layout Templates looks the same in
   both modes. If you are inside an exhibition when you switch to First-time
   user, you are sent back to the Exhibitions page.

2. Component sheet  ->  takes you straight to a separate page listing every UI
   component, text style and colour token, drawn with the real CSS and laid out
   like the Figma documentation pages. It has its own sidebar (one link per
   section, highlights as you scroll, "Back to prototype" at the bottom) instead
   of the CMS sidebar. Each item shows its class name, live size and font,
   where it is used, and a flag:
   - Unique: no near-duplicate.
   - Merge: a near-duplicate of another component (e.g. three paginations);
     combine them into one.
   - Check: may be intentional; confirm or tidy.
   To add something new, add an entry to the DS list in js/13-component-sheet.js.

3. Backlog  ->  opens the review panel on the right:
   - "Curator's review" tab: findings from the MDEX curator review.
   - "Logic issues" tab: open design and logic questions, each with a
     "Show" button that jumps to that state in the prototype, status buttons
     and a notes field. Your own notes are saved in this browser only.
   Fixed or decided issues are cleared from the list; when nothing is open it
   shows "All clear". A red number on the gear shows how many are still open.

Where it lives in the code:
- js/12-boot.js     the button, the menu, Preview modes (setFT), empty states
- js/06-overlays.js the Backlog panel (sheet function)
- js/01-core.js     the Backlog content (REVIEW and ISSUES lists)
- css/06-pages.css  how the button and menu look (.pm, .pm-fab, .pm-menu)
- js/13-component-sheet.js + css/08-component-sheet.css  the Component sheet


WORKFLOW
--------
1. Edit files locally, save, check http://localhost:4196/ (reloads by itself).
2. When done, ask Claude to publish. Claude uploads index.html + css/ + js/
   (+ any new images) to the artifact and merges any changes made there meanwhile.
   How: python3 build-artifact.py inlines css/ and js/ into dist-artifact/index.html
   (the artifact page) and lists every asset file; publish that page to the URL above
   with the asset files (max 255 per publish, so two batches).


