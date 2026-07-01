import type { RouteRecordRaw } from 'vue-router'

type RouteComponent = RouteRecordRaw['component']

export const routeRegistry: Record<
	string,
	{
		component: RouteComponent
		redirect?: string
	}
> = {
	'/home': {
		component: () => import('@/views/HomeView.vue'),
	},

	'/analytics': {
		component: () => import('@/views/AnalyticsView.vue'),
	},

	'/catalog': {
		component: () => import('@/views/CatalogView.vue'),
	},

	'/reports': {
		component: () => import('@/views/ReportsView.vue'),
	},

	'/cms': {
		component: () => import('@/views/CmsView.vue'),
		redirect: '/cms/articles',
	},

	'/cms/articles': {
		component: () => import('@/views/cms/CmsArticlesView.vue'),
	},

	'/cms/categories': {
		component: () => import('@/views/cms/CmsCategoriesView.vue'),
	},

	'/cms/assets': {
		component: () => import('@/views/cms/CmsAssetsView.vue'),
	},

	'/operations': {
		component: () => import('@/views/OperationsView.vue'),
	},

	'/lab': {
		component: () => import('@/views/LabView.vue'),
	},

	'/settings': {
		component: () => import('@/views/SettingsView.vue'),
	},

	'/settings/menu': {
		component: () => import('@/views/settings/SettingsMenusView.vue'),
	},

	'/settings/user': {
		component: () => import('@/views/settings/SettingsUsersView.vue'),
	},
}
