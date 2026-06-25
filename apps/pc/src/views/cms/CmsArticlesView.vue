<template>
	<div class="cms-child">
		<div class="cms-toolbar">
			<a-input-search v-model:value="keyword" placeholder="搜索标题、作者或栏目" class="search" />
			<a-segmented v-model:value="status" :options="statusOptions" />
		</div>

		<a-table
			row-key="id"
			:columns="columns"
			:data-source="filteredArticles"
			:pagination="{ pageSize: 6 }"
			size="middle"
		>
			<template #bodyCell="{ column, record }">
				<template v-if="column.key === 'status'">
					<a-tag :color="getStatusColor(record.status)">
						{{ getStatusText(record.status) }}
					</a-tag>
				</template>
				<template v-if="column.key === 'tags'">
					<a-space wrap>
						<a-tag v-for="tag in record.tags" :key="tag">{{ tag }}</a-tag>
					</a-space>
				</template>
			</template>
		</a-table>
	</div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { cmsArticles, type CmsStatus } from '@/data/cms'

const keyword = ref('')
const status = ref('all')

const statusOptions = [
	{ label: '全部', value: 'all' },
	{ label: '草稿', value: 'draft' },
	{ label: '审核中', value: 'review' },
	{ label: '定时发布', value: 'scheduled' },
	{ label: '已发布', value: 'published' },
]

const statusTextMap: Record<CmsStatus, string> = {
	draft: '草稿',
	review: '审核中',
	scheduled: '定时发布',
	published: '已发布',
}

const statusColorMap: Record<CmsStatus, string> = {
	draft: 'default',
	review: 'orange',
	scheduled: 'blue',
	published: 'green',
}

const getStatusText = (value: CmsStatus) => statusTextMap[value]
const getStatusColor = (value: CmsStatus) => statusColorMap[value]

const columns = [
	{ title: '编号', dataIndex: 'id', width: 110 },
	{ title: '标题', dataIndex: 'title' },
	{ title: '栏目', dataIndex: 'channel', width: 120 },
	{ title: '作者', dataIndex: 'author', width: 100 },
	{ title: '状态', key: 'status', dataIndex: 'status', width: 110 },
	{
		title: '浏览量',
		dataIndex: 'views',
		sorter: (a: any, b: any) => a.views - b.views,
		width: 110,
	},
	{ title: '发布时间', dataIndex: 'publishAt', width: 160 },
	{ title: '标签', key: 'tags', dataIndex: 'tags' },
]

const filteredArticles = computed(() => {
	const value = keyword.value.trim().toLowerCase()

	return cmsArticles.filter((item) => {
		const matchesStatus = status.value === 'all' || item.status === status.value
		const matchesKeyword =
			!value ||
			[item.title, item.author, item.channel, item.id].some((field) =>
				field.toLowerCase().includes(value),
			)

		return matchesStatus && matchesKeyword
	})
})
</script>

<style scoped lang="less">
.cms-child {
	display: grid;
	gap: 14px;
}

.cms-toolbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
}

.search {
	width: min(360px, 100%);
}

@media (max-width: 900px) {
	.cms-toolbar {
		align-items: stretch;
		flex-direction: column;
	}
}
</style>
