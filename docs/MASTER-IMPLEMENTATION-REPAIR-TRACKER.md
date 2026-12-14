# Spanish Seekho — Master Implementation & Repair Tracker

**Phase:** 5 — Master Implementation & Repair Tracker  
**Created:** 29 November 2026  
**Repository:** https://github.com/AliShah1029384756/Spanish-Seekho  
**Branch inspected:** `main`  
**Status:** Repair execution underway; see the dated implementation log for source corrections and remaining verification gates  
**Authority:** This document consolidates, but does not replace, the source evidence in `docs/CURRICULUM-AUDIT-LOG.md` and `docs/PHASE4-CROSS-LEVEL-ANALYSIS.md`.

> **Execution note:** Phase 5 remains the completed planning/evidence stage. The owner has since authorized controlled repairs using this tracker and the captured baseline. Do not repeat completed audit phases; implement only evidence-backed findings and preserve all IDs, routes and learner data.

---

## 1. Purpose and operating rules

This is the central work queue for converting Phase 1–4 audit observations into safe, testable repair batches across A1–C2.

1. Preserve every source finding ID and affected location from the audit log. Consolidated MIR IDs below point back to those IDs; consolidation must never erase a lesson, question, module or reviewer caveat.
2. Distinguish **source-confirmed** issues from **reported—verify**, **needs deeper review**, **optional improvement**, and **preservation-only** items.
3. “Source-confirmed” means the current repository source was inspected and demonstrates the described mismatch. It does not mean the browser, TTS output or deployed site was tested.
4. A reported finding is not automatically a defect. Review the complete question, lesson context, intended learning outcome and Spain usage before changing it.
5. No broad rewrite, lesson renumbering, route change, progress-key change, or migration is permitted as a shortcut.
6. Every repair must have a finding ID, exact source location, minimal change, test evidence and deployment/live-verification record.
7. A GitHub commit is not proof of a successful GitHub Pages deployment. Report source, deployment and live verification separately.
8. The 168-module A1–C2 architecture is the approved planning target (28 per level); it is not proof that 168 modules are implemented, an official CEFR lesson count, accreditation or externally validated proficiency.

### Status vocabulary

- **Confirmed — source:** current repository source visibly demonstrates the issue.
- **Reported — verify:** audit reviewer documented it; full-context maintainer verification remains outstanding.
- **Needs deeper review:** plausible curriculum/quality risk requiring a systematic inventory or pedagogical review.
- **Enhancement:** optional improvement, not a confirmed defect.
- **Preserve:** positive content or working behavior that must not regress.
- **Pending:** not yet repaired. Source corrections and their evidence are recorded in the dated implementation log; source correction, deployment and live verification remain separate states.

### Severity guide

- **Critical:** demonstrably wrong information likely to teach a materially false fact or create a serious learner-impact risk.
- **High:** significant accuracy, progression, assessment, availability or accessibility risk.
- **Medium:** meaningful ambiguity, support gap or consistency issue.
- **Low:** limited copy/clarity issue or optional polish.

Severity and confirmation are independent: a high-severity reported issue still requires verification before implementation.

---

## 2. Repository baseline captured for this tracker

### 2.1 Repository and documents

- Repository: `AliShah1029384756/Spanish-Seekho`
- Default branch: `main`
- Repository is public and the connected GitHub account has push permission.
- Latest commit observed before this tracker was created: `3f02b40ad3cebcb61416fd15ca15e3337052e259` — “Add Phase 4 cross-level curriculum analysis report” (28 November 2026).
- Master audit retrieved: `docs/CURRICULUM-AUDIT-LOG.md`, blob SHA `469e11caa408ff8774bd5971759ccb463ddd1e65`.
- Phase 4 report retrieved: `docs/PHASE4-CROSS-LEVEL-ANALYSIS.md`, blob SHA `7d7729edad6ac1a4afea73257c221a3ad039b1f9`.
- Project guidance in `AGENTS.md` requires reading the specification, handoff, roadmap, lesson playbook, batch plan and curriculum tracker before relevant implementation. These remain governing project documents.

### 2.2 Current structure observed

Top-level source includes `index.html`, `app.js`, `styles.css`, `sw.js`, `manifest.webmanifest`, `assets/`, `tools/`, `a1/`, `a2/`, `b1/`, `b2/`, `c1/`, `c2/` and `docs/`.

The six CEFR level folders exist. The repository also contains the word-explorer tool and project documentation. The current app-shell is static HTML/CSS/vanilla JavaScript; do not introduce a framework or JSON lesson engine as part of this repair plan.

### 2.3 Direct source evidence sampled

| Baseline ID | Location | Evidence observed | Interpretation |
|---|---|---|---|
| BASE-01 | `a1/lesson-22.html`, Colours | Text says “In the plural, add -es” while examples include `azules` and `verdes`. | The examples are fine; the rule is overgeneralized. Vowel-final `verde` takes `-s`; consonant-final `azul` takes `-es`. |
| BASE-02 | `index.html`, A2 card | Homepage says “20 starter lessons are available” and lists only A2 L01–L20 in its visible A2 group. | Conflicts with current A2 directory/service-worker references and audit inventory that include L01–L23. Exact active lesson inventory and index links still need a complete enumeration. |
| BASE-03 | `a1/lesson-15.html`, Part 3, date row | Spanish: “Hoy es miércoles, 18 de noviembre de 2026.” English: “Today is Tuesday…”; audio data: `martes`. | Source-confirmed Spanish/English/audio mismatch. The date 18 November 2026 is Wednesday. Correct target is Wednesday/`miércoles`, subject to final phrase/audio review. |
| BASE-04 | `c2/index.html`, availability/status copy | Residual wording says Units 01–03 / Lessons 01–12 are available, while another statement says all 24 core lessons and four closing modules are available. | Source-confirmed contradictory status copy. |
| BASE-05 | `sw.js` | Cache list includes A1 L01–L25, A2 L01–L23, B1/B2/C1/C2 lesson and closing-module paths, and app-shell assets. | Cache manifest is a preservation-sensitive inventory. It must be reconciled with actual deployed paths during baseline work; presence in the list alone does not prove successful offline operation. |
| BASE-06 | `app.js` | Homepage language preference uses `ss-language`; homepage completion array uses `ss-completed`; speech uses `es-ES` at rate `.85`; service worker is registered from `./sw.js`. | Preserve these behaviors and verify any other level-specific keys before implementation. |
| BASE-07 | `AGENTS.md` | Explicitly requires preserving `ss-language`, `ss-completed`, `ss-a1-done`, Android-first design, RTL correctness, project-relative paths and service-worker cache versioning. | Treat as mandatory engineering constraints. |

**Important count caveat:** The homepage A2 card visibly says 20; `sw.js` references A2 L01–L23; the audit and Phase 4 report describe 23 core lessons. This is enough to confirm a mismatch, but Batch 0 must enumerate actual files, index links, closing modules and progress calculations before deciding the canonical displayed count.

---

## 3. Consolidated findings register

The MIR IDs are stable tracker identifiers. “Source references” retain original audit/Phase 4 IDs so that the full reviewer wording, evidence and caveats remain traceable. Where an item groups multiple related findings, every source ID/location is retained.

### 3.1 Critical factual and content corrections

| Tracker ID | Level / exact location | Evidence and problem | Severity / confidence | Recommended correction | Dependencies | Regression risks | Verification criteria |
|---|---|---|---|---|---|---|---|
| MIR-001 | A1 — `a1/lesson-15.html`, Part 3 date row | Spanish says Wednesday 18 November 2026; English says Tuesday; `data-say` says `martes`. Current source excerpt reproduces all three. | **Critical — Confirmed (source)** | Align English and speech text with Spanish: Wednesday / `miércoles`. Check the date and all visible/audio representations together. | Baseline capture; inspect all date examples and quiz references. | Wrong translation, wrong TTS, quiz inconsistency, accidental change to other weekday examples. | Static assertion for phrase/translation/`data-say`; date calculation check; browser TTS playback on a supported device; deployed-page check. |
| MIR-002 | A1 — `a1/lesson-22.html`, Part 2 Colours | “In the plural, add -es” incorrectly generalizes from `azul → azules`; `verde → verdes` takes `-s`. Current source inspected. | **High — Confirmed (source)** | Explain vowel-final adjective plural `-s` and consonant-final `-es`, with accurate examples. Preserve the existing correct vocabulary and examples. | Review surrounding gender/number explanation and A1 L10–11 agreement teaching. | Overcorrection of examples; confusion with noun plural rules or adjective gender. | Rule/example matrix includes `verde → verdes`, `azul → azules`; quiz and examples agree; no unrelated content changed. |
| MIR-003 | A1/A2 — A1 Spain-offices Part 1; Spain-housing module | Queue vocabulary `el número de cola` reportedly non-standard for intended Spain queue-ticket context; housing note “fianza often 1–2 months” may conflate statutory deposit and additional guarantees. | **High — Reported; housing requires qualified review** | Verify office phrase in exact scenario; consider `número de turno` / `sacar número`. For housing, distinguish statutory deposit from additional guarantees and obtain qualified Spain legal review; do not present language content as legal advice. | Reliable official/local Spain sources; qualified legal review for housing. | Incorrect practical/legal guidance; replacing a valid local term with an overgeneralization. | Source links/date recorded; exact scenario reviewed; legal caveat and distinction approved before publishing. |
| MIR-004 | A1 Spain-transport Part 2 | `un abono de diez viajes` reportedly uses `abono` where a multi-trip ticket is intended; reviewer suggests `bono` or `billete de diez viajes`. | **High — Reported; verify locality/operator** | Verify current transport terminology for the named Spanish context; distinguish multi-trip ticket from pass/subscription. | Official transport operator terminology and locality. | Regional ticket names vary; learner may be taught an overly universal term. | Phrase matches cited operator/context; translation and dialogue remain coherent. |
| MIR-005 | A1/A2 — A1 L20 Part 4; A2 L04/L09 pronunciation rows | Reported inconsistent `veinte` approximation, double stress marking in `a-lo-KHA-MYEN-to`, and potentially misleading `per-DONE`. | **Medium–High — Reported; verify phonetics** | Establish pronunciation notation policy first; correct syllable/stress only after phonetic review. | Pronunciation convention to be established in Batch 5 (MIR-034–MIR-037). | Inconsistent stress markers or false precision in Roman Urdu approximations. | Spanish stress checked; one stressed syllable marked; Roman Urdu/Urdu notation aligned and labelled approximate. |

### 3.2 Inventory, indexing, learner-facing status and structure

| Tracker ID | Level / exact location | Evidence and problem | Severity / confidence | Recommended correction | Dependencies | Regression risks | Verification criteria |
|---|---|---|---|---|---|---|---|
| MIR-006 | A2 — `index.html`, `a2/index.html`, A2 lesson inventory, README, progress and closing modules | Homepage says 20 starter lessons; source inventory/audit reports 23 and service worker references L01–L23. The A2 index/README count and actual file inventory need reconciliation. | **High — Confirmed mismatch; canonical inventory pending** | Enumerate all A2 lesson files, index links, review/project/assessment/readiness modules and progress calculations. Then align all counts and labels. Do not rename files. | Batch 0 complete inventory. | Broken links, false progress percentage, missing lessons, cache omissions, learner confusion. | Automated file/link/count comparison; direct-open L01–L23; progress denominator matches canonical core count; closing modules counted separately. |
| MIR-007 | C2 — `c2/index.html`, status paragraph | “Units 01–03 / Lessons 01–12 available” conflicts with “all 24 core lessons and four closing modules available”. | **Low — Confirmed (source)** | Replace residual partial-availability statement with one accurate status consistent with actual links. | Inventory check. | Incorrect status or accidentally implying unimplemented content. | All 24 links and four closing links enumerated; copy agrees with source and deployed page. |
| MIR-008 | A1/A2/B1 — A1 L19 closing note; A2 L08 closing note; B1 L01 completion message | Stale availability/completion text reportedly claims fewer lessons exist or that future lessons will be added. A1/A2 exact copy must be checked; B1 L01 stale message is reviewer-reported. | **High — Confirmed (source)** | Search all levels and closing modules for “available”, “coming soon”, “in development” and future-tense completion copy; update only stale statements. | MIR-006 inventory; full string search. | Incorrectly claiming incomplete or unavailable content; broken completion flow. | Each statement reconciled against enumerated routes; no stale message remains; no completion state changed. |
| MIR-009 | A1/A2 — end-of-level activities in A1/A2 indexes; A2 review scope statement | A1 has 25 core lesson pages; A2 has 23 core lesson pages mapped to 24 approved core outcomes. Closing activities are separately presented as E1–E4 in learner-facing indexes; planned internal module IDs 25–28 and progress keys remain unchanged. | **High — Confirmed (source)** | Distinguish end-of-level activities from core lesson numbering in learner-facing indexes; retain planned internal module IDs and existing routes/keys. | MIR-006; approved 168-module master plan. | URL/ID breakage, progress-key mismatch, wrong previous/next links. | Core and closing counts are unambiguous in indexes, page headings and tracker; every old route still opens. |
| MIR-010 | A2 — L08, L19, L20, L21–L23 and closing modules | Lesson 20 was labelled “final practice” despite Lessons 21–23 following it; the earlier checkpoint/review pages are interim learning milestones. | **High — Confirmed (source)** | Label Lesson 20 as integrated practice/checkpoint, not the final A2 activity. Keep the true end-of-level readiness activity distinct. | MIR-006, MIR-009; curriculum map. | Confusing navigation, misleading completion claims, disrupted sequence. | A2 journey map matches page titles, navigation and learner-facing status; direct-open remains available. |
| MIR-011 | A2 — L02, L13, L14, L16, L20–L23 | Internal mapping labels were exposed in learner-facing headings, including EXTRA/MODULE and CORE MODULE identifiers. | **High — Confirmed (source)** | Replace exposed planning codes with learner-facing section labels; preserve curriculum mapping in project documentation. | Inventory and module naming convention. | Removing useful unit context or altering script selectors if labels are tied to code. | Search confirms no unintended internal labels; selectors/IDs unchanged; visual hierarchy retained. |
| MIR-012 | A1–C2 — all indexes, lesson navigation, review/project/assessment/readiness pages | Full route, previous/next, duplicate ID, index and module reference integrity has not been comprehensively tested. C1/C2 numbering reportedly aligns and should be preserved. | **Medium — Needs deeper review** | Build route graph and verify all links; preserve C1/C2 consistency unless a specific mismatch is proven. | Baseline route inventory. | 404s, route drift, changed lesson identity. | Every index link resolves; every page direct-opens; previous/next and closing links match intended sequence. |

### 3.3 Grammar progression, prerequisites and CEFR alignment

| Tracker ID | Level / exact location | Evidence and problem | Severity / confidence | Recommended correction | Dependencies | Regression risks | Verification criteria |
|---|---|---|---|---|---|---|---|
| MIR-013 | A2 — demonstratives `este/ese/aquel`, including L19; possessives across A1 L04/L11 and A2 | Source examples used possessive forms beyond `mi` and demonstratives including standalone `aquel` without a clear systematic bridge. | **High — Confirmed (targeted first-use bridges added; full occurrence map pending)** | Continue the occurrence map and check every productive quiz use; first-use explanations now cover possessives and demonstratives in A1 L04/L22, with standalone `aquel` clarified in A2 L19. | Full A1/A2 grammar occurrence map; curriculum tracker. | Duplicated lessons, unplanned level shift, quizzes testing unexplained forms. | Every form used productively has prior explanation or an explicitly labelled preview; examples and quizzes match. |
| MIR-014 | A2 — L03/L07 and other reported occurrences; negative imperative across A2 | `estar + gerundio` appeared before an explicit explanation; the negative imperative `no hables` is reported absent. | **High for gerund bridge — source corrected; Medium for negative imperative — pending outcome review** | A2 L03 now explains estar + gerundio before its first example; A2 L07 includes a reminder. Map remaining occurrences. Add the negative imperative only if the approved A2 outcomes and prerequisites justify it. | A2 grammar map and CEFR outcome check. | Overloading A2; presenting a construction before the learner has the required verb forms. | Explicit explanation, examples, controlled practice and a context task exist before assessment; negative imperative decision is evidence-based. |
| MIR-015 | B1/B2 — B1 L10, L20, L21, L24; B2 L02, L07, L10, L11, L14, L15, L23 | Imperfect, present-perfect and pluperfect subjunctive forms reportedly occur before formation/trigger teaching. Present subjunctive stem/spelling changes may be used without explanation. | **High — Partially source-corrected; full occurrence map remains open** | Build a prerequisite sequence: triggers → present forms and irregular/stem/spelling changes → perfect → imperfect → pluperfect → si-clauses/complex uses. Mark intentional early exposure as recognition/chunk and teach later. | A1/A2 prerequisite map; B1/B2 lesson sequence. | Moving lessons may break routes, IDs, prior references, quiz order or learner expectations. | Occurrence map demonstrates teach-before-test; every first-use exception is labelled and revisited; no unexplained productive assessment. |
| MIR-016 | B2 — L01–L08 compared with reported formal teaching in L09–L12 | Examples such as `vaya a funcionar` (L06) and `sería recomendable que… ampliara` (L07) precede intended grammar lessons. | **High — Cited examples checked; prior cross-level teaching now evidenced; broader sequence review remains open** | Add concise prerequisite bridge, mark preview, or reorder content only after impact analysis. Prefer minimal bridges over renumbering. | MIR-015; B2 route map. | Lesson sequencing changes, duplicated content, broken links. | Learner sees a clear explanation before being expected to produce/test the form. |
| MIR-017 | B1/B2 — B1 L23 reported speech/backshift; B1 L10 si + imperfect subjunctive; B2 extensions | Some constructions may be placed too early for productive B1 outcomes, although recognition exposure can be appropriate. | **Medium — Curriculum judgement; verify against stated outcomes** | Separate recognition from independent production. Confirm CEFR-informed placement using task demands, not keyword occurrence alone. | Curriculum outcomes and expert review. | Artificially delaying useful language or mislabelling valid advanced exposure as an error. | Each level’s can-do outcome, task and assessment demand align; recognition/production expectations are explicit. |
| MIR-018 | B2 — passive/impersonal structures; C1–C2 subjunctive/conditional coverage | Audit reports possible undercoverage or low keyword counts. Keyword counts cannot prove a missing concept. | **Medium–High — B2 passive bridge corrected; C1–C2 functional map remains open** | Inspect explanations, varied examples, productive tasks and quiz use. Build a functional coverage map rather than count words. | MIR-015 grammar map; lesson-level review. | Adding redundant lessons for concepts already adequately taught. | Functional uses and prerequisites are mapped; any gap is evidenced by missing teach/practice/assessment rather than search count. |
| MIR-019 | A1–C2 — `vosotros`, imperative and subjunctive morphology; B1 L19, B2 L06/L13, C1 L16 | Reported vosotros exposure drops after A2; examples exist in selected B1/B2 lessons but explicit imperative/subjunctive teaching is unclear. C1 L16 is a strong regional-variation model. | **High — Partially source-corrected; full A1–C2 map remains open** | Map vosotros pronouns, verb endings, imperative/subjunctive forms and register contrasts; spiral practice naturally through B1–C2. Preserve C1 L16. | Grammar map; register policy; MIR-015. | Inconsistent tú/usted/vosotros audience; regional claims overstated. | A level-by-level map shows where each form is taught, practised and used productively; register is clear. |
| MIR-020 | A1–C2 — grammar and curriculum map | Phase 4 recommends first-use → explicit teach → controlled practice → contextual practice → productive use → spiral review. Current maps are incomplete for several topics. | **High — Partial map recorded; full concept-to-lesson map remains open** | Create a concept-to-lesson map before edits; include articles/agreement, ser/estar/hay, past tenses, gerund, pronouns, subjunctive, conditional, reported speech, imperatives, passive and subordination. | Baseline inventory and approved master plan. | Repetition, skipped prerequisites, accidental curriculum drift. | Every priority concept has a mapped first use, teach point, practice, assessment and later spiral; exceptions are documented. |

### 3.4 Spain-specific vocabulary, register and practical content

| Tracker ID | Level / exact location | Evidence and problem | Severity / confidence | Recommended correction | Dependencies | Regression risks | Verification criteria |
|---|---|---|---|---|---|---|---|
| MIR-021 | A1 — L05/L07/L25; broader A1 education vocabulary | `colegio` reportedly appears late compared with `escuela`; both can be valid depending on context. | **Medium — Source-mapped; intentional spiral confirmed in sampled sequence** | Introduce a concise Spain-oriented distinction naturally; do not label `escuela` universally wrong. | Spain vocabulary map. | False regional rule or unnecessary duplication. | Examples show valid contextual usage; no blanket claim that one term is always incorrect. |
| MIR-022 | A1/A2 — pronunciation/regional notes; A1 L02 | Distinción/seseo/ceceo coverage reportedly oversimplifies regional patterns; A1 consonant overview may omit v/b, ge/gi, gu, qu and ch. | **Medium — Targeted phrase variation committed; broader map partial** | Provide accurate, concise Spain-oriented sound guidance and regional variation without stereotyping or implying a single uniform Spain accent. | MIR-023 pronunciation policy; native-speaker review recommended. | Misrepresenting Spanish regional variation; overloading beginners. | Sound map is accurate, examples are correct, regional qualifications are clear and learner-friendly. |
| MIR-023 | A1–C2 — A1 L07 conversation and vocabulary across levels | Everyday Spain vocabulary `vale`, `tío`, `guay`, `patata`, `zumo`, `me da igual`, `ni idea` reportedly limited or absent in some levels. | **Low — Enhancement / reported gap** | Add selectively where register and CEFR level fit; label colloquial/informal use and avoid turning vocabulary into a checklist. | Vocabulary progression map and register policy. | Overuse of slang; unnatural or regionally narrow examples. | Each addition has context, register label, translation and natural dialogue; no unnecessary repetition. |
| MIR-024 | A1 — L06 café dialogue; L16 directions; L17 shopping; L18 time; A2 L04/L11/L18/L22 | Reported naturalness/register issues: `¿Qué quiere?` in café context; tú/usted command mixing; `mayor/menor` glossed as physical size; `¿Podría llamar un taxi?`; `por la tarde` too narrowly glossed; `oficina de atención ciudadana` institutional wording. | **Medium–High — Reported; context review required** | Review each full dialogue and intended meaning. Distinguish tú/usted; explain `mayor/menor` by context and use `más grande/pequeño` for physical size; choose context-appropriate service phrases. | Native Spain usage review; level outcomes. | Replacing valid expressions with overconfident alternatives; register mismatch. | Each phrase has an identified speaker/audience/context; translation matches intended meaning; alternatives are labelled, not misrepresented as errors. |
| MIR-025 | A2 — L18 `Necesito que venga alguien`; A1 L17 `quisiera`; B1 L20 `quisiera/podría` | Subjunctive/polite-request constructions appear in notes/examples with incorrect or absent grammatical explanation. | **High — Reported; overlapping grammar prerequisite** | Explain `quisiera` as imperfect subjunctive used in a conventional polite-request formula, distinct from conditional `querría`/`podría`; explain or label subjunctive trigger in `necesito que venga`. | MIR-015, MIR-020. | Inaccurate grammar metalanguage or teaching advanced formation prematurely. | All affected explanations distinguish form and function; examples and answer keys consistent. |
| MIR-026 | A1/A2 — Spain-housing, offices, transport and healthcare modules | Legal/administrative content may become outdated or overstate a rule; housing deposit note is a flagged example. | **High where legal/practical; Medium otherwise — Reported** | Establish freshness gate: reliable official Spain source, locality/date, qualified review for legal claims, clear separation of language practice from advice. | Official source research and specialist review. | Learner relies on outdated legal or administrative guidance. | Every practical/legal statement has a dated authoritative source and appropriate caveat; no unsupported universal claim. |

### 3.5 Quiz quality and assessment redesign

