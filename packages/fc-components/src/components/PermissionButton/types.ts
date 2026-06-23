export type PermissionValue = string | string[]

export type PermissionMode = 'some' | 'every'

export type NoPermissionMode = 'hide' | 'disabled' // 隐藏 / 禁用

export interface PermissionButtonProps {
	/**
	 * 示例：
	 * :permission="user:create"
	 * :permission="['user:create', 'user:update']"
	 */
	permission?: PermissionValue

	// 如果不传，会从全局 provide 中读取
	permissions?: string[]

	/**
	 * some 拥有任意一个权限即可
	 * every 必须拥有全部权限
	 */
	mode?: PermissionMode

	noPermission: NoPermissionMode

	// 无权限禁用时的提示
	disabledTip?: string
}
