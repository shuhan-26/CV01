# 郭姝涵｜编剧与故事策划

以 Next.js App Router、React 和严格 TypeScript 构建的静态作品集。主页串联创作路径、代表作品、开发中项目与合作入口；经历、作品、开发中、联系分别提供独立页面。

## 开发

```bash
npm ci
npm run dev
```

## 验证与静态导出

```bash
npm run typecheck
npm test
npm run build
```

`npm run build` 将静态页面导出到 `out/`。开发中项目仅在有现成项目图像时显示实图；其余项目使用明确标注的概念占位，不将占位图伪装成剧照。

主页包含滚动入场动效、阅读进度线、交互式创作时间轴和作品构成条。作品数依据页面收录统计；公开资料没有提供工时或精力比例，因此图表不会推算这类数值。开发项目档案只展示现有阶段与题材，阶段条不是完成百分比，未公开梗概保持保密。

## 部署到 GitHub Pages

仓库包含 GitHub Actions 部署工作流。将改动推送到 `main` 后会运行类型检查、测试和静态构建，并部署到 `shuhan-26.github.io/CV01`。首次部署前，在 GitHub 仓库 **Settings → Pages → Build and deployment** 中将来源设为 **GitHub Actions**。

工作流使用 `/CV01` 子路径构建；本地开发不设置该子路径。
