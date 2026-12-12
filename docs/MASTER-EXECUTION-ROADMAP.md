# Spanish Seekho — Master Execution Roadmap

**Roadmap version:** 1.0  
**Prepared:** 29 November 2026  
**Current stage:** Phases 1–5 complete; Phase 6 repair execution started (3 December 2026); existing source inventory is being reused, not repeated  
**Repository:** https://github.com/AliShah1029384756/Spanish-Seekho  
**Primary planning register:** `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md`  
**Curriculum authority:** `docs/CURRICULUM-MASTER-PLAN.md`  
**Product/engineering authority:** `docs/PROJECT-SPECIFICATION.md`, `AGENTS.md`

> **Purpose:** This document is the end-to-end execution plan for taking Spanish Seekho from the completed audit/planning work into controlled repairs, verification and release. It defines ten programme phases. Phases 1–5 are the completed analysis/planning foundation; Phases 6–10 are execution phases and remain pending until their gates are evidenced. A phase is not complete merely because its tasks have been attempted.

---

## 1. Programme objective

Improve the existing A1–C2 Spanish Seekho platform so that it is more accurate, coherent, pedagogically effective and technically reliable while preserving its existing strengths and learner data.

The project is **not** a full rewrite. Work must be evidence-led, minimal, incremental and reversible.

### Non-negotiable product principles

- Free core learning; no paid APIs, mandatory accounts or unnecessary dependencies.
- Mobile-first, especially Android browser use.
- Roman Urdu remains the default teaching language where currently supported; Urdu-script and English support must be described truthfully according to actual page coverage.
- Teach contemporary standard Spanish from Spain (Castilian), while explaining regional variation accurately.
- Keep the existing static HTML/CSS/vanilla-JS architecture unless a separately justified and approved change is necessary.
- Preserve lesson routes, IDs, local progress, open access, language preference, quizzes and service-worker/offline behavior.
- Never claim CEFR certification, full level completion, translation coverage, audio quality, offline capability or successful deployment without evidence.
- Every meaningful source batch must be validated, documented, committed, deployed when approved, and checked on the live site. Deployment is not deferred to the very end.

---

## 2. Ten-phase programme map

| Phase | Name | Main purpose | Status |
|---|---|---|---|
| 1 | Individual level curriculum audits | Review A1–C2 lesson content, grammar, vocabulary, quizzes and level structure. | Complete — audit records retained |
| 2 | Cross-topic and level review | Consolidate individual level observations and inspect curriculum coverage. | Complete — audit records retained |
| 3 | Content, language and assessment audit consolidation | Retain detailed findings on accuracy, Spain usage, pronunciation, quizzes and pedagogy. | Complete — see master audit |
| 4 | Cross-level curriculum analysis | Analyse A1–C2 as one connected progression and document cross-level risks. | Complete — Phase 4 report |
| 5 | Master implementation & repair tracker | Consolidate findings, IDs, severity, dependencies, batches, preservation and verification criteria. | Complete — tracker created and fetched back |
| 6 | Baseline, critical corrections and structural consistency | Freeze current reality; verify outstanding release gates; correct evidenced factual, index, count and status inconsistencies. | In progress — Phase 6.0 source inventory captured; runtime/deployment checks pending |
| 7 | Grammar prerequisites and CEFR progression | Repair teach-before-use gaps and make progression coherent across adjacent levels. | Pending |
| 8 | Quiz, assessment and productive-skill quality | Improve question validity, distractors, answer-key integrity, feedback, rubrics and skill assessment. | Pending |
| 9 | Multilingual support, pronunciation, Spain content and learning experience | Improve Roman Urdu/Urdu/English consistency, Spain-specific naturalness, deliberate repetition and task variety. | Pending |
| 10 | Programme-wide regression, release and final verification | Verify all routes, progress, language, mobile/accessibility, TTS, offline/PWA and live deployment; close remaining issues. | Pending |

**Phase numbering note:** This is the agreed programme roadmap, not a claim that Phases 1–5 were five identical technical sprints. The first five are audit and planning stages; the remaining five are controlled execution and release stages.



## 2A. Parallel product-experience track — UX & Visual Design

The owner approved a separate pre-release UX track on 29 November 2026: **Modern + Friendly**, with **visual design as the first priority**. Spanish Seekho must feel like a coherent, app-like Spanish-learning platform, not merely a collection of web pages. The first-visit experience should make the product purpose, starting level, learning action, lesson flow and progress understandable without verbal coaching.

This is proactive design work while the product is still under development. Do not describe it as validated feedback from the final launched user population. The detailed scope, UX-0 to UX-5 workstreams, acceptance criteria and preservation rules are in [UX-VISUAL-DESIGN-PLAN.md](UX-VISUAL-DESIGN-PLAN.md).

The UX track runs **in parallel** with, and does not renumber or replace, the agreed ten-phase curriculum/engineering roadmap. Continue the current Phase 6 checkpoint; coordinate UX findings with the relevant structural, learning-experience and final regression work. Use the same batch rule: audit, fix, test, document, commit, deploy and verify before moving to the next batch.

---

## 3. Phase 6 — Baseline, critical corrections and structural consistency

**Purpose:** Establish a reliable current-state baseline before changing content. Resolve verified high-impact factual and structural mismatches with minimal edits.

### Work sequence

**6.0 — Baseline inventory and evidence freeze (Tracker Batch 0)**

Interim source evidence, including the six-level progress-display comparison and GitHub Pages deployment-job evidence, is recorded in [PHASE6-BASELINE-INVENTORY.md](PHASE6-BASELINE-INVENTORY.md). Phase 6.0 remains open: full route/quiz inventory, browser/device persistence, rendered live-site, TTS and offline checks remain outstanding.

- Enumerate actual files for A1, A2, B1, B2, C1 and C2, including core lessons and separate closing modules.
- Compare lesson files against level indexes, homepage directory, README, curriculum master plan, progress denominators and service-worker precache.
- Capture current lesson routes, previous/next links, quiz identifiers/schema, localStorage keys, progress behavior and relevant DOM IDs.
- Record actual source and current live deployment state separately.
- Capture the initial browser/device test matrix and any unavailable test capability.
- Reconcile conflicting or stale documentation before treating counts as canonical.

