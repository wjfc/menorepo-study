const weights = Array.from(
	{ length: 160 },
	(_, index) => Math.sin(index / 7) * Math.cos(index / 13) + index / 250,
)

export function simulatePricing(seed: number) {
	return weights.reduce((sum, weight, index) => {
		const volatility = Math.abs(Math.sin(seed + index) * 0.17)
		return sum + weight * volatility * ((index % 9) + 1)
	}, seed * 1.08)
}

export function createPricingMatrix(rows = 28) {
	return Array.from({ length: rows }, (_, index) => ({
		plan: `方案 ${index + 1}`,
		base: Math.round(simulatePricing(index + 10) * 100),
		discount: Math.round((0.74 + (index % 9) * 0.025) * 100),
		confidence: Math.round(68 + ((index * 11) % 31)),
	}))
}
