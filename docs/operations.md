# 运维与回滚

## 本地开发

    npm ci
    npm run dev

## 构建验证

    npm run build
    DEPLOY_TARGET=cn npm run build
    git diff --check

## 部署检查

    gh run list --workflow deploy-cn.yml --limit 5

国际版部署结果通过 Cloudflare 控制台检查。

## 故障排查

- 检查最近一次 Git 提交。
- 检查构建及部署日志。
- 检查 BASE_URL 与资源路径。
- 检查实际部署版本。
- 检查浏览器缓存及系统外观设置。

## 版本回滚

使用 git log 和 git show 定位变更。
已发布的错误提交优先通过 git revert 撤销。
重新测试、发布并验证两个部署环境。

禁止直接修改服务器上的构建产物。
