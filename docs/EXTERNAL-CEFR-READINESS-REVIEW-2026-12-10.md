# Spanish Seekho — External CEFR Readiness Review

**Review date:** 10 December 2026  
**Review type:** Independent external evaluator's website/curriculum review, supplied by the project owner  
**Scope:** A1–C2 learner readiness, curriculum outline, Spain-life modules, pronunciation support, assessment and progression  
**Status:** Captured for reconciliation; not independently re-performed or accepted as a final CEFR certification judgement  
**Related records:** `docs/CURRICULUM-AUDIT-LOG.md`, `docs/PHASE4-CROSS-LEVEL-ANALYSIS.md`, `docs/MASTER-IMPLEMENTATION-REPAIR-TRACKER.md`, `docs/MASTER-EXECUTION-ROADMAP.md`

## 1. Why this review is being recorded

This review adds an external learner/readiness perspective to the existing technical, curriculum and source audits. It must not restart completed audit phases or duplicate repairs already recorded in the Master Implementation & Repair Tracker.

The central issue raised is a **visibility and verification gap**: substantial curriculum and engineering work may exist in repository source and project documentation without being clearly discoverable, understandable or verifiably usable by a learner on the deployed product. Conversely, an evaluator cannot infer that work is complete merely because a module is listed in a syllabus or repository.

Keep these states separate in every report:
1. **Planned** — present in the approved curriculum/roadmap.
2. **Source implemented** — content or functionality exists in repository source.
3. **Integrated/indexed** — linked and discoverable through the product.
4. **Runtime verified** — interaction has been exercised in a browser/device.
5. **Deployed/live verified** — the deployed page and its behavior have been checked.
6. **Pedagogically/linguistically reviewed** — the material has been checked against the intended CEFR outcomes and natural contemporary Spain Spanish by a suitably qualified reviewer.
7. **Learner outcome evidenced** — learner performance demonstrates the intended ability; lesson completion alone is not proof.

## 2. External evaluator's level-by-level assessment

The following captures the evaluator's conclusions as supplied. These are **external observations**, not yet independently confirmed judgements.

| CEFR level | Evaluator's observed structure | Evaluator's readiness view | Reconciliation required |
|---|---|---|---|
| A1 | 25 starter lessons, practice tools and Spain-life topics (transport, healthcare, airport, housing, offices and shopping) | Strongest and most practical tier; suitable as a free beginner foundation | Preserve the practical Spain-life strength; verify every route, task, language support and deployed interaction. |
| A2 | 23 core lessons plus four separate end-of-level activities | Solid syllabus map; grammar scope broadly appears appropriate | Reconcile learner-facing counts/status copy and confirm that tasks demonstrate routine interaction and simple connected communication. |
| B1 | 24 core lessons plus four closing modules | Ambitious but unverified; independent interaction, transactions and opinion expression need evidence | Inspect open-ended speaking/writing/interaction tasks, task criteria, examples and runtime behavior. |
| B2 | 24 core lessons plus four closing modules | High-bar outline, but evaluator describes it as in development and not yet learner-ready | Verify actual availability and learner flow; assess argumentation, register, spontaneous interaction and productive performance rather than topic labels alone. |
| C1 | 24 core lessons plus four closing modules | Not yet CEFR-ready in evaluator's view without qualified review and QA | Require advanced discourse, pragmatic/register control, synthesis and authentic productive tasks; obtain qualified Spanish review. |
| C2 | 24 core lessons plus four closing modules | Not yet CEFR-ready in evaluator's view without qualified review and QA | Require evidence of nuanced meaning, rhetorical precision, mediation/synthesis and sustained spontaneous performance; obtain qualified Spanish review. |

**Count and status note:** The evaluator reports A2 23+4 and B2 24+4. These counts are consistent with the repository inventory recorded in the current tracker/roadmap, but learner-facing labels and homepage/status copy have had known discrepancies. The evaluator's “in development” and “available” descriptions are time-sensitive observations and must be checked against the current deployed build before being repeated as current facts. Do not resolve count differences by renumbering lessons or changing progress keys.

