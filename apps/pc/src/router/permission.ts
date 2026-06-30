import router from './index'
import { notFoundRoute } from './constantRoutes'
import { generateRoutes } from './generateRoutes'
import { getUserPermissionData } from '@/api/user'
import { useUserStore } from '@/stores/user'
import { type BackendMenu } from '@/router/types'

let hasAddedDynamicRoutes = false
let hasAddedNotFoundRoute = false
const removeRouteCallbacks: Array<() => void> = []
const LOGIN_PATH = '/login'
const WHITE_LIST = new Set([LOGIN_PATH, '/403', '/404'])

export function resetDynamicRoutes() {
	removeRouteCallbacks.forEach((removeRoute) => {
		removeRoute()
	})
	removeRouteCallbacks.length = 0
	hasAddedDynamicRoutes = false
	hasAddedNotFoundRoute = false
}

function getDefaultPath(menus: BackendMenu[]): string {
	for (const menu of menus) {
		if (menu.hidden) continue

		if (menu.children?.length) {
			const childPath = getDefaultPath(menu.children)
			if (childPath) return childPath
		}

		if (menu.path) {
			return menu.path
		}
	}

	return '/empty'
}

router.beforeEach(async (to) => {
	const userStore = useUserStore()

	if (WHITE_LIST.has(to.path)) {
		if (to.path === LOGIN_PATH && userStore.token) {
			return {
				path: '/',
				replace: true,
			}
		}

		return true
	}

	if (!userStore.token || !userStore.userId) {
		return {
			path: LOGIN_PATH,
			query: {
				redirect: to.fullPath,
			},
			replace: true,
		}
	}

	if (hasAddedDynamicRoutes) {
		return true
	} else {
		try {
			const menus = await getUserPermissionData(userStore.userId)
			userStore.setMenus(menus)
			const dynamicRoutes = generateRoutes(menus)
			const defaultPath = getDefaultPath(menus)
			dynamicRoutes.forEach((route) => {
				removeRouteCallbacks.push(router.addRoute(route))
			})
			hasAddedDynamicRoutes = true
			if (!hasAddedNotFoundRoute) {
				removeRouteCallbacks.push(router.addRoute(notFoundRoute))
				hasAddedNotFoundRoute = true
			}
			removeRouteCallbacks.push(
				router.addRoute({
					path: '/',
					redirect: defaultPath,
				}),
			)
			return {
				path: to.path,
				query: to.query,
				hash: to.hash,
				replace: true,
			}
		} catch (error) {
			hasAddedDynamicRoutes = true
			console.log(error)
			return {
				path: '/empty',
				replace: true,
			}
		}
	}
})