| Tracker ID | Level / exact location | Evidence and problem | Severity / confidence | Recommended correction | Dependencies | Regression risks | Verification criteria |
|---|---|---|---|---|---|---|---|
| MIR-027 | A1–C2 — all core quiz banks; C1/C2 48 lessons | Longest correct option reported at A1 36%, A2 43%, B1 51%, B2 64%; C1/C2 sample estimate about 84% of 384 questions. Earlier reviewer figures vary by sample. | **High — Reported statistics; recompute** | Export current quiz bank and calculate correct-option length/position by level. Redesign only biased items with natural plausible alternatives; do not mechanically equalize word counts. | Stable quiz extraction; MIR-015/MIR-020 for prerequisite coverage. | Answer-key index shifts, scoring bugs, new unnatural distractors, completion tracking. | Reproducible report before/after by level; correct answer not systematically signalled by length or position; scoring tests pass. |
| MIR-028 | A1–C2 — all quiz banks; B1 L04 Q4/L11 Q5; B2 L01 Q5 examples | Invalid or obviously ungrammatical distractors reportedly allow guessing (e.g. temporal contradictions such as `vivía mañana`). | **High — Reported; sample verification** | Use grammatically plausible Spanish alternatives that are wrong for a clear contextual/semantic reason. | Native/qualified language review; quiz bank export. | Ambiguous alternatives, answer key errors, difficulty drift. | Each distractor is valid Spanish in some context but clearly wrong in the stated context; rationale explains why. |
| MIR-029 | A1/A2/B1 — A1 L08 Q6, L15 Q4; A1 L18 Q4; A2 L08 Q3, L19 Q8; A2 Review Q4; A2 L10 Q8; B1 L17 Q2/L24 Q2 | Reported valid alternate answers, vague tense context, lifetime-vs-recent experience mismatch, valid politeness distractors and `hemos de/habemos` ambiguity. | **High — Reported; verify each complete item** | Preserve all affected question IDs; add context, accept valid variants, or retarget the learning objective. Never mark a natural valid form wrong just to force one answer. | Full item extraction; grammar map; source IDs QA-001–010 and B12-002/003. | Quiz answer key, explanation, scoring and learner progress. | Two independent reviewers can justify one intended answer from the context; accepted variants are tested; question count/IDs remain stable. |
| MIR-030 | A1–C2 — all quizzes; C2 review eight questions | Tense clue words `ayer`/`mañana` reportedly reveal answers; C2 review explanations reportedly lack “why” explanations. | **High for systemic clueing; Medium for C2 explanation gap — Reported** | Rework clue-dependent items to test meaning in context; add concise answer explanations and relevant distractor reasoning, prioritizing C2 review. | MIR-027–029; content review. | Overly difficult questions or explanations that reveal answers before attempt. | Audit clue dependence; explanation field exists and is accurate; quiz interaction still hides feedback until answer. |
| MIR-031 | B2–C2 — core quiz banks, especially English meta-question stems | Many advanced questions reportedly test English labels/grammar concepts rather than Spanish comprehension or production. | **High — Reported; classify current item bank** | Increase Spanish-primary prompts, contextual cloze, reading/listening comprehension, reformulation and short production tasks with criteria. Keep English as support, not dominant assessment medium. | Grammar map and rubric design; quiz architecture constraints. | Learner language support removed abruptly; quiz scoring no longer objective. | Item-language distribution measured; Spanish task authenticity improves; answer validation and feedback remain accessible. |
| MIR-032 | A1–C2 — review/project/assessment/readiness modules | Speaking/writing self-checklists reportedly lack detailed rubrics in A1/A2 and some advanced modules; B2 reportedly has a useful speaking/pronunciation rubric. | **High — Reported; inspect existing B2 model** | Preserve and adapt the B2 rubric where appropriate. Add level-appropriate criteria, sample outputs and task requirements (completion, range/accuracy, organization, comprehensibility, interaction, register, pronunciation as relevant). | Task inventory; CEFR outcomes; preserve B2 rubric. | Rubric too complex for beginner learners; misleading self-assessment claims. | Every productive task has an understandable checklist/rubric and sample; criteria fit the level and task. |
| MIR-033 | A1 — quiz balance | A1 quizzes reportedly emphasize vocabulary recall more than productive language use. | **Medium — Reported** | Add scaffolded sentence building, contextual completion and practical response tasks alongside recognition items. | Beginner outcome map; quiz redesign architecture. | Overloading A1 or making assessment inaccessible. | A1 outcomes include both recognition and simple supported production; tasks remain mobile-friendly. |

### 3.6 Roman Urdu, Urdu-script pronunciation, translation and TTS

| Tracker ID | Level / exact location | Evidence and problem | Severity / confidence | Recommended correction | Dependencies | Regression risks | Verification criteria |
|---|---|---|---|---|---|---|---|
| MIR-034 | A1/A2 — A1 L01/L02 and pronunciation rows throughout A1/A2 | Reported inconsistent notation for /θ/: Urdu `ث` may be read as /s/; `THEE`, `ث` and `تھ` are mixed. | **High — Policy and targeted A1/A2 corrections committed; device review pending** | Define one learner-safe convention, explain distinción/seseo where relevant, and label approximations as approximate. Test readability with Pakistani Urdu readers if possible. | Pronunciation policy; MIR-022. | Teaching wrong sound or making Urdu script harder to read. | Every affected row follows the documented policy; learner note explains limitations; representative speaker review completed. |
| MIR-035 | A1 L02 and A2 L01–L06 | Spanish `b/v` approximation reportedly alternates between Roman Urdu B and Urdu ب/و, implying a distinction that does not match standard Spanish phonology. | **High — A1/A2 targeted correction committed; full sweep pending** | Teach the shared Spanish /b/ sound family in accessible terms and align Roman Urdu/Urdu examples. | Pronunciation policy. | False claim that Spanish b and v have separate fixed sounds. | All sample words and explanation agree; no contradictory letter-to-sound mapping. |
| MIR-036 | A1 L03/L04/L09/L12/L15/L22–25, Spain modules; A2 L01/L02 | Spanish `j` approximated variously as kh, h, he/ho, khu/hoo. | **High — Targeted A1/A2 corrections committed; full sweep pending** | Choose a consistent Spain Spanish /x/ approximation for Pakistani learners (e.g. kh/خ as an approximation, not an exact equivalent); align examples. | Pronunciation policy and sample review. | Overstating equivalence; accidental changes to vowels/stress. | All listed rows audited; notation is consistent and explicitly approximate. |
| MIR-037 | A1 L05, L21/L22 and related pronunciation rows | `ll` represented as y/yeísmo in some rows and ly in others. | **High — A1 ll/y rows corrected; broader verification pending** | Define target pronunciation model and yeísmo convention; explain regional variation without implying /ʎ/ is impossible. | Spain pronunciation policy. | Incorrectly erasing legitimate regional variation. | All affected words match the declared model; regional note is accurate. |
| MIR-038 | A1 L09 Lahore; A1 Spain-offices NIE/DNI; all `data-say` rows | Silent Spanish `h` guidance/audio may conflict; combined NIE/DNI display reportedly plays only NIE; more general audio text mismatches may exist. | **Medium — A1/A2 static parity corrected; real-device playback pending** | Compare every visible Spanish phrase with `data-say`; align multi-phrase controls; separately test actual es-ES speech output on device. | TTS test device; audio extraction. | Speech speaks stale/wrong text; accents, abbreviations and names mispronounced. | Static phrase/data parity plus real browser playback; limitations of system TTS documented. |
| MIR-039 | A1 L08 onward, A1 L13–18, A2 L13–23 | Urdu-script pronunciation and Roman Urdu support reportedly falls off while pages/header imply support. | **High — Selective A1/A2 support added; full matrix/RTL review pending** | Build support matrix per lesson and section; restore promised help where needed or accurately label deliberate omissions. Avoid forcing unnecessary phonetic transcription into advanced content. | Pronunciation style guide; level support standard. | Overcrowded pages, broken RTL, inconsistent support promise. | Coverage matrix completed; every header matches actual page content; RTL and mobile checks pass. |
| MIR-040 | B1 L01–24; B2 examples and later lessons; C1/C2 dense explanations | B1 early lessons reportedly offer intros/notes but few example translations; B2 explanations exist but phrase translations are reportedly absent; some advanced Roman Urdu is dense/literal. B2 L07–08/L13–24 Roman Urdu was not fully reviewed. | **Medium–High — Phrase-gloss samples confirmed; prose-level review pending** | Define support standard by level/section (full translation, key gloss or optional help); shorten dense explanations without diluting advanced concepts. Review uninspected B2 Roman Urdu. | Language-support policy; reviewer scope completion. | Removing useful scaffolding or making advanced pages excessively verbose. | Sample and coverage review across every B1/B2 lesson; language headers match actual support; learner-facing Roman Urdu is clear. |

### 3.7 Repetition, learning experience and optional enhancements

| Tracker ID | Level / exact location | Evidence and problem | Severity / confidence | Recommended correction | Dependencies | Regression risks | Verification criteria |
|---|---|---|---|---|---|---|---|
| MIR-041 | A2 — L12 vs L03; L15 vs L05/L06; L14 vs A1 L18/A2 L05; B1 L05–07/B2 L05–08 | Obligation, plan and `gustar` teaching reportedly repeats; B1/B2 opinion/argument sequence may overlap. Repetition can be useful if each recurrence deepens skill. | **Medium — Reported** | Map each recurrence to a new function, register, complexity or task. Keep deliberate spiral review; remove only exact redundant teaching. | Curriculum concept map. | Removing useful spaced retrieval or introducing gaps. | Every repeated concept has a documented new outcome or is intentionally marked as review. |
| MIR-042 | B1/B2 — B1 L08/L23; B2 L06/L13/L23; B1 L06/L08; B2 L16/L24 | Similar phrases reportedly repeated nearly verbatim: `Si te he entendido bien...`, `¿A qué te refieres exactamente?`, `A cambio de ampliar el plazo...`. | **Medium — Reported** | Keep useful phrase recycling but vary context and communicative purpose. | Repetition map. | Unnecessary deletion of useful phrase practice. | Phrase reuse map identifies the learning purpose and changed demand each time. |
| MIR-043 | B1–C2 — core lesson structure | Uniform 12-phrase/eight-question structure reportedly risks monotony at advanced levels. | **Low — Capstone task variety improved; core lesson template retained** | Preserve familiar navigation/outcomes but vary task formats: source comparison, case analysis, role-play, debate, audio response and short writing. | Product UX review; assessment redesign. | Inconsistent page experience or increased complexity without learner benefit. | Task variety improves without breaking navigation or mobile layout. |
| MIR-044 | C2 — review module | Marked Spanish examples reportedly sparse compared with other closing modules. | **Low — Model excerpt added; duplicate TTS controls removed** | Verify example density; add selected models only if the review module lacks enough Spanish for transfer practice. | C2 closing-module audit. | Unnecessary padding or duplication. | Examples directly support review outcomes and are not copied without purpose. |
| MIR-045 | C1/C2 — sampled advanced lessons | Some abstract Roman Urdu explanations reportedly dense or literal; some examples slightly textbook-formal. | **Low–Medium — Reported / sampled** | Edit only the densest sections for conversational clarity and add natural alternatives where register allows. Preserve advanced content and positive explanations. | Language support policy; native-speaker review recommended. | Simplifying away nuance or changing intended register. | Meaning and register retained; examples are context-appropriate. |
| MIR-046 | A1–C2 — curriculum-wide vocabulary and Spain map | Phase 4 proposes a vocabulary progression inventory and Spain Spanish feature map (distinción/seseo, vosotros, tú/usted, idioms, transport/admin terms). | **Low — Feature map created; vocabulary inventory remains selective** | Build as a mapping aid, not a new lesson requirement. Use it to guide selective recycling and avoid raw word-count targets. | MIR-020, MIR-023. | Turning optional features into unnecessary curriculum bloat. | Map shows first introduction, register, regional note, spiral practice and assessment where relevant. |
| MIR-047 | A1–C2 — listening/speaking/writing tasks | Listen buttons/TTS alone do not constitute listening assessment; Phase 4 recommends graded audio comprehension and speaking/writing exemplars. | **Medium — Enhancement / skill evidence gap** | Add feasible listening comprehension checks and task exemplars/rubrics where the platform can support them without paid APIs. | Assessment redesign; TTS limitations and mobile UX. | Overstating speech recognition or listening capability; device-dependent audio. | Listening tasks test comprehension, not just playback; production tasks include criteria and sample output. |

### 3.8 Technical, accessibility and preservation-sensitive verification

| Tracker ID | Level / exact location | Evidence and problem | Severity / confidence | Recommended correction | Dependencies | Regression risks | Verification criteria |
|---|---|---|---|---|---|---|---|
| MIR-048 | Whole repository — app shell, all lesson pages, `app.js`, level scripts | Language switching and persistence need complete source/live verification. Homepage `app.js` stores `ss-language`; README says homepage supports Roman Urdu/Urdu/English, but lesson-page translation scope may differ. | **Medium — Needs verification** | Document actual scope per page type; preserve existing stored preference and ensure Urdu RTL with Spanish/Latin text direction handled correctly. | Full app/page inventory. | Lost preference, incorrect RTL/LTR, falsely promising full translation. | Switch Roman Urdu/Urdu/English; reload; verify persistence, text direction, mixed-script readability and truthful labels. |
| MIR-049 | Whole repository — `sw.js`, `manifest.webmanifest`, app-shell assets and all lesson routes | Service worker lists many pages and uses a named cache. Cache coverage, update behavior and offline operation have not been verified on a real browser/device. | **High QA priority — Not a confirmed bug** | Check every listed path exists; verify install/activate/fetch behavior, cache version bump for app-shell changes, offline fallback and stale-cache removal. | Baseline route inventory; supported Android browser. | Broken offline pages, stale content, cache installation failure. | Cache paths all resolve; online first visit works; offline revisit works for intended pages; new version replaces old cache; no claim beyond tested scope. |
| MIR-050 | Whole repository — all lesson files, progress scripts and `localStorage` | Existing IDs/routes and local progress are preservation-critical. `AGENTS.md` names `ss-language`, `ss-completed`, `ss-a1-done`; additional level-specific keys must be discovered. This is a risk, not a confirmed defect. | **Critical preservation constraint — Not a current defect** | Inventory every storage key and DOM/quiz identifier before editing. Avoid key/schema changes; if unavoidable, design and test a backward-compatible migration with explicit approval. | Baseline storage inventory and test data. | Learner progress loss, completion reset, duplicate completion, wrong progress percentage. | Seeded pre-change storage survives update; completion remains correct; no key removed or reset; migration tests if approved. |
| MIR-051 | Whole repository — responsive layout, keyboard/accessibility, RTL and audio controls | Mobile, RTL, accessibility and TTS live checks are not complete. | **High QA priority — Not a confirmed bug** | Test Android-first layout, desktop, keyboard/focus, labels, contrast, zoom, touch targets, reduced motion and RTL. Fix only observed defects. | Device/browser QA; no extra app installation required. | Visual regressions, inaccessible controls, RTL overflow. | Test matrix completed with device/browser/version and pass/fail evidence; screenshots/notes retained. |
| MIR-052 | Whole repository — all routes, source and GitHub Pages deployment | No comprehensive route/source-vs-live comparison has been performed in Phase 4. | **High QA priority — Not a confirmed bug** | For each approved repair batch, compare source commit with GitHub Pages, check deployment status and inspect changed pages live. | Tests pass; commit SHA known. | Claiming deployment succeeded when only a commit exists; stale cached site. | Deployment status successful; live URL reflects commit; hard-refresh/cache check; affected pages and neighboring routes verified. |

---

## 4. Cross-level source finding crosswalk

This section guarantees traceability to the source registers. Do not delete original source findings when marking a MIR item complete.

### 4.1 Master audit IDs retained

- **Quiz findings:** QA-001–QA-016.
- **Spain-specific language:** ES-001–ES-007.
- **Potential CEFR gaps:** CEFR-001–CEFR-006.
- **Lesson text/content:** TXT-001–TXT-008.
- **Pronunciation:** PRON-001–PRON-011.
- **Naturalness/register:** NAT-001–NAT-010.
- **Pedagogy/structure:** PED-001–PED-006.
- **Additional coverage observations:** GAP-001–GAP-009.
- **B1/B2 audit:** B12-001–B12-006.
- **C1/C2 audit:** C12-001–C12-018.

### 4.2 Phase 4 consolidation IDs retained

- **Confirmed source issues:** CONF-01–CONF-03.
- **Progression:** PROG-01, PROG-02, PROG-03, PROG-04, PROG-05, PROG-06, PROG-07, PROG-08, covering subjunctive prerequisites, B2 teach-before-use ordering, reported speech/backshift, gerund/pronoun/demonstrative/possessive/imperative bridges and progression concerns.
- **Coverage:** GAP-01 onward, including Spain vocabulary and practical/legal material.
- **Assessment:** ASSESS-01–ASSESS-08.
- **Language/pronunciation:** LANG-01–LANG-10.
- **Structure:** STRUCT-01–STRUCT-06.
- **Technical consistency:** TECH-01–TECH-10.
- **Optional enhancements:** OPT-01–OPT-06.
- **Positive strengths:** Phase 4 Category 9 and C12-005/C12-006/C12-008/C12-013/C12-017.

**Crosswalk rule:** The consolidated MIR rows are the implementation queue; the original IDs remain the evidence trail. Overlapping source findings are intentionally grouped (for example QA-002/TXT-006/B12-001 under polite-request grammar; QA-011/C12-001/C12-011 under answer-length bias; PRON-010/011/PED-001/LANG-06 under support coverage). Do not create duplicate fixes for the same underlying issue.

---

## 5. Repair batches and dependency order

The following order is recommended. It is a dependency plan, not authorization to begin edits before the tracker review gate.

| Batch | Name | Findings | Work | Entry dependencies | Exit gate |
|---|---|---|---|---|---|
| 0 | Baseline inventory and evidence freeze | BASE-01–07; MIR-006, 008–012, 020, 048–052 | Enumerate all core lessons and closing modules; capture routes, hashes, progress keys, indexes, quiz schema/statistics, cache paths, current live baseline and source-vs-live state. | None | Canonical six-level inventory, route map, storage map, quiz extraction and test baseline documented. |
| 1 | Critical factual, translation and practical-content corrections | MIR-001–005, 003–004, 026 | Correct verified factual mismatch; verify Spain practical terminology and legal statements with authoritative sources. | Batch 0; source and qualified review where applicable | Each changed phrase has evidence, matching translation/audio and review record. |
| 2 | Indexing, counts, labels and documentation consistency | MIR-006–012 | Align homepage/index/README/lesson counts/status copy; clarify core vs closing labels; remove verified internal planning labels; verify navigation. | Batch 0 inventory | All indexes and copy match canonical inventory; routes and IDs unchanged. |
| 3 | Grammar prerequisites and CEFR progression | MIR-013–020, 025 | Map first-use/teach/practice/assessment; repair highest-risk demonstratives, possessives, gerund, subjunctive and register bridges. | Batch 0; Batch 2 labels/counts where relevant | No unexplained productive test of priority forms; progression reviewed across adjacent levels. |
| 4 | Quiz quality and productive assessment | MIR-027–033, 047 | Recompute current metrics; fix ambiguous/invalid items; reduce answer-length cueing; increase Spanish-primary tasks; add rubrics/exemplars. | Batches 0–3 (especially grammar map) | Before/after metrics, answer-key validation and productive-task rubrics pass. |
| 5 | Roman Urdu, Urdu and pronunciation consistency | MIR-022, 034–040, 045, 048 | Approve notation policy; audit translations/pronunciation coverage; align Roman Urdu, Urdu script, Spanish and TTS; review B1/B2/advanced support. | Batch 0; Spain/register and grammar policies | Coverage matrix complete; representative native/learner review; RTL and TTS checks pass. |
| 6 | Spain vocabulary, register and deliberate spiral | MIR-019, 021–026, 041–046 | Strengthen vosotros and regional/register progression; selectively add everyday Spain vocabulary; distinguish useful repetition from duplication. | Batches 3 and 5 | Each addition has context, CEFR purpose, register and no unnecessary duplication. |
| 7 | Technical, mobile, offline and final regression | MIR-012, 038, 048–052 | Test routes, localStorage, language switching, quizzes, service worker, offline, responsive UI, accessibility and source/live parity. | All approved repair batches | All release gates pass; unresolved issues documented; deployment and live verification evidence recorded. |

### 5.1 Recommended priority within batches

1. Fix the source-confirmed A1 date mismatch and A1 adjective plural rule after baseline snapshot.
2. Reconcile A2 20-vs-23 and C2 12-vs-24 status copy after exact inventory.
3. Check stale A1/A2/B1 completion messages and A2 closing-module labels.
4. Map subjunctive teach-before-use and B2 L01–08/L09–12 sequencing before quiz changes.
5. Recompute quiz metrics from current source before selecting questions for redesign.
6. Approve pronunciation notation before bulk edits to Roman Urdu/Urdu rows.
7. Perform mobile/live/offline regression only after source changes have passed structural checks.

---

## 6. Preservation checklist — mandatory before any implementation

### Curriculum and identity
- [ ] Preserve all existing A1–C2 lesson IDs and filenames.
- [ ] Preserve existing lesson URLs and direct-open access.
- [ ] Preserve the approved curriculum architecture and current useful lesson content.
- [ ] Preserve Spain/Castilian orientation; qualify regional variation accurately.
- [ ] Preserve Roman Urdu as the default teaching experience where currently implemented.
- [ ] Preserve Urdu-script and English support where present; do not falsely promise full page translation if a switch only changes selected interface text.
- [ ] Preserve valid Spanish alternatives and natural variants; do not mark them wrong to force a single answer.
- [ ] Preserve C1 L16 regional-variation strengths and C2 L03 Peninsular idiom strengths.
- [ ] Preserve B1 narrative progression, B2 argument/narrative complexity and advanced C1/C2 discourse strengths.
- [ ] Preserve the no-paid-API/free-access principle and static architecture.

### Learner data and behavior
- [ ] Preserve `localStorage` key `ss-language`.
- [ ] Preserve `localStorage` key `ss-completed`.
- [ ] Preserve `localStorage` key `ss-a1-done`.
- [ ] Discover and preserve every additional level-specific progress key.
- [ ] Preserve existing completion state and progress counters.
- [ ] Preserve quiz IDs, answer validation, scoring and feedback behavior unless a tested change is explicitly approved.
- [ ] Preserve language preference across reloads.
- [ ] Preserve Urdu RTL and Spanish/Latin-script LTR direction in mixed content.
- [ ] Preserve listen controls and ensure each `data-say` matches the visible Spanish phrase.
- [ ] Preserve open lesson navigation; do not add completion gates.

### Technical and experience
- [ ] Preserve `index.html`, `app.js`, `styles.css`, `manifest.webmanifest`, `sw.js` behavior.
- [ ] Preserve the current static HTML/CSS/vanilla-JS architecture unless a separately justified decision is approved.
- [ ] Preserve project-relative GitHub Pages paths.
- [ ] Preserve service-worker cache coverage and increment cache version when relevant app-shell assets change.
- [ ] Preserve offline fallback behavior within its tested scope.
- [ ] Preserve mobile-first layout and touch usability.
- [ ] Preserve keyboard operation, focus visibility, semantic labels, contrast and reduced-motion support.
- [ ] Do not introduce paid APIs, mandatory accounts, unnecessary dependencies or another required Android application.
- [ ] Keep CEFR-informed/non-accredited claims honest; do not imply official CEFR certification.

---

## 7. Verification plan

### 7.1 Source and structural checks

- Enumerate actual files in each level: core lessons 01–24 where present, any level-specific count variation, and four closing modules.
- Compare file inventory against level index links, homepage cards, README, curriculum tracker, progress denominator and service-worker list.
- Check missing files, broken relative links, duplicate HTML IDs, duplicate question IDs, broken previous/next links and incorrect unit references.
- Search stale status strings, internal planning labels, “coming soon”, “in development”, outdated lesson counts and contradictory completion messages.
- Extract quiz arrays into a reproducible dataset; calculate per level:
  - total questions and answer-key validity;
  - correct-option position distribution;
  - correct-answer length and longest-option rate;
  - stem language (Spanish/English);
  - distractor grammar/context plausibility;
  - explanation/why-field coverage;
  - duplicate and near-duplicate questions.
- Extract grammar occurrences and classify each as first exposure, explicit teaching, controlled practice, contextual practice, assessment or later spiral.
- Compare visible Spanish phrase, English translation, Roman Urdu, Urdu-script pronunciation and `data-say` values.
- Inventory all localStorage keys and progress writes before modifying lesson scripts.
- Check `sw.js` cache paths against repository files; verify cache version behavior.

### 7.2 Content and pedagogical checks

- A1: survival phrases, basic sentence/question construction, agreement, pronunciation and simple practical tasks.
- A2: simple past events/habits, plans, comparisons, requests, routine services and connected descriptions.
- B1: connected narratives, explanations, opinions, conversation management and supported complex forms.
- B2: nuanced argument, negotiation, narrative perspective and complex input with explicit prerequisite teaching.
- C1: flexible stance, inference, register, cohesion, synthesis and mediation.
- C2: fine semantic distinctions, rhetorical precision, synthesis across sources and audience-appropriate output.
- Verify every claimed learning outcome has an example/model, practice opportunity and observable assessment evidence.
- Check recognition versus independent production expectations separately.
- Ask a qualified Spain Spanish reviewer to assess disputed naturalness, register, regional vocabulary and pronunciation notation where feasible.

### 7.3 Browser/device and live checks

- Use the existing Android phone/browser workflow; do not require the owner to install another app.
- Open every level index and representative lessons on mobile; check desktop layout where available.
- Confirm direct lesson URLs, previous/next/index navigation, closing modules and progress indicators.
- Switch Roman Urdu ↔ Urdu ↔ English where supported; reload and confirm preference persistence.
- Check Urdu RTL, Spanish LTR and mixed-script punctuation/layout.
- Play representative TTS examples, including accents, numbers, names, abbreviations and corrected date row.
- Verify service-worker install/activate/cache refresh and offline revisit on a supported browser.
- Test keyboard focus, button names, touch target sizes, zoom, contrast and responsive wrapping.
- Compare deployed GitHub Pages content with the exact source commit after deployment.

### 7.4 Release gates

A repair batch is not complete until all applicable gates pass:

