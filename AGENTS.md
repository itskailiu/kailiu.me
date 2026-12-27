# AI 工程开发规范

## 基本原则

- 修改前先理解项目现有架构与实际需求。
- 阅读 README.md、CHANGELOG.md 及相关 docs 文档。
- 遵循 docs/development.md 中的工程规范。
- 每站维护一份源码，GitHub 为统一源码中心。先开发、测试和验收国际版，再按实际需要适配国内路径、备案展示和认证。
- 优先做能解决已发现问题的最小改动，不为假设需求增设分支、服务或功能。
- 不擅自扩大修改范围。

## Git 与版本管理

- 开始工作前检查分支及工作区状态。
- 功能开发、重构及跨文档审计使用独立分支。
- 不覆盖用户已有的未提交修改。
- 每次提交围绕一个明确目标。
- 提交前检查代码差异与暂存范围。
- 未经用户授权不得合并、推送或发布。国内自动部署跳过仅涉及 `docs/**`、根目录 `*.md` 和 `.github/workflows/deploy-cn.yml` 的推送。Cloudflare 仍可能构建。
- 禁止擅自强制推送、删除分支或重写历史。
- 已发布的错误修改优先使用 git revert 回滚。

## 文档维护

- 重要功能变更同步更新 CHANGELOG.md。
- 架构变化同步更新 architecture.md。
- 部署变化同步更新 deployment.md。
- 安全或视觉机制变化时更新现行对应文档，参见 [文档索引](docs/README.md)。
- 重大技术决策记录于 docs/decisions/。
- 重大工程改造记录于 docs/changes/。
- 独立事项说明记录于 docs/notes/。
- 历史技术文档归档至 docs/archive/。
- 不将计划中的功能描述为已完成。
- 不虚构测试结果或部署状态。

## 测试与验收

- 根据修改范围执行实际测试。
- 验证适用的国内外构建环境。
- 检查页面、链接、资源及交互。
- 明确说明未执行的测试和已知限制。
- 构建失败时不得直接发布。

## 安全约束

- 不读取或暴露不必要的私人内容。
- 不提交密码、私钥、令牌及真实环境变量。
- 不擅自调整访问控制和认证机制。
- 日常修改从 Mac 本地仓库进入，经测试、文档更新及发布授权后推送，由现有流水线部署。
- 不直接修改服务器部署产物。
- 不直接修改 dist、dist-cn 或 node_modules。

## 项目专属约束

- 保持个人主页简洁的视觉设计。
- 保留系统深浅色自动适配。
- 通过全局 CSS 变量维护颜色。
- 同时验证国内外构建及 BASE_URL。

## 本地开发

采用 Node.js 24，使用 `npm ci` 按锁文件安装。在仓库根目录运行 `npm run dev`。国内前缀测试使用 `DEPLOY_TARGET=cn npm run dev`。

## Astro 参考资料

[Astro 文档](https://docs.astro.build/)

处理相关改动前查阅对应指南。

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## 本地质量检查

按 [开发规范](docs/development.md) 准备环境后执行 `npm run verify`，并检查 `git diff --check`。独立质量检查不发布。分别记录实际通过、失败和未执行的项目。
