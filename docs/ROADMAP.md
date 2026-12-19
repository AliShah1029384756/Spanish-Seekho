# Roadmap

_Last updated: 11 December 2026_

## Implemented learning content (documented snapshot)

- A1: core lessons 01–25 + expanded practice (60-item deck) + separate end-of-level modules 25–28 (cumulative review, practical project, integrated skills practice, readiness plan).
- A2: core lessons 01–23 plus separate end-of-level modules 25–28. All 24 core outcomes have strong internal mapping evidence; this is not official CEFR certification.
- B1: core lessons 01–24 and closing modules 25–28 implemented and source-reviewed; same-pass corrections are recorded below. The latest B1 content commit was deployed successfully in Pages run 45460248990 (run 578); live route/interaction QA remains pending. B1 is not release-verified.
- Spain Life: 6 modules.
- A1 Lesson 25 remains Education, school and studies; it was preserved and mapped to core module 20. The new cumulative review uses a separate URL.
- A2 lessons 13–23: descriptions, preferences/reasons, plans, travel problems, technology, everyday solutions, review, integrated practice, home/neighbourhood, public services and connectors/sequencing. Separate closing modules 25–28 are deployed and smoke-tested.

**Product truth:** A1/A2 remain expanding starter pathways, not complete CEFR syllabi. B1 and C1 have 24 core lessons plus four closing modules implemented; owner QA and expert language review remain pending. C2 has its first four Unit 01 lessons; the remaining 24 modules are planned.

## Documentation and workflow improvements

- Added `docs/LESSON-PRODUCTION-PLAYBOOK.md`: mission, language policy, lesson blueprint, content quality, shared AI instructions, batch workflow, multi-AI coordination and validation checklist.
- Added `docs/LESSON-BATCH-PLAN.md`: default batch sizes, current starting point, next B1 planning directions and batch completion report.
- Updated `AGENTS.md` to require the new documentation and enforce batch-first lesson production.
- Updated `docs/PROJECT-HANDOFF.md` with the project mission, multi-AI handoff, verified documented course snapshot, and architecture caveats.

These are documentation/process changes. They do **not** implement a JSON lesson engine, automated validation, or automated batch generation. The A1 end-of-level activity pages are implemented as static HTML/vanilla JavaScript.

## Parallel UX & visual design track

**Current checkpoint (29 November 2026):** UX-0 initial source audit has been recorded in [UX-AUDIT-BASELINE.md](UX-AUDIT-BASELINE.md). Homepage, shared styles/scripts, A1 index and a representative A1 lesson were inspected at source level. The full UX-0 audit and rendered responsive checks remain in progress; no application source has been changed yet.



Owner-approved direction (29 November 2026): **Modern + Friendly**, with **visual design first**. Spanish Seekho is being developed as a dedicated, app-like learning platform, not just a website. The pre-release goal is that a first-time visitor immediately understands the product, where to begin, how lessons work and how to continue. This is proactive design preparation; final-launch user feedback has not yet been collected.

The detailed audit, design system, homepage/navigation, lesson-flow, help, responsive verification and acceptance criteria are in [UX-VISUAL-DESIGN-PLAN.md](UX-VISUAL-DESIGN-PLAN.md). This track runs alongside the existing ten-phase roadmap and follows the same completed-batch rule: audit → fix → test → document → commit → deploy → verify.

## Next priorities

The active programme is now governed by [MASTER-EXECUTION-ROADMAP.md](MASTER-EXECUTION-ROADMAP.md), with detailed repair evidence in [MASTER-IMPLEMENTATION-REPAIR-TRACKER.md](MASTER-IMPLEMENTATION-REPAIR-TRACKER.md).

**Current next task: Phase 6.0 — Baseline Inventory & Evidence Freeze.** Reconcile actual A1–C2 lesson files, closing modules, indexes, homepage/README counts, progress keys, quiz inventory, service-worker paths and live deployment state before editing curriculum content.

Carry forward these known release/verification gates into the baseline:
1. B1 live route and interaction QA remains pending despite previously recorded successful Pages deployments.
2. Selected A1/A2 quiz and closing-activity runtime follow-up remains pending.
3. Android/mobile, Urdu RTL, keyboard/focus, screen-reader labels, TTS, reload persistence and actual offline/PWA behavior require evidence.
4. A2 currently has 23 core lesson links in its index/README while homepage and index copy still says 20.
5. C2 has 24 core lessons and four closing modules in the current index, but one residual availability sentence still refers to only Lessons 01–12.

Do not begin broad curriculum repairs until the Phase 6.0 inventory and evidence freeze are complete. Deployment/live verification remains part of each meaningful approved repair batch, not a final-only activity.

## Completed A2 work snapshot (24 November 2026)

- Mapped all 24 approved A2 core outcomes to existing lessons; applied five targeted revisions and created A2-21–23 for modules 02, 16 and 20.
- Deployed separate A2 end-of-level modules 25–28 and added them to the A2 index.
- Live smoke tests: A2-21/22/23 each 8/8; A2-25 16/16; A2-26 five-task project saved; A2-27 listening/reading 5/5 each and assessment save; A2-28 readiness plan saved.
- See tracker sections 4, 18.2 and 19 for exact coverage, test evidence and limitations.

## Product and engineering principles

- Accuracy over volume; practical communication over filler.
- Free core learning, mobile-first, static HTML/CSS/vanilla JS unless a documented decision approves otherwise.
- Do not gate access to later lessons behind quiz completion.
- Preserve learner progress and existing direct lesson links.
- Do not claim features or course completeness without implementation and testing.



## Approved 168-module curriculum target

The owner approved a complete **168-module A1–C2 curriculum: 28 modules per level**. The authoritative level outcomes, full module sequence, assessment standard and phased implementation are in [CURRICULUM-MASTER-PLAN.md](CURRICULUM-MASTER-PLAN.md).

The 168 count is Spanish Seekho's design choice, not a CEFR requirement. Each level has 24 core teaching modules and four closing modules (revision, practical project, integrated assessment, readiness checkpoint). This is a plan, not implemented content. Do not claim full CEFR alignment, accreditation or certification without the documented review and evidence.