- [ ] Finding ID and exact changed location recorded.
- [ ] Evidence and status are accurate; no reported issue silently promoted to confirmed.
- [ ] Only intended files/sections changed.
- [ ] Relevant static/source checks pass.
- [ ] Quiz answer keys, scoring, explanations and progress behavior pass.
- [ ] Adjacent lesson progression reviewed.
- [ ] Language switching and RTL pass where affected.
- [ ] Existing localStorage data survives.
- [ ] Mobile/browser checks pass where applicable.
- [ ] Service-worker cache updated and offline test passes where applicable.
- [ ] GitHub commit SHA recorded.
- [ ] Deployment status confirmed separately.
- [ ] Live URL checked after deployment.
- [ ] Remaining limitations and rollback path documented.

---

## 8. Batch completion log

Do not pre-fill a batch as complete. Add an entry only after evidence exists.

| Batch | Status | Finding IDs closed | Changed files | Tests / results | Commit | Deployment / live check |
|---|---|---|---|---|---|---|
| 0 — Baseline | Pending | — | — | — | — | — |
| 1 — Factual/content | In progress — MIR-001 and MIR-002 source fixes committed; MIR-003–005 remain | MIR-001, MIR-002 (source correction; closure pending deployment/live checks) | `a1/lesson-15.html`, `a1/lesson-22.html` | Source assertions passed: Wednesday/miércoles aligned across Spanish, English and `data-say`; adjective plural rule distinguishes consonant `-es` from vowel `-s`; quiz, IDs and progress code untouched | `e8f749a5a4d86c448b2c1a2dbfedfb049942c12`; `eb48c69881a22bf0be18ac641206197406d63125` | Latest Pages run `47065669542` queued at log update; live verification pending |
| 2 — Index/docs | Pending | — | — | — | — | — |
| 3 — Grammar progression | Pending | — | — | — | — | — |
| 4 — Assessment | Pending | — | — | — | — | — |
| 5 — Multilingual/pronunciation | Pending | — | — | — | — | — |
| 6 — Spain/register/spiral | Pending | — | — | — | — | — |
| 7 — Regression/release | Pending | — | — | — | — | — |



### 8.1 Incremental repair progress — 3 December 2026

**Batch 1 is in progress.** Two source-confirmed A1 findings have received minimal source corrections:

- **MIR-001 — A1 Lesson 15:** the English translation now says “Today is Wednesday, 18 November 2026”, and the speech text now says `miércoles`, matching the existing Spanish sentence. The Spanish phrase itself was preserved.
- **MIR-002 — A1 Lesson 22:** the plural explanation now distinguishes consonant-final adjectives (`azul → azules`) from vowel-final adjectives (`verde → verdes`). Existing examples were preserved.

**Source checks passed:** the updated files were fetched again from GitHub; assertions confirmed the Spanish, English and speech weekday agree, the old Tuesday mismatch is absent, and both plural endings and examples are present. Lesson URLs, quiz questions/keys, completion IDs and progress logic were not changed.

**Commits:** `e8f749a5a4d86c448b2c1a2dbfedfb049942c12b` (MIR-001) and `eb48c69881a22bf0be18ac641206197406d63125` (MIR-002).

**Release status at this update:** GitHub Pages run `47065669542` was queued. These findings are not marked fully closed until deployment and live-page verification are confirmed. MIR-003–005 remain pending; proceed to them only after the current release gate is resolved.

### Finding closure template

For each closed MIR item, record:

- Finding ID and original source IDs:
- Final confirmation status:
- Exact files/sections changed:
- Change summary:
- Tests and evidence:
- Adjacent-level/regression check:
- Commit SHA:
- Deployment status:
- Live verification URL/date/device:
- Remaining limitation or rollback note:

---

## 9. Known limitations and outstanding verification

1. Phase 1–4 source documents include reviewer-reported findings with different levels of coverage. The audit log states A1–A2 quiz review covered 440 items, but full Urdu pronunciation line-by-line review was not completed.
2. B1–B2 review reports all B1 lessons read, but B2 Roman Urdu explanations in L07–08 and L13–24 were not fully reviewed; quiz manual review was partial (automated checks plus approximately 85 manually inspected items).
3. C1–C2 review structurally extracted all 48 core lessons and eight closing modules and parsed 384 core quiz questions; deep manual linguistic review was representative rather than sentence-by-sentence for every lesson.
4. Phase 4 did not perform a complete line-by-line audit of all 144 core lessons, all quizzes, all modules or all learner-facing flows.
5. No Phase 4 browser walkthrough, deployed-site QA, Android device test, TTS playback, offline test or native-speaker panel review was completed.
6. Quiz statistics are reviewer-reported and must be recomputed from the current source before decisions.
7. Keyword counts do not prove that a grammar concept is absent or adequately taught.
8. Housing/legal and administrative information requires authoritative current sources and, where relevant, qualified Spain legal review.
9. The exact canonical A2 core lesson count must be confirmed by enumerating repository files and route links; do not infer it from a single page or cache list.
10. The tracker retains the original planning evidence and now also records dated implementation updates. A source correction is not proof of deployment or live verification.

---

## 10. Phase 5 acceptance checklist

- [ ] Latest master audit retrieved from GitHub and read.
- [ ] Latest Phase 4 report retrieved from GitHub and read.
- [ ] Repository structure and representative source files inspected.
- [ ] Source-confirmed Phase 4 findings represented.
- [ ] Reported findings retained with original IDs and verification caveats.
- [ ] Duplicate issues consolidated without losing affected locations.
- [ ] Each MIR item has severity, confidence, recommendation, dependencies, regression risks and verification criteria.
- [ ] Repair batches ordered by dependencies.
- [ ] Preservation checklist included.
- [ ] Verification plan includes source, pedagogical, browser, mobile, language, offline, regression and live checks.
- [ ] Tracker fetched again from GitHub after creation and checked for content integrity.
- [ ] Latest commit and file status recorded.
- [ ] No curriculum implementation or deployment performed as part of Phase 5.

**Phase 5 exit condition:** the tracker is complete, fetched back and verified; the owner has reviewed the consolidated plan; the baseline inventory and dependency order are clear. Only then should the project move to the first authorized repair batch.

---

**Project principle:** Spanish Seekho ko dobara se likhna maqsad nahi. Existing strong curriculum, Spain-oriented identity, Pakistani learner support, useful examples, learner progress and mobile-first experience ko preserve karte hue accuracy, coherence, assessment quality and reliability improve karni hai.

---

## Implementation progress log — 3 December 2026

The owner authorised implementation from the saved tracker and asked that completed audit phases not be repeated. Work is proceeding from existing findings; source, deployment and live-site verification are tracked separately.

### Batch 1 — MIR-001 and MIR-002

- **MIR-001 — A1 Lesson 15:** corrected the English weekday translation and TTS data-say value to Wednesday / miércoles, matching the existing Spanish sentence. Source assertions passed after re-fetch.
- **MIR-002 — A1 Lesson 22:** clarified adjective plurals: vowel-final adjectives take -s (verde → verdes); consonant-final adjectives take -es (azul → azules). Existing examples were preserved. Source assertions passed after re-fetch.
- Commits: e8f749a5a4d86c448b2c1a2dbfedfb049942c12b, eb48c69881a22bf0be18ac641206197406d63125.
- GitHub Pages run 47065746227 completed successfully for commit f65d8bf8a6433becb7c3af04dfbf0a6f3afd3f21. Final live-page content verification is intentionally deferred to the consolidated end review, per owner instruction.
- **MIR-003–005:** not changed without adequate evidence. Office terminology, locality/operator-specific ticket naming, housing-deposit information and pronunciation notation require their stated authoritative or qualified review; no speculative substitutions are being made.

### Batch 2 — MIR-006 and MIR-007

- **MIR-006 — A2 inventory/index consistency (partial):** repository inventory confirms lesson-01.html through lesson-23.html and four separate closing modules. The homepage previously linked only 01–20 and described A2 as 20 lessons. The homepage now links 01–23, labels the count as 23 core lessons, and includes lessons 21–23. The A2 index metadata and introductory count now agree.
- Added an A2 core-progress display based on the existing ss-a2-done entries (lesson-01 through lesson-23). The four closing activities continue using the separate ss-a2-end-done key. No existing key, lesson URL, lesson ID, quiz or completion threshold was changed.
- Fixed the A2 homepage directory's path-grid closing tag so all 23 lesson cards remain within the same grid container.
- Source commit: 38a9bb3061e87bc1418f36d34a431b288842c38e.
- **MIR-007 — C2 status copy:** repository inventory confirms 24 core lesson files and four closing-module files. Replaced the contradictory “Units 01–03 / Lessons 01–12” sentence with one accurate six-unit availability statement. Core lesson links and closing-module links were source-counted before the copy change.
- Automated source assertions: homepage A2 core links = 23; A2 index core links = 23; original A2 links 01–20 retained; new links 21–23 present; progress reads ss-a2-done; separate closing progress remains ss-a2-end-done; C2 core links = 24 and four closing routes remain listed.
- C2 and documentation updates are included in the commit associated with this log. Live-page verification remains deferred to the consolidated end review.

**Current state:** MIR-001 and MIR-002 source-corrected; MIR-006 partially source-corrected; MIR-007 source-corrected. Do not mark any of these live-verified until the final consolidated review. Continue only with remaining tracker findings; keep MIR-003–005 open until their evidence/review gates are met.

### MIR-008 — stale completion/availability messages

- A1 Lesson 19 no longer says that only Lessons 01–20 are available; it now states the verified 25-core / four-closing inventory while retaining the non-certification caveat.
- A2 Lesson 08 no longer says only Lessons 01–08 are available; it now states the verified 23-core / four-closing inventory while retaining the non-certification caveat.
- B1 Lesson 01 no longer says the remaining lessons will be added; it now directs learners to the existing course index for core lessons and closing modules.
- Only the three stale learner-facing sentences changed. Lesson URLs, quiz questions, answer keys, completion thresholds and progress keys were preserved.
- Source assertions and re-fetch checks passed. Commit recorded in the next repair update.

### MIR-009–011 — A2 sequence and learner-facing labels

- **MIR-009:** A1 and A2 index badges for the four separately tracked end-of-level activities now read E1–E4 instead of 25–28. The activity pages retain their planned module IDs 25–28, existing URLs and local progress IDs. The A2 review now explicitly distinguishes 24 approved core outcomes mapped across 23 core lesson pages.
- **MIR-010:** A2 Lesson 20 is now titled “Integrated A2 practice & checkpoint” in the lesson page, A2 index and homepage directory. It no longer implies the course ends before Lessons 21–23; the separate readiness activity remains the actual end-of-level checkpoint.
- **MIR-011:** Removed exposed internal module-mapping codes from A2 L02, L13, L14, L16 and L20–L23. Extra content is labelled as extra practice or integrated practice; Lessons 21–23 retain their lesson numbers without internal CORE MODULE codes. The A2 index now uses learner-facing “Lesson available” labels.
- Curriculum mapping remains in project documentation. Existing lesson routes, page IDs, quiz logic, completion thresholds, localStorage keys and module-25–28 progress identifiers were not changed.
- Source assertions: A1/A2 index closing badges = E1–E4; all eight closing links and endStatus IDs remain; A2 Lesson 20 has no “final practice” title; A2 pages contain none of the targeted internal labels; A2 review distinguishes 24 outcomes from 23 lesson pages.

### MIR-013–014 — grammar prerequisite bridges

- **MIR-013:** A1 Lesson 04 now explains mi/mis, tu/tus, su/sus and nuestro/nuestra/nuestros/nuestras before the family vocabulary examples. A1 Lesson 22 explains the full este/ese/aquel demonstrative family before esta camisa; A2 Lesson 19 clarifies standalone aquel in the comparison example. Source re-fetch checks passed.
- **MIR-014:** A2 Lesson 03 now teaches present-tense estar + gerundio, regular -ando/-iendo formation and the estar forms before ¿Qué estás estudiando? A2 Lesson 07 includes a reminder at Estoy tomando otros medicamentos. Source re-fetch checks passed.
- The reported negative imperative gap (no hables) has not been patched: its placement depends on the approved A2 outcomes and prerequisite sequence. It remains open pending that curriculum decision.
- No quiz arrays, answer keys, thresholds, lesson IDs, URLs or localStorage progress keys were changed. Full occurrence mapping and learner/browser review remain outstanding.

### MIR-015–016 — targeted prerequisite map and repairs

Source mapping of the reported occurrences confirms:
- **Imperfect subjunctive:** B1 L10 introduces the `si + imperfect subjunctive + conditional` pattern and contains a quiz and productive prompt, but previously deferred formation. It now explains the `ellos/ellas preterite -ron + -ra` formation with `vivieron → viviera` and `tuvieron → tuviera`. This supports later B1 L20 (`enviara`) and B2 L02 (`llegara`), B2 L07 (`ampliara`) and B2 L14 (`enviara`).
- **Pluperfect subjunctive:** B2 L10 previously named `hubiera conocido` / `hubiera recibido` before explaining its formation. It now teaches the imperfect-subjunctive forms of `haber` plus a past participle and distinguishes the function; B2 L11 remains the fuller conditional practice lesson.
- **Present perfect subjunctive:** B2 L15 previously assessed `hayan influido` without teaching the compound form. It now explains `haya... + participle`, meaning/use, and distinguishes it from existential `haya` as in `haya retrasos`. B2 L23 later reuses the same form in emotional-response and clarification contexts.
- **Present subjunctive:** B1 L21 explicitly teaches regular endings and common irregular forms before B1 L24 and B2 L06/L09/L12 uses. The B2 L06 `vaya a funcionar` report is therefore not a missing prerequisite once the cross-level map is considered.

MIR-016's cited B2 L06/L07 examples are not ahead of all formal teaching: their present-subjunctive and imperfect-subjunctive prerequisites are taught earlier in B1 L21 and the corrected B1 L10 respectively. No lesson order or route was changed. Source checks re-fetched all three changed pages; quiz arrays, answer keys, IDs, thresholds and progress keys remain intact. Full programme-wide grammar occurrence mapping remains open for the later Phase 7 review.

### MIR-017–019 — targeted cross-level review (3 December 2026)

- **MIR-017:** B1 L10 now has an explicit imperfect-subjunctive formation bridge before its hypothetical production prompt. B1 L23 reported-speech examples use indicative backshift (for example `había cambiado`), not a subjunctive construction; no unsupported correction was made. The remaining B1/B2 level-placement judgement is retained for qualified curriculum review rather than changing valid content on keyword evidence alone.
- **MIR-019 (partial):** B1 L19 uses present-subjunctive need/recommendation phrases, including the Spain-oriented `No hace falta que os reunáis`, before B1 L21's systematic grammar lesson. Added a clearly labelled preview before the first cited use, including the `vosotros + os + -áis` form and a cross-reference to B1 L21. B2 L13 already uses `vosotros` forms in collaborative presentation; added a concise Spain-register note for affirmative `-d` imperatives, negative subjunctive imperatives and formal `ustedes` contrast. C1 L16's regional-variation explanation remains unchanged.
- The targeted source map confirms the progression: B1 L19 preview → B1 L21 systematic present-subjunctive endings → B2 L13 contextual vosotros/imperative spiral → C1 L16 regional/register comparison. This is a partial correction of the cited examples, not closure of the full A1–C2 vosotros/imperative map.
- Source assertions passed after re-fetch. No lesson IDs, URLs, quiz arrays, answer keys, thresholds or progress keys changed.

### MIR-018 and MIR-020 — source evidence and partial grammar map

- **Passive/impersonal se (MIR-018):** B2 L03 used `no se ha podido confirmar` in a reporting task before the dedicated B2 L04 explanation. Added a short labelled preview before the B2 L03 example and linked it forward to B2 L04. B2 L04 explicitly teaches `ser + participle`, passive/impersonal `se + third-person verb`, plural agreement, and checks agreement in its quiz. The B2 passive/impersonal component is therefore covered after this bridge.
- **C1–C2 subjunctive/conditional (MIR-018):** representative source checks found functional use in C1 L10 (conditional inference), C1 L20 (probability/stance with subjunctive) and C2 L16/L20 (conditional interpretation and qualification). No source-confirmed missing-concept defect was established from these samples; complete function-to-task mapping remains open. No content was added solely to increase keyword counts.
- **MIR-020 — targeted map (partial):** present subjunctive: B1 L19 preview → B1 L21 explicit forms/irregulars → B1 L24 and B2 L06/L09/L12 spiral; imperfect subjunctive: B1 L10 explicit formation → B1 L20 and B2 L02/L07/L14 reuse → B2 L11 fuller conditional practice; pluperfect subjunctive: B2 L10 formation preview → B2 L11 extended counterfactual practice; present perfect subjunctive: B2 L15 formation/meaning → B2 L23 later contextual reuse; passive/impersonal `se`: B2 L03 preview → B2 L04 explicit teaching and quiz.
- This is a targeted map for the findings inspected, not a completed A1–C2 grammar map. Other priority concepts (ser/estar/hay, past tenses, pronouns, imperatives, subordination and remaining subjunctive forms) still need mapping before MIR-020 can close.
- Source checks passed after re-fetch. No quiz data, routes, IDs, answer keys, thresholds or learner progress keys changed.

### Batch 4 — targeted quiz repairs (MIR-028–030; 3 December 2026)

Source-confirmed sample distractor defects were corrected without changing question IDs, question counts or answer keys:
- **B1 L04 Q4:** replaced temporally contradictory `vivía mañana` with grammatical alternatives and clarified the continuing-to-present context.
- **B1 L04 Q6:** replaced malformed distractors (`Aprendí mañana`, `He aprender`) with grammatical past/imperfect alternatives; the item now distinguishes present relevance from a finished past period.
- **B2 L01 Q3, Q5 and Q7:** replaced impossible tense/time combinations with grammatical sentences that test background vs event, before/after sequencing, and past-before-past relations.
- **A2 L10 Q8:** clarified that the target is the single-word auxiliary form and replaced the potentially confusing phrase `hemos de` with the third-person plural `han`.

Automated source assertions passed for the intended options, unchanged correct-answer indices, existing question counts and quiz runtime markers. This is a targeted sample repair, not a full 144-lesson quiz-bank metric audit. MIR-027 (full answer-length/position statistics), MIR-029 (all reported valid alternatives), MIR-030 (systemic clue-dependence and C2 review explanations), MIR-031–033 and MIR-047 remain open. No claim of comprehensive quiz QA is made.

### MIR-030 — C2 review explanations (targeted correction)

The C2 review checkpoint contained eight questions but no per-question explanation field or feedback display. Added a concise rationale to each answer and an explanation paragraph that appears only after that question is answered. Feedback does not reveal correct answers before the learner responds. Scoring threshold (6/8), question order, answer indices, completion key `ss-c2-end-done` and module ID `module-25` remain unchanged. Source assertions passed. This addresses the C2 review explanation gap only; programme-wide clue-dependence review remains open.

### MIR-027 — systemic correct-answer position mitigation (3 December 2026)

A 12-lesson sample across A1–C2 found fixed answer-position patterns in A2–C2, with especially concentrated correct positions in the C2 sample (11/16 answers at index 1) and B1 sample (6/8 at index 0). A1 already randomised its option arrays; other sampled level pages did not. Added a shared DOM-level Fisher–Yates shuffle in `a1/app-shell.js` for every rendered `.quiz-options` group. It reorders only the visible option buttons and preserves each button's original `data-q` and `data-a` values, so answer keys, scoring, explanations, question counts and progress tracking are unchanged. Existing A1 array randomisation remains safe; the shared layer shuffles the final displayed order as well.

Static source assertions passed. Sampled A2, B1, B2, C1 and C2 lessons all load the shared shell. This mitigates fixed answer-position cueing at runtime; it does **not** close the separate correct-answer-length bias, distractor quality or complete 144-lesson metric audit. Device/browser interaction testing remains in the consolidated live QA.

### MIR-032 — capstone production rubrics (3 December 2026)

Added concise, level-appropriate formative self-assessment criteria directly after the existing A2–C2 capstone tasks:
- A2 L23: sentence completion, sequence, reason/result/contrast and basic comprehensibility.
- B1 L24: task coverage, organisation, language control, register and spoken-summary intelligibility.
- B2 L24: source attribution, qualified argument, counterargument, actionable conditions, register and oral defence.
- C1 L24: source synthesis, evidence-based reasoning, organisation, linguistic nuance and audience adaptation.
- C2 L24: defensible evidence, synthesis/counterargument, audience adaptation, precision, oral defence and reflection.

The existing task requirements and quiz/checkpoint structures are unchanged. Each rubric is explicitly formative and does not claim to be an official CEFR examination scale. A1 pages sampled in this audit are primarily phrase/vocabulary practice rather than a comparable integrated capstone; no artificial advanced rubric was added there. A1 productive-task coverage remains part of MIR-033.

### MIR-033 — A1 scaffolded production tasks (3 December 2026)

Added short, low-load production activities alongside the existing recognition quizzes:
- A1 L01: create a four-line greeting/name exchange using lesson phrases.
- A1 L06: role-play a café order and bill request using known food/drink and polite phrases.
- A1 L20: describe the weather with two expressions and respond in a short exchange.

Each activity includes sentence frames and a three-point self-check. The MCQ banks, answer keys, scoring thresholds and completion/progress logic are untouched. These additions improve productive practice in the sampled A1 units; they do not claim to convert the MCQ quiz itself into a productive-skills test. Broader A1 coverage remains to be checked against the saved lesson outcomes.

### MIR-047 — A1/A2 listening transcript gating (3 December 2026)

A source check found that the A1 and A2 integrated assessment modules displayed the Spanish listening message in the page before the learner answered, even though a separate hidden transcript control existed. This exposed the listening text and weakened the comprehension check. Removed the always-visible duplicate text; the transcript is now hidden initially and revealed only through the explicit control (or automatically if device speech synthesis is unavailable). Added `aria-controls` / `aria-expanded` state and a Show/Hide label that stays in sync. The TTS message strings, listening questions, answer keys and feedback remain unchanged. B1/B2 modules already hide the transcript. This improves the A1/A2 task conditions but does not turn browser TTS into professionally recorded native audio.

### MIR-031 — advanced quiz stem language (targeted sample; 3 December 2026)

Converted 22 English meta-question stems to Spanish-primary prompts in B2 L01, C1 L01 and C2 L01. The answer options, correct-answer indices, explanations, question counts and quiz rendering/scoring code were not changed. English support remains elsewhere in the course; this is a targeted sample improvement, not a full B2–C2 item-language classification. The remaining advanced quiz banks still need a measured Spanish/English/contextual-task distribution review.

### MIR-029 — targeted ambiguity/context repairs (3 December 2026)

Source-verified changes:
- A1 L18 Q4 now asks specifically for the neutral position of the frequency adverb before the verb, so it no longer labels a broader word-order alternative as simply unnatural.
- A2 L08 Q3 explicitly tests the imperfecto form for a repeated past habit; the alternatives are now the three conjugated forms, with the stem identifying the target.
- A2 L19 Q8 now specifies a formal request to a stranger. The informal `¿Puedes ayudarme?` is retained as a valid Spanish alternative but is no longer framed as the only form; the third distractor is now grammatical but expresses obligation rather than a request.
- A2 Review Q4 now asks about whether someone has *ever* visited Granada, matching `alguna vez` rather than incorrectly calling it a specifically recent experience.

The answer keys and question counts remain unchanged. A1 L08 Q6 and A1 L15 Q4 still need qualified review of `el primero de...` versus `el uno de...`; no valid alternate was silently marked wrong. The B1 L17/L24 reported examples were checked and no source-confirmed defect was established.

### MIR-029 — source-based resolution of A1 date variants (3 December 2026)

The A1 L08 Q6 and L15 Q4 date questions are now aligned to the course's Spain-Spanish target. The RAE/ASALE Diccionario panhispánico de dudas states that `primero` is used more in America, while the cardinal `uno` is more normal in Spain. The stems now explicitly ask which form is more usual in Spain; the keyed answers are `el uno de junio` and `el uno de febrero`. The explanations explicitly acknowledge that `el primero de...` is also valid and regionally more common in much of Latin America. The date-question answer keys were intentionally updated from index 1 to index 0; the existing A1 option-shuffle logic continues to preserve the keyed correct option. Source: RAE/ASALE DPD, entry `primero` (official guidance).

### MIR-027 / MIR-031 — C1/C2 sample distractor and language refinement (3 December 2026)

Reworked four C1 L01 and six C2 L01 items where correct answers were noticeably longer or prompts/options relied on English meta-language. Stems/options are now Spanish-primary; distractors are grammatical and semantically overstate, misclassify or misapply the target idea rather than being malformed. Correct-answer indices and eight-question counts are unchanged. This is a targeted sample refinement; it does not replace the full 144-lesson answer-length report or expert distractor review.

### MIR-022 / MIR-034–037 — pronunciation policy and first A1 corrections (3 December 2026)

Created `docs/PRONUNCIATION-NOTATION-POLICY.md` as the source of truth for /θ/, b/v, j/ge/gi, ll/y and stress notation, grounded in RAE/ASALE guidance. The first A1 corrections align the j example in L02, the j in `hijo` in L04, /θ/ Urdu approximations in L05, and ll-to-y forms in L21/L22. Remaining A1/A2 pronunciation rows are not yet declared complete; the next batch will apply the policy to the rest of the saved MIR-034–037 locations.

### MIR-034–036 — A2 pronunciation notation corrections (3 December 2026)

