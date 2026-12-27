# 开发与版本管理规范

## 开发流程

1. 检查当前分支、工作区和上游。要确认 GitHub 实时分支时，使用 `git ls-remote origin refs/heads/main`，或在允许更新本地远程跟踪引用时执行 `git fetch origin` 再比较 `main` 和 `origin/main`。
2. 从已核对的 `main` 创建短期分支。两端共用这一条发布分支，`DEPLOY_TARGET=cn` 只选择构建目标。
3. 阅读现有架构、设计及相关技术文档。
4. 修改源码，避免无关改动。
5. 优先完成国际版开发、测试和验收。再按实际差异做最小适配，构建国内版并核对首页到 About 的跳转、图标，以及 About 到 Dev 和 Ours 的链接。命令见[运维与回滚](operations.md)。
6. 更新涉及的技术文档。重要功能或发布变化记入 [CHANGELOG](../CHANGELOG.md)。
7. 检查 `git diff --check`、暂存文件和差异，再提交。
8. 获得发布授权后合并至 `main` 并推送，由已配置的平台自动构建和部署。按同一提交分别核对 Cloudflare 和国内 Actions，再抽查两端页面。开发先后顺序不限制两条流水线的执行顺序。

## 分支命名

- main：稳定发布分支。
- feature/：功能开发。
- fix/：问题修复。
- refactor/：架构或代码重构。
- docs/：文档建设。
- chore/：工程维护。

## 提交规范

采用 type: description 格式。

- feat：新增功能。
- fix：修复问题。
- style：视觉与样式调整。
- refactor：代码重构。
- docs：文档修改。
- test：测试相关修改。
- chore：工程维护。
- revert：撤销已有变更。

每次提交围绕一个明确目标，提交前检查实际差异。

## 版本管理

| 概念 | 用途 |
|---|---|
| Git Commit | 记录一次可审查变更，普通内容和文档修改使用提交追踪 |
| Git Branch | 独立开发和审查，`main` 为发布入口 |
| Git Tag | 固定指向已验收的重要版本，现有 `baseline-2026-12-06` 保留原指向 |
| GitHub Release | 需要单独创建的发布记录，可关联 Tag，是否已发布以 GitHub 为准 |
| 软件包版本 | `package.json` 为 `0.0.1`。 普通内容或文档更新无需提升此版本 |
| 架构版本 | 标识架构演进。当前架构文档随 Git 提交演进。 |
| 技术维护手册版本 | 标识手册修订范围，仓库技术说明以文件和 Git 提交追溯，外部手册如单独编号则独立维护 |

重要稳定节点经授权再创建 Tag。对有语义化发布需求的软件版本可采用 `vMAJOR.MINOR.PATCH`。保留现有标签及历史记录，不追补未发生的正式发布。

## 专项变更记录

重大变更应记录：

- 修改背景与目标。
- 实现方案与涉及文件。
- 技术决策及原因。
- 影响范围与兼容性。
- 实际测试与部署结果。
- 已知限制及回滚方式。

## 回滚原则

- 使用 git log 和 git show 定位历史提交。
- 已发布的错误提交优先使用 git revert 撤销。
- 回滚前确认目标提交及依赖关系。
- 回滚后重新测试并验证部署。
- 不随意执行强制推送或 git reset --hard。

## 工程约束

- 不直接修改构建产物及依赖目录。
- 不直接修改服务器上的部署产物。
- 不擅自修改认证、安全及部署架构。
- 未经确认不得发布破坏性变更。
- AI 编程工具同样遵守上述规范。

## 日常质量检查

在 macOS 或 Linux 使用项目指定的 Node.js 24。首次使用或锁文件改变后执行 `npm ci`，按需运行以下命令。

| 命令 | 作用 |
|---|---|
| `npm run dev` | 开发服务器，国内路径用 `DEPLOY_TARGET=cn npm run dev` |
| `npm run check` | `astro check` 同步类型并检查 .astro 模板，`tsc --noEmit` 检查 TypeScript |
| `npm run build:both` | 先国际版，后国内版，任一失败即停 |
| `npm run preview`、`npm run preview:cn` | 按当前目标或指定国内版先构建再预览。国际版需取消终端遗留的 DEPLOY_TARGET=cn |
| `npm run verify` | 运行检查、测试和两端构建。两套产物分别核对首页和 About 的往返、跨站入口、邮件、标题、图标及 canonical。 |

[质量工作流](../.github/workflows/quality.yml) 在拉取请求或手动选择时执行，只读仓库，不使用发布密钥。国内发布仍由独立工作流控制。构建体积是磁盘字节数，不代表网络耗时或首屏传输量。
