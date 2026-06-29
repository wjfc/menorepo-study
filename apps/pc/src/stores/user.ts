import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { BackendMenu } from '@/router/types'

export const useUserStore = defineStore('user', () => {
	const token = ref(localStorage.getItem('token') || '')
	const username = ref(localStorage.getItem('username') || '')
	const menus = ref<BackendMenu[]>([])
	const permissions = ref<string[]>([])

	function setToken(value: string) {
		token.value = value
		localStorage.setItem('token', value)
	}

	function setUsername(value: string) {
		username.value = value
		localStorage.setItem('username', value)
	}

	function setMenus(value: BackendMenu[]) {
		menus.value = value
	}

	function setPermissions(value: string[]) {
		permissions.value = value
	}

	function clearUser() {
		token.value = ''
		username.value = ''
		menus.value = []
		permissions.value = []
		localStorage.removeItem('token')
		localStorage.removeItem('username')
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
		clearUser,
	}
})