Applied the documented pronunciation policy to selected A2 L01–L06 examples:
- /θ/: corrected Urdu-script approximations in `hice`, `centro`, `oficina`, `experiencia`, `atención`, `parece`, `ciudades`, `cine`, `apetece` and `cenar` to use the labelled `تھ` approximation rather than unqualified `ث`.
- j/ge/gi /x/: aligned `jugábamos`, `trabajaban` and `alojamiento` with the `kh/خ` convention; corrected the unstressed `kha` in `a-lo-kha-MYEN-to`.
- b/v: aligned Urdu-script `voy/vamos/vas/va/invitación` examples to `ب`, matching the shared Spanish /b/ phoneme rather than suggesting /w/.
All lesson Spanish text, TTS strings, quiz questions/keys, counts and progress logic are unchanged. This batch covers selected A2 examples only; the complete A1/A2 support matrix remains open.

### MIR-035 — remaining A2 v-to-Urdu b alignment (3 December 2026)

A follow-up scan of every A2 L04–L06 phrase row containing Spanish v found further Urdu-script /w/ or /p/ renderings despite the Roman guide using b. Corrected `reserva/reservar`, `visitar` and both `venir` phrases to the documented `ب` approximation. Also replaced remaining repeated /θ/ `ث` instances for `habitación` in A2 L04 with the labelled `تھ` approximation. The Spanish source text and TTS values remain untouched.

### MIR-038 — A1/A2 static speech-text parity pass (3 December 2026)

Compared visible Spanish phrase text with its `data-say` value across all 25 A1 and 23 A2 core lesson pages. Most differences were intentional expansions (pronoun sets, gender pairs, lists or inflected examples spoken in full). The source-confirmed mismatches corrected in this batch were:
- A1 Spain-offices: `el NIE / el DNI` previously spoke only NIE; the audio string now spells out both acronyms (`el ene i e, el de ene i`).
- A1 L21: the spoken text now includes both `el salón / la sala de estar` and `la nevera / el frigorífico`.
- A2 L21: both masculine and feminine forms are now included for `propietario/propietaria` and `vecino/vecina`.
- A1 L09: clarified that Lahore is a local proper name and should retain its familiar pronunciation; the browser Spanish voice may approximate it differently.

This is a static phrase/data-say comparison, not a real-device audio test. Browser TTS pronunciation, especially for acronyms and foreign names, still requires the consolidated es-ES device check.

### MIR-039 — A1 phrase support restored selectively (3 December 2026)

Added compact Roman Urdu pronunciation-focus blocks to A1 L13, L14, L16, L17 and L18 (three high-value phrases per lesson). L15 already has core weekday/date guides. The support is selective and labelled approximate; it does not force transcription onto every repeated example. The wider A1 coverage matrix remains open for L08/L10–12 and any remaining high-priority gaps.

### MIR-039 — A2 L13–L23 selective pronunciation support (3 December 2026)

A2 L13–L23 previously had no Roman Urdu or Urdu-script pronunciation guides in their phrase blocks (0 of 11 lessons had any). Added two concise Roman Urdu pronunciation cues per lesson for high-value new phrases, 22 cues total. The notes are explicitly approximate and point learners to the Listen controls for full phrase playback. This avoids transcribing every phrase and keeps advanced examples readable. A full A1/A2 coverage matrix and mobile/RTL review remain open.

### MIR-039–040 — level-based language-support decision (3 December 2026)

Coverage findings and changes:
- A1 L13, L14, L16, L17 and L18 received three key-phrase Roman Urdu cues each; L15 already had weekday/date guides. A1 L08/L10–12 remain mixed and require the final matrix.
- A2 L13–L23 had zero phrase-level Roman Urdu/Urdu pronunciation guides. Added two key-phrase Roman Urdu cues per lesson (22 total); no full-page transliteration was added.
- Source samples show English glosses on all phrase blocks in B1 L01–06, B2 L07–08 and L13–24, and C1/C2 L01/L24 samples. Thus the reported absence of B1/B2/C1/C2 phrase translations is not confirmed in those samples. Roman Urdu phonetic transcription is not a required default at these levels; the support standard now prioritises glosses and clear grammar explanations, with selective pronunciation cues only where useful.
- The complete support matrix, paragraph-level Roman Urdu quality review, header accuracy and mobile/RTL review remain open. Do not bulk-add phonetic text where it would clutter advanced lessons.

### MIR-041–042 — targeted repetition and communicative progression (3 December 2026)

Reviewed the reported repeated phrases against their actual lesson contexts:
- `¿A qué te refieres exactamente?` appeared in B1 L06 and B1 L08. B1 L08 retains it as a core comprehension/reformulation prompt; B1 L06 now uses `¿Podrías concretar qué quieres decir?`, preserving the clarification function while varying register and wording.
- `Si te he entendido bien...` is retained as a spiral phrase: B1 L08 checks basic paraphrase, while B2 L13 embeds it in a deadline proposal and requires the learner to restate a concrete position. B2 L23 uses more specific clarification and avoids attributing motives.
- `A cambio de ampliar el plazo...` in B2 L16 and B2 L24 was too close in wording and function. B2 L24 now uses `La ampliación del plazo quedaría condicionada a la presentación de avances semanales`, adding nominalisation and a decision-condition framing while preserving the negotiation outcome.
Useful phrase recycling is retained; only the near-verbatim repetition was varied.

### MIR-039 — A1 L08/L10–L12 support gaps narrowed (3 December 2026)

Added supplementary Roman Urdu guides to A1 L08 (family/home vocabulary), L10 (people and everyday nouns), L11 (adjectives and people descriptions) and L12 (core present-tense forms). Existing guides were retained; new cues target examples that previously had no pronunciation aid. These are selective learner approximations, not full transliteration of every phrase. Final A1 matrix and mobile/RTL review remain open.

### MIR-044 / MIR-038 — C2 closing review example and audio control (3 December 2026)

C2 review already contained six Spanish model sentences across its six skill-review sections, so a large example dump was not justified. Added one concise evidence-calibration model directly relevant to the capstone, with English gloss and a single Listen control. Removed duplicated identical TTS buttons from the six existing Spanish model sentences (one control per model). The capstone prompt, checkpoint and progress flow are unchanged.

### MIR-046 — Spain Spanish feature map created (3 December 2026)

Created `docs/SPAIN-SPANISH-FEATURE-MAP.md` with verified curriculum locations for distinción/seseo, b/v, j/ge/gi, ll/y, tú/usted, vosotros/ustedes, Spain administration, healthcare and travel vocabulary. It is explicitly a mapping aid, not a word-count target or new lesson requirement. The map identifies first teaching and later spiral points while preserving regional variation. A full vocabulary inventory is not being fabricated; it remains selective and can be extended from actual lesson content.

### MIR-041–046 — progression, task variety, C2 review and feature map (3 December 2026)

- **MIR-041:** A2 obligation, gustar and future plans recur with new advice, opinion and planning functions. B1 opinion/disagreement/argument progresses into B2 evidence, debate and counterargument. This is an intentional spiral in the sampled sequence; no valid teaching was removed.
- **MIR-042:** B1 L06 now varies the B1 L08 clarification phrase; B2 L24's near-verbatim deadline trade-off was reframed as a conditional nominalised outcome. Other repetitions are retained where the task demand deepens.
- **MIR-043:** Capstone output formats differ by level: A2 short narrative; B1 multi-turn conversation and oral summary; B2 evidence briefing and defence; C1 source-based recommendation; C2 evidence portfolio and mediation. The familiar lesson shell remains for navigation.
- **MIR-044:** C2 review now has seven Spanish model examples including one calibrated-evidence model for the capstone; duplicate Listen controls on the original six examples were removed.
- **MIR-045:** Sampled C1/C2 Roman Urdu explanations were clear enough to retain; no source-confirmed error justified simplifying advanced nuance. A qualified native-speaker review remains recommended before closure.
- **MIR-046:** The selective Spain Spanish feature map is committed at `docs/SPAIN-SPANISH-FEATURE-MAP.md`; it records verified first-use and spiral locations without imposing word-count targets.


### NAV-01 / QUIZ-02 / CONT-01 / HTML-01 — 9 December 2026 source repair batch

- **NAV-01:** shared mobile Practice destination now resolves to `../a1/practice.html` from A2/B1/B2/C1/C2 lesson paths; A1 retains its local route. Source check passed; browser navigation across all levels remains pending.
- **QUIZ-02:** C2 review now accepts one answer per question, disables that question's options, and reveals explanations only after all eight answers are submitted. The existing `ss-c2-end-done` key, `module-25` value and 6/8 pass threshold are preserved. Source checks passed; interactive browser regression remains pending.
- **CONT-01:** homepage directory heading/subcopy now describes course pages and selected direct lesson links rather than claiming every lesson is listed. B1/C1/C2 remain reachable through their full course pages; A1/A2 and selected B2 lesson links remain in the directory.
- **HTML-01:** B2 lesson cards 01–24 now share one correctly closed `.path-grid`; removed invalid paragraph nesting around the B2 grid/link. Source structure inspected; formal HTML validator still pending.
- Commits: `748c91a` (NAV-01), `a17b0a3` (QUIZ-02), `c503c38` (CONT-01/HTML-01). README and handoff documentation refreshes: `581f6a8`, `dd77c7b`.
- Deployment and public-site verification are separate gates; do not mark these fixes live until the latest Pages workflow completes and the deployed routes are checked.


### A11Y-01 — C2 checkpoint answer-state semantics (9 December 2026)

- C2 review answer options now sit in a labelled answer group; each option exposes its pressed state through `aria-pressed`, and the chosen option is updated when a response is locked.
- This is a button-group interaction, not a native radio form. Keyboard/screen-reader testing and a broader quiz accessibility audit remain pending.
- Source commit: `cfddf67`.

### USER-REPORTED BRAND ASSET REGRESSION — LOGO (9 December 2026)

- User reports the Spanish Seekho logo has become visually damaged: its colours appear to have disappeared/been removed and the logo is now effectively invisible or otherwise degraded.
- This was not a requested change. Treat as a regression requiring investigation against the user's intended/original logo.
- **Do not replace, recolour, redesign, or otherwise modify logo assets without first establishing the intended original appearance.** Keep this item open; ask the user for the original logo/reference only if it is needed to restore accurately.
- No logo asset was changed in this repair batch.


### A11Y-01 — shared quiz answer semantics (9 December 2026)

- Extended the shared `a1/app-shell.js` enhancement so dynamically rendered multiple-choice quiz groups across lesson pages receive an accessible group role/name where a question heading is present.
- Each answer button exposes `aria-pressed` and the selected state is updated on answer selection. This complements the explicit C2 review fix; it does not convert the controls into native radio inputs.
- Source commit: `6faa71c`.
- Pending: audit all quiz templates for exceptions, keyboard and screen-reader testing, and real-device verification. Do not mark A11Y-01 closed on source inspection alone.


### SEO-01 — social preview metadata completion (9 December 2026)

- Added explicit Open Graph image dimensions (1200×630), MIME type, descriptive alt text, and a matching Twitter image URL/alt text to the homepage metadata.
- The existing `assets/social-preview.svg` artwork remains unchanged; no logo asset was touched.
- **Partial only:** SVG social-card compatibility is still inconsistent across crawlers. A raster PNG/JPEG is still recommended. The current GitHub connector supports text-file updates but not a practical binary-file upload path in this workflow, so SEO-01 remains open until a verified raster asset can be committed and fetched publicly.
- Metadata source commit: `a5ccbdc`. Validate actual social-card rendering with platform preview tools after deployment; source metadata alone is not proof of crawler rendering.


### RTL-01 — homepage vocabulary direction correction (9 December 2026)

- Source inspection confirmed the course stylesheet already isolates lesson Spanish examples, phrase translations and pronunciation text as LTR while preserving Urdu-script pronunciation as RTL.
- The homepage's dynamically rendered five-word vocabulary cards were not covered by that course-only rule. Added explicit LTR direction, bidi isolation and left alignment for Spanish words, English meanings and Roman Urdu pronunciation in Urdu mode.
- CSS source commit: `4b37f4b`.
- Pending: verify homepage language switching on an actual mobile browser, including Urdu script pronunciation, mixed punctuation and layout. This is a targeted source repair, not full RTL QA.


### PWA-01 / PWA-02 — precache and install-icon source audit (9 December 2026)

- Compared all 195 paths in the current `sw.js` precache list against the complete recursive `main` repository tree. All 195 paths currently exist; no missing precache file was found.
- The install handler still uses `cache.addAll(FILES)`, so a transient fetch failure during installation can still reject the batch. Navigation remains cache-first. Do not switch navigation to network-first until offline navigation and update behaviour have been exercised on a real device.
- `manifest.webmanifest` still declares only the SVG app icon. PNG 192×192 and 512×512 variants remain an open compatibility improvement; no icon asset has been fabricated or replaced in this audit.
- This is a source/tree audit only. Install, offline, update and icon rendering checks remain pending.


### Deployment verification checkpoint — 9 December 2026

- The current `main` branch head is `daa5517edb65b4c4c4be3ba7c16455f721540575` (PWA precache/icon audit record).
- GitHub Pages workflow run `48228372457` for that exact head completed with **success**. This supersedes the earlier cancelled Pages runs for intermediate commits: the successful deployment builds the complete current `main` snapshot, including the earlier source repairs.
- This confirms the Pages build/deployment workflow completed; it does not replace live browser checks for Practice navigation, C2 answer locking, Urdu RTL, offline/install behaviour, or social-card rendering.
- Social preview remains SVG-only. The existing app icon remains SVG-only in the manifest. Both raster compatibility improvements remain open; no logo or icon artwork was modified.


### NAV-02 — keep mobile Learn and Progress within the current level (9 December 2026)

- Source inspection found that the shared mobile navigation used an A1-specific base path for both Learn and Progress when opened from A2 pages. As a result, A2 learners were sent to the A1 course index instead of their current A2 index.
- Updated the shared `a1/app-shell.js` navigation templates to use the local `index.html` for Learn and Progress in every level folder. The Practice destination remains shared at `../a1/practice.html` for A2–C2 and local for A1; Home remains `../index.html`.
- Source checks: all six level indexes contain `progressText`; all six levels load the shared app shell; Learn/Progress resolve to the local level index; the A1-specific redirect is absent. No lesson routes, progress keys, quiz logic or curriculum content changed.
- Code commit: `7342c9fc2caf168d5f5306891824ed78aa21a639`.
- Pending: verify actual mobile navigation and Progress scroll behavior on a browser/device after Pages deployment. This is source verification, not live runtime QA.


### NAV-03 — A1/A2 sequential lesson navigation gap found (9 December 2026)

- Learner-journey source review compared lesson navigation across levels. Sampled A1 lessons 01, 02, 03, 10, 24 and 25, and A2 lessons 01, 02, 03, 10, 22 and 23.
- The sampled A1/A2 pages provide course/previous-lesson links but do not expose a visible Next lesson link. By contrast, sampled B1, B2, C1 and C2 Lesson 01 pages expose a next-lesson link.
- This is a confirmed navigation consistency gap in the sampled A1/A2 lesson templates/pages; it is not evidence that lesson access is blocked, because all lessons remain directly accessible from the course index.
- Proposed repair: add a consistent, correctly bounded next-lesson link to A1 lessons 01–24 and A2 lessons 01–22, while keeping A1 Lesson 25 and A2 Lesson 23 as end-of-core boundaries that link to the course index/end-of-level activities rather than a nonexistent next core lesson. Preserve existing previous/course links and progress logic.
- Scope before implementation: inspect the closing markup and lesson-specific navigation structure in representative early, middle and final core lessons; then apply the smallest repeatable change and verify every generated destination exists. Runtime/mobile QA remains a separate gate.


### NAV-03 — A1/A2 sequential lesson navigation repair (9 December 2026)

- **Implemented:** added a visible Next lesson link to A1 Lessons 01–24 and A2 Lessons 01–22. Existing previous-lesson, course-index and Home links were retained. Lesson content, quiz code, completion logic and localStorage keys were not changed.
- **End-of-core handling:** A1 Lesson 25 now links to a1-review.html with “Start A1 review →”; A2 Lesson 23 now links to a2-review.html with “Start A2 review →”. Both review destinations were confirmed present in the repository. No nonexistent Lesson 26 / Lesson 24 link was created.
- **Source verification:** all 47 intended lesson pages were fetched successfully during the edit batch and each update returned a successful commit. Every forward destination follows the existing sequential filename pattern and leads to the next existing lesson page; the two final-core destinations resolve to existing review activity files. Existing previous/course navigation was preserved by changing only the contents of each lesson-nav block.
- **Change scope:** 49 lesson pages total (47 forward links plus two final-core review links). No course index, lesson content, progress calculation, quiz logic, app shell, service-worker cache or logo assets changed.
- **Deployment/live status:** pending confirmation of the latest GitHub Pages workflow and public route checks. Browser/device interaction and mobile layout verification remain pending; source edits alone are not runtime QA.
- **Implementation commits:** A1 L01–05 e4590f6, f38d1b6, f3443a1, 7bafbe5, 164bd27; A1 L06–10 e85383f, 3e29f6c, 58719de, e4e4026, ab24329; A1 L11–15 4c479f4, 837dbd7, aa7edb3, e5d3475, 82c8556; A1 L16–20 897c1db, b5ec504, 04dbba3, bbc1a3a, 046bd97; A1 L21–24 3cd679e, 96c2b8b, 87c719e, 080f689; A1 L25 review link e3df1ee; A2 L01–05 aa7bf38, 0b28278, accbf91, 220ae2c, 00ae63e; A2 L06–10 1474a51, fc60253, 76c7ea3, 3f923c5, ea196ed; A2 L11–15 74fd544, ff18d85, 5ab0c1a, 55a9557, 3a94d5a; A2 L16–20 0e4e493, 85f837e, 2d21b6e, fb3f087, ff94156; A2 L21–22 df09a87, 6281374; A2 L23 review link 56850b1.
- **NAV-03 status:** source repair complete; deployment and runtime verification pending.


### NAV-03 follow-up — B1–C2 final lesson review links (9 December 2026)

- The learner-journey source audit found that B1, B2, C1 and C2 Lesson 24 pages returned learners to the course index but did not provide a direct route into the existing cumulative review activity. C2 Lesson 24 also displayed an outdated “Closing modules coming soon” message despite the review route being present in the course index.
- Added a direct final-lesson review link on each level: B1 → `b1-review.html`, B2 → `b2-review.html`, C1 → `c1-review.html`, C2 → `c2-review.html`. Replaced the outdated C2 closing-modules message with the review link.
- Commits: B1 `b3c02548ede920860d09f0ac2fe6f79e89945949`; B2 `3d6fd2b0470c86078ca67a0b958ec5d2504594b1`; C1 `5e9a7ce4c96a93b8a960a47839780a17fd20552b`; C2 `59ece91f20fed89c5359a6984c821d6b13550cef`.
- Scope: navigation-only. No lesson content, quizzes, scoring, progress keys or review activity logic changed.
- Source changes committed; public deployment and browser/device navigation remain unverified until a matching Pages workflow and live route checks are confirmed.


### NAV-04 — shared Practice / Learn / Progress navigation audit (9 December 2026)

**Scope checked:** shared `a1/app-shell.js`; A1–C2 course indexes; representative Lesson 01 pages for all six levels; shared A1 Practice page.

**Source findings:**
- The shared mobile navigation builds Learn as the current level's local `index.html`, Progress as that same local index's `#progressText` anchor, and Practice as the shared `a1/practice.html` route for A2–C2. A1 course pages and A1 Practice correctly use local `index.html` / `practice.html` paths.
- The shared shell is loaded by all six sampled lesson pages and the shared Practice page. Each sampled lesson reads/writes its own level-specific completion key (`ss-a1-done` through `ss-c2-done`); no cross-level progress-key collision was observed in this sample.
- All six course indexes contain the `progressText` target used by the mobile Progress link. A1/A2/B1/B2/C1/C2 sample pages therefore have a matching source-level Progress anchor.
- No verified broken Practice, Learn or Progress URL was found in this targeted source audit. No code change was warranted; avoid changing stable navigation without a reproduced defect.

**Evidence limit:** this is source inspection, not browser/device interaction testing. Actual tap navigation, scroll-to-progress behavior, persisted progress after reload, mobile layout and offline behavior remain unverified. NAV-04 source audit recorded; live deployment/runtime QA still pending.


### PROG-01 — quiz completion write-path consistency sample (9 December 2026)

**Scope checked:** representative core Lesson 01 quiz pages in A1–C2, plus the C1 and C2 closing review checkpoints. This is a targeted source sample, not a full 144-lesson audit.

**Findings:**
- A1 and A2 core quiz pass conditions are score >= 4/6; B1 and B2 samples use >= 6/8. C1 core and closing checkpoint samples use >= 6/8. Thresholds differ by activity design, so they are not treated as a defect by themselves.
- Each sampled core lesson writes its own level-specific core key (ss-a1-done through ss-c2-done) and guards insertion with includes() before adding the lesson ID. The sampled closing checkpoints write to the corresponding ss-*-end-done key and guard module insertion in the same way.
- The quiz finish handler marks the attempt as finished and disables answer buttons in the sampled core pages; completion is only written when the pass threshold is met. Failed attempts do not write completion in these samples.
- C2 closing checkpoint additionally catches malformed JSON while reading its completion array. Other sampled pages use the existing localStorage JSON pattern. This sample did not reproduce a failure, and no speculative storage abstraction was introduced.

**Outcome:** no confirmed write-path inconsistency in the sampled pages; no code change made. This does not establish that every lesson/review writer is consistent or that browser storage succeeds on every device.

**Remaining:** full-repository audit of all quiz completion writers and closing activities; browser tests for pass/fail, reload persistence, malformed localStorage and progress counter display. Keep runtime/device status as NOT TESTED until exercised.


### PROG-02 — closing-activity completion writer inventory (9 December 2026)

**Scope checked:** all 24 closing activity source pages (Modules 25–28) across A1, A2, B1, B2, C1 and C2, including each review, project, assessment and readiness page. Source files were fetched directly; this closes the earlier search-index ambiguity for C1.

**Findings:**
- A1, A2 and B1 closing pages write to their matching `ss-*-end-done` key and use the expected `module-25` through `module-28` IDs. Their insertion is guarded with `includes()`.
- C1 review, project, assessment and readiness pages also write to `ss-c1-end-done` with the correct `module-25` through `module-28` IDs after the page's completion quiz reaches its 6/8 pass threshold. The earlier apparent missing-key result was a GitHub code-search indexing limitation, not a source defect.
- C2 closing pages write to `ss-c2-end-done` with the matching module IDs after a 6/8 pass threshold, with duplicate guards.
- B2 uses the same separate `ss-b2-end-done` key but stores the semantic IDs `review`, `project`, `assessment`, and `readiness`; the B2 index intentionally combines the core and closing arrays into a 28-activity total. The activity-specific completion conditions are retained. No mismatch was confirmed in this source sample.
- A1/A2/B1 closing project, assessment and readiness pages use task/self-review criteria rather than quiz score alone where appropriate. This is intentional and is not treated as a mismatch.

**Outcome:** no confirmed closing-activity key/ID mismatch found across the 24 pages; no code change made. Source audit only; browser pass/fail, persistence and counter display remain NOT TESTED.

**Remaining:** complete the core-lesson writer inventory for all 144 lesson pages, compare IDs against index counting rules, then perform targeted runtime tests for pass/fail and reload persistence.


### PROG-03 — core lesson completion writer inventory (9 December 2026)

**Scope checked:** all 144 core lesson pages: A1 (25), A2 (23), and B1–C2 (24 each). Files were fetched directly from the repository in level-wise batches.

**Structural findings:**
- Every A1 lesson writes to `ss-a1-done` with its matching `lesson-01` through `lesson-25` identifier.
- Every A2 lesson writes to `ss-a2-done` with its matching `lesson-01` through `lesson-23` identifier.
- Every B1/B2/C1/C2 lesson writes to its matching level key (`ss-b1-done`, `ss-b2-done`, `ss-c1-done`, `ss-c2-done`) and matching `lesson-01` through `lesson-24` identifier.
- All 144 inspected pages contain a duplicate-insertion guard using `includes()` before saving the completion array.
- No cross-level completion-key mismatch, missing lesson writer, or unexpected lesson ID was found in this structural inventory.

**Outcome:** PROG-03 structural inventory complete (144/144). No code change was warranted. This result verifies the presence and alignment of writer keys, IDs and duplicate guards; it does **not** prove that each lesson's pedagogical completion gate is appropriate or that localStorage works at runtime.

**Remaining:** audit the actual completion conditions/gates across all 144 lessons, then test representative pass/fail flows, reload persistence and visible progress counters in a browser/device. Keep runtime status NOT TESTED until exercised.


### PROG-04 — core lesson completion gate audit (9 December 2026)

**Scope checked:** actual quiz question counts and score thresholds on all 144 core lesson pages across A1–C2. Practical speaking/writing prompts were distinguished from automatically enforced quiz completion gates.

