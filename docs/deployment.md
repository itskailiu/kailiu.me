# 部署说明

[astro.config.mjs](../astro.config.mjs) 静态构建，按 `DEPLOY_TARGET === 'cn'` 选择站点地址、`base` 和 `outDir`。`BASE_URL` 由 Astro 从 `base` 派生，供布局和导航取用。配置和 lockfile 以 Git 为准。

| 构建 | 本地命令 | 输出 | 部署入口 |
|---|---|---|---|
| 国际 | `npm run build` | `dist/` | `https://kailiu.me/` |
| 国内 | `DEPLOY_TARGET=cn npm run build` | `dist-cn/` | `https://itskai.cn/me/` |

`.node-version` 与国内 CI 选择 Node.js 24，`package.json` 的最低版本声明为 `>=22.12.0`。Astro 声明 `^7.3.8`，`package-lock.json` 锁定 `7.4.14`；该 Astro 包要求 Node.js `>=22.23.4`，高于项目声明下限。当前本地和国内 CI 使用 Node.js 24。用 `npm ci` 安装锁定依赖。

## 国际部署

2026-12-06 在 Cloudflare 控制台核对，Pages 项目 `me` 连接本项目 GitHub 仓库，生产分支 `main` 自动部署，命令 `npm run build`，输出 `dist`，绑定 `kailiu.me`，当时生产页面记录为 `9aca62b`。当前仓库无 Pages 配置或国际发布工作流。构建机器实际 Node.js 版本仍需查对应构建日志。历史状态见[交接记录](archive/2026-10-15-project-handoff.md)。

## 国内部署

[deploy-cn.yml](../.github/workflows/deploy-cn.yml) 响应推送 `main` 或人工触发，部署 Job 只在 `refs/heads/main` 执行，使用 Ubuntu 24.04、Node.js 24、`npm ci` 和国内构建命令。工作流检查入口、About 和两种 favicon，然后用 `rsync -rtv` 经 SSH 同步 `dist-cn/` 到远端部署账户的 `./`。

主机、用户、部署密钥与已知主机公钥来自四个 `ECS_*` Secrets。工作流限制临时凭证文件权限，严格校验 SSH 主机身份，退出时清理。Nginx 挂载和绝对路径、账户权限以及国内预览和备案状态需单独核验。

Mac 本地管理源码，GitHub 保存已推送源码，Cloudflare 和 ECS 各自服务静态产物。两端共享源码，canonical、导航、资源前缀等随目标环境变化。推送经授权的 `main` 后由已有平台工作流执行，常规发布检查见[运维与回滚](operations.md)。
