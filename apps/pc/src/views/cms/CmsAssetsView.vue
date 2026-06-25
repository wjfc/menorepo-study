<template>
	<div class="asset-grid">
		<div v-for="item in cmsAssets" :key="item.id" class="panel">
			<div class="panel-body asset-card">
				<div class="asset-preview" :class="`asset-${item.type}`">
					{{ assetTypeText[item.type] }}
				</div>

				<div class="asset-content">
					<div class="asset-head">
						<div>
							<p class="eyebrow">{{ item.id }}</p>
							<h2 class="section-title">{{ item.name }}</h2>
						</div>
						<a-tag :color="assetTypeColor[item.type]">{{ assetTypeText[item.type] }}</a-tag>
					</div>

					<div class="asset-meta">
						<span>{{ item.size }}</span>
						<span>{{ item.owner }}</span>
						<span>{{ item.usedBy }} 处引用</span>
						<span>{{ item.updatedAt }}</span>
					</div>

					<a-space wrap>
						<a-tag v-for="tag in item.tags" :key="tag">{{ tag }}</a-tag>
					</a-space>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { cmsAssets, type CmsAsset } from '@/data/cms'

const assetTypeText: Record<CmsAsset['type'], string> = {
	image: '图片',
	video: '视频',
	document: '文档',
}

const assetTypeColor: Record<CmsAsset['type'], string> = {
	image: 'cyan',
	video: 'purple',
	document: 'gold',
}
</script>

<style scoped lang="less">
.asset-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 16px;
}

.asset-card {
	display: grid;
	grid-template-columns: 118px minmax(0, 1fr);
	gap: 16px;
}

.asset-preview {
	display: grid;
	place-items: center;
	min-height: 118px;
	border-radius: 8px;
	color: #ffffff;
	font-size: 16px;
	font-weight: 760;
}

.asset-image {
	background: #2fbf8f;
}

.asset-video {
	background: #6f5bd8;
}

.asset-document {
	background: #d69f32;
}

.asset-content {
	display: grid;
	gap: 12px;
	min-width: 0;
}

.asset-head {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 12px;
}

.asset-meta {
	display: flex;
	flex-wrap: wrap;
	gap: 8px 14px;
	color: #607086;
	font-size: 13px;
}

@media (max-width: 1100px) {
	.asset-grid {
		grid-template-columns: 1fr;
	}
}

@media (max-width: 640px) {
	.asset-card {
		grid-template-columns: 1fr;
	}
}
</style>
