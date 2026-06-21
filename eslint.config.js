// eslint.config.js

import eslint from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import eslintPluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import typescriptEslint from 'typescript-eslint'

export default typescriptEslint.config(
	/**
	 * 全局忽略文件
	 *
	 * 这些目录或文件不需要 ESLint 检查：
	 * 1. node_modules：第三方依赖
	 * 2. dist / build：构建产物
	 * 3. coverage：测试覆盖率产物
	 * 4. .turbo / .nx：monorepo 工具缓存
	 * 5. .d.ts：类型声明文件，一般不手写业务逻辑
	 */
	{
		ignores: [
			'**/node_modules/**',
			'**/dist/**',
			'**/build/**',
			'**/coverage/**',
			'**/.turbo/**',
			'**/.nx/**',
			'**/*.d.ts',
		],
	},

	/**
	 * 主规则配置
	 *
	 * 这里覆盖整个 monorepo：
	 * apps/pc
	 * packages/utils
	 * 后续 packages/ui、packages/hooks 等也会一起生效。
	 */
	{
		/**
		 * 指定 ESLint 要检查的文件类型
		 *
		 * ESLint 默认主要检查 .js / .mjs / .cjs。
		 * 如果要检查 .ts / .tsx / .vue，需要在 flat config 里显式写 files。
		 */
		files: ['**/*.{js,cjs,mjs,ts,tsx,vue}'],

		/**
		 * 继承推荐规则
		 *
		 * eslint.configs.recommended:
		 *   JS 基础推荐规则
		 *
		 * typescriptEslint.configs.recommended:
		 *   TypeScript 推荐规则
		 *
		 * eslintPluginVue.configs['flat/recommended']:
		 *   Vue3 推荐规则
		 */
		extends: [
			eslint.configs.recommended,
			...typescriptEslint.configs.recommended,
			...eslintPluginVue.configs['flat/recommended'],
		],

		/**
		 * 语言环境配置
		 */
		languageOptions: {
			/**
			 * 使用最新 ECMAScript 语法
			 */
			ecmaVersion: 'latest',

			/**
			 * 使用 ES Module
			 *
			 * 也就是 import / export。
			 */
			sourceType: 'module',

			/**
			 * 全局变量
			 *
			 * browser:
			 *   window、document、localStorage 等
			 *
			 * node:
			 *   process、Buffer、__dirname 等
			 *
			 * 你的项目里既有浏览器代码，也有 vite.config.ts 这种 Node 环境代码，
			 * 所以这里两个都加上。
			 */
			globals: {
				...globals.browser,
				...globals.node,
			},

			/**
			 * Vue + TypeScript 的关键配置
			 *
			 * .vue 文件需要先用 vue-eslint-parser 解析。
			 * <script setup lang="ts"> 里的 TS 代码，再交给 typescript-eslint parser 解析。
			 */
			parserOptions: {
				parser: typescriptEslint.parser,
				ecmaFeatures: {
					jsx: true,
				},
			},
		},

		/**
		 * 自定义规则
		 *
		 * 这里先放一组适合学习阶段的规则：
		 * 不要一上来太严格，否则会影响你写 demo。
		 */
		rules: {
			/**
			 * Vue 组件名是否必须多个单词
			 *
			 * 默认推荐：
			 * UserCard.vue 合法
			 * Home.vue 可能报警
			 *
			 * 学习项目里经常会有 Home.vue、App.vue，所以先关掉。
			 */
			'vue/multi-word-component-names': 'off',

			/**
			 * 是否允许 v-html
			 *
			 * v-html 有 XSS 风险，真实项目要谨慎。
			 * 但你之前学 Vite 插件、Markdown 转 Vue 时可能会用到 v-html，
			 * 所以这里先关掉。
			 */
			'vue/no-v-html': 'off',

			/**
			 * 是否允许 any
			 *
			 * 学习阶段可以先允许。
			 * 后面准备高级面试时，可以改成 warn 或 error。
			 */
			'@typescript-eslint/no-explicit-any': 'off',

			/**
			 * 未使用变量
			 *
			 * 普通未使用变量给 warning。
			 * 以下划线开头的变量不报警：
			 *
			 * const _unused = 1
			 * function fn(_event) {}
			 */
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_',
				},
			],

			/**
			 * console
			 *
			 * 学习和调试阶段允许 console。
			 * 真实生产项目可以改成 warn。
			 */
			'no-console': 'off',

			/**
			 * debugger
			 *
			 * debugger 不建议提交，所以设成 warning。
			 */
			'no-debugger': 'warn',
		},
	},

	/**
	 * Prettier 冲突处理
	 *
	 * eslint-config-prettier 的作用：
	 * 关闭那些和 Prettier 冲突的 ESLint 格式规则。
	 *
	 * 注意：
	 * 这个必须放在最后，让它有机会覆盖前面的格式类规则。
	 */
	eslintConfigPrettier,
)
