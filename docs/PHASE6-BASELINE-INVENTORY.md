# Spanish Seekho — Phase 6.0 Baseline Inventory (Source Snapshot)

**Date:** 29 November 2026  
**Phase:** 6 — Baseline, critical corrections and structural consistency  
**Subtask:** 6.0 — Repository/source inventory (partial; runtime gates pending)  
**Repository:** https://github.com/AliShah1029384756/Spanish-Seekho  
**Branch:** `main`  
**Inspected commit:** `c2b81831356397c5bee04a45847a4544de725c21`  
**Status:** Source inventory captured for the items below. Phase 6.0 is **not complete**: browser/device, deployed-site, offline and full route/progress checks remain pending.

> This report records source evidence, not a claim that the live website, browser interactions, audio, offline mode or deployment have been tested. Counts describe files and links in the inspected repository snapshot; they do not establish CEFR completeness or quality.

## 1. Programme structure observed

The recursive Git tree contained **221 entries** at the inspected commit: **212 file blobs and 9 directory tree entries**. The earlier wording '221 files' was imprecise.

| Level | Core lesson HTML files | Separate closing modules | Notes |
|---|---:|---:|---|
| A1 | 25 | 4 | Existing Lesson 25 is Education, school & studies; preserve it. |
| A2 | 23 | 4 | Lesson files 01–23 exist; no Lesson 24 file was present. |
| B1 | 24 | 4 | Core lesson files 01–24 exist. |
| B2 | 24 | 4 | Core lesson files 01–24 exist. |
| C1 | 24 | 4 | Core lesson files 01–24 exist. |
| C2 | 24 | 4 | Core lesson files 01–24 exist. |
| **Total** | **144** | **24** | **168 lesson/closing HTML modules** across the six levels. |

Additional A1 pages include practice and Spain-life support pages (airport, healthcare, housing, offices, shopping and transport). These are not counted as core lessons or closing modules.

The agreed planning architecture remains **24 core outcomes + 4 separate closing modules per level**. This is the project's chosen structure, not a CEFR-prescribed lesson count. The existing A1 Lesson 25 is explicitly documented in the handoff as mapped to core outcome/module 20; do not delete or renumber it. A2's 23 lesson files versus 24 planned core outcomes requires a careful outcome-to-page mapping review; do not create a Lesson 24 or move closing modules until the curriculum map confirms the actual gap.

## 2. Source-confirmed index/count inconsistencies

### BASE-6-01 — A2 homepage directory is incomplete

- `index.html` links to A2 Lessons 01–20 only and describes “20 starter lessons”.
- `a2/index.html` links to Lessons 01–23, including 21–23.
- The A2 level page still contains stale “20 starter lessons” wording in its metadata, intro and first availability label, while its closing note correctly says “Twenty-three core starter lessons”.
- `sw.js` precaches A2 Lessons 01–23.
- All 23 A2 lesson files exist in the inspected tree; Lesson 24 does not.

**Interpretation:** The homepage omits three existing A2 lesson links and the A2 level page contains contradictory counts. Correcting public counts and directory links is a Phase 6 structural task, but the exact canonical outcome count must be reconciled with the curriculum map first.

### BASE-6-02 — A1 count must remain distinct from closing modules

- The repository contains A1 Lessons 01–25 and four separate closing-module pages.
- The homepage advertises 25 A1 starter lessons.
- The handoff documents A1 Lesson 25 as an existing core lesson mapped to the approved core outcome/module 20, with closing modules separately numbered 25–28.

**Interpretation:** Preserve all existing A1 URLs and progress. Do not infer that the existence of Lesson 25 means A1 should have 25 unique core outcomes or renumber the closing activities.

### BASE-6-03 — C2 index link inventory

- `c2/index.html` contains links to all 24 core lesson pages (01–24) and four separate closing-module links.
- The index uses “4 AVAILABLE” for each four-lesson unit section; this is a per-unit count, not a total pathway count.
- Its core progress display is based on 24 lessons.

**Interpretation:** The inspected current index exposes the complete 24-lesson link set. Do not report the per-unit “4 AVAILABLE” labels as a pathway-wide total. Any older audit note about residual 01–12 availability wording must be rechecked against this exact snapshot before repair.

