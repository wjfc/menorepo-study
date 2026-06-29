import { defineConfig, type PluginOption } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'
import md2vue from './plugins/vite-plugin-md2vue'

export default defineConfig(async ({ command, mode }) => {
	const isAnalyze =
		command === 'build' && mode === 'production' && process.env.VITE_ANALYZE === 'true'

	const plugins: PluginOption[] = [
		vue(),
		md2vue(),
		Components({
			resolvers: [AntDesignVueResolver({ importStyle: false })],
			dts: 'src/components.d.ts',
		}),
	]
	console.log(isAnalyze)

	if (isAnalyze) {
		const { visualizer } = await import('rollup-plugin-visualizer')

		plugins.push(
			visualizer({
				open: false,
				gzipSize: true,
				brotliSize: true,
			}) as PluginOption,
		)
		plugins.push(
			visualizer({
				open: false,
				filename: 'stats.json', // 生成JSON数据
				template: 'raw-data',
			}),
		)
	}

	return {
		plugins,
		server: {
			proxy: {
				'/m1': {
					target: 'https://m1.apifoxmock.com',
					changeOrigin: true,
				},
				'/api': {
					target: 'http://localhost:8080',
					changeOrigin: true,
				},
			},
		},
		build: {
			rollupOptions: {
				output: {
					manualChunks(id: string): string | undefined {
						const normalizedId = id.replace(/\\/g, '/')

						// 1. Vue 核心单独拆，稳定，适合长期缓存
						if (
							normalizedId.includes('/node_modules/vue/') ||
							normalizedId.includes('/node_modules/@vue/') ||
							normalizedId.includes('/node_modules/vue-router/') ||
							normalizedId.includes('/node_modules/pinia/')
						) {
							return 'chunk-vue'
						}

						// 2. 图标单独拆
						if (normalizedId.includes('/node_modules/@ant-design/icons-vue/')) {
							return 'chunk-antd-icons'
						}

						return undefined
					},
				},
			},
		},
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('./src', import.meta.url)),
				'@docs': fileURLToPath(new URL('./docs', import.meta.url)),
			},
		},
	}
})
