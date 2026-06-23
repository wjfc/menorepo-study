import type { ComputedRef, InjectionKey, Ref } from 'vue'

import type { PermissionMode, PermissionValue } from './types'

export type PermissionSource = string[] | Ref<string[]> | ComputedRef<string[]>

export interface PermissionContext {
	permissions: PermissionSource
}

export const PermissionKey: InjectionKey<PermissionContext> = Symbol('PermissionKey')

const SUPER_PERMISSIONS = ['*', '*:*:*'] // 超级管理员顶配权限

export function checkPermission(
	userPermissions: string[],
	requiredPermission?: PermissionValue,
	mode: PermissionMode = 'some',
): boolean {
	if (!requiredPermission) {
		return true
	}

	/**
	 * 超级权限直接放行
	 */
	if (userPermissions.some((item) => SUPER_PERMISSIONS.includes(item))) {
		return true
	}

	const requiredPermissions = Array.isArray(requiredPermission)
		? requiredPermission
		: [requiredPermission]

	if (!requiredPermissions.length) {
		return true
	}

	if (mode === 'every') {
		return requiredPermissions.every((item) => userPermissions.includes(item))
	}

	return requiredPermissions.some((item) => userPermissions.includes(item))
}
