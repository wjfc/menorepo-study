import { createRouter, createWebHistory } from 'vue-router'

const routes = [
	{
		path: '/',
		redirect: '/analytics',
	},
	{
		path: '/home',
		component: () => import('@/views/HomeView.vue'),
	},
	{
		path: '/analytics',
		component: () => import('@/views/AnalyticsView.vue'),
	},
	{
		path: '/catalog',
		component: () => import('@/views/CatalogView.vue'),
	},
	{
		path: '/reports',
		component: () => import('@/views/ReportsView.vue'),
	},
	{
		path: '/operations',
		component: () => import('@/views/OperationsView.vue'),
	},
	{
		path: '/lab',
		component: () => import('@/views/LabView.vue'),
	},
	{
		path: '/settings',
		component: () => import('@/views/SettingsView.vue'),
	},
	{
		path: '/empty',
		component: () => import('@/views/Empty.vue'),
	},
]

const router = createRouter({
	history: createWebHistory(),
	routes,
})

export default router
