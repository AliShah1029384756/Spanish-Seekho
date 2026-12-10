# Spanish Seekho — UX & Visual Design Improvement Plan

**Status:** UX-0 source audit completed; UX-1 foundation in place; UX-2 homepage first-visit source refresh implemented on 11 December 2026; live/browser/device verification pending  
**Approved:** 29 November 2026  
**Design direction:** Modern + Friendly  
**First priority:** Visual design  
**Product framing:** A dedicated Spanish-learning platform, not merely a collection of web pages  
**Primary audience:** Pakistani learners, including first-time and mobile-first learners

## 0. Current audit checkpoint

The source-level review is recorded in [UX-AUDIT-BASELINE.md](UX-AUDIT-BASELINE.md). It covers all six level indexes, representative lesson families and boundary pages, shared styles/scripts, practice, Word Explorer and all six Spain Life pages. Source-audit work is complete for inspected page families; overall UX-0 sign-off remains pending rendered-browser/device evidence (screenshots, route walkthroughs, accessibility, RTL, PWA and offline checks).

## 1. Product experience goal

Spanish Seekho should feel like a coherent learning product when opened for the first time. A new visitor should quickly understand what the platform offers, where to begin, what a learning level means, how a lesson works, and how progress is followed.

The current project is still being built. There is not yet a basis to describe pre-launch observations as feedback from the final launched user population. This work is proactive product design and pre-release usability preparation, not a claim that real-user research has been completed.

**Experience promise:** Open the platform, understand the next step, begin learning, and always know how to continue.

## 2. Approved design direction

- **Modern + Friendly:** polished, contemporary, welcoming and motivating; avoid a childish or overly corporate appearance.
- **Visual-first priority:** establish a consistent, attractive visual system and clear page hierarchy before adding decorative features.
- **App-like learning experience:** homepage/dashboard should foreground the learner's journey rather than behave only as a marketing landing page.
- **Self-explanatory interaction:** clear labels, visible next actions, familiar patterns and helpful feedback; avoid relying on unexplained icons.
- **Mobile-first:** design for narrow screens and touch interaction, then scale gracefully to desktop.
- **Product identity:** retain Spanish Seekho's Pakistani learner focus, free-access mission, Roman Urdu default and supported Urdu/English options.

## 3. Target first-visit journey

1. **Understand:** immediately identify Spanish Seekho as a free Spanish-learning platform for Pakistani learners.
2. **Choose language:** find Roman Urdu, Urdu-script and English controls where supported.
3. **Choose a starting point:** understand A1–C2 at a glance; a complete beginner is clearly guided to A1.
4. **Start learning:** open a clearly signposted first or next lesson.
5. **Understand the lesson pattern:** Learn → Practice → Quiz/Check → Result/Feedback → Continue.
6. **See progress:** distinguish core lessons from separate closing modules and show a clear continuation action.

Do not force a long onboarding form or block access behind account creation. A short optional walkthrough or first-visit tips may be considered after the core interface is clear.

## 4. Visual and interaction workstreams

### UX-0 — Experience and interface audit
- Inspect homepage, global navigation, level indexes, lesson pages, practice tools, closing modules and footer.
- Capture screenshots at representative Android/mobile and desktop widths.
- Map the first-visit journey and identify confusing, inconsistent, hidden or ambiguous controls.
- Record current design tokens, typography, colors, spacing, cards, buttons, icons and responsive breakpoints.
- Separate confirmed source observations from design hypotheses; do not label hypotheses as user-reported defects.

### UX-1 — Visual design system
- Define a consistent palette, typography scale, spacing rhythm, border/radius, shadows, icon style and component states.
- Foundation inventory and proposal are recorded in [UX-DESIGN-SYSTEM.md](UX-DESIGN-SYSTEM.md). Semantic tokens and a shared visible keyboard-focus outline are in place. The first shared-component migration now uses semantic tokens for selected homepage buttons/cards, course progress/cards/lesson navigation and Word Explorer panels/actions; original dimensions and page-specific states are retained.
- Establish reusable patterns for primary/secondary buttons, cards, progress, alerts, lesson navigation, quiz options and language controls.
- Ensure contrast, readable type sizes, visible focus states and adequate touch targets.
- Keep effects lightweight; avoid visual clutter, heavy animation and unnecessary dependencies.

### UX-2 — Platform home and navigation
- Rework the homepage/dashboard hierarchy so the learning action is immediately visible.
- Give learners a clear "Start learning" or "Continue learning" path based on available progress.
- Present A1–C2 as understandable pathways, with beginner guidance and concise level descriptions.
- Make navigation predictable across homepage, levels, lessons, practice and help.
- Make the platform's purpose, free access and language options easy to discover without overwhelming the first screen.

### UX-3 — Lesson and learning-flow interface
- Standardize lesson headers, objectives, content sections, examples, pronunciation controls, practice, quiz, results and next-step navigation.
- Use explicit text labels alongside icons where meaning may not be obvious.
- Make completion state, score/feedback and the next action unmistakable.
- Keep the instructional content readable and scannable without turning every lesson into a long wall of text.

### UX-4 — Guidance and help
- Add a concise "How to use Spanish Seekho" guide with visual, step-by-step instructions.
- Explain levels, lesson flow, quiz behavior, progress saving, language selection and offline availability accurately.
- Consider an optional, dismissible first-visit walkthrough only if the interface itself does not sufficiently explain the basics.

