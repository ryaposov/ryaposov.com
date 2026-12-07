import { NuxtLink } from '#components'

// Components render links with `<component :is="'NuxtLink'">`, which resolves through the app registry
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('NuxtLink', NuxtLink)
})
