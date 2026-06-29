// env.d.ts
declare module '*.md' {
	import type { Component } from 'vue'

	const component: Component
	export default component
}

declare module 'md5' {
	export default function md5(message: string): string
}
