import type { ProductRecord } from './types'

const categories = ['协作套件', '数据服务', '安全工具', '增长平台', '内容系统', '自动化流程']
const owners = ['林岚', '周予', '许诺', '何川', '陈青', '李牧', '王序', '赵禾']
const regions = ['华东', '华南', '华北', '西南', '海外', '华中']
const tagPool = ['SaaS', 'B2B', '高毛利', '长周期', '移动端', '私有化', 'API', 'AI']

export const productCatalog: ProductRecord[] = Array.from({ length: 420 }, (_, index) => {
	const category = categories[index % categories.length]
	const status = index % 11 === 0 ? 'risk' : index % 7 === 0 ? 'planned' : 'active'

	return {
		id: `SKU-${String(index + 1).padStart(4, '0')}`,
		name: `${category} ${index + 1}`,
		category,
		owner: owners[index % owners.length],
		region: regions[index % regions.length],
		price: 129 + ((index * 37) % 9800),
		stock: 24 + ((index * 19) % 860),
		score: 52 + ((index * 13) % 48),
		status,
		tags: [
			tagPool[index % tagPool.length],
			tagPool[(index + 3) % tagPool.length],
			tagPool[(index + 5) % tagPool.length],
		],
	}
})

export const categorySummary = categories.map((category) => {
	const rows = productCatalog.filter((item) => item.category === category)
	const stock = rows.reduce((sum, item) => sum + item.stock, 0)
	const revenue = rows.reduce((sum, item) => sum + item.stock * item.price, 0)

	return {
		category,
		count: rows.length,
		stock,
		revenue,
		health: Math.round(rows.reduce((sum, item) => sum + item.score, 0) / rows.length),
	}
})
