<template>
	<section class="page">
		<header class="page-header">
			<div>
				<p class="eyebrow">Settings</p>
				<h1>配置中心</h1>
			</div>
			<a-tag color="gold">{{ highRiskCount }} 条高风险规则</a-tag>
		</header>

		<RouterView v-if="!isSettingsIndex" />

		<div v-else class="settings-grid">
			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">构建开关</h2>
					<a-form layout="vertical" class="form">
						<a-form-item label="生成 sourcemap">
							<a-switch v-model:checked="form.sourcemap" />
						</a-form-item>
						<a-form-item label="开启依赖预构建">
							<a-switch v-model:checked="form.optimizeDeps" />
						</a-form-item>
						<a-form-item label="Chunk 阈值">
							<a-slider v-model:value="form.chunkSize" :min="200" :max="1600" />
						</a-form-item>
					</a-form>
				</div>
			</div>

			<div class="panel">
				<div class="panel-body">
					<h2 class="section-title">规则样本</h2>
					<a-list :data-source="complianceRules.slice(0, 14)" size="small">
						<template #renderItem="{ item }">
							<a-list-item>
								<a-list-item-meta
									:title="`${item.id} / ${item.scope}`"
									:description="item.description"
								/>
								<a-tag
									:color="
										item.severity === 'high'
											? 'red'
											: item.severity === 'medium'
												? 'orange'
												: 'green'
									"
								>
									{{ item.severity }}
								</a-tag>
							</a-list-item>
						</template>
					</a-list>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useRoute } from 'vue-router'
import { complianceRules, countHighRiskRules } from '@/features/complianceRules'

const route = useRoute()

const highRiskCount = countHighRiskRules()
const form = reactive({
	sourcemap: false,
	optimizeDeps: true,
	chunkSize: 800,
})
const isSettingsIndex = computed(() => route.path === '/settings')
</script>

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
