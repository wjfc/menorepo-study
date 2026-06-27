import router from './index'
import { notFoundRoute } from './constantRoutes'
import { generateRoutes } from './generateRoutes'
import { getUserPermissionData } from '@/api/user'
import { useUserStore } from '@/stores/user'

let hasAddedDynamicRoutes = false
let hasAddedNotFoundRoute = false

router.beforeEach(async (to) => {
	const userStore = useUserStore()
	if (hasAddedDynamicRoutes) {
		return true
	} else {
		try {
			const res = await getUserPermissionData()
			const { permissions, menus } = res
			userStore.setPermissions(permissions)
			userStore.setMenus(menus)
			const dynamicRoutes = generateRoutes(menus)
			dynamicRoutes.forEach((route) => {
				router.addRoute(route)
			})
			hasAddedDynamicRoutes = true
			if (!hasAddedNotFoundRoute) {
				router.addRoute(notFoundRoute)
				hasAddedNotFoundRoute = true
			}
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
