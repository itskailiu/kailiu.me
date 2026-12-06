# 部署说明

## 国际版

- 域名：kailiu.me
- 平台：Cloudflare Pages
- 构建命令：npm run build
- 输出目录：dist/
- 部署路径：/

## 国内版

- 访问路径：itskai.cn/me/
- 平台：阿里云 ECS / Nginx
- 构建命令：DEPLOY_TARGET=cn npm run build
- 输出目录：dist-cn/
- 部署工作流：.github/workflows/deploy-cn.yml

当前国内版仅用于授权内部预览。

## 自动部署

两个环境共用同一 GitHub 源码仓库。
推送 main 后由各自部署机制构建和发布。

国内部署使用独立账户、专用 SSH 密钥及
GitHub Actions Secrets。

不得在仓库中保存部署私钥或其他凭证。

## 发布检查

- 国际版构建成功。
- 国内版构建成功。
- 首页及 About 页面访问正常。
- 静态资源与导航路径正确。
- 深浅色模式正常切换。
- 两端实际部署结果符合预期。
