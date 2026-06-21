# Vite Optimization Lab

这个项目已经从极简 Vue 3 示例扩成了一个偏后台业务的优化练习场。当前状态保留了一些刻意不完美的点，方便你后续练习排查和优化。

## 可以观察的现象

1. `npm.cmd run build` 会生成多个路由 chunk，同时主入口 `index-*.js` 会超过 500 kB。
2. `/analytics` 和 `/operations` 是同步路由，会进入首屏依赖链。
3. `/catalog`、`/reports`、`/lab`、`/settings` 是懒加载路由，会生成独立 chunk。
4. `/lab` 页面里点击按钮会动态加载 `recommendationEngine` 和 `pricingEngine`。
5. `src/utils/iconRegistry.ts` 故意使用 `import * as IconSet from '@ant-design/icons-vue'`，适合练 tree shaking 和按需导入。
6. `src/data/products.ts`、`src/data/sales.ts`、`src/data/labArticles.ts` 提供了较多模拟数据，适合练数据拆分、异步加载和 mock 分层。

## 推荐练习路线

1. 先跑 `npm.cmd run build`，记录每个 chunk 的大小。
2. 把 `src/router/index.ts` 中的同步路由改成动态导入，对比主包变化。
3. 优化 `src/utils/iconRegistry.ts` 的全量图标导入，对比主包和 Lab 页面 chunk。
4. 给 `vite.config.js` 添加 `build.rolldownOptions.output.manualChunks`，尝试拆出 `vue`、`ant-design-vue`、icons 等 vendor chunk。
5. 给 `build` 开启或关闭 sourcemap，对比构建时间和产物体积。
6. 尝试把部分 mock 数据改为 JSON 静态资源或接口请求，观察首屏和路由 chunk 的变化。
7. 使用 `npm.cmd run build:debug` 查看 Vite/Rolldown 更详细的构建日志。

## 当前刻意保留的问题

- 主入口偏大。
- Ant Design Vue 组件和图标导入还有优化空间。
- 大量 mock 数据直接进入模块图。
- 部分页面数据计算在模块初始化阶段完成。
- 没有配置 chunk 策略、压缩策略或分析插件。