## 3. Strengths identified by the evaluator

- Trilingual Urdu / Roman Urdu / English support lowers the entry barrier for Pakistani and Urdu-speaking learners, especially at beginner level.
- Spain-life contexts connect language learning to practical tasks such as transport, healthcare, airport, housing, administration and shopping.
- The product's visible disclosure of pending QA/qualified review is a positive transparency practice.
- A1 and A2 are considered the strongest current entry pathway by the evaluator.

These are preservation priorities. Do not remove useful Urdu/Roman Urdu scaffolding or Spain-specific practical contexts in the name of making the course resemble a generic textbook.

## 4. Risks and improvement areas raised

### 4.1 Pronunciation fidelity and Castilian sound guidance

The evaluator notes that Urdu-script pronunciation is an approximation and may not adequately teach the Castilian /θ/ distinction for z and c before e/i, yeísmo / ll-y behavior, unstressed vowel quality or other Spanish sound contrasts.

**Required response:**
- Preserve the existing documented pronunciation notation policy and its approximate status.
- Check consistency and learner readability across levels; do not imply Urdu transliteration is a substitute for Spanish audio or phonetic instruction.
- Evaluate whether IPA or a concise sound/phoneme guide is useful for selected high-impact contrasts.
- Verify actual es-ES speech output on supported devices. Browser TTS availability is not equivalent to professionally recorded audio or a complete listening course.
- Map this to existing MIR-022 and MIR-034–040 work; do not create duplicate pronunciation repairs.

### 4.2 B1–C2 productive skills and real CEFR evidence

The evaluator's main concern is that topic coverage and grammar outlines alone do not demonstrate readiness at higher levels.

**Required response:**
- Map each level to observable listening, reading, spoken production, spoken interaction and writing tasks.
- Check whether tasks require the learner to communicate independently, not merely recognise a correct multiple-choice answer.
- Provide task-specific success criteria, exemplars or model responses and useful self-review/feedback guidance.
- For advanced levels, include discourse organisation, register, nuance, source synthesis and mediation where appropriate.
- Distinguish formative self-assessment from official CEFR examination scales or certification.
- Reconcile with existing MIR-027–033, MIR-047 and Phase 8 productive-skill/assessment work before adding new tasks.

### 4.3 Progression, prerequisites and lesson navigation

The evaluator observes that unrestricted lesson jumping can let learners reach difficult content without prerequisite knowledge. Flexible navigation is useful, but it should not be mistaken for a guided CEFR pathway.

**Required response:**
- Preserve direct access to lessons as a product feature.
- Make recommended sequence, prerequisites, checkpoints and level outcomes visible.
- Consider lightweight readiness checks or diagnostic guidance where evidence shows a learner can otherwise enter an unsuitable path.
- Do not introduce a mandatory account, paid service or destructive progress migration.
- Reconcile with existing navigation, progress and prerequisite work (including NAV and PROG records and MIR-009–016); do not duplicate completed source repairs.

### 4.4 Qualified linguistic review and upper-level claims

The evaluator considers C1/C2 not yet ready for a CEFR-level claim without qualified Spanish review and deeper QA.

**Required response:**
- Treat this as a valid release gate, not as a reason to discard the existing advanced curriculum.
- Arrange qualified Spanish review of naturalness, grammar, pragmatics, register, discourse and task authenticity across representative and then complete material as feasible.
- Record reviewer qualifications, scope, sample coverage, date, findings and resolutions.
- Keep “CEFR-aligned learning pathway” distinct from “officially accredited”, “certified” or “proven C1/C2 proficiency”.
- Until evidence exists, describe advanced levels transparently as curriculum content under review rather than externally validated proficiency.

## 5. Work items to add to the existing programme

These are **cross-cutting verification workstreams**, not a new project phase. They should be scheduled inside the existing Phase 6–10 roadmap and linked to existing MIR, NAV, PROG, QUIZ, A11Y and UX findings.

