<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">Reports</p>
				<h1>报告中心</h1>
			</div>
			<a-button @click="active = active === 'summary' ? 'articles' : 'summary'">切换内容</a-button>
		</header>

		<div class="split-grid">
			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">经营摘要</h2>
					<a-list :data-source="sections" item-layout="vertical">
						<template #renderItem="{ item }">
							<a-list-item>
								<a-list-item-meta :title="item.title" :description="item.text" />
							</a-list-item>
						</template>
					</a-list>
				</div>
			</div>

			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">文档体积样本</h2>
					<a-tabs v-model:active-key="active">
						<a-tab-pane key="summary" tab="摘要">
							<p class="article-copy">{{ labArticles[0].body }}</p>
						</a-tab-pane>
						<a-tab-pane key="articles" tab="列表">
							<a-list :data-source="labArticles.slice(0, 8)" size="small">
								<template #renderItem="{ item }">
									<a-list-item>{{ item.title }}</a-list-item>
								</template>
							</a-list>
						</a-tab-pane>
					</a-tabs>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { labArticles } from '@/data/labArticles'
import { createReportSections } from '@/utils/reportEngine'

const active = ref('summary')
const sections = createReportSections()
</script>

<style scoped lang="less">
.article-copy {
	white-space: pre-line;
	color: #536176;
	line-height: 1.8;
}
</style>