**Findings:**
- A1: the early lessons use activity-sized checks (Lesson 01: 4/6; Lesson 02: 4/5; Lessons 03–07: 4/6). Lesson 08 is a 10-question starter checkpoint requiring 7/10. Lessons 09–18 use 4/6 on the 6-question early checks and 6/8 on the 8-question checks; Lesson 19 is a 12-question checkpoint requiring 9/12; Lessons 20–25 require 6/8.
- A2: Lessons 01–07 use 4/6; Lesson 08 is a 12-question starter checkpoint requiring 9/12; Lessons 09–23 use 6/8.
- B1, B2, C1 and C2: all 96 lessons use 8 questions and require 6/8.
- Each inspected gate saves completion only when its pass condition is met. The different A1/A2 early thresholds and checkpoint thresholds are activity-specific; no internal contradiction between the inspected score gate and completion writer was confirmed.
- Practical speaking and writing tasks appear as learner practice prompts in lesson content. The inspected completion handlers are quiz-score driven; these prompts are not automatically evaluated by those handlers. They should not be represented as enforced completion requirements.

**Outcome:** PROG-04 gate inventory complete (144/144). No confirmed defect justified a code change. This is source-level logic inspection, not an assessment of the academic validity of every quiz item or proof of runtime behavior.

**Remaining:** content/pedagogical review of quiz quality and task expectations; browser/device tests for pass/fail, reload persistence and progress-counter display. Runtime status remains NOT TESTED.


### PROG-05 — focused runtime QA preparation (9 December 2026)

**Purpose:** prepare one consolidated browser/Android test cycle after the completed PROG-01–04 source audits. This is a test plan only; no runtime tests were executed in this step.

**Existing evidence reused (28 November QA):**
- A1/A2 runtime checks were previously recorded PASS.
- B1's 28 routes returned HTTP 200; quiz, progress, navigation, speech and Urdu RTL checks were recorded PASS.
- B2 structure/deployment was recorded PASS, while deep content QA was not tested.
- C1/C2 had structure/basic live checks recorded PASS, but full interaction/mobile/RTL coverage was limited.
- Prior offline checks were source/presence checks only. They do not prove real offline operation.
- These older results are retained as historical evidence; they do not verify the 9 December navigation/progress changes.

**Focused runtime test matrix:**

| Test ID | Coverage | Procedure | Expected evidence |
|---|---|---|---|
| PROG-R1 | Quiz fail/pass | On a representative core lesson, submit a failing attempt, then a passing attempt. Include an early A1/A2 threshold sample and a standard 6/8 sample. | Failure does not mark completion; passing threshold marks the lesson once. |
| PROG-R2 | Six-level write-path | Exercise one representative core lesson in A1, A2, B1, B2, C1 and C2. | Each level updates only its own existing core key and expected lesson ID. |
| PROG-R3 | Reload persistence | Reload after a successful completion and revisit the course index. | Completion remains saved and the displayed counter reflects it. |
| PROG-R4 | Duplicate protection | Reopen/recomplete an already completed lesson where the UI permits it. | No duplicate completion entry or inflated count. |
| PROG-R5 | Existing learner-data preservation | Begin with non-empty progress and language preference; complete one additional lesson. | Existing entries and language preference remain intact; only the intended new completion is added. No reset/migration is performed. |
| PROG-R6 | Closing activities | Exercise one representative closing activity per level, respecting each activity's own completion criteria and B2 semantic IDs. | Correct level-specific end key/identifier is saved once and the index reflects it. |
| PROG-R7 | Mobile navigation/counters | On Android portrait, tap Learn, Progress, Practice and Next lesson; inspect visible progress displays. | Correct level-local destinations, Progress anchor, shared Practice destination and next-step route. Record any missing counter UI as a separate source/UI issue, not a runtime pass. |
| PROG-R8 | Offline/PWA | Install or load once online, then test cached homepage, index and representative lesson while offline; reconnect and check update behavior. | Cached routes open offline; reconnect/update does not erase learner progress. Record browser/device and cache version. |

**Representative page selection:** include A1 Lesson 01 plus its Lesson 08 checkpoint; A2 Lesson 01 plus its Lesson 08 checkpoint; one ordinary lesson in B1–C2; and one closing activity per level. The standard 6/8 gate and differentiated A1/A2 checkpoint gates must both be represented. This is targeted runtime coverage, not a repeat of the 144-page source inventory.

**Safety and execution rules:**
- Use a dedicated test browser profile or clearly identified test progress where possible; do not clear or overwrite a learner's real progress.
- Capture before/after progress-key values, visible counter, route, browser/device and result for each test.
- Keep PASS / FAIL / NOT TESTED explicit. A source check, HTTP response or successful Pages workflow is not a substitute for interaction testing.
- Run the Android/mobile and offline checks in the same consolidated session. User is not being asked to execute tests now.
- A2's previously documented missing core-progress counter and B2's combined counter presentation are separate UI findings; do not silently treat either as a passed display test.

**Outcome:** PROG-05 test preparation documented. No application source changed. All PROG-R1–R8 runtime checks remain **NOT TESTED** in this preparation step. Next: proceed with source-backed repair work only where a verified defect is outstanding; defer consolidated browser/device execution until the planned QA session.


### PROG-06 — A2 core progress display re-verification (9 December 2026)

**Historical finding:** the 29 November Phase 6 baseline recorded BASE-6-04 because the A2 index then appeared to lack a core-lesson progress counter.

**Current source re-check:** fetched the current `a2/index.html` directly from `main` (blob SHA `83279eb306e54230ef4bbf61a0f4d12fa0e6f81d`). The current page contains the core progress UI (`progressText` and `progressBar`) and reads `ss-a2-done` to count unique IDs matching `lesson-\d{2}`, capped at 23. It also separately reads `ss-a2-end-done` for the four closing activities. The page loads the shared app shell.

**Outcome:** BASE-6-04 is **not a current source defect**; the earlier baseline is historical and has been superseded by the current A2 index implementation. No code change made. Source inspection confirms the display and key wiring are present, but browser rendering, actual counter updates and reload persistence remain **NOT TESTED** under PROG-Runtime QA.

**Next review:** B2 intentionally displays one combined 28-activity total, unlike levels that separate core and closing counters. Treat this as a presentation consistency question, not a defect, unless a concrete learner-impact or counting error is demonstrated.


### PROG-07 — B2 combined progress counter review (9 December 2026)

**Scope checked:** current `b2/index.html` plus representative B2 core and all four closing activity completion writers.

**Findings:**
- The B2 index intentionally presents one combined counter: `0 of 28 activities`. Its text and progress-bar percentage both use the sum of `ss-b2-done` and `ss-b2-end-done`.
- The core key represents 24 lessons (`lesson-01` through `lesson-24`). The separate closing key represents four activities using the established semantic IDs: `review`, `project`, `assessment` and `readiness`.
- The representative core lesson and all four closing pages write to the expected B2 keys and use duplicate-entry guards. This matches the previously completed PROG-02/03 inventories.
- The combined total is therefore internally consistent: 24 core lessons + 4 closing activities = 28 activities. Unlike other levels, this is a presentation choice, not evidence of missing progress tracking.
- The index adds stored array lengths directly rather than filtering/deduplicating at display time. The inspected completion writers prevent duplicate additions and use controlled IDs; no demonstrated learner-facing counting defect was found. Do not introduce a speculative migration or storage rewrite on this evidence.

**Outcome:** PROG-07 source review complete. No application code change warranted. B2 combined counter retained as an intentional presentation difference.

**Verification status:** Source wiring and representative writer paths **PASS**. Browser-visible counter updates, actual completion interaction, reload persistence and Android layout remain **NOT TESTED** under the consolidated PROG-R1–R8 runtime plan. No live deployment claim is made.


### PROG-08 — C1 progress display review (9 December 2026)

**Scope checked:** current `c1/index.html`, representative core Lesson 24, and all four C1 closing activity writers.

**Findings:**
- C1 displays two independent counters: core progress (`ss-c1-done`, maximum 24) and closing-module progress (`ss-c1-end-done`, maximum 4). Both text counters and progress bars use the corresponding capped array length.
- The representative core writer records `lesson-24` under `ss-c1-done`. The four closing writers record `module-25` through `module-28` under `ss-c1-end-done`, each with a duplicate-entry guard.
- The index keys, totals and inspected writer IDs align with the completed PROG-02/03 inventories. No cross-level key, missing counter element or off-by-one mismatch was found.
- Like other simple length-based displays, the index does not independently validate/deduplicate arbitrary manually altered localStorage arrays; inspected application writers guard duplicate additions and use controlled IDs. No demonstrated learner-facing defect justifies a speculative storage rewrite.

**Outcome:** PROG-08 source review complete. No application code change warranted.

**Verification status:** Counter elements, key wiring, totals and representative writer paths **PASS** at source level. Browser rendering, completion interaction, reload persistence and Android layout remain **NOT TESTED** under the consolidated PROG-R1–R8 runtime plan. No live deployment claim is made.


### PROG-09 — C2 progress display review (9 December 2026)

**Scope checked:** current `c2/index.html`, core Lesson 24 and all four C2 closing activity writers.

**Findings:**
- C2 displays separate core and closing progress counters. Core reads `ss-c2-done`, caps the displayed count at 24 and calculates the bar against 24. Closing reads `ss-c2-end-done`, caps the displayed count at 4 and calculates the bar against 4.
- Core Lesson 24 writes `lesson-24` to `ss-c2-done`. Closing Modules 25–28 write their matching `module-25` through `module-28` IDs to `ss-c2-end-done`; inspected writers use duplicate-entry guards.
- Counter element IDs, storage keys, denominators and writer IDs align. No source-level off-by-one, missing element or cross-key mismatch was found.
- The index caps displayed lengths but does not independently validate arbitrary manually altered localStorage contents. The inspected application writers use controlled IDs and duplicate guards; no demonstrated learner-facing defect justifies a speculative storage rewrite.

**Outcome:** PROG-09 source review complete. No application code change warranted.

**Verification status:** Counter elements, key wiring, totals and representative writer paths **PASS** at source level. Browser rendering, completion interaction, reload persistence and Android layout remain **NOT TESTED** under consolidated PROG-R1–R8 runtime QA. No live deployment claim is made.


### PROG-10 — six-level consolidated progress comparison (9 December 2026)

**Scope checked:** current A1–C2 course index pages, consolidated against the completed PROG-02/03 closing/core writer inventories and PROG-06–09 level reviews.

**Cross-level baseline:**
| Level | Core total/key | Closing total/key | Index presentation |
|---|---|---|---|
| A1 | 25 / `ss-a1-done` | 4 / `ss-a1-end-done` | Separate counters |
| A2 | 23 / `ss-a2-done` | 4 / `ss-a2-end-done` | Separate counters |
| B1 | 24 / `ss-b1-done` | 4 / `ss-b1-end-done` | Separate counters |
| B2 | 24 / `ss-b2-done` | 4 / `ss-b2-end-done` | Combined 28-activity counter |
| C1 | 24 / `ss-c1-done` | 4 / `ss-c1-end-done` | Separate counters |
| C2 | 24 / `ss-c2-done` | 4 / `ss-c2-end-done` | Separate counters |

**Findings and decisions:**
- All six levels use distinct core and closing storage keys. Core totals are 25, 23, then 24 for B1–C2; each level has four closing activities.
- B2 intentionally combines its 24 core lessons and four closing activities into one 28-activity counter. Its closing writers use the established semantic IDs `review`, `project`, `assessment`, and `readiness`; this is a presentation difference, not a key mismatch.
- A1/A2/B1 use lesson-prefix or lesson-ID filtering for core counts; C1/C2 use the lengths of their dedicated core arrays. Existing controlled writers and duplicate guards were verified in PROG-02/03. No demonstrated cross-level storage defect was found.
- A1/A2 closing progress previously had a text counter but no visual bar, unlike B1/C1/C2. This was a genuine UI feedback inconsistency. Added a closing progress bar to A1 and A2 using the existing `progress-track` styling and the same validated four-module count/denominator. No logo, curriculum, completion keys or lesson gates changed.
- A1/A2/B1/C1/C2 display core and closing progress separately; B2 remains combined by design.

**Outcome:** PROG-10 comparison complete. A1/A2 closing progress-bar parity fix applied. Other differences retained where source evidence supports intentional design.

**Verification status:** Cross-level totals, keys, index elements and calculation patterns **PASS** at source level. A1/A2 markup and script edits require runtime confirmation. Browser rendering, actual progress updates, reload persistence, Android layout and offline behavior remain **NOT TESTED**. No live deployment claim is made.


### PROG-11 — progress storage input resilience (9 December 2026)

**Scope checked:** current A1–C2 course-index progress readers and count/bar calculations, including malformed JSON, non-array values, duplicate IDs, unknown IDs and out-of-range lesson IDs.

**Findings:**
- Previously, each index called `JSON.parse` directly. Malformed saved JSON could throw before progress UI initialization; valid JSON with a non-array value could also break array operations.
- B2 previously counted raw array lengths, so duplicates or unknown IDs could inflate its combined total above 28 and its bar above 100%.
- C1/C2 counted raw array lengths, so duplicate or stale IDs could inflate the displayed completion count. A1/B1 prefix checks could also accept unrelated lesson-like IDs.
- A2 already filtered lesson-shaped IDs and deduplicated core lessons; all levels' closing counters now use the exact four expected module IDs.
- Updated all six index readers to use a non-destructive safe JSON reader: malformed or non-array values are treated as an empty display-only result; stored values are not overwritten or deleted.
- Core and closing counts now use unique, level-valid IDs. B2's combined total is bounded by its 24 core + 4 closing activities. Valid existing keys and IDs are unchanged; no migration or reset is performed.

**Outcome:** PROG-11 resilience hardening applied to all six course indexes. This protects index display calculations only; lesson-page completion writers still have their own parsing behavior and are not changed by this step.

**Verification status:** Current index scripts re-fetched after edits; expected keys, exact ID filters, deduplication, safe parse fallback and B2 28-activity bound **PASS** at source level. Browser tests with deliberately malformed localStorage, completion writes, reload persistence and Android rendering remain **NOT TESTED**. No live deployment claim is made.


### PROG-12 — lesson-page completion writer resilience audit (9 December 2026)

**Scope checked:** representative core lesson writers across A1–C2 (including A1/A2 differentiated starter checkpoints and final core lessons), representative closing checkpoint writers across levels, plus the prior exhaustive PROG-02/03 inventories covering all 24 closing pages and all 144 core lesson pages. Shared a1/app-shell.js was also inspected for a central progress-save helper.

**Findings:**
- Sampled core lesson completion handlers in all six levels directly call JSON.parse(localStorage.getItem(key) || "[]") before appending the lesson ID. They do not validate that the parsed value is an array or catch malformed JSON.
- Malformed JSON can throw during successful quiz submission before the completion UI is shown. A valid but non-array JSON value can also fail at .includes() or .push().
- Closing writers are mixed: some sampled pages wrap parsing in try/catch, but validation is inconsistent. Other closing flows still rely on direct parsing or do not validate the parsed value as an array.
- Existing duplicate guards, level-specific keys and IDs remain consistent with PROG-02/03. No key/ID mismatch or reason to change quiz thresholds was found.
- Shared a1/app-shell.js currently has no shared progress-save helper. It is loaded after inline lesson scripts but before learner interaction, so a central helper can be introduced deliberately.
- Data-safety requirement for repair: silently treating malformed stored data as [] and writing it back on the next pass could overwrite corrupt/recoverable content. The repair should validate existing data and avoid claiming completion was saved when storage cannot be safely read; it must not reset valid progress.

**Outcome:** PROG-12 audit complete. Confirmed a cross-level completion-writer resilience defect; no application code changed during this audit. Next: PROG-13 should implement a shared, non-destructive save path and migrate lesson/closing writers consistently, preserving exact keys and IDs.

**Verification status:** Representative source patterns and shared-shell architecture PASS for audit coverage. Runtime malformed-storage behavior, actual completion saves, reload persistence and Android rendering remain NOT TESTED. No live deployment claim is made.


### PROG-13 — shared non-destructive completion save (9 December 2026)

**Scope changed:** shared a1/app-shell.js plus all 144 core lesson pages (A1 25, A2 23, B1–C2 24 each) and all 24 closing activity pages (review, project, assessment, readiness across six levels).

**Implementation:**
- Added window.ssSaveProgress(key, id) to the shared app shell. It reads the current value, accepts only a valid JSON array (or an absent key as a new empty array), preserves existing entries, avoids duplicate IDs, and confirms the localStorage write before returning true.
- Malformed JSON, non-array JSON, and storage write failures are caught. The helper returns false and displays a clear warning; it does not replace unreadable data with an empty array or claim that the progress save succeeded.
- Migrated all 144 core lesson completion writers to the shared helper while preserving their exact level keys, lesson IDs, score gates and existing completion UI behavior.
- Migrated all 24 closing activity writers to the shared helper, preserving the existing module IDs and B2 semantic IDs (review, project, assessment, readiness). A1/A2 project writers use their canonical ss-a1-end-done / ss-a2-end-done keys.
- Removed obsolete direct progress reads from A1/A2 project completion pages. No progress reset, migration, curriculum or quiz-threshold changes.

**Verification:** Shared helper and representative A1–C2 core/closing pages re-fetched from main. Sampled pages show helper calls and no direct parse/write of the corresponding completion keys. Source migration counts: 144 core + 24 closing. Browser/runtime tests with malformed localStorage, normal completion, reload persistence, Android display and live deployment remain NOT TESTED. No live deployment claim is made.

**Outcome:** PROG-13 source implementation complete. Next: PROG-14 should perform a repository-wide residual-writer scan and targeted runtime test plan, then consolidate the remaining PROG-R1–R8 browser/device QA.


### PROG-14 — residual completion-save caller audit (9 December 2026)

**Scope checked:** repository code-search results for shared `window.ssSaveProgress` callers, followed by direct fetches of the current `main` versions of the surfaced closing-activity pages. This is a source audit; it does not replace browser/runtime QA.

**Findings:**
- The A1 and A2 project completion pages already check the helper's boolean result and show a failure message rather than claiming completion when saving fails.
- The B1 project completion page also checks the helper result before showing its completion message.
- A1 and A2 assessment pages and A1, A2 and B1 readiness pages called the helper but did not check its return value. Their UI could therefore report successful completion even when malformed progress data or a storage failure caused the helper to return `false`.
- The B1 review page calls the helper after its review threshold; its score/result copy does not explicitly claim that progress was saved. No change was needed there.
- No lesson IDs, module IDs, progress keys, score thresholds or saved draft formats needed changing.

**Correction applied:** Added explicit failure handling to the five affected closing pages:
- `a1/a1-assessment.html`
- `a1/a1-readiness.html`
- `a2/a2-assessment.html`
- `a2/a2-readiness.html`
- `b1/b1-readiness.html`

Each page now displays a clear save-failure message and exits the completion handler when `ssSaveProgress` returns false. Success copy is shown only after the helper returns true. Existing draft autosave and completion storage remain unchanged.

**Verification:** All five edited files were re-fetched from `main`; each contains the failure guard and the non-destructive save-failure message. The A1/A2 project and B1 project pages were also directly inspected and already had equivalent guards. This is source-level verification only. Runtime tests for malformed JSON, non-array values, storage write failures, successful completion, reload persistence, Android rendering and deployed live behavior remain **NOT TESTED**.

**Outcome:** PROG-14 residual closing-activity caller corrections applied. Next: continue the remaining targeted source/runtime verification plan, then complete PROG-R1–R8 browser/device QA when an actual browser/device test session is available. Do not mark browser/device QA complete based on source inspection.



### PROG-15 — residual progress-writer verification and corrections (9 December 2026)

**Scope checked:** shared `a1/app-shell.js` safe-save helper; repository-wide completion-write patterns; six A1 Spain-practical scenario pages; C2 closing review checkpoint; and the current completion-writer migration state recorded in PROG-13/14.

**Helper review:**
- `window.ssSaveProgress(key, id)` rejects empty/non-string keys or IDs.
- A missing storage key is treated as a new empty completion list; an existing value must parse as an array.
- Malformed JSON, non-array JSON and storage access/write exceptions return `false`, show a warning, and do not deliberately replace unreadable progress with an empty array.
- Existing entries are preserved and duplicate IDs are not appended. A successful `localStorage.setItem` returns `true`.
- This was a source inspection, not a browser execution of the helper.

**Residual findings and corrections:**
- A targeted repository search found six A1 Spain-practical scenario pages still using direct JSON parsing and `localStorage.setItem` for the `ss-a1-done` completion key: `a1/spain-offices.html`, `a1/spain-shopping.html`, `a1/spain-airport.html`, `a1/spain-housing.html`, `a1/spain-healthcare.html` and `a1/spain-transport.html`. These bypassed the shared safe-save path.
- Migrated all six scenario completion handlers to `window.ssSaveProgress("ss-a1-done", "<scenario-id>")`. Their existing score threshold (4/6), IDs and quiz feedback remain unchanged. The completion box is now shown only after a successful save; a failed save produces an explicit non-destructive warning.
- C2 review (`c2/c2-review.html`) called the helper but ignored its boolean result. Added failure feedback to the result message when saving fails. The existing 6/8 threshold and module ID remain unchanged.
- A follow-up fetch of all seven edited pages confirmed the helper calls and failure feedback are present, and the six legacy scenario `done.push` patterns are absent.
- Direct localStorage writes for learner drafts, language preferences and other non-completion preferences were not converted as part of this completion-progress repair; they are separate storage workflows and require their own scope if hardened.

**Verification status:** Shared helper logic and all seven corrections **PASS** at source-inspection level. Browser tests for malformed JSON, valid non-array values, storage write exceptions/quota failures, successful completion, duplicate completion, reload persistence, Android rendering and deployed live behavior remain **NOT TESTED**. The source changes are committed to `main`; a commit alone does not establish GitHub Pages deployment or live verification.

**Outcome:** PROG-15 source audit and targeted completion-writer corrections complete. Next: prepare/execute the explicit PROG-R1–R8 browser/device QA matrix in a real browser session, then verify the GitHub Pages deployment and live behavior. Do not mark those gates complete based on source inspection alone.



### PROG-R smoke test — deployed live-site check (9 December 2026)

**Deployment gate:** GitHub Pages workflow run 1394 for commit `41059c5624353f2fc0d7f0e698c094422de44ddb` completed with conclusion `success`. This confirms the deployment workflow succeeded for the PROG-15 tracker commit.

**Live browser smoke test:** A browser session visited the deployed site at `https://alishah1029384756.github.io/Spanish-Seekho/` and verified these eight pages:
1. Homepage — `/`
2. A1 lesson — `/a1/lesson-01.html`
3. Spain practical: offices — `/a1/spain-offices.html`
4. Spain practical: shopping — `/a1/spain-shopping.html`
5. Spain practical: airport — `/a1/spain-airport.html`
6. Spain practical: housing — `/a1/spain-housing.html`
7. Spain practical: healthcare — `/a1/spain-healthcare.html`
8. Spain practical: transport — `/a1/spain-transport.html`

**Observed result:** All eight pages loaded and rendered their expected main content, vocabulary/phrase and mini-quiz sections where applicable. No visible broken-page state, missing content blocks or layout errors were reported. Homepage title and main navigation were present.

**Limitations:** The browser session remained at desktop width; it could not select a narrow mobile viewport. No quizzes were submitted and no learner progress was modified. This was a visual/navigation smoke test only. It did not exercise malformed localStorage, non-array progress, storage quota/write failure, duplicate completion, successful save/reload persistence, audio playback, keyboard/accessibility behavior or every curriculum page.

**Status:** Deployment workflow **PASS**. Eight-page desktop live smoke test **PASS**. Mobile viewport and progress-storage runtime tests **PENDING**. PROG-R1–R8 must not be marked fully complete on the basis of this limited smoke test.



### PROG-R runtime finding — Spain Life completion rehydration fix (9 December 2026)

**Controlled positive-path browser test:** On the deployed `a1/spain-offices.html` page, the fresh browser session completed all six quiz questions correctly (6/6). The `Done!` indicator appeared. After reload, the indicator was absent, and the A1 course index did not show the scenario as complete.

**Root-cause analysis from source:**
- The scenario completion handler calls `ssSaveProgress("ss-a1-done", "spain-offices")` and reveals `completeBox` only when the helper returns `true`. The helper returns true only after its `localStorage.setItem` call succeeds. The observed `Done!` state therefore indicates the normal save path reported success in that browser session.
- The six Spain Life scenario pages did not read their saved scenario ID on page load, so the completion indicator was never rehydrated after reload.
- The A1 index intentionally counts only `lesson-01` through `lesson-25` in the numeric lesson total, and its Spain Life section had no saved-completion status UI for the six scenario IDs. Thus the scenario could be saved without appearing as complete in the course index.
- This was a UI/state-restoration gap, not evidence that the storage write failed.

**Corrections committed:**
- Added safe, read-only completion-state restoration on load to all six scenario pages: `spain-offices`, `spain-shopping`, `spain-airport`, `spain-housing`, `spain-healthcare` and `spain-transport`. Existing malformed storage is caught and not overwritten by this reader.
- Added a per-scenario status line in the A1 index's Spain Life section. Saved IDs now display `Completed on this device ✓`; incomplete scenarios remain open.
- Kept Spain Life scenario completions separate from the 25 numbered A1 lesson count. Existing completion keys, IDs and pass thresholds are unchanged.
- Re-fetched all seven changed files and verified the restore-on-load code, status labels and original safe-save calls remain present.

