import type { Plugin } from 'vite'
import MarkdownIt from 'markdown-it'

export default function mdToVuePlugin(_options = {}): Plugin {
	const md = new MarkdownIt({
		html: true,
		linkify: true,
		typographer: true,
	})
	return {
		name: 'vite-plugin-md2vue',
		enforce: 'pre',
		config(_config, _env) {
			return {}
		},
		configResolved(_config) {},
		resolveId(_id, _importer) {},
		load(_id) {},
		transform: {
			filter: {
				id: /\.md($|\?)/,
			},
			handler(code, _id) {
				const html = md.render(code)
				return {
					code: `
          import { defineComponent, h } from 'vue'
          export default defineComponent({
            name: 'MarkdownContent',
            setup() {
              return () => h('article', {
                class: 'markdown-body',
                innerHTML: ${JSON.stringify(html)}
              })
            }
          })
          `,
					map: null,
				}
			},
		},
		transformIndexHtml(_html) {},
	}
}