**Known baseline discrepancies to re-check against the current source:**
- A2 index and homepage say 20 lessons while the index links and README describe 23 core lessons plus four closing activities.
- C2 index shows 24 core lessons and four closing modules, but a residual status sentence still says Units 01–03 / Lessons 01–12 are available.
- A1 has 25 existing core lesson files in the documented snapshot plus separate closing modules; preserve the existing routes and reconcile how Lesson 25 maps to the approved 24-outcome plan.
- B1, B2, C1 and C2 have documented source-complete 24-core-plus-four-closing pathways, but their release/runtime QA is not thereby complete.
- Homepage, level indexes, README, service-worker and handoff must agree with verified repository inventory, not with stale text.

**6.1 — Critical factual and practical-content fixes (Tracker Batch 1)**

- Correct confirmed A1 L15 weekday/translation/TTS mismatch.
- Correct confirmed A1 L22 adjective plural-rule overgeneralization.
- Verify Spain-specific transport and office terminology before editing.
- Treat housing/legal guidance as a special review item requiring current authoritative sources and qualified review; do not invent legal advice.
- Check pronunciation approximations only after a shared notation policy has been agreed.

**6.2 — Indexing, labels and documentation consistency (Tracker Batch 2)**

- Align homepage/index/README counts and availability statements with actual routes.
- Separate core lessons from closing modules in labels and progress indicators.
- Remove stale “coming soon”, partial-availability or internal planning labels only when confirmed.
- Clarify A2 review/checkpoint sequence and avoid misleading “final” labels before later content.
- Keep existing filenames, routes, lesson IDs and progress keys intact.

### Phase 6 deliverables

- Current-state inventory and route map.
- Source-vs-live baseline and outstanding QA list.
- LocalStorage/progress-key preservation map.
- Quiz-bank inventory baseline.
- Reconciled level counts/status matrix.
- Minimal source fixes with tests and evidence.
- Updated handoff and roadmap.

### Phase 6 exit gate

- [ ] Six-level inventory and closing-module inventory verified.
- [ ] Count discrepancies reconciled across source documents and UI.
- [ ] Every changed factual claim has evidence and review notes.
- [ ] Existing routes, IDs and progress keys preserved.
- [ ] Relevant static and browser checks pass.
- [ ] Approved source changes committed and deployment status checked.
- [ ] Affected live routes checked; untested limitations explicitly recorded.

---

## 4. Phase 7 — Grammar prerequisites and CEFR progression

**Purpose:** Ensure learners are not expected to produce or pass tests on grammar that has not been introduced or adequately scaffolded.

### Work sequence (Tracker Batch 3)

1. Build a concept-to-lesson map for each priority grammar topic: first exposure, explicit teaching, controlled practice, contextual practice, first productive use, quiz assessment and later spiral review.
2. Map A1–A2 demonstratives, possessives, gerund, comparisons, polite-request formulas and imperative coverage.
3. Map B1–B2 subjunctive triggers and forms, stem/spelling changes, perfect/imperfect/pluperfect subjunctive, conditional hypotheses, reported speech and subordinate clauses.
4. Review vosotros, tú and usted forms/register across B1–C2, especially Spain-oriented imperative and subjunctive usage.
5. Inspect C1–C2 grammar functionally; do not infer missing coverage from keyword counts alone.
6. Distinguish deliberate early recognition/exposure from a genuine missing prerequisite.
7. Prefer a concise bridge or clearer signposting over lesson renumbering or broad rewrites.

### Phase 7 deliverables

- Grammar prerequisite map.
- First-use / teach / practice / assessment matrix.
- Prioritised list of confirmed teach-before-test defects.
- Minimal lesson/quiz changes with cross-level regression notes.
- Updated curriculum tracker and handoff.

### Phase 7 exit gate

- [ ] Priority concepts have a documented progression from introduction to productive use.
- [ ] Every affected assessment tests taught or explicitly previewed material at the intended demand.
- [ ] Recognition and independent production expectations are clear.
- [ ] Adjacent-level transitions are reviewed.
- [ ] No lesson IDs/routes/progress keys changed unnecessarily.
- [ ] Source, quiz and live checks for changed pages pass.

---

## 5. Phase 8 — Quiz, assessment and productive-skill quality

**Purpose:** Make assessment fair, meaningful and aligned with actual Spanish communication rather than guessable answer patterns or English grammar labels.

### Work sequence (Tracker Batch 4)

1. Export/inspect the current question bank and reproduce baseline statistics by level.
2. Review correct-option length and position bias; redesign only items where the pattern gives away the answer.
3. Replace invalid or implausible distractors with natural, contextually plausible Spanish.
4. Resolve ambiguous items and valid alternate answers; preserve all existing question IDs where possible.
5. Ensure stems provide enough context for tense, register, meaning and intended answer.
6. Add concise explanations for why the correct answer fits and why important distractors do not.
7. Increase Spanish-primary contextual comprehension, cloze, reformulation, listening and production tasks at appropriate levels.
8. Add level-appropriate speaking/writing/listening rubrics and sample outputs; preserve useful existing rubric models.
9. Keep quiz pass thresholds and completion logic unchanged unless an evidence-backed change is explicitly approved.

### Phase 8 deliverables

- Reproducible before/after quiz-quality report.
- Question-level repair log with original IDs.
- Verified answer-key and scoring checks.
- Productive-skill rubrics and sample tasks.
- Updated tracker and handoff.

### Phase 8 exit gate

- [ ] Every changed question has one defensible intended answer or explicitly supported variants.
- [ ] Distractors are grammatically plausible and contextually wrong for a clear reason.
- [ ] Answer-key indices, explanations, scoring and completion behavior pass tests.
- [ ] Length/position bias is measured before and after; no artificial word-count equalisation.
- [ ] Assessment tasks align with level outcomes and do not claim formal CEFR certification.
- [ ] Mobile interaction and learner progress remain intact.

---

## 6. Phase 9 — Multilingual support, pronunciation, Spain content and learning experience