**Verification status:** Source-level checks for all seven fixes **PASS**. The pre-fix browser run verified the quiz's normal completion path and exposed the missing reload UI. The corrected version still needs a new live deployment and post-deployment browser retest to confirm restored completion indicators. Malformed JSON/non-array/write-failure runtime tests and narrow mobile viewport QA remain **PENDING**.


### PROG-R runtime verification — Spain Life completion restoration (9 December 2026)

**Deployment gate:** GitHub Pages workflow run 1403 for commit `35b9c1f6ab386dd73f06630413bb6691efe363ae` completed with conclusion **success**. The workflow corresponds to the tracker and Spain Life restoration changes.

**Post-deployment live browser test:** A fresh browser session opened the deployed Spain Offices scenario, answered all six questions correctly, submitted the quiz, reloaded the page, and checked the A1 index.

**Observed results:**
- Spain Offices page loaded at the correct deployed URL.
- All six visible questions were answered correctly; the score displayed **6/6**.
- The `✦ Done!` completion indicator appeared after submission.
- After reloading, `✦ Done!` remained visible and the score remained `6/6`.
- On `a1/index.html`, the Spain Life section displayed **Completed on this device ✓** for Public offices.
- The other five Spain Life cards remained marked **Open practical module →**, as expected in the fresh test context.

**Outcome:** The Spain Offices positive-path completion, reload restoration, and A1 index status are now **PASS on the deployed live site**. The correction is confirmed beyond source inspection.

**Limitations / remaining QA:** This one scenario's positive path does not establish that all six scenarios have been individually completed and reloaded. Malformed JSON, valid non-array storage, storage write/quota failure, duplicate completion, narrow mobile viewport, keyboard/accessibility, audio playback and broader all-level browser checks remain **PENDING**. Do not mark PROG-R1–R8 fully complete.


### PROG-R source follow-up — six-level index link and key cross-check (9 December 2026)

- Fetched all six current level index pages and compared their core lesson and closing-module links against the current recursive Git tree.
- A1: 25 core + 4 closing; A2: 23 + 4; B1–C2: 24 + 4 each.
- All extracted local HTML hrefs in the six index pages resolve to repository files; no unresolved local HTML target was found.
- All six indexes reference their own core and closing progress keys. A2 currently has a core progress counter using `ss-a2-done`; the older Phase 6 note that A2 lacked a core counter is superseded. B2's combined 28-activity display remains a presentation distinction, not a key collision.
- This is source-only evidence. Previous/next route graph, quiz schemas, runtime storage, mobile, accessibility, TTS and offline checks remain pending. A2 23-file / 24-outcome and A1 25-file / 24-outcome mappings remain unresolved and must not be “fixed” by renumbering.


### NAV-01 — Repair missing sequential lesson links (9 December 2026)

- Audited `.lesson-nav` anchors across all 144 numbered core lessons in A1–C2.
- Found 11 missing `Next lesson` anchors: C1 lessons 04, 08, 12, 16, 20–23 and C2 lessons 04, 08, 12. Their level indexes still listed all lessons; the gap was direct in-lesson navigation.
- Added the correct next numbered lesson link on all 11 pages while preserving previous/index/overview/review links.
- B2 lesson 01's link to the B1 pathway is intentional cross-level navigation and was not treated as a broken previous lesson.
- Status: source repair applied; post-deploy browser click-through pending. Do not mark runtime verification complete until tested.


### QUIZ-01 — Core quiz schema/threshold inventory and A1 feedback alignment (9 December 2026)

- Source-audited question count, configured pass threshold, per-level progress key and shared save-helper use across all 144 core lessons.
- A1 and A2 contain early 5/6/10/12-question variants; B1–C2 consistently use 8 questions per lesson. Full distribution and thresholds are recorded in `docs/PHASE6-BASELINE-INVENTORY.md`.
- All 144 pages use the correct level key and call `window.ssSaveProgress`; the shared helper provides visible alert feedback on write/parse failure.
- Fixed inconsistent A1 feedback on lessons 01, 03–07 and 09: the 4/6 pass score now receives pass messaging instead of “review/try again”, matching the existing completion threshold. No answer keys changed.
- Status: static inventory and source feedback repair applied. Semantic answer-key review and browser quiz interaction remain pending.


### QUIZ-02 — Answer-index structural validation (9 December 2026)

- Parsed all 144 core lesson question arrays.
- Parsed item count matched the question-array length on every page.
- Checked every configured correct-answer index against the corresponding option count: zero out-of-range indexes found.
- Scope is structural only; semantic answer correctness, distractor quality and browser interaction remain unverified.


### CURR-A1-01 — Strengthen remaining A1 communication outcomes (9 December 2026)

- Enriched existing A1-15 with a simple meeting arrangement using day/time/place (module 22).
- Enriched existing A1-23 with formal help and clarification phrases, including asking someone to repeat or speak more slowly (module 23).
- Enriched existing A1-18 with a connected five-sentence model combining daily routine and neighbourhood description (module 24).
- No new page, renumbering, URL or progress-key change. Structural tag counts are balanced on all three pages. Qualified Spanish review, TTS and browser QA remain pending.


### QUIZ-02 — Structural answer-index validation (9 December 2026)

- Extended quiz source validation to all 144 core lessons across both object and tuple question schemas.
- Parsed question totals matched each lesson's top-level question-array count; each question had at least two options; every correct-answer index was within its option range.
- Result: 144/144 structurally valid under these checks; no answer-index range or question-count mismatch detected.
- This does not verify semantic answer correctness or runtime interaction. No answer keys were modified.


**NAV-01 follow-up evidence:** Re-fetched all 11 repaired C1/C2 lesson pages after the successful Pages workflow #1458. Each expected next-lesson href is present with a Next label (11/11 source re-check passed). Live browser click-through remains pending; source presence is not recorded as runtime verification.


### NAV-01 — Core lesson navigation continuity and A1 shared-shell review (9 December 2026)

- Inspected lesson navigation in all 144 numbered core lessons across A1–C2.
- Sequential previous/next links follow the adjacent lesson numbers; first/last lesson transitions are course-aware. All six level review targets exist in the repository tree.
- C1 lesson 04 and final B2/C1 lessons include separate overview links; these are not missing next-lesson links.
- Reviewed A1 shared shell: answer shuffling preserves `data-a` correctness values; retry is appended after submission; safe-save helper reports failures and preserves unreadable data.
- Status: source-level navigation and shell audit clear. Live link traversal, keyboard/screen-reader behavior, mobile and runtime quiz tests remain pending.


### QA-011 — Full-bank answer-option length measurement (9 December 2026)

- Measured all 1,131 numbered core quiz questions. Unique strictly-longest correct answer rates: A1 30.2%, A2 40.8%, B1 50.0%, B2 49.5%, C1 69.8%, C2 86.5%; total 54.7%. Ties excluded; metric uses option text character count.
- Shared app-shell option shuffling mitigates answer-position bias, but not answer-length cues.
- Earlier reviewer results remain in the audit log; B2 differs (64% earlier vs 49.5% current), requiring methodology/source-version reconciliation.
- Status: baseline measured; item-level review and targeted distractor repair pending. Prioritise C2/C1. Preserve natural, valid Spanish; do not mass-pad options or alter keys without semantic verification.


### QA-011-PILOT — C2 Lesson 03 distractor repair (9 December 2026)

- Revised distractors in all eight quiz questions to improve plausibility and balance option length.
- Preserved every question prompt, answer index, explanation and progress behavior.
- Static validation: 8/8 question records retained; unique-longest correct options reduced from 8/8 to 0/8.
- Status: source change committed; runtime/browser and expert language review pending. QA-011 remains open for the rest of the bank.


### QA-011-PILOT-01 — Six C2 lessons repaired (9 December 2026)

- Updated distractor wording in C2 Lessons 03, 05, 06, 07, 09 and 11 (48 questions total).
- Static validation: 48/48 question records retained; answer indexes remain valid; uniquely-longest correct options reduced from 47/48 to 0/48.
- Prompts, answer indexes, explanations, objectives and progress keys were not changed.
- Estimated post-batch unique-longest rate: C2 62.0%; all-level 50.6%. Initial baseline retained for comparison.
- Status: source repair committed. Browser interaction and expert Spanish review pending; QA-011 remains open for unreviewed C2 items and C1–A1/A2.


### QA-011-PILOT-02 — Eight additional C2 lessons repaired (9 December 2026)

- Updated distractors in C2 Lessons 12, 13, 14, 15, 16, 18, 19 and 20 (64 questions).
- Combined pilot status: 14 C2 lessons / 112 questions structurally rechecked; 112/112 records remain, all answer indexes valid, and uniquely-longest correct options reduced from 107/112 to 0/112.
- Estimated remaining unique-longest rate: C2 30.7%, all-level 45.3% (derived from initial baseline minus documented repairs; not a fresh full-bank scan).
- Status: source repair committed. Ten C2 lessons plus C1–A1/A2 remain; semantic distractor review, browser interaction and expert Spanish QA remain pending.


---

## 11. External CEFR readiness review overlay — 10 December 2026

**Source:** External evaluator's level-by-level review supplied by the project owner on 10 December 2026. Full captured report: [`EXTERNAL-CEFR-READINESS-REVIEW-2026-12-10.md`](EXTERNAL-CEFR-READINESS-REVIEW-2026-12-10.md).

**Purpose:** Add an independent learner/readiness lens to the existing repair programme. This does not restart Phases 1–5, replace the master audit, or create duplicate repairs. It introduces cross-cutting verification gates that must be reconciled with existing MIR/NAV/PROG/QUIZ/A11Y/UX work.

### 11.1 Core interpretation

The external review sees A1/A2 as the strongest practical entry pathway, B1/B2 as ambitious but requiring stronger evidence of independent performance, and C1/C2 as not yet externally validated without qualified Spanish review and deeper QA.

The most important systemic risk is the **visibility and verification gap**: repository implementation, index integration, learner-facing discoverability, runtime behavior, deployed/live behavior, qualified linguistic review and learner outcome evidence are different states. Never collapse them into one “complete” label.

The evaluator's A2 23+4 and B2 24+4 counts broadly match the repository inventory recorded in the current source baseline. However, homepage/index/status copy has had stale-count and availability discrepancies. Reconcile current source and deployed learner-facing copy; do not renumber modules or alter progress keys to make counts appear consistent.

### 11.2 Cross-cutting workstream register

| External ID | Workstream | Required evidence | Priority | Status / existing work to reconcile |
|---|---|---|---|---|
| XCEFR-01 | Learner-facing availability and progress truth | Single A1–C2 matrix separating planned, source-present, indexed, runtime-tested, deployed/live-tested and linguistically reviewed states; homepage/index/progress labels agree | High | Pending reconciliation; reuse Phase 6 inventory, MIR-006–012, NAV and PROG logs |
| XCEFR-02 | CEFR can-do and five-skill evidence | A1–C2 mapping for listening, reading, spoken production, spoken interaction and writing, linked to actual tasks and evidence gaps | High | Pending; reconcile Phase 4 cross-level analysis, MIR-027–033 and MIR-047 |
| XCEFR-03 | Castilian pronunciation and listening transparency | Existing notation policy mapped to /θ/, yeísmo, vowel/stress contrasts, audio/TTS coverage and real device checks; approximation limits visible | High | Partially addressed; reconcile MIR-022 and MIR-034–040; no duplicate notation rewrite |
| XCEFR-04 | Guided progression while retaining open access | Visible recommended sequence, prerequisite cues, optional readiness/diagnostic checks and checkpoints; direct lesson access preserved | Medium–High | Pending design/reconciliation; reuse MIR-009–016, NAV/PROG and UX plan |
| XCEFR-05 | Qualified Spanish review pathway | Reviewer qualification/scope, sampling plan, issue log, resolution evidence and sign-off criteria; prioritise C1/C2 | High | Pending; no unsupported native-speaker or CEFR-readiness claim |
| XCEFR-06 | Learner-facing transparency and UX | Explain level scope, skills practised, recommended next step, pending QA and what completion does/does not prove | High | Pending reconciliation; coordinate with UX-0–UX-7 and existing status-copy repairs |
| XCEFR-07 | Learner outcome evidence | Practical checkpoints/portfolio outputs with task-specific criteria; distinguish lesson completion from demonstrated ability | High | Pending; reconcile existing capstone rubrics and production tasks before adding new ones |

### 11.3 Execution order and closure rules

1. Reconcile the current repository tree, indexes, homepage, progress displays and deployed pages. Reuse existing evidence; do not repeat completed inventories.
2. Make learner-facing counts, status and recommended journey truthful and discoverable.
3. Build the CEFR can-do/skill evidence matrix from actual existing tasks; identify genuine gaps rather than inferring competence from topic coverage.
4. Verify pronunciation notation, es-ES TTS/audio behavior and device limitations; do not describe browser TTS as professionally recorded listening material.
5. Review productive assessment and arrange qualified Spanish review, with C1/C2 as a priority.
6. Complete learner-view Android/browser, accessibility, navigation, progress, offline and deployed-site checks.
7. Record source implementation, integration, runtime verification, deployment/live verification, qualified linguistic/pedagogical review and learner outcome evidence separately.

**Acceptance:** XCEFR-01–07 may only be closed with linked evidence. An evaluator's observation is not automatically a confirmed defect; an existing tracker repair is not automatically externally validated; lesson completion is not proof of CEFR proficiency. Do not claim official CEFR accreditation/certification or guaranteed proficiency.



---

## 12. First-time learner UX remediation overlay — Gemini review (11 December 2026)

**Evidence register:** See Section 13 of `docs/CURRICULUM-AUDIT-LOG.md` for the full point-by-point triage of the external Gemini review, including source evidence, confirmed vs unverified status, acceptance constraints and the agreed UX-A/UX-B/UX-C order.

This overlay does not create duplicate work for existing MIR items. Reconcile the following before implementation:

| UX batch | Scope | Priority | Reuse / dependency | Current status |
|---|---|---|---|---|
| UX-A | Remove internal QA/developer notes from public homepage cards; make homepage directory compact and consistent for A1–C2; clarify level and practice entry points | P1 | Reuse existing UX-010–UX-026 evidence and MIR-006–012; preserve all six hubs and lesson routes | Confirmed public-facing copy and directory inconsistency; not yet repaired |
| UX-B1 | Verify existing lesson progress UI, completion persistence and a safe Continue Learning destination | P1 | Reuse MIR-048 and MIR-050 plus existing level keys and `ssSaveProgress`; no storage-key reset/rename | Progress implementation exists; learner-facing resume experience needs verification |
| UX-B2 | Audit existing es-ES TTS/Listen coverage and Spanish text parity across all levels | P1 | Reuse MIR-022 and MIR-034–040; homepage speech synthesis already exists | Partial implementation; coverage/runtime/device verification pending |
| UX-B3 | Test and expose existing practice modes; map actual practice coverage A1–C2 | P1 | Reuse UX-015/UX-026, MIR-027–033 and MIR-047 | A1 modes and lesson quizzes exist; interaction/depth/discoverability review pending |
| UX-B4 | Verify actual Roman Urdu/Urdu/English coverage and RTL behavior page by page | P1/P2 | Reuse MIR-048 and pronunciation/support policy MIR-034–040 | Homepage selector exists; whole-site coverage unverified |
| UX-B5 | Verify existing manifest/service worker and offline behavior | High QA | Reuse MIR-049 and zero-budget QA policy; no second PWA implementation | Source files exist; runtime/device verification pending |
| UX-C | Placement diagnostic, grammar quick references, streak/spaced repetition and interactive Spain Life roleplay | P2/P3 | Complete UX-A/UX-B and inspect existing content first; avoid duplicate features | Deferred enhancements; not approved for immediate implementation |

### Execution gate

1. Complete UX-A first and verify the public homepage after deployment.
2. Run UX-B as evidence-led verification and targeted repair, not wholesale reimplementation.
3. Only then scope UX-C, feature by feature.
4. Preserve URLs, identifiers, local progress and offline behavior; use zero-cost tools only.
5. Record source change, automated/manual interaction test, deployment and live verification separately.

**Status (superseded by 11 December 2026 implementation log):** UX-A homepage source implementation has now been applied. See the dated UX-A implementation entry below; live/deployment verification remains pending.


---

## 13. UX-A — Homepage first-visit experience implementation (11 December 2026)

**Owner priority:** Make the real learner-facing experience clear and impressive first. Do not let broad programme plans delay high-impact homepage repairs.

### Implemented source changes

- `index.html`: removed public-facing internal QA notes from all pathway cards.
- `index.html`: consolidated the homepage into one compact, consistent six-level A1–C2 course directory; removed the duplicate long selected-lesson list and redundant second directory.
- `index.html`: made the A1 start action and practice action explicit; added a concise Learn → Practice → Check & continue explanation.
- `index.html`: surfaced the four existing A1 Practice Studio modes and clearly labelled their A1 scope.
- `index.html`: reorganised six Spain Life scenarios and Word Explorer as consistent feature cards; refreshed final CTA and footer.
- `app.js`: expanded homepage Roman Urdu/Urdu/English copy coverage across 89 labelled strings; daily-word meanings now follow the selected language. Preserved `ss-language`, `ss-completed`, quiz feedback and es-ES browser speech.
- `app.js`: changed mobile navigation's fourth item from an A1-only Progress destination to the all-level course directory.
- `styles.css`: added responsive card systems and visible keyboard focus styling.
- `sw.js`: advanced cache to `spanish-seekho-v109`; existing app-shell precache paths retained.

### Evidence and acceptance

| Check | Result |
|---|---|
| All six level hubs linked from one consistent directory | Source passed |
| Public internal QA/release notes removed from homepage | Source passed |
| Long inconsistent selected-lesson list removed | Source passed |
| Practice modes visible and accurately labelled as A1 | Source passed |
| 89 homepage translation keys mapped | Source passed |
| HTML tag nesting and CSS brace balance | Source scan passed |
| App-shell cache entries retained; version v109 | Source passed |
| Live browser, physical Android, TTS output, dialog interaction and offline runtime | Pending — not claimed |

**Changed files:** `index.html`, `app.js`, `styles.css`, `sw.js`.

**Status:** Source implementation committed. Live deployment and rendered/interactive QA have not yet been confirmed. Continue by checking the public homepage and then repair only observed regressions.


**Follow-up enhancement in the same homepage batch:** A conditional **Continue learning** card now appears only when an existing core-lesson progress key contains a recognised completed lesson. It reads (without writing or migrating) the existing `ss-a1-done` through `ss-c2-done` arrays, selects the highest level with saved progress, and links to the lesson after the highest-numbered completed lesson (or the first incomplete lesson if the core sequence is already complete). First-time visitors with no saved lesson progress do not see the card. End-of-level keys and all learner data remain untouched. All six key names were cross-checked against their level index pages. Homepage language mapping now covers 91 labelled strings including this resume card.


**Continue-learning verification update:** Confirmed all six existing core progress keys against the six level index pages. A synthetic, read-only storage simulation passed four cases: no saved lesson progress keeps the card hidden; partial A1 progress links to the next lesson; a fully completed A1 core sequence links to the A1 course hub; and progress in both A1 and B1 selects the higher B1 pathway. The resume helper does not write to or migrate localStorage. This is a logic-level simulation, not browser/device QA.

---

## 20. UX/UI audit repair execution log — 12 December 2026

The separate owner-provided file `Spanish Seekho UX UI and functional audit.md` is the active source for learner-experience findings SS-01–SS-24. Preserve its IDs and priority ordering; do not conflate these UX findings with the curriculum MIR register above.

### SS-01 — Word Explorer does not work

- **Status:** Source correction committed; JavaScript parse check passed; runtime and live deployment pending.
- **File:** `tools/word-explorer.js`, `escapeHTML()`, line 53.
- **Change:** Repaired the malformed object literal that prevented the entire script from parsing. HTML-sensitive characters now map to `&amp;`, `&lt;`, `&gt;`, `&quot;` and `&#39;`.
- **Commit:** `5e397cf5c00a878b1f49c9dcaa2f19feb8ab4842`.
- **Committed blob:** `41391cd13485f64a42edcadcabc2f4d26907b39e`.
- **Verification:** Re-fetched the committed source and compiled it with the JavaScript runtime parser; passed.
- **Limitations:** No successful Pages workflow run was returned for this push commit. Dictionary/translation services and real browser interaction have not been tested. Do not mark SS-01 fully closed until the live page is exercised.
- **Next:** SS-02 — inspect the practice page's actual activity identifiers and implement working homepage links without inventing anchors.

### SS-02 — Homepage Practice Studio tiles are decorative

- **Status:** Source implementation committed; static assertions and inline JavaScript parse passed; live deployment/interaction pending.
- **Files:** `index.html`, `a1/practice.html`, `styles.css`, `sw.js`.
- **Change:** Converted the four feature cards into anchors to the existing practice page using `#flash`, `#matching`, `#listening` and `#sentence`. Added hash-based launch dispatch that calls the existing Flashcards, Matching, Listening and Sentence-building start functions. Added link styling and advanced the precache version from v113 to v114.
- **Commits:** homepage `788b9492416fb1f32b4e87e5a5248f0fdc75fedf`; practice page `f11a95c875386acccf6f2e92422d244b0cf45296`; styles `0ea7e1090edbf30d150ce4a9271a404175b1041e`; service worker `257ab15be67127ea20c7ad8d3242bf05027233bf`.
- **Verification:** re-fetched all four final files; confirmed all four destination hashes, matching mode dispatch and cache v114. The inline practice script compiled successfully. No mode's underlying game logic or saved progress was modified.
- **Limitations:** no GitHub Actions push workflow run was returned; no live browser/touch test has yet been performed. Do not mark SS-02 release-verified until the deployed links open the correct activity and the new service-worker cache is observed.

### Live deployment gate — SS-01 / SS-02

A public fetch after the code commits returned the live `sw.js` cache name `spanish-seekho-v113`, whereas repository `main` contains v114. This means the live deployment is not yet confirmed to include the repairs (or a stale edge response remains). The public homepage and practice page are reachable, but a static fetch does not exercise clicks, browser JavaScript, external dictionary services or service-worker activation. Metered browser interaction could not start because its wallet balance is negative. Keep SS-01 and SS-02 open for live verification; do not claim deployment success.

### Live deployment verification follow-up

A cache-busted public fetch now returns `spanish-seekho-v114`, and the live homepage's `.practice-grid a` markup contains the four expected destinations (`#flash`, `#matching`, `#listening`, `#sentence`). This supersedes the earlier stale v113 fetch for deployment status: the updated service-worker and homepage are now publicly served. The fetch does not execute browser interactions. Keep SS-02's activity-panel launch test and SS-01's real Word Explorer search/runtime test pending.

### SS-03 — Completed lessons look the same as new ones

- **Status:** Shared source implementation committed; parser, six-level simulation and CSS structure checks passed; real-browser verification pending.
- **Files:** `a1/app-shell.js`, `styles.css`, `sw.js`.
- **Change:** Shared shell detects A1–C2 index routes, reads the existing `ss-a1-done` through `ss-c2-done` arrays and decorates matching `.unit-card` links. Completed cards display `Mukammal ✓ · Dobara dekhein`; the first unfinished lesson is highlighted as `Agla lesson →`. It does not write, clear, rename or migrate any saved progress. Service-worker cache advanced from v114 to v115.
- **Commits:** shared shell `47734bca03dde2ed705dde8faa2e3d18198c5b77`; styles `85ea41049744583b43e55ead98a63cb09af3f60b`; service worker `05afa0a813bb9c2026e23e59057cc25d5152ba45`.
- **Verification:** shared script parsed successfully. A mock-DOM test was run for each of A1, A2, B1, B2, C1 and C2 with lessons 01 and 03 saved; both were marked complete and lesson 02 was marked next. CSS brace balance is zero; the service worker precache includes the changed shell and stylesheet.
- **Limitations:** simulated DOM is not a substitute for browser/Android testing with actual user data. Verify long status labels, first-lesson behavior, progress arrays, responsive layout and cache activation before release sign-off.

### SS-06 — Pronunciation guide corrections (targeted pass)

- **Status:** Targeted source corrections committed; inline-script parse checks passed; broader pronunciation consistency and live audio/device review pending.
- **Files:** `a1/lesson-06.html`, `a1/spain-housing.html`, `sw.js`.
- **Changes:** In A1 Lesson 06, changed the Urdu learner cues for `el zumo` and `gracias` from `ث` to `تھ`, and added a note that Urdu `تھ` is only an approximation to the target Spain /θ/ sound. In Spain Housing, corrected `propietario` stress to `el pro-pye-TA-ryo`. Current homepage and A1 Lesson 01 already use `OH-la` / `اولا` for silent h; no duplicate change was needed.
- **Commits:** Lesson 06 `bab9cb7b4eb27e365be38d1e27c31915cc22acdc`; Spain Housing `1920f3cace730590a15e7d898080a0077e3f7be3`; service worker `856325f628f94bb38a61869b65ced9f2b1df939f`.
- **Verification:** both changed page inline scripts compiled successfully; service-worker cache advanced from v115 to v116.
- **Limitations:** the wider A1/A2 Urdu /θ/ notation is inconsistent in other pages. Do not bulk-replace `ث` mechanically because it also occurs in ordinary Urdu words; continue with exact phrase-level review under `docs/PRONUNCIATION-NOTATION-POLICY.md`. Device TTS and human pronunciation review remain pending.

### Deployment propagation checkpoint — 12 December 2026