### Immediate sequence
1. Complete post-build live verification for B1-17–21; their source checks and Pages workflow success are recorded above.
2. Produce B1-22–24 (relative clauses, reported information and integrated communication).
3. Build B1 end-of-level modules 25–28 after core 24.
4. Preserve existing lesson URLs and local progress; do not renumber blindly.
5. Continue B1 before proceeding to B2, then C1 and C2 in order.

14. A2-21–23 deployment confirmed on GitHub Pages; Lessons 21–23 each passed live 8/8 completion flows. See tracker section 18.2.

15. A2 end-of-level modules 25–28 created, added to A2 index and precached under service-worker v69. Live checks: module 25 = 16/16; module 26 project completion saved; module 27 listening/reading = 5/5 each and save; module 28 readiness plan saved. See tracker section 19. Real offline/device/accessibility QA remains pending.
16. B1-17–21 implemented at source; current next batch is B1-22–24, followed by B1 closing modules 25–28.


## Completed B1 opening batch (24 November 2026)

- B1-01 and B1-02 passed live 8/8 quiz/completion tests. B1-03–06 live pages, headings, eight-question quizzes and submit controls verified; submissions not yet interaction-tested.
- B1 index shows six lesson cards. Service-worker cache v70 precaches B1-01–06.
- All 40 new B1-02–06 answer keys were source-checked; each page preserves ss-b1-done and its own lesson ID.


## Completed B1 follow-on batch 07–11 (24 November 2026)

- B1-07–11 are deployed and linked from the B1 index. Cache-busting live check confirmed all 11 cards and service-worker v71.
- B1-07 passed 8/8 and displayed its completion panel. B1-08–11 page/quiz/submit controls verified; submission interactions remain pending.
- Next batch B1-12–16 follows the approved master map.


## B1 Lessons 12–16 source batch (24 November 2026)

- Created five lessons for decisions/options, work experience, education/skills, applications/interviews and social issues. Source quiz/progress checks passed; 40 answer keys checked.
- B1 index source now has 16 cards and cache v72 precaches lessons 01–16. The first live browser test preceded the latest Pages build and saw the older 11-card index plus 404 for lesson 12. Publication remains pending verification.
- Next batch after publication: B1-17–21.


## B1 Lessons 17–21 source batch (24 November 2026)

- Created five lessons for causes/consequences, negotiation, advice/necessity, complaints and common present subjunctive.
- All 40 quiz keys and answer indices checked; inline JavaScript syntax compiled; existing ss-b1-done progress key and 6/8 threshold preserved.
- B1 index source lists 21 lessons; service-worker cache v73 precaches 17–21.
- The first live browser pass preceded completion of the latest Pages build and saw stale 16-card content/404s. GitHub Pages workflow run 45426795301 later completed successfully for latest source commit; fresh browser verification remains pending.
- Next batch: B1-22–24, then end-of-level modules 25–28. Broader device/offline/accessibility QA remains outstanding.


## B1 Lessons 22–24 source batch (24 November 2026)

- Added relative clauses (22), reported information (23) and integrated B1 communication (24), following the approved master map.
- Each page has learning objectives, five teaching sections, Spanish examples with Roman Urdu meanings, dialogue, production task and eight quiz questions. Existing 6/8 threshold and ss-b1-done progress key are preserved with unique lesson IDs.
- B1 index now lists 24 lessons and progress out of 24; lesson navigation continues 21→22→23→24. Service-worker cache v74 precaches lessons 22–24.
- Source re-fetch checks passed: 24 sequential index cards, 24/24 progress, eight questions and valid answer indices per new lesson, unique IDs, 6/8 threshold, sequential navigation and v74 precache entries. GitHub Pages run 45429610127 was in progress at the last check. Browser automation could not start because its service wallet balance was insufficient; do not claim public routes or quiz submissions have been tested.
- Next: B1 closing modules 25–28 after core review.


## B1 end-of-level modules 25–28 (24 November 2026)

- Added the four approved closing activities as separate pages and linked them from the B1 index: cumulative review/gap repair, practical study/work/relocation project, integrated skills assessment and B2 readiness plan.
- Module 25 contains 16 questions, explanations, lesson-specific repair links and a personal revision plan. Module 26 contains six connected production/mediation tasks with local autosave and task completion checks. Module 27 samples listening, reading, writing, speaking self-review and mediation; device TTS is clearly identified and transcript fallback is available. Module 28 contains 12 self-ratings and a learner-owned B2 plan.
- Core progress (24 lessons) remains separate from closing-activity progress (4 activities). New localStorage key: ss-b1-end-done; core key ss-b1-done is unchanged.
- Service-worker cache v75 includes all four closing pages. Source checks and inline-script compilation passed; browser automation could not start because its wallet balance was insufficient. Latest Pages workflow run 45431309579 was pending at last check.
- Next: verify publication and live interactions, then review B1 01–28 before B2.


## B1 full curriculum review and source corrections (24 November 2026)

- Reviewed Lessons 01–24 against the six-unit master plan, including grammar, Castilian usage, translations, register, dialogue, progression, overlap and learner production. Reviewed all 192 core quiz questions and keys; all lesson IDs, 6/8 thresholds and `ss-b1-done` progress behaviour are preserved.
- Reviewed closing modules 25–28 and separate `ss-b1-end-done` tracking. Module 25 has 16 cumulative questions; Module 26 has six connected project tasks; Module 27 has five listening and five reading questions plus writing, speaking self-review and mediation; Module 28 has 12 self-ratings and a learner-owned plan.
- Corrected Lessons 02–16 unit labels, Lesson 09's English translation, a Lesson 18 typo, Lesson 21 phrasing, Lesson 22's mixed-language prompts and the missing reason in Module 27's listening transcript.
- Replaced overlapping Part 5 production prompts in Lessons 17–24 with distinct guided practice; Part 7 remains the independent production challenge. Aligned the Lesson 23 reported-speech example and its translation.
- Fixed B1 mobile navigation's Practice route and applied `lang="es"` to Spanish `.es` content. Service-worker cache v78 precaches all B1 pages. Source JavaScript and quiz structures pass checks.
- The latest B1 content commit `2705fab84ccabe9d71979f3437313cd775d4f789` was built and deployed successfully in Pages run 45460248990 (run 578), with build, deploy and status-report jobs successful. Browser automation could not start due to a negative service wallet balance. Live route, quiz, module interaction, mobile/RTL, TTS and offline tests remain pending.
- B1 is source-reviewed, not release-verified. B2 remains blocked until deployment and live QA are complete.


