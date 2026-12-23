# 验收测试 / Acceptance Tests — V5

## Automated checks (every PR)

- All required JSON files parse.
- Curriculum contains exactly 32 unique discipline IDs and five batches.
- Every discipline belongs to exactly one valid batch.
- Every outline has four stages and three units per stage.
- Each unit has non-empty Chinese and English title and description.
- Maturity counts are within bounds; every claimed complete lesson has a corresponding lesson file.
- Search-index and issue-archive paths resolve to files in the repository.
- Local HTML links and asset paths resolve.
- Inline JavaScript parses; no unexpected remote script imports.
- Published lesson records include the required bilingual teaching and assessment fields.

## Manual/browser acceptance

### Core navigation
- Home, world, explore, research, field guide, commons and quality pages load.
- All navigation works by keyboard and on narrow mobile widths.
- Search reports its real scope and handles no-result/error states.
- Dark/light and bilingual controls remain consistent across pages.

### Curriculum and lesson
- Filters show the correct discipline membership.
- Framework/outline/draft/reviewed/published labels are accurate.
- A lesson's sources open safely and attribution is visible.
- Three questions have explicit answer keys and explanations.
- Hint reveal works; written reasoning persists only in the declared storage scope.
- Correct quiz selections alone do not declare mastery.
- Transfer task and original-work rubric are visible.

### Personal knowledge and privacy
- Export/import round-trip preserves user-authored records.
- Public pages contain no private learner records or secrets.
- Local-only storage is clearly labelled as device/browser-local.
- No cloud-sync claim is made until authenticated backend tests pass.

### Reliability and security
- Test desktop and mobile, keyboard and screen-reader labels.
- Test empty, malformed and offline data states.
- Validate safe URL schemes and escape untrusted content.
- Check dependency/action versions and secret handling.
- Test backup restore before any schema migration.

## Release gate

A release is blocked by any failed automated test, broken primary navigation, missing bilingual core content, untraceable critical claims, accidental private-data exposure, or false completion/maturity labels.

The release report must name the commit, test command, test result, browser/device scope, known failures and deployment URL/status. A test that was not run must be marked **not run**, never passed.
