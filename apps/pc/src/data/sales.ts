import type { SalesPoint } from './types'

const channels = ['官网', '渠道', '直播', '应用商店', '私域', '企业采购']
const months = Array.from(
	{ length: 24 },
	(_, index) => `202${4 + Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}`,
)

export const salesSeries: SalesPoint[] = months.flatMap((month, monthIndex) =>
	channels.map((channel, channelIndex) => {
		const seed = (monthIndex + 3) * (channelIndex + 5)
		const revenue = 86000 + seed * 5317 + ((seed * seed) % 19000)
		const cost = Math.round(revenue * (0.28 + (channelIndex % 4) * 0.035))

		return {
			month,
			channel,
			revenue,
			cost,
			users: 2100 + seed * 83,
			conversion: Number((0.042 + (seed % 12) / 1000).toFixed(3)),
		}
	}),
)

export const latestChannelBars = channels.map((channel) => {
	const rows = salesSeries.filter((item) => item.channel === channel).slice(-6)
	const value = Math.round(rows.reduce((sum, item) => sum + item.conversion * 100, 0) / rows.length)
	return { label: channel, value }
})

export const monthlyRevenue = months.map((month) => {
	const rows = salesSeries.filter((item) => item.month === month)
	return {
		label: month,
		value: Math.round(rows.reduce((sum, item) => sum + item.revenue, 0) / 10000),
	}
})
