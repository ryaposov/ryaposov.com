// Replaces `@import-variables '<module>';` with the CSS variables exported by that module
const PLUGIN_NAME = 'postcss-import-css-variables'
const RULE_NAME = 'import-variables'

const plugin = (options = {}) => ({
  postcssPlugin: PLUGIN_NAME,
  Once (root, { Declaration }) {
    root.walkAtRules(RULE_NAME, rule => {
      try {
        const uri = rule.params.replace(/["']/g, '')
        const content = require(options.resolve ? options.resolve(uri) : uri)

        for (const variable in content) {
          rule.before(new Declaration({ prop: variable, value: String(content[variable]) }))
        }

        rule.remove()
      } catch (error) {
        throw rule.error(error.message, { plugin: PLUGIN_NAME })
      }
    })
  }
})

plugin.postcss = true

module.exports = plugin
