# 惊奇与探索｜Wonder & Discovery

全球知识杂志 × 顶级知识编辑部 × 个人知识发现引擎。

## 项目结构
- `index.html`：静态网站首页。
- `issues/YYYY-MM-DD.md`：按日期保存的每期内容。
- `issues/index.json`：历史期数索引。
- `assets/`：本地图片、字体等静态资源（不依赖未授权外部脚本）。

## 本地预览
直接用浏览器打开 `index.html`。

## EdgeOne Pages 部署
1. 在 EdgeOne Pages 创建项目，选择导入 Git 仓库。
2. 授权 GitHub 并选择 `yamiyang818-collab/wonder-discovery`。
3. 生产分支选择 `main`。
4. 静态 HTML 项目不需要构建命令；输出目录填写仓库根目录 `/`（若控制台要求路径可填 `.`）。
5. 部署成功后使用平台分配的预览域名访问。
6. 每次向 `main` 提交内容后由 Pages 自动触发部署（以项目实际集成状态为准）。

## 编辑原则
- 重要研究优先链接原始论文、研究机构或正式报告。
- 明确区分发布日期、事件发生时间、研究时间范围。
- 不把经典著作冒充新闻，不把观点写成事实。
- 不复制整篇受版权保护的文章；以摘要、短引文和链接为主。
- 每期独立归档，不覆盖历史。

## 一键导入腾讯云 EdgeOne Makers

[![使用 EdgeOne Makers 部署](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://console.cloud.tencent.com/edgeone/makers/new?repository-url=https%3A%2F%2Fgithub.com%2Fyamiyang818-collab%2Fwonder-discovery)

点击上方按钮后，在腾讯云控制台确认 GitHub 授权并选择本仓库。纯静态 HTML 项目无需安装依赖或构建命令，输出目录使用仓库根目录（`.`）。选择加速区域后点击开始部署。首次成功部署后，EdgeOne 会监听所选分支的新提交并自动重新部署。

## 自动化状态
当前仓库已具备静态站点基础与历史内容目录。EdgeOne Pages 的 GitHub 授权、项目创建和首次公网部署仍需在腾讯云控制台完成；未验证前不声称已上线。
