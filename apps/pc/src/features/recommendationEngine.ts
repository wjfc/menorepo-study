const dictionaries = [
	'构建缓存 命中 预构建 依赖 图标 组件 样式 chunk sourcemap',
	'商品 销售 渠道 转化 库存 风险 运营 报表 用户 增长',
	'懒加载 动态导入 路由拆包 资源压缩 tree shaking vendor manualChunks',
]

export function createRecommendationDigest(count = 12) {
	const tokens = dictionaries.join(' ').split(' ')

	return Array.from({ length: count }, (_, index) => {
		const score = tokens.reduce(
			(sum, token, tokenIndex) => sum + token.length * ((index + tokenIndex) % 7),
			0,
		)
		return `#${index + 1} ${tokens[index % tokens.length]} score=${score}`
	})
}

export function runSimilarityExperiment(rounds = 1200) {
	let checksum = 0
	for (let i = 0; i < rounds; i += 1) {
		checksum += Math.sqrt(i * 13 + 7) * Math.sin(i / 11)
	}
	return Number(checksum.toFixed(4))
}
