明白了，你需要一份**系统性的、从零开始的 Vite 工程化面试准备清单**，而不只是零散的技巧。我来帮你把整个知识体系梳理成一条可执行的学习路径，你可以按这个顺序逐个击破。

---

## Vite 工程化面试准备路线图

### 第一阶段：基础原理（必须烂熟于心）

#### 1. 原生 ESM 机制

- 浏览器如何通过 `<script type="module">` 加载模块
- `import` 语句的路径解析规则（相对路径、绝对路径、裸导入）
- 浏览器请求瀑布流问题（为什么 Vite 在开发环境对每个文件单独发请求）

#### 2. Vite 核心工作流程

| 阶段       | 做什么                                         | 用什么工具           |
| ---------- | ---------------------------------------------- | -------------------- |
| 启动服务器 | 启动 Koa/Connect 服务，无需打包                | -                    |
| 依赖预构建 | 将 CommonJS/UMD 转为 ESM，合并碎片化模块       | esbuild              |
| 按需编译   | 拦截浏览器请求，实时编译 `.vue`/`.tsx`/`.scss` | 各种插件             |
| HMR        | 模块热替换，精确更新                           | WebSocket + 插件 API |

#### 3. 与 Webpack 的深度对比

- **启动速度**：Webpack 全量打包 vs Vite 按需编译
- **HMR 速度**：Webpack 重構 chunk vs Vite 单文件替换
- **生产构建**：Vite 生产用 Rollup，因为 esbuild 的 tree-shaking 和 chunk 分割不如 Rollup 成熟
- **生态丰富度**：Webpack loader/plugin 生态更久远，但 Vite 兼容 Rollup 插件

### 第二阶段：配置实战（能独立搭建项目）

#### 4. vite.config.ts 核心配置项

```typescript
// 你需要能逐行解释下面每个配置的作用
export default defineConfig({
	base: '/my-app/', // 部署子路径
	resolve: {
		alias: { '@': '/src' },
		extensions: ['.ts', '.vue', '.jsx'], // 省略后缀
	},
	server: {
		port: 3000,
		proxy: {
			// 解决跨域，转发请求
			'/api': { target: 'http://localhost:8080', changeOrigin: true },
		},
	},
	build: {
		rollupOptions: {
			output: {
				manualChunks: {
					// 手动代码分割
					vendor: ['vue', 'vue-router'],
					ui: ['element-plus'],
				},
			},
		},
		chunkSizeWarningLimit: 1000,
		sourcemap: process.env.NODE_ENV === 'development',
	},
	css: {
		preprocessorOptions: {
			scss: { additionalData: `@import "@/styles/variables.scss";` },
		},
	},
	optimizeDeps: {
		include: ['lodash-es', 'dayjs'], // 强制预构建
	},
})
```

#### 5. 环境变量管理

```
.env                # 所有环境通用
.env.development    # npm run dev 加载
.env.production     # npm run build 加载
.env.staging        # npm run build --mode staging
```

访问：`import.meta.env.VITE_APP_TITLE`

**注意**：只有 `VITE_` 开头的变量才会暴露给客户端。

### 第三阶段：性能优化（面试高频区）

#### 6. 开发环境优化

| 问题         | 解决方案                                      |
| ------------ | --------------------------------------------- |
| 依赖预构建慢 | 在 `optimizeDeps.include` 中预置大型依赖      |
| 源码请求过多 | 利用浏览器 HTTP/2 多路复用，或合并请求        |
| 页面加载慢   | 使用 `@vitejs/plugin-legacy` 兼容低版本浏览器 |

#### 7. 生产构建优化（完整清单）

```
1. 体积分析    → rollup-plugin-visualizer
2. 代码分割    → manualChunks 拆分 vendor、业务公共模块
3. 按需加载    → 路由懒加载、组件动态 import
4. 压缩        → esbuild 压缩（比 terser 快）
5. gzip/brotli → vite-plugin-compression
6. CDN 部署    → base 配置 + 资源上传
7. Tree Shaking → 确保 package.json 有 sideEffects: false
8. 图片压缩    → vite-plugin-imagemin
```

#### 8. 缓存策略

- **强缓存**：带 hash 的静态资源（如 `main.a1b2c3.js`）设置 `Cache-Control: max-age=31536000`
- **协商缓存**：`index.html` 设置 `Cache-Control: no-cache`

### 第四阶段：工程化生态（体现广度）

#### 9. 常用插件体系

