#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ -z "${DATABASE_URL:-}" ]; then
  export DATABASE_URL='postgresql://postgres@127.0.0.1:55439/postgres?sslmode=disable'
  (cd local-db && exec node start.mjs) &
  db=$!
  trap 'kill "$db" 2>/dev/null || true' EXIT
  .venv/bin/python - <<'PY'
import os,time,psycopg
for _ in range(60):
    try:
        psycopg.connect(os.environ['DATABASE_URL'],connect_timeout=2).close()
        break
    except psycopg.Error:
        time.sleep(.25)
else:
    raise SystemExit('Local database unavailable')
PY
  kill -0 "$db"
fi
.venv/bin/python -m uvicorn backend.main:app --host 127.0.0.1 --port 8740