## B1 live QA — owner will test later (25 November 2026)

- The owner asked the assistant not to run browser testing. No assistant-run live browser tests were performed; browser automation could not start because its service wallet balance was negative (-$0.24).
- Pages workflow run 45461408731 (run 583), for commit `bf805171fc83212c78edf25e270ea2a6bcd24cc6`, is now completed successfully. This is deployment workflow confirmation only, not live route or interaction verification.
- The owner will perform live QA later. Use the detailed checklist in `docs/CURRICULUM-TRACKER.md` section 28 and record actual results there.
- Keep B1 marked **source-reviewed, not release-verified**. B2 authoring is owner-authorised in parallel; B1 QA remains pending until the owner records results.


## Documentation deployment confirmation — 25 November 2026

GitHub Pages workflow run **#587** (`45530273768`) for commit `b3f478aa4945ab7bbfc647e7f3c7847a32942114` is now **completed / success**. This confirms the documentation commit passed through the Pages deployment workflow. It does **not** replace owner-run live QA or verify individual routes, interactions, audio, persistence, mobile layout, accessibility, or offline behaviour. B1 remains **source-reviewed and deployed, but not release-verified**. The owner QA checklist remains pending in `docs/CURRICULUM-TRACKER.md` section 28; B2 authoring is owner-authorised in parallel; B1 QA and any resulting fixes must still be recorded before B1 is called release-verified.


## B2 development status — owner-authorised parallel start (25 November 2026)

The owner explicitly asked to proceed with B2 while leaving B1 live/browser QA for the owner to complete later. This is an authoring-schedule decision only: **B1 QA remains pending and B1 remains not release-verified**. Do not mark any B1 checklist item passed without owner evidence. B2 content development may proceed in parallel, but no claim of B1 release verification, B2 completion, official CEFR certification, or runtime testing is permitted.

B2 opening batch now exists at b2/index.html and b2/lesson-01.html through b2/lesson-04.html. The homepage links to the new pathway. B2 service-worker precache was advanced to spanish-seekho-v80 and includes the four lessons and index. The first batch covers Unit 1: narrative perspective; complex past-time relationships; reconstructing events and conflicting accounts; and personal, historical and professional narratives. The next authoring range is **B2 Lessons 05–08** (argument, debate, persuasion and counterarguments).

Assistant-run browser testing was not performed, as requested. Source-level inspection only; live route, quiz interaction, persistence, TTS, mobile, accessibility, RTL and offline behaviour remain unverified.


## B2 batch update — Lessons 05–08 (25 November 2026)

Added source pages `b2/lesson-05.html` through `b2/lesson-08.html` and integrated them into `b2/index.html`. The second unit covers building strong arguments; debate, agreement and disagreement; persuasion, claims and evidence; and counterarguments with balanced opinions. Each new lesson contains measurable outcomes, six teaching sections with Spain-Spanish examples and English translations, audio-trigger buttons using the existing `data-say` pattern, a speaking/writing production task, and an eight-question checkpoint. Passing remains 6/8 and completion uses the existing `ss-b2-done` local progress key; lessons remain unlocked.

The B2 index now lists eight available lessons across two units and calculates progress out of eight. The homepage description now reflects eight available lessons. Service-worker cache is `spanish-seekho-v81` and its precache list includes B2 Lessons 01–08. Lesson 04 already points to the B2 pathway rather than a nonexistent Lesson 05 in its previous navigation slot; Lesson 05 continues to Lesson 06.

Source-level checks only. No browser or live-site testing was performed. B2 route loading, quiz interaction, local persistence, TTS, mobile layout, accessibility, Urdu RTL and offline behaviour remain pending. **B1 owner QA remains pending and is not waived**; keep the checklist in tracker section 28 unchanged until the owner supplies test evidence.

Next B2 authoring range: Lessons 09–12, subject to the approved B2 curriculum map and overlap review.


## B2 batch update — Lessons 09–12 (25 November 2026)

Added `b2/lesson-09.html` through `b2/lesson-12.html` and integrated Unit 03. The approved sequence covers subjunctive in complex opinions, evaluation and influence; indicative/subjunctive contrasts and shifts in meaning; conditional structures, hypotheses and counterfactuals; and complex relative, subordinate and concessive clauses. Each lesson includes explicit outcomes, six teaching sections, two Spanish examples with English translations and existing `data-say` controls per section, a speaking/writing production task, and an eight-question checkpoint. Passing remains 6/8; completion uses the existing `ss-b2-done` key; all lessons remain unlocked.

The B2 index now lists 12 available lessons across three units and calculates progress out of 12. Homepage availability text is updated. Service-worker cache is `spanish-seekho-v82` and precaches B2 Lessons 01–12. Lesson 12 links back to the B2 index rather than a nonexistent Lesson 13; Lessons 09–11 link to the next available lesson.

Source-level review only. No browser/live-site testing was performed. B2 routes, quizzes, persistence, TTS, mobile, accessibility, Urdu RTL and offline behaviour remain pending. **B1 owner QA remains pending and is not waived**; preserve tracker section 28 until owner evidence is supplied.

Next B2 authoring range: Lessons 13–16, Unit 04 — professional and academic communication, following the approved master plan.


Production handoff after this batch: the next planned B2 authoring range is **Lessons 13–16, Unit 04 — Professional and academic communication** (meetings/presentations/collaboration; reports/proposals/formal correspondence; academic discussion/source-based writing; workplace conflict/feedback/negotiation), as specified in the approved curriculum master plan. B1 owner-run browser QA remains pending.


## 25 November 2026 — B2 Lessons 13–16 completed at source level

B2 Unit 04 is now integrated: Lesson 13 meetings/presentations/collaboration; Lesson 14 reports/proposals/formal correspondence; Lesson 15 academic discussion/source-based writing; Lesson 16 workplace conflict/feedback/negotiation. Four lesson pages include six teaching sections each, 12 Spanish examples with English translations and audio controls, an integrated production task, and eight-question quiz checkpoints. Existing B2 progress key and 6/8 pass threshold are preserved. B2 index/homepage now expose 16 lessons; service worker is v84 with all B2 lessons 01–16 precached. Source checks only; no browser/live interaction, mobile, accessibility, TTS, RTL or offline test was performed. B1 owner QA remains pending. Next B2 range: Lessons 17–20.