| 插件                       | 用途                          |
| -------------------------- | ----------------------------- |
| `@vitejs/plugin-vue`       | Vue 3 SFC 支持                |
| `@vitejs/plugin-react`     | React 支持（含 Fast Refresh） |
| `@vitejs/plugin-vue-jsx`   | Vue JSX 支持                  |
| `vite-plugin-eslint`       | 代码检查                      |
| `vite-plugin-style-import` | UI 库按需引入                 |
| `vite-plugin-pwa`          | PWA 支持                      |
| `unplugin-auto-import`     | 自动导入 API                  |
| `unplugin-vue-components`  | 组件自动注册                  |

#### 10. 代码规范工程化

```
ESLint   → 代码质量检查
Prettier → 代码格式化
Husky    → Git hooks 触发检查
lint-staged → 只检查暂存区文件
Commitlint → 规范 commit message
```

你需要能说出这套流程的完整串联方式。

#### 11. TypeScript 集成

- `tsconfig.json` 中的 `types`、`paths` 配置
- `vite-plugin-dts` 生成 `.d.ts` 类型声明文件
- 库模式构建：`build.lib` 配置

#### 12. 单元测试

- Vitest（与 Vite 同源，极速）
- 对比 Jest 的优势：无需额外配置，共享 Vite 配置

### 第五阶段：源码原理（拉开差距的关键）

#### 13. 依赖预构建的详细过程

1. 启动时扫描 `node_modules` 中的依赖
2. 判断是否为 ESM 模块（检查 package.json 的 type 和 exports）
3. 用 esbuild 将非 ESM 模块打包成 ESM
4. 缓存在 `node_modules/.vite/deps` 中
5. 根据 `package-lock.json` 的 hash 判断是否重新预构建

#### 14. 模块解析链路

```
浏览器请求 /src/App.vue
  → Vite devServer 拦截
  → 匹配 plugin 的 resolveId 钩子
  → 读取文件内容
  → 匹配 plugin 的 load 钩子
  → 匹配 plugin 的 transform 钩子（编译 .vue → .js）
  → 返回编译后的 ESM 代码给浏览器
```

#### 15. HMR 底层流程

```
1. 文件修改触发 watcher
2. 编译变更模块
3. 通过 WebSocket 发送更新通知（包含模块 ID）
4. 浏览器端 HMR runtime 接收通知
5. 通过 import 动态拉取新模块
6. 执行 accept 回调更新页面
```

### 第六阶段：问题排查与工程能力（加分项）

#### 16. 常见报错与解决

| 报错                 | 原因                         | 解决方案                                   |
| -------------------- | ---------------------------- | ------------------------------------------ |
| `Cannot find module` | 依赖未安装或路径错误         | 检查 alias 和 dependencies                 |
| `Out of memory`      | 项目过大，内存不足           | 增加 Node 内存 `--max-old-space-size=4096` |
| `CORS error`         | 代理配置错误                 | 配置 server.proxy                          |
| `HMR not working`    | 插件不支持或路径大小写不一致 | 统一路径大小写，检查插件文档               |

#### 17. CI/CD 集成

- 在 GitHub Actions/GitLab CI 中运行 `vite build`
- 构建产物如何部署到 OSS/S3
- 环境变量注入（非 `.env` 文件，而是通过 CI 的 `process.env`）

### 第七阶段：项目经验包装（面试话术）

准备一个你实际用 Vite 重构项目的案例，按下面结构讲：

> **背景**：项目从 Webpack 迁移到 Vite
> **问题**：原有项目启动需要 35 秒，HMR 更新 2-3 秒
> **方案**：替换构建工具为 Vite，重构 alias 和 env 配置，迁移 webpack loader 到对应 vite 插件
> **结果**：启动时间降至 2 秒，HMR 近实时，开发体验大幅提升
> **踩坑**：遇到 `require` 不兼容问题，通过 `@rollup/plugin-commonjs` 解决

### 学习检查清单

你确保自己能回答以下问题，就算准备好了：

- [ ] 为什么 Vite 开发环境快但生产环境用 Rollup？
- [ ] 依赖预构建的原理是什么？什么时候需要 `optimizeDeps.include`？
- [ ] 如何配置多环境变量？`import.meta.env` 如何工作？
- [ ] 生产构建如何做代码分割？`manualChunks` 怎么配？
- [ ] 如何处理 legacy 浏览器兼容？
- [ ] HMR 的底层通信机制是怎样的？
- [ ] 如何在 Vite 中写一个自定义插件？
- [ ] Vite 如何处理 CSS/SCSS 等静态资源？
- [ ] 迁移一个大型 Webpack 项目到 Vite 可能遇到哪些坑？
- [ ] 线上构建报错 `JavaScript heap out of memory` 如何排查？

---

按这个清单逐个击破，面试时从原理到实战都能娓娓道来。如果有某个模块你想深挖，告诉我，我帮你展开细讲。
