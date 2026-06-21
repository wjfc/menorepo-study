<template>
	<div class="chart-bars">
		<div v-for="item in items" :key="item.label" class="bar-row">
			<span>{{ item.label }}</span>
			<div class="track">
				<i :style="{ width: `${Math.max(item.value, 3)}%` }" />
			</div>
			<strong>{{ item.value }}%</strong>
		</div>
	</div>
</template>

<script setup lang="ts">
defineProps<{
	items: Array<{ label: string; value: number }>
}>()
</script>

<style scoped lang="less">
.chart-bars {
	display: grid;
	gap: 12px;
}

.bar-row {
	display: grid;
	grid-template-columns: 88px minmax(0, 1fr) 48px;
	align-items: center;
	gap: 10px;
	font-size: 13px;
}

.track {
	height: 10px;
	overflow: hidden;
	border-radius: 999px;
	background: #e8edf5;

	i {
		display: block;
		height: 100%;
		border-radius: inherit;
		background: linear-gradient(90deg, #2fbf8f, #4589ff);
	}
}
</style>