**Purpose:** Make the learning support consistent and natural for Pakistani learners while strengthening accurate Spain Spanish and preserving meaningful curriculum repetition.

### Work sequence (Tracker Batches 5 and 6)

**9.1 — Roman Urdu, Urdu-script and pronunciation consistency**

- Approve a concise pronunciation notation policy before bulk changes.
- Review /θ/, /s/, b/v, j, ll/y, stress, syllable division and regional variation.
- Align visible Spanish, English meaning, Roman Urdu, Urdu-script pronunciation and `data-say`.
- Audit the actual language-switching scope and clearly label where full translation is or is not available.
- Review Urdu RTL, mixed Spanish/Latin-script direction and readability.
- Review B1/B2 and advanced support coverage without forcing literal phonetic spelling into every advanced explanation.

**9.2 — Spain-specific vocabulary, register and practical communication**

- Verify queue/turn terminology, transport tickets, public services, education, housing and healthcare phrases in their real context.
- Label informal, formal, regional and colloquial expressions.
- Strengthen vosotros and tú/usted progression where appropriate.
- Add everyday Spain expressions selectively, with natural examples and context.
- Use dated authoritative sources for practical/legal information; obtain qualified review for legal claims.

**9.3 — Repetition and learning experience**

- Map repeated grammar/functions and distinguish deliberate spiral review from redundant explanation.
- Vary repeated dialogues and phrases by context and communicative purpose.
- Preserve useful recycling and spaced retrieval.
- Improve task variety at advanced levels without breaking the familiar navigation structure.
- Strengthen listening comprehension and speaking/writing exemplars only where the platform can support them honestly and accessibly.

### Phase 9 deliverables

- Language and pronunciation style guide.
- Per-level language-support coverage matrix.
- Spain vocabulary/register source notes.
- Repetition and task-variety map.
- Updated lesson pages and regression evidence.

### Phase 9 exit gate

- [ ] Roman Urdu/Urdu approximations are consistent and labelled as approximate.
- [ ] TTS text matches the visible Spanish content; playback limitations are documented.
- [ ] Language switching claims match actual coverage.
- [ ] Urdu RTL and mixed-script rendering pass mobile checks.
- [ ] Spain-specific phrases are natural in the stated context and register.
- [ ] Repetition is purposeful and progression remains coherent.
- [ ] No unsupported legal/practical claim remains.

---

## 7. Phase 10 — Programme-wide regression, release and final verification

**Purpose:** Verify that the repaired platform works as an integrated product, not merely as a set of edited source files.

### Work sequence (Tracker Batch 7)

- Run full route/link/index/navigation checks across A1–C2 and all closing modules.
- Run quiz answer-key, validation, scoring and completion checks.
- Verify existing localStorage keys and level-specific progress keys using seeded pre-existing test data.
- Verify Roman Urdu/Urdu/English switching, persistence and RTL/LTR behavior.
- Test Android/mobile responsive layout, touch targets, keyboard focus, semantic labels, contrast and zoom.
- Test representative Spanish TTS controls on a supported browser/device.
- Verify service-worker cache paths, cache version update, stale-cache cleanup and offline revisit.
- Compare the deployed GitHub Pages site against the exact approved source commit.
- Recheck all findings; close only with evidence and leave unresolved items explicitly open.
- Run a final review of project documentation so product status is truthful and consistent.

### Phase 10 deliverables

- Programme-wide regression report.
- Final route, language, progress, quiz and offline QA matrices.
- Remaining limitations and known-issues register.
- Deployment/live verification record for each release batch.
- Updated handoff, roadmap, tracker and project status.

### Phase 10 exit gate

- [ ] All required route and navigation checks pass.
- [ ] No learner progress loss or regression.
- [ ] Quiz and completion flows pass.
- [ ] Mobile, RTL, accessibility and TTS checks are documented.
- [ ] Offline/PWA behavior is verified on a real supported browser/device or explicitly left unverified.
- [ ] GitHub Pages deployment is successful for the intended commit.
- [ ] Live pages reflect the intended source version.
- [ ] Remaining issues and limitations are transparent.
- [ ] No claim of official CEFR certification or external proficiency validation is made.

---

## 8. Execution control: how every batch will run

Every repair batch follows this lifecycle:

1. **Select:** choose the highest-priority open MIR finding(s) whose dependencies are satisfied.
2. **Inspect:** fetch current source and inspect the complete lesson/question/context before editing.
3. **Baseline:** record current file/route/ID/progress behavior and relevant test cases.
4. **Plan:** list exact files, smallest intended changes, risks and rollback approach.
5. **Implement:** make one coherent, bounded batch. Do not mix unrelated cleanup.
6. **Validate source:** check HTML structure, links, JavaScript syntax, quiz answer indices, counts and content-specific assertions.
7. **Review learning quality:** verify Spanish, translation, register, level fit and adjacent-level progression.
8. **Regression:** check routes, localStorage, quiz behavior, language switching, RTL and service-worker impact as relevant.
9. **Commit:** record exact changed files and commit SHA.
10. **Deploy:** confirm GitHub Pages deployment status; do not infer deployment from a successful commit.
11. **Live verify:** open changed pages and neighboring routes on the live site; check cache refresh where relevant.
12. **Document:** update MIR status, batch log, roadmap and handoff with tests actually run and limitations.
13. **Continue:** proceed to the next dependency-ready batch; do not repeat completed work without new evidence.

### Batch sizing

- Content: prefer 4-lesson batches for lesson creation; for repairs, group by one coherent issue and a small number of affected files.
- Quiz: group by a specific level/topic or clearly bounded set of question IDs.
- Shared app-shell/service-worker changes: separate from unrelated content edits and run wider regression.
- Never start multiple overlapping edits to the same index, shared script, stylesheet or service worker in parallel.
- Parallel reviewers may inspect different levels, but one integrator must reconcile findings and approve changes.

### Deployment rule

Deployment and live verification happen after each meaningful approved source batch, not only at the end of Phase 10. If a batch is documentation-only, record the commit and whether Pages deployment is relevant; do not claim live app behavior changed. If deployment or device QA is unavailable, mark it **implemented/source-checked but not live-verified** and keep the gate open.

