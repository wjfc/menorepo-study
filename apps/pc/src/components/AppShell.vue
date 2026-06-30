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
				<template v-for="item in navItems" :key="item.id">
					<a-sub-menu v-if="item.children?.length" :key="`sub:${item.path}`">
						<template v-if="item.icon" #icon>
							<component :is="resolveMenuIcon(item.icon)" />
						</template>
						<template #title>{{ item.title }}</template>
						<a-menu-item v-for="child in item.children" :key="child.path">
							<template v-if="child.icon" #icon>
								<component :is="resolveMenuIcon(child.icon)" />
							</template>
							{{ child.title }}
						</a-menu-item>
					</a-sub-menu>
					<a-menu-item v-else :key="item.path">
						<template v-if="item.icon" #icon>
							<component :is="resolveMenuIcon(item.icon)" />
						</template>
						{{ item.title }}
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
				<div class="header-actions">
					<a-tag color="processing">Vite</a-tag>
					<a-button type="link" danger @click="handleLogout">
						<template #icon>
							<LogoutOutlined />
						</template>
						&#36864;&#20986;&#30331;&#24405;
					</a-button>
				</div>
			</a-layout-header>
			<a-layout-content class="app-content">
				<RouterView />
			</a-layout-content>
		</a-layout>
	</a-layout>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { useUserStore } from '@/stores/user'
import { computed } from 'vue'
import {
	HomeOutlined,
	BarChartOutlined,
	AppstoreOutlined,
	FileTextOutlined,
	SettingOutlined,
	UserOutlined,
	TeamOutlined,
	DatabaseOutlined,
	ProfileOutlined,
	LogoutOutlined,
	MenuOutlined,
} from '@ant-design/icons-vue'
import { message, type MenuProps } from 'ant-design-vue'
import { useRoute, useRouter } from 'vue-router'
import { resetDynamicRoutes } from '@/router/permission'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const menuIconMap = {
	HomeOutlined,
	BarChartOutlined,
	AppstoreOutlined,
	FileTextOutlined,
	SettingOutlined,
	UserOutlined,
	TeamOutlined,
	DatabaseOutlined,
	ProfileOutlined,
	MenuOutlined,
} satisfies Record<string, Component>
type MenuIconKey = keyof typeof menuIconMap
type MenuClickHandler = NonNullable<MenuProps['onClick']>

function resolveMenuIcon(icon?: string) {
	if (!icon) return undefined

	return menuIconMap[icon as MenuIconKey]
}

const navItems = computed(() => {
	return userStore.menus
})

const selectedKeys = computed(() => {
	return [route.path]
})

const openKeys = computed(() => {
	const parent = navItems.value.find((item) => {
		return item.children?.some((child) => child.path === route.path)
	})

	return parent ? [`sub:${parent.path}`] : []
})

const handleMenuClick: MenuClickHandler = ({ key }) => {
	const path = String(key)

	if (path === route.path) return

	router.push(path)
}

function handleLogout() {
	userStore.clearUser()
	resetDynamicRoutes()
	message.success('\u5df2\u9000\u51fa\u767b\u5f55')
	router.replace('/login')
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

.header-actions {
	display: flex;
	align-items: center;
	gap: 10px;
}

.app-content {
	padding: 22px;
}
</style>
