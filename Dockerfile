# Multi-stage production build for DesignFlow Studio
FROM oven/bun:alpine AS builder
WORKDIR /app

COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install

COPY . .
RUN bun run build

FROM oven/bun:alpine AS runner
WORKDIR /app

RUN apk add --no-cache nginx && mkdir -p /run/nginx

COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/server /app/server
COPY --from=builder /app/src /app/src
COPY --from=builder /app/node_modules /app/node_modules
COPY nginx.conf /etc/nginx/http.d/default.conf
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh && mkdir -p /app/data

ENV PORT=4000
ENV DB_PATH=/app/data/designflow.db
VOLUME ["/app/data", "/app/server/uploads", "/app/server/backups"]
EXPOSE 80

CMD ["/docker-entrypoint.sh"]
