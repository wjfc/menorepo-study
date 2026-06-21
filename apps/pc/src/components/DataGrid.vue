<template>
	<div class="data-grid">
		<div v-for="row in rows" :key="row.id" class="grid-row">
			<strong>{{ row.name }}</strong>
			<span>{{ row.owner }}</span>
			<a-tag :color="row.status === 'active' ? 'green' : row.status === 'risk' ? 'orange' : 'blue'">
				{{ statusLabel[row.status] }}
			</a-tag>
			<b>{{ row.score }}</b>
		</div>
	</div>
</template>

<script setup lang="ts">
defineProps<{
	rows: Array<{
		id: string
		name: string
		owner: string
		status: 'active' | 'risk' | 'planned'
		score: number
	}>
}>()

const statusLabel = {
	active: '运行中',
	risk: '需关注',
	planned: '排期中',
}
</script>

<style scoped lang="less">
.data-grid {
	display: grid;
	gap: 8px;
}

.grid-row {
	display: grid;
	grid-template-columns: minmax(120px, 1fr) 120px 86px 46px;
	align-items: center;
	gap: 12px;
	padding: 12px;
	border: 1px solid #e4e9f2;
	border-radius: 8px;
	background: #fff;

	span {
		color: #65758b;
	}
}

@media (max-width: 760px) {
	.grid-row {
		grid-template-columns: 1fr 1fr;
	}
}
</style>
