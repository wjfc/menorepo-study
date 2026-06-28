import 'axios' // 导入模块的类型信息，不导入值

declare module 'axios' {
	interface AxiosRequestConfig {
		/**
		 * 是否开启重复请求拦截
		 * 默认开启
		 */
		cancelRepeatRequest?: boolean

		/**
		 * 重复请求处理策略
		 * cancelPrevious：取消上一次，保留本次
		 * blockCurrent：拦截本次，保留上一次
		 */
		repeatRequestStrategy?: 'cancelPrevious' | 'blockCurrent'

		/**
		 * 是否开启重试
		 */
		retry?: boolean

		/**
		 * 最大重试次数
		 * 默认 0，表示不重试
		 */
		retryCount?: number

		/**
		 * 每次重试延迟时间，单位 ms
		 * 默认 1000
		 */
		retryDelay?: number

		/**
		 * 允许重试的请求方法
		 * 默认 ['get', 'head', 'options']
		 */
		retryMethods?: Method[]

		/**
		 * 允许重试的 HTTP 状态码
		 * 408 超时 客户端/网络
		 * 429 限流 客户端
		 * 默认 [408, 429, 500, 502, 503, 504]
		 */
		retryStatusCodes?: number[]

		/**
		 * 内部字段：当前已经重试了几次
		 */
		__retryTimes?: number
	}

	interface InternalAxiosRequestConfig {
		__requestKey?: string
		__abortController?: AbortController // 全局可用的 Web API
	}
}
