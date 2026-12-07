import { buildURL, buildSrcSet } from '~/helpers/imgix'
import { useBreakpoint, watchBreakpoints } from '~/composables/useBreakpoint'

// Globals the components were written against in the Vue 2 version of the site
export default defineNuxtPlugin((nuxtApp) => {
  const app = nuxtApp.vueApp
  const breakpoint = useBreakpoint()
  const { siteUrl } = useRuntimeConfig().public

  app.config.globalProperties.$buildImgUrl = buildURL
  app.config.globalProperties.$buildImgSrcSet = buildSrcSet

  app.mixin({
    computed: {
      $DOMAIN () {
        return siteUrl
      },
      $NAME () {
        const name = this.$options.name

        return import.meta.dev && name
          ? name
            .match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)
            .map(part => part.toUpperCase())
            .join('-')
          : null
      },
      $MD () {
        return breakpoint.value === 'md'
      },
      $XS () {
        return breakpoint.value === 'sm'
      }
    },
    methods: {
      $RESPONSIVE_PROP (name) {
        return Array.isArray(this[name]) ? this[name][this.$MD ? 1 : 0] : this[name]
      }
    }
  })

  if (import.meta.client) {
    nuxtApp.hook('app:mounted', () => watchBreakpoints(breakpoint))
  }
})
