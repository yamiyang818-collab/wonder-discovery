# 惊奇与探索｜Wonder & Discovery

**一个综合性的双语探索与成长系统。 / An integrated bilingual exploration and growth system.**

惊奇与探索不是文章集合或电子图书馆，而是以真实问题为起点，连接科学、技术、经济、社会、人文、哲学、艺术与语言的长期学习系统。 / Wonder & Discovery is not merely an article collection or digital library. It is a long-term learning system built around real questions and connections across science, technology, economics, society, the humanities, philosophy, art and language.

## 项目结构 / Project structure

- `index.html`：双语探索首页、学习系统、知识领域、学习打卡和本地资料检索。 / Bilingual homepage, learning system, knowledge fields, check-ins and local resource search.
- `issues/YYYY-MM-DD.html`：按日期独立保存的双语课程页面。 / Date-based bilingual lesson archives.
- `issues/YYYY-MM-DD.md`：课程Markdown原始记录。 / Markdown source records for lessons.
- `reading/*.html`：双语专题阅读和研究导读，全部为仓库内静态页面。 / Bilingual thematic readings and research guides, stored as static local pages.
- `sources/*.html`：从公开来源采集并整理的静态来源档案，含双语内容、采集日期、出处和版权说明。 / Static source records captured and curated from public sources, including bilingual content, capture dates, attribution and copyright notes.
- `data/sources.json`：本地静态资料索引，供站内搜索使用。 / Local static source index used by site search.
- `assets/`：本地图片、字体等静态资源。 / Local images, fonts and other static assets.

## 双语标准 / Bilingual standard

- 所有导航、按钮、栏目标题、正文、图注、学习提示和资料元数据均提供中文与英文。 / All navigation, buttons, section headings, body text, captions, learning prompts and source metadata are provided in Chinese and English.
- 中文与英文按段落或内容单元对应，不以零散英文标签代替完整双语内容。 / Chinese and English are paired by paragraph or content unit; isolated English labels do not count as bilingual content.
- 英文段落支持调用设备提供的 English (United Kingdom) 语音；语音质量取决于浏览器和设备。 / English paragraphs can be read using an available English (United Kingdom) system voice; voice quality depends on the browser and device.

## 静态资料原则 / Static resource policy

- 网站内的专题阅读、历史课程和来源资料均保存为本地HTML、JSON或Markdown文件。 / Thematic readings, historical lessons and source records are stored as local HTML, JSON or Markdown files.
- 页面不嵌入源网站，不把阅读链接直接指向源网页，不依赖远程脚本或未经授权的API。 / Pages do not embed source websites, reading links do not redirect to source webpages, and the site does not depend on remote scripts or unauthorised APIs.
- 每份来源档案记录机构、标题、来源地址（作为出处文本）、采集日期、页面性质和授权说明。 / Each source record documents the institution, title, source address as attribution text, capture date, page type and licensing note.
- 只有在具体许可允许时才复制或翻译原文；否则使用摘要、必要短引文和独立解释。 / Original text is copied or translated only where the specific licence permits it; otherwise, use summaries, necessary short quotations and original analysis.
- OECD开放获取政策说明：2024年7月1日后发布的大多数书面内容通常采用CC BY 4.0，但可能存在例外或第三方材料；必须逐项核对具体版权声明。 / The OECD Open Access Policy states that most written content published from 1 July 2024 is generally under CC BY 4.0, subject to exceptions and third-party material; specific copyright notices must be checked.

## 本地预览 / Local preview

直接用浏览器打开 `index.html` 可查看静态页面；本地文件模式下浏览器可能限制JSON搜索读取，建议通过本地静态服务器预览。 / Open `index.html` in a browser to view the static site. Browsers may restrict JSON search in local-file mode, so a local static server is recommended.

## GitHub Pages部署 / GitHub Pages deployment

仓库默认分支为 `main`，静态网站入口为根目录 `index.html`。每次提交到已配置的发布分支后，GitHub Pages会按仓库设置发布。 / The default branch is `main`, and the static site entry point is the root `index.html`. GitHub Pages publishes commits to the configured deployment branch according to repository settings.

## 编辑原则 / Editorial principles

- 一手来源优先，区分研究结论、机构观点与编辑解释。 / Prefer primary sources and distinguish research findings, institutional positions and editorial interpretation.
- 明确区分发布日期、事件发生时间和本地采集时间。 / Distinguish publication dates, event dates and local capture dates.
- 每个核心判断尽可能给出证据、反例、适用边界和不确定性。 / Provide evidence, counterexamples, scope conditions and uncertainty for major claims wherever possible.
- 不把经典著作冒充新闻，不把观点写成事实。 / Never present classic works as news or opinions as facts.
- 历史课程按日期独立归档，不覆盖已发布内容。 / Archive each lesson independently by date; never overwrite published history.

## 部署与状态 / Deployment and status

网站托管配置由GitHub Pages仓库设置管理。代码提交成功不等于发布检查完成；如需确认公网更新，应在部署完成后访问网站验证。 / Hosting is managed through the repository's GitHub Pages settings. A successful code commit does not itself prove that the public deployment has completed; verify the live site after deployment.
