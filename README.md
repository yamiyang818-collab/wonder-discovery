# 惊奇与探索｜Wonder & Discovery

**一座开放、可漫游、可共同建设的知识探索岛。 / An open island of knowledge to explore and build together.**

这里不是一门需要按时完成的课程，也不是追逐热点的资讯流。它从真实问题出发，穿过科学、技术、自然、社会、哲学、艺术与文化，让好奇心成为理解世界、独立思考、创造作品和建立连接的起点。 / This is neither a course to rush through nor a feed chasing trends. It begins with real questions and wanders across science, technology, nature, society, philosophy, art and culture, turning curiosity into understanding, independent thought, original work and human connection.

## 课程架构更新 / Curriculum architecture

- 2026-12-23：32门学科按学习逻辑重组为五个递进批次：认知基础（5门）、理解世界（6门）、理解技术与未来（6门）、理解经济与社会（7门）、理解人类与创造（8门）。保留每门学科四阶段、12个学习单元的结构；批次是建议学习顺序，不限制跨领域探索。 / The 32 disciplines are organised into five learning batches: cognitive foundations (5), understanding the world (6), technology and the future (6), economics and society (7), and humanity and creation (8). Each discipline retains four stages and 12 learning units; the sequence guides learning without restricting exploration.

## 教学设计更新 / Pedagogy update

- 2026-12-23：引入最近发展区导向的诊断—支架—撤架—迁移机制，并以逻辑学首课作为完整双语样板；横纵分析加入学科研究方法。本轮审查发现原课程框架存在通用描述重复、完整讲义覆盖不足和页面元数据过期；已重写第一批五门学科的阶段目标与单元说明，并增加讲义成熟度标识和公开质量审查页。其余学科仍为框架，按质量门槛逐门开发，不把课程纲要冒充完整讲义。

## 体验入口 / Start here

- `world.html` — 系统课程与学科地图：五个递进批次、32条学科路径、128个课程阶段、384个双语纲要节点。每条路径包含核心问题、研究问题、学习方法和教材/课程锚点。 / A bilingual curriculum with five sequential batches, 32 pathways, 128 stages and 384 bilingual outline entries.
- `lesson.html?lesson=logic-foundations` — 首个完整引导式双语讲义：采用最近发展区、渐进提示、三道客观题和书面推理说明；选择题得分不会自动判定掌握。 / First complete ZPD-guided bilingual lesson, with graduated hints, three objective questions and written reasoning; multiple-choice scores do not automatically establish mastery.
- `quality.html` — 课程质量审查：公开32门学科的成熟度、验收标准、已完成优化和下一阶段建设顺序。 / Curriculum quality review: maturity, acceptance criteria, delivered improvements and next development sequence.
- `data/learning-design.json` — 32门学科共用的教学设计协议：最近发展区、难度校准、问题阶梯、横纵研究方法与课程质量门槛。 / Shared pedagogical protocol for all 32 disciplines.
- `research.html` — 个人研究室：本地保存研究问题、假设、证据、反例、修订判断和原创作品；支持 JSON 备份与导入。 / A local-first research notebook with JSON export and import.

- `explore.html` — 多层级探索地图：领域 → 主题 → 核心问题 → 机制与证据；包含 90 个探索节点、面包屑、树形导航、站内搜索和跨层级跳转。 / Multi-level atlas: fields → topics → questions → mechanisms and evidence, with 90 nodes, breadcrumbs, tree navigation, search and cross-level links.

- `index.html` — 探索岛首页：今日奇问、随机探索、主题远征、创造工坊、静态知识收藏、站内搜索与英文朗读。 / The island homepage: daily questions, random discovery, expeditions, creative challenges, static library, local search and English listening.
- `field-guide.html` — 探索指南：发现问题、寻找证据、绘制机制、挑战观点、创造作品。 / Field guide: notice questions, find evidence, map mechanisms, challenge ideas and create work.
- `commons.html` — 开放公地：公开阅读、分享邀请卡、共同创作原则与社区建设说明。 / The Commons: public reading, shareable invitations, collaboration principles and the roadmap for community building.

