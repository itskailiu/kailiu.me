# kailiu.me

Kai Liu 的个人网站。

基于 Astro 构建的静态网站，目前提供个人主页和 About 页面，后者通往 Dev 与 Ours。

## 技术栈

- Astro
- TypeScript
- HTML / CSS
- Node.js 24
- npm
- Cloudflare Pages / 阿里云 ECS

## 本地开发

```bash
fnm use 24
npm ci
npm run dev
```

本地访问：

http://localhost:4321

## 生产构建

```bash
npm run build
```

构建结果输出至 `dist/`。

## 项目结构

- `src/components/`：公共组件
- `src/layouts/`：页面布局
- `src/pages/`：网站页面
- `src/styles/`：全局样式
- `public/`：静态资源

## 两端构建

国际版输出至 `dist/`。国内版执行 `DEPLOY_TARGET=cn npm run build`，输出至 `dist-cn/`，部署前缀为 `/me/`。平台配置及证据范围见[部署说明](docs/deployment.md)。

## 工程文档

- [文档索引](docs/README.md)
- [技术架构](docs/architecture.md)
- [开发规范](docs/development.md)
- [部署说明](docs/deployment.md)
- [运维说明](docs/operations.md)
- [设计规范](docs/design.md)
