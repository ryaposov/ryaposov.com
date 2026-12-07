import Prism from 'prismjs'
import 'prismjs/components/prism-markup-templating'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-jsx'

// `v-highlight` colours the code blocks inside rendered post content
export default defineNuxtPlugin((nuxtApp) => {
  const highlight = el => Prism.highlightAllUnder(el)

  nuxtApp.vueApp.directive('highlight', { mounted: highlight, updated: highlight })
})