## 内容与档案 / Content and archive

- `issues/YYYY-MM-DD.html` — 按日期独立保存的双语探索记录。 / Date-based bilingual exploration issues.
- `issues/YYYY-MM-DD.md` — 对应的Markdown原始记录。 / Corresponding Markdown source records.
- `reading/*.html` — 双语专题阅读和研究导读。 / Bilingual thematic readings and research guides.
- `sources/*.html` — 本地静态来源档案，记录来源、采集日期、双语要点、编辑解释和版权说明。 / Local static source records with attribution, capture dates, bilingual key points, editorial interpretation and copyright notes.
- `data/sources.json` — 来源元数据。 / Source metadata.
- `data/search-index.json` — 本地双语搜索索引。 / Local bilingual search index.

## 持续出版 / Ongoing publication

- 每个北京时间自然日新增一期原创双语知识杂志；没有固定结束日期、学习倒计时或课程日编号。/ Publish one original bilingual knowledge issue per Asia/Shanghai calendar day, with no fixed end date, study countdown or course-day number.
- 期号按实际已归档的出版物连续计数，不等同于自然日序号。2026-12-24起按第003期连续出版；旧的 day 字段仅为存档元数据，旧 HTML 与 Markdown 保持不变。12月17日与23日之间未见已发布档案，不补造历史。/ Issue numbers count actual archived publications. From 24 December 2026, numbering continues at Issue 003; historic day metadata and files are retained. Missing dates are not fabricated.
- 首页提供最新一期及全部历史日期入口；搜索索引加入每期。课程独立研发，完整度遵守 V5 讲义标准。/ The homepage links to the latest issue and all archived dates; search includes each issue. Course development is independent and follows the V5 lesson standard.
- 每日编辑计划负责生成并发布；GitHub Actions 的 Check Daily Publication 仅核验当天归档是否存在，不自动生成文章。其检查失败代表当天需要修复，不代表已经更新。/ The editorial schedule creates and publishes; the GitHub Actions check detects missing daily archives, but does not write articles.
- 2026-12-24 更新：新增深海专题、历史期号映射、首页档案、搜索入口与索引校验。回滚时使用对该发布提交的 revert（不强推、不改写历史），保留已发布文章的独立档案；若只需修复显示，提交针对首页/索引的独立修订。/ Release note: deep-sea issue, historical mapping, homepage archive, search entry and index validation. Fix display with a targeted follow-up; use a revert if necessary, never force-push or rewrite history, and retain published archival articles.

## 设计原则 / Design principles

1. **问题优先 / Questions first** — 不按僵硬学科边界限制探索；从问题出发，跨领域建立连接。 / Do not let rigid disciplinary boundaries constrain exploration; begin with questions and connect fields.
2. **证据优先 / Evidence first** — 区分原始证据、专业解释、编辑推断和个人观点。 / Distinguish primary evidence, expert interpretation, editorial inference and personal opinion.
3. **作品导向 / Make things** — 把理解变成图解、短文、实验、模型、观察记录或其他可检查的作品。 / Turn understanding into diagrams, essays, experiments, models, field notes or other inspectable work.
4. **允许修正 / Revision is progress** — 保留不确定性、反例和重要修订，不把改变看法当作失败。 / Preserve uncertainty, counterexamples and important revisions; changing one's mind is not failure.
5. **不以打卡替代学习 / No streaks as a proxy** — 不用速度、排名或连续打卡衡量探索质量。 / Do not measure exploration by speed, rankings or streaks.
6. **开放分享 / Open sharing** — 鼓励分享问题、来源和原创作品，尊重署名、隐私与授权。 / Encourage sharing questions, sources and original work while respecting attribution, privacy and licences.

## 双语与朗读 / Bilingual and listening support

- 所有主要页面的导航、标题、说明、学习提示和正文采用中英对应内容。 / Navigation, headings, explanations, learning prompts and body text on the main pages are paired in Chinese and English.
- 英文段落提供单段及整页朗读按钮，优先选择设备可用的 English (United Kingdom) 语音。实际音色取决于浏览器和操作系统。 / English paragraphs provide individual and full-page playback, preferring an available English (United Kingdom) system voice. Voice quality depends on the browser and operating system.

