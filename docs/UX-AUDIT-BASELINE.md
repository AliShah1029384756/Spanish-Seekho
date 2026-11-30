# Spanish Seekho — UX-0 Initial Source Audit

**Date:** 29 November 2026  
**Track:** UX & Visual Design Improvement  
**Status:** Initial source audit recorded; full UX-0 audit remains in progress  
**Direction:** Modern + Friendly  
**Priority:** Visual design first  
**Scope inspected:** Homepage `index.html`, shared `styles.css`, `app.js`, A1 index `a1/index.html`, representative A1 lesson `a1/lesson-01.html`, `a1/course.css`, `manifest.webmanifest`, logo SVG assets and product specification.

> This is a source-level inspection of the current default branch. It is not a rendered-browser, Android-device, accessibility or final-user validation report. Findings below distinguish observed source facts from proposed design responses.

## 1. Product-level observation

The repository already contains the foundations of a learning product: a dedicated brand, A1–C2 pathway, language selection, practice, Word Explorer, Spain Life modules, lesson completion, local progress and a web-app manifest with standalone display intent. The UX task is therefore an intentional product-experience redesign and consistency pass—not a ground-up replacement.

## 2. Confirmed source observations and design opportunities

### UX0-01 — Homepage asks users to process too many different entry points

**Evidence:** The homepage source places the hero and primary Start Learning link, a separate Practice link, statistics, a five-word starter activity and quick quiz, six level cards, a large direct lesson directory, Spain Life modules, Word Explorer and a final CTA in one long page.

**User impact hypothesis:** A first-time learner may see many choices before understanding the recommended learning sequence. The issue is not lack of content; it is the hierarchy and amount of choice presented at once.

**Design response:** Make the first screen communicate the product promise and one obvious next action. Prioritize a learner dashboard/pathway. Move secondary tools and the exhaustive directory into clearly named destinations or expandable sections. Do not remove routes or content.

**Priority:** High.

### UX0-02 — Homepage mixes onboarding, learning activity, course catalog and resource directory

**Evidence:** The first-lesson vocabulary cards and quick quiz appear before the six-level pathway; the long lesson directory follows the pathway; Spain Life and Word Explorer appear further down.

**User impact hypothesis:** Users may not know whether to start with the sample activity, choose A1, browse the directory or open a tool.

**Design response:** Establish a simple information architecture: Home/Dashboard, Learn (levels and lessons), Practice, Word Explorer and Help. Keep the first-visit action consistent with the learner's state.

**Priority:** High.

### UX0-03 — Course availability and count copy is inconsistent with the current documented baseline

**Evidence:** The homepage A2 card says 20 starter lessons and the closing CTA repeats A2 20 starter lessons. The baseline inventory recorded 23 A2 core lesson links in the A2 index and 23 lesson files, with 24-outcome mapping still requiring reconciliation. The homepage A1 card describes 25 starter lessons, while the current A1 denominator/mapping remains under reconciliation. B1–C2 cards use mixed availability and QA wording.

**Design response:** Do not redesign badges or availability labels until counts and release states are reconciled against the baseline. Then use a consistent, plain-language status system distinguishing available content, QA status and planned work without implying certification or full CEFR completion.

**Priority:** Critical dependency on Phase 6 baseline.

### UX0-04 — The level cards are visually uniform despite different learner readiness and release states

**Evidence:** Six level cards share the same `path-card active` class and similar OPEN/START labels. Their descriptions contain differing availability and QA statements. The markup does not express a clear beginner recommendation as a distinct primary path.

**User impact hypothesis:** A beginner may assume all levels are equally suitable starting points or that the "active" visual treatment means every level is fully release-verified.

**Design response:** Visually guide a complete beginner to A1; make level descriptions concise and understandable; distinguish "Start here", "Continue" and "Explore" actions. Use availability states only after content and QA status are verified.

**Priority:** High.

### UX0-05 — The homepage does not yet read as a personalized learning home

**Evidence:** The homepage is structured as a static promotional/educational landing page with a general hero and content sections. `app.js` stores a homepage language preference and a separate homepage quiz completion item, but the inspected homepage does not surface a coherent "continue learning" dashboard tied to the A1–C2 lesson completion keys.

**Design response:** Explore a lightweight local, privacy-friendly learner home: current pathway, Continue Learning, progress snapshot, practice shortcut and discovery links. Avoid mandatory accounts or cloud sync. Any progress aggregation must be based on verified storage-key schemas and must not overwrite existing records.

**Priority:** High; depends on progress-key audit.

### UX0-06 — Shared visual language exists but typography and component tokens need a deliberate system audit

