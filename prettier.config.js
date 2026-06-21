// prettier.config.js

/**
 * Prettier 配置文件
 *
 * 作用：
 * 1. 统一整个 monorepo 的代码格式
 * 2. apps/* 和 packages/* 都会复用这份配置
 * 3. 只负责“格式化”，不负责代码质量检查
 *
 * 注意：
 * - Prettier 不检查未使用变量
 * - Prettier 不检查类型错误
 * - Prettier 不检查 Vue 组件规范
 * - 这些后续交给 ESLint / TypeScript
 */
export default {
	/**
	 * 是否在语句末尾添加分号
	 *
	 * true:
	 * const name = 'Tom';
	 *
	 * false:
	 * const name = 'Tom'
	 */
	semi: false,

	/**
	 * 是否使用单引号
	 *
	 * true:
	 * const name = 'Tom'
	 *
	 * false:
	 * const name = "Tom"
	 */
	singleQuote: true,

	/**
	 * 单行代码的期望最大长度
	 *
	 * 注意：
	 * printWidth 不是 ESLint 的 max-len。
	 * 它不是“绝对不能超过 100 个字符”，而是告诉 Prettier：
	 * “尽量在接近 100 个字符时换行”。
	 */
	printWidth: 100,

	/**
	 * 缩进空格数
	 *
	 * tabWidth: 2 表示使用 2 个空格缩进
	 */
	tabWidth: 2,

	/**
	 * 是否使用 tab 缩进
	 *
	 * false: 使用空格
	 * true: 使用 tab
	 */
	useTabs: true,

	/**
	 * 多行结构中是否添加尾逗号
	 *
	 * "none":
	 * const obj = {
	 *   name: 'Tom'
	 * }
	 *
	 * "es5":
	 * const obj = {
	 *   name: 'Tom',
	 * }
	 *
	 * "all":
	 * function fn(
	 *   a,
	 *   b,
	 * ) {}
	 *
	 * 推荐 all：
	 * 1. 新增一行时 git diff 更干净
	 * 2. 对函数参数、数组、对象都更统一
	 */
	trailingComma: 'all',

	/**
	 * 对象字面量的大括号内是否加空格
	 *
	 * true:
	 * const obj = { name: 'Tom' }
	 *
	 * false:
	 * const obj = {name: 'Tom'}
	 */
	bracketSpacing: true,

	/**
	 * 箭头函数只有一个参数时，是否保留括号
	 *
	 * "always":
	 * const fn = (x) => x
	 *
	 * "avoid":
	 * const fn = x => x
	 *
	 * 推荐 always：
	 * 1. TS 类型标注更统一
	 * 2. 后续加参数时改动更小
	 */
	arrowParens: 'always',

	/**
	 * 换行符
	 *
	 * "lf": Linux / macOS 风格
	 * "crlf": Windows 风格
	 * "auto": 保持已有换行
	 *
	 * 推荐 lf：
	 * 1. 团队跨系统协作更稳定
	 * 2. 避免 Git 因换行符产生大量 diff
	 */
	endOfLine: 'lf',

	/**
	 * Vue 文件中是否缩进 <script> 和 <style> 里的内容
	 *
	 * false:
	 * <script setup>
	 * const name = 'Tom'
	 * </script>
	 *
	 * true:
	 * <script setup>
	 *   const name = 'Tom'
	 * </script>
	 *
	 * 推荐 false：
	 * 1. Vue 官方模板常见风格
	 * 2. script 代码不会多一层缩进
	 */
	vueIndentScriptAndStyle: false,

	/**
	 * HTML / Vue template 中属性换行时，
	 * 是否把右尖括号 > 单独放到下一行
	 *
	 * false:
	 * <MyComponent
	 *   title="hello"
	 *   :count="1">
	 * </MyComponent>
	 *
	 * true:
	 * <MyComponent
	 *   title="hello"
	 *   :count="1"
	 * >
	 * </MyComponent>
	 *
	 * 一般推荐 false，代码更紧凑。
	 */
	bracketSameLine: false,

	/**
	 * Markdown 文本是否自动换行
	 *
	 * "preserve": 保持原样
	 * "always": 超过 printWidth 就换行
	 * "never": 不主动换行
	 *
	 * 推荐 preserve：
	 * 避免写文档时 Prettier 频繁改动段落换行。
	 */
	proseWrap: 'preserve',
}
