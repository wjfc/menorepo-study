const paragraph = `Vite 优化练习需要同时观察开发期和构建期表现。开发期可以关注依赖预构建、冷启动、HMR 边界、SFC 编译和 CSS 注入；构建期可以关注 Rollup chunk、动态导入、第三方库体积、静态资源压缩、缓存命名和 sourcemap 成本。这个段落被重复放入若干报告中，目的是制造真实项目里常见的说明文本和配置文档体积。`

export const labArticles = Array.from({ length: 48 }, (_, index) => ({
	id: `article-${index + 1}`,
	title: `优化记录 ${index + 1}: ${['依赖预构建', '路由拆包', '资源压缩', '缓存策略', '构建分析', 'HMR 边界'][index % 6]}`,
	owner: ['前端平台', '体验工程', '业务中台', '增长研发'][index % 4],
	body: `${paragraph}\n\n${paragraph}\n\n${paragraph}\n\n当前章节编号 ${index + 1}，用于观察文本类模块进入 chunk 后的 gzip 和 brotli 压缩效果。`,
}))
