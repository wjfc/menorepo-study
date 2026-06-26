import { get } from './request'
import type { BackendMenu, UserPermissionData } from '@/router/types'

export function getUserPermissionData() {
	return get<UserPermissionData>('/menu')
}

export async function getUserMenus(): Promise<BackendMenu[]> {
	const data = await getUserPermissionData()
	return data.menus
}

export async function getUserPermissions(): Promise<string[]> {
	const data = await getUserPermissionData()
	return data.permissions
}
