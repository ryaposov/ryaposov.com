import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const resolve = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// Shows the dark theme before the app hydrates, to avoid a flash of the light theme
const colorSchemeScript = `(function () {
  var matchCondition = window.matchMedia('(prefers-color-scheme: dark)')
  var root = document.documentElement

  if (matchCondition.matches) root.classList.add('app-dark')

  if (matchCondition.addEventListener) {
    matchCondition.addEventListener('change', function (e) {
      root.classList[e.matches ? 'add' : 'remove']('app-dark')
    })
  }
})()`

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  devtools: { enabled: false },

  app: {
    head: {
      title: 'Pavel Ryaposov',
      titleTemplate: '%s - Pavel Ryaposov',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', href: '/favicons/favicon.svg', type: 'image/svg+xml' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicons/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicons/favicon-16x16.png' },
        { rel: 'mask-icon', href: '/favicons/safari-pinned-tab.svg', color: '#000000' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicons/apple-touch-icon.png' },
        { rel: 'shortcut icon', href: '/favicons/favicon.ico' }
      ],
      script: [
        { key: 'prefers-color-scheme', innerHTML: colorSchemeScript, tagPosition: 'head' }
      ]
    }
  },

  css: [
    '~/assets/css/tailwind.css',
    '@ryaposov/tokens/css/custom-variables.css',
    '~/assets/css/fonts.css',
    '~/assets/css/root-size.css',
    '~/assets/css/br.css',
    '~/assets/css/base.css'
  ],

  // Components are imported explicitly in each file, as before the migration
  components: { dirs: [] },

  runtimeConfig: {
    public: {
      prismicEndpoint: 'ryaposov',
      siteUrl: 'https://ryaposov.com'
    }
  },

  vite: {
    optimizeDeps: {
      include: ['dayjs', 'dayjs/plugin/advancedFormat', 'prismjs', 'lodash.escape']
    }
  },

  postcss: {
    plugins: {
      // Global data has to come first: custom media from tokens is used inside SFC styles
      '@csstools/postcss-global-data': {
        files: [
          resolve('./packages/tokens/css/custom-media.css')
        ]
      },
      [resolve('./packages/tokens/colors/postcss-plugin.cjs')]: {
        resolve: (uri: string) => require.resolve(uri)
      },
      'postcss-import': {},
      'postcss-nested-ancestors': {},
      'tailwindcss/nesting': 'postcss-nested',
      tailwindcss: {
        config: {
          ...require('@ryaposov/tokens/tailwind.config.js'),
          darkMode: 'class',
          content: [
            resolve('./app/**/*.{vue,js,ts}'),
            resolve('./packages/essentials/**/*.{vue,js}')
          ]
        }
      },
      'postcss-custom-media': {},
      'postcss-pxtorem': {
        rootValue: 16,
        propList: ['*'],
        mediaQuery: true,
        exclude: /root-size\.css/
      }
    }
  }
})
