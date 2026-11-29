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
