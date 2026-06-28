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
	}

	interface InternalAxiosRequestConfig {
		__requestKey?: string
		__abortController?: AbortController // 全局可用的 Web API
	}
}
