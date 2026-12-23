# 产品需求 / Product Requirements — V5

## Product statement

惊奇与探索 is a bilingual, interdisciplinary learning and knowledge-discovery environment for long-term intellectual development. Its purpose is to help a learner move from curiosity to rigorous understanding, independent judgement and original work.

## Primary user journeys

1. **Discover:** encounter a question, follow a curiosity path, and see why it matters.
2. **Learn:** enter a coherent course, diagnose prerequisites, study a substantive bilingual lesson and inspect its sources.
3. **Reason:** answer concrete questions, explain reasoning, test counterexamples and receive misconception-specific feedback.
4. **Transfer:** apply a principle to a new domain or real-world case.
5. **Create:** produce a diagram, essay, model, research memo, dataset analysis or creative work.
6. **Reflect:** preserve what changed in the learner's understanding and decide the next step.
7. **Share:** publish only intentionally selected public artefacts with attribution and privacy controls.

## Product pillars

- Knowledge universe: five batches and 32 disciplines, with cross-disciplinary routes.
- Curriculum: continuous programmes, complete bilingual lessons and source dossiers.
- AI tutor: planning, instruction, questioning, feedback and difficulty calibration.
- Personal knowledge engine: search, notes, concepts, vocabulary and review.
- Research/creation lab: questions, hypotheses, evidence, methods and artefacts.
- Progress/evaluation: evidence of understanding, transfer and original capability.

## Non-goals

- A feed of short AI/tool news.
- Gamified streaks as a substitute for learning.
- A static list of 32 discipline names presented as completed courses.
- A chatbot that claims personalization without reading persistent learner evidence.
- Automatic full-text republication of copyrighted articles.
- Public exposure of private learning notes by default.

## User-facing requirements

### Learning content
- Chinese and English content must be paired for all core instructional elements.
- Each published lesson must pass the curriculum standard.
- Every key claim must be attributable; facts, interpretations and uncertainty must be distinguishable.
- Lesson revisions must be versioned and explain material changes.

### Learning experience
- Responsive desktop/mobile layout, accessible keyboard navigation and readable typography.
- Search must state its coverage and distinguish title/keyword search from semantic retrieval.
- Learners can export their own records before any cloud account is introduced.
- A learner can inspect why the next task was selected and correct an inaccurate mastery estimate.

### AI tutor (future backend)
- Tutor uses the learner's consented learning record and cited course corpus.
- Feedback identifies reasoning strengths, misconceptions and the next useful scaffold.
- The tutor cannot mark mastery from attendance or multiple-choice score alone.
- Users can inspect and export tutor-generated records.
- API keys and personal data remain server-side.

### Research and creation
- Each project has a question, hypothesis, method, evidence, counterarguments, revisions and output.
- Sharing is opt-in and includes authorship and source attribution.

## Product success measures

Do not optimise for page count or daily clicks alone. Track:
- lessons passing quality review;
- proportion of claims with traceable sources;
- learner explanations that meet rubric;
- successful transfer to novel cases;
- original artefacts completed and revised;
- misconceptions corrected over time;
- data export/restore reliability;
- accessibility and deployment reliability.

## Release strategy

Release one coherent, testable vertical slice at a time: a course pathway → full lesson → diagnostic/feedback → saved evidence → original artefact. Expand only after learner testing.
