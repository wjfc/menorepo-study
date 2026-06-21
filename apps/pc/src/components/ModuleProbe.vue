<template>
	<div class="module-probe panel">
		<div class="panel-body">
			<div class="probe-header">
				<div>
					<p class="eyebrow">Import Probe</p>
					<h2 class="section-title">模块导入探针</h2>
				</div>
				<a-button @click="loadHeavyModule">加载重计算模块</a-button>
			</div>

			<p class="probe-text">{{ message }}</p>
			<pre>{{ loadedSummary }}</pre>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const message = '这里使用动态 import，适合观察 Network 面板中的按需 chunk。'
const loadedSummary = ref('尚未加载 src/features/recommendationEngine.ts')

async function loadHeavyModule() {
	const module = await import('@/features/recommendationEngine')
	loadedSummary.value = module.createRecommendationDigest(18).join('\n')
}
</script>

<style scoped lang="less">
.probe-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 14px;
}

.probe-text {
	color: #536176;
}

pre {
	overflow: auto;
	min-height: 120px;
	margin: 0;
	padding: 12px;
	border-radius: 8px;
	background: #111827;
	color: #d8f5e7;
	font-size: 12px;
}
</style>
