import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
	const token = ref('')
	const username = ref('')

	function setToken(value: string) {
		token.value = value
	}

	function setUsername(value: string) {
		username.value = value
	}

	return {
		token,
		username,
		setToken,
		setUsername,
	}
})
