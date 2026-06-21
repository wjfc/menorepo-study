<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">Analytics</p>
				<h1>数据看板</h1>
			</div>
			<a-space>
				<a-tag color="green">同步路由</a-tag>
				<a-tag color="blue">重数据入口</a-tag>
			</a-space>
		</header>

		<div class="metrics-grid">
			<MetricCard
				title="累计收入"
				:value="Math.round(metrics.revenue / 10000)"
				suffix="万元"
				tone="blue"
			/>
			<MetricCard
				title="累计毛利"
				:value="Math.round(metrics.margin / 10000)"
				suffix="万元"
				tone="green"
			/>
			<MetricCard title="风险 SKU" :value="metrics.risks" suffix="items" tone="rose" />
		</div>

		<div class="split-grid">
			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">品类收入占比</h2>
					<ChartBars class="chart" :items="categoryBars" />
				</div>
			</div>
			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">渠道转化</h2>
					<ChartBars class="chart" :items="latestChannelBars" />
				</div>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import ChartBars from '@/components/ChartBars.vue'
import MetricCard from '@/components/MetricCard.vue'
import { latestChannelBars } from '@/data/sales'
import { createCategoryBars, createDashboardMetrics } from '@/utils/reportEngine'

const metrics = createDashboardMetrics()
const categoryBars = createCategoryBars()
</script>

<style scoped lang="less">
.chart {
	margin-top: 18px;
}
</style>
