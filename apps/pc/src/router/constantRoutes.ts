import type { RouteRecordRaw } from 'vue-router'

export const constantRoutes: RouteRecordRaw[] = [
	{
		path: '/',
		redirect: '/home',
	},
	{
		path: '/login',
		component: () => import('@/views/LoginView.vue'),
		meta: {
			title: '登录',
		},
	},
	{
		path: '/empty',
		component: () => import('@/views/Empty.vue'),
	},
	{
		path: '/403',
		component: () => import('@/views/ForbiddenView.vue'),
	},
	{
		path: '/404',
		component: () => import('@/views/NotFoundView.vue'),
	},
]

export const notFoundRoute: RouteRecordRaw = {
	path: '/:pathMatch(.*)*',
	component: () => import('@/views/NotFoundView.vue'),
}
