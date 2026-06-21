import { categorySummary, productCatalog } from '@/data/products'
import { salesSeries } from '@/data/sales'

export function createDashboardMetrics() {
	const revenue = salesSeries.reduce((sum, item) => sum + item.revenue, 0)
	const cost = salesSeries.reduce((sum, item) => sum + item.cost, 0)
	const risks = productCatalog.filter((item) => item.status === 'risk').length

	return {
		revenue,
		margin: revenue - cost,
		risks,
		skus: productCatalog.length,
	}
}

export function createCategoryBars() {
	const max = Math.max(...categorySummary.map((item) => item.revenue))
	return categorySummary.map((item) => ({
		label: item.category,
		value: Math.round((item.revenue / max) * 100),
	}))
}

export function createReportSections() {
	return categorySummary.map((item) => ({
		title: item.category,
		text: `${item.category} 当前共有 ${item.count} 个产品，库存 ${item.stock}，健康度 ${item.health}。`,
	}))
}
