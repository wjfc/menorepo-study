<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">Catalog</p>
				<h1>商品矩阵</h1>
			</div>
			<a-input-search v-model:value="keyword" placeholder="搜索商品或负责人" class="search" />
		</header>

		<a-table
			row-key="id"
			:columns="columns"
			:data-source="filteredProducts"
			:pagination="{ pageSize: 12 }"
			size="middle"
		>
			<template #bodyCell="{ column, record }">
				<template v-if="column.key === 'status'">
					<a-tag
						:color="
							record.status === 'active' ? 'green' : record.status === 'risk' ? 'orange' : 'blue'
						"
					>
						{{ record.status }}
					</a-tag>
				</template>
				<template v-if="column.key === 'tags'">
					<a-space wrap>
						<a-tag v-for="tag in record.tags" :key="tag">{{ tag }}</a-tag>
					</a-space>
				</template>
			</template>
		</a-table>
	</section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { productCatalog } from '@/data/products'

const keyword = ref('')

const columns = [
	{ title: '编号', dataIndex: 'id', width: 110 },
	{ title: '名称', dataIndex: 'name' },
	{ title: '品类', dataIndex: 'category' },
	{ title: '负责人', dataIndex: 'owner' },
	{ title: '区域', dataIndex: 'region' },
	{ title: '库存', dataIndex: 'stock', sorter: (a: any, b: any) => a.stock - b.stock },
	{ title: '评分', dataIndex: 'score', sorter: (a: any, b: any) => a.score - b.score },
	{ title: '状态', key: 'status', dataIndex: 'status' },
	{ title: '标签', key: 'tags', dataIndex: 'tags' },
]

const filteredProducts = computed(() => {
	const value = keyword.value.trim().toLowerCase()
	if (!value) return productCatalog

	return productCatalog.filter((item) =>
		[item.name, item.owner, item.category, item.region, item.id].some((field) =>
			field.toLowerCase().includes(value),
		),
	)
})
</script>

<style scoped lang="less">
.search {
	width: min(360px, 100%);
}
</style>