## 25 November 2026 — B2 Lessons 17–20 implemented and integrated

Unit 05, Media, society and contemporary issues, now contains Lesson 17 news/interviews/public debate; Lesson 18 social change, technology and ethics; Lesson 19 culture, identity and intercultural perspectives; Lesson 20 multi-source summarising and comparison. Each has six teaching sections, 12 translated Spanish examples/audio controls, three outcomes, one productive task and an eight-question checkpoint. Existing progress key and 6/8 threshold are retained. Index/homepage now expose 20 lessons; service worker v85 precaches B2 01–20. Unit-boundary navigation was connected through Lessons 04, 08, 12 and 16.

Source checks only; browser/live interaction, TTS, mobile, accessibility, RTL and offline behaviour remain unverified. B1 owner QA remains pending. Next B2 batch: Lessons 21–24, Unit 06 — precision and flexible interaction.

## 25 November 2026 — B2 core Lessons 21–24 implemented

Completed Unit 06, Precision and flexible interaction: register/tone/politeness/pragmatics; idiomatic language/collocations/lexical patterns; managing misunderstandings and difficult conversations; and integrated B2 communication through defending a position, synthesising sources and negotiating. Four lessons are integrated into the B2 index and homepage; progress total is 24; service worker v91 precaches B2 Lessons 01–24. Existing `ss-b2-done` and 6/8 quiz threshold remain unchanged. Source checks only; no browser/live interaction QA was performed. B2 runtime QA and B1 owner QA remain pending. Next: B2 closing modules 25–28.


## 25 November 2026 — B2 end-of-level modules 25–28 implemented

Created four separate closing activities: `b2/b2-review.html` (25, 16-question cumulative review with lesson-linked repair suggestions and a saved revision plan); `b2/b2-project.html` (26, six-task proposal project with local autosave and minimum completion checks); `b2/b2-assessment.html` (27, listening with device TTS and transcript fallback, five-question listening and reading checks, extended writing, speaking and mediation self-review); and `b2/b2-readiness.html` (28, 12 B2 can-do statements, gap plan and C1 next-step choice). Closing-module completion uses the new `ss-b2-end-done` key; existing core lesson progress `ss-b2-done` is unchanged. All pages remain open without prerequisite locks.

Integrated all four modules into the B2 index, updated the index progress display to include 24 core lessons plus four closing activities, updated the homepage pathway summary and advanced the service-worker cache to `spanish-seekho-v92` with all four new routes precached. Source-level checks only; no browser/live route, interaction, persistence, TTS, mobile, accessibility, RTL or offline testing was performed. B2 remains in development and is not an official CEFR qualification. B1 owner-run QA remains pending and is not waived. Next phase: consolidate B2 curriculum/source review and prepare C1 mapping only after the B2 review gate is defined.


## 25 November 2026 — C1 planning gate

Created `docs/C1-SCOPE-MAP-DRAFT.md` from the approved 28-module C1 sequence in `CURRICULUM-MASTER-PLAN.md`, with a provisional descriptor-coverage map and authoring quality gates. This is planning only: no C1 lesson pages have been authored. C1 production should begin after owner-run B2 browser/device QA and a qualified Spanish-language review of the B2 corpus or an agreed representative review plan. B2 remains a learning pathway, not an accredited CEFR examination. The C1 map is provisional and should be refined against the Council of Europe CEFR Companion Volume and Instituto Cervantes Plan Curricular.


## 26 November 2026 — C1 opening batch (Lessons 01–04)

C1 Unit 01 is authored and integrated: stance/certainty/nuance; cohesion and information structure; emphasis/word order/rhetorical effect; complex spoken discourse and extended explanations. Four pages, six teaching sections and 12 Spanish examples/audio controls per page, production tasks and eight-question checkpoints are included. C1 index and homepage pathway are linked; progress uses ss-c1-done; service worker is v94 with C1 index and Lessons 01–04 precached. Source integration is recorded; browser/device QA remains owner-pending. B1 and B2 live QA remain pending and neither pathway is release-verified. Next batch: C1 Lessons 05–08, Academic and professional mastery.

## 26 November 2026 — C1 Lessons 05–08 implemented; owner QA pending

Authored C1 Unit 02 Lessons 05–08: advanced presentations and audience adaptation; academic argument, critical response and discussion; research summaries, reports and formal proposals; professional negotiation, leadership and mediation. Each page includes three learning outcomes, six teaching sections, 12 Spain-Spanish model sentences with English translations and speech controls, an independent production task, and an eight-question checkpoint with explanations. A 6/8 pass records completion under `ss-c1-done`; lessons remain open.

Integrated the four routes into the C1 index, expanded its progress denominator to eight available lessons, updated the homepage pathway, and advanced the service-worker cache to `spanish-seekho-v95` with all four new lesson routes precached. C1 Lessons 09–28 remain planned, not authored.

Source-level verification and live/browser QA are distinct. Browser rendering, quiz interaction, reload persistence, TTS, mobile layout, Urdu RTL/mixed direction, keyboard/accessibility and offline behaviour remain pending owner testing. No formal CEFR validation or accreditation is claimed.


## 26 November 2026 — C1 Unit 03 Lessons 09–12 authored and integrated

Following the owner's explicit instruction to continue authoring while the previous Pages workflow was pending, created C1 Lessons 09–12 (Unit 03 — Critical reading and listening): implicit meaning/assumptions/bias; complex arguments/evidence; interviews, lectures and specialised talks; and synthesis of long, contrasting sources. Each lesson has three outcomes, six teaching sections, 12 Spain-Spanish examples with English translations and speech controls, an independent production task and an eight-question explained checkpoint. The 6/8 completion indicator saves to the existing `ss-c1-done` key; all lessons remain open.

Integrated Unit 03 into the C1 index, changed the progress denominator to 12, updated the homepage C1 availability summary, and advanced the service-worker cache to `spanish-seekho-v97` with Lessons 09–12 precached. Source checks are pending completion; browser/device QA remains owner-pending. This parallel authoring decision does not mark the earlier deployment or C1 runtime QA as successful. C1 Lessons 13–28 remain planned.


