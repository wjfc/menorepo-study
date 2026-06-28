import { get } from '@/utils/request/index'
import type { UserPermissionData } from '@/router/types'

export function getUserPermissionData() {
	return get<UserPermissionData>('/menu')
}
