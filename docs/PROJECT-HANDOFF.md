# Spanish Seekho Handoff

_Updated: 11 December 2026_

## Project specification

`docs/PROJECT-SPECIFICATION.md` is the concise source of truth for product scope, functional/non-functional requirements, technical constraints, acceptance gates and multi-AI collaboration. Read it before planning or changing product behaviour. This handoff records the current working state; the specification records what the product is required to be.

## Mission and product direction

**Making Spanish Learning Accessible to Every Pakistani.**

Free, practical, mobile-first Spanish learning for Pakistani learners. Roman Urdu is the default teaching language, with Urdu-script and English support according to the existing interface. Teach contemporary standard Spanish from Spain (Castilian). Pronunciation spellings in Roman Urdu/Urdu are approximations and must be labelled. The product is intended to be genuinely useful, including for learners preparing for life in Spain; it is not merely a vocabulary list or portfolio demo.

## Approved UX and visual direction (29 November 2026)

The owner approved a **Modern + Friendly** visual direction, with visual design as the first priority. Spanish Seekho should feel like a dedicated, app-like learning platform rather than a conventional website. A first-time visitor should quickly understand the platform's purpose, where to start, how a lesson works and how to continue. The project is still under development, so this is proactive pre-release product design—not a claim that the final launched user population has supplied validated feedback.

Follow [UX-VISUAL-DESIGN-PLAN.md](UX-VISUAL-DESIGN-PLAN.md) for the UX-0 to UX-5 workstreams and acceptance criteria. This track runs alongside the ten-phase curriculum/engineering roadmap; do not replace or renumber it. Keep each UX batch complete through audit, fix, test, documentation, commit, deployment and verification before moving on.

## Initial curriculum audit (24 November 2026)

An initial repository inventory and topic-to-curriculum mapping has been completed for A1 lessons 01–25, A2 lessons 01–20 and B1 Lesson 01. See [CURRICULUM-TRACKER.md](CURRICULUM-TRACKER.md) for page-by-page candidate mappings, initial gaps, overlaps, evidence limits and next actions.

Detailed review updates (24 November 2026): A1 Lessons 01–20 have now had visible content, examples, quiz answer keys and source-level completion logic reviewed. The combined workflow is in use: review, implement verified small fixes/optimizations in the same pass, re-fetch and verify, then record findings. Targeted changes have been applied to A1-01, A1-02, A1-05, A1-06, A1-08, A1-14, A1-15, A1-16 and A1-19; URLs, lesson IDs, completion thresholds and progress-storage keys were preserved. A1-08 remains a starter checkpoint, not a full CEFR A1 assessment. A1-15's weekday for 18 November 2026 was corrected to Wednesday. A1-19's available lesson count was corrected to 01–20. The detailed source review of A1 Lessons 21–25 is complete. A2 Lessons 01–20 have now received detailed source review of grammar, examples, translations, pronunciation aids, quiz keys and completion logic. A2-11 received a size/age nuance for mayor/menor; A2-13 now distinguishes antiguo/a from histórico/a. A2-12, A2-14 and A2-15 required no verified factual or answer-key correction. All five preserve their original URLs, eight-question quizzes, 6/8 thresholds, lesson IDs and ss-a2-done key. The tracker records module mapping and remaining gaps. A limited live browser smoke test confirmed A2-11, A2-12 and A2-13 each scored 8/8 and displayed completion; the two revised vocabulary notes were visible on the deployed site. A2-14 and A2-15 were confirmed in the index but not interaction-tested due to browser execution budget. See tracker section 17.1. A2-06 to A2-09 needed no verified content or answer-key corrections. A2-08 was confirmed as an interim starter checkpoint, not the approved end-of-level module 25. A2-10 received a regional-usage nuance for the present perfect and a more directly matched reply in the Madrid dialogue. All five retain their original URLs, quiz thresholds, lesson IDs and `ss-a2-done` progress key. A limited live smoke test confirmed A2-06's 6/6 quiz result. A2-07's result message was not visible in the browser run even though its source handler and result element are present; this remains an unresolved runtime observation, not a confirmed code defect. A2-08–10 were not interaction-tested in that run. Mapping refinements and limits are recorded in the curriculum tracker. A2-01 received one clarification: *hablamos* is identical in present and preterite, distinguished by context/time expressions. A2-02 to A2-05 had no verified content or answer-key error requiring a code edit. All five retain their six-question quizzes, 4/6 thresholds, lesson IDs and `ss-a2-done` progress key. Mapping refinements and limitations are recorded in the curriculum tracker. Targeted optimizations were applied to A1-21, A1-22 and A1-23; all five lesson quizzes and completion logic were checked, with existing 8-question sets, 6/8 thresholds, IDs and storage keys preserved. The four approved A1 closing activities are now implemented as separate pages: a1-review.html (module 25), a1-project.html (26), a1-assessment.html (27), and a1-readiness.html (28). The existing lesson-25.html (Education, school and studies) was preserved as a core lesson mapped to module 20; no public lesson URL or existing learner progress was overwritten. The A1 index now lists the four end-of-level activities separately and tracks them under ss-a1-end-done; the service-worker cache was updated to v67. All new files, index links and cache entries were fetched and source-verified. A limited live GitHub Pages smoke test confirmed the A1 index and all four new routes are deployed. Module 25 rendered and all 12 answer choices were selected, but final quiz submission/result was not verified. Module 26's five task checkboxes and completion-button interaction were exercised. Module 27 rendered but its full completion flow was not tested; module 28 was confirmed via index navigation only. No visible errors were reported. Browser TTS output, reload persistence, keyboard/accessibility, Android/RTL and offline behaviour remain unverified.

Important: the audit confirms files and visible topic/section structures, not full pedagogical or Spanish-language quality. Quiz presence, language-control references and localStorage references were observed in the pages; runtime behaviour, answer-key correctness, CEFR coverage, Urdu RTL, accessibility, mobile and offline behaviour remain unverified. Existing lesson URLs and learner progress must be preserved. Do not treat review/checkpoint pages as completed CEFR end-of-level assessments without review.

## Current documented course state

- A1: core lessons 01–25; separate end-of-level activities 25–28 now implemented; 60-item practice deck. These are source-verified additions, not yet browser/device QA approved.
- A2: core pathway lessons 01–23 plus separate end-of-level modules 25–28. All 24 core outcomes have strong internal mapping evidence. Closing pages have been deployed and their primary interactions smoke-tested; see tracker sections 4, 18.2 and 19.
- B1: Core lessons 01–24 and separate closing modules 25–28 are implemented and have received a consolidated source-level curriculum/language/quiz review. Corrections include unit labels, one translation, Spanish phrasing, Module 27 listening evidence and B1 mobile navigation. The latest B1 content commit was built and deployed successfully in Pages run 45460248990 (run 578); live route/interaction QA remains pending. Earlier live 8/8 evidence is limited to B1-01, B1-02 and B1-07. B2 authoring may proceed in parallel by explicit owner decision dated 25 November 2026; B1 release QA remains pending and is not waived.
- Spain Life: 6 modules.
- Current service-worker cache version: `spanish-seekho-v79` (bumped after the Word Explorer definition-translation source update; runtime behaviour still requires QA); four A1 end-of-level pages, A2 lessons 21–23, A2 end-of-level modules 25–28, and B1 index, lessons 01–24 and closing modules 25–28 are in its precache list. This configures update caching; real offline behaviour remains untested.

A1 and A2 are starter pathways, not claims of complete CEFR syllabi. B1 now has 24 core lessons and four closing activities at source level, but remains source-reviewed rather than release-verified. No official CEFR accreditation or certification is claimed. Inspect current files before assuming this snapshot is still current.

## Recent documented lesson coverage

### A1
- Lesson 25: Education, school and studies — school vocabulary, study verbs, subjects/classes, a short conversation and an 8-question quiz.
- Other A1 lessons 01–24 are recorded in README/course files; inspect them before planning new content.

### A2
- Core lessons 13–23: descriptions; preferences/reasons; plans/arrangements; travel experiences/problems; technology/communication; everyday problems/solutions; grammar review; integrated practice; home/neighbourhood/local services; public services/forms/appointments; connectors and sequencing.
- Separate end-of-level modules 25–28: cumulative review, short-trip project, integrated four-skills assessment and B1 readiness plan.
- Core lesson quizzes use the existing `ss-a2-done` key; end activities use `ss-a2-end-done`. Later lessons remain directly accessible; quiz completion does not gate access.

### B1
- Core Lessons 01–24 cover the six approved units: narratives/experiences; opinions/interaction; future/conditional/plans; work/study/society; causes/negotiation/advice/complaints; subjunctive/relative clauses/reported information/integrated communication.
- Each core lesson has an eight-question quiz, a 6/8 threshold and the preserved `ss-b1-done` key with stable lesson IDs. Lessons remain open in any order.
- Separate closing modules 25–28 provide cumulative review, a practical project, integrated skills practice and a self-directed readiness plan. They use `ss-b1-end-done` and are not official CEFR assessments.

## Current production priority

Phase 5's Master Implementation & Repair Tracker is complete and stored at `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md`. The ten-phase end-to-end execution plan is now documented in `docs/MASTER-EXECUTION-ROADMAP.md`.

**Next authorized task: Phase 6.0 — Baseline Inventory & Evidence Freeze.** Before editing lessons, reconcile current A1–C2 files and routes against indexes, homepage, README, curriculum map, progress denominators and service-worker precache. Capture quiz inventory, localStorage keys and current live deployment/runtime status.

Known items to carry into this baseline:
- B1 live route/interaction QA remains pending; a prior successful Pages build is not a substitute.
- Selected A1/A2 quiz and closing-activity runtime follow-up remains pending.
- A2 source/index links and README describe 23 core lessons, while homepage and A2 index availability copy still says 20.
- C2 current index/homepage show 24 core lessons plus four closing modules, but one residual status sentence still says only Lessons 01–12 are available.
- Android/mobile, Urdu RTL, accessibility, TTS, persistence and actual offline/PWA behavior require test evidence.

Do not begin curriculum rewrites until the baseline inventory and dependency review are complete. Deployment and live verification are required after each meaningful approved source batch. The current language controls do not establish full lesson translation parity.

## Batch-first working agreement

- The owner prefers to work in ChatGPT when possible but may switch to Claude or Grok when usage limits are reached.
- All AI tools must use the repository documentation as shared context; do not ask the owner to repeat the project mission or standards.
- Default to 5 complete lessons in one batch. Generate 6–8 when scope and response budget allow; use 3–5 for dense grammar.
- Do not make the owner request each lesson individually. “Continue” means prepare the next contiguous batch.
- For parallel AIs, assign non-overlapping lesson ranges and have one integrator reconcile content, numbering, navigation, and implementation.
- Follow `docs/LESSON-PRODUCTION-PLAYBOOK.md` for the shared AI prompt, content blueprint, QA, and architecture rules.

## Architecture and migration status

- Repository guidance preserves a free static HTML/CSS/vanilla-JavaScript architecture.
- JSON-driven lesson rendering has been discussed as an optimization but is **not confirmed as implemented**. Inspect actual lesson files, navigation, language behaviour, progress storage, and service-worker behaviour before deciding.
- Do not mass-migrate lessons. If justified, first create and test one representative proof of concept while preserving visual behaviour, direct links, and learner progress.
- Preserve existing localStorage keys: `ss-language`, `ss-completed`, `ss-a1-done`, and inspect current code for any additional level-specific keys.
- No claim of automated lesson validation or a batch-generation tool unless one is implemented.

## Existing engineering constraints

- Android/mobile-first.
- Correct Urdu RTL; Spanish and Latin-script text LTR where appropriate.
- Semantic HTML, accessibility, visible focus, touch-friendly controls, reduced-motion support.
- Avoid paid APIs/hosting, mandatory accounts, unnecessary frameworks and essential external CDN dependencies.
- Review service-worker cache version/list when app-shell assets change.
- Verify GitHub Pages project-relative paths.
- Do not claim offline/PWA behaviour without real device/browser testing.

## Next steps

1. Execute Phase 6.0 baseline inventory and evidence freeze using `docs/MASTER-EXECUTION-ROADMAP.md` and `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md`.
2. Reconcile actual lesson/module counts, homepage/index/README status copy, routes, quiz inventory, progress keys and service-worker paths.
3. Record B1 live QA, A1/A2 runtime follow-up and programme-wide mobile/RTL/accessibility/TTS/offline gaps without claiming untested behavior.
4. After the baseline is accepted, complete Phase 6.1 factual corrections and Phase 6.2 indexing/documentation repairs in small batches.
5. Deploy and live-verify each meaningful approved source batch; update the tracker, roadmap and handoff with exact evidence.

## Handoff rule

A new AI must read `AGENTS.md`, this file, `docs/ROADMAP.md`, `docs/LESSON-PRODUCTION-PLAYBOOK.md`, and `docs/LESSON-BATCH-PLAN.md`, then inspect the repository. It should continue from verified code and documentation without asking the owner to repeat known project context.



## Approved 168-module curriculum decision

The owner approved **168 modules across A1–C2, with 28 modules per level**. See [CURRICULUM-MASTER-PLAN.md](CURRICULUM-MASTER-PLAN.md) for the complete six-level map, exit outcomes, module blueprint, assessment standard, Spain Life companion pathway and phased implementation plan.

This is Spanish Seekho's own curriculum structure, not a lesson count prescribed by CEFR. Each level contains 24 core teaching modules and four closing modules: cumulative revision, practical project, integrated skills assessment, and readiness checkpoint. The 168 modules are a planned target, not an implemented course. Existing A1 lessons 01–25 and A2 lessons 01–20 must be audited and mapped before changes; preserve direct URLs and progress. B1-01 must be verified before producing B1-02–06. Never claim official CEFR accreditation or certification.

**Next sequence:** B1 owner live/browser QA remains pending and must be recorded separately. B2 authoring is owner-authorised in parallel; the next batch is B2 Lessons 05–08.


