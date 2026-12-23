# 系统架构 / System Architecture — V5

## 1. Current architecture

```text
Public browser
   |
   v
GitHub Pages (static hosting)
   |
   +-- HTML / CSS / browser JavaScript
   +-- JSON curriculum, sources and search index
   +-- date-based HTML / Markdown archives
   +-- local-first research notebook (browser storage/export)
   |
   v
Git repository (public source of truth)
   |
   +-- GitHub Actions: deploy Pages on main
   +-- version history and rollback
```

There is currently no verified application backend, account service, private database, AI model gateway, vector database or cross-device learner profile in this repository.

## 2. Target architecture (incremental, not a big-bang rewrite)

```text
Public learning website
   |                         Private learner workspace
   |                                  |
   +---------- public API ------------+---- authenticated API
                                      |
                             Application service layer
                                      |
                    +-----------------+------------------+
                    |                 |                  |
               Curriculum        Learner profile     Agent orchestration
               / CMS             / progress          / model gateway
                    |                 |                  |
                    +-----------------+------------------+
                                      |
                              Data access layer
                                      |
                  +-------------------+------------------+
                  |                   |                  |
             PostgreSQL         Object storage       Search / retrieval
             structured data    user artefacts       licensed corpus
```

The target diagram is a design proposal, not an implementation claim. Backend choices must be evaluated against privacy, China deployment requirements, cost, portability, backup and operational burden before selection.

## 3. Bounded contexts

- **Curriculum:** disciplines, pathways, stages, units, lesson versions, prerequisites and publication status.
- **Content provenance:** source records, publication/event/capture dates, licence, quotations, claims and citations.
- **Learning:** learner goals, attempts, explanations, hint use, misconceptions, transfer evidence and reflections.
- **Knowledge:** notes, concepts, links, vocabulary, saved references and spaced review.
- **Research & creation:** questions, hypotheses, evidence ledger, methods, artefacts, versions and peer review.
- **AI orchestration:** task routing, retrieval, model/provider abstraction, prompt versions, evaluations, cost limits and audit logs.
- **Identity & privacy:** authentication, consent, data export/deletion, sharing scopes and retention.

## 4. Data design rules

- Stable IDs; never use display titles as primary keys.
- Version curriculum and lessons independently.
- Separate immutable published issue records from mutable drafts.
- Store source provenance separately from editorial interpretation.
- Distinguish public content from private learner data at the schema and API level.
- Record learning evidence, not only completion flags.
- Preserve user-authored work and its authorship during migrations.
- All timestamps are ISO 8601 with explicit timezone.
- All externally supplied text is treated as untrusted content and escaped at render time.

## 5. AI safety and quality

- Model keys remain server-side; never commit secrets or expose them to browser JavaScript.
- Retrieval returns source references and quoted spans; the model must distinguish evidence from inference.
- No autonomous publishing, deletion, payment, permission changes or learner-record mutation without explicit approval.
- Use test datasets for factuality, citation correctness, bilingual quality, reasoning feedback, prompt injection resistance and cost.
- Keep a human-review publication gate for educational content.
- Log model/provider, prompt version, source set, output version, evaluation and cost without logging unnecessary personal information.

## 6. Deployment environments

- **Public static site:** current GitHub Pages deployment.
- **Preview:** branch/PR validation and preview deployment if later configured.
- **Private services:** separate hosting and secret store, only after provider/cost/privacy approval.
- Public static content must continue to function if private services are unavailable.