## 3. Homepage and service-worker source checks

- The homepage contains 91 local HTML links in the inspected source; every extracted local HTML target resolved to a path in the repository tree.
- Homepage A2 links cover only Lessons 01–20, confirming BASE-6-01.
- `sw.js` uses cache name `spanish-seekho-v108` and contains 195 precache entries.
- Every concrete precache path matched a repository path. The only unmatched extracted entry was `./`, the intentional root URL alias for the site entry point.
- The service-worker list includes A2 Lessons 21–23; it does not include an A2 Lesson 24 file, consistent with the repository tree.

**Limit:** Static path existence does not prove successful cache installation, offline navigation, cache refresh, or correct runtime fallback behavior.

## 4. Application and learner-data preservation observations

Source samples confirmed these existing behaviors/identifiers:

- Homepage language preference: `ss-language`.
- Homepage quick-quiz completion array: `ss-completed`.
- Homepage speech configuration requests `es-ES` and rate `0.85`.
- Homepage registers `./sw.js` when served over HTTP(S).
- Shared course shell reads/writes `ss-language` and sets document direction for Urdu.
- Sample A2 lesson completion uses `ss-a2-done`; A2 closing activities use `ss-a2-end-done`.
- Sample B1 Lesson 01 completion uses `ss-b1-done`.

These are preservation observations only, not a complete inventory of every level's keys or proof of persistence after reload. Do not rename, reset, migrate or overwrite learner-data keys as part of count/index repairs.

## 5. Verification still required before Phase 6.0 can close

1. Enumerate every level's lesson and closing-module links against actual files, including previous/next navigation and direct-route behavior.
2. Inventory all progress denominators, localStorage keys, quiz IDs, completion thresholds and DOM IDs across A1–C2; compare them with the indexes and preserve existing learner records.
3. Resolve the A2 23-page / 24-outcome mapping against `CURRICULUM-MASTER-PLAN.md`, the curriculum tracker and original audit findings.
4. Recheck documentation claims in README, roadmap, handoff, specification and playbook against this repository snapshot.
5. Inspect GitHub Pages configuration/deployment evidence and verify the currently deployed site separately from source.
6. Run browser/device smoke tests for homepage and level indexes, representative/all lesson routes, quiz completion, progress persistence after reload, language selection/Urdu direction, TTS and mobile layout.
7. Verify service-worker installation/update and offline behavior on a real supported browser/device.
8. Record any unavailable testing capability explicitly; do not mark untested items as passed.

## 6. Change log for this baseline

- No lesson, quiz, application, index, service-worker or runtime source file was modified while collecting this snapshot.
- No deployment was triggered by this inventory.
- No live-site or offline success is claimed.
- This report is an interim evidence record and must be updated as the remaining 6.0 checks are completed.


## 7. Phase 6.0 follow-up — progress and deployment source checks (29 November 2026)

**Repository head during this follow-up:** `011db581d65ec63e266884abbb655bd2138a7d62`.

### 7.1 Course-index progress implementation

| Level | Core progress display | Closing progress display | Source observation |
|---|---|---|---|
| A1 | Yes — 0 of 25 | Yes — 0 of 4 | Reads `ss-a1-done` and `ss-a1-end-done`. The 25-core denominator must be reconciled with the approved 24-outcome mapping and the documented preserved Lesson 25 before changing it. |
| A2 | **No core progress counter found on the level index** | Yes — 0 of 4 | The lesson pages use `ss-a2-done`; the index reads `ss-a2-end-done` only. This is a source-confirmed index-level progress-display gap, not evidence that lesson completion itself fails. |
| B1 | Yes — 0 of 24 | Yes — 0 of 4 | Reads `ss-b1-done` and `ss-b1-end-done` separately. |
| B2 | Combined — 0 of 28 activities | Combined — included in the 28 | Adds the lengths of `ss-b2-done` and `ss-b2-end-done` into one total. Unlike the separate core/closing displays elsewhere, the two categories are not shown separately. Review consistency and malformed/duplicate-entry handling before any repair. |
| C1 | Yes — 0 of 24 | Yes — 0 of 4 | Reads `ss-c1-done` and `ss-c1-end-done` separately. Index labels C1 as “AVAILABLE · QA PENDING”. |
| C2 | Yes — 0 of 24 | Yes — 0 of 4 | Reads `ss-c2-done` and `ss-c2-end-done` separately. Index labels C2 as “IN DEVELOPMENT” despite linking all 24 core lessons and four closing modules. |

