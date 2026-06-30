<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">Settings</p>
				<h1>配置中心</h1>
			</div>
		</header>

		<RouterView />
	</section>
</template>

<script setup lang="ts"></script>

<style scoped lang="less">
.settings-grid {
	display: grid;
	grid-template-columns: minmax(280px, 0.42fr) minmax(0, 0.58fr);
	gap: 16px;
}

.form {
	margin-top: 18px;
}

@media (max-width: 900px) {
	.settings-grid {
		grid-template-columns: 1fr;
	}
}
</style>
