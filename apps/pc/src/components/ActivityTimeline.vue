<template>
	<ol class="activity-timeline">
		<li v-for="item in items" :key="item.id">
			<time>{{ item.time }}</time>
			<strong>{{ item.title }}</strong>
			<p>{{ item.detail }}</p>
		</li>
	</ol>
</template>

<script setup lang="ts">
defineProps<{
	items: Array<{ id: string; time: string; title: string; detail: string }>
}>()
</script>

<style scoped lang="less">
.activity-timeline {
	display: grid;
	gap: 12px;
	margin: 0;
	padding: 0;
	list-style: none;

	li {
		display: grid;
		gap: 4px;
		padding-left: 14px;
		border-left: 3px solid #2fbf8f;
	}

	time {
		color: #65758b;
		font-size: 12px;
	}

	p {
		margin: 0;
		color: #536176;
	}
}
</style>