---

## 9. Preservation and regression controls

Before the first implementation batch, record and protect:

- Lesson filenames, URLs, IDs, direct access and previous/next links.
- Existing progress keys, including `ss-language`, `ss-completed`, `ss-a1-done`, and every additional level-specific key discovered.
- Completion arrays, progress denominators, pass thresholds and separate closing-module progress.
- Roman Urdu default behavior and existing Urdu/English controls.
- Spanish text and `data-say` parity.
- Service-worker cache coverage/version and offline fallback.
- Static architecture, project-relative paths and no-paid-API constraint.
- Existing curriculum strengths and examples, especially useful C1/C2 regional/register content.
- Android-first responsive layout, accessible controls and RTL/LTR rendering.

No storage migration, route rename, lesson renumbering, broad content rewrite or framework migration is allowed without a written rationale, explicit approval and backward-compatibility tests.

---

## 10. Current known status and starting point

This roadmap is based on the repository documents and source samples inspected on 29 November 2026. The source of truth for implementation is the current code, not a historical progress paragraph.

| Area | Current documented/source snapshot | Important qualification |
|---|---|---|
| A1 | 25 core lesson files plus separate closing activities in the documented project snapshot. | Preserve all existing routes; reconcile Lesson 25 mapping against the 24-outcome architecture. |
| A2 | 23 core lessons plus four separate closing activities in README and index links. | Homepage and A2 index still contain stale “20 lessons” wording; Phase 6 must reconcile. |
| B1 | 24 core lessons plus four closing modules. | Live route/interaction QA and owner release verification remain pending. |
| B2 | 24 core lessons plus four closing modules. | Browser/device QA and qualified Spanish review remain pending. |
| C1 | 24 core lessons plus four closing modules. | Owner browser/device QA and qualified Spanish review remain pending. |
| C2 | 24 core lessons plus four closing modules in current index/homepage and later handoff/roadmap entries. | C2 index still contains a residual sentence implying only Units 01–03 / Lessons 01–12 are available. |
| Language support | Roman Urdu default is the product direction; language controls exist. | Do not claim every lesson is fully translated into Urdu and English without checking. |
| Offline/PWA | Manifest and service worker exist. | Cache configuration is not proof of successful offline use. |
| CEFR | 168-module programme architecture is the approved internal target. | Not an official CEFR-prescribed lesson count, accreditation or proficiency certificate. |

### Immediate next task

Start **Phase 6.0 — Baseline Inventory & Evidence Freeze**. Do not begin a curriculum rewrite. First produce an evidence-backed baseline matrix and resolve current source/document conflicts. Then proceed to Phase 6.1 and 6.2 in dependency order.

---

## 11. Programme completion definition

Spanish Seekho's improvement programme is complete only when:

- All ten phases have evidence-backed completion records.
- All confirmed Critical/High findings are repaired or explicitly accepted as unresolved with a reason.
- Medium/Low items are either addressed, intentionally deferred or classified as optional with rationale.
- Every A1–C2 level has a coherent documented progression and truthful availability status.
- Learner data, routes, mobile-first experience and free access are preserved.
- Required source and live checks are recorded separately.
- Documentation reflects the actual deployed product.
- No unsupported claim of official CEFR accreditation, certification or guaranteed proficiency is made.

**Guiding principle:** Improve what exists; do not rebuild what already works. Protect learner trust, learning progress and the project's original mission while making each change measurable, testable and reversible.


---

## 12. Parallel UX & visual improvement track

The owner approved a parallel UX workstream on 29 November 2026 after user feedback that some first-time visitors do not understand what Spanish Seekho is or how to use it.

**Approved direction:** Modern + Friendly.  
**First priority:** Visual design and overall appearance.  
**Required outcome:** The product must also be self-explanatory and easy for a beginner to navigate.

The detailed plan is [UX-IMPROVEMENT-PLAN.md](UX-IMPROVEMENT-PLAN.md). It defines UX-0 through UX-7: baseline evidence capture, visual design system, homepage redesign, level-index clarity, lesson-template consistency, help/onboarding, responsive/accessibility regression, and controlled rollout.

**Current status:** Plan approved; UX-0 baseline audit is next. No UX source changes are claimed. UX work must coordinate with Phase 6 baseline corrections and preserve existing URLs, lesson IDs, localStorage learner progress, language preference, free access, static HTML/CSS/vanilla-JS architecture and service-worker behavior. Visual priority does not override clarity, accessibility or evidence-based verification.

Each UX batch follows the project execution rule: audit → implement → verify → document → commit → deploy → verify deployed behavior where browser access is available. A batch is not complete until its applicable checks and deployment evidence are recorded.


## Repair execution update — 3 December 2026

The owner asked to prioritise fixing the saved curriculum findings and avoid repeating completed audits. Phase 6 repair execution has therefore started from the existing tracker and source baseline. MIR-001 (A1 Lesson 15 weekday translation/TTS mismatch) and MIR-002 (A1 Lesson 22 adjective plural-rule overgeneralisation) have been corrected at source and source-checked. Commits: `e8f749a5a4d86c448b2c1a2dbfedfb049942c12b` and `eb48c69881a22bf0be18ac641206197406d63125`. GitHub Pages run `47065669542` was queued; do not mark either finding closed until deployment and live verification are recorded. Continue with remaining Batch 1 findings MIR-003–005 after this release gate.

---

## Repair execution update — 3 December 2026 (continued)

The owner has asked for efficient implementation from the saved findings without repeating Phases 1–5. The following source work is recorded:

- MIR-001 and MIR-002: A1 weekday translation/TTS and adjective plural-rule corrections committed and source-checked.
- MIR-006 (partial): A2 repository inventory confirmed 23 core lesson files plus four separate closing modules. The homepage now lists all 23 core lessons; its count and the A2 index copy agree. The A2 index now displays core progress from the existing ss-a2-done key while preserving the separate ss-a2-end-done closing-activity tracker.
- MIR-007: C2 status copy now accurately describes all six units, 24 core lessons and four closing modules; the contradictory 01–12 statement was removed.

