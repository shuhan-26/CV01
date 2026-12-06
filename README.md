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

## 部署到 GitHub Pages

仓库包含 GitHub Actions 部署工作流。将改动推送到 `main` 后会运行类型检查、测试和静态构建，并部署到 `shuhan-26.github.io/CV01`。首次部署前，在 GitHub 仓库 **Settings → Pages → Build and deployment** 中将来源设为 **GitHub Actions**。

工作流使用 `/CV01` 子路径构建；本地开发不设置该子路径。
