<template>
	<article class="metric-card" :class="`tone-${tone}`">
		<div>
			<p>{{ title }}</p>
			<strong>{{ formattedValue }}</strong>
			<span v-if="suffix">{{ suffix }}</span>
		</div>
		<div class="pulse" />
	</article>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
	defineProps<{
		title: string
		value: number
		suffix?: string
		tone?: 'blue' | 'green' | 'orange' | 'rose'
	}>(),
	{
		suffix: '',
		tone: 'blue',
	},
)

const formattedValue = computed(() => props.value.toLocaleString('zh-CN'))
</script>

<style scoped lang="less">
.metric-card {
	position: relative;
	overflow: hidden;
	min-height: 126px;
	padding: 18px;
	border: 1px solid #e4e9f2;
	border-radius: 8px;
	background: #fff;

	p {
		margin: 0 0 14px;
		color: #65758b;
	}

	strong {
		display: inline-block;
		margin-right: 8px;
		font-size: 30px;
		line-height: 1;
	}

	span {
		color: #607086;
		font-size: 13px;
	}
}

.pulse {
	position: absolute;
	right: 18px;
	bottom: 18px;
	width: 54px;
	height: 10px;
	border-radius: 999px;
	opacity: 0.8;
}

.tone-blue .pulse {
	background: #4589ff;
}
.tone-green .pulse {
	background: #2fbf8f;
}
.tone-orange .pulse {
	background: #ff9f43;
}
.tone-rose .pulse {
	background: #e45a84;
}
</style>
