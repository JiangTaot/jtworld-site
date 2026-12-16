---
title: "为什么我用 Astro 静态站替代了 Halo 博客"
description: "从 Docker + PostgreSQL 的重型博客架构，迁移到 Astro + Tailwind v4 纯静态站点的思考与腾讯云轻量部署实践。"
pubDate: 2026-12-16
tags: ["Astro", "运维", "博客架构"]
readingTime: "4 分钟"
---

之前我的博客运行在腾讯云的 Docker 容器里（Halo + PostgreSQL 16）。虽然 Halo 的后台管理体验很完整，但在实际个人使用中，我逐渐发现几个痛点：

1. **资源常驻开销**：哪怕一天只有零星访问，Java 应用容器 + Postgres 数据库也会持续占用几百 MB 到 1 GB 以上的内存。
2. **写作链路不够顺手**：习惯了本地 Markdown 和 AI 辅助整理文档后，再复制粘贴到网页富文本编辑器显得多余。
3. **定制自由度受限**：想在首页放一个自定义 Canvas 项目星图或 WebGL 星空背景，传统博客主题改起来很束手束脚。

## 为什么选择 Astro？

Astro 的 **Islands Architecture（岛屿架构）** 非常契合个人博客与作品集：

- **默认 0 KB JS**：文章页、导航、时间线全部编译为纯 HTML + CSS，秒开且 SEO 友好。
- **按需水合**：只在首屏星图（`client:load`）、深空背景（`client:idle`）和经历轨道（`client:visible`）三个局部区域加载交互脚本。
- **纯静态托管**：`npm run build` 产出的 `dist/` 直接丢给腾讯云的 Nginx 托管，**零后台进程、零数据库维护、零安全补丁焦虑**。

## 新的写作与发布流

现在写一篇新博客只需要三步：

```bash
# 1. 在 src/content/blog/ 新建一个 .md 文件
# 2. 本地实时预览
npm run dev
# 3. 构建并同步到腾讯云 Nginx 静态目录
npm run build
```

少即是多。把服务器内存留给更有意思的 AI 服务与实验项目，博客回归最纯粹的文本与速度。