### 7.2 Confirmed index consistency findings

- **BASE-6-04 — A2 core progress UI absent:** A2 index has a closing-module counter but no core-lesson progress counter, despite lesson pages storing completions in `ss-a2-done`.
- **BASE-6-05 — B2 progress presentation differs:** B2 combines core and closing activity counts into one 28-activity number; the other inspected levels with progress UI distinguish core and closing progress. This is a consistency/design finding; verify desired behavior and data semantics before editing.
- **BASE-6-06 — C2 status copy contradicts its own inventory:** C2 index eyebrow says “IN DEVELOPMENT”; the pathway note says “C2 Units 01–03 Lessons 01–12 are available” and immediately says all 24 core lessons and four closing modules are available. The actual index links all 24 core lessons and all four closing pages. The residual 01–12 sentence and status label are stale source copy.
- **BASE-6-07 — A1 denominator requires mapping reconciliation:** A1 index tracks 25 core lesson completions while the agreed architecture targets 24 core outcomes. The project handoff says the existing A1 Lesson 25 is preserved and mapped to core outcome/module 20, with four separate closing modules. Do not change the denominator until the complete A1 outcome-to-page map is checked.

### 7.3 Sample lesson completion and navigation source checks

A source sample of the final core lesson in each level showed:

| Sample | Completion key | Previous link | Next link |
|---|---|---|---|
| A1 Lesson 25 | `ss-a1-done` | Lesson 24 | No next link |
| A2 Lesson 23 | `ss-a2-done` | Lesson 22 | No next link |
| B1 Lesson 24 | `ss-b1-done` | Lesson 23 | No next link |
| B2 Lesson 24 | `ss-b2-done` | Lesson 23 | No next link |
| C1 Lesson 24 | `ss-c1-done` | Lesson 23 | No next link |
| C2 Lesson 24 | `ss-c2-done` | Lesson 23 | No next link |

This is a boundary sample, not a full previous/next route audit or runtime test. The A1 Lesson 25 previous link is structurally plausible but its placement and mapping still need reconciliation. Existing storage keys are preservation-sensitive.

### 7.4 GitHub Pages deployment evidence

