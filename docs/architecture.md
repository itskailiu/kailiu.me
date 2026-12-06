# 技术架构

## 项目定位

Me 是 Kai Liu 的个人主页，
用于展示个人介绍及关联网站入口。

## 技术栈

- Astro
- TypeScript
- HTML / CSS
- Node.js 24
- npm
- Git / GitHub

## 目录结构

- src/components/：页眉、页脚等公共组件
- src/layouts/：基础页面布局
- src/pages/：首页及 About 页面
- src/styles/：全局样式与主题变量
- public/：公开静态资源
- docs/：工程技术文档

## 架构原则

- 使用静态网站架构。
- 公共布局与页面内容分离。
- 统一维护全局设计变量。
- 国内外版本共用同一份源码。
- 使用 BASE_URL 适配不同部署路径。
- 不引入无实际需求的业务后端。
