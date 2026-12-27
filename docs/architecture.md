# 技术架构

Me 提供个人介绍和关联网站入口。两条实际页面路由为首页与 About，构建为静态 HTML。技术项目与生活档案分别维护在 Dev 和 Ours。

| 源码 | 职责 |
|---|---|
| [src/pages/index.astro](../src/pages/index.astro) | 问候、姓名及 About 入口 |
| [src/pages/about.astro](../src/pages/about.astro) | 个人简介、Dev 和 Ours 入口、返回首页 |
| [HomeLayout](../src/layouts/HomeLayout.astro) | 首页使用 HomeHeader、HomeFooter 与 [home-global.css](../src/styles/home-global.css)，页脚包含年份和邮件链接 |
| [src/layouts/BaseLayout.astro](../src/layouts/BaseLayout.astro) | About 的 CSS、页眉页脚 |
| [PageHead](../src/components/PageHead.astro) | 首页与 About 共用的 canonical、OG/Twitter 元数据、favicon 和主题色 |
| [src/components](../src/components) | 页眉标识返回首页，两个页脚均含年份和邮件，国内 About 页脚另有门户返回链接 |
| [src/styles/global.css](../src/styles/global.css) | 系统配色变量、字体、容器及基础样式 |
| [public](../public) | 原样复制的 SVG/ICO 图标，布局显式引用 SVG |

Astro 通过 `src/pages` 生成路由，页面组件及局部样式在构建中编译。当前交互由 HTML 链接和 CSS 驱动。国内导航根据 `import.meta.env.BASE_URL` 生成首页、About 和图标路径，About 关联站从国际域名切换为同域的 `/dev/` 和 `/ours/`。构建环境、依赖及输出详见[部署说明](deployment.md)。

历史见 `be74c8e` 的 Astro 初始化、`66e49de` 的旧 HTML 清理、`c5da5ea` 的双环境配置及 `8901802` 的主题适配。
