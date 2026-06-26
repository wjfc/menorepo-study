<template>
	<a-layout class="app-shell">
		<a-layout-sider class="app-sider" :width="236" breakpoint="lg" collapsed-width="0">
			<div class="brand">
				<span class="brand-mark">V</span>
				<div>
					<strong>Vite 优化实验台</strong>
					<small>Vue 3 + Ant Design Vue</small>
				</div>
			</div>

			<a-menu
				class="app-menu"
				mode="inline"
				theme="dark"
				:selected-keys="selectedKeys"
				:open-keys="openKeys"
				@click="handleMenuClick"
			>
				<template v-for="item in navItems" :key="item.path">
					<a-sub-menu v-if="item.children?.length" :key="item.path">
						<template #icon>
							<component :is="item.icon" />
						</template>
						<template #title>{{ item.label }}</template>
						<a-menu-item v-for="child in item.children" :key="child.path">
							{{ child.label }}
						</a-menu-item>
					</a-sub-menu>
					<a-menu-item v-else :key="item.path">
						<template #icon>
							<component :is="item.icon" />
						</template>
						{{ item.label }}
					</a-menu-item>
				</template>
			</a-menu>
		</a-layout-sider>

		<a-layout>
			<a-layout-header class="app-header">
				<div>
					<strong>Optimization Workspace</strong>
					<span>观察冷启动、HMR、构建体积和 chunk 分布</span>
				</div>
				<a-tag color="processing">Vite {{ viteMode }}</a-tag>
			</a-layout-header>
			<a-layout-content class="app-content">
				<RouterView />
			</a-layout-content>
		</a-layout>
	</a-layout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
	AppstoreOutlined,
	AreaChartOutlined,
	ControlOutlined,
	DatabaseOutlined,
	ExperimentOutlined,
	FileSearchOutlined,
	FileTextOutlined,
	HomeOutlined,
} from '@ant-design/icons-vue'
import { getUserMenus } from '@/api/user'

const viteMode = import.meta.env.MODE
const route = useRoute()
const router = useRouter()

getUserMenus()

const navItems = [
	{ path: '/home', label: '起点', icon: HomeOutlined },
	{ path: '/analytics', label: '数据看板', icon: AreaChartOutlined },
	{ path: '/catalog', label: '商品矩阵', icon: AppstoreOutlined },
	{ path: '/reports', label: '报告中心', icon: FileSearchOutlined },
	{
		path: '/cms',
		label: '内容管理',
		icon: FileTextOutlined,
		children: [
			{ path: '/cms/articles', label: '内容列表' },
			{ path: '/cms/categories', label: '栏目管理' },
			{ path: '/cms/assets', label: '素材库' },
		],
	},
	{ path: '/operations', label: '运营监控', icon: DatabaseOutlined },
	{ path: '/lab', label: '优化实验', icon: ExperimentOutlined },
	{ path: '/settings', label: '配置中心', icon: ControlOutlined },
]

const selectedKeys = computed(() => [route.path])
const openKeys = computed(() => (route.path.startsWith('/cms') ? ['/cms'] : []))

const handleMenuClick = ({ key }: { key: string | number }) => {
	router.push(String(key))
}
</script>

<style scoped lang="less">
.app-shell {
	min-height: 100vh;
}

.app-sider {
	background: #18202f;
}

.brand {
	display: flex;
	align-items: center;
	gap: 12px;
	min-height: 72px;
	padding: 16px 18px;
	color: #fff;

	small {
		display: block;
		margin-top: 4px;
		color: #9aa9bc;
		font-size: 12px;
	}
}

.brand-mark {
	display: grid;
	place-items: center;
	width: 36px;
	height: 36px;
	border-radius: 8px;
	background: #2fbf8f;
	color: #092317;
	font-weight: 800;
}

.app-menu {
	border-inline-end: 0;
	background: transparent;
}
.app-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 64px;
	padding: 0 24px;
	border-bottom: 1px solid #e4e9f2;
	background: #ffffff;

	span {
		margin-left: 10px;
		color: #65758b;
		font-size: 13px;
	}
}

.app-content {
	padding: 22px;
}
</style>
