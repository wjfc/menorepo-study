<template>
	<div class="category-grid">
		<div v-for="item in cmsCategories" :key="item.id" class="panel">
			<div class="panel-body category-card">
				<div class="category-head">
					<div>
						<p class="eyebrow">{{ item.id }}</p>
						<h2 class="section-title">{{ item.name }}</h2>
					</div>
					<a-tag color="blue">{{ item.growth }}</a-tag>
				</div>

				<p class="description">{{ item.description }}</p>

				<div class="category-stats">
					<div>
						<strong>{{ item.articles }}</strong>
						<span>内容数</span>
					</div>
					<div>
						<strong>{{ item.pending }}</strong>
						<span>待处理</span>
					</div>
					<div>
						<strong>{{ item.owner }}</strong>
						<span>负责人</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { cmsCategories } from '@/data/cms'
</script>

<style scoped lang="less">
.category-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 16px;
}

.category-card {
	display: grid;
	gap: 16px;
}

.category-head {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 12px;
}

.description {
	margin: 0;
	color: #536176;
	line-height: 1.7;
}

.category-stats {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 10px;

	div {
		display: grid;
		gap: 4px;
		padding: 12px;
		border-radius: 8px;
		background: #f5f7fb;
	}

	strong {
		color: #18202f;
		font-size: 18px;
	}

	span {
		color: #607086;
		font-size: 12px;
	}
}

@media (max-width: 900px) {
	.category-grid {
		grid-template-columns: 1fr;
	}
}
</style>