**Evidence:** Shared CSS already defines a warm cream/green/lime/orange palette, typography families, cards, pills, buttons, shadows and responsive rules. The representative course CSS adds a second layer of page-specific styles. The source references DM Sans and Playfair Display font families, but the inspected homepage head/shared CSS does not show a font import or local font-face declaration.

**Design response:** Inventory actual rendered fonts and component variants before adjusting. Consolidate design tokens and reusable component patterns without removing existing page-specific lesson semantics.

**Priority:** Medium; rendered font availability requires browser verification.

### UX0-07 — Mobile navigation is injected by shared JavaScript, but its consistency and behavior need cross-page verification

**Evidence:** `app.js` injects a fixed five-item mobile navigation for the homepage. Shared styles hide it on desktop and show it under a 760px breakpoint. A1 lesson/course styles also define mobile navigation presentation, while the inspected A1 index and lesson rely on `app-shell.js` for shared shell behavior.

**Design response:** Audit actual navigation on homepage, level index, lesson, practice and tool pages at mobile widths. Ensure active state, labels, tap targets, safe-area spacing, keyboard behavior and destination consistency. Do not assume a source declaration proves runtime behavior.

**Priority:** High.

### UX0-08 — Lesson learning structure is visible, but the user's current step and next action could be clearer

**Evidence:** The representative A1 Lesson 01 has a lesson header, objectives, tags, phrase cards, listen controls, usage/pronunciation notes, quiz, score feedback, completion panel and return links. The source shows clear instructional sections, but the inspected header/tags do not provide a single explicit stepper or "Learn → Practice → Check → Continue" overview.

**Design response:** Develop a consistent lesson shell with a compact progress/section indicator, clear action labels, feedback and a strong next-step action. Verify every lesson family before applying shared patterns.

**Priority:** Medium–High.

### UX0-09 — The language selector is a strong existing feature but must be represented consistently

**Evidence:** Homepage JavaScript stores `ss-language` and offers Roman Urdu, Urdu and English choices in a dialog. The product specification states that actual language coverage varies by feature/page.

**Design response:** Keep the selector easy to find and consistent. Avoid implying that every lesson/tool is fully translated until coverage is audited. Check Urdu RTL layout separately in rendered testing.

**Priority:** Medium–High.

### UX0-10 — App-like intent is present in metadata, but installation and standalone experience are not yet verified

**Evidence:** `manifest.webmanifest` sets `display: standalone`, start URL, scope, theme/background colors and an SVG icon. The source alone does not establish successful installation, icon rendering, launch behavior or offline reliability.

**Design response:** Treat installability as an optional enhancement after core UX clarity. Verify PWA installation and launch on supported Android browsers; do not market app-like behavior as verified until tested.

**Priority:** Medium; requires device/browser verification.

## 3. Preservation requirements for all UX work

- Preserve all existing lesson URLs, IDs and direct access.
- Preserve every learner progress key and stored value; no progress reset or silent migration.
- Preserve the existing language preference key and its actual coverage limitations.
- Preserve quiz behavior, completion thresholds and explanations.
- Preserve the free-access model and no-mandatory-account approach.
- Preserve service-worker/offline behavior; update cache versions and precache only when source assets change.
- Keep the current static HTML/CSS/vanilla-JS architecture unless a separate, evidence-based decision is approved.
- Do not hide or delete learning content as a shortcut for simplifying the homepage; reorganize it into clearer destinations.

## 4. Recommended UX-0 continuation

1. Inspect all six level indexes for common and divergent UI patterns.
2. Inspect representative lesson templates from beginner, intermediate and advanced levels.
3. Inspect practice tools, Word Explorer, Spain Life and shared `app-shell.js`.
4. Inventory global navigation and responsive breakpoints across all page families.
5. Capture actual screenshots at mobile and desktop widths when browser/device execution is available.
6. Produce the final UX-0 issue register with severity, dependencies, proposed batches and acceptance criteria.

## 5. First implementation batch recommendation

After UX-0's shared patterns and baseline dependencies are reconciled, start with a focused **UX-1 foundation batch**: design tokens, typography verification, button/card/navigation states and shared responsive primitives. Do not begin a homepage visual overhaul before resolving its content hierarchy and stale availability copy.

## 6. Verification limits

- No application source files were changed in this audit.
- No browser screenshot or live rendered page was available in this source inspection.
- No Android, desktop, keyboard, screen-reader, RTL, TTS, installability or offline runtime test is claimed.
- The source observations are confirmed; the stated user impacts are design hypotheses to validate during usability walkthroughs.


## 7. Cross-level and shared-shell audit continuation (29 November 2026)

