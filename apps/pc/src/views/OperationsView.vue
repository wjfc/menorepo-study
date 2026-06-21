<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">Operations</p>
				<h1>运营监控</h1>
			</div>
			<a-space>
				<a-tag color="orange">同步路由</a-tag>
				<a-tag color="purple">热力图</a-tag>
			</a-space>
		</header>

		<div class="split-grid">
			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">服务热力图</h2>
					<HeatmapGrid class="heatmap" :cells="heatmapCells" />
				</div>
			</div>
			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">操作流水</h2>
					<ActivityTimeline class="timeline" :items="activityItems" />
				</div>
			</div>
		</div>

		<DataGrid :rows="operationSignals.slice(0, 12)" />
	</section>
</template>

<script setup lang="ts">
import ActivityTimeline from '@/components/ActivityTimeline.vue'
import DataGrid from '@/components/DataGrid.vue'
import HeatmapGrid from '@/components/HeatmapGrid.vue'
import { activityItems, heatmapCells, operationSignals } from '@/data/operations'
</script>

<style scoped lang="less">
.heatmap,
.timeline {
	margin-top: 18px;
}
</style>