The A2 homepage/index source commit is 38a9bb3061e87bc1418f36d34a431b288842c38e; the C2 status correction and documentation are committed with this update. Source assertions cover A2 link counts (23 on both homepage and index), preservation of lessons 01–20, new links 21–23, progress storage keys and separate closing activities, plus C2's 24 core and four closing routes.

MIR-003–005 remain open because the saved tracker requires authoritative/locality-specific or qualified review for office terminology, transport ticket naming, housing/legal statements and pronunciation notation. No speculative edit is being made. Browser/device and live-page verification are deferred to the single consolidated review requested by the owner. Continue with independently verifiable tracker findings; do not repeat completed audit phases.

### MIR-008 — stale completion copy corrected

Targeted source checks confirmed stale availability/completion copy in A1 Lesson 19, A2 Lesson 08 and B1 Lesson 01. These three learner-facing sentences were corrected against the current repository inventory. No lesson URLs, quiz keys, thresholds or progress storage were changed. Source verification is recorded in the master tracker and handoff; final live verification remains deferred to the consolidated review.

### MIR-009–011 — learner-facing sequence and labels corrected

End-of-level activity badges in A1/A2 indexes now use E1–E4, while internal module IDs 25–28, routes and progress keys are preserved. A2 review now distinguishes 24 approved core outcomes from 23 lesson pages. A2 Lesson 20 has been renamed to “Integrated A2 practice & checkpoint” because Lessons 21–23 follow it. Exposed A2 internal mapping codes were replaced with learner-facing labels. Source checks are recorded in the master tracker; final live verification remains deferred to the consolidated review.

### MIR-013–014 — targeted grammar bridges source-corrected

Targeted A1/A2 first-use bridges have been added for possessive adjectives, demonstratives and the present progressive. Source assertions after re-fetch confirm the explanations appear before the cited first examples and that later A2 usage is linked to the earlier lesson. The negative imperative remains open pending an evidence-based A2 outcome/prerequisite decision. Full occurrence mapping and assessment/regression checks remain part of Phase 7.

### Phase 7 — MIR-015–016 targeted prerequisite corrections (3 December 2026)

The reported B1/B2 subjunctive gaps were checked against the actual cited pages rather than treating every occurrence as an error. B1 L10 now explains imperfect-subjunctive formation before its quiz and productive task. B2 L10 now explains pluperfect subjunctive formation before its examples/quiz. B2 L15 now teaches present perfect subjunctive formation before the `hayan influido` assessment item and clarifies the separate existential use of `haya`. The cited B2 L06 present-subjunctive use is already supported by B1 L21; B2 L07's imperfect-subjunctive use is supported by corrected B1 L10. Thus no lesson renumbering or route changes were needed.

Automated source assertions passed for all three explanations, existing examples and quiz markers. Quiz arrays, answer keys, completion thresholds, progress keys, lesson IDs and URLs were preserved. The full programme-wide grammar map and expert review remain open; this is a targeted correction, not closure of all Phase 7 work.

### Phase 7 — MIR-017–019 targeted cross-level work (3 December 2026)

B1 L19's need/recommendation dialogue used present subjunctive, including `os reunáis`, before B1 L21's systematic form lesson. Added a labelled preview before the first cited use and cross-referenced B1 L21. B2 L13 now includes affirmative vosotros imperative (`revisad`), negative subjunctive imperative (`no reviséis`) and formal `ustedes` contrast in its Spain team-meeting context. C1 L16's existing regional-variation model was preserved. This partially addresses MIR-019; full A1–C2 mapping is still required.

MIR-017 was not treated as a confirmed bug: B1 L23 uses indicative tense backshift in reported speech, while B1 L10's hypothetical subjunctive now has an explicit formation bridge. Broader CEFR-level judgement remains open for qualified review. Source assertions passed; no routes, IDs, quizzes, thresholds or learner progress keys changed.

### Phase 7 — MIR-018 / MIR-020 partial source mapping (3 December 2026)

B2 L03 now previews the neutral `se` construction in `no se ha podido confirmar` before the dedicated B2 L04 explanation. B2 L04 already teaches passive `ser + participle`, passive/impersonal `se`, agreement and quiz application. Representative C1/C2 samples show functional subjunctive and conditional use; no speculative expansion was made from keyword counts alone.

A targeted grammar map is now recorded in the master tracker. It covers the cited present, imperfect, pluperfect and present-perfect subjunctive sequence, plus passive/impersonal `se`. It is not a complete A1–C2 map; remaining concepts and full C1/C2 function-to-task review remain open.

A small orthographic refinement was added to B1 L10: the imperfect-subjunctive nosotros form carries the written accent (`viviéramos`, `tuviéramos`). Tracker statuses now distinguish partial source corrections from full-map work that remains open.

### Phase 4 — Batch 4 targeted quiz repairs (3 December 2026)

Source-confirmed malformed/temporally contradictory distractors in B1 L04 Q4/Q6 and B2 L01 Q3/Q5/Q7 were replaced with grammatical alternatives, and prompts now state the intended temporal/grammatical distinction more clearly. A2 L10 Q8 was narrowed to the single-word auxiliary form of `haber` with `nosotros`; `hemos de` was removed as a potentially distracting phrase. Correct-answer indices, question counts and quiz runtime were preserved by source assertions.

These are targeted repairs only. The full 144-lesson metrics extraction, all reported alternate-answer checks, clue-dependence analysis, C2 review explanations, Spanish-primary item mix, productive rubrics and listening/production exemplars remain outstanding.

### Phase 4 — MIR-030 C2 review feedback repair (3 December 2026)

The C2 review checkpoint now includes a concise rationale for each of its eight questions. Rationale text is displayed only after the learner answers that item; it does not reveal answers in advance. The score threshold, answer indices, question order, module completion key and module ID are preserved. This closes the reported C2 review explanation omission at source level, but does not close the wider clue-dependence audit.

### Phase 8 — MIR-027 correct-option position mitigation (3 December 2026)

