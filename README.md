# rush-all.github.io

曾纪平的个人主页与作品集：https://rush-all.github.io/

## 内容

- `index.html` —— 简历主页（单页，锚点导航）
- `assets/site.css` —— 全站样式，light / dark 双主题 + 打印样式
- `assets/site.js` —— 主题切换（记忆到 localStorage、跟随系统）、导航滚动高亮
- `resume.pdf` —— PDF 版简历（与页面内容一致）
- `hex-diff/` —— 在线作品：HEX 文件比较工具（Vanilla JS，零依赖）

## 设计约定

- **零依赖**：没有框架、没有 CDN、没有构建步骤，`git push` 即发布
- **双主题**：默认跟随系统 `prefers-color-scheme`，手动切换后写入 `localStorage`
- **等宽字体做骨架**：章节标题 `#`、日期、技术栈、标签统一用 mono，正文用系统无衬线，保证中文可读性
- **可打印**：`@media print` 强制浅色、隐藏导航与按钮、条目避免跨页，浏览器「打印 → 存为 PDF」即得干净简历
- **可访问**：语义化标签、skip link、键盘焦点环、`prefers-reduced-motion` 降级

## 本地预览

```bash
python -m http.server 8000
# 打开 http://localhost:8000
```

## 修改内容

文案直接改 `index.html`，配色改 `assets/site.css` 顶部的 `:root` / `[data-theme]` 变量表。

> 注意：`hex-diff/` 是独立子项目，使用 ES Module，必须通过 HTTP 访问（直接双击 html 会因 CORS 打不开）。
