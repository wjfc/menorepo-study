export const complianceRules = Array.from({ length: 120 }, (_, index) => ({
	id: `RULE-${String(index + 1).padStart(3, '0')}`,
	scope: ['构建', '依赖', '样式', '资源', '缓存', '监控'][index % 6],
	severity: ['low', 'medium', 'high'][index % 3],
	description: `规则 ${index + 1} 用于模拟企业后台中常见的配置校验和策略文本。`,
}))

export function countHighRiskRules() {
	return complianceRules.filter((rule) => rule.severity === 'high').length
}