A targeted 12-lesson sample across all six levels found that A2–C2 quiz options were not shuffled at source/runtime; A1 already randomised its option arrays. Added a shared Fisher–Yates DOM shuffle to the common app shell, reordering only answer buttons while preserving their original question/answer data attributes. Thus scoring, answer keys, explanations, question counts and learner progress remain unchanged. Static assertions passed. This addresses predictable answer position only. Correct-answer-length bias, distractor validity and a complete 144-lesson metric audit remain open; live interaction checks are pending.

### Phase 8 — MIR-032 capstone rubrics (3 December 2026)

Added level-appropriate formative self-assessment criteria to A2 L23 and B1–C2 L24 capstone tasks. The rubrics assess task completion, organisation, language control and comprehensibility at lower levels, then source attribution, synthesis, argument quality, audience adaptation, oral defence and reflection at higher levels. Existing prompts and quiz/progress mechanics were preserved. The rubrics are clearly distinguished from official CEFR exam scales. A1 productive-task coverage remains open under MIR-033.

### Phase 8 — MIR-033 targeted A1 production tasks (3 December 2026)

A1 L01, L06 and L20 now include short, level-appropriate production tasks with sentence frames and simple self-check criteria: introduce yourself, order at a café, and describe the weather. These sit alongside the existing MCQ quizzes; quiz banks and completion logic are unchanged. This is a targeted improvement, not closure of the full A1 productive-skills coverage review.

### Phase 8 — MIR-047 A1/A2 listening visibility fix (3 December 2026)

A1 and A2 integrated assessment modules now hide the listening message until the learner explicitly reveals the transcript. The Show/Hide control has accessible state and a matching label; the no-TTS fallback reveals the transcript correctly. Listening content, questions, answer keys and scoring remain unchanged. This corrects transcript exposure, but device-dependent browser TTS is not represented as native recorded audio.

### Phase 8 — MIR-031 targeted Spanish-primary quiz stems (3 December 2026)

Converted English meta-question stems to Spanish in B2 L01, C1 L01 and C2 L01 (22 stems total). This improves authentic advanced-language assessment while preserving all options, correct-answer indices, explanations and quiz logic. A complete language-distribution audit across B2–C2 remains open.

### Phase 8 — MIR-029 targeted ambiguity corrections (3 December 2026)

Four source-confirmed quiz issues were corrected through tighter context/stems and explanations: A1 L18 Q4 neutral adverb placement; A2 L08 Q3 imperfecto for repeated routine; A2 L19 Q8 formal-request register with a valid informal alternative retained; and A2 Review Q4 lifetime experience with `alguna vez`. All answer indices and question counts were preserved. A1 L08/L15 first-of-month variants remain open for expert review rather than forcing a questionable one-answer rule.

### Phase 8 — MIR-029 A1 regional-date resolution (3 December 2026)

Updated A1 L08 Q6 and L15 Q4 to test the Spain-Spanish preference for `el uno de...`, while explicitly recognising `el primero de...` as a valid form more common in much of America. This follows the RAE/ASALE Diccionario panhispánico de dudas. The keyed indices changed from 1 to 0 intentionally; question counts and quiz completion mechanics remain unchanged.

### Phase 8 — MIR-027/MIR-031 advanced quiz sample refinement (3 December 2026)

Selected C1 L01 and C2 L01 questions were rewritten with Spanish-primary stems and grammatical, contextually wrong distractors of more balanced length. Answer keys, question counts and scoring were preserved. This is not a full answer-length audit; the reproducible 144-lesson metric remains pending.

### Phase 9 — MIR-034–037 notation policy and first A1 corrections (3 December 2026)

Established a single documented pronunciation notation policy, based on RAE/ASALE sources, for Castilian /θ/, shared b/v /b/, j/ge/gi /x/, yeísmo and stress marking. Applied the first A1 corrections to L02, L04, L05, L21 and L22. This is the first targeted batch only; the remaining listed A1/A2 examples and live learner readability review remain open.

### Phase 9 — MIR-034–036 selected A2 pronunciation fixes (3 December 2026)

Applied the shared policy to A2 L01–L06: /θ/ Urdu approximations, j/ge/gi kh/خ, b/v /b/→ب, and the `alojamiento` stress marker. Source assertions passed and quiz/progress behavior was not changed. The A1/A2 pronunciation matrix is still incomplete; continue with remaining listed rows and check the whole support coverage before closure.

### Phase 9 — MIR-035 A2 follow-up

Corrected the remaining A2 L04–L06 Urdu transliterations for `reserva/reservar`, `visitar` and `venir` so Spanish v is not presented as /w/ or /p/. Repeated `habitación` Urdu forms were also aligned to the labelled /θ/ approximation. No Spanish text, TTS or learner mechanics changed.

### Phase 9 — MIR-038 A1/A2 static audio parity

Completed a static comparison of visible phrase labels and `data-say` values across all A1/A2 core lessons. Corrected the verified omissions in Spain-offices, A1 L21 and A2 L21, and clarified the Lahore proper-name pronunciation guide. Most other differences were intentional full-form expansions. Real es-ES browser playback, acronym pronunciation and foreign-name behavior remain pending for consolidated device QA.

### Phase 9 — MIR-039 selective A1 support restoration

A1 L13, L14, L16, L17 and L18 now include concise Roman Urdu guides for three high-value phrases per lesson. This restores practical pronunciation scaffolding without crowding every example with phonetic text. A1 L08/L10–12 and remaining coverage gaps still require review.

### Phase 9 — MIR-039 A2 key-phrase support

Added two concise Roman Urdu pronunciation cues to each A2 L13–L23 lesson (22 cues total). The notes are approximate and selective, while existing Listen controls remain the main full-phrase model. This addresses the zero-guide gap without overloading every example. Full support matrix and mobile/RTL review remain open.

### Phase 9 — MIR-039/MIR-040 language-support standard