**Additional source files inspected:** `a1/index.html`, `a2/index.html`, `b1/index.html`, `b2/index.html`, `c1/index.html`, `c2/index.html`; representative lessons `a1/lesson-01.html`, `b1/lesson-01.html`, `c2/lesson-01.html`; `a1/app-shell.js`, `a1/course.css`, `a1/practice.html`, and `tools/word-explorer.html`.

### UX0-11 — A1 core lesson numbering collides with end-of-level module numbering

**Evidence:** A1 index lists core lessons 01–25 and separately lists four end-of-level activities numbered 25–28. The page labels the first group as lessons, but the repeated number 25 is visually ambiguous. Its progress script also counts lesson-prefixed entries against a 25-lesson denominator.

**Design response:** Keep stable file paths and storage keys. Reconcile curriculum mapping first, then distinguish core lesson IDs from closing module IDs in the interface (for example, separate labels such as “Core 25” and “Closing 25” or a non-overlapping presentation sequence). Do not silently renumber files or learner records.

**Priority:** High; depends on Phase 6 mapping reconciliation.

### UX0-12 — A2 index copy and availability list disagree

**Evidence:** A2 metadata/intro describe twenty available starter lessons, while the same index continues listing lesson links beyond lesson 20 (including lesson 21 and subsequent entries). The earlier baseline also recorded the homepage A2 count mismatch.

**Design response:** Reconcile all A2 lesson files, mapped outcomes and actual QA state before updating counts, labels or homepage cards. Do not assume every linked page is complete merely because its link exists.

**Priority:** Critical dependency on Phase 6.

### UX0-13 — Level status language is not consistently tied to the same meaning

**Evidence:** B1 index says its 24 core lessons and four closing activities are implemented, while also stating live verification and broader QA remain required. B2 index says “IN DEVELOPMENT” while listing 24 core lessons and four closing modules as available and separately noting live/browser QA pending. C1 uses “AVAILABLE · QA PENDING”; C2 says “IN DEVELOPMENT” while listing the full 24-core/4-closing structure in its index.

**Design response:** Define separate, consistent status dimensions: content availability, development completeness and QA/release verification. Avoid one badge that conflates these states. Make status wording truthful and consistent across homepage, indexes and closing modules.

**Priority:** High; depends on Phase 6 status baseline.

### UX0-14 — Course header/brand implementation diverges across levels

**Evidence:** A1 index/lesson use the horizontal logo SVG; B1 lesson uses a text/mark brand treatment; C2 index and C2 Lesson 01 also use the text/mark treatment, while other inspected course pages use the SVG image. Header link labels and presence of Word Explorer also vary by page.

**Design response:** Standardize shared brand/header structure and destination behavior across levels after inventorying all page families. Preserve accessible names and valid relative paths. Confirm logo asset choice before replacing any header.

**Priority:** Medium–High.

### UX0-15 — Lesson navigation and instructional shell vary between levels

**Evidence:** Inspected A1 Lesson 01 ends with links to the A1 index and homepage, with no explicit next-lesson link. Inspected B1 Lesson 01 includes previous/course/next links. C2 Lesson 01 has a different lesson content structure and must be checked for equivalent completion and navigation controls. A1 and B1 also use different progress thresholds and quiz schemas in the inspected samples.

**Design response:** Audit navigation and completion patterns across representative templates before introducing a shared lesson shell. Standardize the visible learning journey where appropriate, but preserve each level's learning outcomes, assessment logic and completion thresholds unless the curriculum/assessment audit separately approves changes.

**Priority:** High.

### UX0-16 — Shared mobile navigation has limited route awareness and may create inconsistent destinations

**Evidence:** `a1/app-shell.js` injects Home, Learn, Practice, Progress and Language. Its route logic distinguishes B1, lessons and practice, but the Learn/Progress destinations are based on the A1 course index for the inspected implementation. The script also uses a fixed five-column bottom bar below 760px. Word Explorer has a separate header/back-link pattern and does not visibly load this shared shell in its inspected HTML.

**Design response:** Map intended navigation destinations for every page family (A1–C2, lesson, practice, tools, Spain Life) and ensure current-level context is retained. Verify bottom-bar safe-area, keyboard overlap, active state and touch target behavior on actual mobile devices before redesign.

**Priority:** High.

### UX0-17 — Word Explorer is an online tool with an external-data boundary that should be clear in the product navigation

**Evidence:** Word Explorer labels itself “ONLINE LANGUAGE TOOL”, shows an online lookup indicator and explains that dictionary/translation results depend on external services; it also discloses that searched words/phrases are sent to external services. It has a distinct page header and language selector for explanations.

