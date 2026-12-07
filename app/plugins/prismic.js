import { createClient, asText, asHTML, filter } from '@prismicio/client'
import htmlSerializer from '~/helpers/html-serializer'
import linkResolver from '~/helpers/link-resolver'

export default defineNuxtPlugin(() => {
  const { prismicEndpoint } = useRuntimeConfig().public
  const client = createClient(prismicEndpoint, { fetch: globalThis.fetch })

  return {
    provide: {
      prismic: {
        client,
        filter,
        asText: field => asText(field) || '',
        asHtml: field => asHTML(field, { linkResolver, serializer: htmlSerializer }) || ''
      }
    }
  }
})