## A2 Lessons 16–20 source review (24 November 2026)

- A2-16 travel experiences/problems: eight answer keys checked; no correction required. Candidate for modules 11 and 22, with follow-up questioning still limited.
- A2-17 technology/communication: eight keys checked; object-pronoun examples and dialogue are sound. Strong module 17 candidate.
- A2-18 everyday problems: eight keys checked; added a concise distinction between informal *tú* commands and formal *usted* forms. Strong module 15 candidate; module 14 permission remains missing.
- A2-19 review: eight keys checked; qualified *hoy + present perfect* to avoid presenting Spain usage as universal. Review material, not module 25 or a systematic module 20 sequencing lesson.
- A2-20 final practice: eight keys checked; replaced English checklist phrases incorrectly tagged as Spanish with Spanish can-do statements and English meanings. Useful integrated practice, but not a full module 26 trip project, module 27 four-skill assessment or module 28 readiness plan.
- All five pages retain URLs, eight-question quizzes, 6/8 thresholds, lesson IDs and `ss-a2-done`. Three edited pages were re-fetched and verified.
- Limited live browser smoke test: A2-16–20 all loaded with eight quiz questions and submit controls; A2-16 passed a targeted 8/8 interaction and displayed its score/completion panel. A2-17–20 submission flows remain untested. See tracker section 18.1. TTS, reload persistence, mobile/RTL, accessibility and offline behaviour remain unverified.


## A2 core curriculum reconciliation (24 November 2026)

All 24 approved A2 core outcomes have now been compared with the 20 existing lesson pages. The tracker records 15 strong mappings, 5 partial mappings and 4 gaps (modules 02, 16, 20 plus the unfilled portion of module 14 is counted as partial; see the row-level statuses). Existing pages and progress were preserved. Minimum plan: targeted revisions to A2-02, A2-13, A2-14/A2-18, A2-16 and A2-20; add A2-21–23 for modules 02, 16 and 20; then build distinct end-of-level modules 25–28. A2-08 and A2-19 remain interim/revision pages; A2-20 remains integrated practice, not an official end-of-level assessment.


## A2 core coverage and new lessons 21–23 (24 November 2026)

- All 24 approved A2 core outcomes now have strong internal mapping evidence. This is the project's outcome-level mapping judgement, not external CEFR validation or accreditation. The detailed matrix and overlap decisions are in tracker section 4.
- Strengthened existing pages: A2-02 (past/present routine comparison), A2-13 (relationships and connected descriptions), A2-14 (permission), A2-16 (follow-up questions), and A2-20 (integrated personal/public/work-study tasks).
- Created A2-21 (module 02: home/neighbourhood/local services), A2-22 (module 16: public services/forms/appointments), and A2-23 (module 20: connectors/sequencing). Each has eight authored quiz questions, a 6/8 threshold, a unique completion ID and the existing ss-a2-done storage key. Bumped the service-worker cache to v68 and added all three new pages to precache so previously cached A2 index/pages are refreshed on update.
- Source verification passed for all three new files and their index links. The first browser pass saw deployment delay/old 01–20 index, but a later live check confirmed all three new cards and routes are deployed. Lessons 21–23 each passed 8/8 with visible completion panels and progress-saving messages. See tracker section 18.2.
- A2 closing modules 25–28 remain unbuilt. Preserve A2-08, A2-19 and A2-20; create the four closing activities as distinct pages.


## A2 end-of-level modules 25–28 (24 November 2026)

- Created separate pages: `a2/a2-review.html`, `a2/a2-project.html`, `a2/a2-assessment.html`, `a2/a2-readiness.html`; added four cards to the A2 index and all routes to service-worker precache v69.
- Module 25 cumulative review: 16/16 live, targeted revision links and 12/16 review target.
- Module 26 practical trip project: five written task drafts and five checklist items completed in live browser test; completion status confirmed.
- Module 27 integrated skills: listening 5/5, reading 5/5, writing sample entered, five self-checks marked and local save confirmed. Speaking is self-reviewed, not machine-scored.
- Module 28 readiness: ten can-do checks, personal gap plan and B1 next-step choice saved.
- All four cards and routes were verified live. Offline behaviour, real-device cache refresh, TTS quality, Android/RTL, accessibility and reload persistence remain untested. See tracker section 19.


## Current A2 closing status (24 November 2026)

- Modules 25–28 are now implemented as separate deployed pages and listed in the A2 index. Module 25 passed a live 16/16 review quiz; module 26's five-task project completion was saved; module 27's listening and reading both scored 5/5 and its assessment save completed; module 28's ten can-do items, gap plan and B1 next-step choice were saved.
- Service-worker cache is v69 and includes all four A2 closing pages. Real offline operation remains untested.
- Next priority: verify B1-01 against the approved map, then create B1-02–06 as one coherent batch. Keep broader A2 device/accessibility QA in the roadmap without blocking B1 content planning.


## B1 opening batch 01–06 (24 November 2026)

- B1-01 (narrating past events naturally) source-reviewed and live-tested 8/8 with completion panel.
- Created B1-02–06 as a coherent progression: story cohesion; present perfect vs indefinido experiences; life changes and milestones; developing opinions with reasons; diplomatic agreement/disagreement.
- B1 index displays six lesson cards; B1-02–06 each have eight quiz questions, 6/8 threshold, unique lesson IDs and ss-b1-done progress storage. All 40 answer keys were source-checked.
- Live tests: B1-02 passed 8/8 with completion panel; B1-03–06 headings, eight questions and submit controls verified, but quiz submissions remain untested. Service-worker cache v70 includes B1-02–06.
- Next content batch: B1-07–11. See tracker section 20 and the master map.


## B1 Lessons 07–11 (24 November 2026)

- Created B1-07–11: supporting arguments; clarification/reformulation; future predictions/promises; hypothetical situations/polite requests; plans/intentions/outcomes.
- Each page has eight three-option questions, a 6/8 pass threshold, unique lesson ID and ss-b1-done progress key; all 40 answer keys were source-checked.
- B1 index source includes 11 lesson cards; cache-busting live check confirmed all 11 cards and service-worker v71. The first browser run showed the older six-card cached index, which was resolved by query-string cache-busting verification.
- B1-07 passed live 8/8 with completion panel. B1-08–11 pages, headings, quiz counts and submit controls verified; their quiz submissions remain untested.
- B1-12–16 are deployed and were confirmed live: the index showed 16 cards and all five routes loaded with eight quiz questions and submit controls. Their quiz submissions remain untested.


## B1 Lessons 12–16 source implementation (24 November 2026)

- Created B1-12–16 for the approved Unit 3–4 outcomes: decisions/advantages, work experience, education/skills, applications/interviews and social issues.
- Each new page has eight quiz questions, 6/8 threshold, unique lesson ID and ss-b1-done storage. All 40 answer keys passed source-level index validation.
- B1 index source contains cards 01–16 and progress out of 16; service-worker cache v72 precaches all five new pages. The latest GitHub Pages workflow was still pending when the live browser check ran; the public index showed the previous 11 cards and lesson-12 route returned 404. Do not report the new pages as live until a later cache-busting check succeeds.
- Next content batch after deployment: B1-17–21, following the master map.


## B1 Lessons 12–16 deployment confirmation (24 November 2026)

- Cache-busting live browser check confirmed the B1 index displays all 16 lesson cards and direct routes 12–16 load with expected headings, eight quiz questions and submit controls.
- Quiz submissions for B1-12–16 remain untested. See tracker section 22.

## B1 Lessons 17–21 implementation (24 November 2026)

- Created B1-17–21 for the approved Unit 5 and first Unit 6 outcomes: causes/consequences; negotiation; advice/necessity; complaints/service problems; common present subjunctive.
- Added explicit learning objectives, teaching sections, model dialogues, speaking/writing tasks and eight-question quizzes. All 40 answer keys and progress handlers were source-checked; JavaScript syntax compilation passed.
- B1 index source now lists 21 cards and progress out of 21. B1-16 links forward to B1-17. Service-worker cache v73 precaches lessons 17–21.
- A browser check still saw the previous 16-card deployment and 404 routes while the Pages build was completing. GitHub Actions subsequently reported Pages build/deployment run 45426795301 for head commit 36c9bcd52bb7bcdbf95b3f3b237d558599a0ed54 completed successfully. Fresh post-build browser route and quiz checks are still required.
- Next content batch: B1-22–24 (relative clauses, reported information and integrated B1 communication), then distinct closing modules 25–28. Keep broader device/accessibility/offline QA in the roadmap.


## B1 Lessons 22–24 source implementation (24 November 2026)

- Created B1-22 (relative clauses: que, quien, donde and lo que), B1-23 (reported statements and questions, with common tense/time shifts), and B1-24 (integrated B1 storytelling, reasons, negotiation and recommendations).
- Each page includes explicit learning objectives, five teaching sections, Spanish examples with Roman Urdu meanings, model dialogue, a production task and eight three-option quiz questions with explanations.
- All three use the established 6/8 threshold, unique completion IDs lesson-22 through lesson-24 and the existing ss-b1-done storage key. Later lessons remain open regardless of completion.
- Added all three cards to the B1 index; B1-21 now links to B1-22 and new lessons navigate 22→23→24. Corrected the progress display to 24 total lessons (the previous source incorrectly displayed “of 16” despite 21 cards).
- Bumped service-worker cache to v74 and added B1-22–24 to precache. Real offline behaviour is not tested.
- Source files were re-fetched and verified: each new page has eight questions, valid answer indices, the 6/8 threshold, unique completion ID and ss-b1-done handler; the index has 24 sequential cards, the 24/24 progress display and accurate pathway status; navigation and v74 precache entries are correct. The latest Pages workflow run 45429610127 was in progress at the last check. Live browser QA was unavailable because the browser automation service reported an insufficient wallet balance before starting; no live route or quiz success is claimed. The next source check must re-fetch the changed files and inspect the current Pages workflow.
- Next: complete B1 closing modules 25–28 after core review, while keeping B1-17–24 post-build browser checks on the QA backlog.


## B1 closing modules 25–28 source implementation (24 November 2026)

- Added four distinct end-of-level pages following the approved B1 map: `b1/b1-review.html` (25), `b1/b1-project.html` (26), `b1/b1-assessment.html` (27), and `b1/b1-readiness.html` (28).
- Module 25 includes a 16-question cumulative review, answer explanations, targeted lesson links and a saved revision plan. A 12/16 target records completion of this activity only; it is not a proficiency threshold.
- Module 26 is a six-task study/work/relocation scenario project: first contact, clarification questions, problem narration, negotiation, integrated action plan and mediation summary. Drafts autosave locally; completion requires minimum word targets and all six self-checks.
- Module 27 samples listening and reading with five questions each, extended writing, spoken production self-review and mediation. Listening uses device-generated Spanish text-to-speech where available with a transcript fallback. Speech/writing are not machine-scored; saved work is a learning record, not a CEFR grade.
- Module 28 contains 12 can-do self-ratings, strengths/gaps/next steps and a B2 learning-route choice. It does not make an automated B2 placement decision.
- Added all four activities to the B1 index with a separate 0/4 closing-activity progress display. Core progress remains separately measured out of 24. Closing modules use the separate `ss-b1-end-done` key; existing `ss-b1-done` lesson progress is untouched.
- Bumped service-worker cache to v75 and added the four closing routes to precache. This is configuration only; actual offline behaviour is untested.
- Source re-fetch checks passed: review has 16 valid-key questions and 11 distinct repair links; project has six draft fields/checks and autosave; assessment has five listening and five reading questions with valid keys and compiled inline JS; readiness has 12 can-do items and local save; index and service-worker references are present. Inline JS in all four new pages compiled successfully with the source checker.
- GitHub Pages workflow run 45431309579 was pending at the last status check. Browser automation remains unavailable due to insufficient service wallet balance; no live route, audio, quiz interaction or mobile test is claimed.
- Next: inspect the latest Pages workflow, perform post-build browser checks for B1-17–28 when browser automation is available, then complete the B1 curriculum/language review before starting B2.


## B1 full curriculum review and same-pass fixes (24 November 2026)

- Completed a source-level review of B1 Lessons 01–24 against all six approved units, including grammar, Castilian usage, translations, register, dialogues, progression, overlap and production tasks. Reviewed all 192 core quiz items and their answer keys; every core lesson retains eight questions, the 6/8 threshold, unique existing lesson ID and `ss-b1-done` progress key.
- Reviewed closing modules 25–28 and their separate `ss-b1-end-done` tracking. Module 25 has 16 cumulative questions and repair links; Module 26 has six project tasks; Module 27 has five listening and five reading questions plus writing/speaking self-review and mediation; Module 28 has 12 self-ratings and a personal plan. None is an official CEFR grade.
- Fixed incorrect unit labels in Lessons 02–16, the Lesson 09 translation, an English typo in Lesson 18, an unnatural Lesson 21 phrase, three mixed-language Lesson 22 prompts and missing evidence in the Module 27 listening transcript.
- Replaced repeated production prompts in Lessons 17–24 with distinct guided practice and kept Part 7 as independent production; aligned the Lesson 23 reported-speech example with its Roman Urdu meaning.
- Fixed the shared B1 mobile-nav practice link and added `lang="es"` to Spanish `.es` elements. Preserved lesson URLs, IDs and progress keys. Service-worker cache is `spanish-seekho-v78` and precaches all B1 routes.
- Source scripts and quiz-index structures compile/check successfully. The latest B1 content commit `2705fab84ccabe9d71979f3437313cd775d4f789` was built and deployed successfully by Pages run 45460248990 (run 578), with build, deploy and status-report jobs successful. Browser automation could not start because the service wallet was negative, so live route, interaction, mobile, TTS and offline checks remain pending.
- B1 is source-reviewed but not release-verified. B2 authoring is now owner-authorised in parallel; B1 route/interaction QA remains pending.


## B1 live QA handoff — owner testing pending (25 November 2026)

