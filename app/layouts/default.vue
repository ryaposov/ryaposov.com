<template>
  <div>
    <AppHeader />
    <slot />
  </div>
</template>

<script>
import AppHeader from '~/components/AppHeader.vue'

export default {
  name: 'DefaultLayout',
  components: {
    AppHeader
  }
}
</script>
