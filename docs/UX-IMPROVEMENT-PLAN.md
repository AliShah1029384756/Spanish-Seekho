# Spanish Seekho — UX & Visual Improvement Plan

**Plan version:** 1.0  
**Prepared:** 29 November 2026  
**Owner-approved direction:** Modern + Friendly  
**First priority:** Visual design and overall appearance  
**Parallel objective:** Make the product self-explanatory and easier for first-time learners  
**Repository:** https://github.com/AliShah1029384756/Spanish-Seekho

## 1. Why this work is needed

User feedback reports that some visitors cannot easily understand what Spanish Seekho is, where to begin, or how to use it. Treat this as a product usability signal, not merely a request to decorate the pages.

The redesign must achieve two connected outcomes:

1. Improve visual quality, consistency and perceived product quality.
2. Reduce confusion so a first-time learner can identify the next action without outside help.

The owner selected **Modern + Friendly** as the visual direction and **visual appearance** as the first priority. Clarity and usability remain acceptance requirements, not optional later polish.

## 2. Product and design principles

- **Modern + Friendly:** polished, warm, approachable and encouraging; avoid a childish or overly corporate look.
- **Mobile-first:** Android browser use is a primary design constraint; desktop must remain responsive.
- **Clear before clever:** obvious headings, action labels, hierarchy and navigation take priority over decorative effects.
- **Consistent design system:** shared typography, spacing, colors, buttons, cards, form controls, progress states and navigation patterns across homepage, levels, lessons and tools.
- **Accessible by default:** semantic HTML, readable contrast, visible keyboard focus, meaningful labels, large touch targets, reduced-motion support and correct Urdu RTL behavior.
- **Performance-conscious:** retain the lightweight static HTML/CSS/vanilla-JS architecture; avoid heavy frameworks, mandatory external dependencies and unnecessary animation.
- **Honest product language:** describe actual course availability, language coverage, progress behavior and offline capability accurately.
- **Preserve learning continuity:** do not break lesson URLs, IDs, quiz behavior, localStorage keys, language preference, learner progress, service-worker behavior or direct access to lessons.
- **Evidence-led:** distinguish source inspection, automated checks, manual device testing and live deployment verification. Never claim a UX issue is resolved without relevant evidence.

## 3. Initial source-level observations (29 November 2026)

These are preliminary observations from the current repository source, not a complete visual or usability audit:

- The current global stylesheet already uses a warm cream background, deep green, lime and orange accents, DM Sans and Playfair Display. The redesign should evaluate and refine this identity rather than replace it without reason.
- The homepage currently contains a hero, language control, Word Explorer link, first-lesson sample, quick practice, level pathway and lesson directory.
- The homepage hero offers “Start learning” and “Practice”, but the first-time journey and how-to guidance need to be evaluated with a novice-user walkthrough.
- The homepage A2 card still says “20 starter lessons”, although the current baseline inventory records 23 core lesson files/links. This is also a Phase 6 factual-consistency issue and must be reconciled there; UX work must not create a competing count.
- The homepage currently places six level cards in one pathway. Their visual hierarchy, descriptions, availability labels and beginner recommendation need review.
- The initial source excerpt confirms responsive CSS rules, but source responsiveness alone does not establish successful Android/mobile usability.
- No full browser-based visual audit, accessibility audit or first-time-user usability test is claimed by this plan.

## 4. Workstreams and sequence

UX work runs as a coordinated parallel track alongside the ten-phase curriculum/repair roadmap. It must not block necessary curriculum QA, and it must not silently modify curriculum content.

### UX-0 — Baseline and evidence capture

- Inspect the complete homepage, all six level indexes, representative core lessons, closing modules, practice pages, Word Explorer and shared navigation.
- Record page templates, shared and inconsistent components, responsive breakpoints, typography, spacing, color usage, buttons, cards, forms, progress displays and language controls.
- Capture representative desktop and Android/mobile screenshots where a real browser/device is available.
- Walk through the site as a first-time learner: identify the product, select a language, choose a level, open a lesson, understand the lesson flow, complete a quiz and locate progress.
- Record each problem with page/route, evidence, severity, affected users, proposed change and regression risks.
- Separate confirmed source issues from hypotheses requiring user testing.

**Exit gate:** a page-by-page UX inventory and prioritized issue list exist; no redesign assumptions are treated as verified findings.

### UX-1 — Visual design system

- Define color tokens, typography scale, spacing scale, layout widths, radii, shadows, borders, focus states and responsive rules.
- Define reusable patterns for primary/secondary buttons, links, cards, level badges, progress indicators, lesson navigation, callouts, quiz answers, feedback and language selection.
- Establish consistent icon use with text labels where meaning may be unclear.
- Define Urdu RTL and mixed Spanish/Latin-script behavior.
- Review contrast, touch-target size and reduced-motion behavior.

**Exit gate:** design tokens and component rules are documented and validated against representative homepage, level and lesson templates before broad rollout.

### UX-2 — Homepage visual redesign (first implementation batch)

