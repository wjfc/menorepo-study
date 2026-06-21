import type { OperationSignal } from './types'

export const operationSignals: OperationSignal[] = Array.from({ length: 64 }, (_, index) => ({
	id: `OPS-${index + 1000}`,
	name: [
		'支付链路',
		'搜索召回',
		'订单同步',
		'权限中心',
		'报表任务',
		'消息队列',
		'库存扣减',
		'内容审核',
	][index % 8],
	owner: ['平台组', '增长组', '交易组', '数据组'][index % 4],
	status: index % 10 === 0 ? 'risk' : index % 6 === 0 ? 'planned' : 'active',
	score: 58 + ((index * 17) % 42),
}))

export const heatmapCells = Array.from({ length: 126 }, (_, index) => ({
	id: `cell-${index}`,
	label: `服务 ${index + 1}`,
	value: 24 + ((index * 29 + Math.floor(index / 3) * 7) % 76),
}))

export const activityItems = Array.from({ length: 14 }, (_, index) => ({
	id: `activity-${index}`,
	time: `${String(9 + Math.floor(index / 2)).padStart(2, '0')}:${index % 2 === 0 ? '15' : '45'}`,
	title: ['构建队列完成', '缓存命中率下降', '预渲染任务开始', '接口错误率回落'][index % 4],
	detail: `第 ${index + 1} 批模拟事件用于撑起组件渲染、列表 diff 和样式作用域体积。`,
}))
