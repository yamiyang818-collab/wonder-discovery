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

### Editorial edition and reader experience (2026-12-30)
- Keep one clear today lane: the journal cover, one useful short practice and the actual English lesson. Show no more than three feature cards on the homepage; all other features stay accessible through the topical hub, search and compact catalogue. Use the actual issue/English indices for dates, titles and links; update the English preview, summary, advanced link, short practice, duration and full archive fallback together (never leave yesterday's preview attached to a new lesson). Preserve the stable IDs and `feature-layout`; keep all previous archive hyperlinks. Research pilots belong in the lab/learning map rather than the first screen.
- Every substantive feature or new cover must supply one worked quantitative model (clearly labelled assumptions, units and denominator) or concrete qualitative case, one documented failure or alternative explanation, a precise unresolved question, and one cross-disciplinary transfer with an observable test. Link to related dossiers where mechanisms overlap but distinguish analogy from equivalence. Rotate science, humanities, industry, economics and art rather than making every feature about AI; include physical, engineering and business constraints in technology features.
- Embed evidence scope and limits naturally in prose (date, sample, measured vs estimated, conflicting explanation); keep one concise source/review section. Do not use disclaimers as a replacement for evidence. Keep source references accessible, and avoid long verbatim quotes; the total direct quotation from any non-lyrical source must be at most 25 words. Advanced English is optional, follows the original graded 250–450-word passage and preserves core facts, mechanism, failure and uncertainty; include a brief authentic source excerpt with exact provenance and a natural translation when available. Do not count the advanced text in the core word count.
- Reuse `assets/editorial.css` and `assets/editorial.js` on new pages; add an explicit `data-speech-scope` and `data-speech-controls`, mark English paragraphs with `data-read` or `data-speech-text`, mark translations `wd-translation`, and supply lesson vocabulary via `data-vocab` separated by |. Label device speech synthesis honestly. When paired passages are truly translations, use `data-lang-part="zh"` and `data-lang-part="en"`; do not hide unpaired substantive content or graded English by language preference. No external speech API or private analytics.
- Add an actual one-minute self-check with separated answer and optional local notes via `data-reflect`; use date/path-stable keys, preserve unrelated storage and historical content. Reading progress is explicitly user-marked in the archive, not automatic on page load, never evidence of mastery. The journal index and prior archive bodies must remain intact; an identified dated supplement can be appended transparently where justified. Test keyboard, language, playback controls/fallback, viewport, and private local data behaviour. Update the site validator for new editorial components rather than bypassing checks.

### Practical learning workbench (2026-12-30)
- Maintain the first-screen workbench entry on the homepage. Four action tracks (English, Discovery, Systematic Learning, Research) lead to one inspectable output rather than another catalogue. The daily journal stays independently published and archived; update its date and links as before. Do not remove `id="workbench-start"`, stable archive anchors, or workbench links while updating the daily cover.
- `workbench.html` uses live journal and English indices; never label the most recent item as today's if its date differs. Retain the previous publication if there is no new issue. Objective answers require explicit user attempts; open responses use a rubric and an exportable feedback packet, not a fake AI score. Do not claim self-checks or saved drafts demonstrate learning mastery.
- `english/lab.html` reuses the real dated lesson, with curated word clicks, source-date-specific vocabulary cards, explicit recall and local 1/3/7/14/30-day scheduling. Preserve the core English `p[data-read]` + adjacent `.wd-translation` pattern; each `.vocab > div` must have a first strong word, and four p elements (phonetic, meaning/collocation, English example, Chinese translation). Add a direct lab entry for new lessons (`lab.html?date=YYYY-MM-DD`) and test the lesson parser, not just the HTML file. Advanced reading remains separately available in the actual lesson.
- Preserve browser storage keys `wd-workbench-v1`, `wd-vocab-v1`, and all older storage. No private values in Git, no silent migration/overwriting learner work, no external AI or speech API. Continue using available device TTS honestly. Use `node scripts/test-workbench.mjs` alongside the existing validation and verify actual browser flows/fallbacks.
- Content must support use, not merely reading: one real investigation or exercise, a concrete output, checkable criteria, assumptions/units and a way to export work for external feedback. Keep the existing full-lesson gate; a workbench task or drill does not count as a complete lecture.

### Foreign press & narrow reading (2026-12-30)
- Keep the independent English daily lesson and the foreign-press course separate. Maintain the "外刊" entry on the homepage, English archive, English lab and learning desk. `english/press/index.html` is the topic archive; `english/press/index.json` records actual publication dates, topic paths and each source title, link, date, access scope and verification date.
- Narrow reading is a sequence of 3–5 authentic sources on one specific question; continue one reading at a time over consecutive study sessions instead of changing subject daily. Select authentic accessible journalism, institutional reports or open-licence materials. Provide original reading bridges and exact source reading locations; don't label an adaptation as the original article. Never copy a long paywalled article; total verbatim quote from a non-lyrical source is at most 25 words. Note scope/date and do not invent a release date.
- Each reading needs 150–250 words of natural original English (adjust difficulty based on actual learner evidence), optional matched translation, short authentic source excerpt, 2–4 recognition-only terms, repeated active collocations, sentence analysis, actual source-reading task, a closed-book comprehension prompt and a reference output. Include a cumulative transfer exercise. Active bank: normally 6–10 reusable collocations per theme, explicitly show which readings contain them, complete phrase with natural example rather than isolated word, save only at learner request.
- Reuse `assets/editorial.js` speech scopes for listening before showing text, accent, speed, sentence cycling and highlighting. Label device TTS, test real playback or report failure. The press save action uses the existing `wd-vocab-v1` schema and source-date-specific card IDs; never replace existing cards. Actual recall and review happen in English Lab; no fake mastery or personal data in Git. Use `node scripts/test-press.mjs` to validate the archive, source links, repeated phrases, UI structure and storage safeguards.
- Continue topic packs as appropriate; publish the complete first pack (not future-date placeholders). Each daily editorial run check the press archive; keep a usable next reading in the current sequence, and append a complete new topic pack when needed, preserving all old articles and records. Never treat an uncompleted personal learning task as completed. A press pack is not a new journal number, independent dated English lesson or full discipline lecture.
- If device TTS audibility fails, provide locally generated static audio for the original bridge where feasible, with transparent voice/source label and matched word/sentence order. No unauthorised paid speech API. Native audio is the full-text fallback; only label sentence fallback ready when offsets, playback and sentence count are validated. Preserve audio assets and their provenance in the topic manifest.
