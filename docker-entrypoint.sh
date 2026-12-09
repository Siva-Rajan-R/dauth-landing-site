#!/bin/sh
set -e

CONSOLE="${VITE_CONSOLE_URL:-${CONSOLE_URL:-}}"
CONSOLE=$(printf '%s' "$CONSOLE" | tr -d '\r' | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//' -e "s/^['\"]//" -e "s/['\"]$//")

BACKEND="${VITE_BACKEND_URL:-${BACKEND_URL:-}}"
BACKEND=$(printf '%s' "$BACKEND" | tr -d '\r' | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//' -e "s/^['\"]//" -e "s/['\"]$//")

cat <<EOF > /usr/share/nginx/html/config.js
window.APP_CONFIG = {
  VITE_CONSOLE_URL: "${CONSOLE}",
  VITE_BACKEND_URL: "${BACKEND}"
};
EOF

exec "$@"
