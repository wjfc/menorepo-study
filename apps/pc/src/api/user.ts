import { get } from './request'
import type { UserPermissionData } from '@/router/types'

export function getUserPermissionData() {
	return get<UserPermissionData>('/menu')
}
