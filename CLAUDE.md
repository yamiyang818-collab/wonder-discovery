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

## Ongoing daily journal
- Use Asia/Shanghai calendar dates. Publish one substantive bilingual issue per natural day without a fixed end date, season reset, course-day numbering or countdown. The publication sequence is independent of course development.
- Before editing, inspect the current main branch, issues/index.json and issues/ directory. If today's files exist, inspect rather than duplicate or overwrite. Never backdate a newly written issue or imply gaps were filled.
- Add the date-named HTML and Markdown together. Keep issues/index.json unique, newest first, with a continuous positive integer issue number counting actual archived publications, not elapsed days. Preserve legacy day metadata and historic files as archival records only; do not use day for new issues.
- Include a substantive cover story, 1–3 evidence-based selections, an ideas/classics perspective (at least one specific art/humanities work each week), a supported cross-disciplinary connection, an open question, English reading with 3–5 phrases and a paraphrase task, and a reflection prompt. Label evergreen material, distinguish observation, author interpretation and editorial analysis, and state source access/limits; do not invent current signals.
- Update the home latest-issue card, date-based archive and search index in the same commit. Keep all historical links. Validate with node scripts/validate-site.mjs and node scripts/check-daily-issue.mjs on publication day. Review the diff, submit a feature-branch PR, verify CI, merge using the repository workflow, verify deployment and read back actual public pages.
- The daily scheduled editorial automation writes and publishes; the repository Check Daily Publication workflow only detects missing files, it does not generate articles. Report failures and unverified steps honestly. Do not equate a running schedule with successful publication.

## Content-first editorial experience
- The homepage is an editorial front page, not a feature catalogue. Put the real latest issue and latest English lesson above the thematic features, learning pathways and practice tools. Preserve the stable IDs `latest-issue`, `journal`, `topics`, `learning`, `studio`, `archive`, `explore`, `missions`, and `library` so existing links and checks continue working.
- In homepage updates, preserve the `feature-layout` structure and `id="latest-issue"` article. Use an accurate cover image only when its relevance, source and reuse permission are verified; omit it if unavailable, never retain an unrelated prior issue's image. Maintain all prior issue hyperlinks in the archive. Add newly published English entries to both English index data and the static fallback list; the English landing page derives its current lesson and review dates from actual dates, not fictional progress.
- Independent topical features under `topics/` are substantive evergreen dossiers, not additional numbered daily issues and not complete curriculum lessons. A new feature needs a concrete question, mechanism or close analysis, evidence/case, uncertainty, bilingual explanation, meaningful practice and a traceable source record. Do not create empty categories or replace historic journal files. Link new features from topics/index.html and data/search-index.json.
- Keep the visible practice studio connected to actual published material; each task should specify an inspectable output and observable criteria. Distinguish editorial estimates from demonstrated mastery. Keep all personal study outputs private unless separately authorised.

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
