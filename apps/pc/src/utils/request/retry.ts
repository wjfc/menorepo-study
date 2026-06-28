import axios, { type AxiosError, type AxiosRequestConfig, type AxiosInstance } from 'axios'
import { sleep } from '@/utils/sleep'

const DEFAULT_RETRY_METHODS = ['get', 'head', 'options']
const DEFAULT_RETRY_STATUS_CODES = [408, 429, 500, 502, 503, 504]

export function shouldRetry(error: AxiosError) {
	const config = error.config as AxiosRequestConfig | undefined
	if (!config) return false
	// 没有开启重试
	if (!config.retry) return false
	// 用户主动取消、重复请求取消，不应该重试
	if (axios.isCancel(error)) return false

	const retryCount = config.retryCount ?? 0
	const currentRetryTimes = config.__retryTimes ?? 0

	// 超过最大重试次数
	if (currentRetryTimes >= retryCount) return false

	const method = config.method?.toLowerCase()
	const retryMethods = config.retryMethods ?? DEFAULT_RETRY_METHODS

	// 请求方法不允许重试
	if (!method || !retryMethods.includes(method as any)) {
		return false
	}

	// 没有 response，通常是网络错误、超时，可以重试
	if (!error.response) {
		return true
	}

	const retryStatusCodes = config.retryStatusCodes ?? DEFAULT_RETRY_STATUS_CODES
	return retryStatusCodes.includes(error.response.status)
}

export async function retry(error: AxiosError, service: AxiosInstance) {
	const config = error.config
	if (config) {
		config.__retryTimes = config.__retryTimes ?? 0
		config.__retryTimes += 1
		const retryDelay = config.retryDelay ?? 1000
		const delay = retryDelay * Math.pow(2, config.__retryTimes - 1)
		await sleep(delay)
		return service.request(config)
	} else {
		return Promise.reject(error)
	}
}