Established level-based support expectations: A1 key vocabulary/phrases receive selective Roman Urdu and Urdu-script approximations; A2 receives two key Roman Urdu pronunciation cues per lesson where previously absent; B1/B2 prioritise English phrase glosses and Roman Urdu grammar explanation; C1/C2 preserve nuance and use phonetic transcription only selectively. Sampled B1/B2/C1/C2 phrase blocks all contained English glosses, so no bulk translation rewrite was justified. Remaining A1 support gaps, paragraph-level quality and mobile/RTL checks remain open.

### Phase 9 — MIR-041/MIR-042 repetition map

Mapped the repeated clarification and negotiation phrases to their communicative functions. B1 L06 now varies the repeated clarification prompt while B1 L08 retains it for reformulation. B2 L13 keeps the check-understanding phrase in a more demanding deadline context; B2 L23 uses specific, motive-neutral clarification. B2 L24 now expresses the deadline condition with a nominalised formulation rather than repeating B2 L16's exact `A cambio de ampliar el plazo` structure.

### Phase 9 — MIR-039 A1 support gap refinement

Supplementary Roman Urdu cues added to A1 L08, L10, L11 and L12, covering family/home vocabulary, people/nouns, adjective descriptions and core present-tense forms. The additions are selective and approximate; no full-page transliteration was introduced. Remaining support coverage and mobile/RTL verification remain open.

### Phase 8/9 — MIR-044 C2 review example and MIR-038 audio cleanup

C2 review now includes one concise evidence-calibration model with an English gloss, directly supporting the evidence-audit capstone. The six existing Spanish model sentences each had duplicate identical Listen buttons; these are reduced to one control per sentence. Existing task and progress logic remains intact.

### Phase 9 — MIR-046 Spain Spanish feature map

Created a selective map of verified Spain Spanish features and practical vocabulary across A1–C1, including pronunciation, forms of address, vosotros/ustedes, administration, healthcare and travel. The document is a planning aid, not a new curriculum requirement. Full vocabulary inventory remains open only where additional evidence would improve progression.

### Phase 9 — MIR-041–046 progress

Confirmed the sampled A2–B2 grammar/argument recurrences as intentional spirals; varied the near-duplicate B1 L06 and B2 L24 phrases. Capstone formats differ by level without changing the core lesson shell. C2 review gained a calibrated-evidence model and duplicate audio buttons were removed. Created the Spain Spanish feature map. Advanced prose review remains open for qualified native-speaker input.


---

## 13. External CEFR readiness overlay — added 10 December 2026

An external evaluator's A1–C2 review has been incorporated as a cross-cutting workstream, not as a new numbered phase. The complete captured evaluation and action plan is in [`EXTERNAL-CEFR-READINESS-REVIEW-2026-12-10.md`](EXTERNAL-CEFR-READINESS-REVIEW-2026-12-10.md); its execution register is in [`MASTER-IMPLEMENTATION-REPAIR-TRACKER.md`](MASTER-IMPLEMENTATION-REPAIR-TRACKER.md), Section 11 (XCEFR-01–07).

### Why this overlay is necessary

The external review highlights that curriculum scope and actual learner readiness are not the same. It rates A1/A2 as the strongest practical entry path, regards B1/B2 as ambitious but needing stronger independent-performance evidence, and considers C1/C2 not externally validated without qualified Spanish review and deeper QA.

It also exposes a project-wide **visibility and verification gap**. The roadmap must distinguish:
- planned curriculum;
- content/functionality implemented in source;
- indexed and discoverable learner experience;
- runtime/browser/device tested behavior;
- deployed/live verified behavior;
- qualified linguistic/pedagogical review;
- evidence of learner performance.

A completed source task must never be described as live-tested or CEFR-validated unless the corresponding evidence exists.

### Workstreams integrated into Phases 6–10

| ID | Workstream | Roadmap integration | Required outcome |
|---|---|---|---|
| XCEFR-01 | A1–C2 availability and progress truth | Phase 6 and Phase 10 | Reconciled source/index/homepage/progress/live inventory; no stale counts or unsupported availability statements |
| XCEFR-02 | CEFR can-do and five-skill evidence | Phase 7 and Phase 8 | Map listening, reading, spoken production, spoken interaction and writing to real tasks and criteria |
| XCEFR-03 | Castilian pronunciation/listening transparency | Phase 9 and Phase 10 | Consistent approximate notation, clear limitations, and device-based es-ES audio/TTS checks |
| XCEFR-04 | Guided progression and checkpoints | UX track, Phase 7 and Phase 10 | Visible recommended sequence and prerequisite/checkpoint guidance while retaining open lesson access |
| XCEFR-05 | Qualified Spanish review | Phase 7–10 release gates | Document reviewer scope/qualifications, findings and sign-off; prioritise C1/C2 |
| XCEFR-06 | Learner-facing transparency | UX track and Phase 6/10 | Learners can understand level scope, skills, next steps and pending QA honestly |
| XCEFR-07 | Learner outcome evidence | Phase 8 and Phase 10 | Practical productive tasks/rubrics; separate completion from demonstrated ability |

### Execution rule

Do not repeat completed work or create parallel duplicate fixes. First reconcile XCEFR items against the current MIR/NAV/PROG/QUIZ/A11Y registers and UX plan. Reuse existing production rubrics, A1 production tasks, listening transcript controls, pronunciation policy, progression maps, navigation repairs and progress-restoration work where they satisfy the requirement. Extend only where a documented evidence gap remains.

The external report's counts/status descriptions are time-sensitive observations, not the source of truth. Current repository source and deployed learner-facing behavior must be rechecked before changing counts or status copy. Preserve all lesson routes, IDs, progress keys and the approved 168-module planning architecture.

**Overlay exit condition:** XCEFR-01–07 are either closed with evidence or explicitly left open with a reason and next action. No claim of official CEFR accreditation, certification or guaranteed proficiency is permitted without an appropriate basis.



---

## 11 December 2026 — Owner-prioritised homepage UX implementation

The owner directed that immediate effort focus on what a real learner sees and uses, before lower-priority planning. The homepage first-visit source refresh is committed: remove internal QA notes; replace the long inconsistent selected-lesson list with a compact six-level directory; clarify the A1 starting action and practice entry; explain the lesson flow; surface existing A1 practice modes; reorganise Spain Life and Word Explorer; improve Roman Urdu/Urdu/English homepage copy coverage; correct the mobile course-navigation destination; add responsive card styles; and increment the service-worker cache to v109.

