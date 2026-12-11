# Suryamuralidhar Portfolio — V6.7

This release is based on the supplied V3.4 archive. The existing website sections, route direction, route geometry, theme selection by code, render gallery, certifications, and flipbook structure are retained.

## V6.6 update

- Changed the “See the work” button to use the same outlined/white `cta ghost` style as “Get in touch”.
- Preserved its `#renders` destination and `skip-journey` behaviour.
- No other layout, content, assets, or interactions were intentionally changed.

## Main control panel

Edit **`js/config.js`**. It is now the central settings file for frequently changed content and visual behaviour.

### What can be adjusted in `js/config.js`

- `activeTheme` and every palette under `themes`.
- Personal details, social destinations, phone and email.
- Main images, contact logos, certification logos and credential details.
- Individual logo width, height, fit and padding under `imageDisplay.logos`.
- Standing portrait dimensions, contact card dimensions and render image fit. The hero portrait retains its original stylesheet sizing; config.js only changes its image path.
- Global typography, layout widths, section spacing, navigation height and component radii.
- Cursor glow enable/disable, size, opacity, softness, colour source and follow speed under `cursor`.
- Card shadows, backdrop blur, image shadow, hover lift and focus ring under `effects`.
- Journey scroll duration for desktop/tablet/mobile under `journey.scroll`.
- Journey avatar image, size, ring, halo and trail offset under `journey.avatar` / `journey.avatarOptions`.
- Confetti particle count, particle sizes, spread, duration, palette, sound volume, sound notes and note timing.
- Road surface widths, asphalt/sidewalk colours, curb, centre line, grass width/texture/wind and pedestrian animation.
- Individual building, tree and pedestrian positions/scales under `journey.roadside`.
- Route SVG path under `journey.routePath`. It is currently the same V3.4 route geometry.
- Responsive breakpoints and reduced-motion preference.
- Flipbook texture size, render quality, page-turn duration, preload and cache preferences.

## Favicon

The supplied PNG is installed at `assets/images/favicon.png` and linked as the browser favicon and Apple touch icon.

## Milestone behaviour

The moving avatar is used as the milestone crossing reference. Confetti and the chime are triggered when the avatar reaches a configured milestone point along the route, not merely when the road-progress stroke reaches a curve. Browser audio begins after the visitor's first interaction, due to autoplay restrictions.

## PDF

`Portfolio.pdf` is intentionally not included. Add your PDF manually at `flipbook/assets/Portfolio.pdf` as before.

## Notes

- The visitor-facing theme selector remains removed. Change `activeTheme` in `js/config.js` to change the site theme.
- Keep `js/config.js` before `js/config-apply.js`, `js/script.js`, `js/certifications.js`, and `js/journey.js` in `index.html`.


## V3.6 repair notes

- Removed the config-driven inline sizing override from the first-section hero portrait. Its original V3.4/V3.5 stylesheet dimensions and positioning are preserved.
- Fixed the misplaced oversized tree-canopy issue: tree sway now animates the inner tree symbol, not the translated/scaled SVG group.
- Repositioned and scaled the roadside villas so they remain outside the road's outer grass verge.
- Rebalanced the Journey grid so the map and milestone cards fit the viewport without the right column being pushed off-screen.
- The winding road path itself and its bottom-to-top direction are unchanged.


## V3.7 changes
- Improved compact-phone hero layout and portrait framing to reduce below-the-fold clipping.
- Added vertical breathing room between the final journey milestone and the scroll hint.
- Copy Email now uses Clipboard API with an HTTP/local-network fallback; it no longer opens a mailto link on failure.
- Expanded `imageDisplay` controls in `js/config.js` for hero, standing portrait, project covers, project gallery, hobby media and journey avatar.
- Increased the default full-standing portrait maximum width and height while preserving the complete image.


## V3.8 fixes
- Restored a visible two-column illustrated road + milestone layout on phone screens.
- Added bottom breathing room below the final journey milestone so it no longer collides with the scroll hint.
- Centered contact logos vertically and horizontally inside their tiles using flex alignment and object-fit containment.
- Increased the configurable standing portrait limits (desktop 1100px, mobile 760px) in `js/config.js`.


## V3.9 mobile journey correction
- Replaced the compressed two-column pinned journey on phones with a natural-flow layout.
- The full route illustration appears as a centered, proportionate map panel.
- All five milestone cards remain visible, readable, and in chronological display order; the 2019–2024 “Began Bachelor of Architecture” card is no longer clipped.
- The journey heading now appears directly below the navbar with controlled spacing.
- The scroll hint and progress label follow the milestones instead of overlaying the final card or the next section ticker.
- Desktop and tablet journey layouts are unchanged.