## 26 November 2026 — C1 Lessons 13–16 implemented; owner QA pending

Added Unit 04 — Style, register and language choice: Lesson 13 registers; Lesson 14 idioms/collocations/connotation/lexical precision; Lesson 15 politeness/irony/humour/indirect communication; Lesson 16 regional variation across Spain and the wider Spanish-speaking world. Each page has three outcomes, six teaching sections, 12 translated Spain-Spanish examples with speech controls, a productive task and eight explained quiz items. The existing `ss-c1-done` key and 6/8 threshold are retained; lessons remain open.

Integrated Unit 04 into the C1 index and homepage, set progress to 16 available lessons, and advanced service-worker cache to v98 with Lessons 13–16 precached. Source-level checks only; browser/live route, quiz, persistence, TTS, mobile, accessibility, RTL and offline QA remain pending. Deployment success is not claimed. Qualified Spanish-language review remains outstanding. Next batch: C1 Lessons 17–20, Unit 05 — Complex grammar and expression.


## 26 November 2026 — C1 Lessons 17–20 implemented; owner QA pending

Added Unit 05 — Complex grammar and expression: advanced mood/tense choices; complex clause structures and stylistic compression; impersonal/passive/distancing strategies; reformulation, qualification and rhetorical subtlety. Each lesson has three outcomes, six teaching sections, 12 translated Spanish examples with accessible Listen controls, a productive task and eight explained quiz items. Existing `ss-c1-done` and 6/8 checkpoint remain unchanged; no access locks introduced.

C1 index now lists 20 lessons across five units; the progress denominator was corrected to 20 (the previously deployed index source still displayed an outdated eight-lesson denominator). Homepage now advertises 20 lessons. Service worker cache v99 precaches Lessons 17–20. Source-level verification only; browser/live route, quiz, persistence, TTS, mobile, accessibility, RTL, offline QA and Pages deployment confirmation remain pending. Qualified Spanish-language review remains outstanding. Next: C1 Lessons 21–24, Unit 06 — High-level interaction and mediation.


## 26 November 2026 — C1 Lessons 21–24 implemented; owner QA pending

Completed Unit 06 — High-level interaction and mediation: Lesson 21 chairing and facilitating complex discussion; Lesson 22 explaining specialised concepts to different audiences; Lesson 23 resolving intercultural misunderstandings; Lesson 24 integrated C1 communication through analysis, synthesis and persuasion. Each lesson contains three learning outcomes, six teaching sections, 12 Spanish examples with English translations and labelled Listen controls, an independent production task, and eight explained quiz questions. Completion retains `ss-c1-done` and the 6/8 checkpoint; lessons remain open.

Integrated Lessons 21–24 into the C1 index, corrected the progress denominator to 24, removed a duplicated Unit 05 block found during source review, updated homepage C1 availability, and advanced the service-worker cache to `spanish-seekho-v100` with Lessons 21–24 precached. Source validation is not browser/device QA; owner testing, qualified Spanish-language review, Urdu RTL, accessibility and offline/PWA checks remain pending. C1 core Lessons 01–24 are now authored; closing modules 25–28 remain planned.


## 26 November 2026 — C1 closing modules 25–28 implemented; owner QA pending

Created four separate C1 end-of-level activities: `c1/c1-review.html` (Module 25, comprehensive six-unit review and gap-repair plan); `c1/c1-project.html` (Module 26, evidence-based practical communication project with audience adaptation, presentation, negotiation and decision notes); `c1/c1-assessment.html` (Module 27, structured self-assessment across reading, listening, writing, speaking and mediation); and `c1/c1-readiness.html` (Module 28, C2 readiness reflection and an eight-week next-stage learning plan). Each module includes three outcomes, six instructional sections, 12 Spain-Spanish model sentences with English translations and labelled speech controls, a capstone task, and an eight-question explained checkpoint. Closing-module completion uses the separate `ss-c1-end-done` key; core lesson progress `ss-c1-done` is unchanged. All activities remain open.

Integrated the four modules into the C1 index and homepage pathway, corrected the stale core-progress label to 24 core lessons, and advanced service-worker cache to `spanish-seekho-v101` with all four closing routes precached. C1 now has 24 core lessons plus four closing modules. Source validation is separate from browser/device QA; owner testing, qualified Spanish-language review, accessibility, Urdu RTL and offline/PWA checks remain pending. No formal CEFR assessment, certification or C2 readiness determination is claimed.


## 26 November 2026 — C1 deployment and C2 opening batch

C1 Lessons 01–24 and closing modules 25–28 are implemented. C1 closing-module deployment and the final index/handoff update completed successfully in GitHub Actions run #897 (commit `0a92e001c018a16e268398a408554153aa3c96d8`). Owner browser/device QA and qualified Spanish review remain pending.

C2 Unit 01 Lessons 01–04 are implemented and integrated into `c2/index.html` and the homepage. Service-worker cache v102 precaches the four C2 lesson routes and index. Source validation passed for structure, 12 labelled speech controls per lesson, eight explained quiz questions, valid answer indices, JavaScript syntax and progress tracking. Next batch: C2 Lessons 05–08, Synthesis across complex sources. Do not claim C2 completion or official CEFR certification.


## 26 November 2026 — C2 Unit 02 Lessons 05–08 integrated

C2 now has eight source-integrated lessons across two units. Lessons 05–08 cover multi-source synthesis, argument reconstruction, specialist material evaluation and faithful summarising. C2 index and homepage reflect eight available lessons; service-worker v103 precaches the index and all eight C2 routes. Source checks passed for content structure, labelled speech controls, quiz answer indices/explanations, inline JavaScript and progress logic. Browser/device QA and qualified Spanish review remain pending. Next batch: C2 Lessons 09–12.


## 26 November 2026 — C2 Unit 03 complete at source

C2 Lessons 09–12 are implemented and integrated, bringing the source-available C2 core to 12 lessons across three units. Index, homepage and service-worker v104 updated; source checks passed for structure, labelled pronunciation controls, quiz answer keys/explanations, JavaScript and progress tracking. Browser/device QA and qualified Spanish review remain pending. Next batch: C2 Lessons 13–16 (Expert interaction and mediation).