A cache-busted public request now returns service-worker **v115**. The repository has advanced to **v116** after the targeted SS-06 page corrections. Treat SS-03 as deployed at the cache-version level, but do not claim the SS-06 page changes are live until public `sw.js` returns v116 and the changed pages are fetched. Browser interactions and real-device testing remain open.


### SS-17 — Remove duplicate A1 speech handlers (12 December 2026)

- **Status:** Source fix committed; duplicate-handler scan passed for the affected A1 pages; live browser/TTS verification pending.
- **Finding confirmed:** The shared `a1/app-shell.js` already delegates clicks on `[data-say]` to the common `speakSpanish()` implementation (Spain-oriented voice selection, cancellation of prior speech, speaking-state feedback and fallback handling). A1 Lessons 01–11 and Spain Transport also attached a second page-local click handler that independently created and spoke a new utterance. This could make one tap trigger two competing speech requests.
- **Change:** Removed only the duplicate page-local `[data-say]` listeners from `a1/lesson-01.html` through `a1/lesson-11.html` and `a1/spain-transport.html`. Kept all phrase buttons, `data-say` text, lesson quiz code, completion storage and the shared audio handler unchanged. Lessons 12–25 and the other checked A1 Spain Life/review pages did not contain this duplicate pattern and were left untouched.
- **Commits:** L01 `3ddd023d462b5ae8729de04eb5d8f4e053cbcebe`; L02 `053373bd5aa8ece1ebb80780d9b348605426caf5`; L03 `d7a20b1e4137f9c21ad12503574ad4ed089b8ac9`; L04 `eb003d506ac31d67790750af15048cd0a94d0f85`; L05 `708112ccb6041ed5a8c4c6b2da2e29a76f6e1b25`; L06 `cf6a505a15688466e1e6329785c77b5b22d42461`; L07 `f7bd2e7ea3eaa03d71a5f6b6596eff7667bf282d`; L08 `aa5dff4fe16b97124c7c37d8b4c8bf5766c0ea68`; L09 `dc5e22d480b876c8f688075f84e85fda03292b90`; L10 `24d6c499c853666bea2f21db15b7e60ad3f76f3f`; L11 `5c41dd3d3d2c415d76fcec88484bf3b5a8d10c97`; Spain Transport `f31a66a2fb35c26944bcc93dcf3482a9512bc45d`.
- **Cache:** Advanced the service-worker cache from v116 to **v117** so installed clients can receive the updated lesson/module HTML. Service-worker commit: `15a93c5900389cdb51463850c423791cdc957e45`.
- **Verification:** Re-fetched and inspected the source before each edit; each duplicate listener was isolated and removed without changing the surrounding quiz/completion script. Checked all 25 A1 lesson pages for the duplicate `[data-say]` listener pattern: only Lessons 01–11 had it. Checked A1 Spain Life and review/project/assessment/readiness pages: only Spain Transport had the duplicate. All affected pages retain the shared `app-shell.js` reference.
- **Limitations:** This is source-level verification, not a real browser/device test. One tap still needs to be tested on an Android browser with an available Spanish voice; verify that one utterance plays and that the shared speaking indicator clears. Do not mark SS-17 fully closed until that test and the live v117 deployment are confirmed.

### Deployment checkpoint — after SS-17 source change

Repository `main` now contains service-worker cache **v117**. This supersedes the earlier v116 checkpoint as the current source version. Public propagation, service-worker activation on an existing installation, and actual one-tap audio playback remain unverified.


### SS-08 — Clear right/wrong answer feedback (12 December 2026)

- **Status:** Source implementation committed; JavaScript syntax and CSS structure checks passed; rendered browser interaction pending.
- **Finding confirmed:** Lesson quiz CSS used low-contrast selected/correct fills and did not clearly mark a selected wrong answer. The homepage quick quiz only changed feedback text and disabled all options; it did not visually identify the correct and incorrect choices and had no retry control.
- **Changes:**
  - `a1/course.css` now gives correct lesson answers a strong green background, border, readable text and ✓ marker. A selected wrong answer is identified through the shared shell's existing `aria-pressed="true"` state and receives a strong red background, border, readable text and ✕ marker. Disabled options retain full text strength.
  - `styles.css` now applies equivalent green/red feedback to the homepage quick quiz and adds a visible, 44px-minimum retry control.
  - `app.js` now shuffles the three homepage answer buttons on initial load and on retry; marks the selected answer red when wrong and reveals the correct answer in green; marks a correct selection green; keeps the existing translated feedback and existing `ss-completed` / `quiz1` save behavior; and enables a retry that clears answer states, feedback and disabled controls without deleting saved progress. Retry text follows Roman Urdu, Urdu or English.
  - Service-worker cache advanced from v117 to **v118**.
- **Commits:** `app.js` `665426df747e6cdaa9168f9a2e85900015b70348`; homepage styles `c59bb4e900011a6a5acbeb6f3b8298771edb4bea`; lesson quiz styles `bca31d8a437a391ca3923d457339f61c4a0af237`; service worker `b2b42548440c1071c3f926028d210b55b8c2f675`.
- **Verification:** Re-fetched the final `app.js` and parsed it with the JavaScript runtime (`new Function`): passed. Re-fetched both CSS files and checked balanced braces / no premature closing braces: passed. Existing shared shell's `aria-pressed` behavior is reused; no per-lesson quiz data, answer keys, pass thresholds or progress keys were changed.
- **Limitations:** No browser was run, so visual contrast, selected-wrong state, correct state, retry behavior, shuffle behavior and keyboard/screen-reader presentation still need rendered interaction testing on desktop and a 360px Android viewport. SS-08 remains open for final QA.

### Deployment checkpoint — after SS-08 source change

Repository `main` now contains service-worker cache **v118**. This supersedes v117 as the current source version. Public propagation, browser rendering and the homepage/lesson quiz interaction sequence remain unverified.

### SS-06 — Phrase-level Castilian /θ/ pronunciation consistency (12 December 2026)

- **Status:** Targeted source corrections committed across A1/A2; source scan of changed pages passed; browser, device and native-speaker review pending. Do not mark the whole pronunciation programme complete.
- **Audit basis:** The original UX audit identifies Hola with a sounded h on the homepage, a Roman Urdu /θ/ cue paired with Urdu س for gracias, inconsistent Urdu ث/تھ for Spain /θ/, and incorrect stress in propietario. The earlier SS-06 batch already corrected the homepage/Lesson 01 silent-h cue, A1 Lesson 06 zumo and gracias, and Spain Housing propietario.
- **Policy applied:** Follow docs/PRONUNCIATION-NOTATION-POLICY.md: Roman Urdu th is compared with English think; Urdu تھ is only a labelled approximation because Urdu has no exact equivalent; do not use ث as an unqualified /θ/ guide because Urdu readers may read it as /s/. Do not mechanically replace all occurrences in ordinary Urdu prose.
- **Additional exact phrase corrections in this batch:**
  - A1 Lesson 20: آثے → آتھے for hace.
  - A2 Lesson 03: پارثیال → پار تھیال for parcial.
  - A2 Lesson 04: corrected the Urdu approximation for funciona / acondicionado to use تھ consistently with the Roman THY cues.
  - A2 Lesson 07: corrected Urdu spellings for cita, centro, cabeza, hace, despacio, necesito, receta and farmacia (11 exact replacements).
  - A2 Lesson 08: corrected apetece and cabeza (2 exact replacements).
  - A2 Lesson 09: corrected estación and centro (3 exact replacements across repeated phrases).
- **Commits:** A1 L20 983ddc2c657b1b3df81c6e79badd04aafbcd2197; A2 L03 2b0837d45ecc3f893a884d8effaba4e67cf1a3d9; A2 L04 6ef6f4850a256e51e0e61b8908d093203d61cb9c; A2 L07 7906fe5cfb9f3d579f9ec6bf3446533d00d7d381; A2 L08 42d5b65714c734793a69a5fc134b09e475639a80; A2 L09 2a3f896488367fcccb6d9b4983aa521899392eac; service worker c51a2dd030aa76da03e8f9d4a24b521d3532e222.
- **Verification:** Re-fetched all six edited lesson files after commit. No ث remains in those six pages; each exact phrase was changed only where the identified Spanish /θ/ sound occurs. Existing Spanish phrase text and data-say audio values were left unchanged. Service-worker cache advanced from v118 to **v119**.
- **Still open:** A1/A2 full pronunciation consistency review (including other sound families), review by Urdu-speaking learners/native Spanish speakers, and actual-device testing with a Spanish voice. The existing policy is the reference for subsequent corrections. Public deployment/activation of v119 remains unverified.

### Deployment checkpoint — after SS-06 pronunciation consistency batch

Repository main now contains service-worker cache **v119**. This supersedes v118 as the current source cache version. Public propagation, installed-client cache activation, and real-device audio/pronunciation review remain unverified.

### SS-09 — Continue Learning follows the last visited lesson (12 December 2026)

- **Status:** Source implementation committed; JavaScript syntax and three progress-selection simulations passed; browser/localStorage interaction and live deployment pending.
- **Finding confirmed:** Homepage previously selected the last level in the progress list with any completed lessons, then used the highest completed lesson number + 1. This could jump from A1 progress to B2 merely because B2 had one completed lesson, or skip unfinished A1 lessons when a later-numbered lesson had been completed. The message also did not name the suggested level or lesson.
- **Change in shared a1/app-shell.js:** Every A1–C2 lesson visit now records one new key, ss-last-lesson, containing the level, lesson number and page heading. It does not modify any existing completion key or mark a lesson complete. Storage failure is safely ignored.
- **Change in homepage app.js:** Continue Learning first resumes the last visited lesson if it is not complete; if complete, it selects the next unfinished lesson after that activity, then wraps to the first unfinished lesson if needed. If the new key is absent or invalid, it falls back to the first unfinished lesson in the earliest level with saved progress. It now names the level, lesson number and lesson title. Added lesson-title lists from the six existing course indexes so the card can name all 144 core lessons without a network request.
- **Preservation:** Existing ss-a1-done through ss-c2-done keys and ss-completed are unchanged. No existing progress is migrated, reset or rewritten. All six level lesson samples reference the shared shell. The service-worker cache advanced from v119 to **v120**.
- **Commits:** shared shell 2d3690d423b575d44507dbd49696f9adb38ed05c; homepage selection logic 7024c63bc0e2b710f836e1f68a346c680740d012; regex validation correction 90e77383d437e2034068db808eebcc48d3c94561; service worker d345689b388ac8159a04d17d2fb06a08c4573493.
- **Verification:** Both app.js and a1/app-shell.js parse successfully. Simulated case 1 (A1 lessons 01/02 plus B2 lesson 01, last activity A1 lesson 02) correctly selects A1 Lesson 3: Numbers, dates & time. Simulated fallback with no last-lesson key selects A1 Lesson 3 rather than B2 Lesson 2. Simulated unfinished last visit correctly resumes that same lesson. Re-fetched all six level Lesson 01 pages and confirmed each references the shared shell; re-fetched sw.js and confirmed v120.
- **Limitations:** Simulations are not browser tests. Still verify that visiting a lesson writes ss-last-lesson, that the homepage card renders in all three language settings, that tapping it opens the correct lesson, and that offline/installed PWA behavior remains sound. Do not mark SS-09 fully release-verified yet.

### Deployment checkpoint — after SS-09 source change

Repository main now contains service-worker cache **v120**. This supersedes v119. Public propagation, service-worker activation and real browser/localStorage behavior remain unverified.

### SS-10 — Real progress screen from saved keys (12 December 2026)

- **Status:** Source implementation committed; JavaScript syntax, CSS structure and mocked dialog rendering in all three language settings passed; actual browser/tap testing and live deployment pending.
- **Finding confirmed:** The homepage mobile bottom-bar item labelled Progress previously linked to the six-level course directory, so it did not show progress.
- **Change:** Replaced that homepage bottom-bar directory link with a functional Progress button that opens an accessible native dialog. The dialog shows total completed lessons out of 144, a per-level count and progress bar for A1–C2, A1 flashcards marked known, and the current Continue Learning recommendation with its real lesson link. With no saved progress, it offers a clear A1 start link.
- **Data sources:** Read-only existing keys ss-a1-done through ss-c2-done and ss-practice-flash, plus the new ss-last-lesson key from SS-09. Malformed/unavailable data falls back safely to zero/empty; the dialog does not write, reset, migrate or delete any saved data. Known-word count uses unique non-empty entries from the existing flashcard key.
- **Language support:** Dialog labels and summary are provided in Roman Urdu, Urdu and English; the suggested next lesson reuses the already-localised Continue Learning message. Progress bars expose progressbar roles and numeric ARIA values.
- **Commits:** Homepage dialog/nav app.js 36a99af715ba43da9cd2d2f1d20027d63d8a9b14; wording and heading refinement 43874e66b5a91c1ba721c7a9ae4a99e131645e58; styles a7e7bee5042c084574413746e07b7d5897268e24; service worker 06025cfa8451ddb71d7d5017fe624b5fc89022dc.
- **Verification:** app.js and shared app-shell.js parse successfully; styles.css braces balanced. Mocked dialog rendering produced six level rows, 3/144 completed lessons, 2 unique known flashcards and the A1 Lesson 3 link in Roman Urdu, Urdu and English. Service-worker cache advanced from v120 to **v121**.
- **Limitations:** This is a mocked DOM check, not a real rendered-browser or Android tap test. Verify opening/closing the dialog, focus handling, 360px layout, RTL label readability, progress updates after returning from a lesson/practice page, and offline use. SS-10 remains open for browser/device QA.

### Deployment checkpoint — after SS-10 progress screen

Repository main now contains service-worker cache **v121**. This supersedes v120. Public propagation, installed-client cache activation and actual mobile interaction remain unverified.

### SS-05 — Connect A1 lessons to their own practice deck (12 December 2026)

- **Status:** A1 entry flow and lesson-specific practice source implemented for 13 lessons with existing deck coverage; all 65 deck entries are tagged; inline JavaScript and source-routing checks passed; browser/learner testing pending.
- **Finding confirmed:** A1 course page led with mixed four-mode practice before Lesson 01. The 60-card A1 deck had no lesson identifiers, so a learner could not practise only the words introduced in the lesson they had just studied.
- **A1 course page:** The primary CTA now opens Lesson 01. The general mixed A1 Practice entry is moved below the 25 core lesson cards so it no longer competes with the beginner's first step.
- **Lesson practice links:** Added an 'Is lesson ki mashq karein' entry on A1 Lessons 01, 05, 06, 07, 09, 15, 16, 17, 18, 20, 21, 22 and 23. Each opens the flashcards filtered to that lesson. Lessons without matching deck content do not receive a misleading empty practice link.
- **Deck and route:** Tagged all 60 existing flashcards with their source lesson and added five missing Lesson 01 phrases from the actual lesson/dialogue content, bringing the deck to 65. Lesson 01 now has nine cards. Practice reads a hash route such as practice.html#flash-lesson-01, filters to the tagged cards, auto-opens Flashcards, hides unrelated mixed modes for that session, and offers a return-to-lesson link. A hash (not a query string) keeps the network request/cache URL as the existing practice.html asset for offline compatibility.
- **Preservation:** Existing ss-practice-flash known-word storage remains unchanged; marking known and general A1 mixed practice continue to use the same local key and existing deck. Lesson routes, quiz logic and completion keys were not changed.
- **Commits:** A1 index 2da7c1401a79a22587bd8fee760fe1267e9fba37; Lesson 01 96ef9bf2b5e2b1e720ef00719d7f50558493dfa0; practice tagging/filter 3a76022019fe5f4c77f97af55b251732cfd9643b; added Lesson 01 cards 0eaecc30f16eb33bfd5279d31db826f07c7bd2cc; return-link style 45f4b120c84b93a95647d8c2da30c6de3375e251; lesson CTAs: L05 3ee853e0273f2ac6ce0f2fa8daaa7b832d75bd87, L06 33fb3fc0026ea1389e7da4507a2f51781aed9c35, L07 e07804854d3c0e49766878bfab88ba0dcb4c376a, L09 c42b2ca126a8b28a6adc5bcde9292b96f9278079, L15 64cb60a855034de9620cc31c1f19fa98f28e57e8, L16 8af78994fcfddc261d2dc5889bdcdd75b86c1adb, L17 286809f8f46a2116995c59fcb9ea7dd2094feed3, L18 9e63e6aed6ff2ed309e91b4e792af592623ed032, L20 d01c094134104db8a470be72c7709d1e897a3035, L21 ff856b0bac0cc7469313994099f8f32abeff1b4f, L22 40b36f426a95ef6220077d6de0217300e8c357f0, L23 32094d8eeaaa4e5360d11c2324096e3314f31f5e; service worker 65f92b06264b71d85d06d6f1a302528937492237.
- **Verification:** All 65 deck entries have a numeric lesson tag. Lesson 01 filters to nine cards; all 13 lesson routes above have a matching filtered deck. A1 index and all 13 lesson inline scripts parsed successfully. Source check confirms Lesson 01 is the main A1 CTA and the mixed practice link appears after the core lesson list. Service-worker cache advanced from v122 to **v123**.
- **Limitations:** No real browser was run. Still test the Lesson 01 link opens exactly nine cards, audio/flip/known/save/next work in that filtered deck, return-to-lesson works, the three existing modes remain unchanged in general practice, and offline launch works after a normal visit. The remaining A1 lessons without tagged cards need their own reviewed deck entries before adding lesson-practice links. SS-05 remains open for runtime QA and remaining deck coverage.

### Deployment checkpoint — after SS-05 A1 practice path

Repository main now contains service-worker cache **v123**. This supersedes v121/v122. Public propagation, installed-client cache activation and real learner tap-through remain unverified.

### SS-07 — Useful practice feedback, audio and round endings (12 December 2026)

- **Status:** Source implementation committed; inline JavaScript syntax, CSS structure and mocked summary rendering passed; real browser/audio interaction pending.
- **Flashcards:** Added a Listen button for the current card. It uses the shared es-ES speech handler when available, with a browser SpeechSynthesis fallback. Existing flip, known-word and next-card behavior is preserved.
- **Listening:** Each selected answer now receives both a visible ✓/✕ and textual feedback naming the Spanish phrase and correct meaning. After the 10-question round, the activity shows the score and a deduplicated 'Ghalat alfaaz' list; learner can retry or return to Modes.
- **Sentence building:** Pressing Check on an empty answer now prompts the learner to choose words and does not count as an incorrect response or disable Check. Non-empty wrong answers show the correct sentence and are tracked. At the end, the learner sees score, a 'Ghalat jumlay' list and a retry option.
- **Preservation:** No new storage keys or paid services. Existing ss-practice-flash known-word key and deck progress behavior remain unchanged. No lesson URLs, quiz data or course completion keys were altered.
- **Commits:** practice HTML/feedback/audio/summaries 52315d36a7d2f4be65a704c7adbdbe873720df14; service worker d3faebcb5bc50bab2d39489b208df7a7e0a50a31.
- **Verification:** Inline practice JavaScript parsed successfully; inline CSS braces balanced. All new feedback/summary IDs exist. Mocked finish handlers displayed Listening 7/10 with two deduplicated missed words and Sentence Building 6/1 with the missed correct phrase; summary panels became visible and question controls were hidden. Service-worker cache advanced from v123 to **v124**.
- **Limitations:** Mocked DOM checks do not prove rendered layout or actual speech playback. Test flashcard audio on Android with an installed Spanish voice, wrong/correct listening feedback, complete 10-question summary, empty sentence Check, wrong/correct sentence handling, retry and return-to-modes. SS-07 remains open for device QA.

### Deployment checkpoint — after SS-07 practice feedback

Repository main now contains service-worker cache **v124**. This supersedes v123. Public propagation, installed-client cache activation and actual browser/audio behavior remain unverified.

### SS-18 — Lesson position bar (Seekhein · Sunein · Quiz) (12 December 2026)

- **Status:** Shared source implementation committed; JavaScript syntax, CSS structure and mocked three-step rendering passed; rendered-browser scroll/anchor testing pending.
- **Change:** Shared a1/app-shell.js now adds a sticky step bar to lesson pages when it can identify a learning section, an audio phrase and a quiz. The bar links directly to those existing targets, highlights the current step as the learner scrolls, and does not remove, collapse or rewrite lesson content.
- **Language:** Labels follow the existing ss-language setting: Roman Urdu (Seekhein / Sunein / Quiz), Urdu (سیکھیں / سنیں / کوئز), or English (Learn / Listen / Quiz). The bar refreshes after the lesson language is changed. Storage access for the initial label is guarded.
- **Layout/accessibility:** Added responsive three-column styling, sticky placement below the mobile top bar, visible keyboard focus, anchor scroll offset, semantic nav label, and aria-current='step' for the active stage. If a page lacks a detectable audio or quiz target, the bar only includes valid steps or is omitted rather than creating a dead link.
- **Preservation:** Existing lesson content, URLs, quiz IDs, progress keys, audio handlers and completion logic remain unchanged. No new storage keys.
- **Commits:** shared shell stepbar 5d57c6f00a58c7df926448245d82ac7328a1169e; guarded language initialization 2fed51a664dbaaaf25fe22880faa7590d0bc640c; CSS cc1cb0c4ff3fb10af65e7c285287e2a0cb4199f8; service worker e8c91a152c016b07fc70be1ca51a3ddf136bae28.
- **Verification:** app-shell.js parses successfully; styles.css braces balanced. Mocked lesson DOM produced three links (Seekhein, Sunein, Quiz), selected the Learn step at the initial scroll position, and exposed language-refresh logic. Service-worker cache advanced from v125 to **v126**.
- **Limitations:** Mocked DOM does not confirm actual sticky behavior, anchor offsets, scroll tracking or RTL appearance on Android. Test A1 short and long lessons at 360px, tap each step, scroll through Learn/Listen/Quiz, switch Roman Urdu/Urdu/English and confirm active state. SS-18 remains open for device QA.

### Deployment checkpoint — after SS-18 lesson step bar

Repository main now contains service-worker cache **v126**. This supersedes v125. Public propagation, installed-client cache activation and actual mobile scrolling remain unverified.

### SS-20 — Consistent matching-mode naming (12 December 2026)

- **Status:** Source copy committed; JavaScript syntax and source label checks pending final consolidated verification.
- **Finding confirmed:** Homepage Roman Urdu calls the activity 'Jor milayein', while the A1 Practice Studio called it only 'Matching'.
- **Change:** Homepage labels now pair the familiar Roman Urdu/Urdu wording with the English mode name ('Matching · Jor milayein' / 'Matching · جوڑ ملائیں'); English homepage also shows 'Matching · Jor milayein'. The practice mode card now uses 'Matching · Jor milayein' and its description says to pair Spanish words with their meanings.
- **Commits:** homepage app.js 33d51d6e128b1d23a8f5e0253ae5d831670b9487; A1 practice page b91ca961d5e56f298a481dd41c02bbed72056b72; service worker 105b4448cd3e9613994328f08c51f5bec71b993c.
- **Verification:** Source labels updated on both surfaces; cache advanced from v126 to **v127**. Rendered language switching and tap-through still need browser verification.

### Deployment checkpoint — after SS-20 matching terminology

Repository main now contains service-worker cache **v127**. This supersedes v126. Public propagation and rendered language-switching remain unverified.

### SS-04 — A1 Roman Urdu-first localization, first lesson batch (12 December 2026)

- **Status:** First A1 entry/lesson/practice batch implemented; JavaScript syntax and three-language quiz simulations passed; the full A1/A2 localization remains open.
- **A1 course entry:** Changed the course heading, pathway/progress labels, lesson-list heading and first lesson title to Roman Urdu-first wording. Lesson 01 is still the primary CTA; mixed practice remains below the core lesson list.
- **A1 Lesson 01:** Changed the main heading, lesson section headings, instructions, phrase meanings and dialogue support to include clear Roman Urdu. Spanish phrases and audio text remain unchanged.
- **Quiz localization:** Lesson 01 questions, answer options, explanations, status, check button, score feedback and completion message now support Roman Urdu, Urdu and English. The quiz preserves selected answers by original option identity when the language changes, and preserves the existing pass threshold and ss-a1-done save key. Shared app-shell.js calls the lesson quiz refresh hook after a language change.
- **A1 Practice page:** Changed the mode-selection headings, flashcard/matching/listening/sentence labels and key controls/feedback to Roman Urdu-first wording. Existing ss-practice-flash storage remains unchanged.
- **Commits:** shared shell quiz refresh 4e73b649bf9eaddd362f60f69a231502ad545787; Lesson 01 quiz language support dc4f520046c1ca387dea2fa12f65833050aaebd0; Lesson 01 static headings/instructions f343d599368879bef2c51f5bfcc81f03fc229e30; Roman Urdu phrase/dialogue support 799e509bd83bbface9b5aca9154b3d36599bb3ba; A1 course entry aa2552f4efd9a492f1380ed7820442c53f8a5966; practice labels fccd67795222bda556efdae2369d3b6e8a62c979; practice controls/feedback c503e8f4a3213d3a51c5230b74330de416e974e8 and 8fb66dd3dd3722deb2eb6c5457d4b55fb47ce713; service worker 870ccd312dd3f853c6afdb3d8ee8fcb2f4496cbc.
- **Verification:** app.js and app-shell.js parsed; Lesson 01, practice and A1 index inline scripts parsed; CSS braces balanced. Mocked quiz run passed all six answers in Roman Urdu, saved completion through the existing ss-a1-done path, then switched to Urdu and confirmed the score/completion text changed without losing answers. Source check confirms Roman Urdu, Urdu and English question strings exist. Service-worker cache advanced from v127 to **v128**.
- **Still open:** This is not a full SS-04 fix. Remaining A1 lesson headings, explanations, quizzes and practice meanings still need page-by-page localization and review; then repeat for A2. Some static practice meanings remain English, and the rest of the course index remains English. Test the language switch on a real browser and have the Roman Urdu/Urdu copy reviewed for naturalness.

