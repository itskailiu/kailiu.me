# Me 构建与部署

[Astro 配置](../astro.config.mjs)只在 `DEPLOY_TARGET=cn` 时启用国内目标。两端均由 Astro 生成静态文件。`base` 决定浏览器路径，`outDir` 决定本地目录。

| 目标 | 显式指定目标的构建命令 | 输出 | 浏览器入口 |
|---|---|---|---|
| 国际主站 | `DEPLOY_TARGET=intl npm run build` | `dist/` | [kailiu.me](https://kailiu.me/) |
| 国内版 | `npm run build:cn` | `dist-cn/` | [itskai.cn/me/](https://itskai.cn/me/) |

从 [package.json](../package.json) 和 [锁文件](../package-lock.json) 可查依赖。当前 Astro 声明为 `^7.3.8`，锁定 `7.4.14`。本地与国内 CI 使用 Node.js 24，运行 `npm ci` 安装。国际构建机版本以该次平台日志为准。

## 两条独立的发布路径

- **国际版**由 Cloudflare Pages 项目 `me` 连接本仓库 `main`，构建命令为 `npm run build`，输出目录 `dist`。Git 连接、域名与构建设置在平台维护。
- **国内版**由[本仓库工作流](../.github/workflows/deploy-cn.yml)在 Ubuntu 24.04 上安装依赖、构建国内目标、校验产物，再经严格主机校验的 SSH 和 `rsync -rtv` 同步 `dist-cn/` 内容。国内门户负责导航，网关统一添加备案信息。

国内工作流监听 `main` 推送，也可手动触发，部署任务限 `refs/heads/main`。仅涉及 `docs/**`、根目录 `*.md` 和 `.github/workflows/deploy-cn.yml` 的推送跳过国内部署。其他路径如测试文件和质量工作流不在此排除范围。Cloudflare 按平台设置独立判断。

## 国内任务的实际检查

工作流确认 `index.html`、`about/index.html`、`favicon.svg` 和 `favicon.ico` 均非空。链接、元数据和主题回归由 `npm run verify` 另行验证。

部署账户由 Actions Secrets 提供。同步目标为该账户的 `./`，无 `--delete`。删除或改名后需另查旧文件。公开文档只记录可公开的接口和操作，生产主机信息单独保管。

## 最近一次发布记录

功能基线 `3707c39`（2026-12-27）的 [Cloudflare Pages](https://github.com/itskailiu/kailiu.me/runs/160873486893) 和[国内发布](https://github.com/itskailiu/kailiu.me/actions/runs/52029833179) 均成功；后续 `main` 上的纯文档提交在 Cloudflare Pages 正常重构建通过、国内工作流按路径规则跳过。2026-12-28 在清理历史分支后的干净 `main` 基线上通过四仓 `verify-sites.sh` 联合回归（含 56 组跨站布局检查），公网 HTTPS 抽查国际与国内的首页及 About 均为 200。后续版本按[运维说明](operations.md)复查。
