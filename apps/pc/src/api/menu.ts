import { del, get, post, put } from '@/utils/request/index'
import type { BackendMenu } from '@/router/types'

export interface MenuPayload {
	parentId?: number
	path: string
	name: string
	title: string
	icon?: string
	permission?: string
	sort?: number
	hidden?: number
}

export type MenuItem = Omit<BackendMenu, 'hidden' | 'children'> & {
	hidden: number
	children?: MenuItem[]
}

export function getMenuList() {
	return get<MenuItem[]>('/menus')
}

export function createMenu(data: MenuPayload) {
	return post<MenuItem, MenuPayload>('/menus', data)
}

export function updateMenu(id: number, data: MenuPayload) {
	return put<MenuItem, MenuPayload>(`/menus/${id}`, data)
}

export function deleteMenu(id: number) {
	return del<void>(`/menus/${id}`)
}
