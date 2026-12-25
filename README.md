# 我的博客

基于 Hexo + GitHub Pages 的个人博客，访问地址：<https://mrhuangyi.github.io/>

## 分支说明

| 分支 | 用途 |
| --- | --- |
| `mac` | 源码分支（Hexo 源文件、主题、配置） |
| `master` | GitHub Pages 发布分支，只存放 `public/` 构建产物 |

GitHub Pages 设置为 `Source = master 分支 / 根目录`，自定义域名留空，使用默认域名 `https://mrhuangyi.github.io/`。

> `mac` 与 `master` 没有共同历史，**不要** `git merge mac` 到 `master`；发布时把构建产物推送到 `master` 即可。

## 目录说明

- `source/_posts/`：文章源文件
- `themes/next/`：当前启用的主题（`themes/material-x/` 为未启用的备用主题，属于子模块）
- `_config.yml`：站点与部署配置（`url: https://mrhuangyi.github.io`）
- `public/`：本地构建输出目录

## 本地预览

```bash
npm install
npx hexo clean
npx hexo generate
npx hexo server
```

环境说明：当前本地为 Node v10.11.0，启动时 `hexo-math` 插件可能报加载错误，不影响生成与预览。

## 发布部署

推荐使用 `hexo deploy` 发布到 `master`：

1. 在 `mac` 分支提交并推送源码改动（作为备份）

```bash
git add <修改的文件>
git commit -m "更新文章"
git push origin mac
```

2. 生成并部署站点

```bash
npx hexo clean
npx hexo generate
npx hexo deploy
```

说明：

- `hexo deploy` 会把 `public/` 复制到 `.deploy_git/`，然后强制推送到 `master` 分支
- 推送到 `master` 后 GitHub Pages 会自动触发构建（约 1 分钟），构建完成后还有约 10 分钟的 CDN 缓存，强制刷新即可看到最新内容
- **不要在 GitHub 网页上直接修改 `master` 分支**，`hexo deploy` 会覆盖其提交历史
- 本机直连 GitHub 不稳定时需要走本地代理，在执行 `push` / `deploy` 命令前设置 `HTTPS_PROXY=http://127.0.0.1:7897`（按实际端口调整）

## 域名与 Pages 设置

- 仓库中不保留 `CNAME` 文件（根目录、`source/`、`public/` 都不放），使用 GitHub Pages 默认域名
- Pages 构建源：`master` 分支根目录；`Custom domain` 留空；`Enforce HTTPS` 开启
- 旧域名 `www.huangyiblog.com` 已过期并解绑；若浏览器访问新站仍跳转旧域名，是浏览器缓存了旧的 301 重定向，清理缓存或无痕窗口打开即可

## 常见问题

- **页面没有更新**：在仓库 Actions 中查看 `pages build and deployment` 是否构建成功（构建失败时线上会保持上一个成功版本），并清除浏览器缓存
- **推送失败**：检查网络代理设置；凭据由 macOS 钥匙串（`osxkeychain`）提供，不要把 GitHub token 写进 `_config.yml`
- **源码提交很乱**：仓库存在大量文件权限位变化（`100644 => 100755`），执行 `git config core.filemode false` 可忽略；`.DS_Store`、`node_modules/`、`.deploy_git/` 应避免提交