**Design response:** Keep online-only status and external lookup disclosure clear when placing the tool in a unified navigation. Do not imply offline dictionary functionality or full translation coverage. Check mobile layout and error/loading states during tool QA.

**Priority:** Medium.

### UX0-18 — Practice is currently presented as an A1-linked tool, not yet a clearly level-aware practice destination

**Evidence:** The inspected practice page describes vocabulary from A1 lessons and links back to the A1 course. Shared mobile navigation routes non-B1 pages to the A1 practice path; B1 is explicitly routed to A1 practice as well.

**Design response:** Decide whether Practice is intentionally a shared A1 vocabulary tool or a future cross-level practice hub. Label it accurately in navigation and avoid suggesting level-aware practice until the content and routing support it.

**Priority:** Medium–High.

## 8. Revised UX-0 completion status

The cross-level source review is now broader, but UX-0 is **not complete**. Remaining work includes inspecting the remaining Spain Life/tool pages and full responsive/navigation behavior; checking all six indexes and lesson templates systematically rather than relying only on representative samples; reviewing full shared homepage navigation logic; and obtaining rendered mobile/desktop screenshots or device evidence. No browser/device verification is claimed.


## 9. Homepage, Spain Life and PWA source review

**Additional files inspected:** root `index.html`, root `app.js`, `sw.js`, and Spain Life pages `a1/spain-transport.html`, `a1/spain-healthcare.html`, `a1/spain-airport.html`.

### UX0-19 — Homepage mobile navigation sends users to A1-specific destinations

**Evidence:** Root `app.js` injects Home, Learn, Practice, Progress and Language. Learn points to `a1/index.html`, Practice points to the homepage's first-lesson anchor, and Progress points to `a1/index.html#progressText`. The separate `a1/app-shell.js` navigation points Practice to the A1 practice page and Progress to the A1 index. The two navigation implementations therefore use different Practice destinations and neither provides a level-aware destination for the other course levels.

**Design response:** Define one navigation contract and page-context rules before restyling. Decide whether Practice means the homepage sample, the A1 practice tool or a cross-level practice hub. Make Progress route to a meaningful learner progress view rather than a hard-coded A1 anchor when broader progress is available.

**Priority:** High.

### UX0-20 — Spain Life pages share lesson-like content but use a separate contextual navigation pattern

**Evidence:** Inspected Spain Life pages use the course stylesheet and lesson-wrap/learning-box structure, but their bottom navigation is topic-specific (for example, Transport → Practice or Healthcare → A1 course). They do not show the same app-shell script inclusion visible on A1/B1/C2 lesson samples. Their quiz completion writes Spain Life IDs into the A1 completion key. This is a real implementation relationship that must be preserved or deliberately redesigned, not assumed to be a separate course.

**Design response:** Decide how Spain Life belongs in the information architecture (supporting practical resource within Learn, or a distinct destination). Keep topic-to-topic navigation predictable and ensure any shared mobile navigation retains the user's Spain Life context. Preserve the existing completion storage semantics until the progress model is audited.

**Priority:** Medium–High.

### UX0-21 — PWA cache strategy is versioned, but offline experience needs a route-level audit

**Evidence:** `sw.js` uses a versioned cache name (`spanish-seekho-v108`), precaches a defined file list during install, removes old cache names on activation, and uses cache-first behavior with network fallback and homepage fallback. This confirms an offline strategy exists in source, but it does not prove all course lessons, closing modules, Spain Life pages or tool assets are available offline.

**Design response:** Build a route/asset coverage matrix for core learner journeys before changing navigation or page architecture. Any future source-asset change must update the cache version and verify the intended offline routes; do not claim offline coverage from the presence of a service worker alone.

**Priority:** High for release QA; requires browser/device testing.

### UX0-22 — Homepage and shared shell use separate language-picker implementations

**Evidence:** Root `app.js` and `a1/app-shell.js` both build a language dialog and persist `ss-language`, but the copy and implementation differ. Word Explorer has its own explanation-language select, rather than visibly using the same app-shell language control. This may be intentional because it controls explanation language, but the relationship is not obvious from the UI source.

**Design response:** Define one consistent global language preference experience while retaining feature-specific language controls where they serve a distinct purpose. Clearly distinguish interface/support language from a tool's result/explanation language. Preserve `ss-language` and test Urdu RTL on each page family.

**Priority:** Medium–High.

## 10. UX-0 remaining gaps

