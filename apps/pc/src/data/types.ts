export type ProductStatus = 'active' | 'risk' | 'planned'

export interface ProductRecord {
	id: string
	name: string
	category: string
	owner: string
	region: string
	price: number
	stock: number
	score: number
	status: ProductStatus
	tags: string[]
}

export interface SalesPoint {
	month: string
	channel: string
	revenue: number
	cost: number
	users: number
	conversion: number
}

export interface OperationSignal {
	id: string
	name: string
	owner: string
	status: ProductStatus
	score: number
}
