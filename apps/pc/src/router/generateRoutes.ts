//  负责生成动态路由
import type { RouteRecordRaw } from 'vue-router'
import { routeRegistry } from './routeRegistry'
import type { BackendMenu } from './types.ts'

function getChildPath(parentPath: string, childPath: string) {
	return childPath.replace(parentPath + '/', '')
}

export function generateRoutes(menus: BackendMenu[], parentPath = ''): RouteRecordRaw[] {
	return menus
		.slice()
		.sort((a, b) => a.sort - b.sort)
		.map((menu) => {
			const registryItem = routeRegistry[menu.path]
			if (!registryItem) {
				console.warn(`[router] routeRegistry 未配置路径: ${menu.path}`)
				return null
			}
			const route: RouteRecordRaw = {
				path: parentPath ? getChildPath(parentPath, menu.path) : menu.path,
				name: menu.name,
				component: registryItem.component,
				meta: {
					title: menu.title,
					icon: menu.icon,
					permission: menu.permission,
					hidden: menu.hidden,
				},
			} as RouteRecordRaw
			if (registryItem.redirect) {
				route.redirect = registryItem.redirect
			}
			if (menu.children?.length) {
				route.children = generateRoutes(menu.children, menu.path)
			}
			return route
		})
		.filter((route): route is RouteRecordRaw => route !== null)
}