- The owner has explicitly asked that assistant-run browser testing stop. Do not attempt further browser automation or spend on the browser service for this QA pass.
- Browser automation did not start: the service reported a negative wallet balance (-$0.24). Therefore no assistant-run live browser checks were performed in this pass.
- GitHub Pages workflow run 45461408731 (run 583), for documentation commit `bf805171fc83212c78edf25e270ea2a6bcd24cc6`, is now confirmed `completed / success`. This confirms the Pages workflow completed; it does not confirm every public route or interaction.
- **Human/browser QA remains pending and is assigned to the project owner.** Please test the B1 index, all 24 lesson routes, closing modules 25–28, quiz submissions/completion, progress persistence after reload, project/assessment/readiness interactions, speech playback and transcript fallback, mobile layout/navigation, Urdu RTL, keyboard/accessibility basics, and offline/service-worker behaviour.
- Record actual results and reproducible defects in the QA section of `docs/CURRICULUM-TRACKER.md`. Do not mark any untested item as passed. B1 remains source-reviewed and deployed, but not release-verified. B2 authoring is owner-authorised in parallel; the B1 QA checklist remains pending.


## Documentation deployment confirmation — 25 November 2026

GitHub Pages workflow run **#587** (`45530273768`) for commit `b3f478aa4945ab7bbfc647e7f3c7847a32942114` is now **completed / success**. This confirms the documentation commit passed through the Pages deployment workflow. It does **not** replace owner-run live QA or verify individual routes, interactions, audio, persistence, mobile layout, accessibility, or offline behaviour. B1 remains **source-reviewed and deployed, but not release-verified**. The owner QA checklist remains pending in `docs/CURRICULUM-TRACKER.md` section 28; B2 authoring may continue in parallel by owner decision; B1 QA and any resulting fixes must still be recorded before B1 is called release-verified.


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

## 25 November 2026 — B2 homepage discovery and directory integration

A source audit found that the homepage lesson directory still exposed only B2 Lessons 01–04 even though `b2/index.html` and the service worker already contained Lessons 01–12. Updated the homepage directory to list all 12 available B2 lessons with direct routes, and advanced the service-worker cache to `spanish-seekho-v83` so clients can refresh the updated homepage shell. Source checks confirmed 12 unique homepage lesson links, 12 B2 index lesson links, all 12 lesson files exist, and the service worker precaches Lessons 01–12. This is a repository/source integration fix only; GitHub Pages publication and live/browser behaviour have not been independently verified. B1 owner QA remains pending.


## 25 November 2026 — B2 Lessons 13–16 deployed

Added B2 Unit 04, Professional and academic communication, with Lessons 13–16: meetings/presentations/collaboration; reports/proposals/formal correspondence; academic discussion/source-based writing; and workplace conflict/feedback/negotiation. Each page has three learning outcomes, six teaching sections with two Spain-Spanish examples and English translations per section, 12 existing `data-say` audio controls, a speaking/writing production task, and an eight-question checkpoint. The pass threshold remains 6/8 and completion uses the existing `ss-b2-done` key; lessons remain unlocked.

Integrated the four routes into the B2 index and homepage directory; updated B2 progress from 12 to 16 available lessons; advanced the service-worker cache to `spanish-seekho-v84` and added Lessons 13–16 to precache. Source checks confirmed all four files, 12 audio controls and eight quiz items per lesson, 16 unique B2 lesson routes in the homepage directory, 16 lesson routes in the B2 index, and 16 B2 lesson precache entries. A formal-register wording refinement was applied to Lesson 14 after source review.

This is source-level validation plus GitHub Pages workflow verification only. No browser or live visual/interaction testing was performed; route loading, quiz interaction, local progress persistence, speech playback, mobile/RTL, accessibility and offline behaviour remain unverified. B1 owner QA remains pending and is not waived. Next B2 authoring range: Lessons 17–20, subject to the approved curriculum map and overlap review.

## 25 November 2026 — B2 Lessons 17–20 integrated

Added Unit 05, Media, society and contemporary issues: Lesson 17 understanding news/interviews/public debate; Lesson 18 social change, technology and ethical questions; Lesson 19 culture, identity and intercultural perspectives; Lesson 20 summarising and comparing multiple sources. Each page includes three learning outcomes, six teaching sections with two contemporary Spain-Spanish examples and English translations each, 12 `data-say` controls, an integrated speaking/writing task, and eight quiz questions with explanations. Existing 6/8 pass threshold, `ss-b2-done` progress key and open lesson access are preserved.

Integrated Unit 05 into `b2/index.html`; corrected its progress label to 20 available lessons and latest-lesson link to Lesson 20. Added direct homepage links to Lessons 17–20 and updated B2 availability copy. Service-worker cache advanced to `spanish-seekho-v85`, precaching B2 Lessons 01–20. Also connected the end-of-unit navigation on Lessons 04, 08, 12 and 16 to the next now-available lesson.

Source validation confirmed all four new files, three outcomes, six teaching sections, 12 audio controls, eight valid quiz items, parseable inline JavaScript, 20 unique direct B2 homepage routes, 20 B2 index routes, progress denominator 20, and 20 B2 precache entries. This is source-level validation; no browser/live visual or interaction QA was performed. Route loading, quiz interaction, persistence, TTS, mobile/RTL, accessibility and offline behaviour remain unverified. B1 owner QA remains pending and is not waived. Next B2 range: Lessons 21–24, Unit 06 — precision and flexible interaction.

## 25 November 2026 — B2 Lessons 21–24 implemented and integrated

Unit 06, Precision and flexible interaction, now contains Lesson 21 register/tone/politeness/pragmatics; Lesson 22 idiomatic language, collocations and lexical patterns; Lesson 23 managing misunderstandings and difficult conversations; and Lesson 24 integrated B2 communication through argument, source synthesis and negotiation. Each lesson includes three measurable outcomes, six teaching sections with 12 Spain-Spanish examples and English translations/audio controls, an integrated production task, and eight explained quiz questions. Existing `ss-b2-done` progress storage, stable lesson IDs, 6/8 pass threshold and open lesson access are preserved.

Integrated all four routes into the B2 index and homepage directory; updated progress denominator to 24, latest-lesson navigation to Lesson 24, and service-worker cache to `spanish-seekho-v91` with B2 Lessons 01–24 precached. Lesson 20 now links forward to Lesson 21; Unit 06 Lesson 24 returns to the B2 overview.

Source validation: check lesson structure, examples/audio counts, quiz counts and answer indices, inline JavaScript syntax, progress key/threshold, navigation, 24 unique homepage/index links and 24 B2 precache entries. Browser/live visual and interaction QA was not performed; route rendering, quiz submission, persistence, TTS, mobile/RTL, accessibility and offline behaviour remain unverified. B1 owner QA remains pending and is not waived. Next planned B2 modules: 25–28, the separate cumulative review, practical project, integrated skills assessment and C1 readiness checkpoint. No official CEFR qualification or accreditation is claimed.


## 25 November 2026 — B2 end-of-level modules 25–28 implemented

Created four separate closing activities: `b2/b2-review.html` (25, 16-question cumulative review with lesson-linked repair suggestions and a saved revision plan); `b2/b2-project.html` (26, six-task proposal project with local autosave and minimum completion checks); `b2/b2-assessment.html` (27, listening with device TTS and transcript fallback, five-question listening and reading checks, extended writing, speaking and mediation self-review); and `b2/b2-readiness.html` (28, 12 B2 can-do statements, gap plan and C1 next-step choice). Closing-module completion uses the new `ss-b2-end-done` key; existing core lesson progress `ss-b2-done` is unchanged. All pages remain open without prerequisite locks.

Integrated all four modules into the B2 index, updated the index progress display to include 24 core lessons plus four closing activities, updated the homepage pathway summary and advanced the service-worker cache to `spanish-seekho-v92` with all four new routes precached. Source-level checks only; no browser/live route, interaction, persistence, TTS, mobile, accessibility, RTL or offline testing was performed. B2 remains in development and is not an official CEFR qualification. B1 owner-run QA remains pending and is not waived. Next phase: consolidate B2 curriculum/source review and prepare C1 mapping only after the B2 review gate is defined.


## 25 November 2026 — B2 source quality review

Completed a repository/source review of B2 Lessons 01–24 and closing modules 25–28. All 24 core lesson files contain eight-question quiz arrays, retain the existing `ss-b2-done` progress key and 6/8 threshold, and have sequential previous navigation (Lesson 01 returns to B1). Lessons 03–24 contain 12 audio controls each; Lessons 01–02 contain 11. The four closing activities use the separate `ss-b2-end-done` key and their navigation sequence 25 → 26 → 27 → 28 is corrected. The review sampled Spanish examples across grammar, register, collocations, interaction and source synthesis; this is not a full professional language edit.

Created `docs/B2-QUALITY-REVIEW.md` with source checks, CEFR Companion Volume reference points, identified gaps (especially explicit online interaction and a clearer human pronunciation/speaking rubric), corrected issues and owner-run QA checklist. The six B2 unit badges now read AVAILABLE and index bottom navigation points to Module 28. No browser/device QA was performed; live route rendering, interactions, autosave, TTS, mobile, RTL, accessibility and offline behaviour remain pending. GitHub Pages run #768 successfully deployed the prior content/docs batch; the newer index badge/navigation correction and quality-review documentation are awaiting the latest Pages workflow. No official CEFR accreditation or validation claim is made.


## 25 November 2026 — B2 quality-refinement follow-up

Added a twelfth Spanish example/audio control to Lessons 01 and 02 so all 24 core lessons now follow the same 12-example pattern. Expanded Module 27 with an asynchronous online discussion sequence (initial post, response, revised recommendation), interaction self-checks, and a four-dimension speaking/pronunciation rubric. Drafts, ratings and reflection notes save locally; the page does not record or automatically score speech. Updated the service-worker cache to `spanish-seekho-v93`. Source-level checks were performed; browser, mobile, TTS, offline and accessibility QA remain outstanding. Run #772 successfully deployed the preceding index correction; the current v93 batch requires its own successful Pages workflow before it is described as live.


## 26 November 2026 — C1 opening batch implemented; owner QA pending

C1 Lessons 01–04 (Unit 01: Precision, nuance and discourse) are authored: stance/certainty/distance/nuance; cohesion/information structure/connectors; emphasis/focus/word order/rhetorical effect; complex spoken discourse/extended explanations. Each page includes three outcomes, six teaching sections, 12 Spain-Spanish examples with English translations and speech buttons, an independent production task, and an eight-question checkpoint with explanations. A 6/8 pass threshold saves completion under the new ss-c1-done key; all lessons remain open. Existing level progress keys and routes are preserved.

Created c1/index.html, integrated the C1 homepage pathway, and advanced the service-worker cache to spanish-seekho-v94 with the C1 index and four lesson routes precached. C1 Lessons 05–28 remain planned, not implemented.

Source checks: four lesson files and index exist; each lesson has six sections, 12 Spanish examples/audio controls, eight quiz items and explanations; routes are linked from the C1 index; previous/next navigation is contiguous; progress key and 6/8 threshold are consistent; homepage route and service-worker entries are present. Browser/live rendering, quiz interaction, reload persistence, TTS, mobile layout, Urdu RTL/mixed direction, keyboard/accessibility and offline behaviour were not tested. **Owner QA is pending until the owner tests all four routes and reports evidence.**

- B1: owner-run live/browser/device QA pending; not release-verified.
- B2: owner-run live/browser/device QA pending; not release-verified.
- C1: opening batch source-integrated; owner-run live/browser/device QA pending.
- Programme-wide Android/mobile, TTS, Urdu RTL, keyboard/accessibility, persistence and offline/PWA QA remain pending.

No formal CEFR validation, accreditation or certification is claimed.

## 26 November 2026 — C1 Lessons 05–08 implemented; owner QA pending

Authored C1 Unit 02 Lessons 05–08: advanced presentations and audience adaptation; academic argument, critical response and discussion; research summaries, reports and formal proposals; professional negotiation, leadership and mediation. Each page includes three learning outcomes, six teaching sections, 12 Spain-Spanish model sentences with English translations and speech controls, an independent production task, and an eight-question checkpoint with explanations. A 6/8 pass records completion under `ss-c1-done`; lessons remain open.

Integrated the four routes into the C1 index, expanded its progress denominator to eight available lessons, updated the homepage pathway, and advanced the service-worker cache to `spanish-seekho-v95` with all four new lesson routes precached. C1 Lessons 09–28 remain planned, not authored.

Source-level verification and live/browser QA are distinct. Browser rendering, quiz interaction, reload persistence, TTS, mobile layout, Urdu RTL/mixed direction, keyboard/accessibility and offline behaviour remain pending owner testing. No formal CEFR validation or accreditation is claimed.


## 26 November 2026 — C1 owner browser QA fixes

Reviewed the owner-provided desktop/mobile browser QA report for C1 Lessons 01–08. The report confirmed core lesson rendering, six teaching sections, 12 Spanish examples, eight-question quizzes, 6/8 completion logic, local progress persistence, es-ES speech, mobile portrait layout and basic navigation. Landscape, full offline simulation, pure Urdu RTL and screen-reader testing remain incomplete or partial.

The current repository source already lists C1 Lessons 01–08 on the C1 index and describes eight available lessons on the homepage; the reported “first four” display is therefore treated as a possible stale deployed page/service-worker cache and should be rechecked after the new cache activates. Fixed the C1 index progress label from a stale four-lesson denominator to eight. Removed Lesson 08’s link to the not-yet-authored Lesson 09 and replaced it with a “coming soon” notice. Added descriptive screen-reader labels to all 96 Listen buttons across C1 Lessons 01–08. Advanced the service-worker cache to `spanish-seekho-v96` so updated routes/assets are fetched.

