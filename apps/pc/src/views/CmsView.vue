<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">CMS</p>
				<h1>内容管理</h1>
			</div>
			<a-space wrap>
				<a-tag color="green">{{ cmsOverview.published }} 篇已发布</a-tag>
				<a-tag color="orange">{{ cmsOverview.pending }} 篇待审核</a-tag>
				<a-tag color="blue">{{ cmsOverview.assets }} 个素材</a-tag>
			</a-space>
		</header>

		<RouterView />
	</section>
</template>

<script setup lang="ts">
import { cmsOverview } from '@/data/cms'
</script>
