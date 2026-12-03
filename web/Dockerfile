FROM oven/bun:1-alpine AS builder
WORKDIR /app

COPY backend/package.json backend/bun.lock ./backend/
RUN cd backend && bun install --frozen-lockfile
COPY backend/src ./backend/src
COPY backend/tsconfig.json ./backend/

COPY web/package.json web/bun.lock ./web/
RUN cd web && bun install --frozen-lockfile
COPY web ./web

WORKDIR /app/web
ARG VITE_ORPC_LINK=/rpc
ENV VITE_ORPC_LINK=$VITE_ORPC_LINK

RUN bunx vite build

FROM nginx:alpine AS release
COPY --from=builder /app/web/dist /usr/share/nginx/html
COPY web/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]