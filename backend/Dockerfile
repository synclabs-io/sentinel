FROM oven/bun:1-alpine AS base
WORKDIR /app

FROM base AS install
COPY backend/package.json backend/bun.lock ./
RUN bun install --frozen-lockfile

FROM base AS release
COPY --from=install /app/node_modules ./node_modules
COPY backend/package.json backend/tsconfig.json ./
COPY backend/src ./src

USER bun
EXPOSE 8080

CMD ["sh", "-c", "bun run db:push -- --force && bun run src/app/index.ts"]