import type { InternalAxiosRequestConfig } from 'axios'

const pendingMap = new Map<string, AbortController>()

function stableStringify(value: unknown): string {
	if (!value) return ''

	if (typeof value !== 'object') {
		return String(value)
	}

	try {
		return JSON.stringify(value, Object.keys(value as object).sort())
	} catch {
		return String(value)
	}
}

export function getRequestKey(config: InternalAxiosRequestConfig): string {
	const { method, url, params, data } = config

	return [method?.toUpperCase(), url, stableStringify(params), stableStringify(data)].join('&')
}

export function addPendingRequest(config: InternalAxiosRequestConfig) {
	const key = getRequestKey(config)

	console.log('发起请求:', key)
	console.log('当前 config:', config)

	config.__requestKey = key

	const strategy = config.repeatRequestStrategy || 'cancelPrevious'
	const oldController = pendingMap.get(key)

	if (oldController) {
		if (strategy === 'cancelPrevious') {
			oldController.abort('重复请求，取消上一次请求')
		}

		if (strategy === 'blockCurrent') {
			const controller = new AbortController()

			controller.abort('重复请求，已被拦截')

			config.signal = controller.signal
			config.__abortController = controller

			return config
		}
	}

	const controller = new AbortController()
	config.signal = controller.signal
	config.__abortController = controller

	pendingMap.set(key, controller)
}

export function removePendingRequest(config?: InternalAxiosRequestConfig) {
	if (!config?.__requestKey) return

	const key = config.__requestKey
	const controller = pendingMap.get(key)

	if (controller === config.__abortController) {
		pendingMap.delete(key)
	}
}
