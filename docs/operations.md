# Me 验收与问题定位

## 预览与验收

运行 `npm run verify` 后，按需先后使用 `npm run preview` 和 `npm run preview:cn`。国际预览前取消残留的 `DEPLOY_TARGET=cn`。两个命令都会重新构建，结束一个预览后再启动另一个。

1. 对照[路径表](architecture.md)从首页进入 About，再返回。检查两种图标文件和页面 HTML 中的规范链接。
2. 查看 Dev 与 Ours 的目标地址。国内单站预览只提供本站产物，其他站和门户链接应在集成环境验证。
3. 对照[视觉验收](design.md)检查两页。线上国内版另看页脚备案、链接和图标。

## 常见问题

| 现象 | 优先检查 |
|---|---|
| 国内点击 About 回到域名根目录 | 是否使用 `BASE_URL`，构建是否选中 `cn` |
| About 能打开但外链指向错误 | [链接数据](../src/pages/about.astro)中的目标判断和构建目录 |
| 两页图标或 canonical 同时错误 | [共享页面头](../src/components/PageHead.astro)与[构建配置](../astro.config.mjs) |
| 只有一页主题或页脚异常 | 对应布局和样式文件，再查页面内局部样式 |
| 仅一端没有更新 | 按相同提交分别查 Cloudflare Pages 和 GitHub Actions，确认是否被路径条件跳过 |

## 回滚

在本仓库运行 `gh run list --workflow deploy-cn.yml --limit 5` 查看国内任务。先定位出错提交和影响页面，优先 `git revert`，本地验证并获授权后重新发布。改名或删除文件要另核对国内旧路径，现有同步保留远端多余文件。不要在构建目录或线上直接补改。