- GitHub Actions run: [pages build and deployment #1004](https://github.com/AliShah1029384756/Spanish-Seekho/actions/runs/46211598724)
- Head commit: `011db581d65ec63e266884abbb655bd2138a7d62`
- Run status: completed; conclusion: success.
- Build, artifact upload and Deploy to GitHub Pages steps all reported success.
- This run includes the Phase 6 source-baseline report and roadmap status update present at that commit.
- A direct live-site fetch was unavailable in this inspection, so rendered page delivery and browser interactions have **not** been independently verified. A successful Pages deployment job is deployment evidence, not a substitute for live browser QA.

### 7.5 Remaining open gates

- Complete the A1–C2 index progress and denominator audit, including every level's exact storage key and count semantics.
- Verify every lesson's previous/next links, including first/last lesson and closing-module transitions.
- Audit quiz counts, schemas, thresholds, answer-key persistence, result UI and completion behavior across all 144 core lesson files and 24 closing pages.
- Verify localStorage persistence and language preferences in a browser after reload.
- Verify current live page rendering, mobile/Android behavior, TTS and service-worker offline/update behavior.
- Reconcile A1 25-to-24 outcome mapping and A2 23-to-24 planned outcomes against the curriculum master plan before changing any count.

**No lesson or application source was modified during these follow-up checks.**


## 8. Search and social metadata follow-up (8 December 2026)

- Added a canonical homepage URL and completed the Open Graph fields: type, URL, site name, description and locale.
- Added Twitter title/description and changed the card type to `summary_large_image`.
- Added a dedicated 1200×630 SVG social-preview asset at `assets/social-preview.svg` and pointed `og:image` to its absolute GitHub Pages URL. The artwork is SVG rather than PNG; cross-platform social-card rendering still requires external preview validation.
- Source verification: fetched both `index.html` and `assets/social-preview.svg` from `main`; the expected metadata and asset contents were present.
- GitHub Pages workflow run for head commit `6169feaceaf58b3fbef1bbd36be0fb600cdb7ac7` was observed in progress at the time of this log update. Do not mark deployment or live social-preview rendering complete until the run finishes and the deployed page is checked.
- No curriculum, lesson, quiz, progress-key or service-worker files were changed in this metadata batch.


### 8.1 C2 pathway availability label correction

- Current `c2/index.html` links all 24 core lessons and all four closing modules, and its closing note states that all six units are available.
- Replaced the contradictory eyebrow label `CEFR C2 · IN DEVELOPMENT` with `CEFR C2 · CONTENT AVAILABLE · QA PENDING`.
- This distinguishes source availability from unfinished browser/device QA; it does not claim CEFR accreditation or runtime validation.
- Only the visible status label changed. Lesson routes, progress keys, completion logic and curriculum content were not changed.


## 9. Current source inventory refresh and live progress QA (9 December 2026)

**Current repository head inspected:** `2ca1d262e6bc424b44574243933d1d54b18e9bd3` — `Record live verification of Spain Life completion restoration`.

### 9.1 Recursive Git tree reconciliation

The current recursive tree contains **229 entries: 220 file blobs and 9 directory entries**. Compared with the original baseline commit `c2b81831356397c5bee04a45847a4544de725c21`, no paths were removed; eight files were added (the social-preview asset and seven UX/pronunciation/Phase 6 documentation files). The difference between 221 and 229 is therefore explained by eight additions; the earlier count is clarified above as tree entries, not files.

| Level | Core lesson files | Core numbering | Closing modules | Other level HTML pages |
|---|---:|---|---:|---:|
| A1 | 25 | 01–25 | 4 | 8 |
| A2 | 23 | 01–23 | 4 | 1 |
| B1 | 24 | 01–24 | 4 | 1 |
| B2 | 24 | 01–24 | 4 | 1 |
| C1 | 24 | 01–24 | 4 | 1 |
| C2 | 24 | 01–24 | 4 | 1 |
| **Total** | **144** | — | **24** | **13** |

The six level folders contain 183 HTML files in total. The extra pages include level indexes and A1 practice/Spain Life pages; they are not additional core or closing modules. The A2 23-file inventory remains a mapping issue against the approved 24 core outcomes; do not invent a Lesson 24 or renumber anything.

### 9.2 Live positive-path verification after restoration fix

After the source fix and Pages deployment, a fresh browser session completed the Spain Offices quiz (6/6), confirmed `✦ Done!`, reloaded the page and confirmed the completion indicator and score remained visible. The A1 index displayed `Completed on this device ✓` for Public offices. Other five Spain Life cards remained open in that fresh test context.

**Deployment evidence:** Pages workflow run **1403** for commit `35b9c1f6ab386dd73f06630413bb6691efe363ae` completed successfully. The subsequent documentation-only commit `2ca1d262e6bc424b44574243933d1d54b18e9bd3` also passed Pages workflow run **1404** (completed/success).

### 9.3 Scope and remaining gates

- **PASS:** current recursive source-tree inventory and core/closing file counts.
- **PASS:** Spain Offices positive quiz completion, page reload restoration and A1 index status on deployed live site.
- **PENDING:** all-level index link and previous/next route comparison; full quiz schema/key/threshold inventory; complete localStorage key and progress denominator reconciliation; A2 23-file-to-24-outcome mapping; malformed/non-array/write-failure storage tests; mobile/Android, keyboard/accessibility, TTS and offline/PWA runtime checks.
- No application source was changed during this refresh. No learner data was reset or migrated.

**Next Phase 6.0 task:** continue source-level route, progress-key and quiz inventory across all six levels, then reserve browser/device checks for a consolidated test session. Do not mark Phase 6.0 complete until its applicable runtime and live-site gates are evidenced.


### 9.4 Six-level index route and progress-key source cross-check (9 December 2026)

**Inspected source tree:** `c8ac0fdbc293122d1f392feaa26482f9bd1d213c`.

Fetched all six current level index pages and compared their lesson/closing links against the recursive repository file tree.

| Level | Core lesson links | Closing links | Core progress key | Closing progress key | Unresolved local HTML targets |
|---|---:|---:|---|---|---:|
| A1 | 25 | 4 | `ss-a1-done` | `ss-a1-end-done` | 0 |
| A2 | 23 | 4 | `ss-a2-done` | `ss-a2-end-done` | 0 |
| B1 | 24 | 4 | `ss-b1-done` | `ss-b1-end-done` | 0 |
| B2 | 24 | 4 | `ss-b2-done` | `ss-b2-end-done` | 0 |
| C1 | 24 | 4 | `ss-c1-done` | `ss-c1-end-done` | 0 |
| C2 | 24 | 4 | `ss-c2-done` | `ss-c2-end-done` | 0 |

**Results:** All six indexes expose their expected current core and four closing-module links, and every local HTML href extracted from those index pages resolves to a file in the repository tree. All six indexes reference distinct per-level core and closing progress keys. A2 currently **does** have a core progress counter reading `ss-a2-done`; this supersedes the older observation in section 7.1 that its core counter was absent. B2 intentionally presents its core and closing activity progress as one combined 28-activity counter; the other five indexes present separate core and closing progress.

**Limit:** This is an index-to-file source check, not a full lesson-page previous/next navigation audit, browser route test, or proof that the stored progress values survive runtime reloads. It does not resolve the A2 23-page / 24-outcome curriculum mapping or A1 25-page / 24-outcome mapping.

**Outcome:** Six-level index core/closing link inventory and local HTML target existence **PASS at source level**. Previous/next route graph, quiz schema/key inventory and browser/device regression remain **PENDING**.


### Previous/next lesson navigation audit and repair — 9 December 2026

**Scope:** All 144 numbered core lesson pages across A1–C2 were fetched from the default branch and their `.lesson-nav` anchors inspected. Expected sequence is previous lesson `n-1` and next lesson `n+1`, with level entry/exit handled by the course pathway/review links. The first/last lesson boundaries were treated separately. The B2 lesson 01 link to the B1 pathway is an intentional cross-level pathway link, not a broken previous-lesson route.

**Findings:** Eleven in-level next-lesson anchors were absent: C1 lessons 04, 08, 12, 16, 20, 21, 22, 23; C2 lessons 04, 08, 12. The affected pages still linked to their level index, but learners could not continue directly to the next numbered lesson from those pages. The C1/C2 indexes list all 24 lessons, so the missing sequential links were navigation gaps rather than absent lesson content.

**Repair:** Added the expected next-lesson anchor to all eleven affected pages (C1 04→05, 08→09, 12→13, 16→17, 20→21, 21→22, 22→23, 23→24; C2 04→05, 08→09, 12→13). Existing previous links, index links, C1 overview link, and final review links were preserved. The C2 lesson 12 fix commit is `2a809e4193265863c14d687bd7c3a90408ceb304`; the other ten updates were applied in the preceding sequential write attempt.

**Evidence level:** Repository source inspection and source edits only. A post-deploy browser click-through is still pending; this audit does not claim runtime browser verification. Continue with quiz schema/key/threshold inventory, then consolidate browser/mobile/accessibility/TTS/offline checks.


### Core lesson quiz inventory — 9 December 2026

**Scope:** Source-inspected the question-array structure, question count, pass threshold, level progress key and save-helper call in all 144 numbered core lessons.

- **A1 (25 lessons):** lesson 02 has 5 questions; lessons 01, 03–07 and 09 have 6; lesson 08 has 10; lessons 10–18 and 20–25 have 8; lesson 19 has 12. Pass thresholds are 4/5 or 4/6 in the early lessons as configured, 7/10 at lesson 08, 6/8 in the later standard lessons, and 9/12 at lesson 19.
- **A2 (23 lessons):** lessons 01–07 have 6 questions (pass 4/6); lesson 08 has 12 (pass 9/12); lessons 09–23 have 8 (pass 6/8).
- **B1, B2, C1 and C2 (24 lessons each):** all 96 lessons have 8 questions and a 6/8 pass threshold.
- All 144 lessons use the matching level progress key (`ss-a1-done` through `ss-c2-done`) and call the shared `window.ssSaveProgress` helper. The helper itself alerts when progress cannot be saved and leaves unreadable existing data unchanged.

**Repair:** A1 lessons 01, 03–07 and 09 previously showed “review/try again” for 4/6 even though the configured pass threshold saved completion at 4/6. Updated the result feedback to show “Lesson passed — good work!” for 4/6, retaining “Excellent work!” for 5/6 or 6/6. A1 lesson 08 already had distinct “Excellent” (8+) and “checkpoint passed” (7+) feedback aligned with its 7/10 save threshold. No quiz answer keys or lesson content were changed.

**Limits:** This is a static source inventory. It does not independently prove every answer key is pedagogically correct, that every quiz can be completed in a browser, or that pass/fail and storage behavior work on all devices. Runtime quiz interaction, accessibility, TTS, offline/PWA and mobile regression remain pending.


### Quiz answer-index structural validation — 9 December 2026

A second static pass parsed all 144 lesson question arrays and checked each configured correct-answer index against that question's option count. The number of parsed question items matched the declared question-array length on every page, and no out-of-range answer index was found. This confirms structural index validity only; it does **not** establish that the selected answer is semantically correct, that distractors are unambiguous, or that quiz interaction works in a browser. Those remain separate content-review and runtime-test gates.


### A1/A2 lesson-count reconciliation — 9 December 2026

Do not force a one-page-per-outcome model. A1 currently has 25 numbered pages, including internal review/checkpoint lessons 08 and 19; the 24 approved core outcomes have a many-to-many mapping and some outcomes remain partial (notably simple arrangements, help/clarification dialogues and connected communication). The four A1 end-of-level activities are separate. A2 currently has 23 numbered pages; the curriculum tracker maps all 24 approved core outcomes across those pages, with some lessons supporting multiple outcomes. A2 lessons 08 and 19 are interim/review pages, while the four end-of-level activities remain separate. No page should be added, deleted or renumbered solely to equalize counts. Preserve routes and progress keys. Detailed mapping and remaining gaps are in `docs/CURRICULUM-TRACKER.md`.


### A1 core-outcome enrichment — 9 December 2026

Three existing A1 pages were enriched instead of adding or renumbering lessons: A1-15 now includes a simple day/time/place meeting arrangement; A1-23 adds formal help and clarification phrases; A1-18 adds a connected five-sentence model linking daily routine and neighbourhood. These strengthen the mapping to approved A1 modules 22, 23 and 24. Source structure checks passed (balanced `div` and `section` tags on all three edited pages). Qualified Spanish review and live browser/TTS testing remain pending. Detailed content and mapping are in `docs/CURRICULUM-TRACKER.md`.


### Answer-index structural validation — 9 December 2026

A follow-up parser check covered all 144 core lesson question arrays, including both observed schemas (object-based questions and tuple-based questions). For every lesson, the number of parsed question records matched the top-level question-array count. Every parsed question had at least two answer options, and every configured correct-answer index fell within the corresponding option array. **Result: 144/144 lesson files passed this structural check; no out-of-range answer indexes or question-count/parser mismatches were found.**

This validates structural consistency only. It does not establish that the selected answer is semantically correct, that distractors are pedagogically sound, or that feedback/explanations are accurate. Those require content review and browser interaction. No answer keys were changed during this check.


**Navigation repair re-check:** After the successful Pages workflow #1458, fetched all 11 repaired lesson files from the repository and confirmed each contains the expected next-lesson href and a `Next` label (11/11 source checks pass). This confirms the links are present in the deployed branch source. A real browser click-through on the live site remains a separate pending test.


### Core lesson navigation and shared quiz-shell review — 9 December 2026

**Navigation scope:** Inspected the lesson-navigation block in all 144 numbered core lesson pages (A1 25, A2 23, B1–C2 24 each).

- Every interior lesson inspected links to the immediately preceding and following numbered lesson in its level; no skipped or reversed lesson numbers were found.
- First-lesson entry links return to the appropriate course index/previous-level index. Last-lesson transitions point to the corresponding review page for A1, A2, B1, B2, C1 and C2, or to the level overview where the navigation explicitly provides that route.
- Repository tree confirms the six review targets exist: `a1/a1-review.html`, `a2/a2-review.html`, `b1/b1-review.html`, `b2/b2-review.html`, `c1/c1-review.html`, `c2/c2-review.html`.
- C1 lesson 04 contains both the overview link and the next lesson link; the overview is an additional navigation item, not a missing next lesson.
- B2 and C1 final lessons include an overview link plus their review transition; the nav audit distinguishes these rather than treating the overview as the next lesson.

**Shared A1 quiz shell:** Source review confirms answer-option shuffling moves the existing buttons without changing their original `data-a` answer keys; a retry button is appended after quiz submission; and the shared `ssSaveProgress` helper returns true only after a successful write, alerting on invalid existing data or storage failure without overwriting the prior data. This source inspection does not replace runtime keyboard, screen-reader, or browser testing.

**Status:** Static navigation continuity and A1 shared-shell behavior reviewed. Live clicking across all 144 lessons, B1–C2 quiz runtime behavior, keyboard/accessibility and mobile interaction remain pending consolidated QA.


### Answer-option length bias baseline — 9 December 2026

Measured the uniquely longest correct option across every numbered core quiz: **1,131 questions scanned**. Using JavaScript string length on option text (quote delimiters excluded), and counting only cases where the correct option is strictly longer than every distractor (ties excluded), results are:

| Level | Questions | Correct uniquely longest | Rate |
|---|---:|---:|---:|
| A1 | 189 | 57 | 30.2% |
| A2 | 174 | 71 | 40.8% |
| B1 | 192 | 96 | 50.0% |
| B2 | 192 | 95 | 49.5% |
| C1 | 192 | 134 | 69.8% |
| C2 | 192 | 166 | 86.5% |
| Total | 1,131 | 619 | 54.7% |

The trend is strongest in C1/C2. The shared shell randomises displayed option order and preserves `data-a` answer identity, so answer-position patterns are mitigated; option-length cues are not. This is a structural signal only, not a psychometric or semantic distractor review. The earlier reviewer report differs, particularly for B2 (64% vs current 49.5%); methods and source versions may differ, so retain both records pending reconciliation. Repair should be item-level and prioritise C2/C1. Avoid padding distractors or weakening Spanish naturalness just to equalise character counts.


### QA-011 pilot repair — C2 Lesson 03 — 9 December 2026

Revised the distractor wording in all eight questions of `c2/lesson-03.html` to improve plausibility and reduce the unique-longest-correct-answer cue. Prompts, correct-answer indexes, explanations, learning objectives and progress key were preserved. Static recheck: 8/8 question records remain; unique-longest correct answers fell from 8/8 to 0/8. Browser interaction and qualified Spanish-language review remain pending. This is a pilot repair, not a claim that QA-011 is resolved.


### QA-011 C2 pilot batch 1 — post-repair checkpoint — 9 December 2026

Applied targeted distractor revisions in C2 Lessons 03, 05, 06, 07, 09 and 11. Across 48 questions, static recheck confirms all 48 question records remain, all answer indexes are valid, and 0/48 correct answers are uniquely longest (47/48 before repair). No prompts, answer indexes, explanations, objectives or progress keys were changed. The estimated post-batch source rate is C2 119/192 (62.0%) and all-level 572/1,131 (50.6%); initial pre-repair rates remain recorded above as the baseline. QA-011 remains open; C1 is next priority. Runtime and expert language review remain pending.


### QA-011 C2 pilot batch 2 — post-repair checkpoint — 9 December 2026

Extended distractor revisions to C2 Lessons 12, 13, 14, 15, 16, 18, 19 and 20 (64 more questions). Static recheck across the combined 14 repaired C2 lessons confirms 112/112 question records, valid answer indexes and 0/112 uniquely-longest correct options; 107/112 had that cue before repair. Estimated current C2 rate is 59/192 (30.7%), and overall 512/1,131 (45.3%), based on subtracting only the documented repaired items from the initial baseline. QA-011 remains open for ten C2 lessons and all other levels. Structural length balance is not semantic validation; runtime and expert review remain pending.
