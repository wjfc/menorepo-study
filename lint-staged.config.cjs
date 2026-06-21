/**
 * lint-staged 配置
 *
 * 作用：
 * 只处理已经 git add 到暂存区的文件。
 *
 * 例如：
 * git add src/App.vue
 * git commit -m "feat: add app"
 *
 * 那么这里只会处理 src/App.vue，
 * 不会全量扫描整个项目。
 */
module.exports = {
  /**
   * 匹配 JS / TS / Vue 文件
   *
   * 执行顺序：
   * 1. eslint --fix：先修复代码质量问题
   * 2. prettier --write：再统一代码格式
   *
   * 注意：
   * lint-staged 会自动把匹配到的文件路径追加到命令后面，
   * 所以这里不需要手动写文件路径。
   */
  '*.{js,jsx,ts,tsx,vue}': ['eslint --fix', 'prettier --write'],

  /**
   * 匹配样式、配置、文档类文件
   *
   * 这些文件一般不需要 eslint，
   * 只需要 prettier 格式化。
   */
  '*.{css,less,scss,json,md,yml,yaml}': ['prettier --write'],
}