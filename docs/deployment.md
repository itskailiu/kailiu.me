# 部署说明

[astro.config.mjs](../astro.config.mjs) 静态构建，按 `DEPLOY_TARGET === 'cn'` 选择站点地址、`base` 和 `outDir`。`BASE_URL` 由 Astro 从 `base` 派生，供布局和导航取用。配置和 lockfile 以 Git 为准。

| 构建 | 本地命令 | 输出 | 部署入口 |
|---|---|---|---|
| 国际 | `npm run build` | `dist/` | `https://kailiu.me/` |
| 国内 | `DEPLOY_TARGET=cn npm run build` | `dist-cn/` | `https://itskai.cn/me/` |

`.node-version` 与国内 CI 选择 Node.js 24，`package.json` 的最低版本声明为 `>=22.23.4`。Astro 声明 `^7.3.8`，`package-lock.json` 锁定 `7.4.14`；该 Astro 包要求 Node.js `>=22.23.4`，与项目声明下限一致。当前本地和国内 CI 使用 Node.js 24。用 `npm ci` 安装锁定依赖。

## 国际部署

2026-12-12 在 Cloudflare 控制台核对，Pages 项目 `me` 连接本项目 GitHub 仓库，生产分支 `main` 自动部署，命令 `npm run build`，输出 `dist`，绑定 `kailiu.me`，当时生产页面记录为 `4f84bd2`。当前仓库无 Pages 配置或国际发布工作流。构建机器实际 Node.js 版本仍需查对应构建日志。历史状态见[交接记录](archive/2026-10-15-project-handoff.md)。

## 国内部署

[deploy-cn.yml](../.github/workflows/deploy-cn.yml) 响应推送 `main` 或人工触发，部署 Job 只在 `refs/heads/main` 执行，使用 Ubuntu 24.04、Node.js 24、`npm ci` 和国内构建命令。工作流检查入口、About 和两种 favicon，然后用 `rsync -rtv` 经 SSH 同步 `dist-cn/` 到远端部署账户的 `./`。

主机、用户、部署密钥与已知主机公钥来自四个 `ECS_*` Secrets。工作流限制临时凭证文件权限，严格校验 SSH 主机身份，退出时清理。

## 国内门户及核验范围

[门户架构记录](https://github.com/itskailiu/itskai.cn/blob/main/docs/architecture.md) 将 `/me/` 映射到 `/srv/itskai-preview/me`。门户与子站各自发布。国内 Nginx 按[上线记录](https://github.com/itskailiu/itskai.cn/blob/main/docs/changes/2026-12-08-production-launch.md) 使用 `sub_filter` 统一注入备案链接，站点源码无需重复添加。

2026-12-12 核对 `4f84bd2` 的 [国内发布记录](https://github.com/itskailiu/kailiu.me/actions/runs/47661970234) 为成功。国际与国内首页均可访问，国内首页显示“蒙ICP备2026014287号-1”并链接工信部。未直接核验 ECS 当前目录、账户限制和 Nginx 生效配置。

推送 GitHub `main` 后两端独立运行。国内发布按下文的路径规则跳过纯文档变更。按同一提交核对平台状态，见[运维与回滚](operations.md)。

## 2026-12-22 国内核验

[Actions 50847181776](https://github.com/itskailiu/kailiu.me/actions/runs/50847181776) 对应主分支 `ace888d`，执行成功。经生产机本地 HTTPS 检查，`/me/` 匿名返回 200。该检查不覆盖国际平台、浏览器交互或逐文件比对。

国内发布跳过仅涉及 `docs/**`、根目录 Markdown 和 `.github/workflows/deploy-cn.yml` 的推送。正文等 src 文件仍触发。工作流变更可在 main 手动验证，Cloudflare 单独按平台设置执行。
