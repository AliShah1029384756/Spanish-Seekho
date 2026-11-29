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

The recursive Git tree contained **221 files** at the inspected commit.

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