The source audit now covers all six level indexes, three representative lesson templates, shared shell/CSS, homepage, A1 practice, Word Explorer, three Spain Life pages and the service worker. It remains a **source-level audit, not a complete UX-0 sign-off**. Remaining gaps: inspect all remaining lesson templates and Spain Life pages systematically; inspect every tool's loading/error/empty states; check all relative navigation paths; inspect all responsive breakpoints and touch-target rules; and obtain real rendered screenshots/device walkthroughs for mobile and desktop. No runtime, keyboard, screen-reader, RTL or offline test is claimed.


## 11. Final lesson-family and supporting-page source pass (30 November 2026)

**Additional files inspected:** A2/B2/C1 lesson 01; A1 lesson 25; A2 lesson 23; B2/C1/C2 lesson 24; A1/B1/C2 closing review modules; remaining Spain Life pages (Airport, Housing, Public Offices, Shopping); Word Explorer HTML/JS/CSS; A1 Practice; and the homepage/shared-shell scripts.

### UX0-23 — Lesson navigation is inconsistent at level boundaries and closing-module boundaries

**Evidence:** A2 Lesson 01 and A1 Lesson 25 show only course/review links and no next-lesson action. B2 Lesson 01 and C1 Lesson 01 include a next link; B2/C1 Lesson 24 return to their course overview, while C2 Lesson 24 says closing modules are “coming soon” even though the C2 index lists all four closing modules. A1 core Lesson 25 also shares its displayed number with closing Module 25.

**Design response:** Define a consistent navigation contract for previous, course overview, next core lesson and transition to closing modules. Generate boundary-aware labels and destinations from verified curriculum mappings. Keep every current URL and avoid adding a next link where no valid next step exists.

**Priority:** High; depends on Phase 6 curriculum mapping and status reconciliation.

### UX0-24 — A2 progress UI does not reflect its listed core lessons

**Evidence:** The A2 index lists lesson links 01–23 but its inline script reads only `ss-a2-end-done` to update the four closing-module statuses and closing progress. It does not read `ss-a2-done` or display a core-lesson progress counter. A2 Lesson 23 identifies itself as “CORE MODULE 20 · LESSON 23”, confirming that lesson file numbering and curriculum outcome numbering are not interchangeable.

**Design response:** Reconcile A2's 24-outcome mapping and lesson-file sequence before changing the denominator or display. Then show core and closing progress separately, reading existing storage keys without rewriting learner data.

**Priority:** Critical dependency on Phase 6.

### UX0-25 — Supporting pages have several distinct navigation and completion patterns

**Evidence:** The six inspected Spain Life pages use lesson-like content and quiz completion stored under `ss-a1-done`, but use topic-specific bottom links and do not visibly load the shared app shell. A1 Practice is a four-mode tool with its own flashcard state and return links. Word Explorer has its own header and explanation-language selector; its JavaScript performs external dictionary lookups, uses a seven-day local cache, and includes a small curated fallback.

**Design response:** Treat Spain Life, Practice and Word Explorer as distinct product destinations with explicit roles and consistent ways back to Learn/Home. Preserve each tool's state/cache semantics and disclose online lookup behavior. Do not label the Word Explorer as an offline dictionary.

**Priority:** Medium–High.

### UX0-26 — Closing-module availability and core-lesson progression copy can become stale

**Evidence:** C2 Lesson 24 says “Closing modules coming soon” while C2's index lists modules 25–28. A1 Lesson 25 is the final numbered core lesson and its page has no next-step link to the closing pathway. Across sampled A1/A2/B2/C1/C2 lessons, the placement and wording of previous/course/next links differ.

**Design response:** Make lesson boundary messaging derive from the actual level pathway state. Distinguish “next core lesson”, “closing activity” and “course overview”; do not imply that a listed activity is unavailable or available without checking its file and QA status.

**Priority:** High.

## 12. UX-0 source-audit conclusion

The source-level UX-0 review now covers all six level indexes; representative beginner, elementary, intermediate and advanced lesson pages; selected final core lessons and closing modules; homepage and shared JavaScript; A1 Practice; Word Explorer; all six Spain Life pages; shared course CSS; and service-worker source.

**Source-audit status: complete for the inspected page families. Overall UX-0 sign-off: pending runtime evidence.** The remaining validation cannot be honestly completed from source inspection alone: rendered mobile/desktop screenshots, route walkthroughs, touch-target and safe-area checks, keyboard and screen-reader review, Urdu RTL rendering, TTS behavior, PWA installability and offline route coverage. These should be completed when browser/device execution is available. No live visual or runtime verification is claimed.

The next safe step is UX-1 design-foundation specification and token inventory, while keeping homepage redesign and any progress/navigation code changes blocked on the Phase 6 count, mapping and storage findings.
