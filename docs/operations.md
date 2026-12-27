# 运维与回滚

## 本地开发

    npm ci
    npm run dev

## 构建验证

    npm run verify
    npm run preview:cn -- --host 127.0.0.1
    git diff --check

国内预览从对应的带前缀路径进入。Astro 预览用于校验构建及导航，线上身份认证、域名和入口设置按对应平台验证。

## 部署检查

常规发布由现有流水线完成，首先在平台核对提交和任务状态。若国内构建或同步失败，再核对工作流具体步骤、部署账户目录及 Nginx 路径配置。

    gh run list --workflow deploy-cn.yml --limit 5

国际版部署结果通过 Cloudflare 控制台检查。

## 故障排查

- 检查最近一次 Git 提交。
- 检查构建及部署日志。
- 检查 BASE_URL 与资源路径。
- 检查实际部署版本。工作流的 rsync 无 `--delete`，删除或更换路由和资源后需核对远端旧文件。
- 检查浏览器缓存及系统外观设置。

## 仓库与依赖

已忽略 `.env`、`.env.*`、`.dev.vars*` 和 `.wrangler/`，`.env.example` 仅保存占位示例。 构建目录及 `node_modules/` 已忽略。部署凭证由工作流的 Secrets 注入，VCS 忽略规则仅约束未跟踪文件。依赖以 lockfile 安装，发版需要依赖安全结论时查询可访问的公告或 npm registry。

## 版本回滚

使用 git log 和 git show 定位变更。
已发布的错误提交优先通过 git revert 撤销。
重新测试、发布并验证两个部署环境。

禁止直接修改服务器上的构建产物。

## 路径变更

对照变更前后的国内构建目录，检查改名或删除的页面、图片和带散列的资源。用 `git diff --name-status --diff-filter=DR main...HEAD` 辅助核对已提交的源码变化。现有同步保留远端多余文件，逐条确定旧链接应保留、重定向或下线。不要根据本地列表直接清空远端。
