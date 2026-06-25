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
		path: '/cms',
		component: () => import('@/views/CmsView.vue'),
		redirect: '/cms/articles',
		children: [
			{
				path: 'articles',
				component: () => import('@/views/cms/CmsArticlesView.vue'),
			},
			{
				path: 'categories',
				component: () => import('@/views/cms/CmsCategoriesView.vue'),
			},
			{
				path: 'assets',
				component: () => import('@/views/cms/CmsAssetsView.vue'),
			},
		],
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

const router = createRouter({
	history: createWebHistory(),
	routes,
})

export default router
