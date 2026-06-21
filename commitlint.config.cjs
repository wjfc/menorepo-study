/**
 * commitlint 配置
 *
 * 作用：
 * 检查 git commit message 是否符合规范。
 *
 * 推荐格式：
 * type(scope): subject
 *
 * 示例：
 * feat: add login page
 * fix(router): fix redirect bug
 * chore: update eslint config
 * git commit -m "chore: add commit rules"
 */
module.exports = {
  /**
   * 继承官方的 conventional commits 规则
   */
  extends: ['@commitlint/config-conventional'],

  /**
   * 自定义规则
   */
  rules: {
    /**
     * type 必须是下面这些值之一
     */
    'type-enum': [
      2,
      'always',
      [
        'feat', // 新功能
        'fix', // 修复 bug
        'docs', // 文档修改
        'style', // 代码格式修改，不影响逻辑
        'refactor', // 重构代码
        'perf', // 性能优化
        'test', // 测试相关
        'build', // 构建系统、打包工具相关
        'ci', // CI/CD 相关
        'chore', // 杂项，比如依赖更新
        'revert', // 回滚提交
      ],
    ],

    /**
     * type 必须小写
     */
    'type-case': [2, 'always', 'lower-case'],

    /**
     * type 不能为空
     */
    'type-empty': [2, 'never'],

    /**
     * subject 不能为空
     */
    'subject-empty': [2, 'never'],

    /**
     * subject 末尾不能有句号
     *
     * 正确：
     * feat: add login page
     *
     * 错误：
     * feat: add login page.
     */
    'subject-full-stop': [2, 'never', '.'],
  },
}