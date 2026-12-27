# 个人主页的页面与模块

Me 是独立的 Astro 静态站。首页和 About 共用生成页面头部元数据的组件，各自保留页面布局。浏览器通过普通链接和 CSS 完成交互。

| 修改目标 | 源码入口 | 关联文件 |
|---|---|---|
| 问候语、姓名、About 按钮 | [首页](../src/pages/index.astro) | [HomeLayout](../src/layouts/HomeLayout.astro)、[首页样式](../src/styles/home-global.css) |
| 个人介绍、Dev 与 Ours 卡片 | [About](../src/pages/about.astro) | [BaseLayout](../src/layouts/BaseLayout.astro)、[About 样式](../src/styles/global.css) |
| 标题、描述、canonical、Open Graph、Twitter、图标和主题色 | [PageHead](../src/components/PageHead.astro) | 页面传入标题和描述，构建配置提供站点地址 |
| 标识、邮件、年份和返回门户入口 | [首页页眉](../src/components/HomeHeader.astro)、[首页页脚](../src/components/HomeFooter.astro) | [About 页眉](../src/components/Header.astro)、[About 页脚](../src/components/Footer.astro) |
| 静态图标 | [public](../public) | 两端均保留 SVG 和 ICO，页面引用带前缀的 SVG |

## 两套路径

| 位置 | 国际 | 国内 |
|---|---|---|
| 首页与 About | `/`、`/about/` | `/me/`、`/me/about/` |
| About 中的 Dev 与 Ours | [kailiu.dev](https://kailiu.dev/)、[ours.page](https://ours.page/) | `/dev/`、`/ours/` |
| About 返回首页 | `/` | `/me/` |
| About 页脚额外入口 | 无 | `/` 返回国内门户 |
| 图标 | `/favicon.svg` | `/me/favicon.svg` |

站内链接从 `import.meta.env.BASE_URL` 派生，跨站链接根据目标选择。`PageHead` 结合 `Astro.site` 与 `Astro.url.pathname` 生成该目标的规范链接。页脚年份在构建时生成。改动导航时一起核对[导航测试](../tests/navigation.test.mjs)。