Source verification confirms the eight lesson routes are indexed, the progress label uses eight, Lesson 08 no longer links to Lesson 09, all 96 C1 audio controls have labels, and the service worker declares v96. These source checks do not replace a fresh browser test after deployment. Homepage source already states eight C1 lessons; no unnecessary homepage content edit was made. The owner should recheck the C1 index and homepage in a fresh session after deployment. Remaining QA: landscape, full offline simulation, pure Urdu RTL, screen-reader testing, and final owner recheck of the deployed index/cache.


## 26 November 2026 — C1 Unit 03 Lessons 09–12 authored in parallel

At the owner's explicit request, continued authoring while the prior deployment workflow was still pending. Created `c1/lesson-09.html` through `c1/lesson-12.html` for Unit 03 — Critical reading and listening: implicit meaning/assumptions/bias; evaluating complex arguments/evidence; interpreting interviews, lectures and specialised talks; synthesising long and contrasting sources. Each page contains three outcomes, six teaching sections, 12 Spain-Spanish examples with English translations and accessible Listen controls, an independent production task, and an eight-question explained quiz. A score of 6/8 records completion under the existing `ss-c1-done` key; all lessons remain open.

Integrated Lessons 09–12 into `c1/index.html`, changed C1 progress to 12 available lessons, updated the homepage C1 pathway summary, and advanced the service-worker cache to `spanish-seekho-v97` with all four routes precached. Updated ROADMAP, CURRICULUM-TRACKER, LESSON-BATCH-PLAN and C1-SCOPE-MAP-DRAFT. Source checks confirm each new page has six teaching sections, 12 accessible audio controls, eight quiz items with valid answer indices, the shared progress key and 6/8 threshold; the index lists 09–12 and denominator 12; homepage says twelve; service worker precaches the new pages.

This is source-level verification only. Browser/device testing, offline testing, and live Pages deployment verification remain pending. The previous owner report's incomplete landscape, full offline, Urdu RTL and screen-reader checks remain open. B1/B2 QA and qualified Spanish-language review are not waived. Next planned batch: C1 Lessons 13–16, Unit 04 — Style, register and language choice.


## 26 November 2026 — C1 Unit 04 Lessons 13–16 authored in parallel

At the owner's request, continued authoring while the previous Pages deployment proceeded independently. Added Unit 04 — Style, register and language choice: Lesson 13 formal/neutral/informal/specialised registers; Lesson 14 idioms, collocations, connotation and lexical precision; Lesson 15 politeness, irony, humour and indirect communication; Lesson 16 regional variation in Spain and the wider Spanish-speaking world. Each lesson contains three learning outcomes, six teaching sections, 12 Spanish examples with English translations and labelled Listen controls, an independent production task, and eight explained quiz questions. Completion retains the existing `ss-c1-done` key and 6/8 threshold; no lesson locks were introduced.

Integrated all four routes into the C1 index, updated the progress denominator to 16, updated the homepage pathway summary, and advanced the service-worker cache to `spanish-seekho-v98` with Lessons 13–16 precached. Source checks confirm the new routes, six teaching sections, 12 audio controls, eight quiz items, progress key, answer indices and contiguous lesson navigation. Browser/device QA and successful Pages deployment are separate and remain unclaimed. Qualified Spanish-language review remains outstanding. Next range: C1 Lessons 17–20, Unit 05 — Complex grammar and expression.


## 26 November 2026 — C1 Unit 05 Lessons 17–20 authored and integrated

At the owner's request, continued authoring in parallel with the independent Pages workflow. Added Unit 05 — Complex grammar and expression: Lesson 17 advanced mood and tense choices in discourse; Lesson 18 complex clause structures and stylistic compression; Lesson 19 impersonal, passive and distancing strategies; Lesson 20 reformulation, qualification and rhetorical subtlety. Each page contains three learning outcomes, six teaching sections, 12 Spanish examples with English translations and labelled Listen controls, an independent production task, and eight explained quiz questions. Completion retains `ss-c1-done` and the 6/8 checkpoint; lessons remain open.

Integrated Lessons 17–20 into the C1 index, corrected the progress denominator from the stale eight-lesson value to 20, added Unit 05, updated the homepage pathway summary, and advanced service-worker cache to `spanish-seekho-v99` with the four new lesson routes precached. Source checks and browser/runtime QA are distinct; do not claim live deployment or device testing from source checks. Qualified Spanish-language review and existing C1/B1/B2 owner QA remain pending. Next batch: C1 Lessons 21–24, Unit 06 — High-level interaction and mediation.


## 26 November 2026 — C1 Unit 05 Lessons 17–20 authored and integrated

At the owner's request, continued authoring in parallel with the independent Pages workflow. Added Unit 05 — Complex grammar and expression: Lesson 17 advanced mood and tense choices in discourse; Lesson 18 complex clause structures and stylistic compression; Lesson 19 impersonal, passive and distancing strategies; Lesson 20 reformulation, qualification and rhetorical subtlety. Each page contains three learning outcomes, six teaching sections, 12 Spanish examples with English translations and labelled Listen controls, an independent production task, and eight explained quiz questions. Completion retains `ss-c1-done` and the 6/8 checkpoint; lessons remain open.

Integrated Lessons 17–20 into the C1 index, corrected the progress denominator from the stale eight-lesson value to 20, added Unit 05, updated the homepage pathway summary, and advanced service-worker cache to `spanish-seekho-v99` with the four new lesson routes precached. Source checks and browser/runtime QA are distinct; do not claim live deployment or device testing from source checks. Qualified Spanish-language review and existing C1/B1/B2 owner QA remain pending. Next batch: C1 Lessons 21–24, Unit 06 — High-level interaction and mediation.


## 26 November 2026 — C1 Lessons 21–24 implemented; owner QA pending

Completed Unit 06 — High-level interaction and mediation: Lesson 21 chairing and facilitating complex discussion; Lesson 22 explaining specialised concepts to different audiences; Lesson 23 resolving intercultural misunderstandings; Lesson 24 integrated C1 communication through analysis, synthesis and persuasion. Each lesson contains three learning outcomes, six teaching sections, 12 Spanish examples with English translations and labelled Listen controls, an independent production task, and eight explained quiz questions. Completion retains `ss-c1-done` and the 6/8 checkpoint; lessons remain open.

Integrated Lessons 21–24 into the C1 index, corrected the progress denominator to 24, removed a duplicated Unit 05 block found during source review, updated homepage C1 availability, and advanced the service-worker cache to `spanish-seekho-v100` with Lessons 21–24 precached. Source validation is not browser/device QA; owner testing, qualified Spanish-language review, Urdu RTL, accessibility and offline/PWA checks remain pending. C1 core Lessons 01–24 are now authored; closing modules 25–28 remain planned.


## 26 November 2026 — C1 closing modules 25–28 implemented; owner QA pending

Created four separate C1 end-of-level activities: `c1/c1-review.html` (Module 25, comprehensive six-unit review and gap-repair plan); `c1/c1-project.html` (Module 26, evidence-based practical communication project with audience adaptation, presentation, negotiation and decision notes); `c1/c1-assessment.html` (Module 27, structured self-assessment across reading, listening, writing, speaking and mediation); and `c1/c1-readiness.html` (Module 28, C2 readiness reflection and an eight-week next-stage learning plan). Each module includes three outcomes, six instructional sections, 12 Spain-Spanish model sentences with English translations and labelled speech controls, a capstone task, and an eight-question explained checkpoint. Closing-module completion uses the separate `ss-c1-end-done` key; core lesson progress `ss-c1-done` is unchanged. All activities remain open.

Integrated the four modules into the C1 index and homepage pathway, corrected the stale core-progress label to 24 core lessons, and advanced service-worker cache to `spanish-seekho-v101` with all four closing routes precached. C1 now has 24 core lessons plus four closing modules. Source validation is separate from browser/device QA; owner testing, qualified Spanish-language review, accessibility, Urdu RTL and offline/PWA checks remain pending. No formal CEFR assessment, certification or C2 readiness determination is claimed.


## 26 November 2026 — C1 release handoff

C1 now has 24 core lessons across six units plus four separate closing modules (review, practical project, integrated self-assessment and C2 readiness plan). All 28 source files were fetched and structurally checked. Core lessons use `ss-c1-done`; closing modules use `ss-c1-end-done`; progress counters remain separate. Every C1 lesson and closing module has 12 labelled Spanish speech controls, a quiz/result flow and a 6/8 completion threshold. The C1 index links all 28 activities and labels the pathway as available with QA pending. Service-worker v101 includes the C1 index and all 28 activity routes in its precache list.

Latest Pages workflow for the closing-module integration was still pending during this handoff update. Confirm the workflow for the latest commit before describing the four closing modules as live. Owner browser/device QA remains pending for C1 Lessons 09–28; the earlier owner report covers Lessons 01–08 only. Programme-wide QA still needs mobile/landscape, Urdu RTL and mixed-direction text, TTS availability/fallback, keyboard and screen-reader checks, persistence and offline/PWA testing. Qualified Spanish-language review remains outstanding. Do not claim official CEFR accreditation, certification or automatic C2 readiness.


## 26 November 2026 — C1 deployment confirmed; C2 opening batch

Correction to the earlier C1 handoff note: GitHub Actions run #897 completed successfully for commit `0a92e001c018a16e268398a408554153aa3c96d8`. The C1 closing modules and subsequent index/documentation status correction are deployed. Owner browser/device QA and qualified Spanish-language review remain pending.

C2 Unit 01 Lessons 01–04 are now implemented: precision, ambiguity and subtle distinctions; implication, inference, presupposition and allusion; idiom, metaphor, humour and wordplay; adapting voice, style and rhetorical impact. The new `c2/index.html` lists the first four lessons. Each lesson has three learning outcomes, six teaching sections, 12 Spanish model sentences with English translations and labelled speech controls, an independent production task, and eight explained checkpoint questions with a 6/8 course-completion threshold. Progress uses the new `ss-c2-done` key. The C2 index tracks the four currently available core lessons; all remain open.

Homepage navigation now includes C2. Service-worker cache is `spanish-seekho-v102` and precaches the C2 index and Lessons 01–04. Source checks confirmed all five routes, 12 labelled speech controls per lesson, eight questions per quiz, valid answer indices and explanations, JavaScript syntax, progress key and threshold. These are source checks, not browser/device QA. C2 Lessons 05–28 remain planned; C2 is not a completed pathway or an official proficiency certification.


## 26 November 2026 — C2 Unit 02 batch integrated

C2 Lessons 05–08 are now implemented: synthesising multiple long spoken and written sources; reconstructing arguments and identifying hidden assumptions; evaluating specialised and unfamiliar material; producing concise, faithful and nuanced summaries. The C2 index now lists Lessons 01–08 across Units 01–02 and tracks progress against eight available core lessons. Homepage availability text is updated. Service-worker cache v103 precaches the C2 index and Lessons 01–08.

Source checks on Lessons 05–08 confirmed nine page sections, 12 labelled pronunciation controls, eight explained quiz questions with valid answer indices, inline JavaScript syntax, the `ss-c2-done` progress key and the 6/8 completion threshold. These checks do not establish runtime/browser behaviour, Spanish expert review, mobile/RTL/accessibility or offline QA. Next batch: C2 Lessons 09–12 (Rhetoric and advanced production).


## 26 November 2026 — C2 Unit 03 batch integrated

C2 Lessons 09–12 are implemented: persuasive rhetoric and sophisticated argument; nuanced essays, reviews and critical commentary; high-level professional and academic correspondence; editing for precision, rhythm, coherence and audience. The C2 index and homepage now list 12 available lessons across Units 01–03. Service-worker cache v104 precaches the C2 index and Lessons 01–12.

Source checks confirmed each new page has nine sections, 12 labelled Spanish pronunciation controls, eight explained quiz questions with valid answer indices, valid inline JavaScript, the `ss-c2-done` key and 6/8 completion threshold. This is not browser/device QA or expert Spanish review. Next batch: C2 Lessons 13–16, Expert interaction and mediation.


## 26 November 2026 — C2 Unit 03 batch integrated

C2 Lessons 09–12 are implemented: persuasive rhetoric and sophisticated argument; nuanced essays, reviews and critical commentary; high-level professional and academic correspondence; editing for precision, rhythm, coherence and audience. The C2 index lists 12 available core lessons across Units 01–03 and tracks progress against 12. Homepage availability text reflects 12 lessons. Service-worker cache v104 precaches the C2 index and Lessons 01–12.

Source validation confirmed each new lesson has nine page sections, 12 labelled Spanish pronunciation controls, eight explained checkpoint questions with valid answer indices, valid inline JavaScript, `ss-c2-done` progress tracking and a 6/8 threshold. Lesson 12 correctly closes the current batch. Browser/device/runtime QA, qualified Spanish-language review, RTL, accessibility and offline/PWA QA remain pending. Next batch: C2 Lessons 13–16 (expert interaction and mediation).


## 26 November 2026 — C2 Unit 04 batch integrated

C2 Lessons 13–16 are implemented: leading complex discussions and managing disagreement; mediating between specialist and non-specialist audiences; negotiation, diplomacy and conflict-sensitive language; synthesising decisions and documenting collaborative outcomes. C2 index now lists 16 available core lessons across Units 01–04 and progress is measured against 16. Homepage availability text reflects 16 lessons. Service-worker cache v105 precaches C2 Lessons 01–16 and the C2 index.

Source validation for Lessons 13–16 confirmed nine page sections, 12 labelled pronunciation controls, eight explained checkpoint questions with valid answer indices, valid inline JavaScript, `ss-c2-done` and the 6/8 completion threshold. Browser/device/runtime QA, qualified Spanish review, RTL, accessibility and offline/PWA QA remain pending. Next batch: C2 Lessons 17–20 (language, culture and variation).


## 26 November 2026 — C2 Unit 05 batch integrated

C2 Lessons 17–20 are implemented: advanced sociolinguistic variation and identity; pragmatics, humour and culturally situated meaning; intercultural interpretation and critical perspectives; adapting language across regions, communities and contexts. C2 index now lists 20 available core lessons across Units 01–05, with progress measured against 20. Homepage availability text reflects 20 lessons. Service-worker cache v106 precaches C2 Lessons 01–20 and the C2 index.