- Make the product purpose and Pakistani-learner value proposition immediately clear.
- Establish one unmistakable primary action for a new learner.
- Explain that a complete beginner should start at A1; do not imply users must progress linearly or unlock later lessons.
- Make language choice visible and understandable.
- Clarify what is free and what the available learning support languages mean without overclaiming full translation coverage.
- Improve hierarchy and spacing for the hero, pathway, first lesson, practice preview and directory.
- Review mobile fold order and avoid overwhelming new visitors with too many equal-priority choices.
- Ensure all level availability statements match the Phase 6 baseline and current code.

**Exit gate:** first-time user can explain what the site offers and identify the correct first action in a short usability check.

### UX-3 — Level index and learner orientation

- Make each level's purpose, intended learner, prerequisites (if any), availability and next action clear.
- Visually distinguish core lessons from separate closing modules.
- Show core and closing progress separately where appropriate, with accurate counts and labels.
- Explain what A1–C2 means in plain language without implying official certification.
- Keep direct lesson access and existing routes.

### UX-4 — Lesson template and learning flow

- Standardize lesson title, learning objectives, estimated effort only where evidence supports it, content sections, vocabulary, examples, pronunciation controls, practice, quiz, result and next-step navigation.
- Make the sequence understandable: Learn → Practice → Check understanding → Continue.
- Give buttons descriptive text; do not rely on unlabeled icons.
- Make correct/incorrect feedback, retry behavior and completion status visible and accessible.
- Preserve each lesson's actual pedagogy and content; do not force every lesson into a misleading identical structure.

### UX-5 — Help, onboarding and learner support

- Add a concise “How to use Spanish Seekho” guide with simple steps and visuals.
- Consider an optional, dismissible first-visit walkthrough only if it does not obstruct access or create persistent-state problems.
- Explain language switching, level choice, lesson completion, progress saving, pronunciation aids and offline limitations accurately.
- Ensure the help guide is reachable from obvious navigation points.

### UX-6 — Responsive, accessibility and regression validation

- Test small Android viewport, larger mobile, tablet and desktop layouts using actual browser/device tools when available.
- Check keyboard navigation, visible focus, semantic headings, labels, contrast, touch targets, zoom/reflow, reduced motion and screen-reader names where test tools are available.
- Check Urdu RTL and mixed-direction Spanish/Latin text.
- Recheck all affected links, language selection, quizzes, localStorage progress, service-worker assets and offline behavior if app-shell files change.
- Record untested items explicitly; do not substitute source inspection for device testing.

### UX-7 — Rollout and release

- Ship in small page/template batches, not a single unreviewed site-wide rewrite.
- After each meaningful source batch: validate, update documentation, commit, check GitHub Actions, and verify deployed routes and interactions where a live browser is available.
- If shared CSS changes affect many pages, inspect representative pages from all six levels before declaring the batch complete.
- Keep a rollback path and record before/after evidence.

## 5. Priority order

1. First-time visitor clarity and homepage visual hierarchy.
2. Shared design tokens and common components.
3. Level-index clarity and accurate progress presentation.
4. Lesson-template consistency and action clarity.
5. Help/onboarding guide.
6. Accessibility, responsive and cross-level regression closure.

The visual redesign is the first priority, but it must not make navigation or learning instructions less clear.

## 6. Definition of done for each UX batch

A UX batch is complete only when all applicable conditions are met:

- Scope and affected routes are listed.
- Source changes are implemented and reviewed.
- Visual hierarchy and responsive layout are checked at relevant viewports.
- Navigation, controls and visible labels behave as intended.
- Accessibility checks relevant to the batch are performed.
- Existing routes, IDs, localStorage progress and language preference are preserved.
- Service-worker cache is reviewed and versioned if app-shell assets changed.
- Documentation and issue status are updated.
- GitHub commit and Pages workflow result are recorded.
- Deployed behavior is checked where browser access is available; otherwise the limitation is stated explicitly.

## 7. Explicit non-goals and safeguards

- No framework migration or full rewrite.
- No unnecessary animation, large image payloads or decorative clutter.
- No removal or renumbering of existing lessons.
- No reset or migration that discards learner progress.
- No redesign-only change that hides available lessons or blocks direct access.
- No inaccurate claims about complete Urdu/English translation, offline availability, course completion or CEFR certification.
- No claim of user-tested success based only on an attractive mockup or source inspection.

## 8. Current status

**Approved direction:** Modern + Friendly.  
**First priority:** Visual design and overall appearance.  
**Usability requirement:** Make the platform self-explanatory for first-time learners.  
**Current stage:** Plan approved; UX-0 baseline audit is the next UX task.  
**Implementation status:** No UX redesign source changes have been made as part of creating this plan.

Related programme documents:
- [Master Execution Roadmap](MASTER-EXECUTION-ROADMAP.md)
- [Phase 6 Baseline Inventory](PHASE6-BASELINE-INVENTORY.md)
- [Project Handoff](PROJECT-HANDOFF.md)