## 26 November 2026 — C2 progress

C2 Lessons 01–12 are source-integrated across Units 01–03. Unit 03 covers rhetoric and advanced production. Lessons 09–12 have passed source-level structure, quiz, navigation, JavaScript and progress checks. Remaining work: Lessons 13–24, four C2 closing modules, qualified Spanish review and owner browser/device QA. Next: Lessons 13–16, expert interaction and mediation.


## 26 November 2026 — C2 progress update

C2 Lessons 01–16 are source-integrated across Units 01–04. Lessons 13–16 cover expert interaction and mediation. Source validation passed for content structure, quizzes, navigation, JavaScript and progress logic. Remaining core work: Lessons 17–24; then four closing modules. Qualified Spanish review and owner browser/device QA remain outstanding. Next batch: Lessons 17–20, language, culture and variation.


## 26 November 2026 — C2 progress update

C2 Lessons 01–20 are source-integrated across Units 01–05. Lessons 17–20 cover language, culture and variation. Source validation passed for content structure, quizzes, navigation, JavaScript and progress logic. Remaining core work: Lessons 21–24, followed by four closing modules. Qualified Spanish review and owner browser/device QA remain outstanding. Next batch: Lessons 21–24, independent mastery and integrated C2 performance.


## 26 November 2026 — C2 core pathway completed

C2 core Lessons 01–24 are now source-integrated across all six units. Remaining curriculum work: four closing modules 25–28 (review, practical project, integrated assessment and readiness plan). Source-level checks for the final core batch passed. Next: create and integrate the four closing modules, then audit all 28 C2 modules and verify the live deployment. Qualified Spanish review and owner browser/device QA remain outstanding.


## 26 November 2026 — C2 source curriculum complete

C2 now has 24 core lessons across six units plus four closing modules (review, project, integrated assessment and lifelong development plan). Index, homepage availability copy, separate progress tracking and service-worker v108 precache have been updated. Remaining work is deployment confirmation, owner browser/device QA, qualified Spanish-language review, accessibility/RTL and offline/PWA validation. Course checkpoints are not accredited CEFR exams.


## Master execution roadmap adopted — 29 November 2026

Created `docs/MASTER-EXECUTION-ROADMAP.md` as the end-to-end ten-phase programme plan. Phases 1–5 are audit/planning stages; Phases 6–10 are controlled execution and release stages. The immediate next task is Phase 6.0 baseline inventory and evidence freeze. No curriculum implementation is authorized by this planning update. See the master roadmap for phase objectives, batch mapping, dependencies, deliverables, exit gates, preservation controls and deployment workflow.


## Phase 6.0 continuation update — 9 December 2026

- Current source head: `2ca1d262e6bc424b44574243933d1d54b18e9bd3`; recursive tree: 220 file blobs / 229 entries including directories.
- Current core lesson inventory: A1 25, A2 23, B1–C2 24 each; 24 separate closing modules across six levels. The A2 23-file versus 24-outcome mapping remains open.
- Spain Offices positive-path completion restoration has passed deployed browser verification (6/6, completion survives reload, A1 index shows completed). Pages run 1403 passed for the fix; run 1404 passed for the subsequent documentation commit.
- Phase 6.0 remains open. Next: complete six-level route/previous-next, progress-key/denominator and quiz-schema source inventory; runtime malformed-storage, mobile, accessibility, TTS and offline checks remain pending.
- Detailed evidence: `docs/PHASE6-BASELINE-INVENTORY.md`; repair log: `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md`.


### Phase 6.0 source-index checkpoint — 9 December 2026

All six current level indexes now have a source cross-check against the repository tree: core/closing link counts are A1 25+4, A2 23+4, B1–C2 24+4; all extracted local HTML targets resolve. Each index uses its level-specific core and closing progress keys. A2's core progress counter is present in current source, superseding an older baseline note. Next source tasks: previous/next route graph and quiz inventory. Browser/device and offline gates remain pending.


### Phase 6.0 navigation checkpoint — 9 December 2026

Completed source audit of previous/next navigation across all 144 core lessons. Repaired 11 missing next-lesson links across C1 and C2 (C1: 04, 08, 12, 16, 20–23; C2: 04, 08, 12). Browser click-through and all remaining runtime/device gates remain pending. Next source task: quiz schema, answer-key, pass-threshold and progress-handler inventory.


### Phase 6.0 quiz checkpoint — 9 December 2026

Completed static quiz inventory across all 144 core lessons: question counts, pass thresholds, progress keys and safe-save helper calls. Corrected A1 result messaging on lessons 01, 03–07 and 09 to match the 4/6 pass threshold. Next: targeted answer-key/quiz logic review, followed by consolidated browser, mobile, accessibility, TTS and offline tests. Source audit is not a substitute for runtime testing.


### Phase 6.0 quiz-structure checkpoint — 9 December 2026

Completed structural validation of all 144 core lesson question arrays: question item counts match and no correct-answer index falls outside its option list. Semantic answer-key review and runtime quiz testing remain open.


### Curriculum count reconciliation — 9 December 2026

A1 25 pages and A2 23 pages are repository page counts, not required CEFR outcome counts. A1 includes two internal review pages and has a few partial core outcomes; A2's 23 pages map across all 24 approved core outcomes. Do not add, delete or renumber lessons merely to force equal counts. Next curriculum task is targeted enrichment of A1's remaining partial outcomes after detailed content review.


### A1 communication outcomes checkpoint — 9 December 2026

Enriched existing A1-15, A1-18 and A1-23 to strengthen approved outcomes 22–24 without adding or renumbering pages. Next validation: qualified Spanish review, then live browser/TTS and learner-facing checks. Full mapping is in `docs/CURRICULUM-TRACKER.md`.


### Phase 6.0 quiz validation checkpoint — 9 December 2026

Completed structural validation of all 144 core quiz question arrays: question counts match parsed records, each item has at least two options, and all answer indexes are in range. No structural errors found. Semantic answer-key/explanation review and runtime browser testing remain pending.


**Navigation verification note:** All 11 repaired C1/C2 next-lesson links were re-checked in source after successful Pages workflow #1458 (11/11 present). Live browser click-through remains a separate QA gate.


### Phase 6.0 navigation checkpoint — 9 December 2026