## V4.0 — Render Gallery image-only workflow

The Render Gallery now has 2 categories and 12 registered project folders (6 Interior, 6 Exterior). You do not need to edit JavaScript or HTML to add renders.

### Add images only

Open `assets/images/R/Interior/` or `assets/images/R/Exterior/`, then open the required project folder. Replace/add images using these names:

- `cover.jpg` — project thumbnail (optional; a placeholder is shown if absent).
- `render-01.jpg`, `render-02.jpg`, `render-03.jpg` … — project gallery images.

PNG and WEBP are also supported: use `.png` or `.webp` with the same numbered filenames. The gallery checks up to 30 images per format and automatically skips missing files. Keep numbering sequential.

### Registered project folders

**Interior:** `residential-kitchen-dining`, `luxury-living-room`, `master-bedroom`, `luxury-majlis`, `bathroom-interiors`, `commercial-interiors`.

**Exterior:** `modern-villa-exterior`, `contemporary-residence`, `luxury-villa`, `commercial-exterior`, `landscape-outdoor`, `architectural-concepts`.

Each project folder contains an `ADD-IMAGES-HERE.txt` reminder and a placeholder thumbnail. The existing seven kitchen/dining renders have been copied into the organized Interior project folder; the original V3.9 image files are retained.

**Important:** Replace/add images inside the matching folder. Do not rename the numbered files or change the folder names.


## V4.5 — Hero, quick facts and contact refinement

- Matched the A L initials to the main name's font, size, weight and baseline while retaining the accent colour.
- Increased the hero name slightly while keeping it on one line.
- Kept the role-specific Focus statement on one line.
- Removed the excess empty vertical space in Quick Facts by sizing the panel to its content.
- Gave Contact a clearer visual separation and a more distinct framed panel.
- No other site sections, content, assets, render projects, certification data or functionality were intentionally changed.


V4.7 render viewer update: selecting a project opens its first available render in the fullscreen viewer immediately. JPG/PNG/WEBP fallback paths are grouped by render number and only the file that actually loads is counted. Previous/Next navigation is limited to that project and stops at its first and last available render. Closing the viewer returns to that project's thumbnail grid.


## V4.8 — direct fullscreen project viewing

- Selecting a project now opens its first available render directly in the fullscreen viewer; there is no intermediate thumbnail page inside a project.
- Previous/Next remains limited to the actual available renders in the selected project.
- Back or Escape from the fullscreen viewer returns to the Interior/Exterior project listing. A subsequent Escape closes the Render Gallery popup.
- Project cover images are larger and their title/description/action captions are more compact.
- All other portfolio sections, project registrations, render assets and existing functionality are preserved.


## Render Gallery — easiest way to add/remove projects (V4.9)

Edit **only `js/render-projects.js`** for Render Gallery content. Do not edit `config.js`, HTML, CSS, or `render-gallery.js`.

- Add a project by copying the example object in `js/render-projects.js` and filling in its title, category, description, cover path, and render folder.
- Put its listing cover image in `assets/images/R/Covers/Interior/` or `assets/images/R/Covers/Exterior/`.
- Put its full-size renders in the matching folder under `assets/images/R/Interior/` or `assets/images/R/Exterior/`, named `render-01.jpg`, `render-02.jpg`, `render-03.jpg`, etc. PNG and WEBP also work.
- The gallery automatically detects the numbered files. It shows only registered projects and only actual renders; no project count or render count is needed.
- Remove a project by deleting its object from `js/render-projects.js`. Delete its image folder if you no longer need the files.
- Do not skip render numbers: use continuous numbering from `render-01`.

## V5.0 — smoother project-to-fullscreen opening and local flipbook launch

- Project cover selection now opens the fullscreen viewer immediately, with a short fade/scale transition and a loading indicator only while the first image is being resolved.
- The project render list is pre-resolved while the project listing is visible, reducing the wait and avoiding the intermediate-looking loading state.
- Previous/Next remains restricted to the real numbered renders in the selected project. Escape/Back returns to the project listing.
- Added `OPEN_PORTFOLIO_LOCAL.bat`. Run it from the extracted portfolio folder to serve the site over `http://127.0.0.1:8765/`. This is important for the flipbook because browsers restrict PDF.js/DearFlip from fetching local `file://` PDFs.

