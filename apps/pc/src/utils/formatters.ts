export function money(value: number) {
	return new Intl.NumberFormat('zh-CN', {
		style: 'currency',
		currency: 'CNY',
		maximumFractionDigits: 0,
	}).format(value)
}

export function percent(value: number) {
	return `${Math.round(value * 100)}%`
}

export function compact(value: number) {
	return new Intl.NumberFormat('zh-CN', {
		notation: 'compact',
		maximumFractionDigits: 1,
	}).format(value)
}
