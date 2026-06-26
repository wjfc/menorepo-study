import type { RouteRecordRaw } from 'vue-router'

export const constantRoutes: RouteRecordRaw[] = [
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
	{
		path: '/:pathMatch(.*)*',
		component: () => import('@/views/NotFoundView.vue'),
	},
]
