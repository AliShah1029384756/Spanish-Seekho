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

## 14. Independent UX audit — controlled repair log (12 December 2026)

Source: owner-provided **Spanish Seekho UX/UI and functional audit** dated 12 December 2026 (18 sections; local repository snapshot at commit 8cded06). Its testing limitations remain in force: no live Pages access, physical Android device, audible TTS check, real dictionary-service validation, screen-reader run or learner study was completed by that reviewer.

### SS-01 — P0 — Word Explorer JavaScript parse failure

- **Source finding:** `tools/word-explorer.js`, `escapeHTML()`, malformed quote mapping prevented the entire script from parsing.
- **Repair:** restored the five HTML entities (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`).
- **Evidence:** source parsed successfully with `new Function()` on the repaired script. Committed on this repair branch; external dictionary/translation services and live browser behavior remain unverified.
- **Status:** source fix committed; runtime/service/live verification pending.

### SS-02 — P1 — Homepage Practice Studio tiles were decorative

- **Source finding:** four homepage practice cards were non-interactive `article` elements even though they looked tappable.
- **Repair:** converted each card into a semantic link targeting its matching activity on `a1/practice.html` with a URL fragment (`#flash`, `#matching`, `#listening`, `#sentence`). The practice page now reads the fragment and starts the requested mode using its existing start control. Existing activity logic and progress storage are unchanged. Link cards receive visible hover/focus affordances.
- **Cache:** app-shell cache version advanced from `spanish-seekho-v113` to `spanish-seekho-v114`; existing precache paths already include the homepage, stylesheet and A1 practice page.
- **Source verification:** all four homepage links match their target start controls; A1 practice inline JavaScript parses; Word Explorer JavaScript parses; CSS brace balance passes; service-worker cache v114 and existing precache entries are confirmed. Browser interaction, cache update and live verification remain pending.
- **Status:** source implementation committed on the repair branch; do not treat as deployed or live-verified.

### Next queue

Continue with SS-03 (visible completed-lesson states) after checking all six level index progress-key schemas. Then address SS-05/SS-07 as a coherent A1 learning-to-practice loop, followed by the A1-first Roman Urdu and pronunciation work. Keep SS-04 language scope incremental; do not claim whole-site translation coverage.
### SS-03 — P1 — Completed lesson states missing from all six level indexes

- **Source finding:** completed lesson counts were visible, but the lesson cards themselves did not identify completed lessons or the next step.
- **Preservation check:** each index's existing core key was confirmed (`ss-a1-done` through `ss-c2-done`). The core lesson cards are 25 for A1, 23 for A2 and 24 each for B1–C2. Existing progress arrays remain read-only; no key, value, route, denominator or completion threshold was changed.
- **Repair:** all six index pages now read their existing level-specific key, mark matching lesson cards with `✓ Mukammal` and a saved-on-this-device label, and highlight the first unfinished core lesson as `Agla lesson` once any lesson has been completed. End-of-level activities are excluded from this core lesson calculation.
- **Shared styling:** `a1/course.css` adds distinct completed and next-lesson card states; all six level indexes already load this shared stylesheet.
- **Cache:** service-worker cache advanced from v114 to v115. The existing index and shared stylesheet paths were already precached.
- **Source verification:** all six inline scripts parse; each uses its correct existing progress key; card counts match the existing index inventory; shared CSS and cache v115 are present. A synthetic DOM/localStorage simulation passed on all six levels: saved Lessons 01 and 07 receive completion states and Lesson 02 is selected as the first unfinished next step. Real browser rendering, physical-device/mobile and live deployment remain pending.
- **Status:** source implementation committed on the repair branch; not deployed or live-verified.
### SS-08 — P1 — Homepage quick-quiz feedback and retry

- **Source finding:** the homepage quick quiz did not visually identify the selected/correct answer; the correct option was fixed first and every answer became disabled without a retry control.
- **Repair:** shuffled the three answer buttons on initial load and on retry; a checked response now gives the correct option a clear green state and a wrong selection a red state; added a translated retry button in Roman Urdu, Urdu and English. Existing `quiz1` completion is still saved only after a correct answer, using the unchanged `ss-completed` key.
- **Accessibility:** disabled answer text remains full-strength; answer feedback continues to use the existing `aria-live` region.
- **Cache:** service-worker cache advanced from v115 to v116; homepage/app.js/styles.css were already precached.
- **Source verification:** `app.js` parses; a synthetic DOM test passed wrong-answer highlighting, correct-answer highlighting, retry reset, correct-answer persistence and all three retry translations. Browser rendering and live verification remain pending.
- **Status:** source implementation committed on the repair branch; not deployed or live-verified.
### SS-17 — P2 — Duplicate A1 lesson speech handlers

- **Source finding:** the shared `a1/app-shell.js` captures clicks on `[data-say]` and invokes the configured Spanish speech engine, while A1 Lessons 01–11 also attached a second local speech listener to the same buttons. One tap could therefore start two competing utterances.
- **Repair:** removed the redundant page-level listeners from A1 Lessons 01–11. The shared app-shell remains the single handler and retains its es-ES voice selection, playback state and error handling. Speech buttons and their `data-say` text remain unchanged.
- **Scope check:** source search identified the 11 duplicated lesson handlers; A1 practice and assessment use the shared speech function as a guarded fallback rather than a second `data-say` listener.
- **Cache:** service-worker cache advanced from v117 to v118; all 11 lesson routes were already precached.
- **Source verification:** all 11 lesson inline scripts parse; each still loads `app-shell.js` and retains its `data-say` controls; none retains a local `[data-say]` click handler. Actual audible output on Android remains unverified.
- **Status:** source implementation committed on the repair branch; not deployed or live-verified.
### SS-06 — P1 — Targeted Castilian pronunciation-guide corrections (partial)

- **Project policy checked:** `docs/PRONUNCIATION-NOTATION-POLICY.md` explicitly specifies Roman Urdu `th` for Castilian /θ/ (English *think*), permits Urdu `تھ` only as a labelled approximation, and prohibits unqualified `ث` because Urdu readers commonly read it as /s/.
- **Repairs:** homepage `Hola` Urdu aid corrected from `ہولا` to `اولا`; homepage `Gracias` Urdu aid corrected from `گراسیاس` to `گرا تھیاس` and the Roman Urdu/Urdu/English footer notes now explain the Castilian /θ/ approximation. `propietario` stress corrected to `pro-pye-TA-ryo` in Spain Housing. Unqualified `ث` pronunciation spellings were replaced with `تھ` in A1 Lesson 06 and 20 and A2 Lessons 04, 08 and 09.
- **Source verification:** homepage JS and all six changed HTML pages parse; no unqualified `ث` remains in the inspected changed pages; cache v120 is present.
- **Remaining work:** this is not a complete phonetic sign-off. A full A1/A2 pronunciation inventory and fluent-speaker review of all cues remain open. Roman Urdu/Urdu cues remain approximate, and audible TTS was not tested.
- **Status:** targeted source corrections committed on the repair branch; broader SS-06 review and live/device verification pending.
### SS-05 — P1 — A1 Lesson 1 learning-to-practice path (partial)

- **Source finding:** the A1 index led with a generic A1 Practice button, while Lesson 1 had no direct route to practise the phrases just taught. The shared practice deck mixed vocabulary across the level.
- **Repair:** the A1 index primary action now opens Lesson 1, with Practice Studio retained as a secondary link. Lesson 1 now offers a direct “Is lesson ki mashq” link. The practice page recognises `#lesson-01` and scopes Flashcards, Matching and Listening to eight Lesson 1 phrases, and Sentence Building to two Lesson 1 sentence patterns. The broader 60-item deck remains available when no lesson fragment is present; the full deck now has 64 items after adding the Lesson 1 phrases.
- **Preservation:** no existing route or localStorage key changed; the practice page uses a URL fragment rather than a query string to avoid changing the request path for offline cache matching.
- **Source verification:** practice, Lesson 1 and A1 index scripts parse; the scoped deck contains eight mapped Lesson 1 phrases and two Lesson 1 sentence patterns; index-to-lesson and lesson-to-practice links are present; cache v121 is set.
- **Remaining work:** lesson-specific tagging and entry links for A1 Lessons 02–25 remain open. Real browser interaction, offline fragment navigation and live verification remain pending.
- **Status:** first A1 learning-loop slice committed on the repair branch; SS-05 remains partially open.
### SS-07 — P1 — A1 Practice Studio feedback and round completion (partial)

- **Flashcards:** added a Listen control that uses the existing shared Spanish speech handler.
- **Listening:** tracks missed Spanish words; adds visible ✓/✗ text alongside colour states; shows a round score and the words to review; offers a retry action rather than silently returning to the mode menu.
- **Sentence building:** an empty Check now prompts the learner to select words and does not score or advance the round. Completed rounds show a score and missed sentence prompts, with a retry action.
- **Preservation:** existing flashcard-known key `ss-practice-flash`, lesson progress keys and the four activity modes remain unchanged. Lesson-specific filtering from SS-05 remains supported.
- **Source verification:** practice-page JavaScript parses; controls, empty-answer guard, score summaries, missed-item lists and retry handlers are present; cache v122 is set.
- **Remaining work:** synthetic/browser interaction for full rounds, audio output, mobile touch/keyboard and live deployment remain pending. Matching and all other practice feedback need a broader learner-language/accessibility pass.
- **Status:** source implementation committed on the repair branch; SS-07 remains partially open pending runtime verification and broader feedback review.
### SS-04 — P1 — Roman Urdu-first A1 content pilot

- **Source finding:** the Roman Urdu homepage led into English headings, dialogue instructions and quiz questions in A1 Lesson 1. The language selector correctly discloses that it does not translate lesson content; this repair does not misrepresent it as a whole-site translator.
- **Repair:** A1 Lesson 1 now declares `ur-Latn` as its default document language; its title, section headings, instructions, pronunciation note, self-check and six quiz questions/options/explanations are in simple Roman Urdu. Spanish examples and English glosses remain available as bilingual support. Existing answer keys, quiz count, pass threshold, completion key and practice link are unchanged.
- **Source verification:** inline JavaScript parses; all six quiz items remain; the prior English quiz question strings are absent; Lesson 1 practice link remains present; cache v123 is set.
- **Remaining work:** this is the A1 Lesson 1 pilot only. Review and convert A1 Lessons 02–25 incrementally, then A2. The language picker still does not translate lesson bodies; Urdu-script coverage, RTL and device checks remain separate.
- **Status:** pilot source correction committed on the repair branch; SS-04 remains open.
### SS-09 — P2 — Continue card follows the last opened lesson

- **Source finding:** the homepage chose the highest lesson number across all levels, which could send a learner to a later level or skip ahead after completing non-sequential lessons.
- **Repair:** the shared lesson shell records the most recently opened core lesson in the new `ss-last-lesson` key. Homepage Continue now reopens that lesson if it is unfinished; if it is complete, it selects the next unfinished lesson in that level, then falls back to the first unfinished lesson. Existing level completion keys and saved data are unchanged.
- **Fallback:** if the new key is absent, malformed or unavailable, the existing progress-key scan remains in use.
- **Localization:** Continue message now names the level and lesson in Roman Urdu, Urdu and English.
- **Source verification:** pending syntax and synthetic selection tests. Cache advanced one version so offline users receive the shared-shell update.
- **Status:** source implementation prepared on repair branch; not deployed or live-verified.
### SS-10 — P2 — Homepage Progress destination now shows actual progress

- **Source finding:** the mobile navigation item labelled Progress sent users to the level-card list/progress text rather than a consolidated progress view.
- **Repair:** added a homepage Progress section with six level summaries (completed core lessons, percentage bar and next unfinished lesson/course link), plus a known-word count from the existing `ss-practice-flash` key and the homepage Quick Check state from `ss-completed`.
- **Navigation:** homepage bottom navigation now targets `#progress`; the shared course/lesson navigation points to the homepage Progress section. No account, server or new progress schema is required.
- **Localization:** section heading, descriptions and dynamic progress labels are available in Roman Urdu, Urdu and English.
- **Preservation:** existing lesson completion and flashcard-known keys remain read-only; the existing Continue card still uses `ss-last-lesson`.
- **Source verification:** homepage `app.js` and shared `a1/app-shell.js` parse; synthetic rendering produced all six level cards, A1 Lesson 03 and B2 Lesson 04 next links for seeded progress, deduplicated three known words from four stored entries, and displayed the saved Quick Check completion. Homepage and shared-shell nav targets were source-checked; cache v125 is present. Real browser rendering and live/device verification remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.

### SS-11 — P2 — Higher-level Practice navigation identifies the A1 deck

- **Source finding:** the mobile bottom bar on A2–C2 linked to `a1/practice.html` but showed the generic label “Practice”, implying a level-specific deck was available.
- **Repair:** the shared navigation now labels the item “Practice · A1” (and “مشق · A1” in Urdu) when the learner is on A2–C2 pages. A1 retains the simple “Practice” label. The destination and existing practice deck are unchanged.
- **Source verification:** shared shell parses; label selection is based on the existing `inLaterLevel` path check; cache advanced one version. Physical-device visual verification remains pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-20 — P2 — Matching mode name aligned with the homepage

- **Source finding:** homepage called the activity “Jor milayein” while the A1 Practice Studio called it only “Matching”.
- **Repair:** practice mode now displays “Matching · Jor milayein” and a short Roman Urdu instruction, retaining the existing `startMatch` control and activity behavior.
- **Source verification:** exact mode ID and handler are unchanged; the visible name contains both labels. Cache advanced one version. Browser/mobile verification remains pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-12 — P2 — Word Explorer brand visibility

- **Source finding:** the Word Explorer header/footer used text spans that the shared `.brand>span` visually-hidden rule clips, leaving the brand effectively invisible on this page.
- **Repair:** replaced both Word Explorer text-only brand fragments with the existing `logo-horizontal.svg` image and added explicit header/footer dimensions in the tool stylesheet. Existing asset is already in the offline cache list.
- **Source verification:** both header/footer links now contain the image asset; tool CSS defines visible dimensions; no external image dependency added. Cache advanced one version. Visual browser and device verification remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-13 — P2 — Daily word rotates locally and the hero card plays audio

- **Source finding:** the hero ¡Hola! card was static and silent; the same five words appeared on the homepage every day.
- **Repair:** expanded the local, no-API word pool to ten common Spanish items and deterministically selects five based on the visitor's local calendar date. The first selected word becomes the featured hero word. Tapping the featured card uses the existing browser Spanish speech function; each word card retains its own Listen control.
- **Preservation:** no remote API, account or storage key added. The existing es-ES speech voice/rate behavior is reused.
- **Source verification:** `app.js` parses; a deterministic date simulation confirmed a ten-item local pool selects five unique words and the selected set changes on consecutive days. Homepage markup contains a real button and dynamic word/meaning/pronunciation fields; the click handler calls the existing speech function; focus styling is present. Cache v129 is set. Actual audible output remains device-dependent and unverified.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-14 — P2 — Desktop/tablet navigation

- **Source finding:** the mobile bottom bar disappears above 760 px without replacement navigation.
- **Repair:** added a four-link desktop/tablet nav (Home, Learn, Practice, Progress) to the homepage and shared course/lesson shell. The existing language control remains in the header as the fifth navigation action. Practice on A2–C2 retains its explicit A1-only label. Mobile continues to use the existing fixed five-item bottom bar.
- **Source verification:** homepage and shared-shell scripts parse; synthetic path checks confirm A1 practice uses `practice.html`, A2 practice uses `../a1/practice.html`, and A2 Progress routes to `../index.html#progress`; responsive CSS shows desktop nav above 760 px and hides it on mobile. Cache v130 is present. Tablet visual layout remains pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-15 — P2 — Improve small-text contrast and touch target sizes

- **Source finding:** several secondary labels were faint or below 12 px; header/audio controls were smaller than a comfortable 44 px touch target.
- **Repair:** darkened the shared muted text token; increased trust, pronunciation, footer, stats and mobile-nav text sizes; darkened the trust-line accent; set language controls, audio buttons, quick-search chips, back/text links and bottom-nav items to at least 44 px high (54 px for bottom-nav items).
- **Scope:** this is a targeted shared-style improvement, not a claim that every text node on every page is now 12 px or that all contrast pairs have been formally certified.
- **Source verification:** CSS declarations are present; cache advanced one version. Full contrast audit, layout screenshots, keyboard and physical touch checks remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-16 — P2 — Replace misleading internal pathway status copy

- **Source finding:** B2 index said “in development” while listing all 24 core lessons and four closing activities as available. B1 already uses a plain-language pathway note that distinguishes implemented content from pending live/browser QA; C1/C2 no longer show the old internal “QA PENDING” badge in the current repair branch.
- **Repair:** B2 status now states that all 24 core lessons and four closing activities are available to study, while live/browser quality checks remain pending. It retains the non-accredited/non-official qualification disclosure and removes the duplicated sentence.
- **Source verification:** the misleading “B2 is in development” phrase is absent; the new status preserves the QA caveat and qualification disclaimer. Cache advanced one version. Live deployment and user comprehension remain unverified.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-22 — P3 — B2 assessment dropdown width on phones

- **Source finding:** four self-rating dropdowns in B2 Module 27 could force horizontal overflow at a 360 px viewport.
- **Repair:** shared course CSS now makes `.task-list select` full-width, max-width 100%, min-width 0 and border-box; narrow-phone font/padding are slightly reduced while retaining readable 14 px text.
- **Source verification:** all four dropdowns are inside `.task-list`; the CSS rule constrains width. Cache advanced one version. The reported 360 px visual layout still needs browser/device confirmation.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-18 — P2 — Long lesson orientation bar

- **Source finding:** lesson pages run for several phone screens without a clear sense of position or a quick way to reach listening/practice and quiz sections.
- **Repair:** the shared lesson shell now adds a compact three-step sticky anchor bar (Seekhein, Sunein, Quiz) to core lesson routes A1–C2. It detects the first teaching section, a later section with audio controls, and the quiz section; it adds stable in-page IDs only where missing. Existing lesson content, quiz IDs, URLs and progress logic are untouched. Labels follow the saved Roman Urdu/Urdu/English preference.
- **Source verification:** shared shell parses; synthetic route tests confirmed the stepbar is created on lesson routes for all six levels and labels correctly. Source inspection of six representative Lesson 01 pages confirmed distinct teaching, later listening/fallback and quiz sections; A1 Lesson 01 uses its second learning section as the Listen destination because its audio controls are rendered dynamically. Cache v135 is present. Actual scroll/touch behavior and all lesson layouts remain pending browser/device verification.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-04 / SS-05 — A1 Lesson 02 Roman Urdu pilot and lesson-specific practice

- **SS-04 repair:** A1 Lesson 02 now declares `ur-Latn` and uses Roman Urdu for its main headings, learner instructions, stress/practice guidance, quiz questions/options, completion message and navigation. English remains where it is a useful sound/meaning gloss. The language selector is not misrepresented as translating lesson bodies.
- **SS-05 repair:** Lesson 02 now links directly to `practice.html#lesson-02`. Its practice deck contains eight items taken from the lesson's own pronunciation examples (España, jamón, llamar, hola, gracias, pero, perro, boca). Flashcards, Matching and Listening are scoped to those eight items. The deck provides Roman Urdu and Urdu meanings with English fallback. Sentence Building is deliberately disabled for this pronunciation-focused lesson because it has no sentence-building learning objective.
- **Preservation:** Lesson 02 URL, five-question quiz, answer keys, 4/5 pass threshold, `ss-a1-done` completion key and existing full practice deck remain unchanged. Lesson 01 entries also gained Roman Urdu/Urdu meaning fields.
- **Source verification:** Lesson 02 and practice inline scripts parse; Lesson 02 remains five questions with its existing 4/5 pass threshold and `ss-a1-done` completion key; the lesson-specific link is present. Synthetic deck checks confirm eight unique Lesson 02 examples and eight unique Lesson 01 entries, no Sentence Building prompts for Lesson 02, and correct Roman Urdu/Urdu/English meaning selection. Cache v136 is present. Browser/audio/mobile/live checks remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-07 — A1 Matching feedback follow-up

- **Source finding:** Matching previously relied on colour-only correct/wrong states and had no live textual feedback.
- **Repair:** each correct pair now receives a visible ✓ prefix and is disabled; incorrect pairs briefly show ✗ and reset to their original labels. A live region announces correct pairs, wrong attempts and round completion in Roman Urdu, Urdu or English. The score and six-pair round behavior are unchanged.
- **Source verification:** practice-page inline scripts parse; synthetic six-pair interaction confirmed wrong-pair live feedback, correct-pair ✓ labels and disabled matched cards, score increments to 1/6, and final 6/6 completion text with New Round shown. Cache v137 is present. Physical touch, browser timing and live verification remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-04 / SS-05 — A1 Lesson 03 Roman Urdu pilot and lesson-specific practice

- **SS-04 repair:** A1 Lesson 03 now declares `ur-Latn`; key headings, quiz questions/options/explanations, completion text and navigation use Roman Urdu. English remains as concise meaning support where useful.
- **SS-05 repair:** Lesson 03 links to `practice.html#lesson-03`. Eight lesson-derived items (cero, uno, siete, quince, veinte, ¿Qué hora es?, Son las dos, viernes) are scoped to Flashcards, Matching and Listening with Roman Urdu/Urdu meanings and English fallback. Three relevant sentence patterns are scoped to Sentence Building.
- **Preservation:** Lesson 03 URL, six-question quiz, 4/6 pass threshold and `ss-a1-done` key are unchanged; the full mixed deck remains available without a lesson fragment.
- **Source verification:** Lesson 03 and practice scripts parse; Lesson 03 remains six questions with its existing 4/6 pass threshold and `ss-a1-done` key; direct practice link is present. Synthetic deck checks confirm eight unique lesson cards with Roman Urdu/Urdu meanings and three lesson-specific sentence patterns. Cache v138 is present. Browser/audio/mobile/live checks remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-04 / SS-05 — A1 Lesson 04 Roman Urdu pilot and lesson-specific practice

- **SS-04 repair:** A1 Lesson 04 now declares `ur-Latn`; section headings, quiz questions/options/explanations, completion text and navigation use Roman Urdu while English glosses remain available for support.
- **SS-05 repair:** Lesson 04 links to `practice.html#lesson-04`. Eight lesson-derived items (family words, Pakistan and introduction phrases) are scoped to Flashcards, Matching and Listening with Roman Urdu/Urdu meanings and English fallback. Three lesson-specific sentence patterns support Sentence Building.
- **Preservation:** Lesson 04 URL, six-question quiz, 4/6 pass threshold and `ss-a1-done` key are unchanged; no existing mixed-deck route or progress schema changed.
- **Source verification:** Lesson 04 and practice scripts parse; Lesson 04 remains six questions with its existing 4/6 pass threshold and `ss-a1-done` key; direct practice link is present. Synthetic deck checks confirm eight unique lesson cards with Roman Urdu/Urdu meanings and three lesson-specific sentence patterns. Cache v139 is present. Browser/audio/mobile/live checks remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-04 / SS-05 — A1 Lesson 05 Roman Urdu pilot and lesson-specific practice

- **SS-04 repair:** A1 Lesson 05 now declares `ur-Latn`; main section headings, quiz questions/options/explanations, completion text and navigation use Roman Urdu, with English glosses retained for support.
- **SS-05 repair:** Lesson 05 links to `practice.html#lesson-05`. Eight lesson-derived items (rooms, objects and location phrases) are scoped to Flashcards, Matching and Listening with Roman Urdu/Urdu meanings and English fallback. Three location/availability sentence patterns support Sentence Building.
- **Preservation:** Lesson 05 URL, six-question quiz, 4/6 pass threshold and `ss-a1-done` key are unchanged; the global mixed practice deck remains available.
- **Source verification:** Lesson 05 and practice scripts parse; Lesson 05 remains six questions with its existing 4/6 pass threshold and `ss-a1-done` key; direct practice link is present. Synthetic deck checks confirm eight unique lesson cards with Roman Urdu/Urdu meanings and three lesson-specific sentence patterns. Cache v140 is present. Browser/audio/mobile/live checks remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-04 / SS-05 — A1 Lesson 06 Roman Urdu pilot and lesson-specific practice

- **SS-04 repair:** A1 Lesson 06 now declares `ur-Latn`; main headings, quiz questions/options/explanations, completion text and navigation use Roman Urdu, with English glosses retained as support.
- **SS-05 repair:** Lesson 06 links to `practice.html#lesson-06`. Eight lesson-derived food/order/shop items are scoped to Flashcards, Matching and Listening with Roman Urdu/Urdu meanings and English fallback. Three practical café/shopping sentence patterns support Sentence Building.
- **Preservation:** Lesson 06 URL, six-question quiz, 4/6 pass threshold and `ss-a1-done` key remain unchanged.
- **Source verification:** Lesson 06 and practice scripts parse; Lesson 06 remains six questions with its existing 4/6 pass threshold and `ss-a1-done` key; direct practice link is present. Synthetic deck checks confirm eight unique lesson cards with Roman Urdu/Urdu meanings and three lesson-specific sentence patterns. Cache v141 is present. Browser/audio/mobile/live checks remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-05 — A1 Lesson 05 practice coverage expansion

- **Existing lesson:** Lesson 05 was already Roman Urdu-first and linked to `practice.html#lesson-05`; its six-question quiz, 4/6 pass threshold and progress key remain unchanged.
- **Practice expansion:** Expanded the lesson-specific deck from 8 to 19 unique cards, covering rooms, places, objects, location phrases and `hay` examples. All new cards include Roman Urdu and Urdu meanings with English fallback. Expanded Sentence Building from 3 to 7 lesson-specific patterns.
- **Preservation:** Lesson 05 route, shared practice modes and global mixed-deck behavior remain unchanged.
- **Source verification:** Lesson 07 and practice scripts parse; document language is `ur-Latn`; direct practice link exists; six quiz questions and existing 4/6 pass threshold remain intact. Synthetic deck checks confirm 14 unique cards with Roman Urdu/Urdu meanings and seven lesson-specific sentence patterns. Cache v144 is present. Browser/audio/mobile/live checks remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### SS-05 — A1 Lesson 05/06 practice coverage and verification

- **Lesson 05:** Already Roman Urdu-first with direct practice link. Lesson-specific deck expanded from 8 to 19 unique cards covering rooms, objects and location phrases; Sentence Building expanded from 3 to 7 patterns. Existing six-question quiz, 4/6 threshold and progress key unchanged.
- **Lesson 06:** Already Roman Urdu-first. Lesson-specific deck expanded from 8 to 20 unique cards covering food, drinks, polite ordering and shopping phrases; Sentence Building expanded from 3 to 7 patterns. Roman Urdu and Urdu meanings are supplied for each card.
- **Source verification:** practice scripts parse; Lesson 05/06 deck uniqueness and translation coverage verified synthetically. Lesson 05 quiz count/pass threshold verified. Cache advanced one version. Real browser/audio/mobile/live checks remain pending.
- **Status:** source implementation prepared on repair branch; not deployed or live-verified.


### SS-04 / SS-05 — A1 Lesson 07 Roman Urdu and practice repair

- **SS-04 repair:** Lesson 07 now declares `ur-Latn`; main/section headings, quiz questions/instructions, quiz result messages and navigation use Roman Urdu. Existing explanatory grammar notes and English glosses remain where useful.
- **SS-05 repair:** Added a direct link to `practice.html#lesson-07`. Fourteen lesson-specific cards cover ser, estar, tener, ir, querer and daily routine phrases; each has Roman Urdu and Urdu meanings with English fallback. Seven sentence-building patterns added.
- **Preservation:** Lesson 07 URL, six-question quiz, 4/6 pass threshold and `ss-a1-done` completion key remain unchanged.
- **Source verification:** pending syntax and synthetic deck/sentence tests. Cache advanced one version. Browser/audio/mobile/live checks remain pending.
- **Status:** source implementation prepared on repair branch; not deployed or live-verified.


### SS-04 / SS-05 — A1 Lesson 08 checkpoint Roman Urdu and practice repair

- **SS-04 repair:** Lesson 08 now declares `ur-Latn`; review headings, checkpoint instructions, quiz prompts, result messages and navigation are Roman Urdu-first. English meanings remain where useful.
- **SS-05 repair:** Added a pre-checkpoint review link to `practice.html#lesson-08`. Twelve recap cards cover greetings, family, numbers/time, food and core verbs; all have Roman Urdu/Urdu meanings. Six recap sentence patterns added.
- **Preservation:** Ten-question checkpoint, 7/10 completion threshold, `ss-a1-done` progress key and beginner-not-formal-CEFR disclaimer remain unchanged.
- **Source verification:** Lesson 08 and practice scripts parse; document language is `ur-Latn`; recap practice link is present; ten-question checkpoint and 7/10 completion threshold remain unchanged. Synthetic deck checks confirm 12 unique recap cards with Roman Urdu/Urdu meanings and six recap sentence patterns. The beginner-not-formal-CEFR disclaimer remains present. Cache v145 is present. Browser/audio/mobile/live checks remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.


### A1 starter pathway — consolidated source QA (Lessons 01–08)

- All eight lesson pages declare `lang="ur-Latn"` and link directly to their matching `practice.html#lesson-NN` slice.
- All eight lesson inline scripts parse successfully; shared practice scripts parse successfully.
- Practice deck: 97 unique lesson-scoped cards across Lessons 01–08; every card has Roman Urdu and Urdu meanings. Sentence Building has 35 lesson-scoped patterns across the eight lessons. Lesson 02 intentionally has no Sentence Building set because it is a pronunciation-focused lesson.
- Existing quiz/completion behavior was preserved in the targeted edits: lesson URLs and progress keys retained; Lessons 01–07 quiz counts/pass thresholds retained; Lesson 08 remains a 10-question checkpoint with 7/10 threshold and explicit beginner-not-formal-CEFR disclaimer.
- Cache is `spanish-seekho-v145`.
- **Not yet verified:** real browser rendering, actual Android touch interaction, device speech output, PWA offline/cache behavior, and live deployment. Source/synthetic checks are not substitutes for those tests.


### SS-04 — A1 course landing page language pass

- **Repair:** Main A1 heading, first-step navigation, progress labels, lesson directory titles, end-of-level introduction and real-life module heading now use simple Roman Urdu with familiar course terms retained.
- **Preservation:** Lesson 1 remains the primary first action; Practice Studio remains secondary; all lesson/module URLs and saved progress keys remain unchanged. Completed and next lesson indicators are retained.
- **Verification:** pending syntax and link/DOM checks. Cache advanced one version. Physical mobile and live-site checks remain pending.
- **Status:** source implementation prepared on repair branch; not deployed or live-verified.

- **Follow-up:** A1 course directory now has Roman Urdu lesson titles, progress labels and clearer start/open/completion labels; first action remains Lesson 1. Script syntax and all 25 lesson links are being checked.


### SS-04 / SS-07 / SS-15 — Practice Studio learner feedback and language pass

- Practice page now declares `ur-Latn`; mode names, instructions and controls use Roman Urdu. Flashcard meanings and Listening choices respect the saved Roman Urdu/Urdu/English preference. Sentence hints have Roman Urdu/Urdu translations for the A1 starter lesson patterns.
- Listening gives explicit live correct/wrong text and a localized round summary/missed-word list. Sentence Building localizes empty-answer, correct/wrong and final-summary feedback. Flashcard audio and Matching feedback remain available.
- Practice action controls have consistent styling and minimum 44–48 px touch height.
- Existing lesson filters, known-word storage key, mode anchors and sentence correctness logic remain unchanged.
- **Source verification:** practice inline scripts parse; page language is `ur-Latn`; core mode labels/controls are Roman Urdu; sentence-hint localization map is present; Listening and Sentence Building use localized live feedback and summaries. Lesson filters and `ss-practice-flash` key remain unchanged. Cache advanced. Real touch/audio/live tests remain pending.
- **Status:** source implementation committed on repair branch; not deployed or live-verified.