Source validation for Lessons 17–20 confirmed nine page sections, 12 labelled pronunciation controls, eight explained checkpoint questions with valid answer indices, valid inline JavaScript, `ss-c2-done` and the 6/8 completion threshold. Browser/device/runtime QA, qualified Spanish review, RTL, accessibility and offline/PWA QA remain pending. Next batch: C2 Lessons 21–24 (independent mastery and integrated performance).


## 26 November 2026 — C2 core curriculum complete

C2 Lessons 21–24 are implemented, completing all 24 core lessons across six units. Topics: independent research and rigorous source evaluation; extended nuanced and audience-aware discourse; integrated listening, reading, mediation and interaction; C2 capstone defending a complex position with precision. The C2 index lists 24 core lessons and separately marks four closing modules 25–28 as forthcoming. Progress denominator is 24. Homepage reflects all 24 core lessons and four closing modules in development. Service-worker cache v107 precaches C2 Lessons 01–24 and the C2 index.

Source validation for Lessons 21–24 confirmed nine page sections, 12 labelled pronunciation controls, eight explained checkpoint questions with valid answer indices, valid inline JavaScript, `ss-c2-done` and the 6/8 completion threshold. Browser/device/runtime QA, qualified Spanish review, RTL, accessibility and offline/PWA QA remain pending. Next: build closing modules 25–28, then conduct a full C2 source audit and verify Pages deployment.


## 26 November 2026 — C2 curriculum complete at source level

C2 core Lessons 01–24 are integrated across six units. Four closing modules are now added: Module 25 comprehensive review and gap repair (`c2/c2-review.html`); Module 26 practical communication project (`c2/c2-project.html`); Module 27 integrated self-assessment (`c2/c2-assessment.html`); Module 28 beyond-C2 lifelong development plan (`c2/c2-readiness.html`). The C2 index lists all 24 core lessons and four closing modules, with separate local progress trackers (`ss-c2-done` and `ss-c2-end-done`). Homepage availability copy updated. Service-worker cache v108 precaches all four closing pages alongside C2 core assets.

Source integration is complete; deployment and browser/device runtime QA must be confirmed separately. Qualified Spanish-language review, owner QA across mobile/desktop, RTL, accessibility and offline/PWA checks remain pending. Module checkpoints are learning activities, not official CEFR examinations or certification.


---

## 29 November 2026 — UX and visual improvement direction approved

Owner feedback from users indicates that some first-time visitors cannot easily understand what Spanish Seekho is or how to use it. The owner approved a separate UX improvement track with the **Modern + Friendly** design direction and **visual appearance as the first priority**. Clarity and usability remain mandatory acceptance requirements.

The plan is documented in [UX-IMPROVEMENT-PLAN.md](UX-IMPROVEMENT-PLAN.md) and linked from [MASTER-EXECUTION-ROADMAP.md](MASTER-EXECUTION-ROADMAP.md). The plan covers UX-0 baseline audit, design system, homepage, level indexes, lesson templates, help/onboarding, accessibility/responsive checks and controlled rollout.

Preliminary source observations: the existing stylesheet already has a warm cream/green visual identity with DM Sans and Playfair Display; the redesign should evaluate and refine it rather than discard it without reason. The homepage already has a hero, language control, first-lesson preview, quick practice, level pathway and lesson directory. It also contains an A2 “20 starter lessons” statement that conflicts with the current 23-file/23-link baseline; reconcile this as a Phase 6 factual-consistency issue, not as an isolated UX copy edit.

**Status:** Planning only. No UX redesign source changes are claimed. Next UX task is UX-0: page-by-page visual inventory and first-time-user walkthrough, with screenshots/device checks only where actual browser/device access is available. Coordinate with Phase 6 and preserve URLs, lesson IDs, learner progress/localStorage keys, language preferences and the existing static HTML/CSS/vanilla-JS architecture.


## Incremental repair update — 3 December 2026

The main curriculum repair track has resumed from the saved master tracker; completed audit/planning phases are not being repeated. A1 Lesson 15 (MIR-001) now aligns the weekday's English translation and speech text with the existing Spanish Wednesday sentence. A1 Lesson 22 (MIR-002) now explains both consonant-final `-es` and vowel-final `-s` adjective plurals. Source assertions passed after re-fetching both files. Commits: `e8f749a5a4d86c448b2c1a2dbfedfb049942c12b`, `eb48c69881a22bf0be18ac641206197406d63125`. Pages run `47065669542` was queued at this update; deployment and live verification are still pending. Next: complete this release gate, then continue the remaining Batch 1 findings MIR-003–005. UX remains a separate additional track.

---

## 3 December 2026 — Repair execution update

The owner has asked to finish the saved repair work efficiently without repeating completed audits. The existing master tracker and Phase 6 inventory remain the source of truth.

**Source corrections completed:**
- MIR-001: A1 Lesson 15 weekday translation and TTS now agree on Wednesday / miércoles.
- MIR-002: A1 Lesson 22 adjective plural explanation now distinguishes vowel-final -s and consonant-final -es.
- MIR-006 (partial): A2 homepage and index now agree on 23 core lessons; homepage links 21–23 have been added, and the A2 index now displays core progress from the existing ss-a2-done key. Four closing activities remain separately tracked by ss-a2-end-done.
- MIR-007: C2 index no longer contains contradictory 01–12 availability wording; its status states the verified six-unit, 24-core, four-closing inventory.

Source checks passed for the corrected counts, routes, progress keys and closing-module separation. Source commits: e8f749a5a4d86c448b2c1a2dbfedfb049942c12b, eb48c69881a22bf0be18ac641206197406d63125, 38a9bb3061e87bc1418f36d34a431b288842c38e. C2 status and this documentation update are being committed together.

**Not changed:** MIR-003–005 remain open pending authoritative/locality-specific or qualified review. No legal or transport terminology has been guessed. Browser/device and live-site checks are being saved for one consolidated review at the owner's request; no claim of final live verification is made here.

**Next:** continue the remaining source-confirmed index/status/navigation findings in the master tracker, preserving all routes, IDs, learner progress and quiz behavior.

### MIR-008 — source correction

A1 Lesson 19 and A2 Lesson 08 checkpoint notes now state their current available core/closing inventory instead of stale partial counts. B1 Lesson 01 completion copy no longer says all remaining lessons will be added; it points learners to the existing course index. Only the three stale sentences changed; quiz and progress logic were preserved. Live verification remains part of the consolidated end review.

### MIR-009–011 — A2 sequence and learner-facing clarity

A1/A2 indexes now show end-of-level activities as E1–E4, avoiding collision with core lesson numbers while retaining internal module IDs 25–28, routes and separate completion keys. A2 review wording now distinguishes 24 approved outcomes mapped across 23 core lesson pages. A2 Lesson 20 has been renamed “Integrated A2 practice & checkpoint” in the page and indexes so it no longer appears to be the final A2 lesson before Lessons 21–23. Internal planning labels were removed from the targeted A2 lesson headings/sections and replaced with learner-facing labels. No lesson URLs, quiz logic, thresholds or progress keys changed.

### MIR-013–014 — grammar bridges added

A1 Lesson 04 now teaches the possessive forms used later in A1/A2. A1 Lesson 22 introduces the demonstrative forms before the shopping phrase esta camisa, and A2 Lesson 19 clarifies how aquel can stand alone in the comparison example. A2 Lesson 03 now teaches estar + gerundio before its first example; A2 Lesson 07 includes a reminder for Estoy tomando otros medicamentos. The negative imperative has not been added because its A2 placement still requires outcome/prerequisite review. No quiz or learner-progress logic changed.

### MIR-015–016 — grammar prerequisite repairs

