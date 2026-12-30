# Practical learning workbench · 2026-12-30 (Asia/Shanghai)

User-approved shift: one actionable learning workflow rather than more reading cards. Existing publications, curriculum and learner storage remain intact.

## Implementation plan
- index.html: add a compact first-screen action panel pointing to four tracks; retain current journal/feature/archive markup and navigation IDs.
- workbench.html, assets/workbench.js/css: single task selection, actual source and expected output, independent objective checks where applicable, rubric/self-check, local drafts and completed outputs, export feedback packet. Distinguish self-check from mastery and external review. No external AI service.
- english/lab.html, assets/english-lab.js: read existing published core English text and curated vocabulary with point-to-learn, translation, sentence/word device TTS, explicit save to local notebook, due-card recall (1/3/7/14/30 days, missed recall next day), per-lesson retrieval writing. No fabricated history or universal dictionary.
- Link existing English/course and research entry points; add search records. Reuse existing lessons and research articles; no new daily issue or published complete curriculum lecture.
- Shared pure date/scheduling/storage module for actual behaviour and regression tests. Storage keys distinct from all prior local data. All private state local; no uploads, accounts, cloud sync or third-party APIs.
- Daily editorial run must preserve workbench and source links, keep English archive markup parseable, and continue daily magazine separately.
- Risks: site is static, device voices vary, older lesson format may not parse (explicit fallback), browser storage may be blocked (never claim save), objective checks and self-review do not establish mastery. 
- Tests: static validator, daily issue check, existing editorial regression, new workbench data/logic tests; verify published links, exercise results, local review schedule, mobile if accessible. Rollback by reverting this PR; do not delete local browser records or archived files.
