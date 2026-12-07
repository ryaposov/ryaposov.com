<template>
  <main :data-name="$NAME">
    <AppStack
      tag="section"
      align="end"
      class=""
    >
      <AppContainer
        max-width="sm"
        class="app-px-16 app-pt-60 app-pb-32
        md:app-px-initial md:app-pt-160 md:app-pb-initial"
      >
        <AppHeading
          :size="[24, 48]"
          weight="extrabold"
          text="Latest Posts"
          color="1"
        />
      </AppContainer>
    </AppStack>
    <AppContainer
      tag="section"
      max-width="sm"
      class="app-px-16 app-pb-40 md:app-pb-160 md:app-px-initial md:app-mt-80"
    >
      <AppStack direction="col">
        <IndexPost
          v-for="(item, index) in postsList"
          :key="index"
          v-bind="item"
          class="app-mb-32 last:app-mb-initial md:app-mb-60"
        />
      </AppStack>
    </AppContainer>
  </main>
</template>

<script>
import AppContainer from '~/components/AppContainer.vue'
import AppStack from '~/components/AppStack.vue'
import AppHeading from '@ryaposov/essentials/AppHeading.vue'
import IndexPost from '~/pages-partials/index/IndexPost.vue'

import dayjs from 'dayjs'
import advancedFormat from 'dayjs/plugin/advancedFormat'

dayjs.extend(advancedFormat)

export default defineNuxtComponent({
  name: 'PostsPage',
  components: {
    AppStack,
    AppContainer,
    AppHeading,
    IndexPost
  },
  async asyncData () {
    const { $prismic } = useNuxtApp()
    const posts = await $prismic.client.get({
      filters: [$prismic.filter.at('document.type', 'post')],
      orderings: { field: 'my.post.date', direction: 'desc' },
      pageSize: 10
    })

    return { posts }
  },
  head: {
    title: 'Posts',
  },
  computed: {
    postsList () {
      return [...this.posts.results.map(item => ({
          title: this.$prismic.asText(item.data.title),
          text: this.$prismic.asText(item.data.introtext).substr(0, 200) + '..',
          date: dayjs(item.data.date).format('MMMM, Do YYYY'),
          to: {
            name: 'posts-id',
            params: { id: item.uid }
          }
        }))]
    }
  }
})
</script>