| External review ID | Workstream | Required deliverable / evidence | Priority | Initial status |
|---|---|---|---|---|
| XCEFR-01 | Learner-facing progress and availability truth | One reconciled A1–C2 inventory showing planned, source-present, indexed, runtime-tested, deployed/live-tested and reviewed states; homepage, level index, lesson links and progress labels agree | High | Pending reconciliation |
| XCEFR-02 | CEFR can-do and skill evidence matrix | A1–C2 matrix covering listening, reading, spoken production, spoken interaction and writing, with task references and evidence gaps | High | Pending |
| XCEFR-03 | Pronunciation and listening transparency | Existing notation policy mapped against key Castilian contrasts, audio/TTS coverage and device verification; approximation limitations visible to learners | High | Partially addressed in existing MIR-022/MIR-034–040; verify remaining scope |
| XCEFR-04 | Guided progression without removing learner choice | Recommended sequence, prerequisites, checkpoints and optional diagnostic/readiness guidance; direct lesson access retained | Medium–High | Pending design/reconciliation |
| XCEFR-05 | Qualified Spanish review pathway | Reviewer brief, qualification/scope log, level sampling plan, issue register and sign-off criteria, with C1/C2 treated as priority | High | Pending |
| XCEFR-06 | Learner-facing transparency and UX | Explain what each level offers, what skills are practised, what is still under review, and what completion does/does not prove | High | Coordinate with UX-0–UX-7 and current status-copy repairs |
| XCEFR-07 | Learner outcome evidence | Practical level checkpoints or portfolio-style outputs with clear rubrics; report completion separately from demonstrated performance | High | Pending |

## 6. Recommended execution order

1. **Reconcile the current truth first:** use the latest repository tree, indexes, homepage, tracker and deployed site. Do not repeat completed source inventories; update only stale or missing evidence.
2. **Make the learner journey legible:** align counts/status labels, show the recommended pathway and explain checkpoints while preserving open navigation.
3. **Build the CEFR skill-evidence matrix:** connect existing lessons and tasks to can-do outcomes; identify genuine missing evidence rather than assuming a topic list proves a skill.
4. **Close the pronunciation/listening verification gaps:** preserve the existing notation policy and test real devices/TTS; decide whether additional phonetic guidance is warranted.
5. **Complete productive assessment and qualified review:** prioritise B1–C2 independent performance evidence and C1/C2 expert review.
6. **Run learner-view QA and release checks:** Android-first walkthroughs, responsive layout, navigation, progress restoration, accessibility, audio, offline behavior and deployed/live status.
7. **Update documentation after every verified batch:** source implementation, integration, runtime, deployment and linguistic/pedagogical review must remain separate status fields.

## 7. Acceptance criteria

This external review is not closed merely by adding more lessons or editing the homepage. Closure requires:

- [ ] A1–C2 inventory reconciled across source, index, homepage, progress and deployed pages.
- [ ] Learner-facing availability and QA statements are accurate and dated.
- [ ] Every level has mapped evidence for the five relevant CEFR skill areas; gaps are explicitly recorded.
- [ ] Speaking, interaction and writing are not represented solely by MCQ completion.
- [ ] Pronunciation approximations are clearly labelled; Castilian contrasts and audio/TTS limitations are addressed accurately.
- [ ] Recommended progression and checkpoints are discoverable without removing free lesson access or direct navigation.
- [ ] Qualified Spanish review scope and findings are recorded, with C1/C2 review explicitly addressed.
- [ ] Browser/device and deployed-site checks are recorded separately from static source checks.
- [ ] No claim of official CEFR accreditation, certification or guaranteed proficiency is made without an appropriate basis.

## 8. Important interpretation

The external evaluator's verdict is a useful readiness warning, not proof that all unverified areas are absent or defective. Some of the concerns already have implementation work in the master tracker—for example, production rubrics, A1 production tasks, listening transcript gating, pronunciation policy, progression mapping, progress restoration and navigation repairs. The next step is to **verify coverage and expose the real state**, not to redo those tasks.

**Guiding principle:** A learner should be able to see what exists, understand what to do next, practise the skill being claimed, and receive an honest account of what has and has not been verified.
