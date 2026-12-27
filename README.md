# kailiu.me · 个人主页

Kai Liu 的个人网站。首页提供简短介绍，About 介绍本人并连接开发者网站与生活档案。

| 页面 | 国际主站 | 国内版 |
|---|---|---|
| 首页 | [kailiu.me](https://kailiu.me/) | [itskai.cn/me/](https://itskai.cn/me/) |
| About | [个人介绍](https://kailiu.me/about/) | [个人介绍](https://itskai.cn/me/about/) |

两端共用本仓库的一份源码。先开发和验收国际主站，再核对国内版的路径、链接和资源。国际版由 Cloudflare Pages 托管，国内版由本仓库独立构建并部署。

## 本地开发

在仓库根目录使用 Node.js 24 和 npm。首次安装或锁文件变化后运行 `npm ci`。

```bash
npm ci
npm run dev
```

默认访问 [本地首页](http://localhost:4321/) 和 [About](http://localhost:4321/about/)，端口以终端输出为准。停止开发服务器后运行 `npm run verify` 检查类型、测试及两端产物。`npm run preview:cn` 重新构建国内版，在预览地址的 `/me/` 下查看。

## 从哪里改\n\n[首页](src/pages/index.astro)和 [About](src/pages/about.astro) 各自使用布局。改两页共用的标题输出、canonical、图标或主题色时查看 [PageHead](src/components/PageHead.astro)。

[文档索引](docs/README.md) · [开发和测试](docs/development.md) · [部署](docs/deployment.md) · [更新记录](CHANGELOG.md)
