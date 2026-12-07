// Server stub so templates using `v-highlight` render during SSR
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('highlight', {})
})
