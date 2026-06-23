<template>
	<template v-if="shouldRender">
		<a-tooltip v-if="shouldShowDisabledTip" :title="disabledTip">
			<span class="permission-button__disabled-wrapper">
				<a-button v-bind="$attrs" disabled>
					<template v-if="$slots.icon" #icon>
						<slot name="icon" />
					</template>
					<slot />
				</a-button>
			</span>
		</a-tooltip>

		<a-button v-else v-bind="$attrs" :disabled="finalDisabled">
			<template v-if="$slots.icon" #icon>
				<slot name="icon" />
			</template>
			<slot />
		</a-button>
	</template>
</template>

<script setup lang="ts">
import { computed, inject, unref, useAttrs } from 'vue'
import { checkPermission, PermissionKey } from './permission'
import type { PermissionButtonProps } from './types'

defineOptions({
	name: 'PermissionButton',
	inheritAttrs: false,
})

const props = withDefaults(defineProps<PermissionButtonProps>(), {
	mode: 'some',
	noPermission: 'hide',
	disabledTip: '暂无操作权限',
})

const attrs = useAttrs()
const permissionContext = inject(PermissionKey, null)

/**
 * 当前用户拥有的权限列表
 *
 * 优先级：
 * 1. props.permissions
 * 2. 全局 provide 的 permissions
 * 3. 空数组
 */

const currentPermissions = computed(() => {
	if (props.permissions) {
		return props.permissions
	}

	if (permissionContext?.permissions) {
		return unref(permissionContext.permissions)
	}

	return []
})

const hasAuth = computed(() => {
	return checkPermission(currentPermissions.value, props.permission, props.mode)
})

const shouldRender = computed(() => {
	if (hasAuth.value) {
		return true
	}
	return props.noPermission === 'disabled'
})

const shouldShowDisabledTip = computed(() => {
	return !hasAuth.value && props.noPermission === 'disabled' && Boolean(props.disabledTip)
})

const finalDisabled = computed(() => {
	return !hasAuth.value || normalizeDisabled(attrs.disabled)
})

function normalizeDisabled(value: unknown) {
	return value === true || value === '' || value === 'true'
}
</script>

<style scoped>
.permission-button__disabled-wrapper {
	display: inline-block;
	cursor: not-allowed;
}
</style>