## 静态资料原则 / Static resource policy

- 阅读页、课程档案、来源资料和搜索索引均存储在仓库中，以静态HTML、JSON或Markdown呈现。 / Reading pages, issue archives, source records and search indexes are stored in this repository as static HTML, JSON or Markdown.
- 页面不嵌入来源网站，不依赖远程脚本或未经授权的API。 / Pages do not embed source websites or depend on remote scripts or unauthorised APIs.
- 每份来源档案尽可能记录机构、标题、原始出处、采集日期、页面性质和授权说明。 / Each source record documents the institution, title, original attribution, capture date, page type and licensing note wherever possible.
- 静态保存不等于自动获得版权。只有在具体许可允许时才复制或翻译原文；否则使用摘要、必要短引文和独立解释。 / Static preservation does not grant copyright. Reproduce or translate source text only where the specific licence permits; otherwise use summaries, necessary short quotations and original analysis.

## 开放公地当前阶段 / Current stage of the Commons

网站当前支持公开阅读、页面链接分享和可复制的探索邀请卡；尚未接入用户账号、评论区或自动投稿系统。任何后续社区功能都应先明确隐私、审核、署名、授权和内容管理规则。 / The site currently supports public reading, page sharing and a copyable exploration invitation. User accounts, comments and automated submissions are not yet connected. Any future community features must first define privacy, moderation, attribution, licensing and content-management rules.

## V5 工程基础 / V5 Engineering Foundation

- `CLAUDE.md` — Claude Code 项目级工作规范、质量门槛与安全约束。 / Repository-level instructions for Claude Code.
- `docs/engineering-audit-v5.md` — 当前仓库的证据化审计、已验证能力、缺口和交付顺序。 / Evidence-based engineering audit and roadmap.
- `docs/architecture-v5.md` — 当前静态架构与目标架构，明确哪些能力尚未实现。 / Current and target architecture, with unimplemented capabilities called out.
- `docs/product-requirements-v5.md` — 产品定位、用户旅程、范围边界与成功指标。 / Product requirements, journeys, scope and success measures.
- `docs/curriculum-standard-v5.md` — 完整双语课程的出版标准与教学评价规范。 / Bilingual curriculum publication and assessment standard.
- `docs/acceptance-tests-v5.md` — 自动化、浏览器、隐私和发布验收清单。 / Automated, browser, privacy and release acceptance tests.
- `scripts/validate-site.mjs` — 无第三方依赖的静态站点与课程数据校验。 / Dependency-free static-site and curriculum validator.
- `.github/workflows/validate-site.yml` — 在主分支、V5分支和PR上执行质量检查。 / CI quality gate for main, V5 branches and PRs.

本次 V5 工程基础已合并并部署。它建立审计、规范和自动化校验，不代表32门完整课程或AI后端已经完成。 / The V5 engineering foundation is merged and deployed. It establishes audits, standards and automated validation; it does not mean all 32 full courses or an AI backend are complete.

## 本地预览与部署 / Local preview and deployment

直接通过浏览器访问GitHub Pages发布地址即可使用。若在本地文件模式打开，部分浏览器可能限制JSON读取；建议通过本地静态服务器预览。 / Visit the published GitHub Pages address to use the site. When opening files directly from disk, some browsers may restrict JSON loading; a local static server is recommended for preview.

## 编辑标准 / Editorial standards

- 优先选择原始研究、经典著作、机构报告、原始数据和可核验的一手资料。 / Prioritise original research, classic works, institutional reports, original data and verifiable primary materials.
- 区分发布日期、事件时间和本地采集时间。 / Distinguish publication dates, event dates and local capture dates.
- 重大判断尽可能提供证据、反例、适用边界与不确定性。 / Provide evidence, counterexamples, scope conditions and uncertainty for important claims.
- 不把经典著作冒充新闻，不把观点写成事实。 / Never present classic works as news or opinions as facts.
- 历史内容按日期独立归档，不覆盖已发布记录。 / Archive historical content by date and never overwrite published records.
