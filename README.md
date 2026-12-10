# 日常 · Next.js

保留原有 Daily 单页外观和演示内容，使用 Next.js App Router、TypeScript 与原生 CSS。日期按浏览器本地时区显示，天气、待办和习惯为静态演示数据。

## 本地运行

使用 Node.js 22.18 或更高版本与 npm。

```sh
npm ci
npm run dev
```

打开 http://localhost:3000。

## 检查与生产运行

```sh
npm test
npm run typecheck
npm run build
npm start
```

`src/app/page.tsx` 是页面入口，`src/app/globals.css` 保存页面样式，`src/app/daily-effects.tsx` 负责浏览器日期与滚动显现。
