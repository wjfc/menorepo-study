import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { BackendMenu } from '@/router/types'

export const useUserStore = defineStore('user', () => {
	const token = ref('')
	const username = ref('')
	const menus = ref<BackendMenu[]>([])
	const permissions = ref<string[]>([])

	function setToken(value: string) {
		token.value = value
	}

	function setUsername(value: string) {
		username.value = value
	}

	function setMenus(value: BackendMenu[]) {
		menus.value = value
	}

	function setPermissions(value: string[]) {
		permissions.value = value
	}

	return {
		token,
		username,
		setToken,
		setUsername,
		setMenus,
		menus,
		permissions,
		setPermissions,
	}
})
