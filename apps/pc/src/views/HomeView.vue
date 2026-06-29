<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">Vite Lab</p>
				<h1>欢迎，{{ username }} {{ today }}</h1>
			</div>
			<a-button type="primary" @click="refresh">刷新模拟数据1</a-button>
		</header>
		<PermissionButton
			permission="user:delete"
			:permissions="permissions"
			danger
			no-permission="disabled"
			disabled-tip="暂无删除权限"
		>
			删除用户</PermissionButton
		>
		<div class="markdown-doc"></div>
		<div class="home-grid">
			<MetricCard title="当前模块数" :value="moduleCount" suffix="files" tone="green" />
			<MetricCard title="模拟商品量" :value="productCount" suffix="items" tone="orange" />
			<MetricCard title="报告段落" :value="articleCount" suffix="docs" tone="blue" />
		</div>
		<a-button type="primary" @click="requestCategoryList">重新发起获取栏目请求</a-button>
		<a-alert
			message="这个项目已被扩成一个 Vite 优化练习场"
			description="你可以从构建产物、首屏加载、路由拆包、第三方依赖、mock 数据和静态资源导入几个方向下手排查。"
			type="info"
			show-icon
		/>
		<VirtualList></VirtualList>
	</section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import MetricCard from '@/components/MetricCard.vue'
import VirtualList from '@/components/VirtualList.vue'
import { labArticles } from '@/data/labArticles'
import { productCatalog } from '@/data/products'
import { useUserStore } from '@/stores/user'
import { formatToday } from '@packages/utils'
import { PermissionButton } from '@packages/fc-components'
import { getCategoryList } from '@/api/category'
// import VITE_QUDOC from '@docs/VITE_QUESTION.md'

const userStore = useUserStore()
userStore.setToken('1234567890')
userStore.setUsername('admin')

const today = formatToday('YYYY-MM-DD HH:mm:ss')

const username = computed(() => userStore.username)
const productCount = productCatalog.length
const articleCount = labArticles.length
const moduleCount = 34

function refresh() {
	userStore.setUsername(`admin-${Math.floor(Math.random() * 1000)}`)
}

function requestCategoryList() {
	getCategoryList()
}

const permissions = ref(['user:create', 'user:update'])
</script>