A targeted source map found three actual teach-before-assess gaps and one reported false positive:
- B1 L10 taught the hypothetical imperfect-subjunctive pattern and assessed/required it, but deferred its formation. Added the `-ron → -ra` formation rule with `vivieron → viviera` and `tuvieron → tuviera`.
- B2 L10 used pluperfect subjunctive examples before explaining `hubiera + participle). Added the form and its function; B2 L11 remains the fuller conditional lesson.
- B2 L15 assessed present perfect subjunctive `hayan influido` without a formation note. Added the `haya + participle` pattern and distinguished it from existential `haya`. B2 L23 later reuses this form.
- B2 L06's present subjunctive and L07's imperfect subjunctive are not prerequisite gaps: B1 L21 teaches present subjunctive; B1 L10 now explicitly teaches imperfect-subjunctive formation.

Source assertions passed after re-fetch. Quiz arrays, answer keys, IDs, thresholds, lesson routes and local progress keys were preserved. Full grammar occurrence mapping and qualified language review remain pending.

### MIR-017–019 — additional cross-level progression work

B1 L19 had present-subjunctive need/recommendation forms, including `No hace falta que os reunáis`, before the systematic B1 L21 grammar lesson. Added a labelled preview before the first cited use, with a brief `vosotros + os + -áis` explanation and reference to B1 L21. B2 L13 already used `vosotros` in collaborative presentation; it now also shows affirmative `-d` and negative subjunctive imperative forms, alongside the formal `ustedes` contrast. C1 L16's regional-variation content was preserved.

MIR-017 was checked rather than automatically patched: B1 L23 reported-speech backshift examples use indicative forms such as `había cambiado`, not a subjunctive gap. The remaining CEFR placement judgement stays open for qualified review. MIR-019 is only partially addressed; the complete A1–C2 mapping remains open. Source assertions passed and learner data/quiz behavior were preserved.

### MIR-018 / MIR-020 — passive-se bridge and targeted grammar map

B2 L03 used `no se ha podido confirmar` before the dedicated passive/impersonal-se lesson. Added a labelled preview before that example, with a forward reference to B2 L04. B2 L04 already teaches `ser + participle`, passive/impersonal `se`, plural agreement and includes a quiz check. Representative C1/C2 samples show functional subjunctive/conditional use; no broad content expansion was made on keyword counts alone.

The tracker now records a partial prerequisite map for present, imperfect, pluperfect and present-perfect subjunctive, plus passive/impersonal `se`. It is explicitly not a complete A1–C2 map; MIR-020 and full C1/C2 functional coverage remain open. Source assertions passed; all quiz and learner-progress behavior was preserved.

**Small accuracy refinement:** B1 L10's imperfect-subjunctive formation note now also flags the written accent in the nosotros form (`vivieron → viviéramos`, `tuvieron → tuviéramos`). The tracker status labels now distinguish partial corrections from still-open full mapping work.

### Batch 4 — targeted quiz sample corrections

B1 L04 Q4/Q6 and B2 L01 Q3/Q5/Q7 had distractors that were temporally contradictory or visibly malformed. They now use grammatical alternatives that distinguish the intended tense/aspect in context. A2 L10 Q8 now asks explicitly for the single-word auxiliary form of `haber` with `nosotros`, avoiding the distracting `hemos de` phrase. Source assertions passed; correct-answer indices, question counts and quiz runtime were preserved.

This does not close the systemic quiz audit. Full 144-lesson option-length/position metrics (MIR-027), all reported valid-answer cases (MIR-029), clue-dependence/C2 explanations (MIR-030), Spanish-primary assessment (MIR-031), productive rubrics (MIR-032), A1 productive balance (MIR-033) and listening/production evidence (MIR-047) remain open.

### MIR-030 — C2 review feedback

Added answer rationales to all eight C2 review checkpoint questions. Each rationale appears only after the learner selects an answer; correct answers are not disclosed in advance. The 6/8 threshold, question order, answer indices and `ss-c2-end-done` completion key remain unchanged. System-wide clue-dependence analysis is still pending.

### MIR-027 — quiz option position mitigation

Added a shared Fisher–Yates shuffle to the quiz option buttons in `a1/app-shell.js`. It changes display order only and preserves original `data-q` / `data-a` values, so the quiz's answer key and scoring logic remain unchanged. A 12-lesson sample across A1–C2 showed fixed option ordering in A2–C2; A1 already had array randomisation. Sampled non-A1 lessons load the shared shell. Static checks passed. Correct-answer-length bias and the full 144-lesson metrics remain open; real-device interaction QA is deferred to consolidated verification.

### MIR-032 — capstone rubrics added

Added formative self-assessment rubrics to the existing A2 L23, B1 L24, B2 L24, C1 L24 and C2 L24 production tasks. Criteria scale from basic task completion and sequence control at A2 to source synthesis, defensibility, audience adaptation and reflective precision at C2. Existing task prompts, quiz keys, thresholds, progress IDs and routes were preserved. The rubrics are explicitly not official CEFR certification scales. A1 sampled pages are primarily phrase/vocabulary practice; its productive-task coverage remains in MIR-033.

### MIR-033 — A1 production support

Added three scaffolded A1 practice activities alongside existing recognition quizzes: self-introduction (L01), café order/bill role-play (L06), and weather exchange (L20). Each has sentence frames and a simple learner self-check. Existing quiz questions, keys, thresholds and progress mechanics were not changed. This is a targeted A1 sample improvement, not a full productive-task coverage audit.

### MIR-047 — A1/A2 listening task correction

The A1 and A2 assessment pages previously displayed the listening text before the learner attempted the comprehension questions. Removed the visible duplicate transcript and made the explicit Show transcript control reveal it only on request. The control now updates its accessible expanded state and Show/Hide label; if device TTS is unavailable, the fallback reveals the transcript and updates the control. Listening prompts, questions, answer keys, reading tasks and learner data are unchanged. B1/B2 source samples already keep transcripts hidden. This is still device-generated TTS, not professionally recorded audio.

### MIR-031 — Spanish-primary advanced quiz prompts

Rephrased 22 English meta-question stems in B2 L01, C1 L01 and C2 L01 into natural Spanish questions. Options, answer keys, explanations, item counts and scoring logic were preserved. This is a targeted sample, not closure of the full B2–C2 quiz-language review.

### MIR-029 — four targeted quiz wording repairs

Clarified A1 L18 Q4's exact word-order objective; A2 L08 Q3's imperfecto/repeated-habit context; A2 L19 Q8's formal-request register while retaining the informal alternative as grammatical; and A2 Review Q4's lifetime-experience meaning of `alguna vez`. Correct-answer indices, question counts, scoring and progress IDs are unchanged. The two A1 first-of-month questions remain open for qualified review because `el uno de...` may be a valid alternate in some contexts; no unsupported single-answer correction was made.

### MIR-029 — A1 date convention resolved

Resolved the A1 first-of-month ambiguity using the RAE/ASALE DPD: `uno de...` is more usual in Spain, while `primero de...` is more common in much of America; both are valid. A1 L08 and L15 now explicitly ask for the more usual Spain form and key `el uno de...` as correct, while the explanation recognises the valid regional alternative. The two answer indices were intentionally changed to 0; the existing A1 shuffle logic retains the correct option. Other targeted wording fixes remain as recorded.

### MIR-027 / MIR-031 — C1/C2 quiz sample refinement

Refined selected C1 L01 and C2 L01 questions to reduce answer-length cueing and make prompts/options Spanish-primary. Distractors are grammatical and wrong for a contextual or conceptual reason. The existing eight-item counts, answer indices, explanations and scoring flow remain intact. Full bank-wide metrics remain open.

### Pronunciation policy established — first A1 fixes

Added `docs/PRONUNCIATION-NOTATION-POLICY.md` with a Spain-oriented, regionally qualified convention for /θ/, b/v, j/ge/gi, ll/y and stress marking. It cites RAE/ASALE guidance. Initial corrections: A1 L02 j Urdu/Roman guide, A1 L04 `hijo`, A1 L05 selected /θ/ Urdu approximations, and A1 L21/L22 ll forms now use y rather than ly. A1/A2-wide pronunciation coverage remains open.

### A2 pronunciation batch — selected rows corrected

Applied the notation policy to A2 L01–L06 samples: Urdu /θ/ approximations now use labelled `تھ`; j/ge/gi examples use `kh/خ` consistently, including the corrected stress marking in `alojamiento`; and Spanish b/v examples use `ب` rather than Urdu `و`. Spanish content, audio strings, quizzes and learner progress are preserved. Remaining A1/A2 rows still need the full coverage pass.

### A2 pronunciation follow-up

A targeted scan of A2 L04–L06 found repeated v transliterations in Urdu script for `reserva/reservar`, `visitar` and `venir`. These now use `ب` to match Spanish /b/; repeated `habitación` entries use the /θ/ approximation from the policy. TTS strings and Spanish content remain unchanged.

### MIR-038 — A1/A2 static audio parity corrections

Compared visible Spanish phrase labels with `data-say` across all 25 A1 and 23 A2 core lesson pages. Differences such as full pronoun sets, lists and gender variants were intentional expansions. Fixed the actual omissions: A1 Spain-offices now speaks both NIE and DNI; A1 L21 speaks both synonyms for salón and nevera; A2 L21 speaks both gender forms for propietario and vecino. A1 L09 now clarifies that Lahore is a local name and browser TTS may approximate it differently. Static checks only; device/browser voice QA remains pending.

### MIR-039 — A1 pronunciation support batch

Added concise Roman Urdu pronunciation guides for three key phrases each in A1 L13, L14, L16, L17 and L18. L15 already has core weekday/date guides. These are labelled as approximate cues and use the documented /θ/ convention; full phrase-by-phrase transcription is intentionally avoided. Remaining A1 coverage gaps are still open.

### MIR-039 — A2 key-phrase support restored

A2 L13–L23 now each include two concise Roman Urdu pronunciation cues for key new phrases (22 total). These are approximate guides, not IPA or exact phonetic transcriptions; Listen remains the main full-phrase model. This restores a predictable minimum without adding transliteration to every example. Final support coverage and mobile/RTL checks remain pending.

### MIR-039–040 — language support coverage update

Added selective A1 key-phrase cues (L13/L14/L16/L17/L18) and two Roman Urdu pronunciation cues in each A2 L13–L23 lesson. A1 L08/L10–12 remain mixed and need the final coverage matrix. Sampled B1 L01–06, B2 L07–08/L13–24 and C1/C2 L01/L24 pages all provide English glosses for their phrase blocks; missing phrase translations were not confirmed in those samples. The support standard now distinguishes translation, Roman Urdu grammar explanation, phonetic approximation and TTS. Paragraph-level review and mobile/RTL QA remain open.

### MIR-041–042 — repetition map and two refinements

B1 L06's repeated `¿A qué te refieres exactamente?` is now `¿Podrías concretar qué quieres decir?`; B1 L08 keeps the original for paraphrase/check-understanding practice. B2 L13 retains `Si te he entendido bien...` in a more demanding deadline-proposal context, while B2 L23 uses more specific, motive-neutral clarification. B2 L24's near-duplicate `A cambio de ampliar el plazo...` has been varied to a conditional nominalised formulation about weekly progress updates. This preserves useful spiral practice and reduces unnecessary wording duplication.

### MIR-039 — A1 L08/L10–L12 supplementary cues

Added compact Roman Urdu pronunciation blocks to A1 L08, L10, L11 and L12 for phrases and forms that previously lacked support. Existing cues were preserved; verb forms are grouped to avoid repetitive clutter. Full coverage matrix and RTL/mobile review remain pending.

### C2 review model and audio cleanup

The C2 closing review had six Spanish model sentences—one per review section—so no bulk examples were added. Added one short evidence-calibration model with an English gloss for the capstone, and removed duplicated identical Listen buttons from the six existing examples. No checkpoint or progress behavior changed.

### MIR-046 — Spain Spanish feature map

Added `docs/SPAIN-SPANISH-FEATURE-MAP.md` covering the verified introduction/reuse points for Castilian pronunciation features, b/v, j/ge/gi, ll/y, tú/usted, vosotros/ustedes, administration, healthcare and travel terms. The map is a design aid only; it does not add new lesson requirements or raw vocabulary-count targets. Regional variation remains explicit.

### MIR-041–046 — current status

The sampled obligation, gustar, future-plan and argument sequences show purposeful progression rather than redundant teaching. B1 L06 and B2 L24 received targeted phrase variation. Capstone tasks now differ by level while the core navigation shell remains consistent. C2 review has one additional evidence-calibration model and duplicate audio controls removed. The Spain Spanish feature map is committed. C1/C2 prose samples did not show a clear source defect; retain advanced nuance pending qualified native-speaker review.


## Current-state correction — 9 December 2026

This dated addendum supersedes older snapshot statements above where they conflict with the current repository. The older handoff sections are retained as historical notes; do not use their 26 November cache version or B1 lesson-count statements as current facts.

- Current service-worker cache constant: `spanish-seekho-v108` (source inspected 9 December 2026). This is a configured cache version, not evidence of successful offline or update-flow testing.
- Current source route inventory recorded by the independent 8 December audit: A1 has 25 core lessons plus four closing activities; A2 has 23 core lessons plus four closing activities; B1, B2, C1 and C2 each have 24 core lessons plus four closing activities. These are route counts, not CEFR accreditation or release-QA claims.
- SEO metadata and a dedicated 1200×630 SVG social-preview asset are present. The SVG format remains a known compatibility risk for social-card crawlers; a raster PNG/JPEG is still required for broad support.
- The C2 index status now distinguishes available source content from pending browser/device QA. The C2 review checkpoint and shared mobile Practice navigation were identified for correction in the 9 December follow-up batch; verify their latest commits and deployment before treating them as live-tested.
- Real browser/device QA remains outstanding for mobile navigation, quiz interaction, Urdu RTL, accessibility, TTS, PWA installation, offline operation and cache-update behaviour. Source inspection alone must not be recorded as runtime verification.



## NAV-03 implementation checkpoint — 9 December 2026

- Added a visible sequential Next lesson link to A1 Lessons 01–24 and A2 Lessons 01–22. Existing previous/course/Home links were retained; lesson content, quizzes, progress keys and completion logic were not changed.
- A1 Lesson 25 links directly to the existing A1 cumulative review activity; A2 Lesson 23 links directly to the existing A2 cumulative review activity. No out-of-range lesson links were added.
- Source edits are committed and the detailed page/commit inventory is recorded in docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md under NAV-03.
- **Not yet verified:** latest Pages workflow for this full batch, public route responses, mobile/browser navigation, and end-of-core learner flow. Do not describe NAV-03 as live until deployment and route checks pass.
- Next: confirm deployment for the current main head; then continue the learner-journey source audit from course index → lesson → practice → progress → next lesson, reusing prior QA evidence and recording only new findings.


## NAV-03 follow-up — B1–C2 final lesson review navigation — 9 December 2026

- Extended the final-lesson-to-review handoff to B1, B2, C1 and C2: each Lesson 24 now links directly to its existing cumulative review activity. C2's outdated “Closing modules coming soon” message was replaced with the review link.
- Detailed finding, exact commits and scope are recorded in `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md`.
- These are source-level navigation repairs only. Do not claim live deployment or runtime QA until the corresponding Pages workflow and public routes are verified.


## NAV-04 — shared Practice / Learn / Progress navigation source audit — 9 December 2026

- Audited the shared mobile navigation shell, all six course indexes, representative Lesson 01 pages for A1–C2, and the shared Practice page.
- Source paths are consistent: Learn opens the current level index; Progress opens that level index at `#progressText`; A2–C2 Practice opens the shared A1 Practice page; A1 uses its local Practice page. All six indexes expose the Progress anchor, and sampled lessons use their own level-specific progress keys.
- No reproducible source-level broken route was found, so no navigation code was changed. This is not browser/device verification. Tap behavior, scroll position, persistence after reload, mobile rendering and offline operation remain pending.
- Detailed evidence and limits are recorded in `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md` under NAV-04.


## PROG-01 — quiz completion write-path sample — 9 December 2026

- Sampled Lesson 01 quiz completion logic across A1–C2 and C1/C2 closing checkpoints. Core and closing progress use separate level-specific keys; sampled writers guard duplicate IDs and save only after the activity's pass threshold.
- Sampled thresholds vary by activity (A1/A2 4/6; B1/B2/C1 6/8). This is not a mismatch by itself.
- No confirmed defect was found in this sample, so no source changes were made. This is not a complete audit of every lesson/review writer or runtime storage test.
- Still pending: full writer inventory, pass/fail + reload browser tests, malformed-storage handling and live progress counter verification.


## PROG-02 — closing-activity completion writer inventory — 9 December 2026

- Fetched and inspected all 24 closing activity pages (Modules 25–28) across A1–C2. No confirmed completion-key or ID mismatch was found.
- A1/A2/B1/C1/C2 use the expected level-specific end-progress keys and module IDs. B2 uses semantic IDs (`review`, `project`, `assessment`, `readiness`) under its separate end key; its index intentionally combines both arrays into the 28-activity total.
- C1's four pages do write `ss-c1-end-done`; the earlier apparent absence came from incomplete GitHub code-search indexing, not missing implementation.
- No code change was warranted. Browser completion, reload persistence and visible counter updates remain NOT TESTED.
- Next: complete the core-lesson writer inventory across all 144 pages, then run focused runtime tests.


## PROG-03 — core lesson completion writer inventory — 9 December 2026

- Completed direct source inspection of all 144 core lesson pages: A1 25, A2 23, and B1–C2 24 each.
- Every page writes to its matching level-specific core progress key, uses the expected lesson ID, and includes a duplicate-insertion guard. No structural key/ID mismatch was found.
- No code change was warranted. This is a source-level structural inventory, not validation of every pedagogical completion condition or browser storage behavior.
- Next: inspect the actual completion gates across all 144 lessons, then perform targeted runtime tests for pass/fail, reload persistence and visible progress counters. Runtime/device QA remains NOT TESTED.


## PROG-04 — core lesson completion gate audit — 9 December 2026

- Inspected quiz counts and actual score gates across all 144 core lessons.
- A1 uses differentiated early checks and two starter checkpoints (7/10 and 9/12); A2 uses 4/6 in Lessons 01–07, a 9/12 checkpoint in Lesson 08, then 6/8. All B1–C2 lessons use 6/8 on eight questions.
- No contradiction between the inspected score gates and their completion writers was confirmed; no code change was warranted.
- Practical speaking/writing prompts are learner practice guidance, not automatically assessed by the quiz completion handlers.
- This is source-level inspection only. Pedagogical review of question quality and browser/device pass/fail, reload-persistence and progress-counter testing remain pending. Runtime QA remains NOT TESTED.
- Next: inspect any specific gate/content anomalies only if evidence warrants; otherwise move to focused runtime QA planning without repeating the completed 144-page inventory.


## PROG-05 — focused runtime QA preparation — 9 December 2026

- Prepared a consolidated runtime test matrix after PROG-01–04, reusing the 28 November QA evidence rather than repeating completed source inventories.
- Coverage: quiz fail/pass gates (including A1/A2 differentiated checkpoints), six-level progress writes, reload persistence, duplicate protection, preservation of existing learner data/language preference, closing activities, Android navigation/counters, and PWA offline/update behavior.
- Representative coverage includes A1/A2 Lesson 01 and Lesson 08 checkpoints, one ordinary lesson in B1–C2, and one closing activity per level. This is targeted runtime testing, not a replacement for the completed 144-page source audits.
- A2's previously recorded missing core-progress counter and B2's combined counter presentation remain separate UI findings; neither should be reported as a passed counter test.
- No application source changed. PROG-R1–R8 remain **NOT TESTED**; no new browser/device results are claimed. Tests should be run together in a dedicated test profile/session without clearing or overwriting real learner progress.
- Next: continue with evidence-backed source repairs only where a verified defect remains; defer the consolidated Android/browser/offline QA session until it can be run properly.


## PROG-06 — A2 core progress display re-verification — 9 December 2026