Implementation evidence and limitations are in `docs/CURRICULUM-AUDIT-LOG.md` Section 14 and `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md` Section 13. Source checks passed for six level links, QA-note removal, translation-key coverage, HTML nesting and CSS brace balance. GitHub Pages deployment/live rendering, real-device/mobile, TTS and offline runtime checks remain pending; no live-fix claim is made.

The next priority is to inspect the deployed homepage as a first-time learner and close any rendered issues, then continue existing-feature verification. This UX track does not replace or renumber the ten-phase curriculum/engineering roadmap.


**Follow-up enhancement in the same homepage batch:** A conditional **Continue learning** card now appears only when an existing core-lesson progress key contains a recognised completed lesson. It reads (without writing or migrating) the existing `ss-a1-done` through `ss-c2-done` arrays, selects the highest level with saved progress, and links to the lesson after the highest-numbered completed lesson (or the first incomplete lesson if the core sequence is already complete). First-time visitors with no saved lesson progress do not see the card. End-of-level keys and all learner data remain untouched. All six key names were cross-checked against their level index pages. Homepage language mapping now covers 91 labelled strings including this resume card.

## Independent UX audit repair track — 12 December 2026

The owner-provided 18-section UX/UI and functional audit (SS-01–SS-24) is now an additional evidence source for controlled product repairs. Work is isolated on `fix/word-explorer-syntax-2026-12-12`; `main` remains unchanged pending review. SS-01 source correction is committed and parse-validated. SS-02 homepage Practice Studio direct links, SS-03 completed/next lesson states across all six level indexes, and SS-08 homepage quiz feedback/retry are implemented on the repair branch; static checks and synthetic DOM/localStorage interaction simulations pass. Cache version is v123. SS-17 duplicate speech listeners were removed from A1 Lessons 01–11; source syntax and shared-handler checks pass. SS-06 has targeted pronunciation corrections aligned with the project notation policy; full inventory and fluent-speaker review remain pending. SS-05 has a first A1 Lesson 1 learning-to-practice slice; other lesson mappings remain open. SS-07 has source-level feedback, audio and summary improvements in A1 Practice Studio; runtime verification remains pending. SS-04 has a Roman Urdu-first A1 Lesson 1 pilot; the remaining A1/A2 language coverage remains open. SS-09 latest-lesson Continue tracking is implemented in the shared shell and homepage, with synthetic selection tests passing. SS-10 homepage Progress view is implemented with six level summaries and existing known-word/Quick Check data; syntax and synthetic rendering tests pass. SS-11 labels the A1-only practice destination on A2–C2 navigation; SS-20 aligns the Matching/Jor milayein label across homepage and Practice Studio; SS-12 restores the Word Explorer logo with the existing local asset; SS-13 adds a locally rotating daily word set and tappable speech card; syntax and date-selection tests pass. SS-14 adds desktop/tablet navigation alongside the existing mobile bar; source syntax and relative-route simulations pass. SS-15 applies targeted readability and touch-target improvements; formal contrast and device QA remain open. SS-16 corrects B2's misleading in-development wording while retaining the live-QA disclosure. Browser/mobile/live verification remains pending. None of these changes is considered deployed or live-verified. The complete audit's limitations (local browser simulation, no physical Android, audible TTS, screen reader, live site or real-learner test) must remain visible in all acceptance reporting. See the dated log in `MASTER-IMPLEMENTATION-REPAIR-TRACKER.md` and `PROJECT-HANDOFF.md`.
SS-22 B2 assessment dropdowns are constrained to mobile width in shared course CSS; visual viewport verification remains pending.

SS-18 lesson orientation bar added through shared shell; syntax and six-level representative mapping checks pass, while scroll/device regression remains pending.

A1 Lesson 02 has a Roman Urdu-first content pilot and lesson-specific practice slice; syntax and synthetic deck/localization checks pass. Real browser/audio/mobile/live checks remain pending.

A1 Matching feedback now has visible symbols and localized live text; synthetic six-pair interaction tests pass; physical touch/live checks remain pending.

A1 Lesson 03 Roman Urdu and lesson-specific practice slice implemented; syntax and synthetic deck/sentence checks pass.

A1 Lesson 04 Roman Urdu and lesson-specific practice slice implemented; syntax and synthetic deck/sentence checks pass.

A1 Lesson 05 Roman Urdu and lesson-specific practice slice implemented; syntax and synthetic deck/sentence checks pass.

A1 Lesson 06 Roman Urdu and lesson-specific practice slice implemented; syntax and synthetic deck/sentence checks pass.

A1 Lesson 05 practice coverage expanded to 19 lesson-specific cards and seven sentence-building patterns; syntax and synthetic checks pass; browser/audio/mobile/live checks remain pending.

A1 Lesson 05/06 practice coverage expanded (19/20 cards respectively; seven sentence patterns each); source and synthetic checks recorded, browser/audio/live checks pending.

A1 Lesson 07 Roman Urdu-first pass and lesson-specific practice added (14 cards, seven sentence patterns); static/synthetic checks pending.

A1 Lesson 08 checkpoint made Roman Urdu-first with a 12-card recap deck and six sentence patterns. Syntax, recap-deck localization, ten-question count, 7/10 pass threshold and beginner disclaimer checks pass; browser/audio/mobile/live checks remain pending.


A1 Lessons 01–08 source pass consolidated: all eight Roman Urdu pages and matching practice links; inline scripts parse; 97 localized unique cards and 35 sentence patterns. Physical mobile/audio/offline/live checks still pending.

A1 course landing page now uses Roman Urdu-first headings and lesson labels; Lesson 1 remains the primary action. Static checks pending.

A1 course directory follow-up translated lesson card titles and progress/action labels into Roman Urdu; Lesson 1 remains the first action.

Practice Studio Roman Urdu UI, localized feedback/summaries and larger action targets implemented; practice scripts parse and localized feedback hooks are present; physical touch/audio/live checks remain pending.
