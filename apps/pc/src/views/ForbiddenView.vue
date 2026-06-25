<template>
	<section class="result-page">
		<a-result status="403" title="403" sub-title="抱歉，你暂无权限访问该页面。">
			<template #extra>
				<a-space>
					<a-button type="primary" @click="router.push('/analytics')">返回看板</a-button>
					<a-button @click="router.back()">返回上一页</a-button>
				</a-space>
			</template>
		</a-result>
	</section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped lang="less">
.result-page {
	display: grid;
	place-items: center;
	min-height: calc(100vh - 108px);
	border: 1px solid #e4e9f2;
	border-radius: 8px;
	background: #ffffff;
}
</style>