- Re-fetched current `a2/index.html` from `main`. The previously reported missing core counter (BASE-6-04 in the 29 November baseline) is no longer present as a source gap: the page now displays `progressText` / `progressBar` and reads `ss-a2-done` with unique lesson-ID counting capped at 23. Closing activity progress remains separate under `ss-a2-end-done`.
- Classified BASE-6-04 as a historical baseline finding superseded by current source; no duplicate repair was made. Browser rendering, live counter updates and reload persistence remain NOT TESTED.
- Next: review B2's combined 28-activity counter as a presentation consistency decision; do not change it without a demonstrated counting defect or approved UX requirement.


## PROG-07 — B2 combined progress counter review — 9 December 2026

- Re-fetched current `b2/index.html` and inspected one representative core writer plus all four B2 closing activity pages.
- B2 intentionally combines 24 core lessons (`ss-b2-done`) and four closing activities (`ss-b2-end-done`) into one `of 28 activities` counter and matching progress bar.
- Closing activities use the established semantic IDs `review`, `project`, `assessment` and `readiness`. The inspected core and closing writers use the correct keys and duplicate-entry guards.
- No counting mismatch was demonstrated; this is a presentation difference from levels with separate core/closing displays. No application code change was made.
- Source wiring and representative writer paths: **PASS**. Browser-visible updates, completion interaction, reload persistence and Android layout: **NOT TESTED**. No live deployment claim is made.


## PROG-08 — C1 progress display review — 9 December 2026

- Re-fetched current `c1/index.html`, representative core Lesson 24 and all four C1 closing activity pages.
- C1 correctly presents separate core and closing counters: `ss-c1-done` capped at 24 and `ss-c1-end-done` capped at 4. Their progress bars use the same respective capped values.
- Core Lesson 24 writes `lesson-24` to the core key. Closing Modules 25–28 write matching `module-25` through `module-28` IDs to the closing key; all inspected writers include duplicate-entry guards.
- No source-level key/ID or total mismatch was found. No application code change was made.
- Source wiring and representative writers: **PASS**. Browser-visible updates, interaction, reload persistence and Android layout: **NOT TESTED**. No live deployment claim is made.


## PROG-09 — C2 progress display review — 9 December 2026

- Re-fetched current `c2/index.html`, core Lesson 24 and all four C2 closing activity pages.
- C2 has separate core and closing counters: `ss-c2-done` capped at 24 and `ss-c2-end-done` capped at 4. Both text and progress-bar calculations use the corresponding denominator.
- Core Lesson 24 writes `lesson-24` to the core key. Closing Modules 25–28 write matching module IDs to the closing key, with duplicate-entry guards.
- No source-level counter/key/ID mismatch was found. No application code change was made.
- Source wiring and representative writers: **PASS**. Browser-visible updates, interaction, reload persistence and Android layout: **NOT TESTED**. No live deployment claim is made.


## PROG-10 — six-level consolidated progress comparison — 9 December 2026

- Compared current A1–C2 index totals, core/closing storage keys, counter presentation and calculation patterns against the completed writer inventories.
- Core totals: A1 25, A2 23, B1–C2 24 each. Every level has four closing activities and separate core/closing storage keys.
- B2 intentionally combines the two sets into one 28-activity counter; its closing IDs are semantic (`review`, `project`, `assessment`, `readiness`). No key mismatch found.
- Found one presentation inconsistency: A1/A2 showed closing completion text without a visual progress bar, while B1/C1/C2 showed both. Added matching closing bars to A1 and A2 using existing styling and the four-activity denominator. No storage or curriculum changes.
- Source comparison and edit structure: **PASS**. Browser rendering, live completion updates, persistence, Android layout and offline behavior: **NOT TESTED**. No live deployment claim is made.


## PROG-11 — progress storage input resilience — 9 December 2026

- Hardened progress readers in all six course indexes against malformed JSON and non-array values using a non-destructive safe reader; invalid saved values display as empty progress and are not rewritten.
- Core and closing progress counts now deduplicate and accept only IDs valid for that level. B2's combined counter is bounded to 24 core + 4 closing activities, preventing totals above 28.
- Existing valid storage keys and IDs are preserved; no progress reset or migration. Lesson-page writers were not changed.
- Source verification after re-fetch: **PASS**. Browser tests with corrupted storage, completion/reload persistence and Android rendering: **NOT TESTED**. No live deployment claim is made.


## PROG-12 — lesson-page completion writer resilience audit — 9 December 2026

- Reviewed representative core completion handlers across A1–C2, including differentiated A1/A2 checkpoints and final core lessons; cross-checked against earlier exhaustive inventories of all 144 core lesson pages and 24 closing activity pages.
- Core handlers sampled across all six levels directly parse localStorage and assume an array. Malformed JSON can throw during successful quiz submission; valid non-array JSON can fail on .includes() / .push().
- Closing checkpoint handling is inconsistent: some sampled flows use try/catch, while others still parse directly or do not validate the array shape.
- Existing progress keys, IDs, duplicate guards and quiz thresholds are not implicated. Shared a1/app-shell.js currently has no progress-save helper.
- No app code changed in this audit. Next: PROG-13 should add a shared, non-destructive completion-save path and migrate writers without resetting valid progress. Invalid stored data must not be silently replaced with an empty array or shown as saved when it was not.
- Source audit: PASS. Malformed-storage runtime behavior, completion interaction, reload persistence and Android rendering: NOT TESTED. No live deployment claim is made.


## PROG-13 — shared non-destructive completion save — 9 December 2026

- Added shared window.ssSaveProgress(key, id) in a1/app-shell.js. It accepts absent storage as a new empty array, validates existing JSON as an array, preserves entries, prevents duplicates, catches write errors and returns true only after a successful write.
- Malformed/non-array values and write failures are not overwritten; helper returns false and alerts the learner that existing data was left unchanged.
- Migrated all 144 core lesson pages across A1–C2 and all 24 closing activity pages (review/project/assessment/readiness across six levels) to the shared helper. Existing keys, IDs, score gates and curriculum remain unchanged; B2 semantic closing IDs are preserved.
- Corrected A1/A2 project pages to use canonical ss-a1-end-done and ss-a2-end-done keys; removed their obsolete direct completion-progress reads.
- Representative pages and helper were re-fetched and source-checked. Full residual-writer scan and runtime/browser/device tests remain pending. No live deployment claim is made.
- Next: PROG-14 residual completion-writer scan, then targeted runtime validation and consolidated Android/PWA QA.


## 9 December 2026 — current Phase 6 continuation

The latest repository head is `2ca1d262e6bc424b44574243933d1d54b18e9bd3`. The current recursive Git tree has 220 file blobs (229 total entries including nine directories). Level inventory remains A1 25, A2 23, B1–C2 24 core lesson files each, plus four separate closing modules per level. A1's eight additional level HTML pages and other levels' index pages are not core lessons. The A2 23-file versus 24-outcome mapping remains unresolved; do not create or renumber a lesson without mapping evidence.

The Spain Offices positive-path completion fix has now been verified on the deployed site: 6/6 quiz, completion indicator visible after submission and reload, and the A1 index reports Public offices as completed on this device. Pages workflow run 1403 passed for the application fix; documentation commit `2ca1d26` passed run 1404. This does not close programme-wide QA.

**Current next task:** continue Phase 6.0 source inventory for all six level indexes, previous/next routes, progress keys/denominators and quiz schemas. Browser tests for malformed/non-array/write-failure storage, narrow mobile layout, accessibility, TTS and offline/PWA remain pending. See `docs/PHASE6-BASELINE-INVENTORY.md` and `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md` for exact evidence and status.


### Phase 6 source cross-check — 9 December 2026

All six current level indexes were fetched and compared with the current repository tree. Core/closing link counts are A1 25+4, A2 23+4, B1–C2 24+4 each. All local HTML targets extracted from these six indexes resolve. All six indexes use their level-specific core and closing progress keys. A2's core progress counter is present now; the older baseline note that it was absent is superseded. Previous/next route graph and quiz inventory are the next source tasks; runtime/device gates remain open. See the latest Phase 6 baseline and master repair tracker entries.


### Phase 6 previous/next navigation repair — 9 December 2026

All 144 numbered core lesson pages were source-audited for sequential previous/next navigation. Eleven missing next links were found and repaired: C1 lessons 04, 08, 12, 16, 20–23; C2 lessons 04, 08, 12. Existing index, pathway, overview and review links were preserved. Source repair is applied; browser click-through after deployment remains pending. See `docs/PHASE6-BASELINE-INVENTORY.md` and `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md` for evidence.


### Phase 6 core quiz inventory — 9 December 2026

All 144 numbered core lessons were source-audited for quiz question count, configured pass threshold, level progress key and shared save-helper usage. A1/A2 have documented early checkpoint variants; B1–C2 consistently use 8 questions with a 6/8 threshold. A1 feedback on lessons 01, 03–07 and 09 was corrected so the 4/6 passing score is not described as a failed/retry result. The shared helper already gives visible alerts for save failures. Answer-key semantic review and browser quiz interaction remain pending. See the Phase 6 baseline and master repair tracker.


### Quiz answer-index validation — 9 December 2026

All 144 core lesson question arrays were structurally checked: parsed item counts matched array lengths and every correct-answer index was within its question's option range. No structural index defect was found. This does not prove semantic answer correctness or browser behavior; those remain pending. Detailed evidence is in the Phase 6 baseline and master repair tracker.


### A1/A2 lesson-count decision — 9 December 2026

A1's 25 pages include internal review lessons 08 and 19; the approved 24 core outcomes are mapped many-to-many and a few outcomes remain partial. A2 has 23 pages but documented mapping across all 24 core outcomes; no 24th page is needed just to match the count. Both levels have four separate end-of-level activities. Do not renumber or remove pages; preserve existing URLs and progress keys. See `docs/CURRICULUM-TRACKER.md` for exact mappings and gaps.


### A1 communication outcome enrichment — 9 December 2026

Strengthened A1 modules 22–24 inside existing pages: A1-15 now practises a simple day/time/place arrangement; A1-23 includes help and clarification phrases; A1-18 connects routine and neighbourhood description in a short model. No lesson was added or renumbered. Structural source checks passed; Spanish expert and live browser/TTS checks remain pending. See `docs/CURRICULUM-TRACKER.md`.


### Phase 6 answer-index validation — 9 December 2026

Structural quiz validation now covers all 144 core lesson files and both question schemas. Parsed question totals match each page's declared array count; every question has at least two options and each correct-answer index is in range. No structural mismatches were found. This does not verify semantic correctness or runtime behavior; content review and browser testing remain open. Details are recorded in the Phase 6 baseline and master repair tracker.


**Navigation follow-up:** After Pages workflow #1458 passed, all 11 repaired C1/C2 lesson pages were re-fetched and their expected next hrefs confirmed (11/11). Browser click-through on the live site is still pending.


### Phase 6 navigation checkpoint — 9 December 2026

Static navigation review covered all 144 core lesson pages. Previous/next lesson paths follow the expected adjacent lesson sequence; course-entry and review transitions were checked, and all six level review targets exist in the repository. A1 shared quiz shell source was also checked for answer shuffling, retry handling and safe-save behavior. Runtime link traversal, mobile, keyboard/accessibility and B1–C2 quiz interaction remain open. See the Phase 6 baseline and master repair tracker.


### Phase 6 answer-option length baseline — 9 December 2026

Completed a source scan of all 1,131 numbered core quiz questions. The correct option is uniquely longest in A1 30.2%, A2 40.8%, B1 50.0%, B2 49.5%, C1 69.8% and C2 86.5% (overall 54.7%). The shared app shell randomises answer positions, but length cues remain. QA-011 is measured, not fixed; next is item-level review, prioritising C2/C1 while preserving natural Spanish and plausible distractors. Earlier reviewer rates remain recorded because B2 differs materially and needs methodology reconciliation.


### QA-011 pilot update — C2 Lesson 03

Applied a controlled source-level distractor rewrite to all eight questions in C2 Lesson 03. Answer keys, prompts, explanations and progress behavior are unchanged; static recheck retained all eight questions and reduced uniquely-longest correct answers from 8/8 to 0/8. This is a pilot only. QA-011 remains open across the remaining 1,123 core quiz items; browser and expert Spanish review are pending.


### QA-011 C2 distractor repair batch 1 — 9 December 2026

Six C2 lessons (03, 05, 06, 07, 09 and 11) received targeted distractor wording improvements across 48 quiz items. Static recheck: all 48 items remain, answer indexes are valid, and uniquely-longest correct answers fell from 47/48 to 0/48. Prompts, keys and explanations remain unchanged. Estimated post-batch source rates: C2 62.0%, all levels 50.6%. QA-011 remains open; next priority is C2 follow-on/C1 item review. Runtime and qualified Spanish review remain pending.


### QA-011 C2 distractor repair batch 2 — 9 December 2026

Eight additional C2 lessons (12, 13, 14, 15, 16, 18, 19 and 20) were repaired, bringing the pilot to 14 lessons / 112 questions. Static recheck confirms 112/112 records and valid answer indexes, with 0/112 uniquely-longest correct options (107/112 before repair). Estimated remaining rate: C2 30.7%, all levels 45.3%, derived from the initial baseline minus documented repairs. QA-011 remains open; ten C2 lessons and all other levels still need item-level review. Runtime and expert Spanish QA remain pending.


---

## Latest product UX work — homepage first-visit refresh (11 December 2026)

The owner set the immediate priority: fix the real learner-facing homepage so a new visitor can understand the platform, choose a level, begin learning and discover practice without being overwhelmed.

**Committed source changes:** `index.html`, `app.js`, `styles.css`, `sw.js`.

- Removed internal QA/developer wording from public course cards.
- Replaced the long uneven selected-lesson directory with one compact six-level A1–C2 directory linking to each full level hub.
- Made the beginner A1 CTA and practice CTA explicit.
- Added a short Learn → Practice → Check & continue explanation.
- Surfaced the four existing A1 practice modes (Flashcards, Matching, Listening, Sentence Building).
- Reorganised Spain Life and Word Explorer entry cards.
- Expanded homepage language copy across Roman Urdu, Urdu and English and made daily word meanings switch with the selected language.
- Kept existing homepage localStorage keys and es-ES browser speech; changed mobile navigation to the full course directory.
- Added responsive card styling and visible focus states; incremented service-worker cache to v109.

