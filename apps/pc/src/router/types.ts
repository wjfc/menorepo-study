export interface BackendMenu {
	id: number
	parentId: number
	path: string
	name: string
	title: string
	icon?: string
	permission: string
	sort: number
	hidden: boolean
	children?: BackendMenu[]
}

export interface UserPermissionData {
	permissions: string[]
	menus: BackendMenu[]
}

export interface ApiResponse<T> {
	code: number
	message: string
	data: T
}