### Flipbook PDF requirement
The flipbook expects the PDF at `flipbook/assets/Portfolio.pdf` (or the path configured in `js/config.js`). The V4.9 archive did not include that PDF, so copy your `Portfolio.pdf` into `flipbook/assets/` if it is not already there. Then launch the portfolio with `OPEN_PORTFOLIO_LOCAL.bat` rather than opening `index.html` by double-clicking. Keep the server window open while using the site.


## V5.1 — Native PDF display

The DearFlip/WebGL renderer has been replaced on the flipbook page with the browser's built-in PDF viewer. This avoids artificial lighting, grey/yellow page tint, canvas texture conversion and DearFlip page processing. PDF pages are displayed by the browser using the original PDF colours. The PDF is still intentionally not bundled; place it at `flipbook/assets/Portfolio.pdf`, or set `flipbook.pdfPath` in `js/config.js`. Browser-native PDF controls (page navigation, zoom, print/download where supported) are provided by the browser.

## V5.2 — lightweight PDF flipbook engine

- Replaced the native PDF iframe with PDFlip, an open-source page-turn viewer built on PDF.js (no jQuery and no WebGL).
- Retains a real animated page-turn flipbook, fullscreen, zoom, thumbnails, search, keyboard navigation and responsive single/double-page layouts.
- PDF.js is loaded on demand; page rendering is lazy and memory-aware. Whole-document prefetch is disabled so the visitor is not forced to download/render every page before reading.
- PDF pages are rendered directly from the source PDF with no artificial page tint or lighting overlay. The surrounding portfolio page keeps its existing site styling.
- The viewer library and PDF.js are loaded from jsDelivr; an internet connection is required for those dependencies. The portfolio PDF is still not bundled: place it at `flipbook/assets/Portfolio.pdf` or change `flipbook.pdfPath` in `js/config.js`.
- For local testing, run `OPEN_PORTFOLIO_LOCAL.bat`; do not open the page through `file://`. On hosting, serve the PDF from the same origin and preserve HTTP byte-range requests. The included Apache `.htaccess` disables compression for PDFs to avoid breaking range loading.

Third-party licences: PDFlip is BSD-3-Clause; PDF.js is Apache-2.0. See the upstream project for licence texts and notices: https://github.com/WapplerSystems/pdflip.


## V5.3 flipbook loader fix
- Added jsDelivr and unpkg fallback loading for PDFlip CSS/JavaScript.
- Loads the flipbook engine as soon as the flipbook page opens and explicitly initializes it.
- Replaced the misleading long timeout with a clear PDF-missing or CDN-unavailable message.
- Retry rechecks the PDF and retries the fallback chain.
- PDF remains user-supplied at `flipbook/assets/Portfolio.pdf`.

## V5.7
- Updated hobby-card hover and keyboard-focus states to use a solid brand-purple fill with high-contrast white text and labels.
- Preserved all other portfolio sections and the flipbook engine.

## V5.8
- Applied the same solid brand-purple hover/focus treatment used by the hobby cards to the Skills & Tools tiles.
- On hover/focus, each tool tile changes to a solid purple fill with white numbering, icon, title, description and category label.
- Scoped the change to `#skills .tk`; other sections and the flipbook remain untouched.


## V5.10 — soft card hover motion

Hobbies and Skills & Tools cards now share the same slower, softer hover timing and easing. The purple fill animates independently instead of the card background switching instantly. Tool icons no longer add a separate rotation/scale effect. Reduced-motion preferences remain respected. No other website content or functionality was intentionally changed.


V5.10: Added larger floating purple previous/next page buttons around the flipbook, delegating to PDFlip native controls. Updated reader backdrop to a subtle lavender gradient. Flipbook engine and PDF assets unchanged.


## V6.5 changes
- Updated only the About-section action buttons: “See the work” and “Get in touch” are now separate, vertically stacked white buttons.
- “Download CV” is the third, full-width purple button.
- The CV download retains the filename `Suryamuralidhar-CV.pdf` and uses the existing PDF at `assets/downloads/Suryamuralidhar-CV.pdf`.
- No other sections, assets, gallery content, flipbook behaviour, or site functionality were intentionally changed.


## V6.7 update
- Corrected the About-section “See the work” button by assigning it the exact same `abtn ghost` classes as “Get in touch”.
- Preserved the `#renders` destination.
- No other intentional design or functionality changes.
