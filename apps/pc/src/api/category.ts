import { get } from '@/utils/request/index'

interface Category {
	id: number
	name: string
}

export function getCategoryList() {
	return get<Category[]>('/categoryList', {
		repeatRequestStrategy: 'blockCurrent',
		retry: true,
		retryCount: 3,
		retryDelay: 1000,
	})
}
