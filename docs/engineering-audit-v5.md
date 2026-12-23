# V5 工程审计 / Engineering Audit

**审计日期 / Date:** 2026-12-23  
**审计对象 / Scope:** `yamiyang818-collab/wonder-discovery`, default branch `main`  
**方法 / Method:** GitHub repository tree, current source files, JSON datasets, deployment workflow and inline JavaScript syntax inspection. This is a repository-level static audit, not a full browser/device/security penetration test.

## Executive summary / 执行摘要

The repository is a functioning static GitHub Pages knowledge-exploration site with 32 discipline records, five learning batches, 128 stages and 384 bilingual outline entries. It has a single complete pilot lesson (logic), a local-first research notebook and static reading/archive pages.

The main gap is **content and learning-system maturity, not the number of pages**. The current repository does not yet implement the proposed multi-agent tutor, authenticated private learning profile, server-side persistence, cross-device sync, vector retrieval or adaptive progression engine. These must not be represented as live features.

## Verified current state / 已核实现状

| Area | Evidence-based status |
|---|---|
| Public delivery | GitHub Pages workflow deploys the repository root on pushes to `main`; recent workflow runs include successful deployments. |
| Frontend | Static HTML/CSS/JavaScript; the six inspected primary pages have syntactically valid inline scripts. |
| Dependencies | The inspected primary pages have no external script or stylesheet imports. |
| Curriculum data | `data/learning-world.json` v2.7: 32 tracks, five pillars, four stages and three units per stage (384 outline entries). |
| Bilingual outline fields | All 384 inspected outline entries have Chinese/English titles and descriptions. This does not establish the quality of the translation or the depth of the teaching. |
| Lesson coverage | One complete lesson file is present: `data/lessons/logic-foundations.json`. It contains three quiz items and bilingual graduated hints. The other 31 disciplines do not have complete lesson files. |
| Outline specificity | 28 of 32 tracks still contain nine generic unit descriptions among their 12 outline entries. Four tracks (mathematics, cognitive science, psychology and logic/science philosophy group as recorded in the current data) have more tailored descriptions; a specialist review is still required. |
| Repetition | The current 12 outline entries per track resolve to seven unique unit titles/descriptions because some units recur across stages. This may be intentional reinforcement, but the curriculum must label progression and avoid presenting repetition as 12 distinct lessons. |
| Search | `data/search-index.json` is a small static index (12 records at audit time); it is not yet a comprehensive semantic search engine across all content. |
| Sources | `data/sources.json` contains three records at audit time. This is not yet a complete scholarly source registry for 32 disciplines. |
| Research notebook | `research.html` is local-first. Local browser storage/export is not authenticated cloud storage or cross-device sync. |
| AI teaching | No production backend/agent orchestration was found in the inspected repository. The current lesson page is a static lesson renderer, not proof of a persistent AI tutor. |
| Privacy/security | No account system or private server-side learning store was found in the inspected repository. Public repository content should be treated as public. |
| Deployment tests | The existing Pages workflow deploys directly; before this change it had no separate content/HTML validation gate. |

## Priority risks / 优先风险

1. **Content overclaim:** outline count can be mistaken for completed teaching. Keep maturity labels visible and gate publication.
2. **Generic curriculum:** 28 tracks need specialist, discipline-specific rewriting before being presented as detailed syllabi.
3. **Insufficient primary-source coverage:** each lesson needs traceable sources with source type, date, evidence role and rights notes.
4. **No backend learning profile:** do not promise cross-device continuity or persistent AI personalization yet.
5. **No pre-deploy quality gate:** broken JSON, missing files, malformed inline JavaScript and broken local links could reach Pages.
6. **Static-site constraints:** private credentials and learner records must not be placed in the public repository or browser-only storage presented as secure.
7. **Editorial/copyright risk:** a locally saved article is not automatically licensed for full-text republication.

## V5 delivery sequence / 交付顺序

### V5.0 — Engineering foundation
- Repository instructions, architecture/requirements/curriculum/acceptance documents.
- Automated validation of JSON, curriculum membership, bilingual fields, local links, inline JavaScript and lesson references.
- CI validation before deployment.
- Keep Pages hosting and all existing archives intact.

### V5.1 — Curriculum quality, first batch
- Complete and peer-review five cognitive-foundation courses, one discipline at a time.
- Build substantive lessons, source dossiers, diagnostics, transfer work and original outputs.
- Do not expand the number of disciplines until quality gates are met.

### V5.2 — Learning record and knowledge engine
- Define a versioned learner-data schema and export/import first.
- Decide explicitly which data is public, local-only or private.
- Add authenticated backend only after threat model, provider, costs, backups and data-retention rules are approved.

### V5.3 — AI tutor and research workflow
- Add model gateway and agent orchestration behind server-side secrets.
- Use retrieval over licensed/owned materials with citations.
- Add observable evaluation sets, prompt/version control, cost limits and human correction.
- Do not let an agent silently rewrite published lessons or learner records.

### V5.4 — Research, creation and community
- Structured project workspaces, evidence ledgers, versioned artefacts and sharing controls.
- Community features only after moderation, attribution, privacy and abuse controls are designed.

## Scope exclusions until approved

No production credentials, API keys, paid model usage, cloud database, authentication provider, custom domain, public permission changes, user-data migration or external tracking are introduced by this engineering-foundation change.