### Deployment checkpoint — after SS-04 first A1 localization batch

Repository main now contains service-worker cache **v128**. This supersedes v127. Public propagation, installed-client cache activation and rendered language switching remain unverified.

### SS-04 incremental update — A1 Lesson 02 quiz localization (12 December 2026)

- **Status:** A1 Lessons 01–02 quiz content now supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 02 quiz questions, options, explanations, answer status, score feedback and completion copy now switch languages through the same shared ssRefreshLessonQuiz hook. Answer selection is stored by original option identity so changing language does not lose answers. The existing pass threshold and ss-a1-done lesson-02 key remain unchanged. The quiz instruction is now Roman Urdu-first.
- **Commit:** A1 Lesson 02 ab01f8a269e5644c92dc7467c312ff964843ab43.
- **Verification:** Lesson 02 inline script parsed; mocked five-question run passed 5/5, showed the completion state, preserved progress through the existing save function, and changed the result from Roman Urdu to English after language refresh.
- **Cache:** Service worker advanced from v128 to **v129** (commit 58c000effec5fe9fa023a6b0947496bec5003fb0).
- **Still open:** Continue page-by-page through A1, including static explanations and all practice meanings, then A2. Browser language switching and naturalness review remain pending.

### Deployment checkpoint — after SS-04 Lesson 02 localization

Repository main now contains service-worker cache **v129**. This supersedes v128. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 03 quiz localization (12 December 2026)

- **Status:** A1 Lessons 01–03 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 03 numbers/time/date quiz questions, options, explanations, status, score and completion copy now use the shared ssRefreshLessonQuiz language hook. Static section headings and quiz instruction were also changed to Roman Urdu-first wording. Existing score threshold and ss-a1-done lesson-03 key remain unchanged.
- **Commits:** Lesson 03 quiz localization 1002bb7e8b903335032326800a9a2de0c6059f2b; static headings/instructions 4c4d5a2b5a4ce67c35d11cd09ea90ad7987004d3; service worker  ac69d21ce4950a0147bf0ff58df708ae8b8f626d.
- **Verification:** Inline script parsed; mocked six-question run passed 6/6, showed completion through the existing save path, then switched the result to Urdu. Service-worker cache advanced from v129 to **v130**.
- **Still open:** Continue page-by-page across A1, including full instructions/explanations and practice meanings, then A2. Human language review and real browser switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 03 localization

Repository main now contains service-worker cache **v130**. This supersedes v129. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 04 quiz localization (12 December 2026)

- **Status:** A1 Lessons 01–04 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 04 family/countries quiz questions, options, explanations, status, score and completion copy now use the shared ssRefreshLessonQuiz hook. Main lesson title, section headings and quiz instructions are Roman Urdu-first. Existing pass threshold and ss-a1-done lesson-04 key are unchanged.
- **Commit:** Lesson 04 localization 11c5e3cd7a5e6987b499da0e66d5f664af495c69.
- **Verification:** Inline script parsed; mocked six-question run passed 6/6, showed completion through the existing save path, and switched score text from Roman Urdu to Urdu. Service-worker cache advanced from v130 to **v131** (commit 9435c2769ec675473832b2954e9c31abf6500e64).
- **Still open:** Continue through A1 lesson-by-lesson, including explanations, phrase meanings, practice page content and index titles; then A2. Human copy review and real browser switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 04 localization

Repository main now contains service-worker cache **v131**. This supersedes v130. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 05 quiz localization (12 December 2026)

- **Status:** A1 Lessons 01–05 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 05 everyday objects/places quiz questions, options, explanations, status, score and completion copy now use the shared language-refresh hook. Main heading, section labels and quiz instructions are Roman Urdu-first. Existing pass threshold and ss-a1-done lesson-05 key remain unchanged.
- **Commit:** Lesson 05 localization 8ec39b813f5863a6ebf0ef341c1e74ccc4dd1047.
- **Verification:** Inline script parsed; mocked six-question run passed 6/6, showed completion through the existing save path and changed score feedback to Urdu. Service-worker cache advanced from v131 to **v132** (commit 7ee2b1a2f3c530051a28cf67522e8fd4685378f7).
- **Still open:** Continue A1 page-by-page, including phrase explanations and practice meanings, then A2; real browser switching and copy review remain pending.

### Deployment checkpoint — after SS-04 Lesson 05 localization

Repository main now contains service-worker cache **v132**. This supersedes v131. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 06 quiz localization (12 December 2026)

- **Status:** A1 Lessons 01–06 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 06 food/café/shopping quiz questions, options, explanations, status, score and completion copy now use the shared language-refresh hook. Main title, section headings and quiz instruction are Roman Urdu-first. Existing pass threshold and ss-a1-done lesson-06 key remain unchanged; earlier SS-06 pronunciation corrections were preserved.
- **Commit:** Lesson 06 localization 3eda6164ebb1932becda463fff60a18e2984f8d7.
- **Verification:** Inline script parsed; mocked six-question run passed 6/6, showed completion via the existing save path, switched score feedback to Urdu, and confirmed the existing targeted pronunciation corrections remain in the page. Service-worker cache advanced from v132 to **v133** (commit 9efdb7f9239dc65f390a83ef40bb2a5b6bcb4e95).
- **Still open:** Continue through A1, full practice meanings, then A2; human copy review and real browser language switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 06 localization

Repository main now contains service-worker cache **v133**. This supersedes v132. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 07 quiz localization (12 December 2026)

- **Status:** A1 Lessons 01–07 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 07 ser/estar/tener/ir/querer quiz questions, options, explanations, status, score and completion copy now use the shared language-refresh hook. Main title, section headings and quiz instruction are Roman Urdu-first. Existing pass threshold and ss-a1-done lesson-07 key remain unchanged.
- **Commit:** Lesson 07 localization b5f35b017fb8644f60201c6d15150f1f23f28dc8.
- **Verification:** Inline script parsed; mocked six-question run passed 6/6, showed completion through the existing save path and switched feedback to Urdu. Service-worker cache advanced from v133 to **v134** (commit 2f666a71a41c412e9cede5b128ebf70d46607f8c).
- **Still open:** Continue A1 Lessons 08–25, phrase explanations and practice meanings, then A2; human copy review and real browser language switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 07 localization

Repository main now contains service-worker cache **v134**. This supersedes v133. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 08 checkpoint localization (12 December 2026)

- **Status:** A1 Lessons 01–08 quiz/checkpoint content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** The 10-question Starter Review checkpoint now localizes all questions, options, explanations, status, score and completion feedback in Roman Urdu, Urdu and English. Review title, section labels, checkpoint instructions and key verb reminder are Roman Urdu-first. Existing 7/10 pass threshold and ss-a1-done lesson-08 key remain unchanged.
- **Commits:** Lesson 08 quiz  b3dd869a810624f0297fc799fd55802b8c1161e5; checkpoint instruction refinement 79ce4c8efb97fcd08f953c8501813b595b863bdd; service worker ed7a458c36f8e884bea35af108e99483f4981af3.
- **Verification:** Inline script parsed; mocked 10-question run passed 10/10, showed completion through the existing save path and switched score feedback to Urdu. Service-worker cache advanced from v134 to **v135**.
- **Still open:** Continue A1 Lessons 09–25, full explanations/practice meanings, then A2. Human copy review and real browser language switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 08 checkpoint localization

Repository main now contains service-worker cache **v135**. This supersedes v134. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 09 localization (12 December 2026)

- **Status:** A1 Lessons 01–09 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 09 personal-information/question-words quiz questions, options, explanations, status, score and completion feedback now support Roman Urdu, Urdu and English. Main title, section headings and learning labels were made Roman Urdu-first. Existing pass threshold and `ss-a1-done` lesson-09 progress key are preserved.
- **Verification:** Inline script parsed; mocked six-question run passed 6/6, completion panel appeared through the existing progress-save path, and score feedback switched to Urdu. One static copy assertion in the local harness did not match the page's already-different Roman Urdu instruction wording; visual/browser review remains pending.
- **Cache:** Service worker advanced from v135 to **v136** (commit `cd9725f3e832bc7182711f6c1b6b6388322550b4`).
- **Still open:** Continue A1 Lessons 10–25, practice meanings, then A2; human copy review and real browser language switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 09 localization

Repository main now contains service-worker cache **v136**. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 10 localization (12 December 2026)

- **Status:** A1 Lessons 01–10 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 10 articles, grammatical gender and plural quiz now localizes all eight questions, options, explanations, status, score and completion feedback. Lesson title, section headings, quiz instructions and initial progress text are Roman Urdu-first. Existing 6/8 pass threshold and `ss-a1-done` lesson-10 progress key remain unchanged.
- **Commit:** Lesson 10 localization `1a69a7f34ee19a5ebd58e4360ea5e09d68614987`.
- **Verification:** Inline script parsed; mocked eight-question run passed 8/8, completion panel appeared through the existing save path, and result feedback switched to Urdu. Service worker advanced from v136 to **v137** (commit `a021bf32df798ed81c9d2683475e30232372cced`).
- **Still open:** Continue A1 Lessons 11–25, practice meanings, then A2. Human copy review and real browser language switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 10 localization

Repository main now contains service-worker cache **v137**. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 11 localization (12 December 2026)

- **Status:** A1 Lessons 01–11 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 11 adjectives/descriptions quiz now localizes all eight questions, options, explanations, status, score and completion feedback. Lesson title, section labels and initial progress text are Roman Urdu-first. Existing 6/8 pass threshold and `ss-a1-done` lesson-11 progress key remain unchanged.
- **Commit:** Lesson 11 localization `1b3b6c80516f521daf477ff73d79c7c98d44ce69`.
- **Verification:** Inline script parsed; mocked eight-question run passed 8/8, completion panel appeared through the existing save path, and result feedback switched to Urdu. Service worker advanced from v137 to **v138** (commit `9dcfcdbacdce162e712a8d3492e8c65313291444`).
- **Still open:** Continue A1 Lessons 12–25, practice meanings, then A2. Human copy review and real browser language switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 11 localization

Repository main now contains service-worker cache **v138**. Public propagation and real browser language switching remain unverified.

### SS-04 incremental update — A1 Lesson 12 localization (12 December 2026)

- **Status:** A1 Lessons 01–12 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 12 regular -AR/-ER/-IR present-tense quiz now localizes all eight questions, options, explanations, status, score and completion feedback. Lesson title, section headings and initial progress text are Roman Urdu-first. Existing 6/8 pass threshold and `ss-a1-done` lesson-12 progress key remain unchanged.
- **Commit:** Lesson 12 localization `91f4896c1fef0e306ddb625f2c30b0910ad5e219`.
- **Verification:** Inline script parsed; mocked eight-question run passed 8/8, completion panel appeared through the existing save path, and result feedback switched to Urdu. Service worker advanced from v138 to **v139** (commit `0b4e62b53b5d7ea3e15202bc9d86ff5b6df8645f`).
- **Still open:** Continue A1 Lessons 13–25, practice meanings, then A2. Human copy review and real browser language switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 12 localization

Repository main now contains service-worker cache **v139**. Public propagation and real browser language switching remain unverified.


### SS-04 incremental update — A1 Lesson 13 localization (12 December 2026)

- **Status:** A1 Lessons 01–13 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 13 essential irregular verbs (ser, estar, tener, ir and hacer) quiz now localizes all eight questions, options, explanations, status, score and completion feedback in Roman Urdu, Urdu and English. Visible lesson title, section labels, quiz instruction and initial progress text are Roman Urdu-first. Existing 6/8 pass threshold and `ss-a1-done` lesson-13 progress key remain unchanged.
- **Commit:** Lesson 13 localization `c454ec899aa15a060264b1ae4ad90b515b3bdc4c`.
- **Verification:** Quiz script passed JavaScript syntax parsing; content was checked against the lesson's five verb paradigms and examples. Interactive mock run, real browser language switching, RTL rendering and human copy review remain pending.
- **Cache:** Service worker advanced from v139 to **v140** (commit `d7bbc8d20f32489ada0a30522de8363aeb2f5f5a`).
- **Still open:** Continue A1 Lessons 14–25, practice meanings, then A2. Human copy review and real browser language switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 13 localization

Repository main now contains service-worker cache **v140**. Public propagation and real browser testing remain unverified.


### SS-04 incremental update — A1 Lesson 14 localization (12 December 2026)

- **Status:** A1 Lessons 01–14 quiz content supports Roman Urdu, Urdu and English; broader A1 localization remains open.
- **Change:** Lesson 14 negative sentences, sentence order, nunca/tampoco and yes/no questions quiz now localizes all eight questions, options, explanations, status, score and completion feedback. Lesson title, section labels, quiz instruction and initial progress text are Roman Urdu-first. Existing 6/8 pass threshold and `ss-a1-done` lesson-14 progress key remain unchanged.
- **Commit:** Lesson 14 localization `563089780914b54af68e812eb2278f9127f4c6ec`.
- **Verification:** Inline quiz script passed JavaScript syntax parsing; all eight question records and their correct-answer indices were checked against the lesson examples. Interactive mock run, real browser language switching, RTL rendering, and human copy review remain pending.
- **Cache:** Service worker advanced from v140 to **v141** (commit `414280303c2f42fa1b00155054afa0f704a1cf90`).
- **Still open:** Continue A1 Lessons 15–25, practice meanings, then A2. Human copy review and real browser switching remain pending.

### Deployment checkpoint — after SS-04 Lesson 14 localization

Repository main now contains service-worker cache **v141**. Public propagation and real browser testing remain unverified.


### SS-04 incremental update — A1 Lesson 15 quiz localization (13 December 2026)

- **Status:** A1 Lessons 01–15 quiz content now supports Roman Urdu, Urdu and English; wider lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 15 calendar/schedules quiz now localizes all eight questions, options, explanations, answer status, score and completion feedback in all three languages through the shared `ssRefreshLessonQuiz` hook. Language changes preserve selected answers and completed results. The Spain-specific date item distinguishes the common Spain form `el uno de febrero` from the also-understood `el primero de febrero`.
- **Progress safety:** Preserved all eight questions, answer indices, 6/8 completion threshold, `ssSaveProgress("ss-a1-done","lesson-15")`, lesson URL, and existing navigation. No progress key or lesson ID was changed.
- **Commit:** Lesson 15 localization `aaf4888ebc26d4f6aa2d174ddbeb3076c811da84`.
- **Cache:** Service worker advanced from v141 to **v142**; Lesson 15 was already present in the precache list. Cache update commit: `8aee08ec2a1d2322658b217b77356043b7c8f13f`.
- **Verification:** Source-level checks confirm eight question records with Roman Urdu/Urdu/English variants, shared language-refresh hook registration, preserved answer identity and progress-save call. Real browser interaction, RTL rendering, TTS, mobile layout and live deployment remain unverified until separately tested.
- **Next:** Continue A1 Lessons 16–20, then 21–25; complete A1 practice activities and proceed to A2 localization. Keep the 24 original UX/UI audit findings SS-01–SS-24 as the source of truth; do not repeat completed fixes.


### SS-04 incremental update — A1 Lesson 16 quiz localization (13 December 2026)

- **Status:** A1 Lessons 01–16 quiz content supports Roman Urdu, Urdu and English; wider lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 16 town/directions quiz now localizes all eight questions, options, explanations, answer status, score and completion feedback in all three languages through the shared `ssRefreshLessonQuiz` hook. Language changes preserve selected answers and completed results.
- **Progress safety:** Preserved all eight questions, correct-answer indices, 6/8 completion threshold, `ssSaveProgress("ss-a1-done","lesson-16")`, lesson URL and existing navigation.
- **Commit:** Lesson 16 localization `37f2fb38eb34fddad987317ef94cf9a4fdbc0ee6`.
- **Cache:** Service worker advanced from v142 to **v143** (commit `9e68e982f2aee6529e3bc5ac5449d8b6788371fa`). Lesson 16 was already in the precache list.
- **Verification:** Inline quiz script passed JavaScript syntax parsing; eight question records confirmed. Full interactive mock, real browser interaction, Urdu RTL rendering, TTS, mobile layout and live deployment remain unverified.
- **Next:** Continue A1 Lesson 17, then sequentially through Lesson 25; complete A1 practice meanings, then A2. Keep SS-01–SS-24 as the source of truth; do not redo completed fixes.


### SS-04 incremental update — A1 Lesson 17 quiz localization (14 December 2026)

- **Status:** A1 Lessons 01–17 quiz content supports Roman Urdu, Urdu and English; wider lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 17 shopping/prices/quantities quiz now localizes all eight questions, options, explanations, answer status, score and completion feedback in all three languages through `ssRefreshLessonQuiz`. Option order is randomized consistently across all three languages; language switching preserves selected answers and completed results.
- **Progress safety:** Preserved all eight questions, correct-answer identity, 6/8 completion threshold, `ssSaveProgress("ss-a1-done","lesson-17")`, lesson URL and existing navigation.
- **Commit:** Lesson 17 localization `3cc632ba9bba4c7f458fad6183e3a99690f0688d`.
- **Cache:** Service worker advanced from v143 to **v144** (commit `4d6155256ba6cf548da1f85cfc630f0a4dc26e9a`). Lesson 17 was already in the precache list.
- **Verification:** Inline quiz script passed JavaScript syntax parsing; eight question records confirmed. Real browser interaction, RTL rendering, TTS, mobile layout and live deployment remain unverified.
- **Next:** Continue A1 Lesson 18, then sequentially through Lesson 25; complete A1 practice meanings, then A2. Keep SS-01–SS-24 as the source of truth; do not redo completed fixes.


### SS-04 incremental update — A1 Lesson 18 quiz localization (14 December 2026)

- **Status:** A1 Lessons 01–18 quiz content supports Roman Urdu, Urdu and English; wider lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 18 daily-routine, frequency and hobbies quiz now localizes all eight questions, options, explanations, status, score and completion feedback in all three languages through `ssRefreshLessonQuiz`. Language refresh preserves selected answers and completed results; randomized option order remains consistent across languages.
- **Progress safety:** Preserved all eight questions, correct-answer identity, 6/8 threshold, `ssSaveProgress("ss-a1-done","lesson-18")`, lesson URL and existing navigation. Lesson 18 was already precached.
- **Commits:** Lesson `64d97d2de9301aad47e6176142cf4455c5144592`; service-worker cache v145 `969c148787f42317102d7b26a78e0526ac2b1953`.
- **Verification:** Inline JavaScript syntax parsing passed; eight tri-lingual question records, refresh hook and existing progress-save call were confirmed. Real browser language switching, Urdu RTL, TTS, mobile layout, live Pages deployment and offline QA remain unverified.
- **Next:** Continue A1 Lesson 19, then Lessons 20–25; complete A1 practice activities, then proceed to A2. Do not redo Lessons 01–18.


### SS-04 incremental update — A1 Lesson 19 checkpoint quiz localization (14 December 2026)

- **Status:** A1 Lessons 01–19 quiz/checkpoint content supports Roman Urdu, Urdu and English; wider lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 19's 12-question mixed A1 checkpoint now localizes every question, option, explanation, answer count, score/percentage, pass/fail message, retry note and completion message in all three languages through `ssRefreshLessonQuiz`. Language switching preserves selected answers and finished results.
- **Progress safety:** Preserved all 12 questions, correct-answer identity, original 9/12 (75%) pass threshold, `ssSaveProgress("ss-a1-done","lesson-19")`, checkpoint completion behavior and navigation. Lesson 19 was already precached.
- **Commits:** Lesson `bc1d254ee723e2eb612c839c7b9a81ffb83f139a`; service-worker cache v146 `2e6f2fefeeb60519120acf97bdb54b16a13a07a3`.
- **Verification:** Inline JavaScript syntax parsing passed; 12 tri-lingual question records, original threshold and progress-save call were confirmed. Real browser language switching, Urdu RTL, TTS, mobile layout, live Pages deployment and offline QA remain unverified.
- **Next:** Continue A1 Lesson 20, then Lessons 21–25; complete A1 practice activities, then proceed to A2. Do not redo Lessons 01–19.


**Lesson 19 follow-up validation:** Corrected the quiz option class composition so the selected answer and correct-answer styling can coexist after submission; the updated inline script passed JavaScript syntax parsing. Follow-up source commit: `7abf8ab70161633046a482eeb462d9859173b679`. This is a presentation-only correction; question content, 9/12 threshold and progress key are unchanged.


### SS-04 incremental update — A1 Lesson 20 quiz localization (14 December 2026)

- **Status:** A1 Lessons 01–20 quiz content supports Roman Urdu, Urdu and English; broader lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 20 weather/seasons quiz now localizes all eight questions, options, explanations, answer status, score and completion feedback in all three languages through `ssRefreshLessonQuiz`. Selected answers and completed results are preserved when the learner changes language.
- **Progress safety:** Preserved all eight questions, correct-answer indices, 6/8 pass threshold, `ssSaveProgress("ss-a1-done","lesson-20")`, lesson URL and existing navigation. Lesson 20 was already precached.
- **Commits:** Lesson `730ddfb1b20f6ade104082cc07c4fb3f8aef3113`; service-worker cache v147 `3d3118d6d0d0d56b0a226a4a7e93d07e4d8bf99a`.
- **Verification:** Inline JavaScript syntax parsing passed; eight tri-lingual question records, language-refresh hook, 6/8 threshold and original progress-save call were confirmed. Real browser language switching, Urdu RTL, TTS, mobile layout, live Pages deployment and offline QA remain unverified.
- **Next:** Continue A1 Lessons 21–25; then complete A1 practice activities and proceed to A2. Do not redo Lessons 01–20.


### SS-04 incremental update — A1 Lesson 21 quiz localization (14 December 2026)

- **Status:** A1 Lessons 01–21 quiz content supports Roman Urdu, Urdu and English; broader lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 21 home/household quiz localizes all eight questions, options, explanations, answer status, score, pass/fail and completion feedback in all three languages through `ssRefreshLessonQuiz`. Language refresh preserves selected answers and completed results.
- **Progress safety:** Preserved eight questions, correct-answer identities, original 6/8 pass threshold, `ssSaveProgress("ss-a1-done","lesson-21")`, lesson URL and navigation. Lesson 21 was already precached.
- **Verification:** Inline JavaScript syntax parsing passed; eight tri-lingual records and original progress-save/threshold markers confirmed. Real browser language switching, Urdu RTL, TTS, mobile layout, live Pages deployment and offline QA remain unverified.
- **Next:** Continue A1 Lessons 22–25; then complete A1 practice activities and proceed to A2. Do not redo Lessons 01–21.


### SS-04 incremental update — A1 Lesson 22 quiz localization (14 December 2026)

- **Status:** A1 Lessons 01–22 quiz content supports Roman Urdu, Urdu and English; broader lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 22 clothes/colours/shopping quiz localizes all eight questions, options, explanations, answer status, score, pass/fail and completion feedback in all three languages through `ssRefreshLessonQuiz`. Language refresh preserves selected answers and completed results.
- **Progress safety:** Preserved eight questions, correct-answer identities, original 6/8 pass threshold, `ssSaveProgress("ss-a1-done","lesson-22")`, lesson URL and navigation. Lesson 22 was already precached.
- **Verification:** Inline JavaScript syntax parsing passed; eight tri-lingual records and original progress-save/threshold markers confirmed. Real browser language switching, Urdu RTL, TTS, mobile layout, live Pages deployment and offline QA remain unverified.
- **Next:** Continue A1 Lessons 23–25; then complete A1 practice activities and proceed to A2. Do not redo Lessons 01–22.


### SS-04 incremental update — A1 Lesson 23 quiz localization (14 December 2026)

- **Status:** A1 Lessons 01–23 quiz content supports Roman Urdu, Urdu and English; wider lesson-body, practice and A2 localization remain open.
- **Change:** Lesson 23 body/health quiz localizes all eight questions, options, explanations, answer status, score, pass/fail and completion feedback in all three languages through `ssRefreshLessonQuiz`. Language switching preserves selected answers and the finished result.
- **Progress safety:** Preserved eight questions, correct-answer identities, original 6/8 threshold, `ssSaveProgress("ss-a1-done","lesson-23")`, lesson URL and navigation. Lesson 23 was already precached; service-worker cache advanced from v149 to v150.
- **Commits:** Lesson `ec32bda5eb823a384697185f019892f46918ab2b`; service-worker update `ce466de04165f26d71044e93117eb07c3193f528`.
- **Verification:** Source structure and preservation markers checked. Browser language switching, Urdu RTL, TTS, mobile layout, live Pages deployment and offline QA remain unverified.
- **Next:** Continue A1 Lessons 24–25; then complete A1 practice activities and proceed to A2. Do not redo Lessons 01–23.
