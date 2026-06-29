import { get } from '@/utils/request/index'
import type { BackendMenu } from '@/router/types'

export function getUserPermissionData() {
	return get<BackendMenu[]>('/menus')
}
