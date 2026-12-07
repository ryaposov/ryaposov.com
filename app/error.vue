<template>
  <AppStack
    align="center"
    justify="center"
    direction="col"
    class="app-h-full"
  >
    <AppHeading
      :text="error?.statusCode === 404 ? 'Page not found' : 'An error occurred'"
      :size="[24, 44]"
    />
    <AppButton
      :size="[18, 20]"
      tag="a"
      href="/"
      type="framed"
      bg="opposite"
      color="opposite"
      rounded="32"
      text="Home"
      class="app-mt-20 md:app-mt-28"
    />
  </AppStack>
</template>

<script setup>
import AppStack from '@ryaposov/essentials/AppStack.vue'
import AppHeading from '@ryaposov/essentials/AppHeading.vue'
import AppButton from '@ryaposov/essentials/AppButton.vue'

defineProps({
  error: {
    type: Object,
    default: null
  }
})

useHead({ title: 'Error' })
</script>

<style>
  body,
  html,
  #__nuxt {
    height: 100%;
  }
</style>
