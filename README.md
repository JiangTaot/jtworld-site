# 江涛 · 江中客｜个人博客（jtworld-site）

基于 **Astro 5 + Tailwind CSS v4** 构建的极简宣纸水墨风个人网站与博客，用于替代原 Halo 博客并部署至腾讯云（`https://blog.jtworld.cn`）。

## 特性

- **宣纸水墨美学**：默认浅色宣纸主题（`#faf8f4`）+ 可选暗墨主题（`#141514`），全屏 1920×1080 水墨山水首屏、楷体竖排题诗与 SVG 朱红竖印、紫微命盘古文警句随机/点击切换。
- **零冗余静态输出**：纯静态 HTML + 极少量原生脚本，秒级加载，免数据库与容器运维。
- **Markdown / MDX 写作**：文章位于 `src/content/blog/`，支持标签筛选、阅读时长估算、代码高亮与自动 Sitemap。
- **项目与 GitHub 同步**：`scripts/sync-github.mjs` 一键同步 GitHub 公开仓库元数据。

## 常用命令

```bash
# 本地开发预览 (http://127.0.0.1:4321)
npm run dev

# 同步 GitHub 仓库数据
npm run sync:github

# 生产构建 (输出至 dist/)
npm run build

# 一键构建并部署到腾讯云
python scripts/deploy.py
```

## 替换微信二维码

将真实微信二维码图片放到 `public/images/wechat-qr.png`，重新构建部署即可自动替换占位卡片。
