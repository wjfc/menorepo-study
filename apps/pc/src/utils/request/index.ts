import axios, {
	type AxiosError,
	type AxiosRequestConfig,
	type InternalAxiosRequestConfig,
} from 'axios'
import type { ApiResponse } from '@/types/api'
import { addPendingRequest, removePendingRequest } from './pending'

const DEFAULT_BASE_URL = '/m1/4932691-4590024-default'
const SUCCESS_CODES = new Set([0, 200])

export interface RequestError {
	code?: number | string
	message: string
	status?: number
}

const service = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL || DEFAULT_BASE_URL,
	timeout: 10000,
})

function isApiResponse<T>(value: unknown): value is ApiResponse<T> {
	return (
		typeof value === 'object' &&
		value !== null &&
		'code' in value &&
		'message' in value &&
		'data' in value
	)
}

function setHeader(config: InternalAxiosRequestConfig, key: string, value: string) {
	if (typeof config.headers.set === 'function') {
		config.headers.set(key, value)
		return
	}

	config.headers[key] = value
}

function getToken() {
	return localStorage.getItem('token') || ''
}

function normalizeError(
	error: AxiosError<{ message?: string; code?: number | string }>,
): RequestError {
	return {
		code: error.response?.data?.code || error.code,
		message: error.response?.data?.message || error.message || '请求失败',
		status: error.response?.status,
	}
}

service.interceptors.request.use(
	(config) => {
		const token = getToken()
		const apifoxMockToken = import.meta.env.VITE_APIFOX_MOCK_TOKEN

		if (token) {
			setHeader(config, 'Authorization', `Bearer ${token}`)
		}

		if (apifoxMockToken) {
			setHeader(config, 'apifoxToken', apifoxMockToken)
		}

		// 默认开启重复请求拦截
		if (config.cancelRepeatRequest !== false) {
			addPendingRequest(config)
		}

		return config
	},
	(error) => {
		return Promise.reject(error)
	},
)

service.interceptors.response.use(
	(response) => {
		removePendingRequest(response.config)
		const body = response.data

		if (!isApiResponse(body)) {
			return body
		}

		if (!SUCCESS_CODES.has(body.code)) {
			return Promise.reject({
				code: body.code,
				message: body.message || '请求失败',
				status: response.status,
			} satisfies RequestError)
		}

		return body.data
	},
	(error: AxiosError<{ message?: string; code?: number | string }>) => {
		removePendingRequest(error.config)
		Promise.reject(normalizeError(error))
	},
)

export function request<T = unknown>(config: AxiosRequestConfig) {
	return service.request<T, T>(config)
}

export function get<T = unknown>(url: string, config?: AxiosRequestConfig) {
	return service.get<T, T>(url, config)
}

export function post<T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) {
	return service.post<T, T, D>(url, data, config)
}

export function put<T = unknown, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig) {
	return service.put<T, T, D>(url, data, config)
}

export function del<T = unknown>(url: string, config?: AxiosRequestConfig) {
	return service.delete<T, T>(url, config)
}

export default service
