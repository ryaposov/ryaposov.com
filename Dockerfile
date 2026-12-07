# syntax=docker/dockerfile:1

FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable

# The whole source is needed at install time: `postinstall` runs `nuxt prepare`
COPY . .
# TODO: commit pnpm-lock.yaml and switch to `pnpm install --frozen-lockfile`
RUN pnpm install
RUN pnpm build

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

COPY --from=build /app/.output ./.output

EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
