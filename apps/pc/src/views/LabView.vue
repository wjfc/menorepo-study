<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">Optimization</p>
				<h1>优化实验</h1>
			</div>
			<a-space wrap>
				<a-button @click="runExperiment">运行 CPU 实验</a-button>
				<a-button @click="loadPricing">加载定价模块</a-button>
			</a-space>
		</header>

		<ModuleProbe />

		<div class="split-grid">
			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">全量图标导入审计</h2>
					<p class="hint">
						当前模块导入了 @ant-design/icons-vue 的完整命名空间，可作为 tree shaking
						和按需导入练习点。
					</p>
					<p>已解决</p>
				</div>
			</div>

			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">实验输出</h2>
					<pre>{{ result }}</pre>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ModuleProbe from '@/components/ModuleProbe.vue'
const result = ref('等待操作。')

async function runExperiment() {
	const module = await import('@/features/recommendationEngine')
	result.value = `checksum=${module.runSimilarityExperiment(2400)}`
}

async function loadPricing() {
	const module = await import('@/features/pricingEngine')
	result.value = JSON.stringify(module.createPricingMatrix(8), null, 2)
}
</script>

<style scoped lang="less">
.hint {
	color: #536176;
	line-height: 1.7;
}

pre {
	overflow: auto;
	min-height: 260px;
	margin: 18px 0 0;
	padding: 12px;
	border-radius: 8px;
	background: #111827;
	color: #d8f5e7;
	font-size: 12px;
}
</style>
