<template>
	<div class="heatmap-grid">
		<span
			v-for="cell in cells"
			:key="cell.id"
			:title="`${cell.label}: ${cell.value}`"
			:style="{ backgroundColor: colorFor(cell.value) }"
		/>
	</div>
</template>

<script setup lang="ts">
defineProps<{
	cells: Array<{ id: string; label: string; value: number }>
}>()

function colorFor(value: number) {
	if (value > 86) return '#d94a64'
	if (value > 68) return '#ff9f43'
	if (value > 45) return '#5b8def'
	return '#2fbf8f'
}
</script>

<style scoped lang="less">
.heatmap-grid {
	display: grid;
	grid-template-columns: repeat(18, minmax(10px, 1fr));
	gap: 5px;

	span {
		aspect-ratio: 1;
		border-radius: 4px;
	}
}
</style>