### UX-5 — Responsive, accessibility and usability verification
- Review mobile/Android and desktop layouts, touch targets, keyboard navigation, focus visibility, contrast, semantic labels and Urdu RTL.
- Walk through the platform as a first-time learner with no prior project knowledge.
- Verify that the user can identify the platform, select a level, open a lesson, complete its available interaction and find the next step without verbal coaching.
- Check that progress, routes, language preference, quizzes, TTS and service-worker/offline behavior are not broken by visual changes, where those features are in scope and testable.

## 5. Design acceptance criteria

The UX track is not complete merely because pages look more attractive. It must satisfy all of the following:

- A first-time visitor can tell what Spanish Seekho is and who it is for.
- A complete beginner can identify A1 as the sensible starting point.
- The main learning action is visually prominent and unambiguous.
- Navigation and page layouts are consistent across the platform.
- A lesson's structure and next action are easy to understand.
- Progress and closing modules are not visually confused with core lessons.
- Mobile layouts are readable, touch-friendly and free from avoidable horizontal overflow.
- Language controls and Urdu RTL presentation are understandable and usable where supported.
- Existing lesson URLs, IDs, localStorage progress keys, language preference, quiz behavior and offline/PWA behavior are preserved.
- Changes are checked at source level and through available browser/device tests; unverified behavior is explicitly recorded.

## 6. Batch execution and release rule

Use the project's agreed batch rule: **Audit → Fix → Test → Document → Commit → Deploy → Verify → Next batch.**

- Work in small, coherent UX batches. Do not redesign every page in one uncontrolled change.
- Finish and verify each batch before marking it complete or moving to the next.
- Record screenshots, files changed, checks run, deployment evidence and remaining limitations.
- Deploy meaningful approved source batches; do not claim a live visual fix from a successful build alone.
- Never reset or migrate learner progress as a side effect of styling.
- Do not rewrite the site architecture solely to achieve a visual refresh.

## 7. Relationship to the ten-phase curriculum roadmap

This is a **parallel product-experience track**, not a replacement or renumbering of the agreed ten curriculum/engineering phases. Phase 6 baseline and quiz audit work continues under the Master Execution Roadmap. UX findings should be coordinated with relevant structural, learning-experience and final regression phases to avoid duplicate work and conflicting edits.

Current checkpoint: UX-0 source audit is documented. UX-1 semantic tokens, focus treatment, first shared-component token migration and a follow-up control-state batch are implemented. The latter standardizes 44px answer targets, pointer/disabled cursors, hover feedback and quiz selected/correct/wrong-disabled states. Source-only validation has passed; rendered browser/device checks remain open.

## 8. Explicit non-goals

- Do not claim that actual launch users have validated the redesign before launch.
- Do not copy another learning app's branding or reproduce its interface wholesale.
- Do not add gamification, accounts, paid services, trackers or heavy libraries without a separate product decision.
- Do not change curriculum scope, lesson numbering or assessment rules as part of a visual-only batch.
- Do not sacrifice clarity, accessibility, performance or learning content for decoration.

## 9. Decision log

- 29 November 2026: Owner approved **Modern + Friendly** design direction.
- 29 November 2026: Owner selected **visual design** as the first priority.
- 29 November 2026: Owner clarified that the platform is still under development; final-launch user feedback does not yet exist. The goal is to make the finished product immediately understandable, similar to familiar learning apps.
- 29 November 2026: Product framing confirmed as a **specialized learning platform**, not simply a website.


---

## 7. UX-2 implementation checkpoint — homepage first-visit journey (11 December 2026)

The owner reaffirmed that the primary product priority is the real learner-facing experience: a visitor should understand Spanish Seekho, find a level, start learning and discover practice without confusion. The homepage source was updated accordingly.

**Implemented:** a clearer Roman Urdu-first hero and A1 CTA; internal QA wording removed from public cards; one compact six-level course directory replaces the long uneven selected-lesson list; Learn → Practice → Check & continue guidance; existing A1 practice modes surfaced; Spain Life and Word Explorer cards aligned; homepage copy expanded across Roman Urdu, Urdu and English; responsive card layouts and focus styling added; mobile navigation points to the full course directory rather than A1-only progress.

**Preservation:** no lesson URL, lesson page, level-specific progress key or quiz schema was changed. Existing homepage `ss-language` and `ss-completed` storage keys and es-ES browser speech behavior were retained. Service-worker cache advanced to v109 without removing existing precache entries.

**Source checks:** all six level destinations present; six level cards; no public QA-note phrases; 89 translation keys mapped; HTML nesting and CSS braces balanced. These checks do not prove rendered browser behavior.

**Pending:** verify the GitHub Pages deployment, real first-visit desktop/mobile rendering, language picker interaction, TTS playback, keyboard/touch navigation and service-worker cache refresh/offline behavior. Do not mark UX-2 complete until those checks are evidenced.


**Follow-up enhancement in the same homepage batch:** A conditional **Continue learning** card now appears only when an existing core-lesson progress key contains a recognised completed lesson. It reads (without writing or migrating) the existing `ss-a1-done` through `ss-c2-done` arrays, selects the highest level with saved progress, and links to the lesson after the highest-numbered completed lesson (or the first incomplete lesson if the core sequence is already complete). First-time visitors with no saved lesson progress do not see the card. End-of-level keys and all learner data remain untouched. All six key names were cross-checked against their level index pages. Homepage language mapping now covers 91 labelled strings including this resume card.
