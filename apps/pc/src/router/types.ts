export interface BackendMenu {
	id: number
	parentId: number
	path: string
	name: string
	title: string
	icon?: string
	permission: string
	sort: number
	hidden: boolean | number
	children?: BackendMenu[]
}
