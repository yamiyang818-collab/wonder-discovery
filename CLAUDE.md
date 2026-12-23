# Claude Code Project Instructions — Wonder & Discovery

## Product mission
Build **惊奇与探索 / Wonder & Discovery** as a durable, bilingual, interdisciplinary learning and knowledge-discovery system. It is not merely a course catalogue, reading library, news feed, or feature showcase. The product should help learners discover meaningful questions, understand mechanisms, reason independently, create inspectable work, and build knowledge over years.

## Non-negotiable principles
1. Preserve existing published pages, date-based archives, attribution, learner progress and user-created work. Never overwrite historical issues to make a new release look complete.
2. Do not claim a feature, course, lesson, integration, test or deployment is complete unless its implementation and evidence have been checked.
3. Distinguish **discipline framework**, **bilingual outline**, **draft lesson**, **reviewed lesson**, and **published complete lesson**. A 12-unit outline is not 12 complete lessons.
4. Chinese and English are required for all learner-facing instructional content. English must be natural and discipline-appropriate, not mechanical word-for-word translation.
5. Prefer primary research, original data, canonical books and authoritative institutional sources. Record publication date, event date, capture date, source type, attribution, licence and uncertainty where relevant.
6. Respect copyright. Static capture does not grant republication rights. Do not copy or translate substantial protected works without a compatible licence; prefer original explanations, summaries and brief attributed quotations.
7. Keep public content separate from private learner data. Never commit credentials, API keys, personal/company data, private learning records or secrets. No paid API, cloud resource, domain, public permission change or data migration without explicit approval.
8. Keep the current GitHub Pages deployment working during migration. Prefer incremental, reversible changes over a rewrite.
9. Do not add external scripts, remote fonts, trackers or unauthorised APIs to public pages. Pin and review GitHub Actions dependencies.
10. Every meaningful change needs a test, a short change note and a rollback path.

## Working protocol
1. Inspect the repository, current branch, deployment workflow, data schemas, links and existing tests before editing.
2. Write a small implementation plan naming files, risks, validation and rollback.
3. Work on a feature branch. Do not force-push or rewrite published history.
4. Make the smallest coherent change. Avoid unrelated visual redesigns and feature creep.
5. Run `node scripts/validate-site.mjs` and all relevant tests. Add tests when behaviour changes.
6. For UI changes, test desktop and mobile layouts, keyboard use, empty/error states and the actual published browser flow when deployment is intended.
7. Inspect the diff and confirm no progress, archive or private data was altered.
8. Report exact changed files, commit/PR, tests actually run, failures, deployment status and remaining work. Never report a planned test as passed.

## Curriculum publication gate
A complete lesson must include:
- A precise, answerable central question and measurable learning objectives.
- Prerequisite diagnosis and a learner-appropriate difficulty rationale.
- Substantive bilingual explanations of concepts, mechanisms, derivations and scope limits.
- At least one worked example and a discipline-specific real case.
- Vertical development/history and horizontal comparison using explicit common dimensions.
- Traceable primary/canonical sources, reading details and evidence-quality notes.
- Three concrete, answerable diagnostic questions with separated answers and explanations.
- Graduated hints, counterexamples, misconception feedback and a transfer task.
- One inspectable original output with a rubric or acceptance criteria.
- Natural bilingual terminology and clear distinctions among fact, inference, interpretation and uncertainty.

ZPD is a pedagogical guide, not a numerical learner label. Do not infer mastery from attendance, completion, streaks or multiple-choice score alone. Use explanations, hint dependence, counterexamples and transfer evidence; let the learner see and correct the reasoning.

## Architecture direction
The existing public site is static HTML/CSS/JavaScript with JSON data and GitHub Pages deployment. Keep it static until a specific requirement proves a backend is necessary. Authentication, private learner records, AI API calls and cross-device sync require a separately designed backend and security review; never simulate them with localStorage while claiming cloud persistence.

## Definition of done
A task is done only when code/data are committed, automated checks pass, the relevant user flow is verified, historical data is preserved, and the completion report distinguishes verified behaviour from limitations.