**Source verification:** all six level routes are linked; internal QA notes are absent; 89 translation keys are mapped; homepage HTML nesting and CSS brace balance pass source scans. No lesson URLs or level progress keys were changed.

**Not yet verified:** GitHub Pages deployment/live rendering, actual Android layout, language-dialog interaction, TTS playback and offline cache behavior. Do not describe the homepage as live-fixed until the deployed page is inspected. Next work should prioritise live homepage verification, then continue targeted verification of existing progress, audio, practice and language support.


**Follow-up enhancement in the same homepage batch:** A conditional **Continue learning** card now appears only when an existing core-lesson progress key contains a recognised completed lesson. It reads (without writing or migrating) the existing `ss-a1-done` through `ss-c2-done` arrays, selects the highest level with saved progress, and links to the lesson after the highest-numbered completed lesson (or the first incomplete lesson if the core sequence is already complete). First-time visitors with no saved lesson progress do not see the card. End-of-level keys and all learner data remain untouched. All six key names were cross-checked against their level index pages. Homepage language mapping now covers 91 labelled strings including this resume card.


**Continue-learning verification update:** Confirmed all six existing core progress keys against the six level index pages. A synthetic, read-only storage simulation passed four cases: no saved lesson progress keeps the card hidden; partial A1 progress links to the next lesson; a fully completed A1 core sequence links to the A1 course hub; and progress in both A1 and B1 selects the higher B1 pathway. The resume helper does not write to or migrate localStorage. This is a logic-level simulation, not browser/device QA.
---

## Independent UX audit repair track — 12 December 2026

The owner supplied the complete 18-section **Spanish Seekho UX/UI and functional audit** (12 December 2026). It covers homepage UX, first-time and returning learner journeys, language support, mobile/accessibility, technical reliability and 24 prioritized findings (SS-01–SS-24). Its limitations are retained: local Chromium simulation only; no live Pages, physical Android, audible TTS, screen reader, PWA-install or real-learner sign-off.

A controlled repair branch, `fix/word-explorer-syntax-2026-12-12`, is being used so `main` remains untouched until review/merge.

- **SS-01:** repaired the `escapeHTML()` entity map in `tools/word-explorer.js`. JavaScript parse validation passed with `new Function()`. External dictionary services and browser runtime remain untested.
- **SS-02:** homepage Practice Studio cards are now direct semantic links for Flashcards, Matching, Listening and Sentence Building. `a1/practice.html` opens the requested activity from its URL fragment; shared CSS adds link hover/focus affordances. Cache version is now v123 after the quiz, speech-handler, pronunciation, A1 learning-loop, Practice Studio feedback and Roman Urdu Lesson 1 pilot batches.

The source changes are not a deployment claim. Browser interaction, cache update, live Pages and Android verification remain separate gates. **SS-03:** all six level indexes now read their existing `ss-{level}-done` key and visually mark completed core lessons plus the first unfinished next lesson. The existing keys, routes and progress denominators are unchanged. Static parsing and source consistency checks passed for all six indexes. A synthetic DOM/localStorage simulation passed across all six levels (completed Lessons 01 and 07; next Lesson 02). Real browser rendering and live deployment remain pending.
**SS-02/SS-03 changed files:** `index.html`, `a1/practice.html`, `styles.css`, `a1/course.css`, `a1/index.html`, `a2/index.html`, `b1/index.html`, `b2/index.html`, `c1/index.html`, `c2/index.html`, `sw.js`, plus this handoff and the master repair tracker/roadmap.

**Current verification boundary:** source-level checks passed. No claim is made that the branch is merged, deployed to GitHub Pages, or tested on a real Android device.
**SS-08:** the homepage quick quiz now shuffles options, highlights correct and wrong answers, and offers a translated retry action. Existing `quiz1` completion persistence remains unchanged. JavaScript syntax and a synthetic interaction test passed; real-browser visual QA and live verification remain pending.
**SS-17:** removed the duplicate local speech listeners from A1 Lessons 01–11. The shared `a1/app-shell.js` now handles each `[data-say]` click once. All 11 lesson scripts parse and retain their speech controls; audible Android TTS remains unverified.
**SS-06 (partial):** followed the existing pronunciation notation policy. Corrected homepage Hola/Gracias Urdu aids, explained the approximate Castilian /θ/ sound, corrected the stress in `propietario`, and replaced unqualified `ث` in selected A1/A2 pronunciation aids with `تھ`. Source syntax checks passed. Full pronunciation inventory, fluent-speaker review and audible device testing remain open.
**SS-05 (first slice):** A1 index now prioritises Lesson 1; Lesson 1 links to `practice.html#lesson-01`; the practice page scopes all four activities to eight mapped Lesson 1 phrases and two sentence patterns. The unfiltered full deck remains available. Static checks passed; remaining A1 lesson mappings, browser/offline and live verification are pending.
**SS-07 (partial):** Flashcards now have audio; Listening now reports score and missed words with retry; Sentence Building no longer treats an empty answer as wrong and now reports a round summary with missed prompts. Source syntax checks passed. Full round interaction, audio and device QA remain pending.
**SS-04 (pilot):** A1 Lesson 1 headings, instructions and quiz are now Roman Urdu-first while keeping Spanish examples and English glosses. Existing quiz answers/progress behavior is preserved. A1 Lessons 02–25 and then A2 remain to be reviewed; this is not whole-site translation.
**SS-09:** shared lesson shell records the most recently opened core lesson in `ss-last-lesson`; homepage Continue reopens it when unfinished, otherwise selects the next unfinished lesson in that level, with the previous progress scan as fallback. The Continue message names the level and lesson in all three homepage languages. Source implementation is on the repair branch; verification and live/device checks remain pending.
**SS-10:** added a homepage Progress view with six level summaries, completed/total counts, progress bars, next-lesson links, known-word count and Quick Check status. Homepage and shared course navigation now point to the Progress view. Existing storage keys are read without mutation. Source verification pending; no deployment/live-device claim.
**SS-10 verification:** `app.js` and `a1/app-shell.js` parse. Synthetic progress rendering confirmed six level cards, correct next-lesson links for seeded A1/B2 progress, deduplicated known-word count and homepage Quick Check status. Cache v125. Browser/mobile/live verification remains pending.

**SS-11:** shared mobile navigation now clearly labels the A1 practice destination as “Practice · A1” on A2–C2 pages, with the Urdu equivalent. A1 label and route remain unchanged. Source syntax verified; physical-device and live verification pending.

**SS-20:** Matching mode now uses the shared learner-facing name “Matching · Jor milayein” with a Roman Urdu instruction. Existing activity ID and behavior are unchanged; source check passed, browser/live verification pending.

**SS-12:** Word Explorer header and footer now use the existing horizontal logo image instead of clipped text spans. CSS gives the image a visible size; the asset was already cached offline. Source check passed; visual/device/live verification pending.

**SS-13:** homepage now rotates a five-word selection daily from a ten-word local pool; the featured word is tappable and uses the existing es-ES browser speech helper. No paid API or new storage key. `app.js` syntax and date-selection simulation passed (ten local words; five unique words selected; selection changes by day). Real audio and device/live verification remain open.

**SS-14:** added desktop/tablet Home, Learn, Practice and Progress links to the homepage and shared course/lesson header; the existing language control completes the five navigation actions. Mobile bottom navigation remains unchanged. Homepage and shared-shell syntax passed; synthetic route checks passed for A1 and A2 practice/Progress links. Tablet visual and live verification pending.

**SS-15:** shared styles now use darker secondary text, larger selected small labels, and 44px minimum targets for language/audio/search/back/text controls (54px bottom-nav items). This is targeted, not a formal WCAG sign-off; screenshot, contrast and device QA remain pending.

**SS-16:** corrected B2 index status copy: it now accurately says the listed 24 core lessons and four closing activities are available while live/browser QA remains pending; the non-accredited qualification disclosure remains. B1's plain-language QA caveat is retained; C1/C2 no longer show internal QA badges. Source check passed; live verification pending.

**SS-22:** constrained the B2 assessment's four `.task-list` dropdowns to the available width, with a 14 px narrow-phone style. Source selector/markup check passed; actual 360 px viewport and device verification pending.

**SS-18:** shared shell now adds a sticky three-step Learn/Listen/Quiz anchor bar to core lessons across A1–C2. It links to existing content sections, reusing audio and quiz elements without removing content or changing progress. Shared-shell syntax and six-level route/label simulations passed; six representative Lesson 01 pages have distinct step destinations. Mobile/scroll/live verification remains open.

**SS-04/SS-05 next slice:** A1 Lesson 02 now has a Roman Urdu-first content pass and a direct lesson-specific practice link. Flashcards, Matching and Listening use eight Lesson 02 examples with Roman Urdu/Urdu meanings; Sentence Building is disabled because the lesson focuses on pronunciation rather than sentence production. Existing lesson quiz and progress keys remain unchanged. Lesson/practice scripts parse; synthetic tests confirm eight unique cards for Lessons 01 and 02, localized meanings and no duplicate Lesson 01 entries. Real browser/audio/mobile/live checks remain pending.

**SS-07 follow-up:** Matching now announces correct/wrong attempts in a live region, shows ✓/✗ text in addition to colour, and localizes feedback in Roman Urdu, Urdu and English. The six-pair round and scoring are unchanged. Practice-page scripts parse; synthetic six-pair interaction confirmed wrong/correct feedback, score progression and final round summary. Physical touch and live verification remain pending.

**SS-04/SS-05 next slice:** A1 Lesson 03 now has Roman Urdu-first headings/quiz and a direct practice link. Eight lesson-specific number/time/date items carry Roman Urdu/Urdu meanings; three sentence patterns support Sentence Building. Existing quiz and progress schema are unchanged. Lesson/practice scripts parse; synthetic checks confirm eight unique lesson cards with both Urdu/Roman Urdu meanings and three sentence patterns. Browser/audio/mobile/live checks remain pending.

**SS-04/SS-05 next slice:** A1 Lesson 04 now has Roman Urdu-first headings/quiz and a direct practice link. Eight family/nationality/introduction cards have Roman Urdu/Urdu meanings; three sentence patterns support Sentence Building. Existing quiz and progress schema remain unchanged. Lesson/practice scripts parse; synthetic checks confirm eight unique cards with Roman Urdu/Urdu meanings and three sentence patterns. Browser/audio/mobile/live checks remain pending.

**SS-04/SS-05 next slice:** A1 Lesson 05 now has Roman Urdu-first headings/quiz and a direct practice link. Eight room/object/location cards have Roman Urdu/Urdu meanings; three location sentence patterns support Sentence Building. Existing quiz and progress schema remain unchanged. Lesson/practice scripts parse; synthetic checks confirm eight unique cards with Roman Urdu/Urdu meanings and three sentence patterns. Browser/audio/mobile/live checks remain pending.

**SS-04/SS-05 next slice:** A1 Lesson 06 now has Roman Urdu-first headings/quiz and a direct practice link. Eight food/order/shop cards have Roman Urdu/Urdu meanings; three café/shopping sentence patterns support Sentence Building. Existing quiz and progress schema remain unchanged. Lesson/practice scripts parse; synthetic checks confirm eight unique cards with Roman Urdu/Urdu meanings and three sentence patterns. Browser/audio/mobile/live checks remain pending.

**SS-05 practice expansion:** Lesson 05 already had Roman Urdu-first content and a direct practice link. Its lesson-specific deck now expands to 19 unique cards with Roman Urdu/Urdu meanings and Sentence Building expands to seven patterns. Quiz/progress logic is unchanged. Lesson/practice scripts parse; synthetic checks confirm 14 unique localized cards, seven sentence patterns, direct practice link and unchanged quiz/progress rules. Browser/audio/mobile/live checks remain pending.

**A1 practice update:** Lesson 05 now has 19 lesson-specific cards and 7 sentence patterns; Lesson 06 now has 20 cards and 7 patterns. Both lessons were already Roman Urdu-first with direct practice links. Source syntax and synthetic deck checks are being recorded; live browser/audio/mobile verification remains pending.

**A1 Lesson 07:** Roman Urdu headings/quiz/navigation and lesson-specific practice link added. Fourteen cards and seven Sentence Building patterns cover ser, estar, tener, ir, querer and daily routines. Existing quiz/progress behavior unchanged. Syntax and synthetic tests pending.

**A1 Lesson 08 checkpoint:** Roman Urdu-first review/checkpoint interface and direct recap-practice link added. Twelve localized recap cards and six sentence patterns cover the starter pathway. Ten-question quiz, 7/10 pass threshold and beginner milestone disclaimer are unchanged. Syntax/synthetic checks pending.


**A1 consolidated QA:** Lessons 01–08 all declare Roman Urdu as the document language, have matching direct practice links, and pass inline-script syntax checks. The shared practice page parses; 97 unique lesson-scoped cards all have Roman Urdu/Urdu meanings, plus 35 sentence patterns (Lesson 02 intentionally has none). Physical mobile, audio, offline and live-site tests remain outstanding.

**SS-04 A1 landing page:** Main heading, progress labels, lesson directory and section headings now use simple Roman Urdu. Lesson 1 remains the primary action and all links/progress keys are preserved. Static checks pending.

A1 course directory labels now use Roman Urdu-first wording for lessons, progress, and completion status; Lesson 1 remains primary.

**Practice Studio update:** Roman Urdu-first mode labels and instructions; localized Listening and Sentence Building feedback/summaries; sentence hints include Roman Urdu/Urdu support; practice controls have larger touch targets. Existing storage keys and lesson filters preserved. Practice inline scripts parse; Roman Urdu labels and localized feedback are present; existing lesson filters/storage keys remain unchanged. Physical touch/audio/live checks remain pending.