Completed static previous/next navigation audit across all 144 core lessons; adjacent lesson routing and six level review destinations are consistent. Reviewed A1 shared quiz-shell answer shuffling, retry and safe-save behavior. Browser traversal, mobile, accessibility and runtime quiz checks remain pending.


### Phase 6.0 assessment-quality checkpoint — 9 December 2026

Measured answer-option length bias across all 1,131 core quiz questions. Unique strictly-longest correct-option rates rise from 30.2% in A1 to 86.5% in C2 (54.7% overall). This is a structural source metric; ties excluded. Shared option shuffling addresses answer-position bias, not length cues. Next: item-level review and careful C2/C1 distractor improvements; no bulk padding or unverified answer-key changes.


### QA-011 pilot repair — C2 Lesson 03 — 9 December 2026

C2 Lesson 03 distractors were revised to improve plausibility and reduce answer-length cues. All eight question records remain and no correct-answer indexes were changed; unique-longest correct options fell from 8/8 to 0/8 on static recheck. Treat this as a pilot; continue item-level review across C2/C1, then other levels. Runtime and expert language QA remain pending.


### QA-011 C2 pilot batch 1 — 9 December 2026

Targeted distractor revisions completed in C2 Lessons 03, 05, 06, 07, 09 and 11 (48 items). Static validation found no invalid answer indexes and reduced uniquely-longest correct options from 47/48 to 0/48. No prompts or answer keys changed. Continue with remaining C2 and C1 items; QA-011 is not closed. Browser and expert-language QA remain open.


### QA-011 C2 pilot batch 2 — 9 December 2026

Expanded targeted distractor repairs to C2 Lessons 12, 13, 14, 15, 16, 18, 19 and 20. Combined pilot now covers 112 questions across 14 lessons; static validation shows 0/112 uniquely-longest correct options and no invalid answer indexes. Estimated remaining C2 rate 30.7%; QA-011 stays open for remaining C2 and all other levels. Semantic and browser QA remain required.


---

## Homepage UX milestone — 11 December 2026

The active learner-facing priority is now the first-visit homepage experience. Source changes have been committed to `index.html`, `app.js`, `styles.css` and `sw.js`: public QA notes removed, homepage directory consolidated into six consistent A1–C2 course cards, beginner/practice CTAs clarified, a three-step learning-flow guide added, existing A1 practice modes surfaced, Spain Life and Word Explorer cards reorganised, homepage language copy expanded across Roman Urdu/Urdu/English, mobile course navigation corrected, responsive styles added and service-worker cache advanced to v109.

Source scans confirmed all six course links, no remaining internal QA notes, 91 mapped translation keys, balanced homepage HTML nesting and CSS braces. Live Pages rendering, Android/device, dialog/TTS and offline checks are still pending. Do not mark the UX batch complete until deployment and live verification are evidenced.

**Next task:** verify the deployed homepage first-visit journey, then continue targeted checks of existing progress, TTS, practice and multilingual features. Do not rebuild features already present.


**Follow-up enhancement in the same homepage batch:** A conditional **Continue learning** card now appears only when an existing core-lesson progress key contains a recognised completed lesson. It reads (without writing or migrating) the existing `ss-a1-done` through `ss-c2-done` arrays, selects the highest level with saved progress, and links to the lesson after the highest-numbered completed lesson (or the first incomplete lesson if the core sequence is already complete). First-time visitors with no saved lesson progress do not see the card. End-of-level keys and all learner data remain untouched. All six key names were cross-checked against their level index pages. Homepage language mapping now covers 91 labelled strings including this resume card.


## UX/UI audit repair track — 12 December 2026

The owner-provided UX/UI and functional audit is now being implemented as a separate evidence-led repair track. Its first critical defect, **SS-01 Word Explorer syntax**, was fixed in commit `5e397cf5c00a878b1f49c9dcaa2f19feb8ab4842`; the committed JavaScript passed a parse check. Live Word Explorer behavior and Pages deployment remain unverified. No application-shell cache version change was made in this isolated tool-script repair.

**Next:** SS-02, after inspecting the real practice mode anchors and startup logic. Continue with SS-03 progress marks and the other P1 findings in the audit's priority order. Keep source correction, automated/runtime testing, deployment and live verification as separate evidence states. The UX audit is not a reason to redesign the product or rewrite lessons wholesale.

**SS-02 update:** the four homepage Practice Studio cards now link directly to their corresponding existing A1 activities (Flashcards, Matching, Listening and Sentence building). The A1 practice page launches the selected mode from the URL hash. Source assertions and inline-script parsing passed; the service-worker cache is now v114. Pages deployment/live tap testing has not yet been evidenced.

**Live verification gate:** a post-commit fetch of the public `sw.js` still returned `spanish-seekho-v113`, not repository v114. Treat the SS-01/SS-02 code batch as source-implemented but not yet live-deployed/verified. Browser interaction testing is blocked by the connected browser-automation wallet's negative balance; do not report the activities or Word Explorer as working live until retested.

**Deployment follow-up:** cache-busted public verification now returns service-worker v114, and the live homepage HTML contains the four expected Practice Studio anchors. This confirms deployment propagation for those assets. Activity launch behavior and Word Explorer runtime lookup remain untested in a real browser; keep the interaction gate open.

**SS-03 update:** shared A1–C2 index behavior now reads each level's existing `ss-*-done` key, marks completed lesson cards and highlights the first unfinished lesson. No progress data is changed. The shared shell and CSS passed parser/simulation checks across all six levels; service-worker cache advanced to v115. Actual browser/localStorage and narrow-screen verification remains pending.

**SS-06 update:** corrected A1 Lesson 06 `zumo/gracias` Urdu approximations to use `تھ` with a learner-facing approximation note, and fixed the stress cue for `propietario` in Spain Housing. Homepage/A1 Lesson 01 already show the silent-h pronunciation as OH-la / اولا. Inline scripts parse; cache is v116. Other A1/A2 Urdu /θ/ cues still require careful phrase-by-phrase review against the pronunciation policy; this is not a global sign-off.

**Deployment follow-up:** public cache-busted fetch currently returns service-worker v115; repository main is at v116. SS-03 is now represented in the public cache version. SS-06's two pronunciation-page changes are not yet confirmed live; wait for v116 before live-page checks.


