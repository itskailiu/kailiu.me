# Me 视觉与响应式

首页突出姓名和 About 入口，About 提供个人介绍和两个站点入口。两页沿用系统字体与深浅外观，各自维护样式。换主题不需要客户端开关。

| 页面 | 主要样式 | 布局关注点 |
|---|---|---|
| [首页](../src/pages/index.astro) | [home-global.css](../src/styles/home-global.css) 和页面局部样式 | 外层最大 1120px，760px 及以下缩小边距。检查小屏高度、姓名换行和页脚位置 |
| [About](../src/pages/about.astro) | [global.css](../src/styles/global.css) 和页面局部样式 | 容器最大 68rem。导航按可用宽度自动换列，最小列宽取 15.5rem 与可用宽度中较小值 |

背景浅色为 `#ffffff`，深色为 `#101012`。修改背景时同步核对 [PageHead](../src/components/PageHead.astro) 的两条 `theme-color`。首页和 About 的颜色变量分别定义，改动其中一套不会自动更新另一套。

## 视觉验收

- 先看国际版，再看国内前缀。检查首页问候与 About 的 02、03 卡片，横屏、窄屏和放大文字后没有遮挡。
- 用 Tab 逐项检查焦点和 Enter 跳转。About 的两个站点在新标签打开。核对邮件、返回首页以及国内 About 页脚的门户链接。
- 切换深浅外观、减少动态效果，检查首页入场动画和 About 悬停位移。使用触屏时，无需依赖悬停才能识别链接。
- [自动化测试](development.md)核对导航及元数据。可读性、焦点显示与国内上线后的备案栏需在浏览器查看。
