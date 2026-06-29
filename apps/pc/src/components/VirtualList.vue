<template>
	<div ref="containerRef" class="virtual-container" @scroll="handleScroll">
		<div class="virtual-placeholder" :style="{ height: totalHeight + 'px' }"></div>
		<div class="virtual-list" :style="{ transform: `translateY(${offsetY}px)` }">
			<div v-for="item in visibleData" :key="item.id" class="virtual-item">
				<h4>{{ item.title }}</h4>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { getLargeList, type Item } from '@/data/largeList'

const list: Item[] = getLargeList(500000)

const containerRef = ref<HTMLDivElement | null>(null)
const itemHeight = 50
const containerHeight = 500
const buffer = 5
const scrollTop = ref(0)

const totalHeight = list.length * itemHeight

const startIndex = computed(() => {
	return Math.floor(scrollTop.value / itemHeight)
})
const visibleCount = computed(() => {
	return Math.ceil(containerHeight / itemHeight)
})
const start = computed(() => {
	return Math.max(startIndex.value - buffer, 0)
})
const end = computed(() => {
	return Math.min(startIndex.value + visibleCount.value + buffer, list.length)
})

const visibleData = computed(() => {
	return list.slice(start.value, end.value)
})

const offsetY = computed(() => {
	return start.value * itemHeight
})

function handleScroll() {
	if (!containerRef.value) return

	scrollTop.value = containerRef.value.scrollTop
}
</script>
<style lang="less" scoped>
.virtual-container {
	position: relative;
	height: 500px;
	overflow-y: auto;
	border: 1px solid #ddd;
}

.virtual-placeholder {
	width: 100%;
}

.virtual-list {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
}

.virtual-item {
	height: 50px;
	line-height: 50px;
	padding: 0 16px;
	border-bottom: 1px solid #eee;
	box-sizing: border-box;
}
</style>
