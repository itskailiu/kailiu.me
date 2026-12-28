# Me 开发与测试

## 准备环境

在仓库根目录使用 macOS 或 Linux 的 shell，按 [.node-version](../.node-version) 选择 Node.js 24。使用 fnm 时可执行 `fnm use 24`。先检查 `git status -sb`，保留已有改动。首次安装或锁文件变化后执行 `npm ci`，包含开发依赖。

## 日常质量检查

| 命令 | 用途 |
|---|---|
| `npm run dev` | 开发国际版。终端若留有 `DEPLOY_TARGET=cn`，先执行 `unset DEPLOY_TARGET` |
| `DEPLOY_TARGET=cn npm run dev` | 在 `/me/` 前缀开发国内版 |
| `npm run check` | `astro check` 检查模板，`tsc --noEmit` 检查 TypeScript |
| `npm test` | 先构建两端，再运行 [navigation.test.mjs](../tests/navigation.test.mjs) |
| `npm run build:both` | 显式指定国际目标，成功后构建国内目标 |
| `npm run verify` | 依次执行 check 和 test，包含两份构建 |
| `npm run preview`、`npm run preview:cn` | 分别按当前目标、国内目标重新构建并启动预览。根据终端提示打开相应前缀 |

[导航测试](../tests/navigation.test.mjs)逐一读取两套产物。检查首页到 About、返回首页、跨站及邮件链接、两种图标、canonical、单个一级标题和两种主题色媒体条件。页面体积为构建后 HTML 的字节数。

检查文案时另看实际标题、描述和分享元数据。修改视觉时按[设计验收](design.md)检查键盘、动画和断行。

## 提交与验证

1. 从核对过的 `main` 建短期分支，如 `feature/`、`fix/`、`refactor/`、`docs/` 或 `chore/`，合并验收后及时清理已合并分支，使本地与远端保持单主线 `main`。先验国际版，再按同样场景检查国内版。
2. 按改动更新专题文档和[变更记录](../CHANGELOG.md)，核对 `git diff --check`、`git status -sb` 和 `git diff --cached`。精确暂存，提交采用 `type: description`。
3. 只把源码和必要配置纳入提交。`dist/`、`dist-cn/` 和 `node_modules/` 由命令生成。仓库当前无 `.env.example`（若未来新增仅放占位值）。日常文档修改无需更新包版本或重打已有标签。
4. [质量工作流](../.github/workflows/quality.yml)由拉取请求或手动触发，执行 `npm ci` 和 `npm run verify`。直接推送主线时不能依赖它代跑完整检查。经授权后再合并或发布，分别核对[两端结果](deployment.md)。
