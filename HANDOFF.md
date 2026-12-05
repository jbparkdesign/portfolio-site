# Portfolio handoff — November 24, 2026

Continue on the `simplified` branch. The latest refinements build on `54d3567`.

## Latest approved update — December 4, 2026

- Camping App canvas currently uses pale sand `#B4AA99`, selected for comparison after the deep tree green option.

- Camping App feature now uses `camping-app-sunset-ui.mp4` and its matching poster: the UI exported from Figma node `60132:63658` over the shadowed white-R1T sunset animation. The 2248 × 1160, 30 fps, silent 20-second video closes with a 0.8-second background-only blend for continuous looping; the existing site bezel and layout remain in use.

- Feature captions now use one left-aligned stack beneath the media: 24px title, 16px/24px body, and an optional release link after the paragraph. The caption has a 660px maximum width, 28px media-to-caption gap, 12px title-to-body gap, and 16px body-to-link gap. The nine feature captions use `proj-section-header--stacked`.
- Standard desktop section spacers now use 120px rather than 160px. Tablet remains 120px and phone 96px; hero, wide, tight, and end spacers retain their separate treatments.
- Assistant uses paired media: calendar UI in columns 1–8, bordered real-world clip in 9–12, and a shared stacked caption beneath. Its `proj-assistant-pair` grid preserves the 100cqw calendar stage cropped into eight columns and the shared 56.25cqw media height. Play button and label remain centered within the clip's caption bar.
- On phones, Assistant reads calendar UI → shared caption → real-world clip; the clip uses a 16/9 frame. The real-world play/stop control still toggles sound and returns to a silent loop.
- Earlier Work retains its body-only captions and existing carousel controls. Its Nike Wing caption identifies the project as a performance eyewear concept.
- Home role remains “Designer at Rivian,” with a shared 600ms entry delay on load and rail return, approved introduction, and 620px desktop text measure.
- Main source contains the selected composition directly, with no layout-study controls or preview helpers. Local comparison previews remain untracked. Stylesheet cache version is 529.
- Seventeen contribution statements on Home and the case-study pages use `contribution-text`. A mostly neutral sheen carries mint (#50E3C2), amber (#F5A623), and violet (#BD10E0) accents in one 1.8-second pass after entrance reveals, then settles to a static color mixed from 75% muted and 25% primary text. The moving highlight uses the palette colors at full strength on a fixed 135-degree diagonal color plane, revealed by the existing 110-degree moving neutral-to-transparent band. The diagonal distributes mint, amber, and violet across the width of the text instead of assigning hues by line height. The background lives on the containing paragraph (Home uses its existing block span), so all wrapped lines share the same physical sweep and each glyph reveals one fixed tint. Each statement plays once per page load; leaving the viewport or hiding the document during a sweep settles it immediately, so scrolling back does not replay it. Reduced-motion, forced-color, print, and selection treatments retain readable static text. Contribution markup preserves all visible wording. Earlier Work is excluded from the shimmer; its captions and dynamic eyewear project labels stay still.
- Validation: desktop/tablet/390px phone caption alignment, responsive stacking, CTA order, section spacing, Earlier Work grid/control placement, Assistant crop and matched media heights, and video sound/loop toggling checked. Media sources and link destinations are unchanged. Inline JavaScript syntax and diff whitespace checks passed. Contribution shimmer was checked on Home, case-study captions, desktop and 390px mobile, route changes, and the eyewear carousel; no browser errors were reported. The one-time refinement was checked to settle to static text and remain still after scrolling away and back. The paragraph-level highlight was visually checked at three fixed sweep positions on desktop and 390px phone, confirming that transparent contribution glyphs reveal one shared band across wrapped lines while context stays readable; the temporary visual-check page was removed.

## Current implementation

- Buildless site: `index.html`, `style.css`, existing fonts and assets.
- Home has the revised Rivian introduction in a narrower four-column desktop measure.
- Name starts as JP on load, pauses briefly, expands to Jeffrey Park and stays expanded. No hover collapse; project rail remains JP.
- Fragment URLs open projects directly and survive refresh; Back/Forward, closing, and Next Project use the existing transitions. Routes: `#rivian-assistant`, `#joyful-utilities`, `#security-access`, `#energy-charging`, `#earlier-work`, `#about`.
- Rivian Assistant metadata is **Role / Lead IC**. Calendar demo is on the left; the real-world video fills the right media height. Its centered play/stop control and label sit in a bordered caption bar; clicking the card toggles the same behavior.
- Assistant section heading: **Restraint, by design.** Its shared stacked caption sits beneath the paired media.
- Only Assistant has the contact strip. It has a 120px spacer before it, 40px vertical padding, and no extra bottom border. Next Project remains beneath it.
- Security & Access and Energy & Charging also have 120px before Next Project.
- Home introduction: “I joined before the first vehicle shipped. Since then, I’ve helped turn Rivian’s technology into experiences that set the brand apart across vehicle, mobile app, charging network, and AI assistant.” The contribution shimmer covers the standalone claim ending in “set the brand apart”; the platform list stays unmarked. Home and About link only Rivian plus its arrow, with Rivian Yellow hover/focus; About role reads Product Design at Rivian.
- Navigation uses the full About label on Home and in a 40px-high rail pill, retaining its selected state with contrasting text. LinkedIn keeps its circular rail control. Header, LinkedIn and email geometry animate in both directions with the rail's 400ms curve. Controls interpolate from their current painted widths to intrinsic targets; their borders follow the same box and labels/icons crossfade without layout/display swaps. One motion generation handles reversals and waits for both sidebar and control widths before clearing temporary geometry. Mobile and reduced-motion paths finalize without depending on transition events.
- The first route transition adds `header-motion-ready`, preserving the original first-load entrances until then. Jeffrey Park collapses to JP via clip widths; the role and introduction remain measurable while fading and clipping away. Their Home dimensions are measured with invisible copies, avoiding interference with live entrance/shimmer timelines. Above 768px Home reserves the full name's measured final width in the logo slot, so initial/repeated letter expansion cannot push the role horizontally; the compact rail retains the logo's natural width. The logo measurement disables animation on the copy only and runs synchronously, after fonts load, and on resize. Phone keeps its existing separate role row. Home text retains a fixed reading width during the collapse. On return, the introduction waits 400ms for header geometry to settle; the role uses `--home-role-enter-delay: 600ms`, matching its shortened site-load delay. Both fade in while rising 10px over 800ms with the original `rise-in` easing, preventing a visible cropped reveal. CSS transitions preserve smooth reversals; collapse retains its short 80ms fade and reduced motion skips movement. Role/intro links are inert while collapsed; Home shimmer synchronizes after the intro returns.
- Close control has a dark translucent backing, 18px glyph and reduced rotation; it animates only on Home/project entry, avoiding project-switch flicker.
- All decorative rules and control borders use the shared divider color and 1px weight. Assistant contact invitation uses muted text, with Get in touch as the bright mail link.
- About facts are left-aligned metadata rows, bottom-aligned to the rail list divider on desktop. Desktop and tablet share the project metadata's 8px row gap through `--metadata-row-gap`; phone facts retain 24px between groups. All About and project metadata connector rules align to the first text baseline through native grid baseline alignment, with no fixed vertical offset. Photos scale together with proportional overlap and vertical stagger to remain predictable across viewport sizes. The random-photo canvas extends into left negative space and slightly into the headline, avoiding facts and the camera button. The pill camera button sits centered below the photos at 25% of its container width.
- Energy uses a seven-column centered phone stage and five-column square home reference photo, preserving phone scale. Added The Rivian Adventure Network and Charging at home titles.
- Rear Display's Before/After toggle has the shared 1px divider-color outline, drawn without changing its padding or highlight geometry. It sits beside its title with a 16px gap and shared vertical center; the row can wrap on narrow phones. The 16:9 desktop stage centers the display asset vertically with its existing horizontal scale. Mobile retains equal 24px stage padding.
- Earlier Work caption has a fixed line break before “like”.
- Responsive breakpoints: 600px (About photo canvas), 768px (mobile layout and Assistant media stacking), 1024px (rail visibility). Redundant About overrides removed.
- Project reveals have explicit dependencies: hero media → headline → introduction → metadata, followed by section media/titles/copy. Shared CSS tokens set duration to 300ms and start spacing to 120ms; metadata animates as one group. Nested reveal hooks were removed to avoid double animations. Past components do not hold up content reached by fast scrolling. Reduced-motion skips reveal movement.
- Tablet uses wider hero headlines and side-by-side introduction/metadata below. Phone uses a single column, tighter spacing, capped portrait device stages, and larger touch targets. About places photos before facts on phone. Shared spacing tokens scale at the existing breakpoints.
- About no longer has a 1200px headline/columns cap; desktop margins match other projects. Facts have a 600px maximum width. Outside of work copy is “Chasing down good coffee, pastries, and getting better with a camera”.
- About headline retains a 420ms initial settling delay. Facts start 120ms after it; photos start 100ms after the headline and use a 600ms reveal. Photos rise and fan in one continuous motion from a lower stack, initially offset 48px horizontally and 24px vertically. No horizontal lead-in or overshoot remains. Existing final positions, crops and grayscale treatment remain.
- Email confirmation uses one fixed icon box and an opacity swap, with no scale or rotation. Confirmation width changes start from the painted size, including during navigation. Repeated copies reset the 2.2s confirmation timer; route changes preserve an active confirmation and restore the correct default label afterward. Labels stay measurable in the same flow; no delayed label callback can clear an active rail transition width.
- Hero video playback is route-controlled: all three video heroes reset to zero and play on entry; inactive heroes pause, including on Home. Image heroes are unchanged.
- Scroll handoff intentionally retains the original fixed 500ms transition guard. Pause-based filters and separate-scroll-container prototypes were tested and reverted. Continuing trackpad wheel input after the guard can still move the incoming page; do not claim momentum cancellation is solved or restore the rejected indefinite filters.

## Preserve

Existing typography, colors, spacing and grid tokens. Figma 55 Roman means Regular. Preserve media dimensions, bezels and padding unless requested. Preserve About photo cropping, scale and existing filters. Do not add contact strips to other projects without a request.

Figma: https://www.figma.com/design/ypWldGLdAEj8rbNYLBxjzR
Exploration page: `59832:419`; Home: `59832:421`; Assistant: `59832:505`.
The local implementation includes subsequent browser-comment refinements beyond those frames.

## Preview and validation

Run from the repository:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ . No dependency installation or build step is needed.

Browser checks covered desktop and 390px mobile layouts, responsive boundaries, project routes, refresh, Back/Forward, close, Next Project, video toggles, random-photo placement, reveal timing and rail expansion timing. Browser checks also covered all project reveal hooks on desktop/phone, About stack offsets and timing, steady email-copy confirmation, and hero restart/pause on route changes. Inline JavaScript syntax and `git diff --check` passed before this push.
