# ryaposov.com

Personal website. Nuxt 4 + Vue 3, Tailwind CSS 3, content from Prismic.

## Structure

- `app/` — the Nuxt app: pages, layouts, components, page partials, plugins, CSS and fonts
- `packages/essentials` — shared Vue components (`@ryaposov/essentials`)
- `packages/tokens` — design tokens: colors, Tailwind config, custom media (`@ryaposov/tokens`)
- `public/` — static files served as is

## Development

Requires Node 22+ and pnpm (`corepack enable`).

```bash
pnpm install
pnpm dev       # http://localhost:3000
```

## Build

```bash
pnpm build
pnpm start     # node .output/server/index.mjs
```

## Docker

```bash
docker build -t ryaposov.com .
docker run -p 3000:3000 ryaposov.com
```

## Environment variables

None are required. Prismic content is read from the public `ryaposov` repository.

- `NUXT_PUBLIC_PRISMIC_ENDPOINT` — optional, another Prismic repository name or API endpoint
- `NUXT_PUBLIC_SITE_URL` — optional, canonical site URL used in meta tags (default: `https://ryaposov.com`)