## SS-04 localization progress — 13 December 2026

Owner-authorized localization implementation has progressed through **A1 Lessons 01–15** for quiz questions, options, explanations and result/completion feedback in Roman Urdu, Urdu and English. Lesson 15 is committed as `aaf4888ebc26d4f6aa2d174ddbeb3076c811da84`; service-worker cache is **v142**. Existing lesson IDs, answer identity, pass threshold and progress-saving keys are preserved. This is incremental lesson-quiz localization, not full translation of every lesson paragraph or the entire site.

**Next localization sequence:** A1 Lessons 16–20, then 21–25; complete the remaining A1 practice activities; then proceed through A2. Real browser/device, Urdu RTL, TTS, live deployment and offline QA must be reported separately and must not be inferred from source commits.


**SS-04 Lesson 16 update:** A1 Lesson 16 town/directions quiz is now localized in Roman Urdu, Urdu and English for all eight questions, options, explanations and result/completion feedback. Commit: `37f2fb38eb34fddad987317ef94cf9a4fdbc0ee6`; service-worker cache: **v143**. Existing progress key, lesson ID and 6/8 threshold are preserved. JS syntax and question-count checks passed; browser/RTL/TTS/mobile/live QA remain unverified. Next: Lesson 17.


**SS-04 Lesson 17 update (14 December 2026):** A1 Lesson 17 shopping/prices/quantities quiz is localized in Roman Urdu, Urdu and English for all eight questions, options, explanations and result/completion feedback. Commit: `3cc632ba9bba4c7f458fad6183e3a99690f0688d`; service-worker cache: **v144**. Original progress key, lesson ID, 6/8 threshold and randomized option behavior are preserved. JS syntax and question-count checks passed; browser/RTL/TTS/mobile/live QA remain unverified. Next: Lesson 18.


**SS-04 Lesson 18 update (14 December 2026):** A1 Lesson 18 daily-routine, frequency and hobbies quiz is localized in Roman Urdu, Urdu and English for all eight questions, options, explanations and result/completion feedback. Commit: `64d97d2de9301aad47e6176142cf4455c5144592`; service-worker cache: **v145** (commit `969c148787f42317102d7b26a78e0526ac2b1953`). Original progress key, lesson ID, 6/8 threshold and randomized option behavior are preserved. JS syntax and question-count checks passed; browser/RTL/TTS/mobile/live/offline QA remain unverified. Next: Lesson 19.


**SS-04 Lesson 19 update (14 December 2026):** Lesson 19's 12-question mixed A1 checkpoint is localized in Roman Urdu, Urdu and English, including options, explanations, answer count, score/percentage, pass/fail feedback and completion panel. Commit: `bc1d254ee723e2eb612c839c7b9a81ffb83f139a`; service-worker cache: **v146** (commit `2e6f2fefeeb60519120acf97bdb54b16a13a07a3`). Original 9/12 pass mark and progress key are preserved. JS syntax and 12-question checks passed; browser/RTL/TTS/mobile/live/offline QA remain unverified. Next: Lesson 20.


**Lesson 19 follow-up validation:** Corrected the quiz option class composition so the selected answer and correct-answer styling can coexist after submission; the updated inline script passed JavaScript syntax parsing. Follow-up source commit: `7abf8ab70161633046a482eeb462d9859173b679`. This is a presentation-only correction; question content, 9/12 threshold and progress key are unchanged.


**SS-04 Lesson 20 update (14 December 2026):** A1 Lesson 20 weather/seasons quiz is localized in Roman Urdu, Urdu and English for all eight questions, options, explanations and result/completion feedback. Commit: `730ddfb1b20f6ade104082cc07c4fb3f8aef3113`; service-worker cache: **v147** (commit `3d3118d6d0d0d56b0a226a4a7e93d07e4d8bf99a`). Original progress key and 6/8 pass threshold are preserved. JS syntax and question-count checks passed; browser/RTL/TTS/mobile/live/offline QA remain unverified. Next: Lesson 21.


**SS-04 Lesson 21 update (14 December 2026):** A1 Lesson 21 home/household quiz is localized in Roman Urdu, Urdu and English for all eight questions, options, explanations and result/completion feedback. The language refresh preserves selected answers and completed results. Existing 6/8 pass threshold and `ssSaveProgress("ss-a1-done","lesson-21")` are preserved. Inline JavaScript syntax and question-count checks passed; browser/RTL/TTS/mobile/live/offline QA remain unverified. Service-worker cache advanced to **v148**. Next: Lessons 22–25, then A1 practice and A2.


**SS-04 Lesson 22 update (14 December 2026):** A1 Lesson 22 clothes/colours/shopping quiz is localized in Roman Urdu, Urdu and English for all eight questions, options, explanations and result/completion feedback. The language refresh preserves selected answers and completed results. Existing 6/8 pass threshold and `ssSaveProgress("ss-a1-done","lesson-22")` are preserved. Inline JavaScript syntax and question-count checks passed; browser/RTL/TTS/mobile/live/offline QA remain unverified. Service-worker cache advanced to **v149**. Next: Lessons 23–25, then A1 practice and A2.


**SS-04 Lesson 23 update (14 December 2026):** A1 Lesson 23 body/health quiz is localized in Roman Urdu, Urdu and English for all eight questions, options, explanations and result/completion feedback. Lesson commit: `ec32bda5eb823a384697185f019892f46918ab2b`; service-worker cache advanced to **v150**. Original 6/8 pass threshold and `ssSaveProgress("ss-a1-done","lesson-23")` are preserved. Language switching retains selected answers and completed results. Source structure and preservation markers checked; browser/RTL/TTS/mobile/live/offline QA remain unverified. Next: Lessons 24–25, then A1 practice and A2.


## Completed brand integration — 19 December 2026

- Applied the owner's uploaded Spanish Seekho logo across shared header/footer logo slots and updated legacy compact brand marks to the matching compass/book symbol.
- Added the new PNG to the service-worker precache and incremented the cache version to v151. The existing symbol-only SVG remains the PWA launcher icon for legibility.
- Source changes are committed; verify the deployed Pages build, mobile header/footer sizing, service-worker refresh and Android installation appearance before marking the visual QA gate complete.
