#!/bin/sh
set -e

mkdir -p /app/server/backups /app/server/uploads

# Start Bun backend API & WebSocket server in background
bun run /app/server/index.ts &

# Start Nginx in foreground
exec nginx -g "daemon off;"
